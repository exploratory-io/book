---
title: "Troubleshooting"
---

What to do for the messages you may see with the Desktop MCP.

<a id="check"></a>

## Check the state first

Check that the connection works with the steps in [Check it in the AI tool](/en/mcp/desktop/install#check). If it does not, look for your message in the table below.

<a id="contact"></a>

## When you contact support

Send these to support@exploratory.io: the version of Exploratory Desktop, the name and version of your AI tool, what you did, and the error message as it was shown. Hide any token or API key.

<a id="trouble"></a>

## Troubleshooting

| What you see | What to do |
| --- | --- |
| exploratory-mcp is not found | Start Exploratory Desktop v17 or later with MCP on. The command is placed in the .exploratory-mcp folder in your home folder each time the app starts, even when the app is open from the disk image. Then restart your AI tool. |
| The card shows "Could not install." | Hold the pointer over Details to see the output. Follow the reason shown, then choose Try again. See [Install the plugin](/en/mcp/desktop/install#failure). |
| Installing the Claude Code plugin fails with `error: unknown option '--marketplace'` | Your Claude Code version is older and does not support this install option. Run `claude update` in a terminal to update to the latest version. If you installed with Homebrew, run `brew upgrade claude-code` (or `brew upgrade claude-code@latest` if you installed `claude-code@latest`). If you installed with WinGet, run `winget upgrade Anthropic.ClaudeCode`. Then return to Exploratory Desktop System Settings and choose Try again (or Install if you reopened the screen). If you see "A marketplace named \"exploratory\" is already registered from a different source", run `claude plugin marketplace remove exploratory` and choose Try again (or Install). Restart Claude Code when the install finishes. |
| A marketplace named "exploratory" is already registered from a different source … | Remove it with the command the message shows, then choose Install again. |
| Desktop MCP does not connect from a regular Claude chat (claude.ai or the Claude app's Chat tab) | The Desktop MCP plugin does not run in a regular chat. Use Claude Code on the same computer as Exploratory Desktop, or use the Code tab (running on this computer) in the Claude desktop app. Use the Code tab even on screens that do not show a switch between Chat and Cowork. To read content published on exploratory.io from a regular chat, use the [Server MCP](/en/mcp/server/clients/claude). |
| Your organization's settings may not allow this marketplace. | Ask your administrator. |
| A Claude Code hook cannot find node | Install Node.js and add node to your PATH. |
| A plugin check stops a call (for example get_note_image or get_dashboard_image is refused because you did not ask for an image), a limit is reached, or Desktop asks for approval | See [Limits and errors](/en/mcp/desktop/limits). To get an image, ask for an image or a screenshot in your message. |
| A create or change call is refused with PERMISSION_DENIED | Turn on Allow create, edit and delete in System Settings \> MCP / CLI and choose Save. See [Limits and errors](/en/mcp/desktop/limits). |
| You chose Don't allow on the approval window | After 5 minutes, connect again and the window appears again. See [Limits and errors](/en/mcp/desktop/limits). |
| The Desktop MCP does not work as you expect | Check that you are signed in to Exploratory Desktop. |
