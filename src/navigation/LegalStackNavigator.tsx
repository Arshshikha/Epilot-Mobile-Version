import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LegalScreen from "../screens/LegalScreen";
import DisclaimerScreen from "../screens/DisclaimerScreen";
import PrivacyScreen from "../screens/PrivacyScreen";
import DmcaScreen from "../screens/DmcaScreen";

export type LegalStackParamList = {
  LegalMain: undefined;
  Disclaimer: undefined;
  Privacy: undefined;
  DMCA: undefined;
};

const Stack = createNativeStackNavigator<LegalStackParamList>();

const LegalStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="LegalMain">
      <Stack.Screen
        name="LegalMain"
        component={LegalScreen}
        options={{ title: "Legal" }}
      />
      <Stack.Screen
        name="Disclaimer"
        component={DisclaimerScreen}
        options={{ title: "Disclaimer" }}
      />
      <Stack.Screen
        name="Privacy"
        component={PrivacyScreen}
        options={{ title: "Privacy Policy" }}
      />
      <Stack.Screen
        name="DMCA"
        component={DmcaScreen}
        options={{ title: "DMCA Policy" }}
      />
    </Stack.Navigator>
  );
};

export default LegalStackNavigator;