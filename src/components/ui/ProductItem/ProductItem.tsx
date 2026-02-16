import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import React from "react";
import { ItemDetails, ProductTypes } from "../../../constants/types";
import { images } from "../../../constants";
import { Rating, AirbnbRating } from "react-native-ratings";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { HomeScreenProps } from "../../../screens/main/ homeScreen/HomeScreen";

type ProductItemProps = {
  image: string;
  title: string;
  price: number;
  description: string;
  priceBeforeDeal: number;
  priceOff: number;
  stars: number;
  numberOfReview: number;
  ukSide?: string[];
  tags?: string[];
  itemDetails: ItemDetails;
}

export const ProductItem:React.FC<ProductItemProps> = ({ 
  image,
  title,
  description,
  price,
  priceBeforeDeal,
  priceOff,
  stars,
  numberOfReview,
  itemDetails,
}) => {
  const navigation = useNavigation<StackNavigationProp<HomeScreenProps, "ProductDetails">>();
  const handlePress = () => {
    navigation.navigate("ProductDetails", { itemDetails });
  }
  return (
    <TouchableOpacity style={styles.card} onPress={handlePress}>
      <Image source={{ uri: image }} style={styles.cardImage} />
      <View style={styles.cardBody}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <Text style={styles.price}>{price}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.priceBefore}>{priceBeforeDeal}</Text>
          <Text style={styles.priceOff}>{priceOff}</Text>
        </View>
        <View style={styles.ratingRow}>
          <View>
            <AirbnbRating
              count={5}
              reviews={["Terrible", "Bad", "Okay", "Good", "Great"]}
              defaultRating={Math.max(0, Math.min(5, stars))}
              size={20}
              ratingContainerStyle={styles.ratingContainer}
            />
          </View>
          <Text style={styles.reviewsCount}>{numberOfReview}</Text>
        </View>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    width: 288,
    backgroundColor: "#fff",
    borderRadius: 12,
  },
  cardImage: {
    width: "100%",
    height: 160,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  cardBody: {
    paddingHorizontal: 12,
  },
  title: {
    fontSize: 24,
    color: "#0A0A0A",
    marginVertical: 8,
    fontWeight: "700",
    textAlign: "center",
  },
  description: {
    fontSize: 18,
    color:"rgb(0, 0, 0, 0.5)",
    textAlign: "left",
    fontWeight: "500",
  },
  price: {
    color: "#0A0A0A",
    fontSize: 24,
    fontWeight: "700",
    textAlign: "left",
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 12,
  },
  priceBefore: {
    color: "rgb(0, 0, 0, 0.5)",
    fontWeight: "500",
    fontSize: 18,
    textAlign: "left",
    textDecorationLine: "line-through",
  },
  priceOff: {
    color: "#EB3030",
    fontWeight: "300",
    fontSize: 18,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 12,
  },
  ratingContainer: {
    flex: 1,
    flexDirection: "row",
  },
  reviewsCount: {
    fontSize: 14,
    color: "rgb(0, 0, 0, 0.9)",
    marginLeft: 8,
  },
})