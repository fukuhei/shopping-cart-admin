import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { HomeTab } from "./Tab";
import { Image, Text, View, StyleSheet } from "react-native";
import { ItemDetails } from "../../../types/item/itemDetails";
import { ImageSourcePropType } from "react-native";
import icons from "../../../constants/icons";
import { WishListTab } from "./Tab";

export type HomeScreenProps = {
  Home: undefined;
  WishList: undefined;
  Cart: { itemDetails: ItemDetails } | undefined;
  Search: undefined;
  Settings: undefined;
}

const Tab = createBottomTabNavigator();

export const HomeScreen = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "red",
        tabBarInactiveTintColor: "gray",
      }}
    >
      <Tab.Screen 
        name="Home"
        component={HomeTab}
        options={{
          tabBarLabel: "Home",
          tabBarIcon: ({ focused }) => (
            <Image source={icons.home} style={{ tintColor: focused ? "red" : "gray" }} />
          ),
        }}
      />
     <Tab.Screen 
        name="WishList" 
        component={WishListTab} 
        options={{
          tabBarLabel: "WishList",
          tabBarIcon: ({ focused }) => (
            <Image source={icons.heart} style={{ tintColor: focused ? "red" : "gray" }} />
          ),
        }}
      /> 
    </Tab.Navigator >
  )
}