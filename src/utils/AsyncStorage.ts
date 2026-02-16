import AsyncStorage from "@react-native-async-storage/async-storage";

type AsyncStorageValue = string | number | boolean | null ;

const stringifyValue = (value: AsyncStorageValue) => {
  return typeof value === "string" ? value : JSON.stringify(value);
}

const parseValue = (value: string | null) => {
  if(value === null) return null;
  try {
    return JSON.parse(value);
  } catch (error) {
    return value;
  }
}

const setItem = async (key: string, value: AsyncStorageValue) => {
  try {
    const stringValue = stringifyValue(value);
    await AsyncStorage.setItem(key, stringValue);
  } catch (error) {
    console.error("Error setting item in AsyncStorage:", error);
  }
}

const getItem = async (key: string): Promise<AsyncStorageValue | null> => {
  try {
    const value = await AsyncStorage.getItem(key);
    return parseValue(value);
  } catch (error) {
    console.error("Error getting item from AsyncStorage:", error);
    return null;
  }
}

const removeItem = async (key: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error("Error removing item from AsyncStorage:", error);
  }
}

export { setItem, getItem, removeItem };