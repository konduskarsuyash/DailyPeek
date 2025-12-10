// src/screens/FeedScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import PhotoCard from '../components/PhotoCard';
import { colors, fonts } from '../theme/colors';

const mockFeed = [
  {
    id: '1',
    user: 'Amit Kumar',
    username: '@amitkumar',
    url: 'https://picsum.photos/400/400',
    timestamp: '2 hours ago',
    likes: 12,
  },
  {
    id: '2',
    user: 'Riya Sharma',
    username: '@riyasharma',
    url: 'https://picsum.photos/401/401',
    timestamp: '4 hours ago',
    likes: 24,
  },
  {
    id: '3',
    user: 'Karan Verma',
    username: '@karanv',
    url: 'https://picsum.photos/402/402',
    timestamp: '5 hours ago',
    likes: 8,
  },
  {
    id: '4',
    user: 'Rahul Mehta',
    username: '@rahulm',
    url: 'https://picsum.photos/403/403',
    timestamp: '7 hours ago',
    likes: 15,
  },
];

export default function FeedScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [feed, setFeed] = useState(mockFeed);

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>Today's Feed</Text>
      <Text style={styles.subtitle}>Latest moments from your friends</Text>
      <View style={styles.dateCard}>
        <Text style={styles.dateEmoji}>📅</Text>
        <Text style={styles.dateText}>
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          })}
        </Text>
      </View>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📱</Text>
      <Text style={styles.emptyText}>No photos yet today</Text>
      <Text style={styles.emptySubtext}>
        Be the first to share your daily moment!
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={feed}
        renderItem={({ item }) => <PhotoCard photo={item} />}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
    fontFamily: fonts.black,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    marginBottom: 16,
  },
  dateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: colors.border,
  },
  dateEmoji: {
    fontSize: 18,
    marginRight: 8,
  },
  dateText: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '600',
    fontFamily: fonts.medium,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    fontFamily: fonts.bold,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    textAlign: 'center',
  },
});