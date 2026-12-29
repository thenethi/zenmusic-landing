# Claude Code notes

The shared rules live in AGENTS.md so there is only one copy to maintain.

@AGENTS.md

## Specific to Claude Code

- Before editing a section, read its spec in `docs/specs`. Update the spec in the same commit if behaviour changes.
- Check visual changes in a real browser at 390 px and 1440 px. Types and unit tests cannot see layout.
- Do not state a Lighthouse score, browser or device as tested unless you ran it. `docs/specs/09-quality.md` records what has been run.
- Do not put secrets, private email addresses or text from private correspondence in this public repository.
