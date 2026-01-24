// app/video.tsx
import { ResizeMode, Video } from "expo-av";
import { useRef } from "react";
import { StyleSheet, View } from "react-native";
import AppButton from "../components/AppButton";

const TEST_VIDEO_URI = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";

export default function VideoScreen() {
  const videoRef = useRef<Video>(null);

  return (
    <View style={styles.container}>
      <Video
        ref={videoRef}
        source={{
          uri: TEST_VIDEO_URI,
        }}
        style={styles.video}
        useNativeControls
        resizeMode={ResizeMode.CONTAIN}
        shouldPlay
      />

      <View style={styles.controls}>
        <AppButton title="Play" onPress={() => videoRef.current?.playAsync()} />
        <AppButton
          title="Pause"
          onPress={() => videoRef.current?.pauseAsync()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  video: { width: "100%", height: 220 },
  controls: { marginTop: 10 },
});
