// App.js
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

import { AuthProvider, useAuth } from './src/context/AuthContext';
import SplashScreen from './src/screens/SplashScreen';
import AuthScreen from './src/screens/AuthScreen';
import HomeScreen from './src/screens/HomeScreen';
import UploadScreen from './src/screens/UploadScreen';
import FeedScreen from './src/screens/FeedScreen';
import ContactListScreen from './src/screens/ContactListScreen';
import { colors, fonts } from './src/theme/colors';

const Stack = createStackNavigator();

function AppNavigator() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: colors.background },
      }}
    >
      {/* Always define all screens, just change initial route */}
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Auth" component={AuthScreen} />
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: true,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          title: 'DailyPeek',
          headerTitleStyle: {
            fontFamily: fonts.bold,
          },
          headerLeft: null, // Disable back button
        }}
      />
      <Stack.Screen
        name="Upload"
        component={UploadScreen}
        options={{
          headerShown: true,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          title: 'Upload Photo',
          headerTitleStyle: {
            fontFamily: fonts.bold,
          },
        }}
      />
      <Stack.Screen
        name="Feed"
        component={FeedScreen}
        options={{
          headerShown: true,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          title: 'Feed',
          headerTitleStyle: {
            fontFamily: fonts.bold,
          },
        }}
      />
      <Stack.Screen
        name="Contacts"
        component={ContactListScreen}
        options={{
          headerShown: true,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          title: 'Contacts',
          headerTitleStyle: {
            fontFamily: fonts.bold,
          },
        }}
      />
    </Stack.Navigator>
  );
}

function RootNavigator() {
  const { isAuthenticated, loading } = useAuth();
  const navigationRef = React.useRef();

  // Navigate to appropriate screen based on auth state
  useEffect(() => {
    if (!loading && navigationRef.current) {
      if (isAuthenticated) {
        navigationRef.current.navigate('Home');
      }
    }
  }, [isAuthenticated, loading]);

  return (
    <NavigationContainer ref={navigationRef}>
      <AppNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <StatusBar style="light" backgroundColor={colors.background} />
      <RootNavigator />
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
});