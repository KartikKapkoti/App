import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';

interface TextFieldProps extends TextInputProps {
  label: string;
  error?: string | null;
  rightAdornment?: React.ReactNode;
}

export const TextField: React.FC<TextFieldProps> = ({
  label,
  error,
  style,
  rightAdornment,
  ...rest
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrapper}>
        <TextInput
          style={[
            styles.input,
            rightAdornment ? styles.inputWithAdornment : undefined,
            style,
          ]}
          placeholderTextColor="#9ca3af"
          {...rest}
        />
        {rightAdornment ? (
          <View style={styles.adornment}>{rightAdornment}</View>
        ) : null}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 6,
    fontWeight: '500',
  },
  inputWrapper: {
    position: 'relative',
    justifyContent: 'center',
  },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
    backgroundColor: '#f9fafb',
  },
  inputWithAdornment: {
    paddingRight: 72,
  },
  adornment: {
    position: 'absolute',
    right: 12,
    paddingHorizontal: 4,
    paddingVertical: 4,
    justifyContent: 'center',
  },
  error: {
    marginTop: 4,
    fontSize: 12,
    color: '#dc2626',
  },
});

