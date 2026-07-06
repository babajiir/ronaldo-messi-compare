# Graph Report - .  (2026-06-28)

## Corpus Check
- Corpus is ~30,050 words - fits in a single context window. You may not need a graph.

## Summary
- 105 nodes · 65 edges · 48 communities (11 shown, 37 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_TypeScript Compiler Configuration|TypeScript Compiler Configuration]]
- [[_COMMUNITY_Package Metadata & Scripts|Package Metadata & Scripts]]
- [[_COMMUNITY_Dev Dependencies & Tooling|Dev Dependencies & Tooling]]
- [[_COMMUNITY_Runtime Dependencies|Runtime Dependencies]]
- [[_COMMUNITY_Python Scraper Libraries|Python Scraper Libraries]]
- [[_COMMUNITY_FBref Web Scraper|FBref Web Scraper]]
- [[_COMMUNITY_Teammates Data Scraper|Teammates Data Scraper]]
- [[_COMMUNITY_AI Assistant Configuration|AI Assistant Configuration]]
- [[_COMMUNITY_TypeScript Project Files|TypeScript Project Files]]
- [[_COMMUNITY_Advanced Page|Advanced Page]]
- [[_COMMUNITY_App Layout|App Layout]]
- [[_COMMUNITY_Home Page|Home Page]]
- [[_COMMUNITY_Page Entry Point|Page Entry Point]]
- [[_COMMUNITY_Club Career Page|Club Career Page]]
- [[_COMMUNITY_Clutch Page|Clutch Page]]
- [[_COMMUNITY_Create Next App|Create Next App]]
- [[_COMMUNITY_Geist Font|Geist Font]]
- [[_COMMUNITY_Goals Page|Goals Page]]
- [[_COMMUNITY_Heat Map Page|Heat Map Page]]
- [[_COMMUNITY_International Page|International Page]]
- [[_COMMUNITY_Aggregate Stats Filter|Aggregate Stats Filter]]
- [[_COMMUNITY_Competition Breakdown|Competition Breakdown]]
- [[_COMMUNITY_Season Stats Filter|Season Stats Filter]]
- [[_COMMUNITY_Goals Per Season|Goals Per Season]]
- [[_COMMUNITY_Assist Pair Type|Assist Pair Type]]
- [[_COMMUNITY_Award Type|Award Type]]
- [[_COMMUNITY_Career Stats Type|Career Stats Type]]
- [[_COMMUNITY_Clutch Stats Type|Clutch Stats Type]]
- [[_COMMUNITY_Goal Filter State|Goal Filter State]]
- [[_COMMUNITY_GOAT Category Type|GOAT Category Type]]
- [[_COMMUNITY_Player Trophies Type|Player Trophies Type]]
- [[_COMMUNITY_Season Stats Type|Season Stats Type]]
- [[_COMMUNITY_Teammate Type|Teammate Type]]
- [[_COMMUNITY_Teammate Data Type|Teammate Data Type]]
- [[_COMMUNITY_Timeline Event Type|Timeline Event Type]]
- [[_COMMUNITY_Trophy Type|Trophy Type]]
- [[_COMMUNITY_Next Font|Next Font]]
- [[_COMMUNITY_Project Overview|Project Overview]]
- [[_COMMUNITY_Records Page|Records Page]]
- [[_COMMUNITY_Records Client Component|Records Client Component]]
- [[_COMMUNITY_Time Machine Page|Time Machine Page]]
- [[_COMMUNITY_Trophies Page|Trophies Page]]
- [[_COMMUNITY_UCL Final Page|UCL Final Page]]
- [[_COMMUNITY_UCL Final Client Component|UCL Final Client Component]]
- [[_COMMUNITY_Vercel Platform|Vercel Platform]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `scripts` - 5 edges
3. `scrape_teammates()` - 4 edges
4. `scrape_all()` - 3 edges
5. `fetch_player_page()` - 2 edges
6. `parse_standard_stats()` - 2 edges
7. `fetch_player_page()` - 2 edges
8. `find_squad_links()` - 2 edges
9. `fetch_squad_players()` - 2 edges
10. `paths` - 2 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (48 total, 37 thin omitted)

### Community 0 - "TypeScript Compiler Configuration"
Cohesion: 0.12
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 1 - "Package Metadata & Scripts"
Cohesion: 0.22
Nodes (8): name, private, scripts, build, dev, lint, start, version

### Community 2 - "Dev Dependencies & Tooling"
Cohesion: 0.22
Nodes (9): devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, @types/node, @types/react, @types/react-dom (+1 more)

### Community 3 - "Runtime Dependencies"
Cohesion: 0.33
Nodes (6): dependencies, framer-motion, next, react, react-dom, recharts

### Community 4 - "Python Scraper Libraries"
Cohesion: 0.40
Nodes (5): beautifulsoup4, lxml, pandas, requests, scraper/requirements.txt

### Community 6 - "FBref Web Scraper"
Cohesion: 0.60
Nodes (3): fetch_player_page(), parse_standard_stats(), scrape_all()

### Community 7 - "Teammates Data Scraper"
Cohesion: 0.70
Nodes (4): fetch_player_page(), fetch_squad_players(), find_squad_links(), scrape_teammates()

### Community 8 - "AI Assistant Configuration"
Cohesion: 0.67
Nodes (3): AGENTS.md, Next.js Agent Rules, Breaking Changes

## Knowledge Gaps
- **67 isolated node(s):** `name`, `version`, `private`, `dev`, `build` (+62 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **37 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `compilerOptions` connect `TypeScript Compiler Configuration` to `TypeScript Project Files`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `Dev Dependencies & Tooling` to `Package Metadata & Scripts`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Why does `dependencies` connect `Runtime Dependencies` to `Package Metadata & Scripts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _67 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TypeScript Compiler Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._