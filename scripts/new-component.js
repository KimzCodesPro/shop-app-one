#!/usr/bin/env node

/**
 * Scaffold a minimal component folder: <Name>.tsx, <Name>.types.ts, use<Name>Styles.ts.
 *
 * Usage: npm run new-component -- <ComponentName> <location>
 * Example: npm run new-component -- ProductCard src/components/ui/card
 *
 * If <location>/index.ts exists, the export is added to it (sorted).
 */

const fs = require("fs");
const path = require("path");

const [rawName, location] = process.argv.slice(2);

if (!rawName || !location) {
  console.error(
    "Usage: npm run new-component -- <ComponentName> <location>\n" +
      "Example: npm run new-component -- ProductCard src/components/ui/card",
  );
  process.exit(1);
}

// "product-card", "product_card", "productCard" -> "ProductCard"
const name = rawName
  .split(/[-_\s]+/)
  .filter(Boolean)
  .map((part) => part[0].toUpperCase() + part.slice(1))
  .join("");

if (!/^[A-Z][A-Za-z0-9]*$/.test(name)) {
  console.error(`Invalid component name: "${rawName}"`);
  process.exit(1);
}

// npm scripts always run from the project root.
const root = process.cwd();
const parentDir = path.resolve(root, location);
const componentDir = path.join(parentDir, name);

if (!fs.existsSync(parentDir)) {
  console.error(`Location does not exist: ${location}`);
  process.exit(1);
}

if (fs.existsSync(componentDir)) {
  console.error(`Already exists: ${path.relative(root, componentDir)}`);
  process.exit(1);
}

const files = {
  [`${name}.tsx`]: `import { View } from "react-native";
import { ${name}Props } from "./${name}.types";
import use${name}Styles from "./use${name}Styles";

const ${name} = ({ style }: ${name}Props) => {
  const { styles } = use${name}Styles();

  return <View style={[styles.container, style]} />;
};

export default ${name};
`,
  [`${name}.types.ts`]: `import { StyleProp, ViewStyle } from "react-native";

export type ${name}Props = {
  style?: StyleProp<ViewStyle>;
};
`,
  [`use${name}Styles.ts`]: `import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";

const use${name}Styles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {},
  });

  return { styles, colors };
};

export default use${name}Styles;
`,
};

fs.mkdirSync(componentDir);
for (const [file, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(componentDir, file), content);
  console.log(`created  ${path.relative(root, path.join(componentDir, file))}`);
}

const indexPath = path.join(parentDir, "index.ts");
if (fs.existsSync(indexPath)) {
  const exportLine = `export { default as ${name} } from "./${name}/${name}";`;
  const lines = fs.readFileSync(indexPath, "utf8").replace(/\n+$/, "").split("\n");
  const isDefaultExport = (l) => l.startsWith("export { default as");

  // Insert before the first default export that sorts after it; otherwise
  // after the last default export. Other lines stay where they are.
  let at = lines.findIndex(
    (l) => isDefaultExport(l) && l.localeCompare(exportLine) > 0,
  );
  if (at === -1) {
    const last = lines.map(isDefaultExport).lastIndexOf(true);
    at = last === -1 ? lines.length : last + 1;
  }
  lines.splice(at, 0, exportLine);

  fs.writeFileSync(indexPath, lines.join("\n") + "\n");
  console.log(`updated  ${path.relative(root, indexPath)}`);
}
