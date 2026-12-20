# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v56.0.0/ before writing any code.

# Components

Every component is a folder with `<Name>.tsx`, `<Name>.types.ts` and `use<Name>Styles.ts` (see `src/components/ui/inputs/Button/`). Other files in the folder also carry the name: `<Name>.constants.ts`, `<Name>.helpers.ts`, and `<Name>.styles.ts` for a plain `StyleSheet` with no hook.

When creating a new component, use the `new-component` skill, or run:

```sh
npm run -s new-component -- <Name> <location>
```

Never write the scaffold files by hand; the templates live in `scripts/new-component.js`.
