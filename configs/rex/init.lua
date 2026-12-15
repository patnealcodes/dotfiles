rex.bind("cmd+ctrl+h", "pane.focus.left")
rex.bind("cmd+ctrl+j", "pane.focus.down")
rex.bind("cmd+ctrl+k", "pane.focus.up")
rex.bind("cmd+ctrl+l", "pane.focus.right")
rex.bind("cmd+n", "session_from_folder")

rex.action {
  name = "session_from_folder",
  title = "New Session in Current Folder",
  description = "Start a session in the focused terminal's folder and name it after that folder.",
  category = "Session",
  run = function(ctx)
    local cwd
    if ctx.block_id ~= nil then
      local process = rex.block.call("com.superlogical.terminal", "process", {})
      if process ~= nil then
        cwd = (process.foreground or {}).cwd or (process.child or {}).cwd
      end
    end

    if cwd == nil or cwd == "" then
      rex.client.queue("session.new")
      return
    end

    local session, err = rex.call("session.create", {
      label = cwd:match("([^/]+)/*$") or cwd,
      initial_windows = {
        {
          layout = rex.layout.block {
            flavor = "com.superlogical.terminal.shell",
            options = { cwd = cwd },
          },
        },
      },
    })
    if session == nil then error(err, 0) end

    rex.client.queue("session.select", { session_id = session.session_id })
    return session
  end,
}

local function project_session_command(folder)
  local script = os.getenv("HOME") .. "/.config/rex/rex-sessionizer"
  local command = { script }

  if folder ~= nil and folder ~= "" then
    table.insert(command, folder)
  end

  return command
end

rex.action {
  name = "project_session",
  title = "Open Project Session…",
  description = "Choose a project folder and open or switch to its Rex session.",
  category = "Session",
  keywords = "project folder directory session fzf",
  args = { folder = "string?" },
  run = function(ctx, args)
    local result, err = rex.session.new_window {
      layout = rex.layout.block {
        flavor = "com.superlogical.terminal.shell",
        options = {
          command = project_session_command(args.folder),
        },
      },
      window_label = "Projects",
    }

    if result == nil then error(err, 0) end
    return result
  end,
}
