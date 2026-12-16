import { EmptyState } from "@/components/ui/feedback";
import { Divider, ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { FlashList } from "@shopify/flash-list";
import NotificationItem from "./components/NotificationItem/NotificationItem";
import useNotificationsScreen from "./useNotificationsScreen";

const NotificationsScreen = () => {
  const { t, notifications } = useNotificationsScreen();

  return (
    <ScreenLayout
      renderTopBar={() => <TopBar title={t("notification_title")} goBack />}
    >
      {notifications.length === 0 ? (
        <EmptyState
          type="notifications"
          variant="warning"
          title={t("notification_emptyTitle")}
          description={t("notification_emptyDesc")}
        />
      ) : (
        <FlashList
          data={notifications}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <Divider />}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <NotificationItem
              type={item.type}
              title={item.title}
              description={item.description}
              timeAgo={t(item.timeAgo)}
            />
          )}
        />
      )}
    </ScreenLayout>
  );
};

export default NotificationsScreen;
