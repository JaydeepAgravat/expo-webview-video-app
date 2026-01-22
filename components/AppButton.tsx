// components/AppButton.tsx
import { Button } from "react-native-paper";

export default function AppButton({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <Button mode="contained" style={{ marginVertical: 6 }} onPress={onPress}>
      {title}
    </Button>
  );
}
