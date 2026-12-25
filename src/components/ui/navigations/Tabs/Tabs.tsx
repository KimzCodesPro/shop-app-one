import { useState } from "react";
import { Pressable, View } from "react-native";
import { Gutter } from "../../layout";
import { Typography } from "../../typography";
import { TabsProps } from "./Tabs.types";
import useTabsStyles from "./useTabsStyles";

const Tabs = ({
  tabs,
  initialTab,
  onTabChange,
  withGutter,
  style,
}: TabsProps) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const { styles, colors } = useTabsStyles();

  const handleTabPress = (tabPrefix: string) => {
    setActiveTab(tabPrefix);
    onTabChange?.(tabPrefix);
  };

  const activeTabContent = tabs.find(
    (tab) => tab.tabPrefix === activeTab,
  )?.tabContent;

  return (
    <View style={[styles.container, style]}>
      <Gutter paddingSides={withGutter ? "both" : "none"}>
        <View style={styles.tabBar}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.tabPrefix;
            return (
              <Pressable
                key={tab.tabPrefix}
                onPress={() => handleTabPress(tab.tabPrefix)}
                style={isActive ? [styles.tab, styles.activeTab] : styles.tab}
              >
                <Typography
                  variant="smallBold"
                  textAlign="center"
                  color={
                    isActive
                      ? colors.foreground.primary
                      : colors.foreground.tertiary
                  }
                >
                  {tab.tabTitle}
                </Typography>
              </Pressable>
            );
          })}
        </View>
      </Gutter>

      <View style={styles.tabContent}>{activeTabContent}</View>
    </View>
  );
};

export default Tabs;
