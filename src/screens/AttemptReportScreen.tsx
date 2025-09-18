
import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import { StudentStackParamList } from "../navigation/StudentStackNavigator";


type AttemptReportRouteProp = RouteProp<StudentStackParamList, "AttemptReport">;

export default function AttemptReportScreen() {
  const route = useRoute<AttemptReportRouteProp>();
  const { attempt } = route.params;

  
  const breakdown =
    attempt.breakdown || [
      {
        id: "1",
        question: "For quadratic ax² + bx + c = 0, the discriminant is:",
        status: "Correct",
        options: [
          { id: "a", text: "a² - 4bc", isCorrect: false },
          { id: "b", text: "b² - 4ac", isCorrect: true, chosen: true }, // student picked this
          { id: "c", text: "c² - 4ab", isCorrect: false },
          { id: "d", text: "2ac - b²", isCorrect: false },
        ],
      },
      {
        id: "2",
        question: "Sum of roots (α + β) equals:",
        status: "Incorrect",
        options: [
          { id: "a", text: "-b/a", isCorrect: true },
          { id: "b", text: "-c/b", isCorrect: false, chosen: true }, 
          { id: "c", text: "-a/b", isCorrect: false },
          { id: "d", text: "-a/d", isCorrect: false },
        ],
      },
    ];

  const renderOptions = (options: any[]) => {
    return options.map((opt) => {
      let style = styles.option;
      if (opt.isCorrect) {
        style = { ...style, ...styles.correctOption };
      }
      if (opt.chosen && !opt.isCorrect) {
        style = { ...style, ...styles.wrongOption };
      }
      if (opt.chosen && opt.isCorrect) {
        style = { ...style, ...styles.chosenCorrect };
      }

      return (
        <View key={opt.id} style={style}>
          <Text style={styles.optionText}>
            {opt.text} {opt.isCorrect ? "(Correct)" : opt.chosen ? "(You)" : ""}
          </Text>
        </View>
      );
    });
  };

  return (
    <FlatList
      style={styles.container}
      data={breakdown}
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (
        <View style={styles.breakdownItem}>
          <Text style={styles.questionText}>
            Q{index + 1}. {item.question}
          </Text>
          <View style={styles.optionsWrapper}>{renderOptions(item.options)}</View>
        </View>
      )}
      ListHeaderComponent={
        <>
        
          <Text style={styles.breadcrumb}>
            Student &gt; History &gt; Attempt Report
          </Text>

          
          <Text style={styles.title}>Attempt Report - {attempt.subject}</Text>

         
          <View style={styles.cardRow}>
            <View style={styles.card}>
              <Text style={styles.cardLabel}>Questions</Text>
              <Text style={styles.cardValue}>{attempt.questions}</Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.cardLabel}>Score</Text>
              <Text style={styles.cardValue}>{attempt.score}</Text>
            </View>
          </View>

          <View style={styles.cardRow}>
            <View style={styles.card}>
              <Text style={styles.cardLabel}>Status</Text>
              <Text style={styles.cardValue}>{attempt.status}</Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.cardLabel}>Date</Text>
              <Text style={styles.cardValue}>{attempt.date}</Text>
            </View>
          </View>

          
          <Text style={styles.sectionTitle}>Per-question breakdown</Text>
        </>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  breadcrumb: { fontSize: 16, color: "#403d3dff", marginBottom: 10 },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1e90ff",
    marginBottom: 20,
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  card: {
    flex: 1,
    backgroundColor: "#f3f5f7ff",
    marginHorizontal: 6,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    elevation: 2,
  },
  cardLabel: { fontSize: 15, color: "#555" },
  cardValue: { fontSize: 14, fontWeight: "bold", marginTop: 4 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 14,
    color: "#333",
  },
  breakdownItem: {
    padding: 14,
    borderRadius: 10,
    marginBottom: 20,
    backgroundColor: "#fefefe",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  questionText: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 10,
  },
  optionsWrapper: { marginLeft: 10 },
  option: {
    padding: 10,
    borderRadius: 8,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  optionText: { fontSize: 14 },
  correctOption: {
    backgroundColor: "#e6ffed",
    borderColor: "#4caf50",
  },
  wrongOption: {
    backgroundColor: "#ffeaea",
    borderColor: "#f44336",
  },
  chosenCorrect: {
    backgroundColor: "#d6f5ff",
    borderColor: "#2196f3",
  },
});
