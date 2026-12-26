---
name: verify
description: Verify the pediatric dental site by running the production build and driving the first-visit rehearsal, its printed card, the 404 page and the practice-details switches in a headless browser. Use before shipping a change to app/, components/ or lib/; skip for docs-only or test-only changes.
---

# Verify pediatric-dental-website

`pnpm check` covers the suites. This drives the pages a family opens, looks at the printed card, and builds once with practice details filled in, which no page shows today. No secrets. Run everything from the repository root in one shell.

## Launch

The site is built in a scratch copy, so your checkout, its `.next` and a running `pnpm dev` stay as they are. Use one run per shell. Save the printed assignments. To recover in another shell, paste them and the first block before Clean up.

```sh
owned() {
  [ -n "$RUN" ] && [ -f "$RUN/.verify-run" ] && [ "$(cat "$RUN/.verify-run")" = "$RUN $EVIDENCE" ] &&
  [ "$(cd "$RUN" && pwd -P)" = "$RUN" ] && [ -d "$EVIDENCE" ] && [ "$(cd "$EVIDENCE" && pwd -P)" = "$EVIDENCE" ] &&
  case "$EVIDENCE/" in "$RUN/"*) return 1;; esac
}
listening() { listener=$(lsof -tnP -iTCP:"$1" -sTCP:LISTEN) && [ "$listener" = "$2" ]; }
inventory() {
  PIDS=$(ps -ax -o pid=) && echo "$PIDS" | grep -qw "$$" &&
  CWD=$(lsof -a -u "$(id -u)" -d cwd -Fpn) && echo "$CWD" | grep -qx "p$$" &&
  BUSY=$(echo "$CWD" | awk -v dir="$RUN/" '/^p/{pid=substr($0,2)} /^n/ && index(substr($0,2) "/",dir)==1 {print pid}')
}
stop() {
  owned && inventory || return 1
  [ -f "$RUN/pid" ] || return 0
  pid=$(cat "$RUN/pid") && echo "$pid" | grep -Eq '^[1-9][0-9]*$' || return 1
  if echo "$PIDS" | grep -qw "$pid"; then
    site=$(cat "$RUN/site-path") && case "$site" in "$RUN/site"|"$RUN/filled") ;; *) return 1;; esac &&
    cwd=$(lsof -a -p "$pid" -d cwd -Fn) && echo "$cwd" | grep -Fxq "n$site" &&
    port=$(cat "$RUN/port") && { listening "$port" "$pid" || unused "$port"; } &&
    identity=$(ps -p "$pid" -o pid=,lstart=) && [ -n "$identity" ] && [ "$identity" = "$(cat "$RUN/identity")" ] &&
    log=$(lsof -a -p "$pid" -d 1 -Fn) && echo "$log" | grep -Fxq "n$RUN/app.log" && kill "$pid" || return 1
    for i in {1..50}; do kill -0 "$pid" 2>/dev/null || break; sleep 0.1; done
  fi
  inventory && ! echo "$PIDS" | grep -qw "$pid" && ! echo "$BUSY" | grep -qx "$pid" &&
  ! kill -0 "$pid" 2>/dev/null && rm "$RUN/pid"
}
cli() { (cd "$RUN" && HOME="$RUN/home" site/node_modules/.bin/playwright cli -s="pediatric-${RUN##*/}" "$@"); }
unused() { listeners=$(lsof -nP -iTCP:"$1" -sTCP:LISTEN 2>&1) && return 1; [ "$?" = 1 ] && [ -z "$listeners" ]; }
clean_up() {
  owned && inventory || return 1
  if [ -f "$RUN/browser.json" ]; then cli close && rm "$RUN/browser.json" || return 1; fi
  stop && inventory && [ -z "$BUSY" ] || return 1
  if [ -f "$RUN/port" ]; then
    port=$(cat "$RUN/port") && unused "$port" && echo "port $port free" || return 1
  fi
  owned && rm -rf "${RUN:?}" && ls "$EVIDENCE" && echo "evidence kept: $EVIDENCE"
}
```

