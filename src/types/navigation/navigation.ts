import { NavigationProp } from "@react-navigation/native";
import { Product } from "../../services/api/products";

export type AuthStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
}

export type MainStackParamList = {
  Onboarding: undefined;
  GetStarted: undefined;
  Login: undefined;
  Signup: undefined;
  HomeScreen: undefined;
  Profile: undefined;
  Checkout: undefined;
  PlaceOrder: {itemDetails: ItemDetails} | undefined;
  ForgotPassword: undefined;
  ProductDetails: {itemDetails: ItemDetails} | undefined;
}



export type ProductsListScreenProps = {
  navigation: NavigationProp<RootStackParamList, 'ProductsList'>;
};

export type AddProductScreenProps = {
  navigation: NavigationProp<RootStackParamList, 'AddProduct'>;
};

export type EditProductScreenProps = {
  navigation: NavigationProp<RootStackParamList, 'EditProduct'>;
  route: {
    params: { product: Product };
  };
};