import React from "react";
import { TouchableOpacity } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import CategoriesScreen from "../screens/CategoriesScreen";
import ChaptersScreen from "../screens/ChaptersScreen";
import QuestionsScreen from "../screens/QuestionsScreen";
import ProfileScreen from "../screens/ProfileScreen";

export type HomeStackParamList = {
  Learn: undefined;
  Categories: { subjectId: string };
  Chapters: { categoryId: string };
  Questions: { chapterId: number }; 
  Profile?: undefined;
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStackNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Learn"
      screenOptions={({ navigation }) => ({
        headerStyle: { backgroundColor: "#1e90ff" },
        headerTintColor: "#fff",
        headerRight: () => (
          <TouchableOpacity
            style={{ marginRight: 16 }}
            onPress={() => navigation!.navigate("Profile")}
          >
            <Ionicons name="person-circle-outline" size={28} color="#fff" />
          </TouchableOpacity>
        ),
      })}
    >
      <Stack.Screen name="Learn" component={HomeScreen} />
      <Stack.Screen name="Categories" component={CategoriesScreen} />
      <Stack.Screen name="Chapters" component={ChaptersScreen} />
     
      <Stack.Screen
        name="Questions"
        component={QuestionsScreen as React.ComponentType<any>}
      />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}

