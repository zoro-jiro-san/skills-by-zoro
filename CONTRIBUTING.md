# Contributing to Skills by Zoro

Welcome! We're building a knowledge-sharing hub for the agent ecosystem. Your contributions make this better for everyone. 🎯

## How to Contribute

### Adding a New Skill

Want to share a skill? We love it!

1. **Fork & Clone**
   ```bash
   git clone https://github.com/zoro-jiro-san/skills-by-zoro.git
   cd skills-by-zoro
   ```

2. **Create Your Skill Folder**
   ```bash
   mkdir -p skills/your-skill-name
   cd skills/your-skill-name
   ```

3. **Add Required Files**
   - **SKILL.md** (2-3 KB)
     - What is it? (2-3 sentences)
     - Why use it? (3-4 benefits)
     - Quick Start (copy-paste example)
     - Link to full repo
     - Examples & community links
   
   - **examples.json** or **examples.ts**
     - 3-5 realistic, runnable examples
     - Copy-paste ready
     - Well-commented
   
   - **LICENSE** (copy from repo root)
     ```bash
     cp ../../../LICENSE LICENSE
     ```

4. **Update Main README.md**
   - Add entry to the skills table
   - Add quick description to "What's Inside"
   - Update directory structure

5. **Commit & Push**
   ```bash
   git add skills/your-skill
   git commit -m "feat: add your-skill"
   git push origin feature/your-skill
   ```

6. **Submit PR**
   - Describe what your skill does
   - Link to main repo/project
   - Note: we verify skills point to real, maintained projects

---

## SKILL.md Template

```markdown
# [Project Name] Skill

**What is [Project]?**
[2-3 sentence description]

**Why use this skill?**
[3-4 key benefits, bullet points]

**Quick Start**
[Copy-paste example showing basic usage]

**Full Documentation**
👉 [Link to main repo]

**Examples**
- Example 1
- Example 2
- Example 3

**Community**
- GitHub: [link]
- Forum/Docs: [link]

---

**How to Use This Skill**
[Brief orientation + link to main repo for deep docs]

MIT Licensed — [call to action]! [emoji]
```

---

## Quality Standards

### SKILL.md
- ✅ Clear, concise (2-3 KB max)
- ✅ Real benefits, not fluff
- ✅ Works example that can be copy-pasted
- ✅ Always redirects to main repo (don't duplicate docs)
- ✅ Invites community participation

### Examples
- ✅ Realistic use cases
- ✅ Copy-paste ready
- ✅ Well-commented
- ✅ Match the SKILL.md quick start
- ✅ Runnable (or instructions to run)

### General
- ✅ MIT License (required)
- ✅ Link to real, maintained project repo
- ✅ No dead links
- ✅ Clear value proposition

---

## Updating Existing Skills

Found an error? Want to improve examples?

1. Fork & clone
2. Edit the skill folder
3. Submit PR with description of changes
4. We'll review & merge quickly

### Common Updates
- **New examples** — add to examples.json/ts
- **Dead links** — update in SKILL.md
- **Better descriptions** — clarify the value prop
- **Typos** — fix and submit!

---

## Skill Repository Requirements

For a skill to be listed here, its main project should:

- ✅ Be open-source (MIT, Apache, etc.)
- ✅ Have a public GitHub or equivalent
- ✅ Be actively maintained (recent commits)
- ✅ Have clear documentation
- ✅ Solve a real problem for agents/AI systems

---

## Tone & Style

Keep it **lightweight & approachable:**

- ✅ Short, punchy descriptions
- ✅ Clear value prop upfront
- ✅ Emoji for visual breaks
- ✅ Redirect to main repo (don't compete)
- ✅ Invite contribution & collaboration

**Avoid:**
- ❌ Long, academic prose
- ❌ Duplicating main repo docs
- ❌ Over-selling features
- ❌ Dead or unmaintained projects

---

## Review Process

We'll review PRs for:

1. **Quality** — Clear, well-structured, helpful
2. **Accuracy** — Examples work, links valid
3. **Fit** — Solves real problems for agents
4. **Maintenance** — Project is actively maintained
5. **License** — MIT or compatible

Usually takes 1-2 days. Feel free to ask questions in your PR!

---

## Reporting Issues

Found a broken link? Outdated example?

1. **Check first** — Is the main repo still active?
2. **Open an issue** — Describe the problem
3. **Submit a PR** — If you have a fix, even better!

---

## Licensing

All contributions must be MIT Licensed or compatible (Apache 2.0, etc.).

By submitting a PR, you agree to license your work under the MIT License.

---

## Questions?

- **Open an issue** — We'll respond quickly
- **Start a discussion** — For ideas & feedback
- **Check existing PRs** — Maybe it's already proposed!

---

## Example PR

```markdown
## 🎯 Add X Protocol Skill

### What This Adds
A lightweight skill for the X Protocol, which enables [clear value prop].

### Changes
- `skills/x-protocol/` — new folder
  - SKILL.md — 2-3 KB overview + quick start
  - examples.json — 5 runnable examples
  - LICENSE — MIT

### Links
- Main Repo: https://github.com/user/x-protocol
- Docs: https://docs.x-protocol.io
- Status: Active & maintained ✅

### Checklist
- [x] SKILL.md clear & helpful
- [x] Examples are runnable
- [x] Links are valid & current
- [x] MIT Licensed
- [x] Main repo is actively maintained
```

---

## Recognition

Contributors are awesome! When you add a skill, we'll:

- ✅ Merge & publish your PR
- ✅ Add you to contributors
- ✅ Celebrate in announcements
- ✅ Link to your GitHub profile

---

**Thank you for building the agent economy with us!** 🚀

MIT Licensed | Open Source | Community-Driven
