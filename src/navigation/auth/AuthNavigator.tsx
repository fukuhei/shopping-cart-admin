import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SignInScreen } from "../../screens/auth/singInScreen";
import { SignUpScreen } from "../../screens/auth/signUpScreen";
import  ResetPasswordScreen  from "../../screens/main/ homeScreen/ResetPasswordScreen";

const Stack = createNativeStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
      name="SignIn" 
      component={SignInScreen}
      options={{ title: "ログイン", headerShown: false }}
      />
      <Stack.Screen 
      name="SignUp" 
      component={SignUpScreen}
      options={{ title: "新規登録", headerShown: false }}
      />
      <Stack.Screen 
      name="ResetPassword" 
      component={ResetPasswordScreen}
      options={{ title: "パスワードリセット", headerShown: false }}
      />
    </Stack.Navigator>
  )
}