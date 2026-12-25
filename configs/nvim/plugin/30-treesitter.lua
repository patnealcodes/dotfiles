local treesitter = require("nvim-treesitter")

vim.api.nvim_create_autocmd("User", {
  pattern = "TSUpdate",
  callback = function()
    require("nvim-treesitter.parsers").blood = {
      install_info = { url = "https://github.com/anomalyco/tree-sitter-blood" },
    }
  end,
})

treesitter.setup({})

local function ensure_parser(lang)
  if not vim.list_contains(treesitter.get_installed("parsers"), lang) then
    treesitter.install(lang)
  end
end

-- Parsers required for LSP hover/docs rendering
ensure_parser("markdown")
ensure_parser("markdown_inline")
ensure_parser("typescript")
ensure_parser("vue")
ensure_parser("blood")

vim.treesitter.language.register("tsx", "typescriptreact")
vim.treesitter.language.register("tsx", "javascriptreact")

vim.api.nvim_create_autocmd("FileType", {
  callback = function(args)
    if args.match == "typescriptreact" or args.match == "javascriptreact" then
      ensure_parser("tsx")
      pcall(vim.treesitter.start, args.buf, "tsx")
      return
    end

    pcall(vim.treesitter.start, args.buf)

    if args.match == "blood" then
      vim.wo[0][0].foldmethod = "expr"
      vim.wo[0][0].foldexpr = "v:lua.vim.treesitter.foldexpr()"
      vim.wo[0][0].foldlevel = 99
    end
  end,
})
