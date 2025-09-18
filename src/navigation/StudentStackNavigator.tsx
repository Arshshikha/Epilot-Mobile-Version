import React from "react";
import { TouchableOpacity } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import StudentScreen from "../screens/StudentScreen";
import AttemptReportScreen from "../screens/AttemptReportScreen";
import ProfileScreen from "../screens/ProfileScreen";

export type StudentStackParamList = {
  StudentDashboard: undefined;
  AttemptReport: { attempt: any };
  Profile: undefined;
  About?: undefined;
  Legal?: undefined;
  Contact?: undefined;
};

const Stack = createNativeStackNavigator<StudentStackParamList>();


type NavigationProp = NativeStackNavigationProp<StudentStackParamList>;

function ProfileButton() {
  const navigation = useNavigation<NavigationProp>();
  return (
    <TouchableOpacity
      style={{ marginRight: 16 }}
      onPress={() => navigation.navigate("Profile")}
    >
      <Ionicons name="person-circle-outline" size={28} color="#fff" />
    </TouchableOpacity>
  );
}

export default function StudentStackNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="StudentDashboard"
      screenOptions={{
        headerStyle: { backgroundColor: "#1e90ff" },
        headerTintColor: "#fff",
        headerRight: () => <ProfileButton />,
      }}
    >
      <Stack.Screen
        name="StudentDashboard"
        component={StudentScreen}
        options={{ title: "Student Dashboard" }}
      />
      <Stack.Screen
        name="AttemptReport"
        component={AttemptReportScreen}
        options={{ title: "Attempt Report" }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: "Information" }}
      />
    </Stack.Navigator>
  );
}
