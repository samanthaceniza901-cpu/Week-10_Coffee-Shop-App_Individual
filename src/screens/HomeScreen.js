import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen() {
  const [nameInput, setNameInput] = useState('');
  const [profileName, setProfileName] = useState('Sammy');

  useEffect(() => {
    loadProfileName();
  }, []);

  const loadProfileName = async () => {
    try {
      const val = await AsyncStorage.getItem('@profile_name');
      if (val !== null) {
        setProfileName(JSON.parse(val));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const saveProfileName = async () => {
    try {
      await AsyncStorage.setItem('@profile_name', JSON.stringify(nameInput));
      setProfileName(nameInput);
      setNameInput('');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to {profileName}'s Cafe! ☕</Text>
      
      <View style={styles.profileBox}>
        <Text style={styles.label}>CHANGE PROFILE NAME:</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter new profile name..."
          placeholderTextColor="#666"
          value={nameInput}
          onChangeText={setNameInput}
        />
        <TouchableOpacity style={styles.button} onPress={saveProfileName}>
          <Text style={styles.buttonText}>Update Name</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 30 },
  profileBox: { width: '100%', backgroundColor: '#1e1e1e', padding: 20, borderRadius: 8 },
  label: { color: '#aaa', fontSize: 12, fontWeight: 'bold' },
  input: { backgroundColor: '#2a2a2a', color: '#fff', padding: 12, borderRadius: 6, marginVertical: 10 },
  button: { backgroundColor: '#0066cc', padding: 12, alignItems: 'center', borderRadius: 6 },
  buttonText: { color: '#fff', fontWeight: 'bold' }
});