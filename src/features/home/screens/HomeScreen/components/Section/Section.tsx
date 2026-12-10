import Gutter from "@/components/ui/layout/Gutter/Gutter";
import SectionTitle from "@/components/ui/layout/SectionTitle/SectionTitle";
import { Fragment } from "react";
import { ScrollView } from "react-native";
import { SectionProps } from "./types";
import useStyles from "./useStyles";

const Section = <T,>({
  title,
  actionBtn,
  items,
  renderItem,
  itemHorizontalSpace,
}: SectionProps<T>) => {
  const { styles } = useStyles(itemHorizontalSpace);

  return (
    <>
      <Gutter>
        <SectionTitle title={title} actionBtn={actionBtn} />
      </Gutter>
      <Gutter paddingSides="start">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.container]}
        >
          {items.map((item, index) => {
            return <Fragment key={index}>{renderItem(item, index)}</Fragment>;
          })}
        </ScrollView>
      </Gutter>
    </>
  );
};

export default Section;
