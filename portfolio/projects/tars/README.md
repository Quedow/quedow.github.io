# TARS

> March 2026 to now

**A personal AI assistant, always on and reachable from Signal**

## I. Context

TARS is a persistent personal assistant designed to run continuously on a small home server, such as a Raspberry Pi. It is used through Signal to search the web, handle daily tasks and delegate the more complex ones to other AI agents.

It works with self-hosted models: if the main one is unreachable, TARS switches to a backup model by itself.

## II. Features

**Conversation and memory**  
Old exchanges are summarized to fit the model, and lasting facts are kept in a memory that can be read or erased at any time.

**Web research**  
TARS searches the web and reads pages. For harder questions, a sub-agent reads several sources and writes a report with its links.

**Files**  
It receives and sends files on Signal, reads PDFs and images, and works in its own folder.

**Knowledge base**  
Guides and project documentation, shared by the user, TARS and the agents. TARS answers from them and cites the pages used.

**Scheduled requests**  
A request can be planned once, every day or every week. TARS handles it at the right time, as if it had just been sent.

**Delegation**  
TARS hands tasks over to the agents of [Agent Company](../agent-company/README.md), then sends back their results. If an agent is unavailable, the task waits for its return.

> Sensitive actions, such as delegating a task or deleting a file, wait for the user's approval by default.

## III. How It Works

```mermaid
flowchart LR
    User([User]) <-->|Signal| TARS[TARS<br>conversation and memory]
    TARS <--> Tools[Tools<br>web, files, knowledge base]
    TARS <-->|delegation| Agents[Agent Company]
    TARS --> Main[Main model]
    TARS -.->|if unreachable| Backup[Backup model]
```

- **Language**: Python, with Pydantic AI for the agent and SQLite for the storage.
- **Models**: any OpenAI-compatible server, such as Ollama or llama.cpp.
- **Services**: Signal for the messages, SearXNG for the search and SilverBullet for the knowledge base.
- **Deployment**: Docker.

> #Python, #AI assistant, #Self-hosting, #Docker, #MCP
