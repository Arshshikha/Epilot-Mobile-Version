import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { HomeStackParamList } from "../navigation/HomeStackNavigator";



type Props = NativeStackScreenProps<HomeStackParamList, "Chapters">;

const dummyChapters: {
  [key: string]: { id: string; name: string; description: string }[];
} = {
  
  "101": [
    { id: "1001", name: "Linear Equations", description: "Solve equations in one variable" },
    { id: "1002", name: "Quadratic Equations", description: "Study parabolas" },
  ],
  "102": [
    { id: "1003", name: "Triangles", description: "Angles and sides" },
    { id: "1004", name: "Circles", description: "Properties of circles"},
  ],
  "103": [
    { id: "1005", name: "Limits", description: "Approaching values" },
    { id: "1006", name: "Derivatives", description: "Rates of change"},
  ],

 
  "201": [
    { id: "2001", name: "Newton's Laws", description: "Forces and motion" },
    { id: "2002", name: "Work & Energy", description: "Energy transformations"},
  ],
  "202": [
    { id: "2003", name: "Reflection", description: "Mirrors & images"},
    { id: "2004", name: "Refraction", description: "Bending of light" },
  ],
  "203": [
    { id: "2005", name: "Heat", description: "Concept of temperature" },
    { id: "2006", name: "Entropy", description: "Disorder in systems" },
  ],

 
  "301": [
    { id: "3001", name: "Hydrocarbons", description: "Study of carbon chains" },
    { id: "3002", name: "Alcohols", description: "Organic compounds with OH" },
  ],
  "302": [
    { id: "3003", name: "Metals", description: "Properties of metals" },
    { id: "3004", name: "Non-Metals", description: "Chemical behavior"},
  ],
  "303": [
    { id: "3005", name: "States of Matter", description: "Solid, liquid, gas" },
    { id: "3006", name: "Solutions", description: "Mixtures & properties" },
  ],

  // Biology
  "401": [
    { id: "4001", name: "Photosynthesis", description: "Plants make food" },
    { id: "4002", name: "Respiration", description: "Energy from food" },
  ],
  "402": [
    { id: "4003", name: "Animal Tissues", description: "Structure & function" },
    { id: "4004", name: "Reproduction", description: "Life continuity"},
  ],
  "403": [
    { id: "4005", name: "DNA", description: "Genetic material" },
    { id: "4006", name: "Mendel’s Laws", description: "Principles of inheritance"},
  ],

  // Computer Science
  "501": [
    { id: "5001", name: "C Programming", description: "Basics of C language"},
    { id: "5002", name: "Python", description: "Popular scripting language"},
  ],
  "502": [
    { id: "5003", name: "Arrays", description: "Linear data storage" },
    { id: "5004", name: "Trees", description: "Hierarchical data" },
  ],
  "503": [
    { id: "5005", name: "Sorting", description: "Arrange data"},
    { id: "5006", name: "Searching", description: "Find elements" },
  ],
};

const windowWidth = Dimensions.get("window").width;
const cardWidth = windowWidth / 2 - 24;

export default function ChaptersScreen({ route, navigation }: Props) {
  const { categoryId } = route.params;
  const chapters = dummyChapters[categoryId] || [];


  const renderCard = ({ item }: { item: typeof chapters[0] }) => (
    <View style={{ width: cardWidth }}>
      <View style={styles.card}>
        
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardDescription}>{item.description}</Text>

       <TouchableOpacity
  style={styles.practiceButton}
  onPress={() => navigation.navigate("Questions", { chapterId: item.id })}
>
  <Text style={styles.practiceText}>{"Practice >"}</Text>
</TouchableOpacity>

      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chapters</Text>
      <FlatList
        data={chapters}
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


