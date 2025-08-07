import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { auth } from "../firebase";
import { signOut } from 'firebase/auth';
import { useNavigation } from '@react-navigation/native';

const ProfileScreen = () => {
  const [email, setEmail] = useState("");
  
  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setEmail(user.email);
    }
  }, []);

  const navigation = useNavigation();
  
  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        navigation.replace('Login');
        // Sign-out successful.
        console.log('User signed out!');
      })
      .catch((error) => {
        // An error happened.
        console.error('Sign-out error: ', error);
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>Welcome, {email}</Text>
      <Text style={styles.DesText}>The perfect house for a special trip
      Explore dreamy vacation homes around the world</Text>
      <Button title="Sign Out" onPress={handleSignOut} />
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 40, // or any other desired size
    textAlign: 'center',
    marginBottom: 40, // space below the text
  },
  DesText: {
    fontSize: 24, // or any other desired size
    textAlign: 'center',
    marginBottom: 40, // space below the text
    color:'gray'
  },
});
