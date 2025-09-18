import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LegalStackParamList } from "../navigation/LegalStackNavigator";

type LegalScreenNavigationProp = NativeStackNavigationProp<LegalStackParamList>;

const LegalScreen: React.FC = () => {
  const navigation = useNavigation<LegalScreenNavigationProp>();
  const [activeTab, setActiveTab] = useState<keyof LegalStackParamList>("Disclaimer");

  const cards: { title: string; description: string; navigateTo: keyof LegalStackParamList }[] = [
    { title: "Disclaimer", description: "Educational content provided as-is, with limits of liability and acceptable use.", navigateTo: "Disclaimer" },
    { title: "Privacy Policy", description: "What we collect for OTP sign-in, how we use it, and your choices.", navigateTo: "Privacy" },
    { title: "DMCA Policy", description: "How to submit a copyright complaint and what information to include.", navigateTo: "DMCA" },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.tag}>Policies & Notices</Text>
      <Text style={styles.title}>Legal information</Text>
      <Text style={styles.subtitle}>
        Transparency matters. Here you’ll find our key documents and how to reach us about legal questions.
      </Text>

      <View style={styles.tabRow}>
        {cards.map((card) => (
          <TouchableOpacity
            key={card.navigateTo}
            style={[styles.tabButton, activeTab === card.navigateTo && styles.activeTab]}
            onPress={() => {
              setActiveTab(card.navigateTo);
              navigation.navigate(card.navigateTo);
            }}
          >
            <Text style={[styles.tabText, activeTab === card.navigateTo && styles.activeTabText]}>
              {card.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.cardContainer}>
        {cards.map((card) => (
          <View key={card.title} style={styles.card}>
            <Text style={styles.cardTitle}>{card.title}</Text>
            <Text style={styles.cardDescription}>{card.description}</Text>
            <TouchableOpacity onPress={() => navigation.navigate(card.navigateTo)}>
              <Text style={styles.openLink}>Open ↗</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default LegalScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", padding: 16 },
  tag: { color: "#1e90ff", fontSize: 14, fontWeight: "600", marginBottom: 4, marginTop: 4 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 8 },
  subtitle: { fontSize: 14, color: "#555", marginBottom: 20, lineHeight: 20 },
  tabRow: { flexDirection: "row", marginBottom: 20 },
  tabButton: { flex: 1, paddingVertical: 10, borderWidth: 1, borderColor: "#ccc", alignItems: "center", borderRadius: 8, marginHorizontal: 4 },
  activeTab: { backgroundColor: "#1e90ff", borderColor: "#1e90ff" },
  tabText: { fontSize: 14, color: "#555" },
  activeTabText: { color: "#fff", fontWeight: "bold" },
  cardContainer: { marginTop: 10 },
  card: { backgroundColor: "#fff", borderRadius: 12, padding: 16, marginBottom: 12, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 3 },
  cardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 6, color: "#1e90ff" },
  cardDescription: { fontSize: 14, color: "#555", marginBottom: 10 },
  openLink: { fontSize: 14, color: "#007BFF", fontWeight: "600" },
});
