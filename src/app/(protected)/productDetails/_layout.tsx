import { Stack } from "expo-router";

const ProductDetailsLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
    </Stack>
  );
};

export default ProductDetailsLayout;
