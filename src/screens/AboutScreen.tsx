import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

export default function AboutScreen() {
  const features = ["Minimal Pro design", "Fast feedback loops", "Clear progress"];
  const principles = [
    {
      title: "Clarity over clutter",
      desc: "Optimized for reading, decision-making, and typography.",
    },
    {
      title: "Own your data",
      desc: "Simple, private, user-controlled sessions.",
    },
    {
      title: "Iterate in the open",
      desc: "Transparent updates, changelogs, announcements.",
    },
    {
      title: "Accessibility first",
      desc: "Readable, keyboard-friendly, inclusive design.",
    },
  ];
  const team = [
    { initials: "AL", name: "Alex", role: "Product" },
    { initials: "SA", name: "Sam", role: "Engineering" },
    { initials: "RI", name: "Ria", role: "Design" },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      
      <View style={styles.header}>
        <Text style={styles.heading}>A calmer way to learn and practice.</Text>
        <Text style={styles.subtext}>
          At Epilot, we believe in simplicity, instant feedback, and clarity for
          learners everywhere.
        </Text>
        <View style={styles.featureRow}>
          {features.map((f) => (
            <TouchableOpacity key={f} style={styles.featureChip}>
              <Text style={styles.featureText}>{f}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

   
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Key Principles</Text>
        {principles.map((p) => (
          <View key={p.title} style={styles.card}>
            <Text style={styles.cardTitle}>{p.title}</Text>
            <Text style={styles.cardDesc}>{p.desc}</Text>
          </View>
        ))}
      </View>

     
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Meet the Team</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {team.map((t) => (
            <View key={t.name} style={styles.teamCard}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{t.initials}</Text>
              </View>
              <Text style={styles.teamName}>{t.name}</Text>
              <Text style={styles.teamRole}>{t.role}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", padding: 20 },

 
  header: { marginBottom: 30 },
  heading: {
    
    fontSize: 28,
    fontWeight: "bold",
    color: "#1e90ff",
    marginBottom: 10,
  },
  subtext: { fontSize: 15, color: "#555", lineHeight: 22, marginBottom: 15 },
  featureRow: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  featureChip: {
    backgroundColor: "#e6f0ff",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  featureText: { fontSize: 13, color: "#1e90ff", fontWeight: "500" },

  
  section: { marginBottom: 30 },
  sectionTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 15, color: "#1e90ff" },


  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardTitle: { fontSize: 16, fontWeight: "600", marginBottom: 6, color: "#333" },
  cardDesc: { fontSize: 14, color: "#555", lineHeight: 20 },

 
teamCard: {
  width: 110,
  alignItems: "center",
  backgroundColor: "#fff",
  borderRadius: 6,   
  padding: 10,
  marginRight: 12,
  borderWidth: 1,   
  borderColor: "#e0e0e0",
},
avatar: {
  width: 50,
  height: 50,
  borderRadius: 25,
  backgroundColor: "#1e90ff",
  justifyContent: "center",
  alignItems: "center",
  marginBottom: 6,
},
avatarText: { fontSize: 16, fontWeight: "bold", color: "#fff" },
teamName: { fontSize: 14, fontWeight: "600", color: "#333", marginTop: 2 },
teamRole: { fontSize: 12, color: "#777" },

});
