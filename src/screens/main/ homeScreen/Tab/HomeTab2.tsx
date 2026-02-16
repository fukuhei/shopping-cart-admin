import React, { useEffect, useState } from "react";
import { 
  View, 
  Text, 
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ScrollView,
  ImageSourcePropType,
  Image,
  SafeAreaView,
} from "react-native";
import { icons, images } from "../../../../constants";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { HomeScreenProps } from "../HomeScreen";
import { ProductTypes } from "../../../../constants/types";
import { getProducts } from "../../../../services/api/products";
import { removeItem } from "../../../../utils/AsyncStorage";
import { CustomSearch } from "../../../../components/ui/CustomSearch/CustomSearch";
import { ProductItem } from "../../../../components/ui/ProductItem/ProductItem";
import { CategoriesData, ProductData } from "../../../../constants/data";

export const HomeTab2 = () => {
  const navigation = useNavigation<StackNavigationProp<HomeScreenProps>>();
  const [products, setProducts] = useState<ProductTypes[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    
    const fetchProducts = async () => {
      try {
        const response = await getProducts();
        setProducts(response);
      } catch (error) {
        setError(error as string);
      }
    }
    fetchProducts();
  },[])

  const Logout = async () => {
    await removeItem("authtoken")
  }
  const handleSelectCategory = () => {}

  return (
    <SafeAreaView style={{flex: 1}}>
      <ScrollView>
        {/*ヘッダー */}
        <View style={styles.headerContainer}>
          <Image source={icons.menu} style={styles.headerIcon} resizeMode="contain"/>
          <Image source={images.logo} style={styles.logo} resizeMode="contain"/>
          <TouchableOpacity onPress={Logout}>
            <Image source={icons.profile} style={styles.headerIcon} resizeMode="contain"/>
          </TouchableOpacity>
        </View>
        {/* search */}
        <CustomSearch initialQuery="" />
        {/* features */}
        <View style={styles.featuresHeaderRow}>
          <Text style={styles.featuresTitle}>All Features</Text>
          <View style={styles.featuresRow}>
            {FeaturesData.map(item => (
              <View style={styles.featuresChip} key={item.id}>
                <Text style={styles.featuresChipText}>{item.title}</Text>
                <Image source={item.image} style={styles.featuresChipIcon} resizeMode="contain"/>
              </View>
            ))}
          </View>
        </View>
        {/* categories */}
        <View>
          <FlatList
            data={CategoriesData}
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => handleSelectCategory()}>
                <Image source={{ uri: item.image }} style={styles.categoryImage} resizeMode="cover"/>
                <Text style={styles.categoryLabel}>{item.title}</Text>
              </TouchableOpacity>
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            ItemSeparatorComponent={() => <View style={styles.spacer} />}
            ListFooterComponent={() => <View style={styles.spacer} />}
            ListHeaderComponent={() => <View style={styles.spacer} />}
          />
        </View>
        {/* offer */}
        <View style={styles.sectionY}>
          <Image source={images.deal_off} style={styles.offerImage} resizeMode="contain"/>
        </View>
        {/* products */}
        <View style={styles.sectionY}>
          <FlatList
            data={ProductData}
            renderItem={({ item }) => (
              <ProductItem
                image={item.image[0]}
                title={item.title}
                description={item.description}
                price={item.price}
                priceBeforeDeal={item.priceBeforeDeal}
                priceOff={item.priceOff}
                stars={item.stars}
                numberOfReview={item.numberOfReview}
                itemDetails={item}
              />
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            ItemSeparatorComponent={() => <View style={styles.spacer} />}
            keyExtractor={item => item._id}
            ListFooterComponent={() => <View style={styles.spacer} />}
            ListHeaderComponent={() => <View style={styles.spacer} />}
          />
        </View>
        {/* special Offer */}
        <View style={styles.specialOfferContainer}>
          <Image source={icons.offer} style={styles.logo} resizeMode="contain"/>
          <View>
            <Text style={styles.specialOfferTitle}>Special Offer</Text>
            <Text style={styles.specialOfferDescription}>
            We make sure you get the offer you need at best prices
            </Text>
          </View>
        </View>
        {/* Flat Shoes Offer */}
        <View style={styles.sectionYSmall}>
          <Image source={images.flat} style={styles.flatImage} resizeMode="contain"/>
        </View>

        {/* Trending Products */}
        <View style={styles.trendingCardContainer}>
          <View>
            <Text style={styles.cardTitleWhite}>Daily of the Day</Text>
            <View style={styles.cardTitleRow}>
              <Image source={icons.calender} style={styles.calendarIcon} resizeMode="contain"/>
              <Text style={styles.cardSubWhite}>22h 55m 20s remaining</Text>
            </View>
          </View>
          <View style={styles.viewAllButtonWhiteBorder}>
            <Text style={styles.viewAllWhiteText}>View All</Text>
            <Image source={icons.show_all} style={styles.calendarIcon} />
          </View>
        </View>
        {/* Products */}
        <View style={styles.sectionY}>
          <FlatList
            data={ProductData}
            renderItem={({ item }) => (
              <ProductItem
                image={item.image[0]}
                title={item.title}
                description={item.description}
                price={item.price}
                priceBeforeDeal={item.priceBeforeDeal}
                priceOff={item.priceOff}
                stars={item.stars}
                numberOfReview={item.numberOfReview}
                itemDetails={item}
              />
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            ItemSeparatorComponent={() => <View style={styles.spacer} />}
            keyExtractor={item => item._id}
            ListFooterComponent={() => <View style={styles.spacer} />}
            ListHeaderComponent={() => <View style={styles.spacer} />}
          />
        </View>


      </ScrollView>
    </SafeAreaView>
  )
}

type FeaturesDataProps = {
  id: string;
  title: string;
  image: ImageSourcePropType;
}

export const FeaturesData: FeaturesDataProps[] = [
  {
    id: "1",
    title: "Sort",
    image: icons.sort,
  },
  {
    id: "2",
    title: "Filter",
    image: icons.filter,
  },  
]

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 20,
  },
  headerIcon: {
    width: 30,
    height: 30,
  },
  logo: {
    width: 120,
    height: 90,
  },
  featuresHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginVertical: 10,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000",
  },
  featuresRow: {
    flexDirection: "row",
  },
  featuresChip: {
    backgroundColor: "#fff",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    marginLeft: 12,
    height: 28,
  },
  featuresChipText: {
    marginRight: 4,
    color: "#000",
  },
  featuresChipIcon: {
    width: 16,
    height: 16,
  },
  sectionY: {
    marginVertical: 8,
  },
  spacer: {
    width: 32,
  },
  categoryImage: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginTop: 8,
  },
  categoryLabel: {
    fontSize: 18,
    fontWeight: "500",
    color: "#000000CC",
    textAlign: "center",
    marginTop: 8,
  },
  offerImage: {
    width: "100%",
    marginTop: 10,
  },
  specialOfferContainer: {
    marginVertical: 20,
    justifyContent: "space-between",
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 20,
    marginHorizontal: 20,
    borderRadius: 12,
  },
  specialOfferTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#000",
  },
  specialOfferDescription: {
    color: "#737373",
    fontSize: 16,
    width: 200
  },
  sectionYSmall: {
    marginBottom: 15,
  },
  flatImage: {
    width: "100%",
    marginTop: 10,
  },
  trendingCardContainer: {
    backgroundColor: "red",
    borderRadius: 12,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    paddingVertical: 20,
    paddingLeft: 20,
    marginBottom: 15,
  },
  cardTitleWhite: {
    fontSize: 24,
    fontWeight: "600",
    color: "#fff",
  },
  cardTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  calendarIcon: {
    width: 24,
    height: 24,
    marginRight: 4,
  },
  cardSubWhite: {
    fontSize: 16,
    fontWeight: "500",
    color: "#fff",
  },
  viewAllButtonWhiteBorder: {
    borderRadius: 12,
    borderWidth: 2,
    marginRight: 12,
    height: 48,
    borderColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  viewAllWhiteText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#fff",
  },
})




