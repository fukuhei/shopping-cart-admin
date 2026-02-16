import React, { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { View, Text, ActivityIndicator, FlatList, StyleSheet, Alert, TouchableOpacity } from "react-native";
import { getProducts, deleteProduct } from "../../services/api/products";
import { useNavigation } from "@react-navigation/native";
import { AddProductModal } from "../../components/Modal/AddProductModal";
import { EditProductModal } from "../../components/Modal/EditProductModal";
import { SafeAreaView } from "react-native-safe-area-context";

interface Product {
  id: string;
  name: string;
  price: number;
}

export const ProductsListScreen = () => {
  const navigation = useNavigation();
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  // モーダル状態管理
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProducts();
      console.log('Loaded products:', data);
      setData(data);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("Failed to load products");
      }
    } finally {
      setLoading(false);
    }
  },[])

  useFocusEffect(
    useCallback(() => {
    loadProducts();
  },[loadProducts]));

  const handleDelete = async (id: string, name: string) => {
    Alert.alert("確認", `${name}を削除しますか？`, 
      [
        { text: "キャンセル", style: "cancel" },
        { text: "削除", style: "destructive", onPress: async () => {
          try {
            await deleteProduct(id);
            loadProducts();
            Alert.alert("成功", "商品を削除しました");
          } catch (e: unknown) {
            if (e instanceof Error) {
              Alert.alert("エラー", e.message);
            } else {
              Alert.alert("エラー", "商品の削除に失敗しました");
            }
          }
        }
      }]
    );
  }

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsEditModalVisible(true);
  };

  const handleAdd = () => {
    setIsAddModalVisible(true);
  };

  const closeModals = () => {
    setIsAddModalVisible(false);
    setIsEditModalVisible(false);
    setEditingProduct(null);
  };

  const handleModalClose = () => {
    closeModals();
    loadProducts(); // モーダル閉じた後に商品リストを更新
  };


  if (loading) return <ActivityIndicator />;
  if (error) return <Text>{error}</Text>;

  return (
    <SafeAreaView style={{flex: 1}}>
    <FlatList
      data={data}
      keyExtractor={(item) => item.id || String(Math.random())}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <View>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>¥{item.price}</Text>
          </View>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => handleEdit(item)}
            >
              <Text style={styles.editButtonText}>編集</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => handleDelete(item.id, item.name)}
            >
              <Text style={styles.deleteButtonText}>削除</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      ListEmptyComponent={<Text style={styles.emptyText}>商品がありません</Text>}
    />

    <TouchableOpacity 
      style={styles.fab}
      onPress={handleAdd}
    >
      <Text style={styles.fabText}>+</Text>
    </TouchableOpacity>

    {/* 追加モーダル */}
    {isAddModalVisible && (
      <AddProductModal
        isVisible={isAddModalVisible}
        onClose={handleModalClose}
      />
    )}

    {/* 編集モーダル */}
    {editingProduct && (
      <EditProductModal
        isVisible={isEditModalVisible}
        product={editingProduct}
        onClose={handleModalClose}
      />
    )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
    item: {
        padding: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    name: {
        fontWeight: "600",
        fontSize: 18,
    },
    price: {
        fontSize: 18,
        color: "#666",
    },
    buttonContainer: {
        flexDirection: "row",
        gap: 8,
    },
    editButton: {
        backgroundColor: "#007AFF",
        padding: 8,
        borderRadius: 4,
    },
    editButtonText: {
        color: "#fff",
    },
    deleteButton: {
        backgroundColor: "#FF3B30",
        padding: 8,
        borderRadius: 4,
    },
    deleteButtonText: {
        color: "#fff",
    },
    emptyText: {
        textAlign: "center",
        color: "#666",
        padding: 16,
    },
    addButton: {
        backgroundColor: "#007AFF",
    },
    fab: {
        position: "absolute",
        bottom: 60,
        right: 40,
        backgroundColor: "#007AFF",
        borderRadius: 30,
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8, // Android
        shadowColor: '#000', // iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    fabText: {
      color: 'white',
      fontSize: 30,
      fontWeight: 'bold',
    },
    modal: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      backgroundColor: 'white',
      borderRadius: 12,
      padding: 20,
      width: '90%',
      maxWidth: 400,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
    closeButton: {
      backgroundColor: '#FF3B30',
      padding: 12,
      borderRadius: 8,
      marginTop: 16,
      alignItems: 'center',
    },
    closeButtonText: {
      color: 'white',
      fontWeight: 'bold',
    },
  })