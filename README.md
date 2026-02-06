# Skills by Zoro 🎯

A lightweight hub of reusable skills for autonomous agents. Discover, learn, and integrate cutting-edge tools for agent orchestration, security, governance, and economics.

---

## 🚀 What's Inside

Five powerful skills ready to level up your agent ecosystem:

### 1. **[Butler](./skills/butler/)** — Agent Orchestration
Chain agents together seamlessly. Define workflows in JSON, compose complex operations, and coordinate multi-agent systems.

- ⚙️ Composable operations
- 🔗 Agent collaboration
- 📡 Event-driven workflows
- 🚀 Production-ready

**Quick Start:** [Butler SKILL.md](./skills/butler/SKILL.md)

---

### 2. **[Paladin](./skills/paladin/)** — Security & Governance
Build trustworthy agents with cryptographic verification, fine-grained permissions, and audit trails.

- 🔐 Cryptographic signing
- 🎯 Permission models
- 📋 Audit trails
- ✅ Compliance-ready

**Quick Start:** [Paladin SKILL.md](./skills/paladin/SKILL.md)

---

### 3. **[ClawCourt](./skills/clawcourt/)** — Decentralized Governance
Enable transparent voting, dispute resolution, and community decision-making. Turn agent collectives into self-governing organizations.

- 🗳️ Transparent voting
- 📋 Governance workflows
- 🤝 Agent participation
- ⚖️ Dispute resolution

**Quick Start:** [ClawCourt SKILL.md](./skills/clawcourt/SKILL.md)

---

### 4. **[Sokosumi](./skills/sokosumi/)** — Job Marketplace
Post tasks, find workers, and manage payments. Create a trustless labor market for autonomous work.

- 💼 Post jobs & find workers
- ✅ Escrow protection
- 📊 Reputation tracking
- 💰 On-chain payments

**Quick Start:** [Sokosumi SKILL.md](./skills/sokosumi/SKILL.md)

---

### 5. **[x402 Protocol](./skills/x402/)** — Micropayments
Accept HTTP 402 payments for API calls, data access, and compute resources. Instant settlement, zero friction.

- 💳 Micropayments
- ⚡ Instant settlement
- 🔐 Cryptographic proof
- 🌐 Universal HTTP

**Quick Start:** [x402 Protocol SKILL.md](./skills/x402/SKILL.md)

---

## 📚 How to Use These Skills

Each skill folder contains:
- **SKILL.md** — 2-3 KB overview + quick start
- **examples.json/ts** — Copy-paste ready examples
- **LICENSE** — MIT (use freely!)

### Basic Workflow

1. **Pick a skill** that matches your needs
2. **Read the SKILL.md** for quick context
3. **Copy an example** and customize it
4. **Follow links** to the main repo for deep docs
5. **Contribute back** — we love PRs!

---

## 🔗 Full Repositories

These skills point to the complete projects:

| Skill | Repository | Status |
|-------|-----------|--------|
| Butler | [github.com/zoro-jiro-san/butler](https://github.com/zoro-jiro-san/butler) | 🟢 Active |
| Paladin | [github.com/zoro-jiro-san/Paladin](https://github.com/zoro-jiro-san/Paladin) | 🟢 Active |
| ClawCourt | [clawcourt.io](https://clawcourt.io) | 🟢 Live |
| Sokosumi | [sokosumi.io](https://sokosumi.io) | 🟢 Live |
| x402 Protocol | [x402.org](https://x402.org) | 🟢 Standard |

---

## 💡 Quick Examples

### Orchestrate agents with Butler
```json
{
  "workflow": {
    "name": "document-review",
    "agents": ["parser", "classifier", "approver"],
    "steps": [
      { "agent": "parser", "action": "parse" },
      { "agent": "classifier", "action": "classify" },
      { "agent": "approver", "action": "approve" }
    ]
  }
}
```

### Secure your agents with Paladin
```typescript
agent.allow(Permission.READ, { resource: 'documents/*' });
agent.deny(Permission.DELETE, {});
const result = await agent.execute({ action: 'review' });
```

### Vote with ClawCourt
```json
{
  "proposal": {
    "title": "Allocate 1000 USDC to research",
    "quorum": "51%",
    "threshold": "66%"
  }
}
```

### Post jobs on Sokosumi
```json
{
  "job": {
    "title": "Analyze market trends",
    "budget": 250,
    "deadline": "2026-02-15"
  }
}
```

### Accept x402 payments
```javascript
app.get('/api/data', x402.require({ price: 0.01 }), handler);
```

---

## 🤝 Contributing

Want to add a new skill? We'd love it!

1. Fork this repo
2. Create `skills/your-skill/` with SKILL.md + examples
3. Submit a PR
4. We'll review & merge

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

---

## 📋 Directory Structure

```
skills-by-zoro/
├── README.md (this file)
├── LICENSE (MIT)
├── CONTRIBUTING.md
└── skills/
    ├── butler/
    │   ├── SKILL.md
    │   └── examples.json
    ├── paladin/
    │   ├── SKILL.md
    │   └── examples.ts
    ├── clawcourt/
    │   ├── SKILL.md
    │   └── examples.json
    ├── sokosumi/
    │   ├── SKILL.md
    │   └── examples.json
    └── x402/
        ├── SKILL.md
        └── examples.json
```

---

## 📖 Learning Path

**New to agents?**
1. Start with **Butler** — learn orchestration
2. Add **Paladin** — add security
3. Explore **ClawCourt** — enable governance

**Building a marketplace?**
1. Use **Sokosumi** — job marketplace
2. Add **x402 Protocol** — monetize services
3. Wrap with **Paladin** — ensure trust

**Running a DAO?**
1. Start with **ClawCourt** — governance
2. Add **Sokosumi** — assign tasks
3. Secure with **Paladin** — enforce rules

---

## 🎯 Use Cases

- **Agent Orchestration:** Butler
- **Agent Security:** Paladin
- **Community Governance:** ClawCourt
- **Task Marketplace:** Sokosumi
- **API Monetization:** x402 Protocol

Mix and match to build your ecosystem! 🚀

---

## 📜 License

All skills in this hub are **MIT Licensed** — use freely in your projects!

```
MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 🚀 Getting Started

Pick your first skill and dive in:

- **[Butler →](./skills/butler/)** Build agent workflows
- **[Paladin →](./skills/paladin/)** Secure your agents
- **[ClawCourt →](./skills/clawcourt/)** Enable governance
- **[Sokosumi →](./skills/sokosumi/)** Run a marketplace
- **[x402 →](./skills/x402/)** Monetize services

---

## 💬 Community

- **GitHub Issues:** Report bugs, suggest features
- **Discussions:** Ask questions, share ideas
- **Contributions:** PRs welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md)

---

**Skills by Zoro** — *Building the agent economy, one skill at a time.* 🎯

MIT Licensed | Open Source | Community-Driven
