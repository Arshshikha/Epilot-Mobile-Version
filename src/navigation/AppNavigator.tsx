import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TabNavigator from "./TabNavigator";
import AboutScreen from "../screens/AboutScreen";
import ContactScreen from "../screens/ContactScreen";
import LegalStackNavigator from "./LegalStackNavigator";

export type RootStackParamList = {
  Tabs: undefined;
  About: undefined;
  Legal: undefined;
  Contact: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen
        name="Tabs"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen
        name="Legal"
        component={LegalStackNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Contact" component={ContactScreen} />
    </Stack.Navigator>
  );
}