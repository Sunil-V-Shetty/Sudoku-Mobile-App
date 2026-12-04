import React from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text } from 'react-native';

const links = [
  { label: 'GitHub profile', url: 'https://github.com/Sunil-V-Shetty' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sunil-shetty-166395284/' },
];

export default function About() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Sudoku Solver</Text>
      <Text style={styles.body}>
        A straightforward way to enter a Sudoku puzzle, check its clues, and find a solution.
        The solver uses recursive backtracking and includes controls to edit your puzzle.
      </Text>
      <Text style={styles.subheading}>Created by Sunil V</Text>
      {links.map(({ label, url }) => (
        <Pressable
          key={url}
          accessibilityRole="link"
          onPress={() => Linking.openURL(url)}
          style={styles.linkButton}
        >
          <Text style={styles.link}>{label}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    backgroundColor: '#1b262c',
    padding: 24,
  },
  heading: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  body: {
    color: '#e4edf3',
    fontSize: 18,
    lineHeight: 27,
    marginBottom: 28,
    textAlign: 'center',
  },
  subheading: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  linkButton: {
    paddingVertical: 10,
  },
  link: {
    color: '#bbe1fa',
    fontSize: 18,
    textDecorationLine: 'underline',
  },
});
