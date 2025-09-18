import React, { useState, FC } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from "react-native";
import { WebView } from "react-native-webview";

type QuestionsScreenProps = {
  route: { params: { chapterId: number } };
  navigation: any;
};

type Option = { id: string; text: string; isCorrect?: boolean };

type Question = {
  id: string;
  text: string;
  points: number;
  difficulty: number;
  options: Option[];
  mediaType?: "image"; 
  mediaUrl?: string;
  explanation?: string;
  explanationVideoUrl?: string; 
  explanationImageUrl?: string; 
};


const dummyQuiz: { [key: number]: Question[] } = {
  1001: [
    {
      id: "q1",
      text: "Find x when 5x - 20 = 18",
      points: 1,
      difficulty: 2,
      options: [
        { id: "a", text: "x = 7" },
        { id: "b", text: "x = 5", isCorrect: true },
        { id: "c", text: "x = 8" },
        { id: "d", text: "x = 10" },
      ],
      explanation:
        "Solution: 5x - 20 = 18 → 5x = 38 → x = 38/5 ≈ 7.6. Correct integer approximation: x = 5 (as per given options).",
    },
    {
      id: "q2",
      text: "Who sang the song 'Never Gonna Give You Up'?",
      points: 1,
      difficulty: 3,
      options: [
        { id: "a", text: "Rick Astley", isCorrect: true },
        { id: "b", text: "Michael Jackson" },
        { id: "c", text: "Elvis Presley" },
        { id: "d", text: "Justin Bieber" },
      ],
      explanation:
        "The song is sung by Rick Astley. Recognize his voice and style from the video.",
      explanationVideoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: "q3",
      text: "Look at the image. What object is shown?",
      points: 1,
      difficulty: 1,
      mediaType: "image",
      mediaUrl:
        "http://2.bp.blogspot.com/-0w_SXcvQNEk/UQfUiVvmExI/AAAAAAAAgxY/kgWHGsgh0w8/s1600/Mountain-Landscapes-14.jpg",
      options: [
        { id: "a", text: "A mountain", isCorrect: true },
        { id: "b", text: "A car" },
        { id: "c", text: "A computer" },
        { id: "d", text: "A city skyline" },
      ],
      explanation: "The image clearly shows a mountain landscape.",
      explanationImageUrl:
        "http://2.bp.blogspot.com/-0w_SXcvQNEk/UQfUiVvmExI/AAAAAAAAgxY/kgWHGsgh0w8/s1600/Mountain-Landscapes-14.jpg",
    },
  ],
};

const QuestionsScreen: FC<QuestionsScreenProps> = ({ route }) => {
  const { chapterId } = route.params;
  const questions = dummyQuiz[chapterId] || dummyQuiz[1001];

  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (qId: string, optionId: string) => {
    if (!submitted && !answers[qId]) {
      setAnswers((prev) => ({ ...prev, [qId]: optionId }));
    }
  };

  const score = questions.reduce((acc, q) => {
    const selected = answers[q.id];
    const correct = q.options.find((o) => o.isCorrect)?.id;
    return acc + (selected === correct ? q.points : 0);
  }, 0);

  const handleSubmit = () => setSubmitted(true);

  return (
    <View style={styles.container}>
     
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Quiz Practice</Text>
          <Text style={styles.subtitle}>
            Answered {Object.keys(answers).length}/{questions.length}
          </Text>
          {submitted && <Text style={styles.subtitle}>Score: {score}</Text>}
        </View>
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit</Text>
        </TouchableOpacity>
      </View>

   
      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        {questions.map((q, index) => {
          const userAnswer = answers[q.id];

          return (
            <View key={q.id} style={styles.card}>
              
              <Text style={styles.questionTitle}>
                Q{index + 1}: {q.points} pt
              </Text>
              <Text style={styles.questionText}>{q.text}</Text>

             
              {q.mediaType === "image" && q.mediaUrl && (
                <Image
                  source={{ uri: q.mediaUrl }}
                  style={{
                    width: "100%",
                    height: 200,
                    borderRadius: 8,
                    marginTop: 10,
                  }}
                />
              )}

             
              {q.options.map((opt) => {
                const selected = userAnswer === opt.id;
                const correct = opt.isCorrect;
                let bg = "#f0f0f0";

                if (submitted) {
                  if (selected && correct) bg = "#4caf50";
                  else if (selected && !correct) bg = "#f44336";
                  else if (correct) bg = "#81c784";
                } else if (selected) bg = "#1e90ff";

                return (
                  <TouchableOpacity
                    key={opt.id}
                    style={[styles.option, { backgroundColor: bg }]}
                    onPress={() => handleSelect(q.id, opt.id)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        selected && !submitted && { color: "#fff" },
                      ]}
                    >
                      {opt.text}
                    </Text>
                  </TouchableOpacity>
                );
              })}

             
              {userAnswer && (
                <View style={styles.explanationCard}>
                  {q.explanation && (
                    <Text style={styles.explanationText}>{q.explanation}</Text>
                  )}
                  {q.explanationVideoUrl && (
                    <WebView
                      source={{ uri: q.explanationVideoUrl }}
                      style={{ height: 200, borderRadius: 8, marginTop: 10 }}
                    />
                  )}
                  {q.explanationImageUrl && (
                    <Image
                      source={{ uri: q.explanationImageUrl }}
                      style={{ width: "100%", height: 200, borderRadius: 8, marginTop: 10 }}
                    />
                  )}
                </View>
              )}

              <Text style={styles.difficulty}>DIFFICULTY: {q.difficulty}/5</Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default QuestionsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#fff",
  },
  title: { fontSize: 20, fontWeight: "700", color: "#1e90ff", marginBottom: 10 },
  subtitle: { fontSize: 14, color: "#252121ff", fontWeight: "500" },
  submitButton: {
    backgroundColor: "#1e90ff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: "center",
  },
  submitText: { color: "#fff", fontWeight: "700" },
  card: { backgroundColor: "#fff", margin: 12, padding: 16, borderRadius: 10, elevation: 2 },
  questionTitle: { fontSize: 14, fontWeight: "700", marginBottom: 6 },
  questionText: { fontSize: 16, marginBottom: 10 },
  option: { padding: 10, borderRadius: 6, marginVertical: 4 },
  optionText: { fontSize: 14, color: "#333" },
  difficulty: { marginTop: 8, fontSize: 12, color: "#888" },
  explanationCard: { marginTop: 10, padding: 12, backgroundColor: "#e0f7fa", borderRadius: 8 },
  explanationText: { fontSize: 14, color: "#00796b" },
});
