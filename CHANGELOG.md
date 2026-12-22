# Changelog

## 1.17.21 - 2026-12-22

- Pin `weavatrix-rust` 2.17.23.
- `change_impact` and `trace_endpoint` accept `token_budget`, and
  `select_tests` accepts `detail` (`candidates` or `plan`). The catalog stays
  66 tools. `change_impact` trims Git, documentation and changed-file rows
  before any dependent and never drops an edited symbol. `trace_endpoint`
  follows a Bun route-table entry written as a function literal.
  `select_tests` plan gives revision-bound call paths, dispatcher keys and
  exact served routes. `verified_change` compares health findings with the
  base revision. A trailing slash is significant only for Bun route tables.
- Describe the new arguments in the READMEs and the skill cards.

## 1.17.20 - 2026-11-30

- Pin `weavatrix-rust` 2.17.18.
- Document `architecture_inventory` and clone detection in the README, the
  tool reference, and the skill cards.
- Bring the plugin manifests and marketplaces from 1.17.8 to the product
  version and copy the released skill into the plugin, so the plugin manifest
  tests pass again.

## 1.17.19 - 2026-11-13

- Pin `weavatrix-rust` 2.17.17.
- `rebuild_graph` applies `mode`, `precision`, and `scope`. `open_repo` applies
  `mode` and `precision` when a build runs. The READMEs on GitHub, crates.io,
  and npm describe every tool, the install paths, and where data is stored.
  The catalog stays 66 tools.

## 1.17.18 - 2026-11-13

- Pin `weavatrix-rust` 2.17.16.
- The MCP catalog describes every tool: arguments, the answer, and the honest
  empty or error result. The npm and crate READMEs carry the same guide.
  The catalog stays 66 tools.

## 1.17.17 - 2026-11-12

- Pin `weavatrix-rust` 2.17.15.
- `git_history` stops at a missing parent and reports `history_truncated`.
  `get_community` accepts a numeric string id. The catalog stays 66 tools.

## 1.17.16 - 2026-11-12

- Pin `weavatrix-rust` 2.17.14.
- Shortest path returns candidates for an ambiguous label. Architecture
  answers stay bounded. A missing domain label returns an empty inventory.
  The catalog stays 66 tools.

## 1.17.15 - 2026-11-12

- Pin `weavatrix-rust` 2.17.13.
- The graph names App Store and Android applications, language frameworks,
  C and C++ bindings, and studio spec files. The catalog stays 66 tools.

## 1.17.14 - 2026-11-12

- Pin `weavatrix-rust` 2.17.12.
- The launch root is scanned on the first call that uses it. A child
  `repository` does not wait for that scan.

## 1.17.13 - 2026-11-12

- A closed stdout pipe no longer aborts `list-tools`, `tool`, or `analyze`.

## 1.17.12 - 2026-11-12

- Pin `weavatrix-rust` 2.17.11.
- `weavatrix mcp` serves calls concurrently (128 in flight, 120s deadline).
  A call may pass `repository` for a child of the launch root. The pin stays.

## 1.17.11 - 2026-11-12

- The npm release gate expects 66 operations, including `git_fetch`.

## 1.17.10 - 2026-11-12

- Pin `weavatrix-rust` 2.17.10 and `weavatrix-parse` 0.3.5.
- `list_endpoints` adds Next.js App Router routes, Go `GRPC Service/Method`
  from an `Unimplemented*Server` embed, and `ACTION /path/name` from a
  file-level `"use server"` directive.
- `git_fetch` shallow-clones one Git URL into a cache. The launch root stays
  pinned.
- Neighbors, query, dependents, context, and `verified_change` follow the
  compact engine rows.

## 1.17.9 - 2026-11-11

- Pin `weavatrix-rust` 2.17.9.
- `list_endpoints` is a compact paged inventory. `ci_protection` answers use
  path labels. Phrase `semantic_link` ranks a short doc comment and body and
  ranks test paths lower.
