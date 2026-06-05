import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Sammy's Cafe! ☕</Text>
      <Text style={styles.subtitle}>Navigate to the Menu tab to check out our selection.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#121212' 
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#fff', 
    marginBottom: 10,
    textAlign: 'center'
  },
  subtitle: { 
    fontSize: 14, 
    color: '#aaa', 
    textAlign: 'center', 
    paddingHorizontal: 20 
  },
});