import { useTranslation } from "@/hooks";
import {
  HAS_NOTIFICATIONS,
  NOTIFICATIONS_LIST,
} from "@/mockData/notifications";

const useNotificationsScreen = () => {
  const { t } = useTranslation();

  const notifications = HAS_NOTIFICATIONS ? NOTIFICATIONS_LIST : [];

  return {
    t,
    notifications,
  };
};

export default useNotificationsScreen;
