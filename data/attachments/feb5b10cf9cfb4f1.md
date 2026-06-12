# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ecoNews.spec.ts >> Модуль Eco-News >> TC-02: Попередній перегляд (Preview) новини
- Location: tests/ecoNews.spec.ts:45:9

# Error details

```
Error: browserType.launch: Failed to launch the browser process.
Browser logs:

╔════════════════════════════════════════════════════════════════════════════════════════════════╗
║ Looks like you launched a headed browser without having a XServer running.                     ║
║ Set either 'headless: true' or use 'xvfb-run <your-playwright-app>' before running Playwright. ║
║                                                                                                ║
║ <3 Playwright Team                                                                             ║
╚════════════════════════════════════════════════════════════════════════════════════════════════╝
Call log:
  - <launching> /home/runner/.cache/ms-playwright/firefox-1522/firefox/firefox -no-remote -wait-for-browser -foreground -profile /tmp/playwright_firefoxdev_profile-SSy4qx -juggler-pipe -silent
  - <launched> pid=5782
  - [pid=5782][err] [5784] Sandbox: CanCreateUserNamespace() unshare(CLONE_NEWPID): EPERM
  - [pid=5782][err] Error: no DISPLAY environment variable specified
  - [pid=5782] <process did exit: exitCode=1, signal=null>
  - [pid=5782] starting temporary directories cleanup
  - [pid=5782] <gracefully close start>
  - [pid=5782] <kill>
  - [pid=5782] <skipped force kill spawnedProcess.killed=false processClosed=true>
  - [pid=5782] finished temporary directories cleanup
  - [pid=5782] <gracefully close end>

```