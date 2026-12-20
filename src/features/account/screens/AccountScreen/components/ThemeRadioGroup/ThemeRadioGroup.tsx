import { Typography } from "@/components/ui/typography";
import { Radio } from "@/components/ui/inputs";
import { Image } from "expo-image";
import { Pressable, View } from "react-native";
import { ThemeRadioGroupProps } from "./ThemeRadioGroup.types";
import useThemeRadioGroupStyles from "./useThemeRadioGroupStyles";

const ThemeRadioGroup = ({
  options,
  selectedValue,
  onValueChange,
}: ThemeRadioGroupProps) => {
  const { styles, colors } = useThemeRadioGroupStyles();

  return (
    <View style={styles.container}>
      {options.map((option) => (
        <Pressable
          key={option.value}
          style={styles.option}
          onPress={() => onValueChange(option.value)}
          disabled={option.disabled}
          accessibilityRole="radio"
          accessibilityState={{
            selected: selectedValue === option.value,
            disabled: option.disabled,
          }}
          accessibilityLabel={option.label}
        >
          <Image
            source={option.image}
            style={styles.preview}
            contentFit="fill"
          />

          <View style={styles.label}>
            <Radio
              isSelected={selectedValue === option.value}
              disabled={option.disabled}
            />

            <Typography
              variant="smallBold"
              textTransform="capitalize"
              color={colors.foreground.primary}
            >
              {option.label}
            </Typography>
          </View>
        </Pressable>
      ))}
    </View>
  );
};

export default ThemeRadioGroup;
