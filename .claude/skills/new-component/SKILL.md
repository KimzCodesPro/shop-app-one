---
name: new-component
description: Scaffold a minimal React Native component folder (<Name>.tsx, types.ts, useStyles.ts) following the project's Button component pattern. Use when the user runs /new-component or asks to create a new component.
argument-hint: <ComponentName> <location>
---

# new-component

Usage: `/new-component <ComponentName> <location>`

Examples:
- `/new-component ProductCard src/components/ui/card`
- `/new-component OrderSummary src/features/checkout/components`

Arguments: `$ARGUMENTS`

## Steps

1. Parse the arguments: the first is the component name, the second is the parent folder (relative to the repo root).
   - If either is missing, ask the user for it.
   - Convert the name to PascalCase (e.g. `product-card` → `ProductCard`).
   - If `<location>/<Name>` already exists, stop and tell the user. Never overwrite.

2. Create the folder `<location>/<Name>/` with exactly these three files (replace `Name` with the component name):

**`Name.tsx`**
```tsx
import { View } from "react-native";
import { NameProps } from "./types";
import useStyles from "./useStyles";

const Name = ({ style }: NameProps) => {
  const { styles } = useStyles();

  return <View style={[styles.container, style]} />;
};

export default Name;
```

**`types.ts`**
```ts
import { StyleProp, ViewStyle } from "react-native";

export type NameProps = {
  style?: StyleProp<ViewStyle>;
};
```

**`useStyles.ts`**
```ts
import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";

const useStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {},
  });

  return { styles, colors };
};

export default useStyles;
```

3. If `<location>/index.ts` exists (a barrel file), add the export, keeping the list alphabetical:
   ```ts
   export { default as Name } from "./Name/Name";
   ```
   Do not create an `index.ts` if there isn't one.

4. Do not add `helpers.ts`, extra props, or logic — the scaffold stays minimal. Report the created file paths to the user.
