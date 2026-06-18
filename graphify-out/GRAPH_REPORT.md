# Graph Report - .  (2026-06-18)

## Corpus Check
- 38 files · ~157,626 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 195 nodes · 284 edges · 19 communities (15 shown, 4 thin omitted)
- Extraction: 90% EXTRACTED · 10% INFERRED · 0% AMBIGUOUS · INFERRED: 29 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Portfolio Page & UI Layout|Portfolio Page & UI Layout]]
- [[_COMMUNITY_Project Metadata & Package Scripts|Project Metadata & Package Scripts]]
- [[_COMMUNITY_TypeScript App Configuration|TypeScript App Configuration]]
- [[_COMMUNITY_TypeScript Node Configuration|TypeScript Node Configuration]]
- [[_COMMUNITY_Toast Notification Components|Toast Notification Components]]
- [[_COMMUNITY_Build Tools & Dev Dependencies|Build Tools & Dev Dependencies]]
- [[_COMMUNITY_Toast State Management|Toast State Management]]
- [[_COMMUNITY_Project Display & Modal Components|Project Display & Modal Components]]
- [[_COMMUNITY_Build and Lint Config Files|Build and Lint Config Files]]
- [[_COMMUNITY_App Entry & Setup|App Entry & Setup]]
- [[_COMMUNITY_InternConnect Project Asset & Details|InternConnect Project Asset & Details]]
- [[_COMMUNITY_Netscan Project Asset & Details|Netscan Project Asset & Details]]
- [[_COMMUNITY_VirtualR Project Asset & Details|VirtualR Project Asset & Details]]
- [[_COMMUNITY_SecureVault Project Asset & Details|SecureVault Project Asset & Details]]
- [[_COMMUNITY_Trinity Showdown Project Asset & Details|Trinity Showdown Project Asset & Details]]
- [[_COMMUNITY_Developer Profile Image & Branding|Developer Profile Image & Branding]]
- [[_COMMUNITY_Root TypeScript Configuration|Root TypeScript Configuration]]
- [[_COMMUNITY_React Framework Asset|React Framework Asset]]
- [[_COMMUNITY_Vite Logo Asset|Vite Logo Asset]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 20 edges
2. `compilerOptions` - 18 edges
3. `useScrollReveal()` - 17 edges
4. `Home()` - 13 edges
5. `cn()` - 10 edges
6. `Toaster()` - 9 edges
7. `ContactSection()` - 8 edges
8. `Navbar()` - 7 edges
9. `App()` - 6 edges
10. `EducationSection()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `HeroSection()` --references--> `Curriculum Vitae (CV.pdf)`  [EXTRACTED]
  src/components/HeroSection.tsx → public/CV.pdf
- `Navbar()` --references--> `Curriculum Vitae (CV.pdf)`  [EXTRACTED]
  src/components/Navbar.tsx → public/CV.pdf
- `README Documentation` --references--> `package.json Manifest`  [INFERRED]
  README.md → package.json
- `package.json Manifest` --references--> `React Compiler Integration`  [INFERRED]
  package.json → vite.config.ts
- `index.html Entrypoint` --references--> `Main Entry Render`  [EXTRACTED]
  index.html → src/main.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Developer Profile Identity** — public_dineth__photo, public_dineth__developer, public_dineth__developer_branding [INFERRED 0.85]
- **Netscan Visual Identity** — projects_netscan_asset, projects_netscan_concept, projects_netscan_network_visualization [INFERRED 0.85]
- **SecureVault Visual Identity** — projects_securevault_asset, projects_securevault_concept, projects_securevault_hardware_design [INFERRED 0.85]
- **Scroll Reveal Components** — components_aboutsection_aboutsection, components_blogsection_blogsection, components_contactsection_contactsection, components_educationsection_educationsection, components_experiencesection_experiencesection, components_herosection_herosection [INFERRED 0.85]
- **Portfolio Layout Sections** — components_aboutsection_aboutsection, components_blogsection_blogsection, components_contactsection_contactsection, components_educationsection_educationsection, components_experiencesection_experiencesection, components_herosection_herosection, components_navbar_navbar, components_footer_footer [INFERRED 0.85]
- **Toast Notification System** — ui_toast_toast, ui_toaster_toaster, hooks_use_toast_usetoast [EXTRACTED 1.00]

## Communities (19 total, 4 thin omitted)

### Community 0 - "Portfolio Page & UI Layout"
Cohesion: 0.16
Nodes (21): AboutSection(), blogPosts, BlogSection(), ContactSection(), handleSubmit Action, education, EducationSection(), experiences (+13 more)

### Community 1 - "Project Metadata & Package Scripts"
Cohesion: 0.08
Nodes (23): dependencies, class-variance-authority, clsx, lucide-react, @radix-ui/react-toast, react, react-dom, react-router-dom (+15 more)

### Community 2 - "TypeScript App Configuration"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection, moduleResolution (+13 more)

### Community 3 - "TypeScript Node Configuration"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+11 more)

### Community 4 - "Toast Notification Components"
Cohesion: 0.32
Nodes (12): useToast(), cn(), Toast, ToastAction, ToastClose, ToastDescription, ToastProps, ToastProvider (+4 more)

### Community 5 - "Build Tools & Dev Dependencies"
Cohesion: 0.14
Nodes (14): devDependencies, babel-plugin-react-compiler, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, @types/node (+6 more)

### Community 6 - "Toast State Management"
Cohesion: 0.22
Nodes (12): ActionType, addToRemoveQueue(), dispatch(), genId(), listeners, memoryState, reducer(), State (+4 more)

### Community 7 - "Project Display & Modal Components"
Cohesion: 0.39
Nodes (6): ProjectData, ProjectDetailModal(), ProjectDetailModalProps, projects, ProjectsSection(), useBodyScrollLock()

### Community 8 - "Build and Lint Config Files"
Cohesion: 0.33
Nodes (7): React Compiler Integration, Tailwind CSS v4, package.json Manifest, README Documentation, TypeScript App Config, TypeScript Config, TypeScript Node Config

### Community 9 - "App Entry & Setup"
Cohesion: 0.36
Nodes (5): Toaster Component, index.html Entrypoint, NotFound(), App(), Main Entry Render

### Community 10 - "InternConnect Project Asset & Details"
Cohesion: 0.40
Nodes (5): InternConnect Platform, InternConnect User Interface, Recruiter Job Posting, Student Internship Discovery, Hero Section Layout & CTA Design

### Community 11 - "Netscan Project Asset & Details"
Cohesion: 0.67
Nodes (4): Netscan Project Thumbnail, Netscan Project, Network Topology, Network Mesh Visualization

### Community 12 - "VirtualR Project Asset & Details"
Cohesion: 0.50
Nodes (4): Dark Modern Landing Page Design, VR Developer Build Tools, VirtualR Platform, VirtualR Landing Page UI

### Community 13 - "SecureVault Project Asset & Details"
Cohesion: 0.67
Nodes (4): SecureVault Project Thumbnail, SecureVault Project, Secure Data Protection, SecureVault Hardware Design

### Community 15 - "Developer Profile Image & Branding"
Cohesion: 0.67
Nodes (3): Dineth Nimsara, Software Development Professional Persona, Dineth Nimsara Profile Photo

## Knowledge Gaps
- **98 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+93 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Home()` connect `Portfolio Page & UI Layout` to `App Entry & Setup`, `Project Display & Modal Components`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Why does `useScrollReveal()` connect `Portfolio Page & UI Layout` to `Project Display & Modal Components`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `Build Tools & Dev Dependencies` to `Project Metadata & Package Scripts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _101 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Project Metadata & Package Scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Should `TypeScript App Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Should `TypeScript Node Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._