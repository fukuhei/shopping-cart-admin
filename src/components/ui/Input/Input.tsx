import React from "react";
import { View, Text, TextInput, StyleSheet, ViewStyle, TextStyle } from 'react-native';

type InputProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric' | 'email-address';
  multiline?: boolean;
  numberOfLines?: number;
  error?: string;
  style?: ViewStyle;
  labelStyle?: TextStyle;
  maxLength?: number;
}

export default function Input({ 
  label, 
  value, 
  onChangeText, 
  placeholder, 
  keyboardType, 
  multiline,
  numberOfLines,
  error, 
  style, 
  labelStyle,
  maxLength
}: InputProps) {
  return (
    <View style={style}>
      <Text style={[styles.label, labelStyle]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        multiline={multiline}
        maxLength={maxLength}
        numberOfLines={numberOfLines}
        style={[
          styles.input, 
          error && styles.inputError,
          multiline && {minHeight: multiline ? (numberOfLines || 1) * 30 : undefined},
        ]}
      />
      {error && (
      <Text style={styles.errorText}>
        {error}
      </Text>)}
    </View>
  )
}

const styles = StyleSheet.create({
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
  },
  inputError: {
    borderColor: '#ff3b30',
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 14,
    marginTop: 4,
  },
})