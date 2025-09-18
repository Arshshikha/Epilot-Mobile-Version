import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StudentStackParamList } from "../navigation/StudentStackNavigator";

type StudentScreenNavProp = NativeStackNavigationProp<
  StudentStackParamList,
  "StudentDashboard"
>;

export default function StudentScreen() {
  const navigation = useNavigation<StudentScreenNavProp>();

  const [showAll, setShowAll] = useState(false); // state to toggle full history

  const stats = [
    { label: "Total attempts", value: 24 },
    { label: "Passed", value: 15 },
    { label: "Failed", value: 6 },
    { label: "Points earned", value: 320 },
  ];

  const tips = [
    "Focus on weak chapters.",
    "Practice short daily sessions.",
    "Revisit missed questions.",
  ];

  const attempts = [
    {
      id: "A10023",
      subject: "Mathematics · Algebra · Quadratic Equations",
      questions: 12,
      score: "85%",
      status: "PASSED",
      date: "9/7/2025, 4:58:00 PM",
    },
    {
      id: "A102",
      subject: "Physics - Motion",
      questions: 15,
      score: "40%",
      status: "FAILED",
      date: "9/7/2025, 3:12:00 PM",
    },
    {
      id: "A103",
      subject: "Chemistry - Atoms",
      questions: 25,
      score: "65%",
      status: "IN PROGRESS",
      date: "9/7/2025, 2:00:00 PM",
    },
    {
      id: "A104",
      subject: "Physics - Electricity",
      questions: 20,
      score: "75%",
      status: "PASSED",
      date: "9/6/2025, 10:00:00 AM",
    },
    {
      id: "A105",
      subject: "Mathematics - Geometry",
      questions: 18,
      score: "90%",
      status: "PASSED",
      date: "9/5/2025, 1:00:00 PM",
    },
  ];

  const handleViewReport = (attempt: typeof attempts[0]) => {
    navigation.navigate("AttemptReport", { attempt });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      
      <View style={styles.header}>
        <Text style={styles.title}>Your dashboard</Text>
        <Text style={styles.subtext}>
          Track your progress and jump back into practice.
        </Text>
      </View>

     
      <View style={styles.statsRow}>
        {stats.map((s) => (
          <View key={s.label} style={styles.statCard}>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

     
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tips for you</Text>
        {tips.map((t, i) => (
          <Text key={i} style={styles.tip}>
            {t}
          </Text>
        ))}
      </View>

      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {showAll ? "All Attempts" : "Recent Attempts"}
        </Text>
        {(showAll ? attempts : attempts.slice(0, 3)).map((a) => (
          <View key={a.id} style={styles.attemptCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.attemptSubject}>{a.subject}</Text>
              <Text style={styles.attemptDetails}>
                ID: {a.id} • {a.questions} Qs • Score: {a.score}
              </Text>
            </View>
            <View style={styles.statusWrapper}>
              <Text
                style={[
                  styles.statusBadge,
                  a.status === "PASSED"
                    ? styles.statusPassed
                    : a.status === "FAILED"
                    ? styles.statusFailed
                    : styles.statusProgress,
                ]}
              >
                {a.status}
              </Text>
              <TouchableOpacity onPress={() => handleViewReport(a)}>
                <Text style={styles.viewBtn}>View</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      
      <TouchableOpacity
        style={styles.fullHistoryBtn}
        onPress={() => setShowAll(!showAll)}
      >
        <Text style={styles.fullHistoryText}>
          {showAll ? "Show Less" : "View full history"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", padding: 20 },

  header: { marginBottom: 25 },
  title: { fontSize: 24, fontWeight: "bold", color: "#1e90ff" },
  subtext: { fontSize: 14, color: "#555", marginTop: 4 },
  resumeButton: {
    marginTop: 12,
    backgroundColor: "#1e90ff",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  resumeText: { color: "#fff", fontWeight: "600" },

  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  statCard: {
    width: "47%",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  statValue: { fontSize: 20, fontWeight: "bold", color: "#1e90ff" },
  statLabel: { fontSize: 13, color: "#555", marginTop: 4, textAlign: "center" },

  section: { marginBottom: 20 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1e90ff",
    marginBottom: 14,
  },

  tip: { fontSize: 14, color: "#333", marginBottom: 4 },

  attemptCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  attemptSubject: { fontSize: 15, fontWeight: "600", color: "#222" },
  attemptDetails: { fontSize: 13, color: "#666", marginTop: 2 },

  statusWrapper: { alignItems: "flex-end" },
  statusBadge: {
    fontSize: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    overflow: "hidden",
    textAlign: "center",
    fontWeight: "600",
  },
  statusPassed: { backgroundColor: "#e6f9f0", color: "green" },
  statusFailed: { backgroundColor: "#fde8e8", color: "red" },
  statusProgress: { backgroundColor: "#e6f0ff", color: "#1e90ff" },

  viewBtn: { marginTop: 6, fontSize: 13, color: "#1e90ff", fontWeight: "600" },

  fullHistoryBtn: {
    marginTop: 10,
    paddingVertical: 12,
    backgroundColor: "#e6f0ff",
    borderRadius: 8,
    alignItems: "center",
  },
  fullHistoryText: { color: "#1e90ff", fontWeight: "600" },
});