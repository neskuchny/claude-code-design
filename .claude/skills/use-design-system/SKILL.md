---
name: use-design-system
description: Explicitly load a design system from the org-level registry at ~/.claude/design-systems/<name>/ for the current project. Use when user says "use the Acme design system", "apply company-x tokens", or similar.
argument-hint: <design-system-name>
allowed-tools: Read Write Bash(ls:*) Bash(mkdir:*) Bash(cp:*)
---

# Use Design System

Load an org-level design system from `~/.claude/design-systems/<name>/` into the current project.

## Steps

1. If `$0` (name) is missing → `Bash(ls ~/.claude/design-systems/ 2>/dev/null)` and show the list, ask which one.

2. Verify the folder exists:
   `Bash(test -d ~/.claude/design-systems/$0 && echo ok || echo missing)`.
   If missing → tell the user, list what's available, stop.

3. Read what the entry has. `DESIGN.md` wins when both exist — it carries the rules (one filled CTA per
   band, tracking, which radius goes where), not only the values:
   `Bash(ls ~/.claude/design-systems/$0/)`, then `Read ~/.claude/design-systems/$0/DESIGN.md` and/or
   `Read ~/.claude/design-systems/$0/tokens.json`.

4. Copy to project-level for faster subsequent reads:
   ```
   Bash(mkdir -p .claude)
   Bash(cp ~/.claude/design-systems/$0/DESIGN.md .claude/DESIGN.md)          # if present
   Bash(cp ~/.claude/design-systems/$0/tokens.json .claude/design-tokens.json) # if present
   ```
   Entry with only a DESIGN.md: also write `.claude/design-tokens.json` from its front matter
   (`colors`, `typography` → `fonts`, `spacing`, `rounded` → `radii`) so skills that read only
   tokens keep working. Never overwrite a `DESIGN.md` at the project root — that is the project's own.

5. If `~/.claude/design-systems/$0/preview.html` exists, offer to open it for visual reference via `/preview ~/.claude/design-systems/$0/preview.html` — lets the user remember what the system looks like before starting work.

6. Report: "Loaded design system `$0` — written to `.claude/DESIGN.md` and/or `.claude/design-tokens.json`. Subsequent `/make-deck`, `/interactive-prototype`, `/wireframe`, `/landing-page` will use it automatically."

## When to NOT use this skill

- User is extracting a **new** system from a codebase / screenshot / Figma → use `/create-design-system` instead
- User explicitly said "ignore existing, I want something fresh" → route to `/create-design-system` with "from scratch" mode

## Registry format reminder

```
~/.claude/design-systems/
├── acme/
│   ├── DESIGN.md             # preferred — see .claude/skills/landing-page/references/design-md.md
│   ├── tokens.json           # required if there is no DESIGN.md
│   └── preview.html          # optional
├── company-x/
│   └── tokens.json
└── minimal-mono/
    └── tokens.json
```

`tokens.json` schema:
```json
{
  "name": "acme",
  "colors": { "primary": "#D97757", "accent": "...", "bg": "...", "text": "..." },
  "fonts": { "display": "...", "body": "...", "mono": "..." },
  "spacing": [4, 8, 12, 16, 24, 32, 48, 64],
  "radii": { "sm": 4, "md": 8, "lg": 16 },
  "shadows": [...]
}
```