- Neighbors, impact, references, dead code, duplicates, and `run_audit` follow
  the shorter engine answers.

## 1.17.8 - 2026-11-11

- The catalog adds `ci_protection` for an explicit file list. Change and diff
  answers no longer carry that block. `search_code` counts live only under
  `totals`. A missing coverage report is `UNMEASURED`.
- Answer cuts follow the engine: no constant coverage block on
  `change_impact`, one `changeImpact` on `verified_change`, a shorter
  `run_audit`, compact `query_graph` and `god_nodes`, and counts from
  `rebuild_graph`.

## 1.17.7 - 2026-11-11

- Pin `weavatrix-rust` 2.17.7. `ci_restrictions` keeps the `token_budget`
  receipt for the trim it applied.
- The npm release waits through the registry scan before treating a missing
  version as a failed publish.

## 1.17.6 - 2026-11-09

- Pin `weavatrix-rust` 2.17.6 and `weavatrix-parse` 0.3.4.
- Go methods are declarations. Calls inside a method belong to that method.
  Receiver names and function-literal parameters are not functions. Reference
  spans cover the identifier, so a column inside the name resolves.
- `change_impact` on an explicit file with no measured diff seeds that file's
  symbols as `file_scope` (`change_basis: "explicit_file"`). That is a
  hypothetical blast radius, not a recorded edit.
- `find_dead_code` treats every `main.go` and every Go `func main` as an entry.
- `git_history` accepts `path` and returns the commits that touch that file or
  directory. Without `path`, the result is still repository HEAD history.
- `semantic_link` ranks a text `query` with the local deterministic token hash
  `weavatrix-token-hash-v1`. It is not a neural embedding. An empty `vectors`
  array without a query is an error.
- `go.mod`, `Cargo.toml`, `package.json`, and `pyproject.toml` count as module
  markers even when the graph does not index the manifest as source. One marker
  does not make `modular_source` SUPPORTED. `go.sum` is not a marker.
- `change_impact` `max_nodes` caps the combined impact of every seed.
- `git_history` `commits_scanned` is the commit window that was read, not the
  number of commits that matched `path`.
- A mismatched `expected_repository` tells the caller to relaunch. `open_repo`
  changes the root only with `--allow-retarget`.
- Tool text no longer says `output_format: "text"` is a shorter summary, or
  that `search_code` is a graph search.
- `vector_search`, `seo_link_suggestions`, and `memory_context` are library
  methods, not MCP tools. The catalog is 64 tools. `semantic_link` remains.
  Nearest-neighbor search stays in `weavatrix-search-vector`, page links in
  `weavatrix-semantic`, and the event journal in `weavatrix-memory`.
- `search_code` keeps a resident content index for the MCP process. The first
  search builds it; later searches read it. A `glob` still walks files.
- The IDE plugin launches with `--output-format=structured`, so a client that
  reads `structuredContent` does not also receive the JSON text mirror. `json`
  remains the default for a hand-written launch.

## 1.17.5 - 2026-09-21

- Pin `weavatrix-rust` 2.17.4. Rust `impl Trait for Type` now contributes a
  typed implementation edge, allowing evidence-backed `SUPPORTED` results for
  onion and ports-and-adapters examples. Inherent `impl Type` is not treated as
  a port implementation. Existing Web3 and other profiles are unchanged.

## 1.17.4 - 2026-09-21

- Pin `weavatrix-rust` 2.17.3 and expose evidence-bounded architecture-style
  hypotheses through `architecture_inventory`: modular source organization,
  onion, ports-and-adapters, layered dependencies, and deployment uncertainty.
  Each finding includes supporting signals, contradictions, unknowns, and a
  qualified status; the target contract style is never counted as observation.
- Update the bundled skill and MCP-facing guidance so architecture questions
  receive concise prose, not a raw JSON dump. Existing Web3, Mermaid, agent,
  n8n, and Dify tools remain available.

## 1.17.3 - 2026-09-21

