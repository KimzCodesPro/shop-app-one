import { Gutter } from "@/components/ui/layout";
import { useRouter } from "expo-router";
import CategoryCard from "../CategoryCard/CategoryCard";
import styles from "./CategoryTab.styles";
import type { CategoryTabProps } from "./CategoryTab.types";

const CategoryTab = ({ categories }: CategoryTabProps) => {
  const router = useRouter();

  return (
    <Gutter style={styles.container}>
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          categoryName={category.categoryName}
          productsCount={category.productsCount}
          imgSrc={category.img}
          onPress={() =>
            router.push({
              pathname: "/products",
              params: {
                filterBy: "category",
                filterValue: category.categoryName,
              },
            })
          }
        />
      ))}
    </Gutter>
  );
};

export default CategoryTab;
