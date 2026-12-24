# Agent Company

> August 2026 to now

**Run a whole team of AI agents without opening a single terminal**

<p align="center">
  <img width="720" alt="Building view" src="assets/Building_View.png">
</p>

## I. Context

Agent Company is a desktop app that orchestrates several AI agents at the same time. The goal is to understand the state of every agent at a glance, and to be able to work with them for hours.

The interface looks like a company building: each department has its own floor, and each agent its own desk.

## II. Features

**Building view**  
See all the agents, grouped by department, with their current state: which ones are working and which ones are waiting for you.

**Any command-line agent**  
Agent types are configurable, so the app is not tied to a single tool such as Claude Code or Codex.

**Local and remote agents**  
Agents run on your computer or on another machine through SSH, and their conversations resume after a restart.

**Split view**  
Work with several terminals side by side, for example all those of a department.

**Library**  
Write roles, skills and project rules once, then give them to the agents that need them.

**Workflows**  
Chain tasks between agents in a visual editor, and schedule them.

**MCP server**  
Other tools can list the agents, send them messages or create new ones. The personal assistant [TARS](../tars/README.md) uses it to delegate tasks.

## III. How It Works

- **Backend**: Rust and Tauri 2. It is the single source of truth: it validates and saves the configuration, runs the sessions and serves the MCP.
- **Frontend**: TypeScript, HTML and CSS, without any framework. PixiJS draws the building and xterm.js displays the terminals.
- **Configuration**: readable JSON files that can be edited and saved by hand.
- **Platforms**: Windows, Linux and macOS.

> #Rust, #TypeScript, #Tauri, #AI agents, #MCP
