import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import OrdersScreen from '../screens/OrdersScreen';
import MenuScreen from '../screens/MenuScreen';
import DetailScreen from '../screens/DetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MenuStack() {
  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerStyle: { backgroundColor: '#1e1e1e' }, 
        headerTintColor: '#fff', 
        headerTitleStyle: { fontWeight: 'bold' } 
      }}
    >
      <Stack.Screen name="Coffee Shop Menu" component={MenuScreen} />
      <Stack.Screen name="Coffee Details" component={DetailScreen} />
    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <Tab.Navigator 
      screenOptions={{ 
        headerStyle: { backgroundColor: '#1e1e1e' }, 
        headerTintColor: '#fff', 
        tabBarActiveTintColor: '#d4af37', 
        tabBarInactiveTintColor: '#888', 
        tabBarStyle: { backgroundColor: '#1e1e1e', borderTopColor: '#2a2a2a' } 
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Menu" component={MenuStack} options={{ headerShown: false }} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
    </Tab.Navigator>
  );
}