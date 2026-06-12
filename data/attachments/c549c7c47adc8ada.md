# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ecoNews.spec.ts >> Модуль Eco-News >> TC-04: Редагування власної новини
- Location: tests/ecoNews.spec.ts:83:9

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

╔════════════════════════════════════════════════════════════════════════════════════════════════╗
║ Looks like you launched a headed browser without having a XServer running.                     ║
║ Set either 'headless: true' or use 'xvfb-run <your-playwright-app>' before running Playwright. ║
║                                                                                                ║
║ <3 Playwright Team                                                                             ║
╚════════════════════════════════════════════════════════════════════════════════════════════════╝
Call log:
  - <launching> /home/runner/.cache/ms-playwright/webkit-2287/pw_run.sh --inspector-pipe --no-startup-window
  - <launched> pid=5953
  - [pid=5953][err]
  - [pid=5953][err] (process:5959): Gtk-WARNING **: 23:01:48.170: Failed to open display
  - [pid=5953] <gracefully close start>
  - [pid=5953] <kill>
  - [pid=5953] <will force kill>
  - [pid=5953] <process did exit: exitCode=1, signal=null>
  - [pid=5953] starting temporary directories cleanup
  - [pid=5953] finished temporary directories cleanup
  - [pid=5953] <gracefully close end>

```