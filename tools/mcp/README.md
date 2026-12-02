# MCP tooling for Ashen-Pact

These tools are pinned as Git submodules for reproducibility and source/license inspection. They are development tools only; none of their code is bundled into the game.

## Included servers

| Server | Purpose | Pinned upstream |
|---|---|---|
| Task Master AI | Planning, task decomposition, dependencies, progress | https://github.com/eyaltoledano/claude-task-master |
| Playwright MCP | Browser-based end-to-end interaction and UI verification | https://github.com/microsoft/playwright-mcp |
| Context7 | Version-specific library documentation | https://github.com/upstash/context7 |
| Sequential Thinking | Structured problem decomposition | https://github.com/modelcontextprotocol/servers (server lives in src/sequentialthinking) |
| MCP for Blender | 3D scene, dice, materials and render workflow | https://github.com/ahujasid/mcp-for-blender |

## Gemini CLI configuration

Project MCP configuration is in `.gemini/settings.json`. Gemini CLI reads project-scoped MCP servers from this file. Run `/mcp list` in Gemini CLI to verify connections.

The configuration launches pinned npm/Python package versions; the Git submodules are pinned source mirrors for inspection and reproducibility. Do not execute arbitrary setup scripts from these repositories without reviewing them first.

### Prerequisites and caveats

- Node.js 20+ is required for Task Master, Playwright MCP and Context7.
- The current Sequential Thinking package declares Node.js 24+.
- MCP for Blender requires `uv`, the Blender application, and its Blender add-on installed/enabled. Its current upstream license is GPL-3.0-or-later. Keep it as a separate development tool; do not copy its code into the game.
- Task Master is licensed MIT with Commons Clause. It is a development utility, not game code.
- Context7 may be used without an API key; a key provides higher rate limits.
- Task Master needs a model provider configured before its AI-backed planning features work. Do not put API keys in this repository. Use environment variables or Gemini CLI's supported provider setup.
- Playwright browser binaries may need installation on the machine running the project.

## Safety and workflow

1. Read root `AGENTS.md` and `GEMINI.md` before making changes.
2. Use Task Master to create and maintain the project task graph; keep `plan.md` and reports in sync.
3. Use Context7 for current docs when choosing or using a framework/API.
4. Use Blender MCP only for 3D asset tasks, not as a requirement for a 2D engine.
5. Use Playwright for real browser interaction and regression tests; do not claim a test passed unless it ran.
6. Sequential Thinking is a support tool, not a source of truth. Verify every claim against repository files, tests, or official docs.
7. MCP calls do not grant permission to change game rules or remove cards. Preserve source design documents unless the owner explicitly approves a change.
