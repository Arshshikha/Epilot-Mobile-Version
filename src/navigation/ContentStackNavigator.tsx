import React from "react";
import { TouchableOpacity } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import ContentScreen from "../screens/ContentScreen";
import ProfileScreen from "../screens/ProfileScreen";

export type ContentStackParamList = {
  ContentMain: undefined;
  Profile?: undefined;
  About?: undefined;
  Legal?: undefined;
  Contact?: undefined;
};

const Stack = createNativeStackNavigator<ContentStackParamList>();

export default function ContentStackNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="ContentMain"
      screenOptions={({ navigation }) => ({
        headerStyle: { backgroundColor: "#1e90ff" },
        headerTintColor: "#fff",
        headerRight: () => (
          <TouchableOpacity
            style={{ marginRight: 16 }}
            onPress={() => navigation!.navigate("Profile" as any)}
          >
            <Ionicons name="person-circle-outline" size={28} color="#fff" />
          </TouchableOpacity>
        ),
      })}
    >
      <Stack.Screen
        name="ContentMain"
        component={ContentScreen}
        options={{ title: "Content" }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: "Information" }}
      />
    </Stack.Navigator>
  );
}
