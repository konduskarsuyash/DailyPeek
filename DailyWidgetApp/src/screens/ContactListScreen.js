import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Linking,
  Alert,
  ActivityIndicator,
  Modal,
  Pressable,
} from 'react-native';
import * as Contacts from 'expo-contacts';
import { colors, fonts } from '../theme/colors';

export default function ContactListScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasPermission, setHasPermission] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      console.log('📱 Requesting contacts permission...');
      const { status } = await Contacts.requestPermissionsAsync();

      if (status !== 'granted') {
        console.log('❌ Permission denied');
        Alert.alert(
          'Permission Required',
          'Please grant contacts permission to invite friends to DailyPeek',
          [{ text: 'OK' }]
        );
        setLoading(false);
        return;
      }

      console.log('✅ Permission granted, loading contacts...');
      setHasPermission(true);

      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers, Contacts.Fields.Emails],
      });

      console.log(`📇 Loaded ${data.length} contacts`);

      // Clean and format contacts
      const cleanedContacts = data
        .filter((c) => c.phoneNumbers && c.phoneNumbers.length > 0)
        .map((c) => ({
          id: c.id,
          name: c.name || 'Unknown',
          phone: c.phoneNumbers[0]?.number || '',
          // For demo, randomly assign some as "on DailyPeek"
          isOnDailyPeek: Math.random() > 0.7,
        }))
        .sort((a, b) => a.name.localeCompare(b.name));

      setContacts(cleanedContacts);
      setFilteredContacts(cleanedContacts);
      setLoading(false);
      console.log(`✅ Formatted ${cleanedContacts.length} contacts with phone numbers`);
    } catch (error) {
      console.error('❌ Error loading contacts:', error);
      Alert.alert('Error', 'Failed to load contacts: ' + error.message);
      setLoading(false);
    }
  };

  const handleSearch = (text) => {
    setSearchQuery(text);
    if (text.trim() === '') {
      setFilteredContacts(contacts);
    } else {
      const filtered = contacts.filter((contact) =>
        contact.name.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredContacts(filtered);
    }
  };

  const handleAddPress = (contact) => {
    setSelectedContact(contact);
    setShowModal(true);
  };

  const sendWhatsAppMessage = (contact) => {
    const message = 'Hii';
    // Remove spaces and special characters from phone number
    const cleanPhone = contact.phone.replace(/\s+/g, '').replace(/[^\d+]/g, '');
    const url = `whatsapp://send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;

    console.log('📱 Opening WhatsApp:', url);

    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          setShowModal(false);
          return Linking.openURL(url);
        } else {
          Alert.alert('Error', 'WhatsApp is not installed on your device');
        }
      })
      .catch((err) => {
        console.error('WhatsApp error:', err);
        Alert.alert('Error', 'Failed to open WhatsApp');
      });
  };

  const sendSMS = (contact) => {
    const message = 'Hii';
    const cleanPhone = contact.phone.replace(/\s+/g, '').replace(/[^\d+]/g, '');
    const url = `sms:${cleanPhone}?body=${encodeURIComponent(message)}`;

    console.log('💬 Opening SMS:', url);

    Linking.openURL(url)
      .then(() => {
        setShowModal(false);
      })
      .catch((err) => {
        console.error('SMS error:', err);
        Alert.alert('Error', 'Failed to open SMS app');
      });
  };

  const renderContact = ({ item }) => (
    <View style={styles.contactCard}>
      <View style={styles.contactMain}>
        <View
          style={[
            styles.avatar,
            item.isOnDailyPeek ? styles.avatarActive : styles.avatarInactive,
          ]}
        >
          <Text style={styles.avatarText}>{item.name.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={styles.contactInfo}>
          <Text style={styles.contactName}>{item.name}</Text>
          <Text style={styles.contactPhone}>{item.phone}</Text>
          {item.isOnDailyPeek && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>On DailyPeek 👁️</Text>
            </View>
          )}
        </View>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => handleAddPress(item)}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderEmptyState = () => {
    if (!hasPermission) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🔒</Text>
          <Text style={styles.emptyText}>Permission Required</Text>
          <Text style={styles.emptySubtext}>
            Grant contacts permission to invite friends
          </Text>
          <TouchableOpacity style={styles.retryButton} onPress={loadContacts}>
            <Text style={styles.retryButtonText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>📭</Text>
        <Text style={styles.emptyText}>No Contacts Found</Text>
        <Text style={styles.emptySubtext}>
          No contacts with phone numbers available
        </Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading contacts...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Contacts</Text>
        <Text style={styles.subtitle}>
          {contacts.length} contact{contacts.length !== 1 ? 's' : ''} found
        </Text>
      </View>

      {contacts.length > 0 && (
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search contacts..."
            placeholderTextColor={colors.textTertiary}
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>
      )}

      <FlatList
        data={filteredContacts}
        renderItem={renderContact}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmptyState}
      />

      {/* Modal for WhatsApp/SMS options */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showModal}
        onRequestClose={() => setShowModal(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowModal(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>
              Send message to {selectedContact?.name}
            </Text>
            <Text style={styles.modalSubtitle}>Choose an option</Text>

            <TouchableOpacity
              style={[styles.modalButton, styles.whatsappButton]}
              onPress={() => sendWhatsAppMessage(selectedContact)}
            >
              <Text style={styles.modalButtonIcon}>💚</Text>
              <Text style={styles.modalButtonText}>WhatsApp</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.modalButton, styles.smsButton]}
              onPress={() => sendSMS(selectedContact)}
            >
              <Text style={styles.modalButtonIcon}>💬</Text>
              <Text style={styles.modalButtonText}>SMS</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setShowModal(false)}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: colors.textSecondary,
    fontSize: 16,
    marginTop: 16,
    fontFamily: fonts.regular,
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
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: 24,
    marginBottom: 16,
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.text,
    fontFamily: fonts.regular,
  },
  listContainer: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  contactCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  contactMain: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarActive: {
    backgroundColor: colors.primary,
  },
  avatarInactive: {
    backgroundColor: colors.surfaceLight,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    fontFamily: fonts.bold,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    fontFamily: fonts.bold,
    marginBottom: 4,
  },
  contactPhone: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    marginBottom: 4,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 4,
  },
  badgeText: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: '600',
    fontFamily: fonts.medium,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 24,
    color: colors.text,
    fontWeight: '700',
    fontFamily: fonts.bold,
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
  retryButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 20,
  },
  retryButtonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: fonts.bold,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 16,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    fontFamily: fonts.bold,
    marginBottom: 4,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    textAlign: 'center',
    marginBottom: 24,
  },
  modalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  whatsappButton: {
    backgroundColor: colors.whatsapp,
  },
  smsButton: {
    backgroundColor: colors.sms,
  },
  modalButtonIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  modalButtonText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    fontFamily: fonts.bold,
  },
  cancelButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: colors.textSecondary,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: fonts.medium,
  },
});