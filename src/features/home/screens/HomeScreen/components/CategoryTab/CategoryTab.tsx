import { View } from "react-native";
import CategoryCard from "../CategoryCard/CategoryCard";
import styles from "./CategoryTabStyles";
import type { CategoryTabProps } from "./types";

const CategoryTab = ({ categories }: CategoryTabProps) => {
  console.log(categories);
  return (
    <View style={styles.container}>
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          categoryName={category.categoryName}
          productsCount={category.productsCount}
          imgSrc={category.img}
          onPress={() => console.log()}
        />
      ))}
    </View>
  );
};

export default CategoryTab;
