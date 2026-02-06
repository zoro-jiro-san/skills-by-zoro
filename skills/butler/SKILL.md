# Butler Skill

**What is Butler?**
Butler is a lightweight, composable orchestration framework for managing autonomous agents and workflows. It enables agents to collaborate, chain operations, and handle complex task decomposition across multiple systems. Think of it as the nervous system that connects your agents together.

**Why use this skill?**
- 🔗 **Agent Collaboration** — Wire up multi-agent workflows seamlessly
- ⚙️ **Composable Operations** — Chain actions with minimal boilerplate
- 📡 **Event-Driven** — Respond to state changes across your ecosystem
- 🚀 **Production-Ready** — Built for scaling autonomous systems

**Quick Start**

```json
{
  "workflow": {
    "name": "document-processor",
    "agents": ["parser", "classifier", "reviewer"],
    "steps": [
      {
        "agent": "parser",
        "action": "parse_document",
        "input": "${document}"
      },
      {
        "agent": "classifier", 
        "action": "classify",
        "input": "${parser.output}"
      },
      {
        "agent": "reviewer",
        "action": "review",
        "input": "${classifier.output}",
        "approval_required": true
      }
    ],
    "on_complete": "notify_user"
  }
}
```

**Full Documentation**
👉 [Butler Repository](https://github.com/zoro-jiro-san/butler)

**Examples**
- Multi-agent document workflows
- Approval chain orchestration
- Event-triggered agent cascades
- Fault tolerance & retry logic

**Community**
- GitHub: https://github.com/zoro-jiro-san/butler
- Issues & Feature Requests: https://github.com/zoro-jiro-san/butler/issues

---

**How to Use This Skill**
Import Butler into your OpenClaw project and define workflows in JSON. See the main repo for TypeScript/JavaScript integrations, CLI usage, and advanced patterns.

MIT Licensed — use freely in your projects! 🎯
