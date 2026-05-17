# AI Builder

Describe a dashboard in plain English. Get a live React dashboard.

AI Builder converts natural-language prompts into fully functional, interactive dashboards — using OpenAI to generate a typed schema, diff-patching to apply incremental changes, and a headless dashboard library (dashcraft) to render the result.

## Demo

> "A sales dashboard with monthly revenue as a bar chart, active users KPI, and a conversion rate KPI"

Generates → a live dashboard with drag-and-drop cards, resizable widgets, and edit mode. Every change is a diff against the previous version, so the UI updates smoothly without a full re-render.

## Features

- **Natural language → dashboard** — describe what you want, OpenAI returns a typed JSON schema
- **Incremental diff-patching** — changes are applied as JSON patches against the previous schema, not full replacements
- **Version history** — every prompt creates a new version; switch between them instantly
- **Monaco editor** — view and hand-edit the raw JSON schema at any time
- **Live preview** — schema changes reflect immediately in the canvas
- **Edit mode** — drag, resize, and rearrange widgets on the generated dashboard
- **Chart widgets** — bar, line, area, scatter via Recharts
- **KPI widgets** — currency, percentage, and number formats with trend indicators
- **Code export** — generate the React source for the current dashboard layout

## Stack

- React 19 · TypeScript · Vite · Tailwind CSS
- OpenAI SDK (gpt-4o)
- Monaco Editor (`@monaco-editor/react`)
- dashcraft (headless dashboard library, embedded)
- Zustand (version state, dashboard state)
- react-resizable-panels (editor layout)
- Recharts (chart widgets)
- Shiki (syntax highlighting in export panel)

## Getting started

```sh
git clone https://github.com/Nishant-Chaudhary5338/ai-builder.git
cd ai-builder
npm install

# add your OpenAI key
echo "VITE_OPENAI_API_KEY=sk-..." > .env.local

npm run dev
# open http://localhost:5174
```

## How it works

1. You type a prompt in the bottom bar
2. The prompt + the current schema are sent to OpenAI with a system prompt that defines the `AIDashboardSchema` type
3. OpenAI returns the next schema as JSON
4. `applyPatches` diffs the old and new schema, producing a minimal change set
5. dashcraft re-renders only the changed widgets
6. The new schema becomes a version entry in the sidebar

```
Prompt → OpenAI (gpt-4o) → AIDashboardSchema → diff → dashcraft renders
                                                  ↓
                                            version history
```

## Project structure

```
src/
  ai/            OpenAI client, schema generation, diff generation
  components/
    canvas/      DashboardFromSchema, WidgetRenderer, CanvasArea
    layout/      Header (edit toggle, version controls)
    panels/      JSONPanel (Monaco), ExportPanel (code gen)
    prompt/      PromptBar (user input)
    versions/    VersionSidebar
  lib/
    dashcraft/   Embedded headless dashboard library
    ui.tsx       Minimal UI component shims (Button, Card, Alert, Badge, Progress)
    diffPatcher  JSON patch apply/unapply
    codeGen      React source code generator
  stores/        builderStore (Zustand — versions, active version)
  types/         AIDashboardSchema, AIWidgetSchema
```

## Environment variables

| Variable | Description |
|---|---|
| `VITE_OPENAI_API_KEY` | OpenAI API key (required) |

## License

MIT
