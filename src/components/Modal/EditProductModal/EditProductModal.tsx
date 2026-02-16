import { useState } from "react";
import { View, StyleSheet } from "react-native";
import Modal from "react-native-modal";
import { ProductForm } from "../../ProductForm/ProductForm";
import { updateProduct } from "../../../services/api/products";
import { Alert } from "react-native";
import { Product } from "../../../services/api/products";

export const EditProductModal = ({ 
  isVisible, 
  product, 
  onClose 
}: { 
  isVisible: boolean;
  product: Product; 
  onClose: () => void 
}) => {
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (data: { name: string, price: number }) => {
    setLoading(true);
    try {
      await updateProduct(product.id, data);
      Alert.alert("成功", "商品を更新しました", [
        { text: "OK", onPress: onClose },
      ]);
    } catch (e: unknown) {
      if (e instanceof Error) {
        Alert.alert("エラー", e.message);
      } else {
        Alert.alert("エラー", "商品の更新に失敗しました");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      style={styles.modal}
    >
      <View style={styles.modalContent}>
        <ProductForm
          initialProduct={product}
          onSubmit={handleSubmit}
          onCancel={onClose}
          submitText="更新"
          loading={loading}
          isModal={true}
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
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
    minHeight: 300,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});