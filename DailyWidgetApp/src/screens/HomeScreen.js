// src/screens/HomeScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Platform,
} from 'react-native';
import { colors, fonts } from '../theme/colors';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const features = [
    {
      id: '1',
      icon: '📸',
      title: 'Upload Photo',
      description: 'Share your daily moment',
      color: colors.primary,
      screen: 'Upload',
    },
    {
      id: '2',
      icon: '📱',
      title: 'Daily Feed',
      description: "See friends' photos",
      color: colors.accent,
      screen: 'Feed',
    },
    {
      id: '3',
      icon: '👥',
      title: 'Contacts',
      description: 'Invite friends to DailyPeek',
      color: colors.success,
      screen: 'Contacts',
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>👁️</Text>
        </View>
        <Text style={styles.welcomeText}>Welcome to</Text>
        <Text style={styles.appName}>DailyPeek</Text>
        <Text style={styles.tagline}>Your daily moment, shared.</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Photos Shared</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Friends</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Days Streak</Text>
        </View>
      </View>

      <View style={styles.featuresContainer}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        {features.map((feature) => (
          <TouchableOpacity
            key={feature.id}
            style={styles.featureCard}
            onPress={() => navigation.navigate(feature.screen)}
            activeOpacity={0.7}
          >
            <View style={[styles.featureIcon, { backgroundColor: feature.color + '20' }]}>
              <Text style={styles.featureEmoji}>{feature.icon}</Text>
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>{feature.description}</Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>📱 Widget-First Experience</Text>
        <Text style={styles.infoText}>
          DailyPeek is designed for your home screen widget. The app manages uploads and
          syncing, while your widget displays daily moments from friends.
        </Text>
      </View>

      {__DEV__ && (
        <View style={styles.debugContainer}>
          <Text style={[styles.debugTitle, { fontFamily: fonts.regular }]}>
            Font Debug (Regular): {fonts.regular}
          </Text>
          <Text style={[styles.debugTitle, { fontFamily: fonts.medium }]}>
            Font Debug (Medium): {fonts.medium}
          </Text>
          <Text style={[styles.debugTitle, { fontFamily: fonts.bold }]}>
            Font Debug (Bold): {fonts.bold}
          </Text>
          <Text style={[styles.debugTitle, { fontFamily: fonts.black }]}>
            Font Debug (Black): {fonts.black}
          </Text>
          <Text style={styles.debugText}>Platform: {Platform.OS}</Text>
          <Text style={styles.debugText}>
            If fonts don't look different, there's a loading issue ⚠️
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 32,
    paddingHorizontal: 24,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  logo: {
    fontSize: 40,
  },
  welcomeText: {
    fontSize: 16,
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    marginBottom: 4,
  },
  appName: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.text,
    fontFamily: fonts.black,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: colors.textSecondary,
    fontFamily: fonts.regular,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 32,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.primary,
    fontFamily: fonts.black,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    textAlign: 'center',
  },
  featuresContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    fontFamily: fonts.bold,
    marginBottom: 16,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureEmoji: {
    fontSize: 28,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    fontFamily: fonts.bold,
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: fonts.regular,
  },
  arrow: {
    fontSize: 24,
    color: colors.textTertiary,
    marginLeft: 8,
  },
  infoCard: {
    marginHorizontal: 24,
    marginBottom: 40,
    backgroundColor: colors.primary + '15',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.primary + '30',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    fontFamily: fonts.bold,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    lineHeight: 20,
  },
  debugContainer: {
    marginHorizontal: 24,
    marginBottom: 24,
    backgroundColor: colors.accent + '20',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  debugTitle: {
    fontSize: 16,
    color: colors.text,
    marginBottom: 8,
  },
  debugText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
});