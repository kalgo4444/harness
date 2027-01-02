# harness

Universal plugin for Claude Code and OpenCode. One shared set of MCP servers (`.mcp.json`) and skills (`skills/`) works in both clients.

## Claude Code

```shell
/plugin marketplace add kalgo4444/harness
/plugin install harness@harness
```

Shell equivalent:

```shell
claude plugin marketplace add kalgo4444/harness
claude plugin install harness@harness
```

## OpenCode

```shell
opencode plugin add github:kalgo4444/harness
```

Or add it to `opencode.json(c)`:

```jsonc
{
  "plugins": ["harness@git+https://github.com/kalgo4444/harness.git"]
}
```

In this repository, `.opencode/plugins/harness.js` is discovered automatically.

## Included

- **MCP servers:** `playwright`, `context7`, `chrome-devtools`
- **Skills:** `deslop`, `diagram-maker`, `geradot`, `security-audit`, `thermo-nuclear-code-quality-review`, `unslop-anything`
- **Plugin files:** `.claude-plugin/` and `.mcp.json` + `skills/` for Claude Code; `index.js` + `.opencode/plugins/harness.js` + `package.json` for OpenCode
- **Repo docs:** `AGENTS.md` and `docs/` for coding conventions
