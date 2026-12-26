// @vitest-environment node
import { spawnSync } from "node:child_process"
import { mkdtempSync, readFileSync, realpathSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { describe, expect, test } from "vitest"

// Exercise the pasted commands without running the install or opening a browser.
const guide = readFileSync(".agents/skills/verify/SKILL.md", "utf8")
const definitions = [...guide.matchAll(/```sh\n([\s\S]*?)```/g)]
  .slice(0, 3)
  .map(([, block]) => block.split(/^launch$|^doctor &&/m)[0])
  .join("\n")

const shells = process.platform === "darwin" ? ["/bin/bash", "/bin/zsh"] : ["/bin/bash"]
describe.each(shells)("verify in %s", (shell) => {
  function run(commands: string) {
    const dir = realpathSync(mkdtempSync(join(tmpdir(), "verify-")))
    try {
      const result = spawnSync(shell, ["-c", `
        ${definitions}
        RUN=$PWD/run EVIDENCE=$PWD/proof SITE=$PWD/run/site ROOT=$PWD/run/site
        mkdir -p "$SITE/.next" "$EVIDENCE" || exit 2
        echo "$RUN $EVIDENCE" > "$RUN/.verify-run"
        kill() { if [ "$1" = -0 ]; then builtin kill "$@"; else echo SIGNAL; return 1; fi; }
        rm() { echo REMOVE; return 1; }
        ${commands}
      `], { cwd: dir, encoding: "utf8", timeout: 10000 })
      expect(result.error).toBeUndefined()
      expect(result.status, result.stderr + result.stdout).toBe(0)
      expect(result.stdout).not.toMatch(/SIGNAL|REMOVE|PROBE/)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  }

  test("preserves evidence redirected into the run", () => {
    run(`
      mv "$EVIDENCE" "$RUN/proof" && ln -s "$RUN/proof" "$EVIDENCE" || exit 2
      if clean_up; then exit 1; fi
    `)
  })

  test("a shared log cannot authorize signaling an unrelated PID", () => {
    run(`
      echo "$SITE" > "$RUN/site-path"
      echo "$$" > "$RUN/pid"
      ps -p "$$" -o pid=,lstart= > "$RUN/identity" || exit 2
      echo 4504 > "$RUN/port"
      exec 3>&1 > "$RUN/app.log"
      if clean_up; then exit 1; fi
      cat "$RUN/app.log" >&3
    `)
  })

  test("retains the recovery PID when only lsof sees the child", () => {
    run(`
      echo 99999999 > "$RUN/pid"
      ps() { echo "$$"; }
      lsof() { printf 'p%s\\np99999999\\nfcwd\\nn%s\\n' "$$" "$SITE"; }
      if clean_up; then exit 1; fi
    `)
  })

  test("never probes a competing listener after port selection", () => {
    run(`
      free() { PORT=4504; }
      start() { exit 1; }
      ps() { echo "$$"; }
      kill() { [ "$1" = -0 ] && [ -z "$exited" ]; }
      lsof() { case "$*" in *LISTEN*) echo "$$";; *) echo "p$$";; esac; }
      curl() { echo PROBE; }
      sleep() { exited=yes; }
      if serve "$SITE"; then exit 1; fi
    `)
  })

  const baseline = `
    APP=$$ PORT=4504
    echo "$APP" > "$RUN/pid"
    lsof() { echo "$APP"; }
    curl() { echo '<html>-YwUIwTM97sI7Xf1SYs6H normal</html>'; }
    cd "$ROOT" && mkdir app components lib public &&
      touch package.json next.config.mjs pnpm-lock.yaml tsconfig.json postcss.config.mjs || exit 2
  `
  test("accepts a matching Next build ID starting with a dash", () => {
    run(baseline + `
      echo '-YwUIwTM97sI7Xf1SYs6H' > .next/BUILD_ID
      doctor
    `)
  })

  test.each(["tsconfig.json", "postcss.config.mjs"])("rejects newer %s", (file) => {
    run(baseline + `
      echo normal > .next/BUILD_ID
      doctor && touch -t 209901010000 ${file} || exit 2
      if doctor; then exit 1; fi
    `)
  })
})