- Pin `weavatrix-rust` 2.17.2. Architecture questions now receive a bounded
  observed overview by default; `detail: "full"` explicitly requests paged
  edge evidence. The MCP schema advertises this choice and no longer implies
  that `output_format: "text"` summarizes the payload.
- Update the bundled agent skill and tool guide to explain architectural
  findings in prose, reserve full evidence for follow-up, and distinguish
  component cycle candidates from proven runtime cycles. Existing Web3,
  diagram, agent, n8n, and Dify surfaces remain unchanged.

## 1.17.2 - 2026-09-21

- Pin `weavatrix-rust` 2.17.1 and expose its P2 architecture recovery through
  the existing 67-operation MCP catalog. `build_graph`,
  `architecture_inventory`, and local CI answers now share one typed,
  target-aware build model with nested components, many-to-many declared
  memberships, collision-free identities, immutable evidence, and complete
  pre-pagination SCC/cycle verdicts.
- Keep exact evidence for root files, repeated workflow commands, UTF-8 BOM
  offsets, and conditional build configurations. Dynamic or remote execution
  remains explicit unknown evidence. Existing n8n, Dify, Agent, Mermaid, and
  Web3 profiles and their supported-subset limits are unchanged.

## 1.17.1 - 2026-09-20

- Correct the installed npm package gate for the expanded 67-operation MCP
  catalog. Both published distributions use engine `weavatrix-rust` 2.17.0.

## 1.17.0 - 2026-09-20

- Update to engine `weavatrix-rust` 2.17.0 and expose 67 read-only operations.
  The new `ci_restrictions` and `explain_restriction` methods report local
  GitHub Actions checks and their limits. `architecture_inventory` reports
  observed structure without a style label. Change reports include CI
  candidates and declared architecture rule bindings without claiming that
  a workflow ran or that a remote merge rule requires it.

## 1.16.4 - 2026-09-19

- Engine `weavatrix-rust` 2.16.4. Agent schema impact keeps enum values
  and numeric bounds without CSV/i64 collapse. Unsupported keywords stay
  `undetermined`. Duplicate tool labels are `ambiguous-identity`. Skill
  hits stay declared `allowed-tools`. Web3 impact scopes consumers to the
  paired files; a missing candidate is `missing_input`. `web3_trace`
  walks the requested depth. Skills and READMEs state the same limits.

## 1.16.3 - 2026-09-19

- Engine `weavatrix-rust` 2.16.3. Skills, MCP text, and the evidence model
  say `coverage_map` only ingests a report. Weavatrix Quality writes
  `.weavatrix/coverage/lcov.info`. A missing report is unmeasured, not 0%.

## 1.16.2 - 2026-09-19

- Engine `weavatrix-rust` 2.16.2. Agent schema impact treats the first
  AFTER-only enum as a breaking restriction; skill consumers stay inside
  the tool’s package root. READMEs name the questions the 64 operations
  actually answer (n8n, Dify, Agent catalogs, Mermaid, Web3).

## 1.16.1 - 2026-09-17

- Engine `weavatrix-rust` 2.16.1. Session retarget no longer clones the
  graph; `graph_stats` reuses a census. READMEs state the MCP host
  contract against Serena, Repomix, and other adjacent tools.

## 1.16.0 - 2026-09-17

- Engine `weavatrix-rust` 2.16.0. Agent schema impact no longer treats a
  type change as proven-compatible. Tool removal needs a complete AFTER
  catalog. Web3 impact pairs explicit artifacts and ignores comment/string
  consumers. n8n array documents keep JSON Pointer selectors.

## 1.15.0 - 2026-09-17

- Engine `weavatrix-rust` 2.15.1. Web3 Integration Impact ships in the
  product pin: `web3_inventory`, `web3_trace`, `web3_impact`,
  `web3_context`, and `--profile=web3`. The advertised catalog is 64
  operations. ABI, solc/Foundry artifacts, and static viem/wagmi
  consumers stay offline; ABI equality is not a deployment proof.
- The installed-package load gate expects the advertised 64-operation
  catalog.

