import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function ExploreScreen() {
  const router = useRouter();
  const [contacts, setContacts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        const usersWithAvatars = data.map((user, index) => ({
          ...user,
          avatar: `https://randomuser.me/api/portraits/${index % 2 === 0 ? 'men' : 'women'}/${index + 10}.jpg`
        }));
        setContacts(usersWithAvatars);
        setFiltered(usersWithAvatars);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (text) => {
    setQuery(text);
    if (!text) return setFiltered(contacts);
    const lower = text.toLowerCase();
    setFiltered(
      contacts.filter(
        (user) =>
          user.name.toLowerCase().includes(lower) ||
          user.email.toLowerCase().includes(lower)
      )
    );
  };

  const openUserDetails = (user) => {
    router.push({
      pathname: `/user/${user.id}`,
      params: { user: JSON.stringify(user) }, // Pass the user data
    });
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <Icon name="group" size={30} color="#007AFF" />
        <ThemedText type="title" style={[styles.title, { fontFamily: Fonts.rounded }]}>
          Friend List
        </ThemedText>
      </View>

      <View style={styles.searchContainer}>
        <Icon name="search" size={22} color="#999" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or email..."
          value={query}
          onChangeText={handleSearch}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => openUserDetails(item)}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <ThemedText type="defaultSemiBold" style={styles.name}>{item.name}</ThemedText>
              <ThemedText style={styles.email}>{item.email}</ThemedText>
            </View>
            <Icon name="chevron-right" size={24} color="#888" />
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={{ paddingBottom: 50 }}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 50,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    padding: 8,
    fontSize: 16,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  name: {
    fontSize: 16,
  },
  email: {
    fontSize: 14,
    opacity: 0.7,
  },
  separator: {
    height: 1,
    backgroundColor: '#e0e0e0',
    opacity: 0.4,
  },
});
