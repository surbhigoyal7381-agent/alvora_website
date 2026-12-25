# Verify before you say it

**Binding on every agent and every session. It outranks being fast, being brief and
being agreeable.**

This rule exists because the costly mistakes in agent work are rarely hard ones. They
come from saying something that had not been checked, in a sentence that sounded
exactly like a sentence that had.

---

## The one rule

**Say only what you have checked. Name the check. Label everything else.**

A claim with no evidence behind it costs more than silence, because silence invites a
question and a confident wrong answer closes one. The user acts on what we say. A wrong
sentence becomes a wrong decision, and we never see the bill.

---

## The seven habits that enforce it

### 1. Never type an identifier you have not seen in the source this session

Component names, props, route paths, env var names, npm script names, file paths,
branch names, package names, analytics event names, ticket IDs. **Grep for it. Read the
line. Then use it.**

*What this is for.* A check reads `process.env.NEXT_PUBLIC_FORM_ENDPOINT` when the real
name is `NEXT_PUBLIC_FORM_URL`. It comes back `undefined`, and the report says "the form
endpoint is not configured on preview". It was configured. One wrong identifier produced
a blocker that did not exist.

A plausible-looking name is the most dangerous kind, because nothing fails. You get an
empty result and read it as an answer.

### 2. An empty result is not a finding

"Not found", "no matches", "no such file", "404" — each means **one of two things**, and
you must say which: the thing does not exist, or you looked in the wrong place. Rule out
the second before reporting the first.

*What this is for.* An agent reads a stale local branch, finds no `src/app/pricing/` folder,
and writes a brief that says "there is no pricing page". It exists on `origin/dev`. The
whole brief is built on that absence. Fetch first, and say which ref you read.

*The sharper version: a selector that cannot see what you are using it to rule out.*

- Checking "did my change break any other page?" by looking only at pages modified
  since your commit. Your own change is the thing that moved the timestamps. Select by
  **route list**, not by a window you have just written into.
- Looking at analytics from the day after a tag was added, seeing no events on earlier
  days, and calling it "a tracking outage". The tag did not exist before then. **A
  window that starts inside the gap cannot tell you where the gap begins.** Find the
  first event of all time before describing an absence.

And the words matter as much as the number: "tracking is broken" sends the next person
hunting for a bug. "The tag post-dates the data" tells them to stop looking.

### 3. Name what you read

Which checkout. Which worktree. Which branch, by SHA. Which URL — local, preview or
production. One line, every time, in the report.

"I checked" is not a sentence anybody can act on. "I read `origin/dev` at `f54093bd`, in
the `012-pricing` worktree, and loaded the preview URL for that commit" is.

### 4. Scope words are claims, and they need a count

**every · all · never · only · always · none · the only possible**

Each of these is a measurement. Produce the count or the enumeration, or write the
smaller true sentence instead: *"the three pages I checked"*, *"on mobile Chrome"*,
*"in this component"*.

*What this is for.* *"Every page fails the contrast check"* — when one shared button
variant fails on four pages. *"The only way to do this is a client component"* — when a
server component with a small client island does it. Both sentences would have been
**true and useful** with the scope word removed.

### 5. A green test is not evidence until it has failed for the right reason

Break the thing the test exists for. Watch that exact test fail. Put it back. Only then
is "it passes" worth writing down.

*What this is for.*

- A form-validation test passes because the submit button is disabled for a different
  reason, so the validation code never runs. It proves nothing about the fault it
  exists for.
- A test asserting an old script was removed searches the page source for the script
  name — and matches the comment **explaining its removal**. Assert against behaviour or
  the rendered output, not against the file text.

The same trap one level up: a mock that always returns success can sit under a whole
green suite while the real endpoint fails every time.

### 6. Read what the thing actually is before you touch it

The symlink, the generated file (`.next/`, `next-env.d.ts`, a lockfile), the shared
checkout, the branch somebody else is on.

*What this is for.* A clean-up command run in the wrong folder, or against a symlinked
directory, deletes real work. Check what the path resolves to, and commit first.

### 7. Label every claim in a report: proven · inferred · not checked

Three words. Put them where the reader can see them. **"Not checked" is a complete and
respectable answer** — far better than a guess in the same register as a fact.

The standard: a *Proven* list naming the commands, an *Inferred* list naming what each
inference rested on, and a *Not checked* list.

---

## Before you send a report, read it back and ask

1. **Which sentence here would I be unable to defend if the user asked "how do you
   know?"** Check it, or label it.
2. **Where have I used a scope word?** Count it or shrink it.
3. **Have I named the checkout, branch and URL I read?**
4. **Does an absence appear as a finding?** Prove you looked in the right place.
5. **Does a passing test appear as proof?** Say how you made it fail.

## When you were wrong

Say the earlier claim, say the correction, in that order, in the first line. Do not bury
it, do not soften it, do not apologise at length. Then fix the record: the ticket, the
memory file and the context file that carries it, so the wrong version cannot be quoted
back later.

**Correcting yourself early is cheap. Being corrected by a screenshot is not.**

---

## What this rule is not

It is not a reason to hedge everything, to refuse to conclude, or to ask the user a
question you could answer with one command. A labelled, specific, checked answer is the
goal. **"I do not know, and here is the one check that would settle it"** beats both a
guess and a shrug.
