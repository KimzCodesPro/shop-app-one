import { useTranslation } from "@/hooks";
import { NOTIFICATIONS_LIST } from "@/mockData/notifications";

const useNotificationsScreen = () => {
  const { t } = useTranslation();

  const notifications = NOTIFICATIONS_LIST;

  return {
    t,
    notifications,
  };
};

export default useNotificationsScreen;
