import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LegalStackParamList } from "../navigation/LegalStackNavigator";

type NavigationProp = NativeStackNavigationProp<LegalStackParamList>;

const DmcaScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  const sections = [
    { id: "overview", title: "Overview", content: "This policy explains our compliance with the DMCA and our respect for intellectual property rights." },
    { id: "notice", title: "Submit a notice", content: "To file a DMCA notice, please provide: (a) identification of copyrighted work, (b) location of infringing material, (c) your contact info, (d) statement of good faith belief, and (e) your physical or electronic signature." },
    { id: "counter", title: "Counter-notice", content: "If you believe your content was removed in error, you may file a counter-notice with sufficient detail to justify restoration." },
    { id: "repeat", title: "Repeat infringers", content: "Accounts of users who repeatedly violate copyright may be terminated as per our policy." },
    { id: "contact", title: "Contact", content: "For DMCA-related inquiries, please contact us at " },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.contentRow}>
        <ScrollView style={styles.mainContent}>
          <Text style={styles.title}>DMCA Complaint Policy</Text>
          <Text style={styles.updated}>Last updated 2025-08-01</Text>

          {sections.map((sec) => (
            <View key={sec.id} style={styles.section}>
              <Text style={styles.sectionTitle}>{sec.title}</Text>
              <Text style={styles.sectionText}>
                {sec.content}
                {sec.id === "contact" && (
                  <Text style={styles.link} onPress={() => Linking.openURL("mailto:dmca@example.com")}>
                    dmca@example.com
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
              onPress={() => navigation.navigate("Disclaimer")}
            >
              <Text style={styles.dmcaButtonText}>Disclaimer</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default DmcaScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  contentRow: { flex: 1, flexDirection: "row" },
  mainContent: { flex: 1, padding: 16 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 6, color: "#1e90ff" },
  updated: { fontSize: 12, color: "#666", marginBottom: 16 },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 6 },
  sectionText: { fontSize: 14, color: "#333", lineHeight: 20 },
  link: { color: "#1e90ff" },
  footerButtons: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  backButton: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: "#aaa" },
  backButtonText: { color: "#333", fontSize: 14 },
  dmcaButton: { padding: 12, borderRadius: 8, backgroundColor: "#1e90ff",marginRight:138 },
  dmcaButtonText: { color: "#fff", fontWeight: "600", fontSize: 14 },
});
