import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { normalize, normalizeFont } from '../utils/responsive';
import { ArrowBackIcon, SettingsIcon, BellIcon, LockIcon, UserIcon, InfoIcon, MoonIcon } from '../components/Icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const navigation = useNavigation();
  const theme = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    try {
      const notifications = await AsyncStorage.getItem('notificationsEnabled');
      if (notifications !== null) {
        setNotificationsEnabled(JSON.parse(notifications));
      }
      setLoading(false);
    } catch (error) {
      console.error('Error loading preferences:', error);
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const toggleNotifications = async (value) => {
    setNotificationsEnabled(value);
    try {
      await AsyncStorage.setItem('notificationsEnabled', JSON.stringify(value));
    } catch (error) {
      console.error('Error saving notification preference:', error);
    }
  };

  const toggleDarkMode = async (value) => {
    // Use ThemeContext's setDarkMode method which handles both state and storage
    theme.setDarkMode(value);
  };

  const SettingItem = ({ icon, title, subtitle, onPress, rightComponent, showArrow = true }) => (
    <TouchableOpacity
      style={[styles.settingItem, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress}
    >
      <View style={[styles.settingIconContainer, { backgroundColor: theme.colors.primary + '15' }]}>
        {icon}
      </View>
      <View style={styles.settingContent}>
        <Text style={[styles.settingTitle, { color: theme.colors.text }]}>{title}</Text>
        {subtitle && (
          <Text style={[styles.settingSubtitle, { color: theme.colors.textSecondary }]}>
            {subtitle}
          </Text>
        )}
      </View>
      {rightComponent || (showArrow && onPress && (
        <Text style={[styles.settingArrow, { color: theme.colors.textSecondary }]}>›</Text>
      ))}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Enhanced Gradient Header */}
      <LinearGradient
        colors={[theme.colors.deepForest, theme.colors.primary, theme.colors.gradientLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <TouchableOpacity
          onPress={handleBack}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <View style={styles.backButtonContainer}>
            <ArrowBackIcon size={24} color="#FFFFFF" />
          </View>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>
        <View style={styles.placeholder} />
      </LinearGradient>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Notifications</Text>
          <SettingItem
            icon={<BellIcon size={22} color={theme.colors.primary} filled={true} />}
            title="Push Notifications"
            subtitle="Receive notifications about activities and messages"
            rightComponent={
              <Switch
                value={notificationsEnabled}
                onValueChange={toggleNotifications}
                trackColor={{ false: '#E2E8F0', true: theme.colors.primary }}
                thumbColor="#FFFFFF"
              />
            }
            showArrow={false}
          />
        </View>

        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Appearance</Text>
          <SettingItem
            icon={<MoonIcon size={22} color={theme.colors.primary} filled={true} />}
            title="Dark Mode"
            subtitle="Switch to dark theme"
            rightComponent={
              <Switch
                value={theme.isDarkMode}
                onValueChange={toggleDarkMode}
                trackColor={{ false: theme.isDarkMode ? '#475569' : '#E2E8F0', true: theme.colors.primary }}
                thumbColor="#FFFFFF"
              />
            }
            showArrow={false}
          />
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Account</Text>
          <SettingItem
            icon={<UserIcon size={22} color={theme.colors.primary} filled={true} />}
            title="Edit Profile"
            subtitle="Update your profile information"
            onPress={() => {
              // Navigate to edit profile screen when implemented
              console.log('Edit Profile');
            }}
          />
          <SettingItem
            icon={<LockIcon size={22} color={theme.colors.primary} filled={true} />}
            title="Privacy & Security"
            subtitle="Manage your privacy settings"
            onPress={() => {
              // Navigate to privacy screen when implemented
              console.log('Privacy & Security');
            }}
          />
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>About</Text>
          <SettingItem
            icon={<InfoIcon size={22} color={theme.colors.primary} filled={true} />}
            title="App Version"
            subtitle="1.0.0"
            showArrow={false}
          />
          <SettingItem
            icon={<SettingsIcon size={22} color={theme.colors.primary} filled={true} />}
            title="Terms of Service"
            onPress={() => {
              // Navigate to terms screen when implemented
              console.log('Terms of Service');
            }}
          />
          <SettingItem
            icon={<SettingsIcon size={22} color={theme.colors.primary} filled={true} />}
            title="Privacy Policy"
            onPress={() => {
              // Navigate to privacy policy screen when implemented
              console.log('Privacy Policy');
            }}
          />
        </View>

        {/* Sign Out Section */}
        <View style={styles.section}>
          <TouchableOpacity
            style={[styles.signOutButton, { backgroundColor: theme.colors.safetyRed }]}
            onPress={() => {
              // Handle sign out
              console.log('Sign Out');
            }}
            activeOpacity={0.8}
          >
            <Text style={styles.signOutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: normalize(52),
    paddingBottom: normalize(24),
    paddingHorizontal: normalize(20),
    borderBottomLeftRadius: normalize(28),
    borderBottomRightRadius: normalize(28),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.25,
    shadowRadius: normalize(12),
    elevation: 12,
    overflow: 'hidden',
    minHeight: normalize(100),
  },
  backButton: {
    width: normalize(44),
    height: normalize(44),
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonContainer: {
    width: normalize(40),
    height: normalize(40),
    borderRadius: normalize(20),
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: normalize(1),
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: normalizeFont(24),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  placeholder: {
    width: normalize(44),
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: normalize(20),
    paddingBottom: normalize(100),
  },
  section: {
    marginBottom: normalize(32),
  },
  sectionTitle: {
    fontSize: normalizeFont(16),
    fontWeight: '800',
    marginBottom: normalize(16),
    letterSpacing: -0.3,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: normalize(18),
    borderRadius: normalize(16),
    marginBottom: normalize(12),
    borderWidth: normalize(1.5),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.08,
    shadowRadius: normalize(8),
    elevation: 3,
  },
  settingIconContainer: {
    width: normalize(48),
    height: normalize(48),
    borderRadius: normalize(14),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: normalize(16),
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: normalizeFont(16),
    fontWeight: '700',
    marginBottom: normalize(4),
    letterSpacing: -0.2,
  },
  settingSubtitle: {
    fontSize: normalizeFont(13),
    fontWeight: '500',
    letterSpacing: -0.1,
  },
  settingArrow: {
    fontSize: normalizeFont(24),
    fontWeight: '300',
    marginLeft: normalize(8),
  },
  signOutButton: {
    paddingVertical: normalize(18),
    borderRadius: normalize(16),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.3,
    shadowRadius: normalize(8),
    elevation: 6,
  },
  signOutText: {
    fontSize: normalizeFont(17),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
});

