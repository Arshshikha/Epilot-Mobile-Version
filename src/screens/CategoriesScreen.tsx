import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { HomeStackParamList } from "../navigation/HomeStackNavigator";



const dummyCategories: {
  [key: string]: { id: string; name: string; description: string }[];
} = {
  "1": [
    { id: "101", name: "Algebra", description: "Numbers & equations" },
    { id: "102", name: "Geometry", description: "Shapes & angles"},
    { id: "103", name: "Calculus", description: "Change & motion" },
  ],
  "2": [
    { id: "201", name: "Mechanics", description: "Forces & motion" },
    { id: "202", name: "Optics", description: "Light & lenses" },
    { id: "203", name: "Thermodynamics", description: "Heat & energy" },
  ],
  "3": [
    { id: "301", name: "Organic", description: "Carbon compounds" },
    { id: "302", name: "Inorganic", description: "Non-carbon compounds" },
    { id: "303", name: "Physical", description: "Matter & energy"},
  ],
  "4": [
    { id: "401", name: "Botany", description: "Study of plants" },
    { id: "402", name: "Zoology", description: "Study of animals" },
    { id: "403", name: "Genetics", description: "Study of heredity" },
  ],
  "5": [
    { id: "501", name: "Programming", description: "Writing code"},
    { id: "502", name: "Data Structures", description: "Organizing data" },
    { id: "503", name: "Algorithms", description: "Problem solving steps"},
  ],
};


type Props = NativeStackScreenProps<HomeStackParamList, "Categories">;

const windowWidth = Dimensions.get("window").width;
const cardWidth = windowWidth / 2 - 24;

export default function CategoriesScreen({ route, navigation }: Props) {
  const { subjectId } = route.params;
  const categories = dummyCategories[subjectId] || [];

  const handleCardPress = (categoryId: string) => {
    navigation.navigate("Chapters", { categoryId });
  };

  const renderCard = ({ item }: { item: typeof categories[0] }) => (
    <View style={{ width: cardWidth }}>
      <View style={styles.card}>
       
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardDescription}>{item.description}</Text>

        <TouchableOpacity style={styles.practiceButton} onPress={() => handleCardPress(item.id)}>
          <Text style={styles.practiceText}>{"Practice >"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Categories</Text>
      <FlatList
        data={categories}
        renderItem={renderCard}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between", marginBottom: 14 }}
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
    fontSize: 24,
    fontWeight: "700",
    color: "#1e90ff",
    marginBottom: 16,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 16,
    borderWidth: 0.6, 
    borderColor: "#ddd",
    elevation: 1, 
    alignItems: "flex-start",
  },
  iconContainer: {
    width: 34,
    height: 34,
    backgroundColor: "#e6f7ff",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1e90ff",
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 12,
    color: "#555",
    marginBottom: 10,
  },
  practiceButton: {
    alignSelf: "flex-end",
    backgroundColor: "#1e90ff",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  practiceText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
});
