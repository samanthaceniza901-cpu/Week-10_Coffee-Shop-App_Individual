import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function DetailScreen({ route, navigation }) {
  const { coffeeItem } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{coffeeItem.name}</Text>
        <Text style={styles.price}>{coffeeItem.price}</Text>
        <Text style={styles.description}>{coffeeItem.description}</Text>
        
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Back to Menu</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#121212', 
    justifyContent: 'center', 
    padding: 20 
  },
  card: { 
    backgroundColor: '#1e1e1e', 
    padding: 25, 
    borderRadius: 12, 
    alignItems: 'center' 
  },
  title: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: '#fff', 
    marginBottom: 8 
  },
  price: { 
    fontSize: 20, 
    color: '#d4af37', 
    fontWeight: '600', 
    marginBottom: 15 
  },
  description: { 
    fontSize: 15, 
    color: '#ccc', 
    textAlign: 'center', 
    lineHeight: 22, 
    marginBottom: 25 
  },
  backButton: { 
    backgroundColor: '#d4af37', 
    paddingVertical: 12, 
    paddingHorizontal: 30, 
    borderRadius: 8, 
    width: '100%', 
    alignItems: 'center' 
  },
  backButtonText: { 
    color: '#121212', 
    fontSize: 16, 
    fontWeight: 'bold' 
  },
});