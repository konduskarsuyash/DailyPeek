// src/screens/UploadScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { colors, fonts } from '../theme/colors';

export default function UploadScreen({ navigation }) {
  const [photo, setPhoto] = useState(null);
  const [uploading, setUploading] = useState(false);

  const selectPhoto = async () => {
    console.log('📱 Requesting gallery permission...');
    
    // Request permission
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    console.log('🖼️ Gallery permission status:', status);
    
    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Please grant photo library permission to select photos.',
        [{ text: 'OK' }]
      );
      return;
    }

    console.log('📱 Opening gallery...');
    
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      console.log('Gallery result:', result);

      if (!result.canceled && result.assets && result.assets.length > 0) {
        console.log('✅ Photo selected:', result.assets[0].uri);
        setPhoto(result.assets[0]);
      } else {
        console.log('User cancelled image picker');
      }
    } catch (error) {
      console.error('❌ Gallery error:', error);
      Alert.alert('Error', 'Failed to open gallery: ' + error.message);
    }
  };

  const clickPhoto = async () => {
    console.log('📷 Requesting camera permission...');
    
    // Request permission
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    console.log('📷 Camera permission status:', status);
    
    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Please grant camera permission to take photos.',
        [{ text: 'OK' }]
      );
      return;
    }

    console.log('📷 Opening camera...');
    
    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      console.log('Camera result:', result);

      if (!result.canceled && result.assets && result.assets.length > 0) {
        console.log('✅ Photo taken:', result.assets[0].uri);
        setPhoto(result.assets[0]);
      } else {
        console.log('User cancelled camera');
      }
    } catch (error) {
      console.error('❌ Camera error:', error);
      Alert.alert('Error', 'Failed to open camera: ' + error.message);
    }
  };

  const uploadPhoto = () => {
    setUploading(true);
    // Simulate upload
    setTimeout(() => {
      setUploading(false);
      Alert.alert(
        'Success! 🎉',
        'Your photo has been uploaded! (UI only - no backend yet)',
        [
          {
            text: 'OK',
            onPress: () => {
              setPhoto(null);
              navigation.goBack();
            },
          },
        ]
      );
    }, 1500);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Today's Moment</Text>
        <Text style={styles.subtitle}>Share what you're up to today</Text>
      </View>

      {!photo ? (
        <View style={styles.uploadContainer}>
          <View style={styles.placeholderBox}>
            <Text style={styles.placeholderIcon}>📸</Text>
            <Text style={styles.placeholderText}>No photo selected</Text>
            <Text style={styles.placeholderSubtext}>
              Take a photo or choose from gallery
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.primaryButton} onPress={clickPhoto}>
              <Text style={styles.primaryButtonIcon}>📷</Text>
              <Text style={styles.primaryButtonText}>Take Photo</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryButton} onPress={selectPhoto}>
              <Text style={styles.secondaryButtonIcon}>🖼️</Text>
              <Text style={styles.secondaryButtonText}>Choose from Gallery</Text>
            </TouchableOpacity>
          </View>

          {__DEV__ && (
            <View style={styles.debugBox}>
              <Text style={styles.debugText}>
                🔍 Debug: Using expo-image-picker. Check console logs.
              </Text>
            </View>
          )}
        </View>
      ) : (
        <View style={styles.previewContainer}>
          <View style={styles.imageContainer}>
            <Image source={{ uri: photo.uri }} style={styles.previewImage} />
          </View>

          <View style={styles.actionContainer}>
            <TouchableOpacity
              style={styles.changeButton}
              onPress={() => setPhoto(null)}
            >
              <Text style={styles.changeButtonText}>Change Photo</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.uploadButton, uploading && styles.uploadButtonDisabled]}
              onPress={uploadPhoto}
              disabled={uploading}
            >
              <Text style={styles.uploadButtonText}>
                {uploading ? 'Uploading...' : 'Upload Photo 🚀'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              💡 This photo will be visible to all your friends on their widget
            </Text>
          </View>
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
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
    fontFamily: fonts.black,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    fontFamily: fonts.regular,
  },
  uploadContainer: {
    paddingHorizontal: 24,
  },
  placeholderBox: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 48,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
    marginBottom: 24,
  },
  placeholderIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  placeholderText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    fontFamily: fonts.bold,
    marginBottom: 8,
  },
  placeholderSubtext: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    textAlign: 'center',
  },
  buttonContainer: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryButtonIcon: {
    fontSize: 20,
  },
  primaryButtonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: fonts.bold,
  },
  secondaryButton: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  secondaryButtonIcon: {
    fontSize: 20,
  },
  secondaryButtonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: fonts.bold,
  },
  debugBox: {
    marginTop: 20,
    backgroundColor: colors.accent + '20',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  debugText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontFamily: fonts.regular,
    textAlign: 'center',
  },
  previewContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  imageContainer: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  previewImage: {
    width: '100%',
    height: 400,
    resizeMode: 'cover',
  },
  actionContainer: {
    gap: 12,
    marginBottom: 16,
  },
  changeButton: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  changeButtonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: fonts.medium,
  },
  uploadButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  uploadButtonDisabled: {
    backgroundColor: colors.primaryDark,
    opacity: 0.6,
  },
  uploadButtonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: fonts.bold,
  },
  infoBox: {
    backgroundColor: colors.primary + '15',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.primary + '30',
  },
  infoText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    lineHeight: 20,
    textAlign: 'center',
  },
});