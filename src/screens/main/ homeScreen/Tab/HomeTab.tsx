import { EvilIcons, Ionicons, Octicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, FlatList, Image, Text, StyleSheet } from "react-native";

const HomeTab = () => {
  const [ searchText, setSearchText ] = useState("");

  const renderProduct = ({ item }) => (
    <TouchableOpacity style={styles.productContainer}>
      <Image source={item.image} style={styles.productImage} />
    </TouchableOpacity>
  )
}