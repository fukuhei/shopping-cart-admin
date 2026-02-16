import { useState } from "react";
import { View, StyleSheet, Alert } from 'react-native';
import { Product } from '../../services/api/products';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { createProduct, updateProduct } from '../../services/api/products';

type ProductFormProps = {
  initialProduct?: Partial<Product>;
  onSubmit?: (data: { name: string, price: number }) => Promise<void>;
  onCancel: () => void;
  submitText: string;
  loading?: boolean;
  isModal?: boolean;
  showButtons?: boolean;
}

export const ProductForm = ({ 
  initialProduct,
  onSubmit,
  onCancel,
  submitText,
  loading,
  isModal = false,
  showButtons = true,
}: ProductFormProps) => {
  const [name, setName] = useState(initialProduct?.name || "");
  const [price, setPrice] = useState(initialProduct?.price ? String(initialProduct.price) : "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [description, setDescription] = useState(initialProduct?.description || "");
  const [category, setCategory] = useState(initialProduct?.category || "");
  const [imageUrl, setImageUrl] = useState(initialProduct?.imageUrl || "");

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if(!name.trim()) {
      newErrors.name = "商品名を入力してください";
    }

    const priceNum = Number(price);
    if(!price.trim()) {
      newErrors.price = "価格を入力してください";
    } else if(Number.isNaN(priceNum) || priceNum <= 0) {
      newErrors.price = "有効な価格を入力してください";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  const handleSubmit = async () => {
    if(!validateForm()) return;

    setIsSubmitting(true);
    try {
      const data = { 
        name: name.trim(), 
        price: Number(price),
        description: description.trim() || undefined,
        category: category.trim() || undefined,
        imageUrl: imageUrl.trim() || undefined,
      };
      
      if (onSubmit) {
        // 外部からonSubmitが提供されている場合
        await onSubmit(data);
      } else {
        // ProductForm内で直接API呼び出し
        if (initialProduct?.id) {
          await updateProduct(initialProduct.id, data);
          Alert.alert("成功", "商品を更新しました");
        } else {
          await createProduct(data);
          Alert.alert("成功", "商品を作成しました");
        }
        onCancel(); // Close modal after successful submission
      }
    } catch (e: unknown) {
      if (e instanceof Error) {
        Alert.alert("エラー", e.message);
      } else {
        Alert.alert("エラー", "処理に失敗しました");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={isModal ? styles.modalContent : styles.content}>
      {/*フォーム */}
      <View style={styles.form}>
        <Input
          label="商品名"
          value={name}
          onChangeText={setName}
          placeholder="商品名を入力"
          error={errors.name}
          style={styles.inputContainer}
        />
        <Input
          label="価格"
          value={price}
          onChangeText={setPrice}
          placeholder="価格を入力"
          keyboardType="numeric"
          error={errors.price}
          style={styles.inputContainer}
        />
        <Input
          label="説明"
          value={description}
          onChangeText={setDescription}
          placeholder="説明を入力"
          style={styles.inputContainer}
        />
        <Input
          label="カテゴリ"
          value={category}
          onChangeText={setCategory}
          placeholder="カテゴリを入力"
          multiline={true}
          numberOfLines={3}
          maxLength={200}
          style={styles.inputContainer}
        />
        <Input
          label="画像URL"
          value={imageUrl}
          onChangeText={setImageUrl}
          placeholder="画像URLを入力"
          style={styles.inputContainer}
        />
      </View>
      
      {/* ボタン */}
      {showButtons && (
        <View style={styles.buttonContainer}>
          <Button
            title="キャンセル"
            onPress={onCancel}
            style={styles.cancelButton}
            textStyle={styles.cancelButtonText}
          />
          <Button
            title={submitText}
            onPress={handleSubmit}
            loading={loading || isSubmitting}
            style={styles.submitButton}
          />
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
  },
  content: {
    flex: 1,
  },
  modalContent: {
    // モーダル用：flexを使わず固定サイズ
  },
  form: {
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  submitButton: {
    flex: 1,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  cancelButtonText: {
    color: '#007AFF',
    fontWeight: 'normal',
  },
})
