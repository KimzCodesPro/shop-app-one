import { OtpInput as RNOtpInput } from "react-native-otp-entry";

import { useTranslation } from "@/hooks";
import { Typography } from "../../typography";
import { OtpInputProps } from "./OtpInput.types";
import useOtpInputStyles from "./useOtpInputStyles";

const OtpInput = ({
  onFocus,
  onBlur,
  onTextChange,
  onFilled,
  verifyFailed,
  numberOfDigits = 4,
}: OtpInputProps) => {
  const { styles, colors } = useOtpInputStyles(verifyFailed);
  const { t } = useTranslation();
  return (
    <>
      <RNOtpInput
        numberOfDigits={numberOfDigits}
        autoFocus={false}
        hideStick={true}
        placeholder=""
        blurOnFilled={true}
        disabled={false}
        type="numeric"
        secureTextEntry={false}
        onFocus={onFocus}
        onBlur={onBlur}
        onTextChange={onTextChange}
        onFilled={onFilled}
        textInputProps={{
          accessibilityLabel: "One-Time Password",
        }}
        textProps={{
          accessibilityRole: "text",
          accessibilityLabel: "OTP digit",
          allowFontScaling: false,
        }}
        theme={{
          containerStyle: styles.container,
          pinCodeContainerStyle: styles.pinCodeContainer,
          pinCodeTextStyle: styles.pinCodeText,
          focusedPinCodeContainerStyle: styles.activePinCodeContainer,
          filledPinCodeContainerStyle: styles.filledPinCodeContainer,
          disabledPinCodeContainerStyle: styles.disabledPinCodeContainer,
        }}
      />
      {verifyFailed && (
        <Typography variant="smallRegular" color={colors.danger.base}>
          {t("auth_verificationCodeFailed")}
        </Typography>
      )}
    </>
  );
};

export default OtpInput;
