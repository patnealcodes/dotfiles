# CLAUDE

Shared, harness-agnostic instructions live in `~/.agents/AGENTS.md` and are imported below.
Keep this file limited to guidance that only applies to Claude Code.

@~/.agents/AGENTS.md

## Claude-specific instructions

- Skills are symlinked from `~/.agents/skills/`; edit the skill in that directory, not the link in `~/.claude/skills/`.
- Prefer a skill over ad-hoc instructions when one covers the task.

## Viewing background work in Rex

- When running inside Rex (`REX_BLOCK` is set), use the Rex skill to make long-running work visible without stealing focus (`--focus=false`). Leave short commands inline. Outside Rex, use the normal Claude Code workflow.
- For a dev server or long test run that only needs shell controls, start it **once** in a named Rex tab, in the intended working directory. Keep the returned block ID: use it to read output, check exit status, or interrupt the command. Use `--keep-open` for finite jobs whose results should remain readable.
- Keep subagents and tasks that need Claude’s native controls in Claude Code. Retain their native IDs for status, results, follow-up, or cancellation as supported. For these or an already-running background process, use a separate named, unfocused Rex pane to follow the task’s output file when available. The pane is a viewer, not the task: never relaunch work to display it. If there is no readable output file or Rex is unavailable, use Claude’s native task view instead.
- Prefix Rex tab titles you create with the Claude spark (`✳`) and a space, followed by a short task name (e.g., `✳ API tests` or `✳ Dev server`). Do not rename an existing tab just because you add a viewer pane to it.
- Launch Rex-owned jobs through `~/.config/rex/rex-task run` **inside the new tab** so activity follows the command, not the `rex` CLI call. Example: `rex window new '✳ API tests' -c "$PWD" --focus=false --keep-open --json -- "$HOME/.config/rex/rex-task" run npm test`. This reports working, then done/error (idle on Ctrl-C), and preserves the exit code.
- For a native task with an output file, start the viewer as the pane's program: `rex split -b "$REX_BLOCK" --label '✳ Task log' --focus=false --json -- "$HOME/.config/rex/rex-task" view "$output_file"`. Use the returned **viewer** block ID. On launch and when Claude receives a native task update, send its confirmed state with `rex send -b "$viewer_block" "$state" && rex send-key -b "$viewer_block" enter` (`working`, `blocked`, `done`, `error`, or `idle` for cancellation). Never infer task state from log output, viewer exit, or silence. If no state is known, leave it unreported.
- Track each task by name, its controlling ID, and any viewer block ID. Reuse an existing viewer. At handoff, say what is still running, where to view it, and how to stop it.
- Cleanup: once results have been collected and reported, close viewers and finished job panes you created with `rex block close <block-id>`, unless the user wants them left open. Closing a viewer does **not** cancel the task. When cancellation is requested, stop the task through its owner (Claude’s native control or Ctrl-C in the Rex job pane), verify it stopped, then close its viewer. Leave requested services running and unrelated panes untouched.
