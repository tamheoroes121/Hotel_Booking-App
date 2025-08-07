import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState, useEffect } from "react";
import { AntDesign } from "@expo/vector-icons";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';

const PropertyCard = ({
  rooms,
  children,
  property,
  adults,
  selectedDates,
  availableRooms,
}) => {
  const { width, height } = Dimensions.get("window");
  const navigation = useNavigation();
  const [isHeartFilled, setIsHeartFilled] = useState(false);

  useEffect(() => {
    const checkIfSaved = async () => {
      try {
        const savedItems = JSON.parse(await AsyncStorage.getItem('savedItems')) || [];
        const isSaved = savedItems.some(savedItem => savedItem.id === property.id);
        setIsHeartFilled(isSaved);
      } catch (error) {
        console.error('Error checking saved items', error);
      }
    };

    checkIfSaved();
  }, [property]);

  const toggleHeart = async () => {
    setIsHeartFilled(!isHeartFilled);
    if (!isHeartFilled) {
      await saveItem(property);
    } else {
      await removeItem(property);
    }
  };

  const saveItem = async (item) => {
    try {
      const savedItems = JSON.parse(await AsyncStorage.getItem('savedItems')) || [];
      savedItems.push(item);
      await AsyncStorage.setItem('savedItems', JSON.stringify(savedItems));
    } catch (error) {
      console.error('Error saving item', error);
    }
  };

  const removeItem = async (item) => {
    try {
      let savedItems = JSON.parse(await AsyncStorage.getItem('savedItems')) || [];
      savedItems = savedItems.filter(savedItem => savedItem.id !== item.id);
      await AsyncStorage.setItem('savedItems', JSON.stringify(savedItems));
    } catch (error) {
      console.error('Error removing item', error);
    }
  };

  return (
    <View>
      <Pressable
        onPress={() => navigation.navigate("Info", {
          name: property.name,
          rating: property.rating,
          oldPrice: property.oldPrice,
          newPrice: property.newPrice,
          photos: property.photos,
          availableRooms: property.rooms,
          adults: adults,
          children: children,
          rooms: rooms,
          selectedDates: selectedDates,
        })}
        style={{ margin: 15, flexDirection: "row", backgroundColor: "white" }}
      >
        <View>
          <Image
            style={{ height: height / 4, width: width - 280 }}
            source={{ uri: property.image }}
          />
        </View>

        <View style={{ padding: 10 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text style={{ width: 200 }}>{property.name}</Text>
            <Pressable onPress={toggleHeart}>
              <AntDesign
                name={isHeartFilled ? "heart" : "hearto"}
                size={24}
                color="red"
              />
            </Pressable>
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 6,
              marginTop: 7,
            }}
          >
            <MaterialIcons name="stars" size={24} color="green" />
            <Text>{property.rating}</Text>
            <View
              style={{
                backgroundColor: "#6CB4EE",
                paddingVertical: 3,
                borderRadius: 5,
                width: 100,
              }}
            >
              <Text
                style={{ textAlign: "center", color: "white", fontSize: 15 }}
              >
                Genius Level
              </Text>
            </View>
          </View>

          <Text
            style={{
              width: 210,
              marginTop: 6,
              color: "gray",
              fontWeight: "bold",
            }}
          >
            {property.address.length > 50
              ? property.address.substr(0, 50)
              : property.address}
          </Text>

          <Text style={{ marginTop: 4, fontSize: 15, fontWeight: "500" }}>
            Price for 1 Night and {adults} adults
          </Text>
          <View
            style={{
              marginTop: 5,
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Text
              style={{
                color: "red",
                fontSize: 18,
                textDecorationLine: "line-through",
              }}
            >
              {property.oldPrice * adults}
            </Text>
            <Text style={{ fontSize: 18 }}>
              Rs {property.newPrice * adults}
            </Text>
          </View>

          <View style={{ marginTop: 6 }}>
            <Text style={{ fontSize: 16, color: "gray" }}>Deluxe Room</Text>
            <Text style={{ fontSize: 16, color: "gray" }}>
              Hotel Room : 1 bed
            </Text>
          </View>

          <View
            style={{
              backgroundColor: "#6082B6",
              paddingVertical: 2,
              marginTop: 2,
              borderRadius: 5,
              width: 150,
              paddingHorizontal: 3,
            }}
          >
            <Text style={{ textAlign: "center", color: "white" }}>Limited Time deal</Text>
          </View>
        </View>
      </Pressable>
    </View>
  );
};

export default PropertyCard;

const styles = StyleSheet.create({});
