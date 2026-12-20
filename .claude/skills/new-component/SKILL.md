---
name: new-component
description: Scaffold a minimal React Native component folder (<Name>.tsx, <Name>.types.ts, use<Name>Styles.ts) following the project's Button component pattern. Use when the user runs /new-component or asks to create a new component.
argument-hint: <ComponentName> <location>
---

# new-component

Arguments: `$ARGUMENTS`

The templates live in `scripts/new-component.js`. Do not write the component files by hand — run the script.

1. Work out the component name and the parent folder from the arguments.
   - The input may be loose (e.g. `product card home components`). Find the real folder in the repo; if it is ambiguous or missing, ask the user.
2. From the repo root, run:
   ```sh
   npm run -s new-component -- <ComponentName> <location>
   ```
   The script converts the name to PascalCase, refuses to overwrite an existing folder, creates `<Name>.tsx`, `<Name>.types.ts` and `use<Name>Styles.ts`, and adds the export to `<location>/index.ts` if that file exists.
3. Report the created/updated paths the script prints. If it fails, show the error to the user.
