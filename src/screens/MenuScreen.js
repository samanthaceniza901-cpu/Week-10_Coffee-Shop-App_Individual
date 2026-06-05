import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';

const COFFEE_DATA = [
  { id: '1', name: 'Americano', price: '₱120', description: 'Rich espresso shot pulled over hot water for a bold, clean finish.' },
  { id: '2', name: 'Latte', price: '₱140', description: 'Smooth espresso combined with perfectly texturized steamed milk.' },
  { id: '3', name: 'Cappuccino', price: '₱145', description: 'Classic equal parts espresso, hot milk, and thick foam layer.' },
  { id: '4', name: 'Iced Matcha Latte', price: '₱160', description: 'Premium stone-ground green tea whisked with cold milk over ice.' },
  { id: '5', name: 'Caramel Frappé', price: '₱175', description: 'Blended icy espresso beverage swirled with rich caramel syrup.' },
];

export default function MenuScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.itemCard}
      onPress={() => navigation.navigate('Coffee Details', { coffeeItem: item })}
    >
      <View>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemPrice}>{item.price}</Text>
      </View>
      <Text style={styles.arrow}>❯</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={COFFEE_DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listPadding}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  listPadding: { padding: 15 },
  itemCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 18, borderBottomWidth: 1, borderBottomColor: '#2a2a2a' },
  itemName: { fontSize: 18, fontWeight: '600', color: '#fff' },
  itemPrice: { fontSize: 14, color: '#d4af37', marginTop: 4 },
  arrow: { color: '#666', fontSize: 18 },
});