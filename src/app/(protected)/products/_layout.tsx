import { Stack } from "expo-router";

const ProductsLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="hotDeals" />
      <Stack.Screen name="newArrivals" />
    </Stack>
  );
};

export default ProductsLayout;