## 1.14.2 - 2026-09-16

- The installed-package load gate expects the advertised 60-operation
  catalog, including agent and Mermaid tools.

## 1.14.1 - 2026-09-16

- Keep the MCP Registry `server.json` description at or under 100
  characters so the npm publish quality gate can pass.

## 1.14.0 - 2026-09-16

- Engine `weavatrix-rust` 2.14.3. Agent package tools and Mermaid flowchart
  tools ship in the product pin: `agent_inventory`, `agent_trace`,
  `agent_context`, `agent_change_impact`, `diagram_inventory`,
  `diagram_trace`, `diagram_context`, and `--profile=agent|diagram`. The
  advertised catalog is 60 operations.
- Drawn arrows stay `declared_architecture`. Commands are not launched.
  `allowed-tools` is not a grant.

## 1.13.0 - 2026-09-16

- Engine `weavatrix-rust` 2.13.2. Dify YAML tools ship in the product pin:
  `dify_inventory`, `dify_trace`, `dify_context`, and `--profile=dify`. The
  advertised catalog is 53 operations.
- Domain walks keep exact endpoints, treat a DAG merge as a merge, and
  report honest `found`/`shown`/`reasons` page cuts. Context returns source
  fragments and consumer lists for impact tasks.
- This is still not a live n8n or Dify API, editor, or executor.

## 1.12.0 - 2026-09-15

- Engine `weavatrix-rust` 2.11.0. New read-only n8n tools `n8n_inventory`,
  `n8n_trace`, and `n8n_context` after JSON parse of exported workflows. The
  advertised catalog is 50 operations. `--profile=n8n` exposes only those
  three plus shared graph/source helpers needed to inspect the result.
- This is not a live n8n API, editor, or executor. Secrets, cookies, auth
  headers, URL credentials, `pinData`, `staticData`, and `$env` values stay
  off the default graph and context.
- Keep the inbound MCP runtime on `mcport` 0.6.1.

## 1.11.1 - 2026-09-09

- MCP sessions pin the launch repository for the process lifetime. By default
  `open_repo` cannot leave that root; every tool call injects
  `expected_repository` from the pin when the agent omits it. Pass
  `--allow-retarget` only for intentional multi-root sessions.
- Plugin MCP configs launch against `${workspaceFolder}` instead of `.`, so each
  Cursor window gets its own workspace root instead of the host process cwd.

## 1.11.0 - 2026-09-06

Engine `weavatrix-rust` 2.10.0 — compatibility and evidence-correctness release.

- F1: legacy MCP launches with a second positional capability (`offline`,
  `pinned`, comma-lists) no longer overwrite the repository root; `offline`
  maps to `--profile=all`, and restricted legacy profiles fail with an explicit
  migration command instead of silently widening access.
- F2–F4 (engine): HTTP contract linking uses token evidence (comments and
  whitespace-sensitive false GET mismatches fixed); `trace_endpoint` is exact by
  default with honest truncation/ambiguity; `change_impact` accepts legacy
  `target`→`files` and rejects unknown tool fields that previously yielded an
  empty `COMPLETE`.
- New MCP operations: `go_to_definition`, `find_references`, and
  `perf_attribution` (47 tools). Short-name symbol resolution prefers a unique
  non-test match; vector/SEO/memory schemas document real item shapes; packaging
  manifests are excluded from the dead-code queue.
- README `change_impact` example uses `files` instead of the obsolete `target`
  field. Plugin skill cards and manifests stay in lockstep with the published
  npm pin.

## 1.10.0 - 2026-08-31

Engine `weavatrix-rust` 2.9.0 - the repo-lens audit release.

- New `git_read_blob` tool (44 operations): bounded UTF-8 file content at an
  immutable Git revision or blob OID, so a diff can be followed by "the file
  as it was" without a checkout. Binary blobs fail closed.
- Symbol resolution stops guessing: JavaScript/TypeScript member references
  and bare locals never bind to an unrelated same-named symbol in another
  file, and function-local `const`/`let` are no longer graph symbols.
