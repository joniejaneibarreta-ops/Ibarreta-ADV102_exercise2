import { questions } from "@/constants/questions";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function QuizScreen() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({});

  useFocusEffect(
    useCallback(() => {
      setIndex(0);
      setAnswers({});
    }, []),
  );

  const current = questions[index];

  const selectAnswer = (choice: string) => {
    setAnswers({ ...answers, [current.id]: choice });
  };

  const toggleCheckbox = (choice: string) => {
    const currentAnswers = (answers[current.id] as string[]) || [];

    if (currentAnswers.includes(choice)) {
      setAnswers({
        ...answers,
        [current.id]: currentAnswers.filter((c) => c !== choice),
      });
    } else {
      setAnswers({
        ...answers,
        [current.id]: [...currentAnswers, choice],
      });
    }
  };

  const finishQuiz = () => {
    let score = 0;

    questions.forEach((q) => {
      const userAnswer = answers[q.id];

      if (q.type === "checkbox") {
        const correct = q.answer as string[];
        const selected = (userAnswer as string[]) || [];

        const isCorrect =
          correct.length === selected.length &&
          correct.every((c) => selected.includes(c));

        if (isCorrect) score++;
      } else {
        if (userAnswer === q.answer) score++;
      }
    });

    router.push({
      pathname: "/result",
      params: { score },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{current.question}</Text>

      {current.type === "checkbox" && (
        <Text style={styles.hint}>Select all that apply</Text>
      )}

      {Object.entries(current.choices).map(([key, value]) => {
        const isSelected =
          current.type === "checkbox"
            ? (answers[current.id] as string[])?.includes(key)
            : answers[current.id] === key;

        return (
          <TouchableOpacity
            key={key}
            style={[styles.choice, isSelected && styles.selected]}
            onPress={() =>
              current.type === "checkbox"
                ? toggleCheckbox(key)
                : selectAnswer(key)
            }
          >
            <Text style={styles.choiceText}>
              {current.type === "checkbox" && (
                <Text style={styles.checkbox}>
                  {(answers[current.id] as string[])?.includes(key)
                    ? "☑ "
                    : "☐ "}
                </Text>
              )}
              {key}. {value}
            </Text>
          </TouchableOpacity>
        );
      })}

      <View style={styles.nav}>
        <Button
          title="Previous"
          disabled={index === 0}
          onPress={() => setIndex(index - 1)}
        />

        {index === questions.length - 1 ? (
          <Button title="Finish" onPress={finishQuiz} />
        ) : (
          <Button title="Next" onPress={() => setIndex(index + 1)} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  question: { fontSize: 18, marginBottom: 10 },
  hint: { fontStyle: "italic", marginBottom: 10 },
  choice: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
  },
  selected: { backgroundColor: "#cce5ff" },
  nav: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  choiceText: {
    fontSize: 16,
  },

  checkbox: {
    fontSize: 18,
    marginRight: 6,
  },
});
