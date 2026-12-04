import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function DrawerMenuButton({ onPress }) {
  return (
    <Pressable
      accessibilityLabel="Open navigation menu"
      accessibilityRole="button"
      hitSlop={10}
      onPress={onPress}
      style={styles.button}
    >
      <MaterialIcons name="menu" size={26} color="#ffffff" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 8,
    marginLeft: -8,
  },
});
