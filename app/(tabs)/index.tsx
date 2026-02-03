import { Image, StyleSheet, Platform, TouchableOpacity, View, Dimensions } from 'react-native';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import React from 'react';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.title}>Sticker Chat</ThemedText>
        <ThemedText style={styles.subtitle}>Express yourself with stickers & emojis</ThemedText>
      </View>

      <View style={styles.content}>
        <View style={styles.illustrationContainer}>
          <Ionicons name="chatbubbles-outline" size={80} color="#0a7ea4" />
          <View style={styles.floatingEmoji}>
            <ThemedText style={{ fontSize: 40 }}>😎</ThemedText>
          </View>
        </View>

        <Link href="/chat" asChild>
          <TouchableOpacity style={styles.card} activeOpacity={0.8}>
            <View style={styles.cardContent}>
              <View style={styles.iconContainer}>
                <Ionicons name="navigate-circle" size={42} color="#fff" />
              </View>
              <View style={styles.textContainer}>
                <ThemedText type="defaultSemiBold" style={styles.cardTitle}>Enter Chat Room</ThemedText>
                <ThemedText style={styles.cardSubtitle}>Demo the new Sticker Board</ThemedText>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#C7C7CC" />
            </View>
          </TouchableOpacity>
        </Link>

        <View style={styles.infoContainer}>
          <ThemedText style={styles.infoText}>
            Supported features:
          </ThemedText>
          <View style={styles.featureRow}>
            <FeatureBadge icon="images-outline" text="Stickers" />
            <FeatureBadge icon="Happy-outline" text="Emojis" />
            <FeatureBadge icon="text-outline" text="Text" />
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <ThemedText style={styles.footerText}>Built with Expo SDK 54</ThemedText>
      </View>
    </SafeAreaView>
  );
}

function FeatureBadge({ icon, text }: { icon: any, text: string }) {
  return (
    <View style={styles.badge}>
      <Ionicons name={icon} size={16} color="#0a7ea4" />
      <ThemedText style={styles.badgeText}>{text}</ThemedText>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0a7ea4',
  },
  subtitle: {
    fontSize: 16,
    color: '#6e6e73',
    marginTop: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustrationContainer: {
    marginBottom: 50,
    alignItems: 'center',
    justifyContent: 'center',
    height: 150,
    width: 150,
    backgroundColor: '#f0f9ff',
    borderRadius: 75,
  },
  floatingEmoji: {
    position: 'absolute',
    top: 0,
    right: 0,
    transform: [{ rotate: '15deg' }],
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5, // Android shadow
    padding: 20,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#0a7ea4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    color: '#000',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#8e8e93',
  },
  infoContainer: {
    width: '100%',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    color: '#8e8e93',
    marginBottom: 12,
  },
  featureRow: {
    flexDirection: 'row',
    gap: 12,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f9ff',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    gap: 6,
  },
  badgeText: {
    fontSize: 12,
    color: '#0a7ea4',
    fontWeight: '600',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    color: '#ccc',
    fontSize: 12,
  }
});
