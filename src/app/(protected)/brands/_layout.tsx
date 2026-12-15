import { Stack } from "expo-router";

const BrandsLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
    </Stack>
  );
};

export default BrandsLayout;
