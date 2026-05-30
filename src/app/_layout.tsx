import NotificationSync from "@/src/components/NotificationSync";
import { store } from "@/src/store";
import { initiailizeDatabase } from "@/src/utils/sqlite";
import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-get-random-values";
import { Provider } from "react-redux";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <SQLiteProvider databaseName="tailor.db" onInit={initiailizeDatabase}>
          <NotificationSync />
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          </Stack>
          <StatusBar style="auto" />
        </SQLiteProvider>
      </Provider>
    </GestureHandlerRootView>
  );
}
