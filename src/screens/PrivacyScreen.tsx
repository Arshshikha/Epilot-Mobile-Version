import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LegalStackParamList } from "../navigation/LegalStackNavigator";

type NavigationProp = NativeStackNavigationProp<LegalStackParamList>;

const PrivacyScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  const sections = [
    { id: "collect", title: "Data we collect", content: "We may collect personal details such as your name, email, phone number, and usage data when you interact with our services." },
    { id: "use", title: "How we use data", content: "We use your data to provide services, improve experience, send OTPs, and ensure account security." },
    { id: "sharing", title: "Sharing", content: "We do not sell your data. Limited sharing may occur with trusted providers for operations like OTP verification." },
    { id: "security", title: "Security", content: "We use industry-standard encryption and safeguards to protect your data." },
    { id: "choices", title: "Your choices", content: "You can request deletion, export, or update of your data at any time." },
    { id: "contact", title: "Contact", content: "For privacy-related inquiries, reach out at " },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.contentRow}>
        <ScrollView style={styles.mainContent}>
          <Text style={styles.title}>Privacy Policy</Text>
          <Text style={styles.updated}>Last updated 2025-08-01</Text>

          {sections.map((sec) => (
            <View key={sec.id} style={styles.section}>
              <Text style={styles.sectionTitle}>{sec.title}</Text>
              <Text style={styles.sectionText}>
                {sec.content}
                {sec.id === "contact" && (
                  <Text
                    style={styles.link}
                    onPress={() => Linking.openURL("mailto:privacy@example.com")}
                  >
                    privacy@example.com
                  </Text>
                )}
              </Text>
            </View>
          ))}

          <View style={styles.footerButtons}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.navigate("LegalMain")}
            >
              <Text style={styles.backButtonText}>Back to Legal</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.dmcaButton}
              onPress={() => navigation.navigate("DMCA")}
            >
              <Text style={styles.dmcaButtonText}>DMCA Policy</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default PrivacyScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  contentRow: { flex: 1, flexDirection: "row" },
  mainContent: { flex: 1, padding: 16 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 6, color: "#1e90ff" },
  updated: { fontSize: 12, color: "#666", marginBottom: 16 },
  section: { marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 6 },
  sectionText: { fontSize: 14, color: "#333", lineHeight: 20 },
  link: { color: "#1e90ff" },
  footerButtons: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  backButton: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: "#aaa" },
  backButtonText: { color: "#333", fontSize: 14 },
  dmcaButton: { padding: 12, borderRadius: 8, backgroundColor: "#1e90ff" ,marginRight:130},
  dmcaButtonText: { color: "#fff", fontWeight: "600", fontSize: 14 },
});