- Local page resources resolve: HTML `src`/`href` and CSS `@import` become
  import edges (case-insensitive like Node), assets and URLs stop appearing
  as missing npm dependencies, and a file excluded by scan policy but present
  on disk is linked instead of reported as unresolved.
- Hand-rolled `createServer` routes (`req.method === "GET" && url.pathname
  === "/ping"`) appear in `list_endpoints`, and Electron
  `loadFile("renderer/index.html")` chains make renderer code reachable.
- Every advertised parameter is applied - array `relation_filter`,
  `max_references`, `min_score` and the hot-path thresholds - and every
  answer carries `repository_context` (root, scan revision, Git HEAD, graph
  age) with `expected_repository` failing fast on a mismatch.
- `context_bundle` never drops the target's own source under a token budget;
  `find_dead_code` confidence is evidence-tiered at 25/50/85; a commented
  empty `catch` reports as low severity; communities are computed over
  coupling edges only; `module_map` takes `depth`; `mockups/` classifies as
  auxiliary content.
- Windows `weavatrix.exe` now embeds the company mark from
  `plugins/weavatrix/assets/logo.svg`, so Task Manager and Explorer show the
  Weavatrix icon instead of the generic application glyph.

## 1.9.0 - 2026-08-23

Engine `weavatrix-rust` 2.7.1.

- Swift is no longer a generic braced table. Same-target files resolve without
  `import`, type heritage is recorded, and URLSession/WebSocket clients become
  `Consumes` endpoints (`WS /ws`, `ANY /push/register`) instead of disappearing
  from `list_endpoints`.

## 1.8.0 - 2026-08-12

Engine `weavatrix-rust` 2.6.0.

- The filesystem watcher no longer grows without bound while the server is
  idle. Events were queued raw on an unbounded channel and only classified
  when a tool call drained it, so a build writing into `target/` charged
  roughly a kilobyte per event to a server nobody was calling - measured at
  13.7 GB per process before the change. Events are now classified in the
  notify callback and collapse into a single pending-change flag, which is
  all `changed()` ever reported; watching is constant-memory regardless of
  event volume. Derived-directory churn was already ignored, but only after
  it had been paid for.

- MCP package surface is gated at >=95% line coverage via
  `scripts/check-mcp-coverage.ps1` (`cargo llvm-cov` on `src/mcp`, excluding
  the stdio entrypoint and the engine crate).

- The architecture contract grows into a policy engine. `forbid` rules
  accept `reachability: "transitive"` and prove each violation with a
  deterministic shortest path; `require` demands that every selected source
  reach a target component; `allow_only` closes a component's dependency
  list; and the synthetic `unresolved` kind turns unresolvable local imports
  into rule violations.

- Dependency rules select files by path, the Dependency-Cruiser way.
  `fromPath` and `toPath` regular-expression selectors join component
  addressing, `fromPathNot`/`toPathNot` exclude what the positive selector
  caught, and `toPath` may reference `fromPath` capture groups as
  `$1`..`$9`: `fromPath: "^src/([^/]+)/ui/"` with `toPath: "^src/$1/db/"`
  keeps a feature's UI inside that same feature's data layer. Patterns are
  a declared regex subset; shorthand classes, backreferences, counted
  quantifiers, and lookarounds reject the contract instead of silently
  selecting nothing.

- Rules carry `severity`. `error`, the default, blocks; `warn` reports the
  violation in the new `warnings` array of `verify_architecture` without
  changing the state, so a rule can be staged before it is enforced.

- Unknown dependency-rule fields are rejected. A misspelled selector used
  to be a rule that matched nothing and verified as passing; it now names
  the field and fails closed.

- `weavatrix tool verify_architecture` and `verify_capabilities` exit
  non-zero when the verification is BLOCKED, so a CI step gates on the
  exit code without parsing JSON. The report stays on stdout.

- Rust graph truth: a module declared with `#[path]` resolves as local
  source instead of an external package, a function passed as a value -
  `iter.and_then(validate)` - keeps its reference evidence, and
  `Type::method()` receivers reference their type.

