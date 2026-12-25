# Working alongside other sessions and developers

Read by every agent that changes code or tests: `web-fullstack-engineer` and
`web-test-automation-engineer`. It expands `CLAUDE.md` §1.

Several Claude sessions, and sometimes other developers, may change this repository on
the same day. Treat that as the normal case, not the exception. Your job is to make sure
**no one's work is overwritten, dropped in a merge, or pushed without its owner's
knowledge** — including yours.

The development machine is **Windows 11**. Commands below are plain git and npm, and
work the same in PowerShell or Git Bash. Use forward slashes in paths.

## What is shared, and why it bites

| Shared thing | What goes wrong |
|---|---|
| The main checkout | Every session's unsaved edits sit in the same folder. `git add -A`, `git stash`, `git checkout .` or `git reset --hard` there takes or destroys someone else's work. Another session's half-finished edit can show up in your `git status` and slip into your commit. |
| A running dev server | `npm run dev` serves whatever is in its folder. If two sessions edit that folder, each is testing a mix of both. Two servers on one port, or two builds writing one `.next/` folder, give errors that look like bugs. |
| `origin/dev` | Pushes you did not see change the files under you. A quick second push cancels the first push's CI run and preview deploy. |
| `package.json` and the lockfile | Two sessions adding packages produce a lockfile conflict. A careless resolution silently drops or changes a dependency. |
| The most-changed files | Shared layout, header, footer, global CSS, Tailwind config. Two slices editing the same lines conflict, and a careless resolution silently drops one feature. |
| Forgotten worktrees | Work finished in a worktree but never brought into `dev` sits there unseen, and later looks like it was shipped. |

## 1. Start of work — before the impact analysis or test plan

1. `git fetch origin`, then `git log --oneline HEAD..origin/dev`. **Read the diff of
   every incoming commit** and say in your reply what came in (commits and files).
   Never absorb someone else's work quietly.
2. Run `git status` in the main checkout. **Every changed file you did not change
   belongs to someone else.** Do not stage it, revert it, reformat it or "tidy" it.
   List it in your notes as "another session's work in progress".
3. Read the work board, `.claude/work-in-progress.md` (git-ignored, so it lives only on
   this machine; create it if it is missing). It says who is working on what. Other
   developers on other machines cannot see it — for them, check
   `git log origin/dev --since="7 days ago" -- <files>` and **ask the user whether anyone
   else is working in those files.**
4. Work in a worktree — a separate working folder on its own branch, so your edits never
   mix with anyone's unsaved changes. `.claude/worktrees/` is git-ignored.
   - **Engineer, new slice:** create it.
     ```bash
     git worktree add .claude/worktrees/<slice-id> -b slice/<slice-id> origin/dev
     ```
     Or use the `EnterWorktree` tool. Run `npm ci` inside it — a worktree has its own
     `node_modules`.
   - **Test engineer:** work in the slice's **existing** worktree and branch (see the
     work board), so the tests travel with the code they prove. Do not start a second
     branch for the same slice.
   - `git worktree list` at the start of work, too. A worktree nobody claims on the board
     is not yours to delete — report it to the user.

## 2. The parallel-work check

The engineer adds it to `00-impact-analysis.md`; the test engineer repeats the
"who else is in them" part in `04-test-report.md`.

- **Files I will change**, and for each whether it is a hot file (section 6).
- **Who else is in them**: rows on the work board, incoming commits, other sessions'
  uncommitted edits, and what the user said about other developers.
- **The plan when there is overlap** — one of:
  - *Sequence*: the other change goes into `dev` first; you rebase on it, then build.
  - *Split*: you agree which part of the file each change owns, and neither touches the
    other's part.
  - *Ask*: both changes alter the same behaviour differently. That is a product decision,
    so the user decides.
- **The test that pins each existing feature you touch**, or the test you will add so a
  bad merge cannot drop it without CI failing.

Once the strategy is approved, **add a row to the work board**:

```markdown
| Slice | Worktree / branch | Files and areas | Dev server port | Started | Updated |
|---|---|---|---|---|---|
| 012-pricing-page | .claude/worktrees/012 · slice/012 | src/app/pricing/*, src/components/PricingTable.tsx, tailwind.config (colours only) | 3012 | 2026-12-07 10:05 | 2026-12-07 11:30 |
```

Keep it current. Remove the row when the work is pushed or abandoned. **When an agent has
reported, stop it immediately** — a finished agent still holding a worktree is
indistinguishable from a working one.

## 3. While you work

**Commit small and often in the worktree**, one logical change each. A committed change
can be rebased and recovered; an uncommitted one in a shared folder can be lost by
anyone.

**Rebase on `origin/dev` often** — at the start of every sitting, before running the
full tests, and before handing off:

```bash
git fetch origin
git rebase origin/dev
```

A small conflict today is easy. A week of drift is where features get lost.

**Never, in the main checkout:** `git add -A`, `git add .`, `git commit -a`, `git stash`
without a path, `git checkout .`, `git restore .`, `git reset --hard`, `git clean`, or a
rebase or pull with `--autostash`. Each of these takes or destroys changes that are not
yours. **Stage by path.** When a file also holds someone else's uncommitted edits, stage
only your part: write your hunks to a patch and run `git apply --cached <patch>`
(interactive `git add -p` is not available here).

