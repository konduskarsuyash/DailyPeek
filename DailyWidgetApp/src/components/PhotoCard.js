// src/components/PhotoCard.js
import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, fonts } from '../theme/colors';

export default function PhotoCard({ photo }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(photo.likes || 0);

  const handleLike = () => {
    if (liked) {
      setLiked(false);
      setLikeCount(likeCount - 1);
    } else {
      setLiked(true);
      setLikeCount(likeCount + 1);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{photo.user.charAt(0)}</Text>
          </View>
          <View>
            <Text style={styles.userName}>{photo.user}</Text>
            <Text style={styles.username}>{photo.username}</Text>
          </View>
        </View>
        <Text style={styles.timestamp}>{photo.timestamp}</Text>
      </View>

      <Image source={{ uri: photo.url }} style={styles.image} />

      <View style={styles.cardFooter}>
        <TouchableOpacity style={styles.likeButton} onPress={handleLike}>
          <Text style={styles.likeIcon}>{liked ? '❤️' : '🤍'}</Text>
          <Text style={styles.likeCount}>{likeCount}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 24,
    marginBottom: 20,
    backgroundColor: colors.surface,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    fontFamily: fonts.bold,
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    fontFamily: fonts.bold,
    marginBottom: 2,
  },
  username: {
    fontSize: 13,
    color: colors.textSecondary,
    fontFamily: fonts.regular,
  },
  timestamp: {
    fontSize: 12,
    color: colors.textTertiary,
    fontFamily: fonts.regular,
  },
  image: {
    width: '100%',
    height: 350,
    backgroundColor: colors.surfaceLight,
  },
  cardFooter: {
    padding: 16,
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  likeIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  likeCount: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    fontFamily: fonts.medium,
  },
});