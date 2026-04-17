import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([
    { id: '1', username: 'user1', content: 'Post 1', liked: false, comments: ['Nice!'] },
    { id: '2', username: 'user2', content: 'Post 2', liked: false, comments: ['Cool'] },
    // Add more dummy posts
  ]);
  const [loading, setLoading] = useState(false);

  const toggleLike = (id) => {
    setPosts(posts.map(post => post.id === id ? { ...post, liked: !post.liked } : post));
  };

  const onRefresh = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1000);
  };

  const renderPost = ({ item }) => (
    <View style={styles.post}>
      <Text style={styles.username}>{item.username}</Text>
      <Text style={styles.content}>{item.content}</Text>
      <TouchableOpacity onPress={() => toggleLike(item.id)}>
        <Text style={styles.like}>{item.liked ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>
      <Text style={styles.comments}>Comments: {item.comments.join(', ')}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.cameraButton} onPress={() => navigation.navigate('Camera')}>
        <Text style={styles.cameraText}>📷</Text>
      </TouchableOpacity>
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={item => item.id}
        refreshing={loading}
        onRefresh={onRefresh}
        ListHeaderComponent={loading && <ActivityIndicator size="large" color="#3897f0" />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  cameraButton: { position: 'absolute', top: 50, right: 20, zIndex: 1 },
  cameraText: { fontSize: 30 },
  post: { backgroundColor: '#111', padding: 10, margin: 10, borderRadius: 10 },
  username: { color: '#fff', fontWeight: 'bold' },
  content: { color: '#fff', marginVertical: 5 },
  like: { fontSize: 20 },
  comments: { color: '#aaa' }
});