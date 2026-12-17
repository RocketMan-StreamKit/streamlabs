# Graph Report - streamlabs  (2026-09-01)

## Corpus Check
- Corpus is ~6,594 words - fits in a single context window. You may not need a graph.

## Summary
- 122 nodes · 207 edges · 9 communities (7 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7

## God Nodes (most connected - your core abstractions)
1. `routeEvent()` - 13 edges
2. `StreamLabsSocketClient` - 12 edges
3. `userId()` - 9 edges
4. `generateId()` - 8 edges
5. `RegenerateConfig()` - 7 edges
6. `compilerOptions` - 7 edges
7. `permissions` - 6 edges
8. `startStreamLabsTracking()` - 6 edges
9. `stopStreamLabsTracking()` - 6 edges
10. `StreamLabsApi` - 5 edges

## Surprising Connections (you probably didn't know these)
- `startStreamLabsTracking()` --calls--> `StreamLabsSocketClient`  [EXTRACTED]
  src/tracking.ts → src/socket-client.ts
- `RegenerateConfig()` --calls--> `formatAccountLabel()`  [EXTRACTED]
  src/config.ts → src/locale.ts
- `RegenerateConfig()` --calls--> `startStreamLabsTracking()`  [EXTRACTED]
  src/config.ts → src/tracking.ts
- `RegenerateConfig()` --calls--> `stopStreamLabsTracking()`  [EXTRACTED]
  src/config.ts → src/tracking.ts
- `routeEvent()` --calls--> `pushDonation()`  [EXTRACTED]
  src/socket-client.ts → src/dashboard-feed.ts

## Import Cycles
- None detected.

## Communities (9 total, 1 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.10
Nodes (20): app_version, author, description, en, ru, uk, icon, id (+12 more)

### Community 1 - "Community 1"
Cohesion: 0.21
Nodes (13): StreamLabsApi, StreamLabsDonation, anyEventEnabled(), pushEventFields(), RegenerateConfig(), formatAccountLabel(), LangKey, LocalizedText (+5 more)

### Community 2 - "Community 2"
Cohesion: 0.28
Nodes (18): EventUser, generateId(), pushBits(), pushDonation(), pushFollow(), pushHost(), pushMerch(), pushRaid() (+10 more)

### Community 3 - "Community 3"
Cohesion: 0.13
Nodes (14): description, devDependencies, esbuild, @rocketman-streamkit/types, typescript, esbuild, name, private (+6 more)

### Community 4 - "Community 4"
Cohesion: 0.13
Nodes (14): dist, ES2020, node_modules, @rocketman-streamkit/types/addon.d.ts, ./src/**/*.ts, compilerOptions, lib, noEmit (+6 more)

### Community 5 - "Community 5"
Cohesion: 0.18
Nodes (9): PLATFORM, PLATFORM_AGNOSTIC_EVENTS, SOCKET_URL, TWITCH_EVENTS, YOUTUBE_EVENTS, ConnectionNotifyState, PLATFORM_NAME, registerStreamLabsOverlayTriggers() (+1 more)

### Community 7 - "Community 7"
Cohesion: 0.40
Nodes (4): dist, manifest, root, src

## Knowledge Gaps
- **48 isolated node(s):** `id`, `en`, `ru`, `uk`, `en` (+43 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 51 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `StreamLabsSocketClient` connect `Community 6` to `Community 1`, `Community 2`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Why does `startStreamLabsTracking()` connect `Community 1` to `Community 6`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Why does `routeEvent()` connect `Community 2` to `Community 6`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **What connects `id`, `en`, `ru` to the rest of the system?**
  _48 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `Community 4` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._