**Never copy files** between worktrees or into the main checkout to "sync" them. Code
moves only through git commits.

**Do not change line endings, reformat, reorder or rename code** in a file unless that is
the task. Whole-file noise turns every parallel change to that file into a conflict. On
Windows, check that your editor and git keep the repo's line-ending setting — a file
flipped from LF to CRLF is a whole-file diff.

## 4. Running the site locally

1. **Run the dev server from your own worktree, on your own port**
   (`npm run dev -- -p <port>`), and write the port on the board. Never run it from the
   main checkout to test slice work.
2. **One `.next/` folder per running process.** Do not run `npm run build` in a folder
   where another session's dev server is running.
3. **One heavy run at a time** across sessions — full Playwright and Lighthouse runs
   compete for CPU and give false failures and noisy scores when run together. Check the
   board; claim it before a full run.
4. A failure that appears only while another heavy run is going is not yet evidence.
   Re-run it on a quiet machine before you report it.
5. A fix found while testing is made in the worktree, committed, and re-tested there.
   Never edit the main checkout directly to "just try something".

## 5. When a rebase or merge conflicts

1. **Stop writing new code.** Find out what the other side meant:
   `git log --oneline -3 -- <file>` and `git show <their-commit> -- <file>`.
2. **Keep both intentions.** Never resolve a whole file with `--ours` or `--theirs`. Never
   delete their lines to make yours work.
3. **Prove nothing was lost.** For every incoming commit that touched the file, check that
   the lines it added are still there:
   `git show <their-commit> -- <file> | grep '^+' | grep -v '^+++'`, then grep the
   resolved file for the key ones.
4. **Lockfile conflicts:** do not hand-merge `package-lock.json`. Resolve `package.json`
   by hand keeping both sides' intended changes, then regenerate the lockfile with
   `npm install` and check the diff only contains what both sides meant.
5. Run **the whole test suite and `npm run build`**, not the tests you guess are
   affected. Their pin tests are what catch a dropped feature.
6. If the two changes want different behaviour, **stop and ask the user.** Do not pick a
   winner yourself.
7. Never undo a conflict by resetting `dev` past commits that are not yours. To take your
   own change back out, use `git revert`.

## 6. Hot files — how to edit them without clashing

| File | Rule |
|---|---|
| `src/app/layout.tsx`, shared header, footer and nav components | Add, do not restructure. A new nav item or footer link is one line. Changes to shared structure go in a commit of their own that says so. |
| Global CSS and `tailwind.config.*` (or the Tailwind theme file) | Add tokens at the end of their group. Never rename or remove a token in a feature slice — grep every use first, and do it in its own commit. |
| `next.config.*` (headers, redirects, images) | One entry per line, yours added at the end with a comment. On conflict, keep every entry from both sides. Redirects are never removed without the user's word — they protect search rankings. |
| `package.json` and the lockfile | Only the engineer adds dependencies, and only with a written reason (`no-over-engineering.md`). See section 5 for conflicts. |
| Content files (copy, data for lists and cards) | One slice per content file at a time — claim it on the board. |
| Shared test fixtures and Playwright config | Add your own fixtures with names unique to your tests. Never change one other tests rely on without running the whole suite. |
| `.github/workflows/`, hosting config, `CLAUDE.md`, `.claude/` | Not part of a feature slice. Change them only when the task is about them. |

## 7. Features must not disappear in a merge

**Every feature and every bug fix ships with a test that names it.** If an overlapping
change or a bad conflict resolution drops it, CI fails instead of a visitor finding out.
A feature with no such test is not done — the engineer writes it with the code, and the
test engineer checks it exists.

## 8. Handing off and pushing

Pushing still needs the user's explicit word (`CLAUDE.md` §1). When it comes:

1. `git fetch origin`, rebase on `origin/dev`, and run the whole suite and
   `npm run build` once more.
2. Bring the slice into local `dev` without overwriting anything:
   ```bash
   git -C <main-checkout> merge --ff-only slice/<slice-id>
   ```
   `--ff-only` makes no merge commit and refuses if `dev` moved in the meantime; rebase
   again and repeat. It can never discard someone's commit.
3. List exactly what would be pushed: `git log --oneline origin/dev..dev`. **Mark each
   commit as yours or not.** If someone else's commits would go too, say so and ask —
   pushing `dev` pushes everything in it.
4. Push once, as one batch. Do not push again while that push's CI or preview deploy is
   running: a second push cancels the first.
5. Check that the newest CI run passed and that the dev/preview deployment shows the
   change.
6. Tell the user which files changed, so other sessions rebase before they carry on.
7. Clean up: stop your dev server, remove the row from the work board, then
   `git worktree remove .claude/worktrees/<slice-id>` and `git branch -d slice/<slice-id>`.
   `git branch -d` refuses to delete a branch whose commits are not in `dev` — if it
   refuses, the work was not shipped. Stop and tell the user; never force it with `-D`.

## When to stop and ask

- Another session or developer is changing the same lines or the same behaviour.
- A conflict needs a choice between two people's intentions.
- A push would carry commits that are not yours.
- The main checkout holds someone else's uncommitted changes in files you need.
- You find a worktree or branch nobody has claimed.
