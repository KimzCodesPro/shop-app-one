import Icon from "@/components/icons";
import {
  BottomSheetTextInput,
  useBottomSheetInternal,
} from "@gorhom/bottom-sheet";
import { useState } from "react";
import { Pressable, TextInput as RNTextInput } from "react-native";
import FieldWrapper from "../shared/FieldWrapper";
import { fieldCurrentStatus } from "../shared/shared.helpers";
import useSharedStyles from "../shared/useSharedStyles";
import { TextInputProps } from "./TextInput.types";

const TextInput = ({
  label,
  icon,
  type,
  value,
  errorMessage,
  clearInput,
  style,
  onFocus,
  onBlur,
  ...rest
}: TextInputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const currentStatus = fieldCurrentStatus(value, isFocused, errorMessage);

  const { styles, colors } = useSharedStyles(currentStatus);

  const resolvedIcon = type === "password" ? "lock" : icon;

  // Inside a sheet the input has to be gorhom's own: it registers the focused
  // node with the sheet, which is the only way the sheet knows to shift above
  // the keyboard. The unsafe flag returns null outside a sheet instead of
  // throwing, and the context can't appear or disappear while mounted — so the
  // component this picks stays the same for the field's whole lifetime.
  const isInsideBottomSheet = !!useBottomSheetInternal(true);
  const Input = isInsideBottomSheet ? BottomSheetTextInput : RNTextInput;

  return (
    <FieldWrapper
      label={label}
      fieldIconName={resolvedIcon}
      errorMessage={errorMessage}
      currentStatus={currentStatus}
      style={style}
    >
      <Input
        {...rest}
        placeholderTextColor={colors.foreground.tertiary}
        style={styles.textInput}
        value={value}
        onFocus={(event) => {
          setIsFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setIsFocused(false);
          onBlur?.(event);
        }}
        secureTextEntry={type === "password" && !passwordVisible}
      />
      {type === "password" && value && (
        <Pressable onPress={() => setPasswordVisible(!passwordVisible)}>
          <Icon
            name={passwordVisible ? "eye-off" : "eye"}
            size="md"
            color={colors.foreground.tertiary}
          />
        </Pressable>
      )}

      {type !== "password" && clearInput && value && (
        <Pressable onPress={clearInput}>
          <Icon name="close" size="md" color={colors.foreground.tertiary} />
        </Pressable>
      )}
    </FieldWrapper>
  );
};

export default TextInput;
