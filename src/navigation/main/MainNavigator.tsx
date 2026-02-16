import React, { useState, useEffect } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MainStackParamList } from "../../types/navigation/navigation";
import { HomeScreen } from "../../screens/main/ homeScreen";
import { View, ActivityIndicator, StyleSheet } from "react-native";

const Stack = createNativeStackNavigator<MainStackParamList>();

export default function MainNavigator() {

  return (
    <Stack.Navigator
      initialRouteName={"HomeScreen"} screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
  

    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
})