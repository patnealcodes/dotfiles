---
name: journey-dependency-map
description: Journey and dependency maps for understanding a codebase, connected feature, or complex PR. Use for architecture reviews, as-built system walkthroughs, or visualizing how user actions cross modules and external boundaries.
---

# Journey / dependency map

Connect **what the user does** to **what the code actually does**. Separate runtime paths from structural dependencies and delivery order. Prefer a few small grounded maps over one dense diagram.

## Process

1. **Establish the map's status.** Inspect the repository, relevant entrypoints, composition root, imports, state/persistence ownership, external adapters, configuration, and tests. For a PR, establish the comparison base and changed scope. Declare whether the map is as-built, proposed, or a comparison.
   - Complete when the scope and baseline are named, and implemented, tested, configured, and deployed are not conflated.
2. **Map the journey.** Choose representative user actions and follow them end to end. Include initial/empty/loading states and the important denial, error, interruption, and recovery branches. Mark expensive, authenticated, persisted, cached, and external operations where relevant.
   - Complete when each journey ends in a user-visible outcome, including failure, and every hop has an owning source module.
3. **Map dependencies separately.** Show module/service responsibilities, dependency direction, shared state, trust boundaries, resource ownership, and external systems. Distinguish runtime calls from imports, event delivery, and data flow. For a complex PR, show changed nodes, affected callers, and unchanged contracts.
   - Complete when every major edge has code evidence; uncertain edges are visibly marked rather than asserted.
4. **Attach detail and verification.** Give nodes stable IDs and small module cards: path, responsibility, inputs/outputs, invariant, failure behavior, tests, and remaining risks. Include a compact coverage matrix for journeys, owners, and evidence. If a proposed build sequence is needed, give it its own graph; never present it as existing runtime behavior.
   - Complete when a reader can navigate from user action to implementation to proof, and every meaningful unverified claim is labeled.
5. **Build the review surface.** For requested visual/Lavish output, read `../lavish/SKILL.md` and all applicable playbooks before authoring. Match the actual product design system. Render-check diagrams and narrow/light/dark layouts. Keep an accessible text equivalent and source references alongside visuals.
   - Complete when the artifact is readable, links are valid, and review questions concern concrete decisions rather than generic approval.

## Output hierarchy

Start with a clearly separated **FORMAT SUMMARY** explaining the fit, tradeoff, and recreation recipe. Then **ACTUAL MAP / REVIEW**:

1. Status, scope, and a one-screen system summary.
2. Visitor/operator journey map: what happens and why it matters.
3. Runtime flow or sequence map: success, important failures, and recovery.
4. Dependency/ownership map: source modules, interfaces, state, external boundaries.
5. Expandable module cards and journey → owner → test coverage.
6. Findings, unverified behavior, deployment/configuration prerequisites, and focused questions.

```markdown
> ## FORMAT SUMMARY
> This view connects journeys to code and reveals cross-module risks.
> Recreate it: journey → runtime paths → dependency graph → owning modules → proof.
> Maps explain relationships; they do not replace detailed code review or tests.

---

# ACTUAL MAP / REVIEW
Status: [as-built / proposed / comparison]
Inspected baseline: [...]
Verified locally: [...]
Not verified or deployed: [...]

## Journey J1 — [user intent]
Action → [M1] → [M2] → visible result
Failure / recovery: [...]
Evidence: [paths and tests]

## Module M1 — [responsibility]
Source: [path:line or stable symbol]
Owns: [invariant / state / lifecycle]
Depends on: [M2; edge meaning]
Boundary: [input/output/trust/persistence/cost]
Proof and limitations: [...]
```

## Guardrails

- Do not call a planned safeguard “implemented” or a fake-adapter test a production integration test.
- Do not include invented modules, deployment components, or reassuring metrics absent from the code/evidence.
- Keep graph nodes concept-sized; details belong in cards. Use stable IDs to avoid three maps becoming three inconsistent specifications.
- For a product's why/priorities, use outcome-roadmap. For close reasoning through a function or review finding, use call-stack-review.
- Do not expand a review into implementation, infrastructure changes, or a public share without authorization.
