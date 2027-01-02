export type ColorOption = {
  name: string; // e.g. "Black", also used as the id
  code: string; // e.g. "#000000"
};

export type ColorSwitcherProps = {
  selectedColor: string;
  colorPalette: readonly ColorOption[];
  onColorChange: (colorName: string) => void;
};
