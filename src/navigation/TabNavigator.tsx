import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeStackNavigator from "./HomeStackNavigator";
import StudentStackNavigator from "./StudentStackNavigator";
import ContentStackNavigator from "./ContentStackNavigator";

export type TabParamList = {
  Learn: undefined;
  Content: undefined;
  Student: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#1e90ff",
        tabBarInactiveTintColor: "#888",
        tabBarStyle: { backgroundColor: "#fff" },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;
          switch (route.name) {
            case "Learn":
              iconName = "book-outline";
              break;
            case "Content":
              iconName = "document-text-outline";
              break;
            case "Student":
              iconName = "person-outline";
              break;
            default:
              iconName = "ellipse-outline";
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Learn" component={HomeStackNavigator} />
      <Tab.Screen name="Content" component={ContentStackNavigator} />
      <Tab.Screen name="Student" component={StudentStackNavigator} />
    </Tab.Navigator>
  );
};

export default TabNavigator;