## 1.7.1 - 2026-08-12

Engine `weavatrix-rust` 2.5.1.

- Rust calls written inside the standard formatting macros are call evidence
  again. The engine did not look into macro token streams, so a helper invoked
  only as `println!("{}", helper(value))` reported no callers and could
  surface as dead code. The argument lists of `format!`, `print!`, `println!`,
  `eprint!`, `eprintln!`, `write!`, `writeln!`, `dbg!`, and the `format_args!`
  pair are now traversed as ordinary expressions. Other macros stay untouched:
  their tokens may be declarations, patterns, or prose, and guessing would
  turn speculation into graph evidence.

- Python calls inside f-strings keep their call edges through the published
  `weavatrix-parse` 0.3.1, so `f"{load(path)}"` is incoming evidence for
  `load` the same way an ordinary call is.

## 1.7.0 - 2026-08-11

Engine `weavatrix-rust` 2.5.0.

- `git_history` returns the requested commits without paying for hotspot and
  co-change analysis by default. `include_analytics: true` keeps the richer
  report available when a caller needs it.

- `graph_diff` rolls edge churn up to file-pair and relation counts by default,
  so a localized revision does not expand into thousands of near-identical
  symbol-edge records. `detail: "edges"` preserves the raw evidence opt-in,
  and both modes honor `token_budget`.

- Rust symbol reads now keep the full named definition for structs, enums,
  traits, impls, and functions instead of stopping at the declaration name.
  Context packages therefore include the fields and bodies needed to perform
  an implementation task.

- Rust types used in signatures and fields create reference evidence for
  unqualified repository types. Qualified paths remain fail-closed so a path
  such as `std::io::Result` cannot bind to an unrelated local `Result`.

## 1.6.0 - 2026-08-10

- `--output-format=json|text|structured` and `WEAVATRIX_OUTPUT_FORMAT` choose
  the answer shape once at startup. 1.5.0 could drop the text mirror, but only
  per call, so an agent had to restate the choice on every one of the 43
  operations and pay argument tokens to save payload tokens. Whether a client
  reads `structuredContent` does not change between calls, so the operator
  decides it once and no call carries the argument. A call that names its own
  `output_format` still wins, the flag wins over the environment, and `json`
  remains the default because a client that ignores `structuredContent` would
  otherwise see an empty result. Measured on `run_audit` over a real
  repository with no call arguments at all: 8931 bytes by default, 3589 with
  the flag.

- a server started with a non-default answer shape says so once on stderr.
  stdout carries the protocol, so that is the only channel where an operator
  can be told which shape the process produces without corrupting the stream.

## 1.5.0 - 2026-08-10

Engine `weavatrix-rust` 2.4.0 on `mcport` 0.5.0.

- `output_format: "structured"` answers with `structuredContent` and no text
  mirror. An MCP result carries the payload twice, and the mirror is the
  pretty-printed copy, so it is the larger of the two. Measured through this
  server on `run_audit` over a real repository the response fell from 8931 to
  3589 bytes, 59.8% smaller. The default is unchanged: a client that ignores
  `structuredContent` would see an empty result, so dropping the mirror stays
  the caller's decision.

- Rust route attributes are read past their first argument, so a repository
  that records operation identity beside the path no longer reports zero
  endpoints. `blazingly` at 873db4a went from 0 endpoint nodes to 78. An axum
  `MethodRouter` chain also exposes every verb it serves.

- `verify_capabilities` resolves a declared served surface against the
  endpoints a revision exposes, and reports both directions: a claim with no
  evidence behind it, and an exposed endpoint no claim covers.

- the README title and the product-boundary diagram no longer carry
  double-encoded characters. The published 1.4.0 page rendered its em dash as
  a three-character mojibake sequence; npm serves the README from the
  published tarball, so only a new version could replace it.

## 1.4.0 - 2026-08-09

Engine `weavatrix-rust` 2.3.0.

