import { ProductLineItemCard } from "@/components/ui/card";
import { View } from "react-native";
import { ItemListProps } from "./ItemList.types";
import useItemListStyles from "./useItemListStyles";

const ItemList = ({ items }: ItemListProps) => {
  const { styles } = useItemListStyles();

  return (
    <View style={styles.container}>
      {items.map((item, index) => (
        <ProductLineItemCard
          key={index}
          image={item.image}
          title={item.title}
          color={item.color}
          quantity={item.quantity}
          price={item.price}
        />
      ))}
    </View>
  );
};

export default ItemList;
