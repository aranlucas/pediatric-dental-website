---
name: verify
description: Verify the pediatric dental site by running the production build and driving the first-visit rehearsal, its printed card, the 404 page and the practice-details switches in a headless browser. Use before shipping a change to app/, components/ or lib/; skip for docs-only or test-only changes.
---

# Verify pediatric-dental-website

`pnpm check` covers the suites. This drives the pages a family opens, looks at the printed card, and builds once with practice details filled in, which no page shows today. No secrets. Run everything from the repository root in one shell.

## Launch

The site is built in a scratch copy, so your checkout, its `.next` and a running `pnpm dev` stay as they are. Two runs can go side by side.

```sh
ROOT=$PWD; RUN=$(mktemp -d) && EVIDENCE=${VERIFY_EVIDENCE:-$(mktemp -d)} && SESSION="pediatric-$(basename "$RUN")" && echo "evidence: $EVIDENCE"
copy() { mkdir -p "$1" && git -C "$ROOT" ls-files -coz --exclude-standard | (cd "$ROOT" && tar --null -T - -cf -) | tar -xf - -C "$1"; }
build() { (cd "$1" && pnpm install --frozen-lockfile && pnpm build) > "$EVIDENCE/$2.log" 2>&1 || tail -30 "$EVIDENCE/$2.log"; }
free() { for PORT in 4504 4505 4506 4507 4508 4509; do lsof -nP -iTCP:$PORT -sTCP:LISTEN > /dev/null || return 0; done; echo 'no free port'; return 1; }
start() { cd "$1" && exec node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port "$PORT"; }
serve() { free && URL="http://127.0.0.1:$PORT" || return 1; start "$1" > "$RUN/app.log" 2>&1 & APP=$!; SITE=$1; up; }
up() { curl -s -o /dev/null -w '%{http_code}\n' --retry 60 --retry-delay 1 --retry-connrefused "$URL/"; }
stop() { kill "$APP"; wait "$APP" 2> /dev/null; }
copy "$RUN/site" && build "$RUN/site" build; serve "$RUN/site"
```

`200` means it answers. The browser is the `playwright cli` that ships with the pinned `@playwright/test`:

```sh
pw() { (cd "$RUN" && "$RUN/site/node_modules/.bin/playwright" cli -s="$SESSION" "$@"); }
quiet() { pw "$@" | grep -A3 '^### Error'; }
pw open "$URL/first-visit" | grep 'Page Title'
```

Ready when it prints the title `My first visit`.

## Doctor

Read-only. Run it after every `serve`. Expect `owned`, then a count above `0`, then nothing.

```sh
doctor() {
  [ "$(lsof -tnP -iTCP:$PORT -sTCP:LISTEN)" = "$APP" ] && echo owned       # the port belongs to the process this run started
  curl -s "$URL/" | grep -c "$(cat "$SITE/.next/BUILD_ID")"                # the page comes from the build in the copy
  (cd "$ROOT" && find app components lib public package.json -newer "$RUN/site/.next/BUILD_ID")   # a source file newer than the build: launch again
}
doctor
```

## Drive

Read [features/README.md](features/README.md), then run the files your change touches. For shared code or styles, run all four in the listed order; the last one restarts the site with fake details.

## Evidence

`$EVIDENCE` holds the build logs, the screenshots and the printed card. Open every PNG and `card.pdf`. The site stores and sends nothing, so there are no side effects to check beyond the page itself.

## Clean up

```sh
pw close; stop; lsof -nP -iTCP:$PORT -sTCP:LISTEN || echo "port $PORT free"
cd "$ROOT" && rm -rf "${RUN:?}"; git status --porcelain; ls "$EVIDENCE"; echo "evidence kept: $EVIDENCE"
```

## Report

List the feature files driven, the values printed, what the pictures showed, and the evidence path. If the build failed, quote its log. Say that a real printer, Safari, Firefox and the real practice details were not checked.
