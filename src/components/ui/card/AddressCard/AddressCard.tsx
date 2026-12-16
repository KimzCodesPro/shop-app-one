import Icon from "@/components/icons";
import { useTranslation } from "@/hooks";
import { View } from "react-native";
import { IconBadge } from "../../display";
import { StatusBill } from "../../feedback";
import InfoCard from "../InfoCard/InfoCard";
import { addressColorMapping, addressIcon, addressLabel } from "./constant";
import { AddressCardProps } from "./types";
import useStyles from "./useStyles";

const AddressCard = ({
  city,
  address,
  type,
  isSelected,
  isDefault,
  onPress,
  style,
}: AddressCardProps) => {
  const { t } = useTranslation();
  const { styles, colors } = useStyles();
  const colorSchema = addressColorMapping[type];

  const StatusBillLabel = t(addressLabel[type]);

  return (
    <InfoCard onPress={onPress} style={style} isSelected={isSelected}>
      {isDefault && (
        <View style={styles.defaultIndecator}>
          <Icon
            name="check"
            color={colors.foreground.contrast}
            size="xs"
            strokeWidth={2}
          />
        </View>
      )}

      <InfoCard.Leading title={city} description={address} />
      <InfoCard.Trailing>
        <IconBadge icon="map-pin" variant={colorSchema} />
        <StatusBill
          icon={addressIcon[type]}
          label={StatusBillLabel}
          color={colorSchema}
        />
      </InfoCard.Trailing>
    </InfoCard>
  );
};

export default AddressCard;
