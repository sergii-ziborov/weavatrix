// Run against a clean checkout of 3a10a19, with WEAVATRIX_BIN pointing to the installed npm bin.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { arch, cpus, tmpdir, totalmem } from 'node:os'
import { join, resolve } from 'node:path'
import { McpClient } from './tool-harness-lib.mjs'

const root = resolve(process.argv[2])
const bin = resolve(process.env.WEAVATRIX_BIN)
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
const revision = git('rev-parse', 'HEAD')
assert.equal(revision, '3a10a19cb0d91933ca59135fd95fef2a3be05baa')
assert.equal(git('status', '--porcelain'), '')
const version = execFileSync(bin, ['--version'], { encoding: 'utf8' }).trim()
const label = 'build_parallel_server'
const source = file => readFileSync(join(root, file), 'utf8').split(/\r?\n/)
const definition = 'src/mcp/server/parallel.rs'
const caller = 'src/main.rs'
assert.match(source(definition)[68], /pub fn build_parallel_server\(/)
assert.match(source(caller)[58], /mcp::build_parallel_server\(/)
const samples = { startupThroughStats: [], graph_stats: [], go_to_definition: [], find_references: [] }
let catalog, graph
for (let i = 0; i < 3; i++) {
    const home = mkdtempSync(join(tmpdir(), 'wvx-lookup-'))
    const env = { ...process.env, HOME: home, XDG_CACHE_HOME: home, WEAVATRIX_HOME: home }
    const start = performance.now()
    const client = new McpClient(bin, ['mcp', root, '--profile=all'], { cwd: root, env })
    try {
        const info = (await client.initialize()).result.serverInfo
        assert.ok(version.startsWith(info.name + ' ' + info.version + ' '))
        const names = (await client.request('tools/list')).result.tools.map(t => t.name).sort()
        assert.deepEqual(names, catalog ??= names)
        const call = async (name, args) => {
            const { wallMs, response } = await client.call(name, args)
            assert.ok(response.ok, response.error)
            return { ms: wallMs, value: response.value }
        }
        const first = (await call('graph_stats', {})).value
        samples.startupThroughStats.push(Number((performance.now() - start).toFixed(3)))
        graph ??= { nodes: first.nodes, edges: first.edges }
        assert.ok(graph.nodes > 0 && graph.edges > 0)
        for (let j = 0; j < 20; j++) {
            const stats = await call('graph_stats', {})
            assert.equal(stats.value.nodes, graph.nodes)
            assert.equal(stats.value.edges, graph.edges)
            samples.graph_stats.push(stats.ms)
        }
        for (let j = 0; j < 5; j++) {
            const def = await call('go_to_definition', { label })
            assert.equal(def.value.definition.span.file, definition)
            assert.equal(def.value.definition.span.start.line, 69)
            const refs = await call('find_references', { label })
            assert.ok(refs.value.references.some(r => r.span.file === caller && r.span.start.line === 59 && r.node.label === 'serve_mcp'))
            samples.go_to_definition.push(def.ms)
            samples.find_references.push(refs.ms)
        }
    } finally {
        await client.close()
        rmSync(home, { recursive: true, force: true })
    }
}
function summarize(values) {
    const sorted = [...values].sort((a, b) => a - b)
    const mid = Math.floor(sorted.length / 2)
    const median = (sorted[mid] + sorted[Math.floor((sorted.length - 1) / 2)]) / 2
    return { median: Number(median.toFixed(3)), samples: values }
}
console.log(JSON.stringify({
    version, revision, node: process.version, cpu: cpus()[0].model, arch: arch(), memoryBytes: totalmem(),
    platform: process.platform, graph, catalog, label, definition, caller,
    ms: Object.fromEntries(Object.entries(samples).map(([key, values]) => [key, summarize(values)]))
}, null, 2))
