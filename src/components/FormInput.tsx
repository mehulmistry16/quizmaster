// components/FormInput.tsx
import React from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  TextInputProps,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import { FontAwesome } from '@react-native-vector-icons/fontawesome';

interface FormInputProps<T extends FieldValues> extends TextInputProps {
  name: Path<T>;
  control: Control<T>;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  errorStyle?: StyleProp<TextStyle>;
  rules?: object;
  iconName?: string;
  iconSize?: number;
  iconColor?: string;
}

export function FormInput<T extends FieldValues>({
  name,
  control,
  error,
  containerStyle,
  inputStyle,
  errorStyle,
  rules,
  iconName,
  iconSize = 24,
  iconColor = '#9A9A9A',
  ...textInputProps
}: FormInputProps<T>) {
  return (
    <View style={styles.wrapper}>
      <View style={[styles.inputContainer, containerStyle]}>
        {iconName && (
          <FontAwesome
            name={iconName || 'user'}
            size={iconSize}
            color={iconColor}
          />
        )}
        <Controller
          control={control}
          name={name}
          rules={rules}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={[styles.input, inputStyle]}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              placeholderTextColor="#9A9A9A"
              {...textInputProps}
            />
          )}
        />
      </View>

      {error && <Text style={[styles.errorText, errorStyle]}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 25,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginHorizontal: 20,
    backgroundColor: '#FFFFFF',
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#262626',
    paddingVertical: 10,
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 12,
    marginTop: 5,
    marginLeft: 25,
    marginRight: 25,
  },
});
