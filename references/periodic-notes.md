# Periodic notes and reviews

Use this reference for daily capture, weekly/monthly/quarterly/yearly notes,
time-based tasks, section-aware appends and reviews.

## Resolve before writing

Always start with the period resolver, passing explicit `vault=` whenever the
target vault path is known (and `date=YYYY-MM-DD` when targeting another date):

```bash
npx -y @life-os/cli daily vault="<vault>" --json
npx -y @life-os/cli weekly date=2026-08-13 vault="<vault>" --json
```

For daily notes, the CLI honors Obsidian Daily Notes `folder`, `format` and
`template` settings before LifeOS fallbacks. Other periods use the configured
LifeOS base path, format and template. Locale-sensitive weekday and month tokens
follow `locale=` or the system locale.

### Fallback when resolver path conflicts or does not exist

Check the returned `path` and `exists` against the user's request and the actual
vault before writing:

- If the user explicitly named an existing periodic note or directory, **or**
  the resolver returned `exists: false` while a matching periodic note for that
  period already exists in the vault (verify with `search` or by inspecting the
  user-named directory):
  1. **Do not** run `<period>:append` blindly against the missing default path
     (that would create a stray duplicate file while leaving the real periodic
     note untouched).
  2. Target the verified existing vault-relative path directly with
     `npx -y @life-os/cli append vault="<vault>" path="<actual-relative-path>" section="<header>" content="..." --literal-content --json`
     (or exact vault-scoped file edit if the CLI rejects the path).
  3. Explicitly note in your reply that the vault's configured/default resolver
     path differed from the actual existing note path and which exact path was
     updated.
- Only use `<period>:create` or `<period>:append` on the resolver path when no
  matching periodic note exists in the vault and the user did not specify an
  alternative path.

Use `<period>:create` to render a missing note from its configured template.
`<period>:append` creates the note from that template when it is missing. The
shared renderer expands LifeOS date/conditional/snapshot variables and preserves
unknown LifeOS query blocks for the plugin or Aino to render.

Check `templatePath` in the creation/append receipt against the selected template.
The updated CLI rejects missing explicit templates and propagates read errors;
empty templates are used as-is. Only an absent conventional template uses a
built-in fallback. Older executables may silently fall back: readback must verify
the expected scaffold and content, not only `created: true`.
Preserve intentional runtime query expressions left by the renderer.

## Capture into the correct section

1. Resolve the target with `daily`, `weekly`, `monthly`, `quarterly` or
   `yearly` (pass explicit `vault=` and `date=YYYY-MM-DD` when needed). Apply
   the fallback rule above if `exists: false` or the path conflicts with a
   user-named directory/existing file.
2. Read the existing target note; when it is missing, inspect its configured
   template. Check heading levels, not only the section name.
3. Append with `section=<header>` into the heading’s direct body, before the
   next heading of any depth, including child headings. For example, records
   under `# 日常记录` must precede `## 习惯打卡`, not follow its checkboxes.
   The CLI creates the section only when absent.
4. For daily records, use `- HH:mm 内容` unless a tag association is already
   authorized or the user specifies a different format. Use the environment's
   local time.
5. **Preserve user wording verbatim by default.** Keep the user's exact words,
   punctuation, and separate bullet/line boundaries unchanged—never lightly
   polish, alter punctuation, or merge multiple items into one unless the user
   explicitly asks to polish, rewrite, or summarize. When the user supplies
   exact sentences or requests 原文 / 逐字 / 原样 / 摘抄 / verbatim, pass
   `--literal-content` (or exact literal escaping) and verify character-for-character
   fidelity on readback.
6. **Verify actual on-disk change before reporting completion.** Directly read
   back the target note inside the user's vault on disk (do not rely solely on
   CLI `ok: true`, echoed `section`, or receipt JSON). Confirm that:
   - the target file inside the user's actual vault actually changed on disk;
   - the exact text and punctuation appear once in the intended direct body;
   - existing tasks and sections remain intact.
     If the target file on disk shows no change, do not claim the write succeeded;
     diagnose whether it landed in another path/vault and fix or report honestly.
     Older CLI versions may append after child sections: if readback shows this,
     relocate only the new block before the first child heading and read back again;
     do not repeat the append or restructure the user’s template.

Example:

```bash
npx -y @life-os/cli daily:append vault="<vault>" section="日常记录" content="- 14:30 记录一个新想法" --literal-content --json
```

Do not infer a project/theme tag from nearby context. Follow the association
rules in `../#lifeos-core`; an unconfirmed candidate tag is a follow-up after the
requested capture succeeds, not part of the initial write.

## Reviews and time-based task queries

**Always** use the read-only CLI view commands (`review:weekly`, `today`,
`tasks`, `recent`) as the primary data source instead of manually scanning notes
by eye or combining incompatible date semantics:

```bash
npx -y @life-os/cli review:weekly vault="<vault>" --json
```

It resolves the configured week and returns the weekly note, tasks completed by
completion time, open/due tasks, weekly bullets and recent files. Show the
source-backed review first; in interactive use, append a synthesized review only
after explicit confirmation (in explicit non-interactive / sandbox mode where
the user authorized direct execution, proceed directly and verify the on-disk
file change).

For a morning check, query open work through the CLI views before capturing the plan:

```bash
npx -y @life-os/cli tasks due=today vault="<vault>" --json
npx -y @life-os/cli tasks due=overdue vault="<vault>" --json
npx -y @life-os/cli daily:append vault="<vault>" section="日常记录" content="- 08:30 今天先处理 ..." --literal-content --json
```

`due=` filters task due dates. It does not answer what was completed during a
period. Use `tasks done completed=this-week` or `review:weekly` for completion
evidence.

## Period roles

- Yearly / quarterly: direction, goals and longer-horizon review.
- Monthly / weekly: nearer-term plans, milestones and task review.
- Daily: capture, tasks, thoughts and time records.

When the request is primarily about a durable subject rather than a time period,
route it to the theme note workflow in
`../../lifeos-board/references/theme-notes.md`.
