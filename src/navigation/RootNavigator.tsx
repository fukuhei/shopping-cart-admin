import { useAuth } from "../context/AuthContext";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import MainNavigator from "./main/MainNavigator";
import AuthNavigator from "./auth/AuthNavigator";

export default function RootNavigator() {
  const { user, loading } = useAuth() 

  if(loading) {
    return (
      <View style={styles.container}>
         <ActivityIndicator size="large" color="#0000ff" />
      </View>
    )
  }

  return user ? <MainNavigator /> : <AuthNavigator />
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
})
