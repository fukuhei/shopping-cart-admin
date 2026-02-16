import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Image, Alert } from "react-native";
import { icons } from "../../../constants";
import { useNavigation, useRoute } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";

type CustomSearchProps = {
  placeholder?: string;
  initialQuery: string;
}

type HomeScreenProps = {
  Search: {query: string} | undefined;
}

type ScreenRouteProps = RouteProp<HomeScreenProps, "Search">;

export const CustomSearch = ({ placeholder = "Search", initialQuery }: CustomSearchProps) => {
  const navigation = useNavigation<StackNavigationProp<HomeScreenProps>>();
  const route = useRoute<ScreenRouteProps>();
  const [query, setQuery] = useState(route.params?.query || initialQuery);

  const handleSearch = () => {
    navigation.navigate("Search", {query});
    setQuery("");
  }

  return (
    <View style={styles.containerOuter}>
      <View style={styles.containerInner}>
        <TouchableOpacity onPress={handleSearch}>
          <Image source={icons.search} style={styles.iconSearch} resizeMode="contain"/>
        </TouchableOpacity>
        <TextInput
          placeholder={placeholder || "Search any Product..."}
          value={query}
          onChangeText={(e: string) => setQuery(e)}
          style={styles.input}
          placeholderTextColor="#BBBBBB"
          onSubmitEditing={handleSearch}
        />
        <Image source={icons.mic} style={styles.iconMic} resizeMode="contain"/>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  containerOuter: {
    marginHorizontal: 20,
  },
  containerInner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    width: "100%",
    borderRadius: 12,
    paddingRight: 20,
    height: 45,
  },
  iconSearch: {
    width: 24,
    height: 24,
    marginHorizontal: 16,
  },
  input: {
    color: "#BBBBBB",
    flex: 1,
    fontSize: 18,
    backgroundColor: "#FFFFFF",
  },
  iconMic: {
    width: 25,
    height: 25,
  }
})




