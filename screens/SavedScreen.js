import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PropertyCard from '../components/PropertyCard';
import { useNavigation } from '@react-navigation/native';

const SaveScreen = () => {
  const [savedItems, setSavedItems] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const loadSavedItems = async () => {
      try {
        const savedItems = JSON.parse(await AsyncStorage.getItem('savedItems')) || [];
        setSavedItems(savedItems);
      } catch (error) {
        console.error('Error loading saved items', error);
      }
    };

    const focusListener = navigation.addListener('focus', () => {
      loadSavedItems();
    });

    loadSavedItems();

    return focusListener;
  }, [navigation]);

  const renderItem = ({ item }) => (
    <PropertyCard 
      key={item.id}  // Ensure each item has a unique key
      rooms={item.rooms}
      children={item.children}
      property={item}
      adults={item.adults}
      selectedDates={item.selectedDates}
      availableRooms={item.availableRooms}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={savedItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}  // Use keyExtractor to ensure unique keys
      />
    </View>
  );
};

export default SaveScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
