import { Gutter } from "@/components/ui/layout";
import CategoryCard from "../CategoryCard/CategoryCard";
import styles from "./CategoryTabStyles";
import type { CategoryTabProps } from "./types";

const CategoryTab = ({ categories }: CategoryTabProps) => {
  return (
    <Gutter style={styles.container}>
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          categoryName={category.categoryName}
          productsCount={category.productsCount}
          imgSrc={category.img}
          onPress={() => {}}
        />
      ))}
    </Gutter>
  );
};

export default CategoryTab;