- `run_audit` and `graph_stats` return the capability matrix only when asked
  for it with `include_capabilities`. The matrix is static: the same list for
  every repository and every call, and the largest single block of both
  answers — 56% of `run_audit` and 87% of `graph_stats` on a 66-file
  repository. Callers paid for it on every call to learn nothing about the
  repository they had asked about. Measured on that repository the default
  answers drop from 2872 to 1379 and from 1748 to 252 estimated tokens; a
  caller that passes the argument gets exactly what it got before.
  `rebuild_graph` and `open_repo` forward their arguments, so the graph blocks
  they nest shed the matrix too.

## 1.3.1 - 2026-08-05

Engine `weavatrix-rust` 2.2.1.

- an operation that cannot apply `token_budget` answers and records that in
  the response instead of refusing the call. 1.3.0 shipped the argument as an
  error, which withheld evidence a read-only operation had already produced
  and broke every caller that passes the budget uniformly. The budget block
  now appears on every operation that was given one, carrying `applied: false`,
  `dropped_items: 0`, and the estimated cost beside the same `fit` field the
  applying operations report, so a caller reads one shape everywhere and no
  evidence is lost;
- `server.json` ships without a byte-order mark again, so the MCP Registry
  publisher reads it: the 1.3.0 tag published to npm and then failed there.

## 1.3.0 - 2026-08-05

Engine `weavatrix-rust` 2.2.0: three reports that claimed more than their
evidence supported now hold up to a hand check, and `find_duplicates` gains
the string-payload pass its schema already advertised.

- `find_duplicates` reports only the lines a clone covers completely, and
  carries the matching `start_byte`/`end_byte`. A token window starts and ends
  mid-line, so the reported first and last line used to include text the
  matcher never compared: a `strict_equal` pair could be diffed line by line
  and come out different - the reading that collapses two distinct cases into
  one;
- `find_duplicates` implements `include_strings`. A string literal is one
  token to the code pass however much it carries, so a duplicated inline SQL
  statement, embedded template, or provisioning script never reached
  `min_tokens` and stayed invisible; the opt-in compares the payloads
  themselves;
- `run_audit` runtime findings land on the line they matched. Blanking string
  literals and comments consumed their line breaks too, so every finding after
  a multi-line literal shifted onto an earlier line;
- `token_budget` is refused by the operations that cannot apply it. Four
  operations trim their answer and account for what they dropped; every other
  operation used to accept the argument in silence and answer unbounded,
  spending the context window the caller set it to protect.

## 1.2.0 - 2026-08-03

- update the native MCP product to the published `weavatrix-rust` 2.1.1
  engine: 42 read-only operations;
- manifests saved with a UTF-8 BOM parse correctly in `build_graph` and the
  dependency audit, and standalone `go.mod` modules appear in `build_graph`;
- new tools: `map_stacktrace` (stack-trace text onto repository files and
  symbols), `select_tests` (static suite selection for a change), and
  `build_graph` (workspace, target, and runner topology from manifests);
- `token_budget` on `read_source`, `search_code`, `context_bundle`, and
  `query_graph` trims answers to an approximate token ceiling and reports
  the cut;
- dependency-injection wiring (Spring `@Autowired`, NestJS constructor
  injection) is graph evidence, so blast-radius and dead-code answers see
  controller-to-provider coupling;
- grounded health verdicts: `find_dead_code` honors `path`, tool
  configuration is not dead code, callbacks count as references, bare Node
  builtins and installed required peer dependencies are recognized,
  `change_impact` populates `impacted_nodes`, and unsupported `precision`
  is an explicit error instead of a silent downgrade;
- a quiet or coalesced file watcher no longer leaves the graph stale: the
  repository revision check runs on every tool call.

## 1.1.2 - 2026-07-30

- update the native MCP product to the published `weavatrix-rust` 2.0.2
  engine;
- keep every `find_duplicates` family internally consistent after
  test/classified/low-signal filtering and after `top_n` truncation: excluded
  members and dangling pair identifiers cannot survive, and the remaining
  pairs are rebuilt into deterministic connected components;
