---
name: outcome-roadmap
description: Outcome roadmaps for understanding a project or product at the why level. Use when planning outcomes, explaining priorities, or connecting implementation work to user value.
---

# Outcome roadmap

Organize the plan around **why the product should change**, then make the next useful outcome executable. Do not lead with a list of technical layers or files.

## Process

1. **Ground the goal.** Read the relevant product context and existing implementation. Identify the primary user, their problem, the desired outcome, and current evidence. Separate observed facts, proposed defaults, and unresolved decisions. Ask only for missing information that materially changes the plan.
   - Complete when the goal names who benefits and what changes for them; unknowns are explicit.
2. **Slice by value.** Define roughly 3–6 outcomes that each deliver or prove something useful. Start with the smallest end-to-end experience, not separate frontend/backend phases. Name exclusions. Put foundational safety and accessibility in the first applicable slice, not a late polish bucket.
   - Complete when every in-scope requirement belongs to an outcome, and each outcome has a reason beyond “implement feature X.”
3. **Make outcomes actionable.** Give each a stable ID, dependencies, a short build checklist, and observable exit evidence. Put details beneath their owning outcome. Show Now / Next / Later; note real parallel work and join points. Do not invent dates or success metrics unsupported by context.
   - Complete when someone can identify the next action and distinguish finished from merely implemented.
4. **Review decisions and proof.** Attach questions to the outcomes they affect, identify blockers, and record reversible recommended defaults with reasons. For existing work, distinguish measured results from intended targets.
   - Complete when the coverage check passes and every blocker has an owner or next diagnostic action.

## Output

Start with a visibly separated **FORMAT SUMMARY**, explaining why this view fits, its tradeoff, and how to recreate it. Follow with **ACTUAL ROADMAP**. Keep the overview short and use progressive disclosure for detail.

```markdown
# [Project] — outcome roadmap

> ## FORMAT SUMMARY
> This view connects work to user value. Read the outcomes first, then expand
> the next one. It makes priorities clear but needs explicit dependency notes.
> Recreate it: goal → useful slices → checklist → exit evidence → next action.

---

# ACTUAL ROADMAP
Goal: [user + problem + intended change]
Grounding: [inspected sources / baseline / limitations]
Now: [IDs] | Next: [IDs] | Later: [IDs]
Out of scope: [...]

## O1 — [User-visible outcome]
Why: [...]
Depends on: [...]
Build:
- [ ] [Concrete action]
Proof / exit: [observable behavior + test or measurement]
Decisions: [recommended default / unresolved blocker]
Next: [...]

## Review
Coverage: [requirements → outcome IDs]
Outstanding decisions: [...]
First action: [...]
```

For a rich visual review, read `../lavish/SKILL.md` and its applicable playbooks before producing HTML. Keep the Markdown or shared brief authoritative when maintaining multiple views; do not create competing backlogs. Match the product's existing visual identity.

## Boundaries

- This is the **why / priority** view. Use the call-stack-review skill for close code reasoning, or journey-dependency-map for system relationships.
- A roadmap is not permission to implement, deploy, buy services, or make irreversible changes.
- Do not claim this format is universally best or empirically top-ranked. Explain its practical fit.
