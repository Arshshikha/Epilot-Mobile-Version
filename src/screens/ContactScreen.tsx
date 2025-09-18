
import React, { useState } from "react"; 
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { Picker } from "@react-native-picker/picker";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";


type Props = NativeStackScreenProps<RootStackParamList, "Contact">;

const ContactScreen: React.FC<Props> = ({ navigation }) => {
  const [topic, setTopic] = useState("General");
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [message, setMessage] = useState("");

  const toggleFAQ = (question: string) => {
    setExpandedFAQ(expandedFAQ === question ? null : question);
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert("Validation Error", "Please enter your name.");
      return;
    }
    if (!emailOrPhone.trim() || !emailOrPhone.includes("@")) {
      Alert.alert(
        "Validation Error",
        "Please enter a valid email or phone (must include @)."
      );
      return;
    }
    if (!message.trim()) {
      Alert.alert("Validation Error", "Please enter your message.");
      return;
    }

    Alert.alert("Success", "Your message has been sent!");
    setName("");
    setEmailOrPhone("");
    setMessage("");
    setTopic("General");
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      
      <View style={styles.header}>
        <Text style={styles.title}>Contact Us</Text>
        <Text style={styles.subtitle}>
          Thoughtful feedback helps us improve Epilot. Send a message — we
          usually reply within one working day.
        </Text>

        <View style={styles.socialRow}>
          <Icon name="logo-twitter" size={28} color="#1DA1F2" />
          <Icon name="logo-youtube" size={28} color="#FF0000" />
          <Icon name="logo-instagram" size={28} color="#E1306C" />
          <Icon name="logo-facebook" size={28} color="#1877F2" />
        </View>
      </View>

    
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Send us a message</Text>
        <TextInput
          style={styles.input}
          placeholder="Your name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Email or phone"
          value={emailOrPhone}
          onChangeText={setEmailOrPhone}
          keyboardType="email-address"
        />

        <View style={styles.dropdown}>
          <Picker selectedValue={topic} onValueChange={(value) => setTopic(value)}>
            <Picker.Item label="General" value="General" />
            <Picker.Item label="Support" value="Support" />
            <Picker.Item label="Partnership" value="Partnership" />
            <Picker.Item label="Bug report" value="Bug report" />
          </Picker>
        </View>

        <TextInput
          style={[styles.input, styles.messageBox]}
          placeholder="How can we help?"
          value={message}
          onChangeText={setMessage}
          multiline
          numberOfLines={4}
        />

        <TouchableOpacity style={styles.sendButton} onPress={handleSubmit}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
        <Text style={styles.note}>
          We typically reply within 1–2 business days.
        </Text>
      </View>

      
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Reach us directly</Text>
        <Text style={styles.infoText}>📧 hello@example.com</Text>
        <Text style={styles.infoText}>📞 +91 98765 43210</Text>
        <Text style={styles.infoText}>🕒 Mon–Fri, 10:00–18:00 IST</Text>
      </View>

     
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Helpful Links</Text>

        <TouchableOpacity onPress={() => navigation.navigate("About")}>
          <Text style={styles.link}>• About Us</Text>
        </TouchableOpacity>

        
        <TouchableOpacity
          onPress={() =>
            navigation.navigate("Tabs" as any, { screen: "Student" })
          }
        >
          <Text style={styles.link}>• Student Dashboard</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Legal")}>
          <Text style={styles.link}>• Legal</Text>
        </TouchableOpacity>
      </View>

     
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>FAQs</Text>
        {[
          {
            q: "How do I sign in?",
            a: "Go to the login page and enter your credentials.",
          },
          {
            q: "Where can I see my history?",
            a: "You can view it inside your student dashboard.",
          },
          {
            q: "How to report an issue?",
            a: "Send us a message through this form with details.",
          },
        ].map((faq) => (
          <View key={faq.q} style={styles.faqItem}>
            <TouchableOpacity
              onPress={() => toggleFAQ(faq.q)}
              style={styles.faqQuestionRow}
            >
              <Text style={styles.faqQuestion}>{faq.q}</Text>
              <Icon
                name={expandedFAQ === faq.q ? "chevron-up" : "chevron-down"}
                size={20}
                color="#333"
              />
            </TouchableOpacity>
            {expandedFAQ === faq.q && (
              <Text style={styles.faqAnswer}>{faq.a}</Text>
            )}
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default ContactScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", padding: 16 },

  header: { marginBottom: 20 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#1e90ff",
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    marginBottom: 14,
    lineHeight: 20,
  },
  socialRow: { flexDirection: "row", justifyContent: "flex-start", gap: 15 },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#1e90ff",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fafafa",
  },
  dropdown: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 12,
    overflow: "hidden",
  },
  messageBox: { height: 100, textAlignVertical: "top" },
  sendButton: {
    backgroundColor: "#1e90ff",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 5,
  },
  sendButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  note: { fontSize: 12, color: "#555", marginTop: 6, textAlign: "center" },

  infoText: { fontSize: 14, color: "#333", marginBottom: 6 },

  link: { fontSize: 14, color: "#007BFF", marginBottom: 6 },

  faqItem: {
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingVertical: 10,
  },
  faqQuestionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  faqQuestion: { fontSize: 14, fontWeight: "600", color: "#333" },
  faqAnswer: { fontSize: 13, color: "#555", marginTop: 5, lineHeight: 18 },
});
