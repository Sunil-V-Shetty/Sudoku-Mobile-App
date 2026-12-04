import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const instructions = [
  'Enter the known numbers in the 9×9 grid. You can also start with an empty grid.',
  'Select a cell, then tap a number to fill it.',
  'Use Undo or Redo to move through your recent edits.',
  'Tap Delete to clear the selected cell, or Clear to reset the whole grid.',
  'Tap Solve. The app checks the clues and displays a solution when one exists.',
];

export default function Instructions() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>How to solve a puzzle</Text>
      {instructions.map((instruction) => (
        <View key={instruction} style={styles.row}>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.body}>{instruction}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#1b262c',
    padding: 20,
  },
  heading: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 18,
  },
  bullet: {
    color: '#bbe1fa',
    fontSize: 24,
    lineHeight: 30,
    marginRight: 12,
  },
  body: {
    color: '#ffffff',
    flex: 1,
    fontSize: 18,
    lineHeight: 27,
  },
});
