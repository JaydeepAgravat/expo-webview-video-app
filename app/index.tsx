// app/index.tsx
import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";
import AppButton from "../components/AppButton";

export default function WebViewScreen() {
  const router = useRouter();

  const sendNotification = async (title: string, body: string) => {
    await Notifications.scheduleNotificationAsync({
      content: { title, body },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 3,
      },
    });
  };

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: "https://expo.dev" }}
        style={{ flex: 1 }}
        onLoadEnd={() =>
          sendNotification("WebView Loaded", "Website finished loading")
        }
      />

      <View style={styles.actions}>
        <AppButton
          title="Notify: Hello 👋"
          onPress={() => sendNotification("Hello!", "This is notification one")}
        />

        <AppButton
          title="Notify + Open Video 🎬"
          onPress={async () => {
            await sendNotification("Video Ready", "Opening video player...");
            router.push("/video");
          }}
        />

        <AppButton
          title="Go to Video Player"
          onPress={() => router.push("/video")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  actions: { padding: 12 },
});
