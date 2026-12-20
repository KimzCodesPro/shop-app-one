import Icon from "@/components/icons";
import { useTranslation } from "@/hooks";
import { View } from "react-native";
import { IconBadge } from "../../display";
import { StatusPill } from "../../feedback";
import InfoCard from "../InfoCard/InfoCard";
import { addressColorMapping, addressIcon, addressLabel } from "./AddressCard.constants";
import { AddressCardProps } from "./AddressCard.types";
import useAddressCardStyles from "./useAddressCardStyles";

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
  const { styles, colors } = useAddressCardStyles();
  const colorSchema = addressColorMapping[type];

  const StatusPillLabel = t(addressLabel[type]);

  return (
    <InfoCard onPress={onPress} style={style} isSelected={isSelected}>
      {isDefault && (
        <View style={styles.defaultIndicator}>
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
        <StatusPill
          icon={addressIcon[type]}
          label={StatusPillLabel}
          color={colorSchema}
        />
      </InfoCard.Trailing>
    </InfoCard>
  );
};

export default AddressCard;
