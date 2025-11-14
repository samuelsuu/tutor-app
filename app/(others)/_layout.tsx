import { Stack } from "expo-router";

export default function otherLayout() {
  return (
    <Stack>
      <Stack.Screen name="movieDetails" options={{ headerShown: false }} />
    </Stack>
  );
}
