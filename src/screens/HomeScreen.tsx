import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { HomeStackParamList } from "../navigation/HomeStackNavigator";
import { Ionicons } from "@expo/vector-icons";

const subjects = [
  { id: "1", name: "Mathematics", description: "Study of numbers, formulas & shapes" },
  { id: "2", name: "Physics", description: "Study of matter & energy" },
  { id: "3", name: "Chemistry", description: "Study of substances & reactions" },
  { id: "4", name: "Biology", description: "Study of living organisms" },
  { id: "5", name: "Computer Science", description: "Study of algorithms & data" },
];

type HomeScreenNavigationProp = NativeStackNavigationProp<HomeStackParamList, "Learn">;

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const handleCardPress = (subjectId: string) => {
    navigation.navigate("Categories", { subjectId });
  };

  const renderCard = ({ item }: { item: typeof subjects[0] }) => (
    <View style={styles.card}>
    
      <View style={styles.iconContainer}>
        <Ionicons name="menu-outline" size={22} color="#1e90ff" />
      </View>

      
      <View style={styles.textContainer}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardDescription}>{item.description}</Text>
      </View>

      
      <TouchableOpacity
        style={styles.practiceButton}
        onPress={() => handleCardPress(item.id)}
      >
        <Text style={styles.practiceText}>{"Practice > "}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Subjects</Text>
      <FlatList
        data={subjects}
        renderItem={renderCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4faff",
    padding: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1e90ff",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    borderWidth: 0.6,
    borderColor: "#ddd",
    elevation: 1,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: "#e6f7ff",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1e90ff",
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 13,
    color: "#444",
  },
  practiceButton: {
    backgroundColor: "#1e90ff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 6,
  },
  practiceText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
});



