import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function ProfileScreen() {
  const posts = Array.from({ length: 9 }, (_, i) => ({ id: i.toString(), image: `Post ${i + 1}` }));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <FlatList
        data={posts}
        numColumns={3}
        renderItem={({ item }) => (
          <View style={styles.post}>
            <Text style={styles.postText}>{item.image}</Text>
          </View>
        )}
        keyExtractor={item => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 10 },
  title: { color: '#fff', fontSize: 24, textAlign: 'center', marginBottom: 20 },
  post: { flex: 1, margin: 2, height: 100, backgroundColor: '#333', justifyContent: 'center', alignItems: 'center', borderRadius: 10 },
  postText: { color: '#fff' }
});