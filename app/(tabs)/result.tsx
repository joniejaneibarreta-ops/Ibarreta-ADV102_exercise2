import { router, useLocalSearchParams } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

let highestScore = 0;

export default function ResultScreen() {
  const { score } = useLocalSearchParams<{ score: string }>();
  const numericScore = Number(score);

  if (numericScore > highestScore) {
    highestScore = numericScore;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Your Score: {numericScore}</Text>
      <Text style={styles.text}>Highest Score: {highestScore}</Text>

      <Button title="Back to Home" onPress={() => router.replace("/")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 20, marginBottom: 10 },
});
