# Ashen-Pact — Gemini CLI instructions

Follow `AGENTS.md` as the governing project workflow. Read `tools/mcp/README.md` for the MCP tool catalog and prerequisites.

Do not start gameplay implementation yet. First complete repository, rules, simulation, and asset audits. Produce an evidence-based engine/architecture proposal for owner approval. No engine choice, dependency installation, broad refactor, or rule changes without approval.

Use project MCP servers where they genuinely help:
- Task Master: task graph, dependencies, acceptance criteria, progress.
- Context7: current documentation for libraries and engines under consideration.
- Playwright: browser gameplay and UI tests after a runnable build exists.
- Sequential Thinking: break down complex reasoning, but verify against source/tests.
- Blender: only if a 3D asset workflow is selected and Blender is installed.

Do not pretend MCP servers are connected. Verify with Gemini CLI `/mcp list` and report disconnected servers and prerequisites. Never store secrets in the repository.
