import { ImageSourcePropType } from "react-native";

type ItemDetails = ProductTypes;

type ProductTypes = {
  image: [],
  status?: {
    icon?: string,
    name?: string
  },
  _id: string,
  title: string,
  price: number,
  description: string,
  priceBeforeDeal: number,
  priceOff: number,
  stars: number,
  numberOfReviews: number,
  ukSide?: string[] | number[],
  tags: string[],
  createdAt: string,
  updatedAt: string,
  __v: number,
}

export type {ItemDetails};