# Weavatrix — native MCP repository intelligence

<img src="https://weavatrix.com/assets/weavatrix-mark.png" alt="Weavatrix" width="64" height="64">

[![CI](https://github.com/sergii-ziborov/weavatrix/actions/workflows/ci.yml/badge.svg)](https://github.com/sergii-ziborov/weavatrix/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/weavatrix.svg)](https://www.npmjs.com/package/weavatrix)
[![crates.io](https://img.shields.io/crates/v/weavatrix.svg)](https://crates.io/crates/weavatrix)
[![engine](https://img.shields.io/crates/v/weavatrix-rust.svg?label=engine)](https://crates.io/crates/weavatrix-rust)
[![MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Part of the [Weavatrix ecosystem](https://weavatrix.com/ecosystem): evidence infrastructure for AI software agents.

Weavatrix is a native MCP server that indexes a local checkout and gives
coding agents source locations for definitions, callers and dependencies.
Version 1.17.21 uses `weavatrix-rust` 2.17.23. Its default `all` profile
advertises [66 tools](#the-66-operations) through `tools/list`.
Smaller profiles expose subsets.

For example, call `go_to_definition` with
`{"label":"build_parallel_server"}` on this repository, then pass the same
argument to `find_references`. The first call locates the Rust declaration.
The second identifies the call from `serve_mcp`. Check the reported lines
before editing, especially when a symbol has multiple definitions.

Other tools trace API contracts, select tests, inspect Git history and
check architecture rules. The catalog also covers [n8n](https://weavatrix.com/n8n),
[Dify](https://weavatrix.com/dify), agent packages, Mermaid diagrams and Web3 ABIs.
The tools leave source files unchanged. `git_fetch` can access the network
and write a cached checkout.

[Tool arguments and behavior](#how-to-call-each-operation) · [Measured lookup results](docs/benchmarks.md)

### Adjacent MCP tools (not this host)

This repository is the **stdio MCP host and plugin pack**. It pins
`weavatrix-rust`. It does not grow a second indexer, and it does not compete
with the engine crate for the same README story.

| You may already use | Use it for | Use this host instead when |
| --- | --- | --- |
| Serena | LSP-accurate rename, refs, and edits inside the agent | You need read-only impact, architecture, and provenance — and you do not want the agent to start a language server |
| Repomix MCP | Stuffing a compressed repo into the next prompt | You need a bounded answer (`change_impact`, `verify_architecture`) without paying the pack-token tax every turn |
| Aider RepoMap | Ranking symbols that fit one chat | You need the full revision-bound graph, including n8n / Dify / Agent / Web3 / Mermaid domains |
| Claude Context / vector MCP | Semantic “code like this” retrieval | You need extractor-backed edges, not nearest-neighbor chunks |
| GitNexus / CodeGraph daemons | A long-lived graph service beside the IDE | You want the published native binary, no extra database process |

The host’s unique job is transport: profiles, watching, npm/crate
distributions, and the 66-tool catalog over one engine session. Measured
engine times live in
[weavatrix-rust benchmarks](https://github.com/sergii-ziborov/weavatrix-rust/blob/main/docs/benchmarks.md),
not here.

### Ecosystem place (UNDERSTAND)

```text
Weavatrix (this) — code facts
        │
        ▼
Weavatrix Loom — semantic composition (capabilities, registry, compile → Rust)
        │
        ▼
Realforge — artifact construction (scaffold / package / deploy)
```

| Product | Owns | Does **not** own |
| --- | --- | --- |
| **Weavatrix** (this) | Repository / code graph, symbols, deps, search, impact | Capability interchange **Registry**, WVX project graph |
| **[Weavatrix Loom](https://github.com/sergii-ziborov/weavatrix-loom)** | Capability · Implementation · evidence · GraphPatch · semantic compiler | Deep repo indexing (that stays here) |
| **[FerroSift](https://github.com/sergii-ziborov/ferrosift)** | Deterministic transform recipes/ops | Capability Registry; code intelligence |
| **[Cortex Loom](https://github.com/sergii-ziborov/cortex-loom)** | Agent workflow / context budgets | Code index; Loom admit policy |

Loom **consumes** Weavatrix facts for semantic classification (e.g. “this `fn`
is a candidate for `data.json.parse@1`”). Loom must not grow a second product
code indexer. Normative Loom side: [ADR-0012](https://github.com/sergii-ziborov/weavatrix-loom/blob/main/docs/adr/0012-ecosystem-boundaries.md).

The same source is distributed in two forms:

| Distribution | Install | Best for |
| --- | --- | --- |
| `weavatrix` on crates.io | `cargo install weavatrix` | Rust-first environments and source builds |
| `weavatrix` on npm | `npx -y weavatrix@1.17.21 mcp <repo>` | Ready-made cross-platform binaries without a Rust toolchain |

The npm package exists for convenience; it does not contain a different
JavaScript engine. Both distributions run the same native adapter and the same
`weavatrix-rust` analysis engine. The separately versioned `weavatrix-js`
package is the legacy JavaScript implementation used for compatibility and
historical baselines; it is not bundled into `weavatrix`.

## Install as a plugin

The repository ships one plugin bundle for Cursor, Codex, Claude Code, and
Grok Build. Each client starts the published native npm distribution and loads
the same read-only MCP tools. Its optional Weavatrix skill activates only for
tasks that benefit from indexed, cross-file evidence; detailed tool routing is
loaded separately when needed.

### Cursor plugin

Search for **Weavatrix** in Cursor's Plugins view after its marketplace review
is complete. The bundle can be tested before listing by copying or linking
[`plugins/weavatrix`](plugins/weavatrix) to
`~/.cursor/plugins/local/weavatrix` and reloading the Cursor window.

### Codex plugin

```sh
codex plugin marketplace add Weavatrix/weavatrix --sparse .agents/plugins plugins/weavatrix
codex plugin add weavatrix@weavatrix
```

### Claude Code plugin

```sh
claude plugin marketplace add Weavatrix/weavatrix --sparse .claude-plugin plugins
claude plugin install weavatrix@weavatrix
```

### Grok Build plugin

```sh
grok plugin marketplace add Weavatrix/weavatrix
```

Open `/marketplace` and install Weavatrix. Grok also accepts the plugin
directly with
`grok plugin install Weavatrix/weavatrix#plugins/weavatrix`.

## Install in 30 seconds

Run the convenient prebuilt npm distribution:

```sh
npx -y weavatrix mcp .
```

Or install the same MCP product through Cargo:

```sh
cargo install weavatrix
weavatrix mcp .
```

### Codex

```toml
# ~/.codex/config.toml
[mcp_servers.weavatrix]
command = "npx"
args = ["-y", "weavatrix", "mcp", "."]
```

### Claude Code

```sh
claude mcp add weavatrix -- npx -y weavatrix mcp .
```

### Grok

```sh
grok mcp add weavatrix -- npx -y weavatrix mcp .
```

Everything after `--` is the server command, so `-y` reaches `npx` instead of
Grok. The equivalent hand-written entry:

```toml
# ~/.grok/config.toml
[mcp_servers.weavatrix]
command = "npx"
args = ["-y", "weavatrix", "mcp", "."]
startup_timeout_sec = 120
```

The package unpacks to roughly 40 MB, so the first `npx` launch can spend
longer fetching it than Grok's 30-second default startup timeout allows.
`startup_timeout_sec` covers that once; `npm i -g weavatrix` or
`cargo install weavatrix` removes the cold start for every later session.

Use `--scope project` to write `.grok/config.toml` inside a repository instead,
so a clone carries the server with it.

### Cursor

Prefer the Cursor plugin (it already passes `${workspaceFolder}`). For a
hand-written user entry, pin the server to the open workspace — not the host
process cwd — and avoid running both a user MCP and the plugin at once:

```json
// ~/.cursor/mcp.json
{
  "mcpServers": {
    "weavatrix": {
      "command": "npx",
      "args": ["-y", "weavatrix@1.17.21", "mcp", "${workspaceFolder}", "--output-format=structured"]
    }
  }
}
```

Profiles expose bounded views of the same engine:

```sh
npx -y weavatrix@1.17.21 mcp . --profile=all
npx -y weavatrix@1.17.21 mcp . --profile=code
npx -y weavatrix@1.17.21 mcp . --profile=seo
npx -y weavatrix@1.17.21 mcp . --profile=n8n
npx -y weavatrix@1.17.21 mcp . --profile=dify
npx -y weavatrix@1.17.21 mcp . --profile=agent
npx -y weavatrix@1.17.21 mcp . --profile=diagram
npx -y weavatrix@1.17.21 mcp . --profile=web3
```

The npm package contains native binaries for Windows x64/arm64, macOS
x64/arm64, and glibc Linux x64/arm64. It has no install script and performs no
runtime download.

## Where data is stored

The 66 MCP tools do not modify source files. The graph they answer from is process memory. A lane that sits unused for 20 minutes unloads. There is no database. `rebuild_graph` replaces that in-memory lane. A child `repository` argument reads that child and does not move the process pin.

`search_code` keeps a resident index for the life of the process and an on-disk index at `~/.weavatrix/search/<fingerprint>/index`. On Windows that home is `USERPROFILE`; elsewhere it is `HOME`. Set `WEAVATRIX_SEARCH_HOME` to move it. A repository under the temp directory uses `<temp>/weavatrix-search-indexes` instead. The directory is created on the first search.

`git_fetch` writes a depth-1 checkout under `~/.weavatrix/fetches` and a marker file `.weavatrix-fetch` inside that checkout. Set `WEAVATRIX_FETCH_HOME` to move it. A repository under the temp directory uses `<temp>/weavatrix-fetches`. The fetch does not move the process pin and does not replace a checkout you already have.

`weavatrix-rust report` writes `index.html`, `REPORT.md`, and `data.json` into `<repo>/.weavatrix/report/`. `--out=` overrides the directory. It removes nothing. The `weavatrix` commands are `mcp`, `analyze`, `tool`, and `list-tools`. They do not write that report.

The tools read `.weavatrix/architecture.json` and do not write it. `propose_architecture_exception` returns `PROPOSAL_ONLY` and `write` `NONE`.

`coverage_map` reads the first existing report among `lcov.info`, `coverage/lcov.info`, `.weavatrix/coverage/lcov.info`, `tarpaulin-report.json`, `target/tarpaulin/tarpaulin-report.json`, `target/llvm-cov/coverage.json`, and `coverage/coverage-final.json`. It does not run tests and does not write the report. Weavatrix Quality writes `.weavatrix/coverage/lcov.info`.

`trace_api_contract` may read `.weavatrix/transport-runtime.json` or `.weavatrix/reports/transport-runtime.json` when that file is already present. It does not call the network.

### Halve every answer on a client that reads structured output

An MCP result carries the payload twice: once as `structuredContent`, and once
mirrored into a text block for clients that read only `content`. The mirror is
the pretty-printed copy, so it is the larger of the two.

```sh
npx -y weavatrix mcp . --output-format=structured
```

Measured on `run_audit` over a real repository, the response falls from 8931 to
3589 bytes, **59.8% smaller**. Whether a client reads structured output does
not change between calls, so it is chosen once at startup rather than restated
as an argument on every call; `WEAVATRIX_OUTPUT_FORMAT=structured` does the
same where a flag is awkward, and a call that names its own `output_format`
still wins.

`json` is the default and keeps the mirror, because a client that ignores
`structuredContent` would otherwise see an empty result. `text` returns only
the text block, but that block still contains serialized JSON; it is not a
summary mode. For an architecture question, call `architecture_inventory`
without arguments and summarize its bounded style hypotheses in prose.

### What the new domains actually answer

| Ask | Tool | Honest limit |
| --- | --- | --- |
| Will this MCP schema still accept yesterday’s request? | `agent_change_impact` | `string` → `integer` is incompatible. A missing tool in a partial catalog is `unconfirmed`, not removed. |
| Who calls this ABI after an event layout change? | `web3_impact` | Comment/string “calls” are not consumers. ABI equality is not a live deployment. |
| Who reads this field in an exported n8n workflow? | `n8n_trace` | Secrets stay off the graph. |
| Which Dify nodes consume `start_node.query`? | `dify_trace` | Conversation variables are directed edges, not string presence. |
| Does this Mermaid arrow prove a code call? | `diagram_*` | Arrows are `declared_architecture`, never `Calls`. |
| Does `.weavatrix/architecture.json` still hold? | `verify_architecture` | Unknown rules fail closed. |

## What an agent can ask

```text
What breaks if I change src/auth/middleware.ts?
Trace POST /api/orders through this backend and its clients.
Which production symbols are dead, and what evidence proves it?
Show duplicate implementations but suppress router boilerplate.
Which dependency violates .weavatrix/architecture.json?
Find every GraphQL, gRPC, Kafka, RabbitMQ, NATS, JMS, SQS, or SNS
contract affected by this branch.
Build the smallest source bundle needed to edit this symbol safely.
Show me this file as it was two commits ago, without a checkout.
Rank symbols for a phrase. The rank is the local token hash, not an embedding.
If I change the email recipient in this exported n8n workflow, who reads it?
If I change start_node.query in this Dify YAML, which nodes consume it?
Did this MCP catalog make `id` an integer so old string requests fail?
Which viem `decodeEventLog` sites still assume the old Deposit layout?
Is this Mermaid arrow a real call, or only declared architecture?
```

The graph is built once per revision. Impact, API traces, health findings,
architecture checks, clone families, and context bundles therefore agree about
repository identity instead of recomputing incompatible partial views.

## See it answer

Real answers from Weavatrix analyzing its own repository at commit
`ec8bf30`, abridged (`…`) and with the local root shortened. Reproduce any of
them with `weavatrix tool <name> . '<arguments>'`.

**Orient in one call** — and know exactly which repository and revision
answered:

```json
{"name": "graph_stats", "arguments": {}}
```

```json
{
  "nodes": 1294,
  "edges": 2771,
  "freshness": {"state": "CURRENT", "source_revision": "sha256:dd3d96d3…"},
  "relations": {"calls": 651, "contains": 1271, "imports": 419, "references": 314, "…": "…"},
  "repository_context": {
    "root": "…/weavatrix",
    "git_head": "ec8bf3041588623f23ec5e7ebbaff3a333da9ca7",
    "scan_revision": "sha256:dd3d96d3…",
    "graph_age_seconds": 0
  }
}
```

Every answer carries that `repository_context` block. From **1.11.1**, each MCP
process pins its launch root for the session: `open_repo` to another path is
refused unless you started with `--allow-retarget`, and omitted
`expected_repository` is filled from that pin. Still pass
`"expected_repository": "weavatrix"` when you already know the folder name — a
mismatched server fails loudly instead of answering about the wrong repository.

`change_impact` with `files` or `target` reports that blast radius even when the file matches HEAD. Those symbols are `change: "file_scope"` and `change_basis: "explicit_file"`: a hypothetical scope, not a measured diff. `status` stays COMPLETE when the tool ran. Read `evidence_completeness` and `stop_reason`. `MAX_NODES` means the combined cap omitted nodes. Impacted nodes are id, label, kind, language, and span. `semantic_link` with `query` ranks symbols by the local token hash `weavatrix-token-hash-v1`. That is not a neural embedding. `git_history` with `path` is the history of that file; without `path` it is repository HEAD history. `search_code` keeps a resident content index for the process. The first search builds it (`backend` is `liveindex`); later searches read it. A `glob` filters that index. The filesystem is scanned only when the widened search is truncated and the filter kept fewer hits than requested.

**Blast radius before you edit:**

```json
{"name": "get_dependents", "arguments": {"label": "file:src/mcp/server/mod.rs", "max_nodes": 6}}
```

```json
{
  "dependents": [
    {"distance": 1, "node": {"id": "file:src/main.rs", "language": "rust"}},
    {"distance": 1, "node": {"id": "file:src/mcp/mod.rs"}},
    {"distance": 1, "node": {"id": "file:src/mcp/server/tests/catalog.rs"}},
    {"…": "…"}
  ]
}
```

**The file as it was — no checkout** (`git_read_blob`):

```json
{"name": "git_read_blob", "arguments": {"path": "Cargo.toml", "revision": "HEAD~3", "max_bytes": 400}}
```

```json
{
  "path": "Cargo.toml",
  "revision": "70b5bc788a10ec89ab28b9ecbc005e3b9c7f9829",
  "oid": "f5f54bac00a4feb6e965c0d87c5c6d4d25782e91",
  "kind": "utf8-text",
  "lines": ["[package]", "name = \"weavatrix\"", "version = \"1.9.2\"", "…"],
  "size_bytes": 1224,
  "returned_bytes": 400,
  "truncated": true
}
```

Three commits before `ec8bf30` this package was 1.9.2; the agent reads that
follow-up to a diff without touching the worktree. Binary blobs fail closed
instead of being decoded into garbage.

## The 66 operations

| Workflow | Operations |
| --- | --- |
| Graph orientation | `graph_stats`, `get_node`, `get_neighbors`, `query_graph`, `god_nodes`, `shortest_path`, `get_community`, `list_communities`, `module_map`, `build_graph` |
| Change impact | `get_dependents`, `change_impact`, `select_tests`, `verified_change`, `prepare_change`, `graph_diff` |
| Exact source context | `search_code`, `read_source`, `inspect_symbol`, `go_to_definition`, `find_references`, `context_bundle`, `map_stacktrace` |
| Health and quality | `find_duplicates`, `find_dead_code`, `run_audit`, `coverage_map`, `hot_path_review`, `perf_attribution` |
| APIs and transports | `list_endpoints`, `trace_endpoint`, `trace_api_contract` |
| Architecture | `architecture_inventory`, `get_architecture_contract`, `verify_architecture`, `verify_capabilities`, `explain_architecture_violation`, `propose_architecture_exception` |
| Local CI | `ci_restrictions`, `ci_protection`, `explain_restriction` |
| Git and repositories | `git_history`, `git_read_blob`, `cross_repo_git`, `git_fetch`, `open_repo`, `list_known_repos`, `rebuild_graph` |
| Native extensions | `semantic_link` |
| n8n workflows | `n8n_inventory`, `n8n_trace`, `n8n_context` |
| Dify apps | `dify_inventory`, `dify_trace`, `dify_context` |
| Agent packages | `agent_inventory`, `agent_trace`, `agent_context`, `agent_change_impact` |
| Mermaid diagrams | `diagram_inventory`, `diagram_trace`, `diagram_context` |
| Web3 integration | `web3_inventory`, `web3_trace`, `web3_impact`, `web3_context` |

`coverage_map` is an ingest, not a test runner. Pair it with Weavatrix
Quality `quality_run`, which writes `.weavatrix/coverage/lcov.info` onto
the engine search path. A missing report is unmeasured, not 0%.

Every operation leaves the analyzed repository unchanged.
`git_fetch` writes only its cache: a depth-1 checkout of one URL. The launch
root stays pinned.
Pagination and explicit limits bound large neighborhoods, histories, searches,
and contract inventories.

`build_graph` and `architecture_inventory` now share one typed build model.
`architecture_inventory` defaults to `detail:"summary"`: complete graph
totals, representative component paths, dominant coupling, and clearly
labeled cycle candidates in a bounded response. It also reports independent
style hypotheses for modular source organization, onion dependencies,
ports-and-adapters, layered dependencies, and deployment topology. Each
hypothesis states its evidence, contradictions, unknowns, and status; the
declared contract style is never treated as proof. Request `detail:"full"` for
paged edges and source evidence; `output_format:"text"` does not reduce detail.
In Rust, an explicit `impl Trait for Type` can support onion or
ports-and-adapters findings; an inherent `impl Type` cannot.
They preserve nested Cargo, npm/TypeScript, Go, and Python components,
many-to-many declared memberships, collision-free identities, configuration
predicates, and immutable source evidence. Component totals and SCC/cycle
witnesses are computed on the complete projection before pagination, so a
response cap cannot change the graph verdict. Quotient component cycles are
reported as architectural cycles, not mislabeled as symbol recursion.

`ci_restrictions` reuses that target-aware topology while reading local GitHub
Actions workflows and literal checks. Root files, repeated commands, UTF-8 BOM
offsets, optional events, base branches, and changed-path scenarios retain
their exact evidence. Dynamic conditions, mutually exclusive configuration
unions, actual runs, and remote required checks remain explicit unknowns; a
workflow file alone never establishes a passing gate.

## How to call each operation

These descriptions come from `tools/list` on MCP 1.17.21 with `--profile=all`. Check each tool’s `inputSchema` for accepted parameters. Every call may also pass `output_format` (`json` by default; `structured` drops the text mirror), `expected_repository` (the call fails when the active root differs), `repository` (a child directory of the launch root; the process pin does not move), and `agent` (stored on `list_known_repos`, default `unset`).

**`graph_stats`.** Graph size, relation counts, the evidence split, and build freshness for the active repository. evidence counts edges that carry extractor evidence; `evidence_share` is that split, not a coverage percentage. freshness.state CURRENT means the loaded snapshot still matches the revision it was built from, not that a disk walk just ran. `include_capabilities` attaches the compiled capability matrix. revision is the scan revision; `repository_context` adds the root, Git HEAD, and `graph_age_seconds` (wall-clock age). Every walk skips .git, .hg, .svn, .venv, __pycache__, `node_modules`, target, vendor, and agent worktrees (.worktrees, .claude/worktrees) at any depth, and build, dist, and coverage only directly under the root; a nested build/ is source. `scan_exclusions.directories` lists, at most 20, skipped directories holding files the graph would read that the repository's own ignore files do not exclude, each with path, reason, and `candidate_files`; reason `git_info_exclude` or `git_global_excludes` marks a directory only .git/info/exclude or the global excludes file removes (honoured at a work tree root, as Git does); truncated says more may qualify. `non_product_node_kinds` counts nodes from tests, fixtures, data files and cfg(test) modules; `node_kinds` minus it is the product census.

**`get_node`.** Resolve one exact graph node by symbol label or exact graph id. One match returns the node plus its incoming and outgoing degree. A missing label is an error, node not found. A label matching several nodes is an error listing up to eight ids; pass one of them. There is no AMBIGUOUS candidate list here: use `find_references` or `go_to_definition` for candidates.

**`get_neighbors`.** Direct typed incoming and outgoing edges of one node (symbol label or exact graph id). The seed and each neighbor are id, label, kind, language, and span unless `response_detail` is full; a compact row adds direction, relation, and, when present, coupling and the call line. `relation_filter` keeps named relations; a name no edge carries is an error. `max_results` pages the rows (default 50, maximum 500) and cursor continues. Test and classified neighbors stay out unless `include_tests` or `include_classified` is set. A missing or ambiguous label is an error; pass an id from the error text.

**`query_graph`.** Bounded BFS or DFS from exact seeds or a ranked question (query is an alias of question). Tokens rank nodes by label hits, then tokens matched, then score; a file whose stem equals an on-label token outranks a function with one exact label match. `seed_symbols` and `seed_files` stay exact and are not re-ranked. mode dfs is depth-first and bfs (the default) breadth-first; a chosen mode is echoed as traversal. Nodes are id, label, kind, language, and span; edges are source, target, kind, and, when present, coupling and the call line; call `get_node` for more. intent callers walks incoming edges and callees or imports outgoing ones unless `flow_direction` is set; the word call in the question can set it. `max_nodes` caps nodes beyond the seeds; omitted.count counts the hops it cut and `include_frontier` lists them. `token_budget` trims the frontier, then alternatives, then edges, then nodes; fit is measured on the whole answer.

**`god_nodes`.** Rank high-connectivity production nodes, preferring callers in other files. Files, modules, constants, stylesheets, and ubiquitous type names are skipped. Each node is id, label, kind, language, and span. `top_n` limits the list; `include_classified` adds nodes the default view hides. A static connectivity rank, not a runtime profile: use `hot_path_review` for complexity times call fan-in and `perf_attribution` for your own measurements.

**`shortest_path`.** Shortest typed path from `source` to `target`, each a label or exact graph id. An ambiguous end returns state AMBIGUOUS, found false, role `source` or `target`, and up to 32 candidates (the `source` side first when both are); pass a candidate id next. A missing label is an error, node not found; no near name is chosen. `path_kind` restricts hop relations. A mixed path is never an execution chain: read `path_kind` and is_execution_chain. `max_hops` defaults to 8 and `max_edges`, the edges the search may examine (at least 1), to 1000000, enough for the whole graph of a `repository` with several hundred thousand edges; edges_examined says how many were looked at. bounded_out with evidence_completeness INCOMPLETE means a cap stopped the search: stop_reason MAX_EDGES or MAX_HOPS names it and stop_detail says which parameter to raise, so found false there is not evidence of no path. found false with COMPLETE means the graph holds no path for these relations and direction.

**`get_dependents`.** Bounded transitive reverse blast radius: who depends on one symbol (label) or on the declarations in one file (path). With both, an ambiguous label is the declaration in that file. The seed and each dependent are id, label, kind, language, and span. depth and `max_nodes` bound the walk; `seed_count` counts the seeds and omitted.count the hops the cap cut. A missing label, or an ambiguous one without a distinguishing path, is an error that lists ids.

**`change_impact`.** Read-only blast radius of a change. files (or the deprecated target alias) names files: a file with no measured diff seeds its symbols as change `file_scope`, a hypothetical scope and not a git edit. base, `base_ref`, `head_ref`, or diff selects a measured change. status stays COMPLETE when the tool ran: read `evidence_completeness` and `stop_reason` (`MAX_NODES` means the combined `max_nodes` cap omitted nodes). Impacted nodes are id, label, kind, language, and span; `impact_witnesses` rows name their node by `node_id`, and contains rows are counted on `impact_witnesses_contains_omitted` instead of listed. `changed_symbols` lists walked edits first; a `line_shift` only moved and is never walked. `changed_files` keeps 100 rows and git.changes 20, each with _total and _truncated, unless `response_detail` is full. `token_budget` fits the top-level answer, prioritizing changed symbols, nearby production dependents and their witnesses. It reports omitted rows, and a budget below the minimum reply is an error. Measured coverage and `ci_protection` are not included.

**`map_stacktrace`.** Map stack-trace text onto repository files and symbols; text is the raw trace and is required. A frame that names a repository file resolves when its line maps onto a node; frames outside the repository stay unresolved. `max_frames` caps the mapped frames; `total_frames` counts them all and a cut is INCOMPLETE. No debugger is attached, no remote symbol is fetched, and no code runs.

**`select_tests`.** Select the test files a change most plausibly needs to run. detail=plan reports at most five tests by default, starting with changed suites and then concrete calls to changed symbols. It lists symbols without a static witness and checks literal dispatcher arguments through forwarding calls. A dispatch witness gives the key and its call-site location. HTTP witnesses follow supported JavaScript and TypeScript fetch helpers to an exact served method and route, its registration and handler, and the changed symbols reached by the handler. detail=candidates (default) keeps the broader signals below. Pass files (or the deprecated target alias) or a git range through base, `base_ref`, `head_ref`, or diff. Evidence: a changed test file; a changed source file's own tests (`in_file_tests`, with the test names); runner name overlap; a dependent within depth (default and maximum 6); a `dispatch_key`. A dispatch hub is a function whose calls fan out through 6 or more match or switch arms keyed by string literals, such as a tool registry: a suite that names, as a string literal, a key whose handler reaches the change gets `dispatch_key` (key, hub, via), and a suite that reaches the change only through the hub's file without naming such a key is a `hub_dependent`, listed by path in `weak_tests` and counted in `weak_total`, never in tests. `dispatch_keys` lists the reaching keys. A parent-directory mention (at least 5 characters, not generic such as src or tests) corroborates code evidence or introduces a suite when there is no stronger evidence for the changed file; suites order by their evidence's distance, strongest reason, reason count, then path. Each suite lists 3 reasons and `reasons_total`. status is `INCOMPLETE` when a bound in limits (`max_depth`, `max_nodes`, `max_work`, `max_symbols`, `max_tests`) cut a walk or the listed suites; `unindexed_files` are changed files the graph lacks. An empty tests array means no static match, not that the repository has no tests. `coverage_evidence`.present stays false: no per-test coverage is read. `max_tests` caps tests plus `weak_tests` (default 100, maximum 500); `max_nodes` caps the dependent walk (default 1000, maximum 2000) and 4 times it the symbol walk. Tests are not run.

**`git_history`.** Bounded Git history from the object store; the git executable is not launched. path selects commits touching that file or directory; omit it for HEAD history. `history_truncated` true means a parent commit is missing (the shallow-clone boundary); a missing start object is still an error. Hitting `max_commits` leaves `history_truncated` false on a repository-wide walk; a file history also treats the scan cap as truncation. months limits repository history and revision picks the start commit. `include_analytics` adds hotspots and co-change by diffing every selected commit; `first_parent`, `min_pair_count`, `max_pairs`, and `top_n` tune it. `token_budget` trims commits from the tail. status COMPLETE means the walk answered.

**`git_read_blob`.** Bounded UTF-8 file content at an immutable Git revision or blob oid, without a checkout. Pass path plus revision (default HEAD), or oid for a blob object. A non-blob or binary object is an error: only text evidence is served. `max_bytes` defaults to 262144 (1 to 2000000); truncated true means the cap cut the text on a character boundary. lines is the text split on newlines; `token_budget` can trim it. Use `read_source` for the current worktree.

**`cross_repo_git`.** Parallel histories, shared commits, or diffs across named local repositories. repositories is required and must not be empty; each entry is a path string or an object with path. action selects the comparison. Reads local git data only and keeps the launch root pinned; call `git_fetch` first when the other repository is only a remote URL.

**`git_fetch`.** Shallow-clone one Git URL at one ref (depth 1) into a local cache and return that checkout. url is required; a URL that embeds credentials is refused. ref defaults to the remote HEAD. This launches git and writes only the cache. The process root stays pinned and `open_repo` still needs --allow-retarget; `git_history` still reads the active repository, and the cache is no substitute for a checkout you already have open.

**`verified_change`.** Composite pre-commit evidence and a conservative verdict; source is never written (`source_mutation` NONE). task is required and stored on the report. phase plan (the default) embeds at most 4 edit contexts (editContextsTotal and editContextsTruncated report more), each with at most 8 relationship rows, and leaves audit, duplicates, architecture, and the graph baseline PLANNED. phase verify runs the audit, duplicate ratchet, and architecture check; `duplicate_ratchet`, `api_contract`, tests, and `run_tests` choose those sections. `impact_depth` and `max_impact_nodes` bound the blast radius. Selected symbols are compact nodes; data-flow edges are source, target, kind, and, when present, coupling and the call line, bounded by `data_flow_depth` and `max_data_flow_edges`. verdict PASS can show zero `changed_files` when the scope is hypothetical. detail summary shortens sections (a plan architecture keeps the first files and groups the rest by component with rule ids); detail.summarized lists the shortened ones, and a PLANNED or SKIPPED stub stays as it is. The verdict and blockers always read the complete checks.

**`trace_api_contract`.** Cross-repository HTTP, GraphQL, gRPC, and event-transport contract evidence. backend (the provider root) and clients (one path string or 1 to 20 client roots) are required. A client with no static call matching the backend returns `NO_STATIC_CLIENT_MATCH`: an honest miss, not a fabricated binding. HTTP endpoints are routes a visible backend source exposes. A client URL (a literal, a ${...} template, or a + concatenation) matches a route segment by segment: a leading dynamic part is a base URL (`TEMPLATE_PREFIX`) and a segment, literal or computed, that fills a route parameter is `TEMPLATE_PARAM`, so /api/orders never matches /api/orders-archive. Like a router, a call binds to the most specific route that accepts its method (/api/users/me before /api/users/:id), and it is a method mismatch only when no served endpoint of a matching route accepts its method; filters and bounds never change that decision, they only choose the rows shown. transport filters the blocks; method (upper-cased) and path compare exactly against the route label; `changed_files` keeps endpoints exposed in, or bound to a handler in, those files, and the filters block names files not in the graph. `response_detail` full adds the backend endpoint node and callsite text; `include_tests` and `include_classified` add those nodes. `max_endpoints`, `max_matches`, `max_source_files`, `max_source_file_bytes`, `page_size`, `per_item_limit`, and cursor bound the answer; a bound that drops rows is INCOMPLETE with a reason. `unmatched_endpoint_rows` lists, on the same page and cursor, the method, path, and declaring file and line of each endpoint no client reaches; `unmatched_endpoints` counts them all. `runtime_evidence_files` is evidence you already have (no network call), limited by `runtime_evidence_max_age_hours`. Event rows whose transport comes only from a file-level import are `inferred_transport_evidence` and do not block the release gate.

**`get_community`.** Return one community. `community_id` is the `list_communities` index as a non-negative integer or digit string ("00" is 0); an empty string, sign, float, underscore, or negative is an error, and an index past the end is community not found. Omitting `community_id` returns the `list_communities` answer. The answer is that community without a communities array; `max_nodes` and cursor page its members. view, resolution, and `hub_degree` tune the cut; `include_non_product` keeps non-product nodes.

**`search_code`.** Literal or Rust-regex (`is_regex`) search of the process-resident content index (backend liveindex); query is required, and the first search in a process builds the index. glob filters the index and does not force-include paths the snapshot skipped. The filesystem is scanned only when the widened index search is truncated and the filter kept fewer hits than requested. before and after add context lines to each match; `max_results` and `token_budget` cap the hits. File text only: use `query_graph` or `semantic_link` for graph symbols.

**`read_source`.** Bounded source text from the current worktree: label for the span of one graph node, or path for a repository file. A node with no span, or a missing or ambiguous label, is an error; pass an id. `start_line`, before, and after choose the window around that span or line 1; with a label, after counts from the span's last line. `token_budget` trims the text from the tail and reports what was dropped. Use `git_read_blob` for another revision.

**`inspect_symbol`.** Definition, direct relationships, and a source window for one symbol. Pass label, or path, line, and column together (1-based); a partial position is an error. A position with no occurrence returns state UNRESOLVED and does not guess by name. A label resolves exactly: missing is node not found, and several matches is an error that lists ids. `max_references` caps relationship edges, `context_lines` sets the source window, precision accepts only graph, and `scip_path` reads an existing SCIP index only.

**`go_to_definition`.** Resolve a symbol to its definition. Pass label, or path, line, and column together (1-based); a source position never guesses by name, and an unresolved one omits definition. One label match resolves. Several return state AMBIGUOUS, up to 32 candidates, and `candidates_total` without picking; pass a candidate id next. A missing label is state UNRESOLVED, not an error. `scip_path` reads an existing SCIP index only.

**`find_references`.** Occurrences of one symbol from the graph and, when present, an on-disk SCIP index; no language server is spawned and no index is written. Pass label, or path, line, and column together (1-based); a partial position is an error. An ambiguous label returns state AMBIGUOUS and candidates instead of failing (pass a candidate id next); a missing label is an error. Test and classified rows stay out unless `include_tests` or `include_classified` is set; the definition row stays. `max_results` and cursor page the rows.

**`context_bundle`.** Task-aware source bundle with category quotas and deduplication. Pass label for one exact node (a file label resolves the file node), or path, line, and column together (1-based) for the symbol on that line; a partial position is an error, and an unresolved one returns the inspection with `related_source` empty. The subject is id, label, kind, language, and span; relationship rows match compact `get_neighbors`. intent biases which related files are kept, so a large fan-in cannot hide one callee. `max_related` defaults to 10. `token_budget` trims related source and relationships first and never drops the target symbol's own source. `scip_path` reads an existing index only.

**`find_duplicates`.** Deterministic Type-1, Type-2, and Type-3 clone families: a structural review that deletes nothing. Files named .gen. or .generated., or whose header says openapi-generator.tech generated them, are boilerplate unless `include_boilerplate` is set. repositories (one to eight local directories) compares those trees and reports when a Cargo, npm, Go, or Python package from one is required by another; an empty list is an error. `include_strings` and generated-header detection apply to the single-repository call only. That call reads exactly the files the graph scanner selected, so agent worktrees and directories Git excludes are not compared; files under a nested build, dist, or coverage directory get a function-fragment pass of their own (`statistics.nested_output_files`). `statistics.detector_runs` and `fragment_only_files` appear when the detector had to run below the root, and `statistics.skipped_common_buckets` counts token sequences too common to pair on. A detector limit is an error that names the limit, never an empty result.

**`find_dead_code`.** Conservative unreferenced-symbol review queue: a candidate is a review item, not proof that deleting it is safe. Go main.go and func main are entry points. A node no entry point reaches scores 25 as a file, 50 when exported and 85 otherwise; a Rust, JavaScript or TypeScript function in a reachable file that nothing calls, references or imports scores 85, or 25 when exported, and tests, main and the exports of an entry file are skipped. Bounded static analysis never reaches 100. A type-only import does not keep its target live; a file compiled in by `include_str!`, `include_bytes!` or `include!` does. Each candidate is id, label, kind, language, and span. Candidates are sorted strongest first, so `top_n` cuts the weakest tier; `total_candidates` counts them all. `entry_points` holds at most 10 of the `entry_point_count` entry points, those under path when path is set. path and kinds narrow the queue, and `include_tests` and `include_classified` add those nodes.

**`run_audit`.** Repository structure and evidence-completeness audit. Cycles are production file-level runtime dependencies, not containment edges or type-only imports. category collects one section; `min_severity` and `max_findings` bound the findings. At least 200 parsed edges with resolved edges under one fifth of them is REVIEW. `include_capabilities` adds the build capability matrix. `include_tests` attaches revision-bound external test evidence from `test_evidence` or `test_evidence_path`; the engine never runs the suite. `base_ref` and debt scope the audit to a change, the usable size; an unscoped call on a large tree is the full census. `include_classified` adds hidden nodes. Dependency and runtime rules read production files only; scope counts production, test, and classified files, names the largest classified directories it did not read, and carries `scan_exclusions` when the directory policy skipped readable files.

**`coverage_map`.** Hang an existing LCOV, Istanbul, Tarpaulin, or LLVM report onto graph nodes; tests are not run and no percentage is invented. Opens the first of lcov.info, coverage/lcov.info, .weavatrix/coverage/lcov.info, tarpaulin-report.json, target/tarpaulin/tarpaulin-report.json, target/llvm-cov/coverage.json, and coverage/coverage-final.json. `measured_coverage.present` true means a report was parsed; false with a complete status is unmeasured, not 0% and not a pass. path limits the map to one file; `top_n` caps the rows.

**`hot_path_review`.** Rank functions by static complexity times resolved call fan-in (the score is defined on `min_score`). `min_score`, `cyclomatic_threshold`, `call_threshold`, and `loop_depth_threshold` are floors. path limits the ranking to one file, `top_n` caps the rows, and `include_tests` and `include_classified` add those nodes. Graph only, no profiler: use `perf_attribution` when you have a measurement table.

**`perf_attribution`.** Correlate a measurement table you already wrote with the declarations that changed between its revisions; the engine measures nothing itself. `measurements_file` and metric are required. A missing file is a read error naming the path, not an empty attribution. Unresolvable revisions are skipped. `revision_column`, `min_delta_percent`, and `max_revisions` shape the walk, and each distinct revision costs one analysis. A declaration that only moved with identical text is counted per step in `line_shifted_symbols` or `moved_symbols` and is not blamed.

**`list_communities`.** List derived subsystems, or weak-coupling components with view connectivity. Subsystems start as directories; two merge when they share at least resolution (default 2) coupled file pairs and the merge raises modularity within their connected part, so a group coupled to nothing else never moves a key. A shared utility (`hub_degree`, default 3, or more dependent files from two or more other directories) stays in its directory and its edges never merge; a group of mostly utilities is kind utility. A directory with one coupled file joins the group it couples with most (a utility, only its parent directory's). Files with no coupling are counted in isolated, never listed as one-file communities. Each row carries `community_id` for `get_community`; `communities_total` counts them all. `top_n` limits the communities (default 20), the isolated sample, and the boundaries to edges touching them; `boundaries_total` and `boundaries_truncated` report the cut. resolution and `hub_degree` must be at least 1. `include_non_product` keeps test and generated nodes. A graph clustering: use `module_map` for folders and `build_graph` for package workspaces.

**`module_map`.** Production folder map at one directory depth (default 1, the top-level folders). Rows are directories and their files, not communities (`list_communities`) or package workspaces (`build_graph`). `top_n` caps the modules; `include_non_product` adds test and other non-product trees. `scan_exclusions` appears only when the directory policy skipped a directory holding readable files; see `graph_stats`.

**`build_graph`.** Workspace, target, and runner topology from manifest evidence; no lockfile is read and no build tool runs. Without `max_members`, full member records are capped at 500 members, 16 targets, 32 dependencies, and 24 modules. `max_members` (1 to 2000; another value is an error) sets the member cap, is echoed, and shortens each member to 4 targets, 8 dependencies, and 4 modules without condition trees. Tasks stay full objects capped at 50; runners are capped at 200. `internal_dependencies` follow the dependency cap with _total and _truncated. A registry dependency (an npm range or tag, a Cargo version, a Python requirement) is `EXTERNAL_DECLARATION`; a local spec no member claims (npm workspace:, file:, link:) stays unresolved. A Cargo build.rs or package.build is a custom-build target that build-dependencies name as `source_target`. Entity ids name the repository by a 64-bit digest of its root. status is INCOMPLETE when a cap drops rows, capture is incomplete, diagnostics exist, or a dependency stays unresolved (`analysis.unknowns_total`). The same model feeds `architecture_inventory`.

**`list_endpoints`.** Inventory statically extracted HTTP endpoints as compact nodes: id, label, kind, language, and span. `max_results` and cursor page the list; `endpoints_total` is the full count and `has_more` says more exist. method and path filter it. An empty list means no extracted route, not a failure. Extraction covers hand-rolled method and pathname checks, a Next.js App Router file exporting an HTTP method (the URL comes from the file path), a Go struct embedding Unimplemented*Server (gRPC Service/Method), and a file whose first statement is "use server" (ACTION /path/name per exported function); page, layout, and route modules keep their own rules. `include_classified` adds hidden nodes.

**`trace_endpoint`.** Resolve one HTTP endpoint to its handler and return the handler's bounded outgoing call path; path is required, and method, match, and `handler_file` narrow the candidates. The handler is the last name passed to the route registration (earlier names are middleware), the function a decorator or route attribute is written on, the method value in a script route table, or the calls inside a function literal passed inline; handler reports resolution, ids, middleware and registered_at. Rows are ranked by call distance from the handler. A route mounted under a router prefix resolves by its full URL. A miss returns state NOT_FOUND, an empty path, and up to 25 available_endpoints labels. Several handlers return state AMBIGUOUS and candidates; pass `handler_file` to pick one, and a `handler_file` that matches several files is an error listing them. A route written only by test code is traced with test_sourced true and a note; production routes win over it. A registration whose handler the graph cannot resolve is state INCOMPLETE and shows only where it is registered. `max_depth` (default 4), `max_nodes` (default 30), `max_excerpts` (default 8), and `context_lines` bound the walk and the source excerpts; compact route tables default to 12 nodes and two short source windows; a capped walk is state INCOMPLETE with omitted_count. `token_budget` keeps the registration and resolved handler, then favors one static call chain. A cut is INCOMPLETE and a budget below the minimum evidence is an error. `response_detail` sets the row shape. `include_classified` adds hidden nodes. Dynamic dispatch that is not proved stays unresolved.

**`rebuild_graph`.** Rebuild the in-memory graph of the active repository and store it on the session lane; no source file is written. Returns node and edge counts before and after, plus mode, precision, scope, `files_scanned`, and `files_parsed`. mode full (the default) parses every scanned file, no-tests drops test paths, and tests-only keeps only them. scope limits parsing to one repository-relative file or directory; an empty scope, an absolute path, or .. is an error, and a cut marks the snapshot incomplete. precision must be graph or omitted. A child repository argument rebuilds that child without moving the process pin. Call `graph_stats` for the census.

**`graph_diff`.** Compare the current snapshot with an immutable Git revision. `base_ref` is required; `head_ref` defaults to the worktree. detail `file_pairs` (the default) aggregates edge churn by source file, target file, and relation; detail edges returns edge provenance and is larger. A declaration that only moved line is paired by file, kind and name: identical content is counted in `relocations.nodes_line_shifted`, changed content is in nodes.changed (`matched_by` `line_free_id`), and a unique same-text declaration elsewhere is in nodes.moved; edges that only moved are counted in `relocations.edges_line_shifted`. path limits the diff to the nodes of one file or directory and the edges that touch them (a path with no node in either revision is an error), `max_results` pages, and `token_budget` trims the tail. Reads git objects without a checkout. `ci_protection` is not included.

**`get_architecture_contract`.** Read the local target-architecture contract .weavatrix/architecture.json. state CONFIGURED returns the contract, its `contract_diagnostics`, and a bounded observed summary; no file returns not-configured guidance and a starter. action preview with no file returns state PREVIEW, the derived starter, and write NONE. This server never writes the contract, so action approve is an error; action preview with `candidate_contract` normalizes and validates that candidate as the file would be and returns state PREVIEW with the verdict it would produce, each list capped at 20 rows beside its _total; an invalid candidate is an error. The declared style is not evidence: call `architecture_inventory` for hypotheses and `verify_architecture` for the verdict.

**`architecture_inventory`.** Evidence-bounded architecture hypotheses from observed code and typed dependencies: modular source, onion, ports-and-adapters, layered, and deployment topology; the declared target style is not evidence. detection names the highest-ranked observed style and every design pattern whose cues hit, with a structure cue when the title differs; detection.gaps names unfinished patterns and proved ones that should replace a weaker one; detection.health summarizes style, proved and named patterns, and open gaps (uncontrolled code is counted but does not by itself raise health; style smells stay on health.smells); `detection.rule_reference` counts the rule table by proof. A cross-directory port or an inward directory chain can name the style when the folder title is wrong, and mvc, mvp, mvvm, or cqrs can name it when no ranked style cleared. architecture.idiom names a language layout present in the tree, and names the style only after ranked styles miss. The summary and a compact page carry the same hypotheses overview. `architecture_hypotheses.evidence` is inline up to 6000 bytes and past that a digest of hypothesis, pattern, gap, and health names and statuses; `response_detail` full returns it unabridged on the first page with signals, smell paths, notes, `pattern_catalog`, `style_rank`, and detection.closure (each pattern proved from structure, hinted, or only titled). repositories, one to eight, adds detection.services with nodes, package links, a topology, gaps, and weak spots. Names and cues are the replaceable rule table weavatrix.architecture-rules.v1. The default summary has complete graph totals, representative paths, dominant coupling, and cycle candidates; detail full pages every list in step, hypotheses on the first page only (later pages name them in `repeated_sections_omitted`). `analysis_id` is computed before paging. status is INCOMPLETE on a diagnostic, incomplete capture, rows past the page, more than 50 cyclic SCCs, or a condensation past its component, edge, or generation cap. `token_budget` can trim a summary or page and mark it INCOMPLETE; a cut list resumes at its first dropped row on the next page.

**`ci_restrictions`.** Local GitHub Actions jobs, literal check invocations, configured restrictions, and the enforcement this tree does not show. A workflow is not a run and not a remote required check. Each && or ; command of a run line is recognised (`cargo doc` counts as warnings-denied only when `RUSTDOCFLAGS` from workflow, job, or step env or an inline prefix holds -D warnings; `cargo package` and `cargo publish --dry-run` are packaging checks), and an npm run script a step names is followed one level; a check nested in a script never applies where its invoking step does not. ${{ }} run commands, shell control flow (if, case, loops, a || fallback other than true), and mutually exclusive configuration unions stay unknown in unresolved, and status stays INCOMPLETE while unresolved entries remain. Every run step is a restriction or an unresolved entry. `continue_on_error` is FALSE when absent, TRUE only for a literal true, and EXPRESSION otherwise. Without `max_results` the restrictions array is capped at 100 (maximum 500); `max_results` caps restrictions and slims the workflow and config side channels (a job's steps become a count). scope is a substring of the workflow path; one matching no workflow returns `NOT_FOUND` with up to 20 `scope_available` paths. scenario selects the changed-path case: event is a GitHub Actions event name in any case, refs/heads/ is dropped from branch, tag (push only, or a refs/tags/ branch) names a pushed tag, and `changed_files` are repository-relative (an empty, absolute, or .. path is an error). A push filter listing only tags never runs for a branch push, one listing only branches never runs for a tag push, and paths are not checked for a tag push. `config_inputs.read` lists the files the answer cites; `inventory_total` counts every config input. `token_budget` trims `config_inputs.read`, workflows, and unresolved before restrictions, and each cut list's _truncated flag says so. A `cargo_test` row's `target_kinds` lists the Cargo target kinds its flags build and is omitted when empty. Pass a restrictions row id to `explain_restriction`. This is not `ci_protection`.

**`ci_protection`.** Candidate local checks and declared architecture-rule bindings for an explicit file list; files is required. No git diff is read and no workflow runs. A worktree file the graph does not hold is `in_graph` false and UNMATCHED with an `unmatched_reason`, binds to no member, is counted in `unmatched_total`, and makes the answer INCOMPLETE. Membership and component ids are path labels. A cargo test candidate selects the targets its flags build: plain cargo test the lib, bin, test, and example targets, --all-targets benches too, and --test NAME only that test. A file whose binding cannot be proved returns INCOMPLETE with an explicit reason. `change_impact`, `graph_diff`, `verified_change`, and `prepare_change` do not include this block.

**`explain_restriction`.** Explain one local restriction: its invocation, when it applies, and the evidence it lacks. id is required and comes from a `ci_restrictions` row. A known id returns status FOUND, an unknown one `NOT_FOUND`. INCOMPLETE means the restriction list was truncated past 500, so the id might be on a later page. scenario is forwarded to the same report. A local workflow is not execution and not remote merge enforcement.

**`prepare_change`.** Select the architecture rules that name an intended edit. files is a required array of repository paths; intent is an optional note, echoed and not executed. Each file returns its contract component and the rules that apply to it. No contract yields state `NOT_CONFIGURED`, a starter contract, and write NONE. It neither verifies the graph nor writes .weavatrix/architecture.json: call `verify_architecture` for the verdict.

**`verify_architecture`.** Verify graph dependencies against the active .weavatrix/architecture.json; the contract is not edited. No contract returns state `NOT_CONFIGURED`, enforceable false, empty new, a starter, and write NONE. A loaded contract is enforceable unless an error row in `contract_diagnostics` says why not: state BLOCKED means new is non-empty or the contract cannot be enforced, and is the verdict on the current tree; PASS means new is empty. new[].fingerprint is the argument to `explain_architecture_violation` and `propose_architecture_exception`. Each blocking row carries rule.id, rule.action, and rule.severity; unknown rule actions fail closed. warnings are warn-severity rules that do not block, existing are baselined fingerprints, excepted are accepted exceptions, and fixed are baseline fingerprints no longer present. enforcement strict blocks baselined fingerprints too; `exceptions_ignored` and `exceptions_stale` name expired and unmatched exceptions. Each runtime cycle is its own budget.runtimeCycles row fingerprinted by its member set, so an exception accepts that cycle only. A warn row `component_files_not_scanned` names a directory inside a component that the scan policy excludes. `max_results` (default 50, 0 for all) caps each list beside its _total.

**`verify_capabilities`.** Resolve declared capabilities in .weavatrix/architecture.json against the static endpoints this revision exposes, in both directions; nothing is deployed. No contract returns state `NOT_CONFIGURED` with the unmapped endpoints; a contract without a capabilities section returns `NOT_DECLARED`, enforceable false, and a starter. Otherwise BLOCKED or PASS reports served, drifted, and orphaned claims. `max_results` trims unmapped, and `unmapped_total` is the full count. `include_tests` and `include_classified` add those endpoints.

**`explain_architecture_violation`.** Explain one active contract violation; fingerprint is required and comes from `verify_architecture` new or another active row. A fingerprint that is not an active violation, including a placeholder such as none, returns state `NOT_FOUND` and invents nothing. A hit returns state EXPLAINED, the fingerprint, its bucket, whether it blocks, and a brief violation. No contract returns the not-configured response. Nothing is written.

**`propose_architecture_exception`.** Return a reviewable exception proposal; nothing is written or approved. fingerprint (from an active `verify_architecture` violation) and reason are required. An unknown fingerprint returns state `NOT_FOUND`. A hit returns state `PROPOSAL_ONLY`, write NONE, its bucket with notes, and a proposal echoing fingerprint, reason, the optional expires, and a brief violation; an excepted one returns `ALREADY_EXCEPTED`. reason must not be empty and expires is a YYYY-MM-DD date. Save and review the exception yourself in .weavatrix/architecture.json.

**`open_repo`.** Retarget this process to another local repository; path is required. Refused unless the process was started with --allow-retarget; otherwise the launch root stays fixed and a child graph is read with the repository argument of the tool you want. build defaults to true; a build uses mode full (the default), no-tests, or tests-only, and precision graph or omitted (anything else is an error). scope is not an `open_repo` argument. With build false and that root already loaded, the cached graph is reused and `mode_applied` is false; a fresh build sets `mode_applied` true and reports `files_scanned` and `files_parsed`. Graphs unused for 20 minutes unload. This is not a way to escape a pin.

**`list_known_repos`.** The graphs this process has open and the recent request log: a session log, not a scan of the disk. `recent_requests` rows carry agent, repository, tool, time, reused, and ok, newest first; `recent_requests_total` counts the retained log and `requests_total` counts completed calls. A repository inside the launch root is named by its relative path, and . is the launch root. agent comes from each call's agent argument, truncated to about 80 characters, and is unset when omitted. There is no separate request id.

**`semantic_link`.** Rank symbols for a text query with the deterministic, local, lexical token hash weavatrix-token-hash-v1 over the symbol name, the path, up to 12 nearby doc-comment lines, the declaration line, and up to 24 body lines; test paths rank lower. A neural embedding is a different input: pass caller-supplied vectors instead, and omit query only then.

**`n8n_inventory`.** List n8n workflows, nodes, entry points, and analysis bounds from exported JSON already in the repository. path is an optional file or path fragment; a fragment can match tests/fixtures, which are real exports, not hidden. `max_results` is 1 to 500 (default 200); bounds.found, bounds.shown, and bounds.truncated describe the page. An empty workflows array means nothing matched. Secrets stay off the graph; n8n is not called and nothing is deployed.

**`n8n_trace`.** Upstream and downstream n8n port flow, output dependencies, and static subworkflow links for one node; label is required. No match returns state EMPTY, reason no matching node, and items []; an ambiguous label is an error that lists ids. depth and `max_nodes` (1 to 500) bound the walk; cursor continues from `page.next_cursor`. Unproved expression sites stay explicit gaps. Secrets stay off the graph.

**`n8n_context`.** Bounded n8n context for one node or workflow: proved dependencies, expression sites, consumers (including Execute Workflow callers in other workflows), and the unknowns that remain; label is required and resolves among n8n nodes only. A missing label returns state EMPTY; an ambiguous one is an error. `max_related` is 1 to 200 (default 24) per section. fragments holds the selected node's own JSON object from the export, found by its enclosing braces (n8n writes parameters before id, name, and type): path, `start_line`, `end_line`, the lines shown, and the node's id, name, type, and `type_version`. A Code node adds code, its program decoded line by line; a workflow shows its top-level keys with nodes and connections collapsed. A string over 160 characters is shortened inside its quotes and listed in shortened, a tall object keeps its first 30 and last 10 lines, and a cut sets `bounds.reasons` to include fragment. Secret values are replaced by `[redacted]`. Static export structure, not a workflow run.

**`dify_inventory`.** List Dify apps, nodes, modes, and analysis bounds from exported YAML already in the repository. path is an optional file or path fragment and can match tests/fixtures. `max_results` is 1 to 500 (default 200). An empty list means nothing matched. Dify is not called and no app runs.

**`dify_trace`.** Upstream and downstream Dify port flow, selectors, and typed data relations for one node; label is required: a Dify node title, raw node id, app name, or graph id; non-Dify nodes never match. No match returns state EMPTY and items []; an ambiguous label is an error. Conversation variables are directed edges; a string that merely contains the name is not a consumer. depth, `max_nodes` (1 to 500), and cursor (`v1:<offset>`) bound the walk.

**`dify_context`.** Bounded Dify context for one node or app: dependencies, selector sites, downstream consumers (`flows_to` successors and readers of its output or of a variable it writes), its own YAML lines, and explicit gaps; label is required. label is a Dify node title, raw node id, app name, or graph id; non-Dify nodes never match. A missing label returns state EMPTY; an ambiguous one is an error. Every section is always computed; task is echoed and filters nothing. `max_related` is 1 to 200 (default 24) per section; `bounds.sections` gives found, shown, and truncated for each. Reads the export; the app is not executed.

**`agent_inventory`.** List Agent Plugins, Skills, and MCP server bindings from local package files; nothing is launched. path is an optional plugin, skill, or MCP config fragment and can match tests/fixtures. `max_results` is 1 to 500 (default 200). An empty list means no package file matched. Skill tool names are declared bindings, not proved calls.

**`agent_trace`.** Declared origin, profile, transforms, and package bindings for one plugin, skill, or MCP server; label is required. A missing label returns state EMPTY; an ambiguous one is an error that lists ids. `max_related` caps the attached rows. Undeclared authorization stays a gap. The server described is not started.

**`agent_context`.** Bounded agent-package context: declared bindings, source fragments, and explicit authorization gaps; label is required. A missing label returns state EMPTY; an ambiguous one is an error. `max_related` is 1 to 200 (default 24). allowed-tools hits are declarations, not proved calls into those tools.

**`agent_change_impact`.** Compare two MCP catalog snapshots you supply and report contract changes, adapter compensation, and declared consumers; before and after are required repository-relative paths. A missing file matches no tools: the call succeeds with empty changes and bounds.found 0, which is not a removal. A tool missing from a partial catalog is unconfirmed, not removed. A schema change such as string to integer is incompatible; duplicate tool labels are ambiguous-identity. `max_results` is 1 to 500 (default 100). Neither catalog is launched.

**`diagram_inventory`.** List Mermaid flowchart diagrams, native elements, and explicit sidecar bindings. path is an optional Mermaid file, Markdown fence, or path fragment and can match tests/fixtures. `max_results` is 1 to 500 (default 200). An empty list means no diagram matched. Arrows are not code calls.

**`diagram_trace`.** Walk `declared_architecture` arrows inside one Mermaid diagram; label is required. A missing label returns state EMPTY; an ambiguous one is an error. Hops are declared architecture, never Calls: they neither clear dead code nor prove a production edge. depth, `max_nodes` (1 to 500), and cursor (`v1:<offset>`) bound the walk.

**`diagram_context`.** Bounded Mermaid context: source fragments, explicit bindings, and gaps that remain unproved; label is required. A missing label returns state EMPTY; an ambiguous one is an error. `max_related` is 1 to 200 (default 24). An arrow without an explicit binding stays a gap.

**`web3_inventory`.** List contract ABIs, compiler artifacts, and static viem or wagmi consumers already in the repository; no chain is contacted. path is an optional ABI, artifact, or consumer fragment and can match tests/fixtures. `max_results` is 1 to 500 (default 200). An empty list means nothing matched. Comment or string mentions are not consumers.

**`web3_trace`.** Walk proved ABI, artifact, and consumer bindings for one Web3 member, contract artifact, or call site; `label` is required. A missing `label` returns state EMPTY; an ambiguous one is an error. The walk is breadth-first over web3.binds edges, calls, imports, and a call site's enclosing function, so a step's hop is its fewest edges from the `label` and steps come nearest first; a file, `repository`, or package node never links two call sites. call_sites lists every call site reached as its own row with file, line, at (file:line), api, member_name, the enclosing function, and binding: matched_artifact with the artifact path that exists in the `repository`, or artifact_not_found, member_not_found, ambiguous_member, or unresolved with no artifact. `depth` is 1 to 32 (default 8), `max_nodes` is 1 to 500 (default 64), and `cursor` (`v1:<offset>`) pages the steps. A binding that is only a comment is not a consumer, and a call whose argument is not an object literal is an unresolved call site. Deployment is not queried.

**`web3_impact`.** Compare two ABI revisions and report consumer-specific interface deltas, including silent event-misdecode risk. baseline and candidate are required repository-relative ABI or artifact paths; provider is an alias for candidate. A missing file still succeeds with one changes row of kind `missing_input`, which is not `MEMBER_REMOVED` and not an empty ABI. Otherwise each change names the member, whether the topic signature stayed the same, `silent_misdecode`, and the static consumers on those files. `max_results` is 1 to 500. task is stored and does not change the diff. bounds.deployment is `not_provided`; no chain is read.

**`web3_context`.** Bounded Web3 context for one member: the ABI fragment, proved call or decoder sites, and explicit deployment gaps; label is required. A missing label returns state EMPTY; an ambiguous one is an error. task defaults to inspect; `max_related` is 1 to 200 (default 24). Deployment and chain state are gaps unless the repository holds that evidence; no RPC call is made.

## Languages and repository surfaces

The engine recognizes 24 named surfaces across 92 registered extensions.
Support is evidence-specific: lossless tokenization is not presented as typed
semantic resolution.

| Group | Surfaces |
| --- | --- |
| Code | Rust; JavaScript/JSX; TypeScript/TSX; Python; Go; Java; C#; C; C++; SQL; Bash/Zsh; Swift; Solidity |
| Contracts and configuration | GraphQL; Protobuf/gRPC; JSON/JSONC (n8n after parse); YAML/Kubernetes (Dify after parse); Terraform/HCL; XML |
| Documents and UI | HTML/Vue/Svelte; CSS/SCSS/Sass/Less; Markdown/MDX; reStructuredText; AsciiDoc |

The same graph names App Store and Android applications, Next.js and other
package frameworks, Django, Flask, FastAPI, and PyTorch models. A client and a
server of the same `METHOD /path` share one endpoint. C and C++ frameworks,
their bindings from Python, Java, Go, C#, Node, and Rust, and studio specs
(Visual Studio, Qt, Unreal, JUCE, Godot, Unity, CMake, Meson, Conan, vcpkg)
share the same `FRAMEWORK` and `APP` nodes.

Cross-surface passes connect HTTP routes and calls, GraphQL operations and
schema types, gRPC services and streaming modes, and Kafka, RabbitMQ/AMQP, JMS,
NATS, SQS, and SNS producers and consumers. Package manifests, lockfiles,
coverage artifacts, and architecture contracts become evidence too.

Dynamic dispatch that cannot be proved stays unresolved. Static reachability is
not called measured coverage, and absent optional evidence remains explicitly
absent.

## Workflow export domains

n8n and Dify are not new MCP servers, editors, or runtimes. They are domains
on the same evidence graph. JSON still goes through the JSON adapter; YAML
still goes through the Kubernetes adapter. After parse, a recognized export
becomes typed nodes, ports, and relations. A `package.json` does not become
an n8n workflow. A Kubernetes `ConfigMap` does not become a Dify app.

```mermaid
flowchart LR
  export["n8n JSON / Dify YAML in git"] --> parse["Existing JSON / YAML parse"]
  parse --> domain["After-parse domain"]
  domain --> graph["Revision-bound evidence graph"]
  graph --> inventory["inventory"]
  graph --> trace["trace"]
  graph --> context["context"]
```

Product pages: [n8n](https://weavatrix.com/n8n) · [Dify](https://weavatrix.com/dify) ·
[parsers](https://weavatrix.com/parsers).

### n8n (shipped in 1.12.0)

Exported workflow JSON → `n8n_inventory`, `n8n_trace`, `n8n_context`.

Use this when the question is about an export already in git: who reads this
field, which node feeds that output, what this file actually contains. The
agent stays on the repository revision. It does not log into n8n.

- Identities are scoped per file. The same display name in two workflows
  stays two nodes; a short label that hits both is `ambiguous`.
- `flows_to` is control flow. `depends_on_output` is data. They are not
  walked as one relation.
- Every `$('Name')` / `$node` / `$items` occurrence is bound, not the first
  match only. `.item` and `.first()` stay distinct. A dynamic
  `$('' + prefix)` is `unresolved:dynamic_node`.
- `typeVersion` `1.7` is not coerced to an integer.
- Missing subworkflows are “not provided”, not “deleted”.
- Secrets, cookies, auth headers, URL credentials, `pinData`, `staticData`,
  and `$env` values stay off the default graph and context.

```sh
npx -y weavatrix@1.17.21 mcp . --profile=n8n
```

### Dify (shipped in 1.13.0)

Exported DSL YAML → `dify_inventory`, `dify_trace`, `dify_context`.

Use this when the question is about a local YAML export: which nodes consume
`start_node.query`, which Code or Template regions mention a selector, what
the export omitted. The agent stays on the repository revision. It does not
call the Dify console.

- `AppKey` is corpus + artifact origin. `data.title` is display only.
- Node subject type is `node.data.type`, not the canvas `custom` UI type.
- Iteration / loop children keep `parentId` scope. They are not flattened.
- `{{#start_node.query#}}` markers and structured selectors become
  `reads_variable` / `depends_on_output` with source spans.
- Conversation assigner reads and writes stay typed. Code and Template
  regions are inventoried, not executed.
- Chat and other modes are recognized. An unsupported mode is
  `structure_only`, not a successful empty graph.
- Environment values and credential-shaped labels are omitted from default
  inventory and context.

```sh
npx -y weavatrix@1.17.21 mcp . --profile=dify
```

### Agent packages (shipped in 1.14.0)

Local plugin, skill, catalog, and observation files → `agent_inventory`,
`agent_trace`, `agent_context`, `agent_change_impact`.

Use this when the question is about a package already in git: which catalog
tools a plugin exposes, which MCP config binds a server, whether two catalog
snapshots stayed compatible on the supported schema subset. Unsupported
keywords stay `undetermined`. Duplicate tool labels are
`ambiguous-identity`. The agent does not launch commands, and
`allowed-tools` is a declaration, not a proven call.

```sh
npx -y weavatrix@1.17.21 mcp . --profile=agent
```

### Mermaid diagrams (shipped in 1.14.0)

`.mmd`, `.mermaid`, and Markdown/MDX fences → `diagram_inventory`,
`diagram_trace`, `diagram_context`.

Drawn arrows are `declared_architecture`, never Calls. They do not clear
dead-code findings. Bindings come only from `.weavatrix/diagram-links.json`.
Name match is not exact. `change_impact.documentation` is separate from
production impact.

```sh
npx -y weavatrix@1.17.21 mcp . --profile=diagram
```

### Web3 integration (shipped in 1.15.0)

ABI JSON, supplied solc/Foundry artifacts, and static viem/wagmi
consumers → `web3_inventory`, `web3_trace`, `web3_impact`, `web3_context`.

Use this when a contract interface changed and you need the proven client
call or decoder sites. Consumers stay on the paired artifact files. A
missing candidate is `missing_input`, not a removed member. Comment
properties inside a call object are not the callee. An indexed-mask event
change can silently misdecode. ABI equality is not a live deployment
proof. The engine does not compile contracts, call RPC, or open a wallet.

```sh
npx -y weavatrix@1.17.21 mcp . --profile=web3
```

### Compared with adjacent tools

These tools solve different jobs. Weavatrix does not replace a live console
or a CI linter.

| Need | Use |
| --- | --- |
| Change impact on an n8n or Dify export already in git | Weavatrix `n8n_*` / `dify_*` on the same revision-bound graph |
| Operate a live n8n instance (run, credentials, editor API) | [n8n-mcp](https://github.com/czlonkowski/n8n-mcp) |
| Operate a live Dify console (run, publish, 150+ API tools) | [dify-mcp](https://github.com/alexjiaguo/dify-mcp) |
| Lint or diff Dify YAML in CI | [difyctl](https://github.com/JSLEEKR/difyctl) |

Weavatrix answers “who consumes this variable in this repository revision?”
It does not execute expressions, Jinja, or Code nodes, and it does not
deploy or publish the app.

### Shared engine bench

n8n and Dify evidence is produced in-process after parse. There is no HTTP
hop to an n8n or Dify host for those tools. We do not invent per-parser
millisecond numbers.

The measured installed MCP boundary (2026-08-03, packaged 1.2.0 /
`weavatrix-rust` 2.1.1 vs `weavatrix-js` 0.3.15, same JavaScript service
repository) is the honest engine figure those domains share:

| Installed boundary | Rust 1.2.0 | JavaScript 0.3.15 | Ratio |
| --- | ---: | ---: | ---: |
| Cold boundary median (spawn to first tool result) | **157.34 ms** | 5,068.22 ms | **32.21x** |
| Warm tools/call median | **7.94 ms** | 292.55 ms | **36.85x** |

Methodology: [Release evidence](#release-evidence) and
[`docs/benchmarks.md`](docs/benchmarks.md).

### What this is not

No expression or Jinja execution. No n8n or Dify deployment. No automatic
edits. No new graph engine. Unknown DSL versions and hidden export fields
are not pretended as full support.

## Product boundary

Weavatrix is deliberately split into a protocol-independent engine and a thin
product adapter:

```text
coding agent
    |
    | MCP over stdio
    v
weavatrix 1.17.21
    profile catalog · session refresh · filesystem watcher · MCP framing
    |
    v
weavatrix-rust 2.17.23
    typed graph · analysis pipeline · 66 product operations including local CI, n8n, Dify, agent packages, Mermaid, and Web3
    |
    +-- weavatrix-scan      repository discovery and selection
    +-- weavatrix-parse 0.3.5   lossless tokenization and structural facts
    +-- weavatrix-graph     graph model and algorithms
    +-- weavatrix-git       direct Git-object evidence
    +-- weavatrix-search    bounded content and index search
    +-- vector / clone / semantic / memory components
```

This repository owns the MCP transport, watcher, native npm packaging, and
client-facing identity `weavatrix`. The
[`weavatrix-rust`](https://github.com/sergii-ziborov/weavatrix-rust) crate owns
the reusable engine and standalone diagnostic CLI; it is not an MCP server.
[`weavatrix-stream`](https://github.com/sergii-ziborov/weavatrix-stream) is a
separate crate that provides adapters for Weavatrix observations; this
host does not take a runtime dependency on it.
Its separate binary therefore reports `weavatrix-rust <engine-version>` from
`--version`, while this product reports both the `weavatrix` product version
and its embedded engine version.

Rust applications that want to embed the engine should depend on the crate:

```toml
[dependencies]
weavatrix-rust = "2"
```

```rust
use weavatrix_rust::{Weavatrix, operations};

let mut engine = Weavatrix::open(".")?;
let result = operations::call(
    &mut engine,
    "change_impact",
    blazingly_json::json!({"files": ["src/auth.rs"]}),
)?;
# Ok::<(), weavatrix_rust::Error>(())
```

## MCP measurements

The [December 2026 lookup benchmark](docs/benchmarks.md) checks a definition
and a caller against the source and measures the installed 1.17.20 server.
The older comparison below used a different repository and different versions.

### Historical release comparison

The release gate measures the installed npm boundary, not an in-process
microbenchmark. Each side is packed, installed into an isolated npm root, and
started with empty HOME, XDG, AppData, and graph caches. The harness validates
package/native/initialize identity, advertised operations, successful MCP
results, and process cleanup.

The packaged 1.2.0 product, backed by `weavatrix-rust` 2.1.1, was measured on
2026-08-03 against installed `weavatrix-js` 0.3.15 on the same real
JavaScript service repository (2,165 nodes / 5,712 edges), three paired fresh
processes per tool with alternating start order:

| Installed boundary | Rust 1.2.0 | JavaScript 0.3.15 | Ratio |
| --- | ---: | ---: | ---: |
| Cold boundary median (spawn to first tool result) | **157.34 ms** | 5,068.22 ms | **32.21x** |
| Paired cold speedup, median of 6 pairs | - | - | **32.06x** |
| Warm tools/call median | **7.94 ms** | 292.55 ms | **36.85x** |

Both release thresholds (24x cold, 30x warm) passed, and the paired cold
median sits slightly above the 30.34x recorded for the 1.0.0 baseline, so the
three new tools, token budgets, and dependency-injection evidence did not
regress the installed boundary. Raw evidence and methodology live in
[`benchmark-results`](benchmark-results/) and
[`docs/benchmarks.md`](docs/benchmarks.md).

## Safety and determinism

- read-only MCP surface;
- no source-writing operation;
- no execution of repository code;
- no spawned `rg`, language server, Node, or Python from the native engine;
  `git_fetch` is the one tool that launches `git`, and it writes only the fetch cache;
- no network path in repository analysis;
- no npm install script or post-install binary download;
- bounded files, bytes, results, histories, and pagination;
- stable ordering and revision provenance;
- `unsafe` Rust forbidden in first-party engine crates;
- MIT license for the product, engine, and maintained first-party components.

Filesystem watching only invalidates derived state. The next operation performs
a bounded refresh; it never edits the repository. Watching costs constant
memory: every event is classified as it arrives and collapses into one pending
change flag, so build output churning under `target/` or `node_modules/` never
accumulates in a server that is sitting idle between tool calls.

## Architecture and development

The product adapter follows ports and adapters:

```text
inbound MCP server
        |
application session
        |
repository + change-monitor ports
        |
weavatrix-rust adapter · notify adapter
```

`mcport` is isolated to the inbound server. The application layer sees neither
MCP frames nor `notify` events, and the engine sees neither dependency.

Local gates:

```sh
cargo fmt --all -- --check
cargo clippy --all-targets -- -D warnings
cargo test --all-targets
```

Native npm artifacts are built by `scripts/build-npm-packages.mjs`; publication
is performed by the protected GitHub Actions workflow after all platform
binaries, identity checks, package checks, and installed-boundary gates pass.

## Documentation

- [Getting started](docs/getting-started.md)
- [Tool reference](docs/tool-reference.md)
- [Evidence model](docs/evidence-model.md)
- [Language support](docs/language-support.md)
- [MCP product architecture](docs/mcp-and-standalone.md)
- [npm distribution](docs/npm-distribution.md)
- [Dependencies](docs/dependencies.md)
- [Benchmarks](docs/benchmarks.md)
- [n8n export evidence](https://weavatrix.com/n8n)
- [Dify export evidence](https://weavatrix.com/dify)
- [Workflow parsers](https://weavatrix.com/parsers)
- [Engine API and architecture](https://github.com/sergii-ziborov/weavatrix-rust)

## License

MIT. See [LICENSE](LICENSE).
