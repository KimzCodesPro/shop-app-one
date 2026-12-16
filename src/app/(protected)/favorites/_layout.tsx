import { Stack } from "expo-router";

const FavoritesLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
    </Stack>
  );
};

export default FavoritesLayout;
