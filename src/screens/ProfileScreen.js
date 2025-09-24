import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';

export default function ProfileScreen() {
  const { data } = useSelector((state) => state.user);

  if (!data) {
    return (
      <View style={styles.center}>
        <Text>No user data available.</Text>
      </View>
    );
  }

  return (
    <View style={styles.center}>
      <Text style={styles.title}>Profile</Text>
      <Text>Name: {data.name}</Text>
      <Text>Username: {data.username}</Text>
      <Text>Email: {data.email}</Text>
      <Text>Phone: {data.phone}</Text>
      <Text>Website: {data.website}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
});
