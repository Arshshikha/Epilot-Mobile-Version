import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function ProfileScreen() {
  const navigation = useNavigation();

  const menuItems = [
    { title: "About Us", icon: "information-circle-outline", screen: "About" },
    { title: "Legal", icon: "document-text-outline", screen: "Legal" },
    { title: "Contact", icon: "call-outline", screen: "Contact" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Information</Text>
      {menuItems.map((item, idx) => (
        <TouchableOpacity
          key={idx}
          style={styles.row}
          onPress={() => navigation.getParent()?.navigate(item.screen as never)}
        >
          <Ionicons name={item.icon as any} size={22} color="#1e90ff" />
          <Text style={styles.text}>{item.title}</Text>
          <Ionicons
            name="chevron-forward-outline"
            size={20}
            color="#888"
            style={{ marginLeft: "auto" }}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 20, fontWeight: "bold", marginBottom: 16 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  text: { marginLeft: 12, fontSize: 16, color: "#333" },
});