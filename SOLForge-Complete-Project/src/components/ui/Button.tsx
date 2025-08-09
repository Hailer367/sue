import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { ButtonProps } from '@/types';

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
  size = 'medium',
}) => {
  const getButtonStyle = () => {
    let style = [styles.button, styles[size]];

    switch (variant) {
      case 'primary':
        style.push(disabled ? styles.primaryDisabled : styles.primary);
        break;
      case 'secondary':
        style.push(disabled ? styles.secondaryDisabled : styles.secondary);
        break;
      case 'danger':
        style.push(disabled ? styles.dangerDisabled : styles.danger);
        break;
    }

    return style;
  };

  const getTextStyle = () => {
    return [
      styles.text,
      styles[`${size}Text`],
      variant === 'secondary' && !disabled ? styles.secondaryText : styles.whiteText,
    ];
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'secondary' ? '#6366f1' : '#ffffff'}
          size="small"
        />
      ) : (
        <Text style={getTextStyle()}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
  small: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  medium: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  large: {
    paddingVertical: 16,
    paddingHorizontal: 32,
  },
  primary: {
    backgroundColor: '#6366f1',
  },
  primaryDisabled: {
    backgroundColor: '#9ca3af',
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#6366f1',
  },
  secondaryDisabled: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#9ca3af',
  },
  danger: {
    backgroundColor: '#ef4444',
  },
  dangerDisabled: {
    backgroundColor: '#9ca3af',
  },
  text: {
    fontWeight: '600',
  },
  smallText: {
    fontSize: 14,
  },
  mediumText: {
    fontSize: 16,
  },
  largeText: {
    fontSize: 18,
  },
  whiteText: {
    color: '#ffffff',
  },
  secondaryText: {
    color: '#6366f1',
  },
});

export default Button;