- make the distribution boundary explicit: `weavatrix` is the MCP product,
  while the separate engine diagnostic reports the unambiguous
  `weavatrix-rust` identity and is not an MCP server;
- pass the installed native npm identity gate and a bounded 1,000-call
  `graph_stats` load with zero failures and complete process-tree cleanup.

## 1.1.1 - 2026-07-30

- update the native MCP product to the `weavatrix-rust` 2.0.1 engine, whose
  self-audit recognizes Cargo sibling-library imports and whose production
  duplicate scan is clean at the 50-token / 92% gate;
- keep Cargo, npm, native binary, and MCP Registry identities synchronized and
  verify the installed package with a bounded 1,000-call load;
- make registry checks color-independent and create the immutable GitHub
  Release from the verified npm tag workflow.

## 1.1.0 - 2026-07-30

- establish `weavatrix` as the canonical native MCP product on both Cargo and
  npm, backed by the protocol-independent `weavatrix-rust` 2.0.0 engine;
- ship 39 read-only operations across 24 code and configuration surfaces as
  prebuilt Windows, macOS, and Linux binaries on x64 and arm64;
- document the product/engine boundary, architecture, full tool catalog,
  client setup, library use, evidence model, and bounded release benchmark;
- publish MIT-licensed packages with npm provenance and official MCP Registry
  metadata.

## 1.0.2 - 2026-07-30

- replace the minimal package copy with a product-first README covering all 39
  MCP tools, supported languages, evidence semantics, safety boundaries, client
  setup, library usage, and the verified native-versus-JavaScript benchmark;
- add dedicated getting-started, tool-reference, evidence-model,
  language-support, and MCP/standalone documentation;
- publish the full README as the docs.rs crate landing page and add explicit
  docs.rs package metadata;
- keep the native engine and npm wrapper release identities synchronized.

## 1.0.1 - 2026-07-30

- expose 39 read-only tools spanning graph, source, Git, cross-repository
  impact, Health, architecture, clones, search, vectors, semantic/SEO links,
  coverage, and temporal memory;
- replace lexical fallbacks with the lossless `weavatrix-parse` pipeline and
  add typed GraphQL, Protobuf/gRPC, JSON/JSONC, YAML/Kubernetes, Kafka,
  RabbitMQ/AMQP, NATS, SNS/SQS, and JMS evidence;
- resolve repository-relative Rust modules, re-exports, cross-file impl
  ownership, import aliases, call owners, test-only symbols, and production
  entry points before dead-code review;
- add cross-repository HTTP, GraphQL, gRPC, and event-contract tracing with
  concrete transport identities and source spans;
- integrate `mcport` 0.3.0 discovery, structured results, older MCP protocol
  compatibility, graph-first startup, bounded refresh, and filesystem
  watching;
- keep the library and CLI usable without MCP through
  `--no-default-features`, including Rust parsing through the lossless parser
  fallback;
- ship the native engine inside `weavatrix@1.0.0` as one zero-runtime-
  dependency package for Windows, macOS, and Linux on x64 and arm64;
- enforce installed-package identity, correctness, a 24x cold MCP speed gate,
  a 30x warm gate, npm provenance, crates.io verification, and immutable
  release evidence in CI.

## 0.2.0 - 2026-07-27

- compose scan, graph, Git, search, vector, clone, semantic, and memory crates;
- add one read-only stdio MCP with `all`, `code`, and `seo` profiles;
- cover the JavaScript read-only tool surface and add cross-repository Git,
  vector, semantic, SEO, and memory tools;
- add multi-language/domain extraction, measured coverage ingestion,
  incremental refresh, direct Git graph diff, and architecture checks;
- add same-revision JavaScript and component competitor benchmarks;
- recognize Axum, Actix, and Rocket-style Rust endpoints.

## 0.1.0 - 2026-07-22

- initial deterministic repository analyzer and graph snapshot.
