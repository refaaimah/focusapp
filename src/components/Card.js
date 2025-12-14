import React from 'react';
import { View, StyleSheet } from 'react-native';
import { componentStyles } from '../styles/designSystem';

export default function Card({ children, style }) {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: componentStyles.card,
});