import { Stack } from "expo-router";

const NotificationsLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
    </Stack>
  );
};

export default NotificationsLayout;
