import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, View } from 'react-native';

type RootStackParams = { Home: undefined; ProductDetail: { productId: number } };
const Stack = createNativeStackNavigator<RootStackParams>();
const Tabs = createBottomTabNavigator();

function Placeholder({ title }: { title: string }) {
  return <View style={styles.container}>
    <Text style={styles.title}>{title}</Text>
    <Text>Implement this screen as part of the assignment.</Text>
  </View>;
}
function ProductsScreen() { return <Placeholder title="Products" />; }
function FavoritesScreen() { return <Placeholder title="Favorites" />; }
function ProductDetailScreen() { return <Placeholder title="Product Detail" />; }
function HomeTabs() {
  return <Tabs.Navigator screenOptions={{ headerShown: false }}>
    <Tabs.Screen name="Products" component={ProductsScreen} />
    <Tabs.Screen name="Favorites" component={FavoritesScreen} />
  </Tabs.Navigator>;
}
export default function App() {
  return <NavigationContainer><Stack.Navigator>
    <Stack.Screen name="Home" component={HomeTabs} options={{ headerShown: false }} />
    <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'Product Detail' }} />
  </Stack.Navigator></NavigationContainer>;
}
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20, gap: 12 },
  title: { fontSize: 24, fontWeight: 'bold' },
});
