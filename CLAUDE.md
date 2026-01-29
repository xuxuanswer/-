# CLAUDE.md

## Project Overview

**NSFC Pilot (自然基金领航员)** - An AI-powered assistant for National Natural Science Foundation of China (NSFC) proposal writing. The app acts as a Senior Review Panelist to analyze uploaded literature, identify research gaps, and help formulate innovation points (创新点) for grant proposals.

## Tech Stack

- **Frontend:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **AI Backend:** Google Gemini API (`gemini-3-pro-preview` model)
- **UI Icons:** Lucide React
- **Markdown:** react-markdown + remark-gfm

## Project Structure

```
/
├── index.tsx              # React app entry point
├── App.tsx                # Main app component with state management
├── types.ts               # TypeScript types, enums, and system instruction
├── components/
│   ├── SetupScreen.tsx    # API key input screen
│   ├── IngestScreen.tsx   # Paper upload screen
│   ├── ChatScreen.tsx     # Chat interface for analysis
│   ├── MarkdownRenderer.tsx
│   └── Icons.tsx
├── services/
│   └── geminiService.ts   # Gemini API integration
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Application Flow

1. **SETUP** - User enters their Gemini API key
2. **INGEST** - User uploads research papers (PDF/text)
3. **ANALYSIS** - Interactive chat for literature gap analysis and innovation point extraction

## Development Commands

```bash
npm run dev      # Start dev server on port 3000
npm run build    # Production build
npm run preview  # Preview production build
```

## Environment Variables

- `GEMINI_API_KEY` - Google Gemini API key (loaded via Vite's loadEnv)

## Key Implementation Details

- **System Instruction:** The AI persona is defined in `types.ts` as `NSFC_SYSTEM_INSTRUCTION` - a strict academic Chinese persona focused on gap analysis and innovation extraction
- **Chat Session:** Managed as a singleton in `geminiService.ts` using Google GenAI SDK
- **State Management:** React useState for app state, messages, and processing status
- **Path Alias:** `@` maps to project root

## Code Style

- Functional React components with TypeScript
- Enums for state management (`AppState`, `MessageRole`)
- Tailwind-style utility classes for styling (slate color palette)
