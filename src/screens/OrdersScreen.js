import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OrdersScreen() {
  const [noteInput, setNoteInput] = useState('');
  const [savedNote, setSavedNote] = useState('');

  useEffect(() => {
    loadInstructions();
  }, []);

  const loadInstructions = async () => {
    try {
      const val = await AsyncStorage.getItem('@cart_instructions');
      if (val !== null) setSavedNote(JSON.parse(val));
    } catch (e) {
      console.error(e);
    }
  };

  const saveInstructions = async () => {
    try {
      await AsyncStorage.setItem('@cart_instructions', JSON.stringify(noteInput));
      setSavedNote(noteInput);
      setNoteInput('');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={styles.container}>
      {/* Changed title to Cart Screen with a cart emoji on the left side */}
      <Text style={styles.title}>🛒 Cart Screen</Text>
      
      <Text style={styles.label}>SPECIAL INSTRUCTIONS:</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., Extra sugar, no ice..."
        placeholderTextColor="#666"
        value={noteInput}
        onChangeText={setNoteInput}
      />

      <TouchableOpacity style={styles.button} onPress={saveInstructions}>
        <Text style={styles.buttonText}>Save Note</Text>
      </TouchableOpacity>

      <View style={styles.displayBox}>
        <Text style={styles.displayLabel}>LAST SAVED NOTE:</Text>
        <Text style={styles.displayText}>{savedNote || "No instructions saved."}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 20 },
  label: { fontSize: 12, color: '#aaa', fontWeight: 'bold' },
  input: { backgroundColor: '#1e1e1e', color: '#fff', padding: 12, borderRadius: 6, marginVertical: 10, borderWidth: 1, borderColor: '#333' },
  button: { backgroundColor: '#1b5e20', padding: 12, alignItems: 'center', borderRadius: 6 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  displayBox: { marginTop: 25, padding: 15, backgroundColor: '#1e1e1e', borderRadius: 6 },
  displayLabel: { fontSize: 11, color: '#888', fontWeight: 'bold' },
  displayText: { color: '#fff', marginTop: 5, fontSize: 16 }
});