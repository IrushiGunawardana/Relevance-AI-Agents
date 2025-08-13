# Relevance AI Chat – Angular (Minimal)

This Angular 17 project shows **two ways** to use your Relevance AI agent:

1. **Floating chat bubble globally** (via script in `src/index.html`)
2. **Dedicated `/chat` page** that embeds the agent via `<iframe>`

## Prereqs
- Node.js 18+
- npm 9+

## Setup
```bash
npm i
npm start
```
Then visit: http://localhost:4200

## Where to change things
- Floating bubble script: `src/index.html` (kept global across pages)
- Iframe page: `src/app/chat-agent.component.ts`
- Routes: `src/app/app.routes.ts` (default redirects to `/chat`)
- App shell: `src/app/app.component.ts`

## Notes
- The `allow="microphone"` attribute is set on the iframe to enable voice input.
- If you want the bubble **only on certain pages**, remove the script from `index.html` and add it dynamically in a component via `Renderer2`.
