import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';
import { componentStyles, shadows } from '../styles/designSystem';

export default function AppButton({ onPress, title, icon, variant = 'primary', style }) {
  const getButtonStyle = () => {
    switch(variant) {
      case 'secondary':
        return [styles.button, componentStyles.buttonSecondary];
      case 'danger':
        return [styles.button, componentStyles.buttonDanger];
      default:
        return [styles.button, componentStyles.buttonPrimary];
    }
  };

  const getTextColor = () => {
    switch(variant) {
      case 'secondary':
        return colors.primary;
      case 'danger':
        return colors.background;
      default:
        return colors.background;
    }
  };

  return (
    <TouchableOpacity 
      onPress={onPress} 
      style={[getButtonStyle(), shadows.md, style]}
      activeOpacity={0.85}
    >
      {icon && <Ionicons name={icon} size={18} color={getTextColor()} style={{ marginRight: 8 }} />}
      <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    height: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  text: {
    fontSize: 14,
    fontWeight: '700',
  },
});