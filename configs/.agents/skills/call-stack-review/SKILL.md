---
name: call-stack-review
description: Call-stack views for understanding code at close range. Use for execution walkthroughs, nested code explanations, or code reviews where caller context, state transitions, and return paths matter.
---

# Call-stack review

Explain code as **frames with caller context, invariants, and return paths**. This is a close-code view, not a product roadmap. The stack is a reading aid; asynchronous work and dependency graphs are not literal synchronous call stacks.

## Process

1. **Choose a trace.** Inspect the requested code or diff, repository instructions, entrypoints, callers, and relevant tests. Identify the user action or input being traced and the review boundaries. If reviewing a change, establish its base and distinguish old from new behavior. Load applicable language and review standards.
   - Complete when the trace has an actual entrypoint and scope, with source locations rather than inferred function names.
2. **Build the frame tree.** Follow meaningful calls and state transitions. Each frame records its caller, inputs, responsibility, invariant, side effects, returned values or typed failures, and source path/lines. Collapse uninteresting plumbing. Reference shared callees instead of duplicating their internals.
   - Complete when the happy path and consequential failure/early-return paths reach an observable outcome.
3. **Mark non-stack behavior.** Label async boundaries, callbacks, events, scheduled work, retries, cancellation, transactions, and parallel joins. Identify who owns resource cleanup and promise/fiber lifetime. Do not draw an import edge as proof of a runtime call or imply a registered handler has executed.
   - Complete when timing and ownership cannot be misread from the indentation.
4. **Review at the owning frame.** Attach concrete correctness/security/type/lifecycle findings to the frame that owns the invariant. Trace impact back to the caller. Cite tests and run the smallest relevant safe checks; state what remains unverified. Do not manufacture findings to fill a quota or rewrite code without authorization.
   - Complete when each finding has evidence, impact, and a focused correction or diagnostic step.

## Output

Begin with a separate **FORMAT SUMMARY**: close-code purpose, the async-tree caveat, and setup recipe. Then show **ACTUAL TRACE / REVIEW**. If reviewing a PR or bug, put substantive findings before the detailed walkthrough so the format does not bury the answer.

```markdown
# [Behavior] — call-stack review

> ## FORMAT SUMMARY
> Expand the active frame while retaining its caller's purpose.
> Recreate it: entrypoint → calls/transitions → invariants → return proof.
> Indentation explains nesting; marked async edges are not a literal stack.

---

# ACTUAL TRACE / REVIEW
Scope and baseline: [...]
Findings: [severity, file:line, failing invariant, impact, suggested fix]

entrypoint(input)                          path:line
├─ parseBoundary()                       path:line
├─ performUseCase()                      path:line
│  └─ externalOperation() [async]         path:line
└─ projectOutcome()                      path:line

## F1 — [actual symbol / responsibility]
Caller / why: [...]
Inputs and established guarantees: [...]
Invariant / owned state: [...]
Calls, side effects, and async ownership: [...]
Returns / failures / cleanup: [...]
Evidence: [specific tests or observed behavior]
Review notes: [...]

## Resume bookmark
Trace: [...]
Active frame: [...]
Last verified: [...]
Next question / check: [...]
Return to: [...]
```

Use real code symbols, not invented production APIs. A trace is representative unless exhaustive path coverage has actually been established. Limit depth to what changes understanding; link deeper detail rather than reproducing the entire codebase.

For a visual review, read `../lavish/SKILL.md` and its code/diagram playbooks. Use expandable frames with source references and preserve the findings-first review entrypoint. For broader module relationships or a large PR's blast radius, prefer journey-dependency-map.