```sh
if [ "$(uname)" = Darwin ]; then export PLAYWRIGHT_BROWSERS_PATH=${PLAYWRIGHT_BROWSERS_PATH:-"$HOME/Library/Caches/ms-playwright"}; else export PLAYWRIGHT_BROWSERS_PATH=${PLAYWRIGHT_BROWSERS_PATH:-"$HOME/.cache/ms-playwright"}; fi
copy() { (set -o pipefail; owned && mkdir "$1" && git -C "$ROOT" ls-files -coz --exclude-standard -- . ':!.env*' | (cd "$ROOT" && tar --null -T - -cf -) | tar -xf - -C "$1"); }
build() { (owned && cd "$1" && export HOME="$RUN/home" NEXT_TELEMETRY_DISABLED=1 && pnpm install --frozen-lockfile && pnpm build) > "$EVIDENCE/$2.log" 2>&1 || { tail -30 "$EVIDENCE/$2.log"; return 1; }; }
free() { for PORT in 4504 4505 4506 4507 4508 4509; do unused "$PORT" && return 0; done; return 1; }
start() { cd "$1" && HOME="$RUN/home" NEXT_TELEMETRY_DISABLED=1 exec node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port "$PORT"; }
serve() {
  owned && inventory && free && echo "$PORT" > "$RUN/port" || return 1
  SITE=$1; URL="http://127.0.0.1:$PORT"
  echo "$SITE" > "$RUN/site-path" || return 1
  start "$SITE" > "$RUN/app.log" 2>&1 & APP=$!
  echo "$APP" > "$RUN/pid" && ps -p "$APP" -o pid=,lstart= > "$RUN/identity" || return 1
  for i in {1..60}; do
    kill -0 "$APP" 2>/dev/null || return 1
    listening "$PORT" "$APP" && curl -fs -m 3 -o /dev/null -w '%{http_code}\n' "$URL/" && return 0
    sleep 1
  done
  return 1
}
launch() {
  ROOT=$PWD; APP=
  RUN=$(mktemp -d) && RUN=$(cd "$RUN" && pwd -P) && [ -n "$RUN" ] &&
  EVIDENCE=${VERIFY_EVIDENCE:-$(mktemp -d)} && [ -d "$EVIDENCE" ] && EVIDENCE=$(cd "$EVIDENCE" && pwd -P) &&
  case "$EVIDENCE/" in "$RUN/"*) return 1;; esac &&
  echo "RUN='$RUN' EVIDENCE='$EVIDENCE'" && echo "$RUN $EVIDENCE" > "$RUN/.verify-run" &&
  mkdir "$RUN/home" && copy "$RUN/site" && build "$RUN/site" build && serve "$RUN/site"
}
launch
```

Wait for `200`. On failure or interruption go straight to Clean up.

## Doctor

Run after every `serve`. Expect `owned` and a positive match count. Relaunch after edits.

```sh
doctor() {
  owned && [ -n "$APP" ] && [ "$(cat "$RUN/pid")" = "$APP" ] &&
  listening "$PORT" "$APP" && echo owned &&
  id_build=$(cat "$SITE/.next/BUILD_ID") && [ -n "$id_build" ] &&
  html=$(curl -fsS -m 10 "$URL/") && printf '%s\n' "$html" | grep -Fc -- "$id_build" &&
  newer=$(cd "$ROOT" && find app components lib public package.json next.config.mjs tsconfig.json postcss.config.mjs pnpm-lock.yaml -newer "$RUN/site/.next/BUILD_ID") && [ -z "$newer" ]
}
pw() { doctor >/dev/null && cli "$@"; }
quiet() { pw "$@" | grep -A3 '^### Error'; }
doctor && echo '{"browser":{"browserName":"chromium","launchOptions":{"headless":true,"args":["--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE *.localhost, EXCLUDE 127.0.0.1"]}}}' > "$RUN/browser.json" &&
pw open "$URL/first-visit" --config="$RUN/browser.json" | grep 'Page Title'
```

Ready when it prints `My first visit`.

## Drive

Read [features/README.md](features/README.md), then run the files your change touches. For shared code or styles, run all four in the listed order; the last one restarts the site with fake details.

## Evidence

`$EVIDENCE` holds the build logs, the screenshots and the printed card. Open every PNG and `card.pdf`. The site stores and sends nothing, so there are no side effects to check beyond the page itself.

## Clean up

```sh
clean_up && git status --porcelain
```

## Report

List the feature files driven, the values printed, what the pictures showed, and the evidence path. If the build failed, quote its log. Say that a real printer, Safari, Firefox and the real practice details were not checked.
