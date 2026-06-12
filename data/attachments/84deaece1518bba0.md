# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: example.spec.ts >> get started link
- Location: tests/example.spec.ts:10:5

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
  - <launching> /home/runner/.cache/ms-playwright/firefox-1522/firefox/firefox -no-remote -wait-for-browser -foreground -profile /tmp/playwright_firefoxdev_profile-JjFoHf -juggler-pipe -silent
  - <launched> pid=5888
  - [pid=5888][err] [5890] Sandbox: CanCreateUserNamespace() unshare(CLONE_NEWPID): EPERM
  - [pid=5888][err] Error: no DISPLAY environment variable specified
  - [pid=5888] <process did exit: exitCode=1, signal=null>
  - [pid=5888] starting temporary directories cleanup
  - [pid=5888] <gracefully close start>
  - [pid=5888] <kill>
  - [pid=5888] <skipped force kill spawnedProcess.killed=false processClosed=true>
  - [pid=5888] finished temporary directories cleanup
  - [pid=5888] <gracefully close end>

```