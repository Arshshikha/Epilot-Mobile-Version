import React, { useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { LegalStackParamList } from "../navigation/LegalStackNavigator";

type Props = NativeStackScreenProps<LegalStackParamList, "Disclaimer">;

const DisclaimerScreen: React.FC<Props> = ({ navigation }) => {
  const scrollRef = useRef<ScrollView>(null);

  const sections = [
    {
      id: "scope",
      title: "Scope",
      content:
        "This platform is for educational and informational purposes only. It does not constitute professional advice.",
    },
    {
      id: "warranty",
      title: "No warranties",
      content:
        'The content is provided "as is" without warranties of accuracy, completeness, or fitness for a particular purpose.',
    },
    {
      id: "liability",
      title: "Limitation of liability",
      content:
        "We are not liable for any damages, data loss, or issues arising from the use of this service.",
    },
    {
      id: "use",
      title: "Acceptable use",
      content:
        "Users may not misuse the platform, attempt unauthorized access, or engage in illegal activity.",
    },
    {
      id: "contact",
      title: "Contact",
      content: "For legal questions, email us at legal@example.com.",
    },
  ];



  return (
    <View style={styles.container}>
     

      
      <ScrollView style={styles.content} ref={scrollRef}>
       
        <Text style={styles.title}>Disclaimer</Text>
         <Text style={styles.updated}>Last updated 2025-08-01</Text>

        {sections.map((section) => (
          <View key={section.id} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.paragraph}>{section.content}</Text>
          </View>
        ))}

       
        <View style={styles.bottomNav}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.navigate("LegalMain")}
          >
            <Text style={styles.backText}> Back to Legal</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.privacyBtn}
            onPress={() => navigation.navigate("Privacy")}
          >
            <Text style={styles.privacyBtnText}>Privacy Policy</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default DisclaimerScreen;

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: "row", backgroundColor: "#f8f9fa" },
  sidebar: {
    width: 120,
    backgroundColor: "#fff",
    padding: 12,
    borderRightWidth: 1,
    borderRightColor: "#ddd",
  },
  sidebarTitle: { fontSize: 14, fontWeight: "bold", marginBottom: 8 },
  sidebarLink: { fontSize: 13, color: "#1e90ff", marginBottom: 6 },
  content: { flex: 1, padding: 16  },
   updated: { fontSize: 12, color: "#666", marginBottom: 15},
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 16, color: "#1e90ff" },
  section: { marginBottom: 18,marginTop:8 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 6 },
  paragraph: { fontSize: 14, color: "#444", lineHeight: 20 },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
  },
  backBtn: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: "#aaa" },
  backText: { fontSize: 14, color: "#333" },

  privacyBtn: {
    padding: 12,
    backgroundColor: "#1e90ff",
   
    
    borderRadius: 6,
    marginRight:118 
  },
  privacyBtnText: { fontSize: 14, color: "#fff", fontWeight: "600"},
});
