import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { normalize, normalizeFont } from '../utils/responsive';
import { ArrowBackIcon, MessageIcon, CelebrationIcon, TelegramIcon, WhatsAppIcon, InfoIcon } from '../components/Icons';
import InfoDialog from '../components/InfoDialog';

/**
 * Phase 4: Community Infrastructure
 * Welcome screen with clear next steps (joining Telegram/WhatsApp links) (Fixing P3-13)
 */
export default function CommunityWelcomeScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const theme = useTheme();
  const community = route.params?.community;
  const [infoDialogVisible, setInfoDialogVisible] = useState({ visible: false, title: '', message: '', type: 'default' });

  if (!community) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text style={{ color: theme.colors.text }}>Community not found</Text>
      </SafeAreaView>
    );
  }

  const getCategoryColor = (category) => {
    // All categories use blue to match app theme
    return theme.colors.primary;
  };

  const handleSocialLink = async (url, platform) => {
    if (!url) {
      setInfoDialogVisible({
        visible: true,
        title: 'No Link Available',
        message: `This community doesn't have a ${platform} group yet.`,
        type: 'default',
      });
      return;
    }

    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      setInfoDialogVisible({
        visible: true,
        title: 'Error',
        message: `Cannot open ${platform} link`,
        type: 'error',
      });
    }
  };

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
          onPress={() => navigation.navigate('CommunitiesList')}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <View style={styles.backButtonContainer}>
            <ArrowBackIcon size={24} color="#FFFFFF" />
          </View>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Welcome!</Text>
        </View>
        <View style={styles.placeholder} />
      </LinearGradient>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Enhanced Success Section */}
        <View style={styles.successContainer}>
          <LinearGradient
            colors={[theme.colors.success + '20', theme.colors.success + '05']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.successIconGradient}
          >
            <CelebrationIcon size={72} color={theme.colors.success} />
          </LinearGradient>
          <Text style={[styles.successTitle, { color: theme.colors.text }]}>
            Welcome to {community.name}!
          </Text>
          <Text style={[styles.successSubtitle, { color: theme.colors.textSecondary }]}>
            You've successfully joined the community
          </Text>
        </View>

        {/* Next Steps */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Next Steps
          </Text>
          <Text style={[styles.sectionText, { color: theme.colors.textSecondary }]}>
            Join the community's social groups to stay connected and get updates about events and activities.
          </Text>
        </View>

        {/* Enhanced Social Links (Fixing P3-13) */}
        <View style={styles.socialLinksContainer}>
          {community.socialLinks.telegram && (
            <LinearGradient
              colors={[theme.colors.primary, theme.colors.deepForest]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.socialButtonGradient}
            >
              <TouchableOpacity
                onPress={() => handleSocialLink(community.socialLinks.telegram, 'Telegram')}
                activeOpacity={0.8}
                style={styles.socialButton}
              >
                <Text style={styles.socialButtonText}>Join Telegram Group</Text>
              </TouchableOpacity>
            </LinearGradient>
          )}

          {community.socialLinks.whatsapp && (
            <LinearGradient
              colors={[theme.colors.success, theme.colors.success + 'DD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.socialButtonGradient, styles.socialButtonMargin]}
            >
              <TouchableOpacity
                onPress={() => handleSocialLink(community.socialLinks.whatsapp, 'WhatsApp')}
                activeOpacity={0.8}
                style={styles.socialButton}
              >
                <WhatsAppIcon size={24} color="#FFFFFF" />
                <Text style={styles.socialButtonText}>Join WhatsApp Group</Text>
              </TouchableOpacity>
            </LinearGradient>
          )}

          {!community.socialLinks.telegram && !community.socialLinks.whatsapp && (
            <View style={[styles.noLinksContainer, { backgroundColor: "#FFFFFF", borderColor: theme.colors.border }]}>
              <Text style={[styles.noLinksText, { color: theme.colors.textSecondary }]}>
                Social links will be available soon
              </Text>
            </View>
          )}
        </View>

        {/* Enhanced Info Box */}
        <LinearGradient
          colors={[theme.colors.primary + '10', theme.colors.primary + '05']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.infoBoxGradient}
        >
          <View style={[styles.infoBox, { backgroundColor: 'transparent', borderColor: theme.colors.primary + '20' }]}>
            <View style={[styles.infoIconContainer, { backgroundColor: theme.colors.primary + '20' }]}>
              <InfoIcon size={20} color={theme.colors.primary} />
            </View>
            <Text style={[styles.infoText, { color: theme.colors.textSecondary }]}>
              You can always find community links in the Community Details page
            </Text>
          </View>
        </LinearGradient>
      </ScrollView>

      {/* Enhanced Footer Actions */}
      <View style={[styles.footer, { borderTopColor: theme.colors.border, backgroundColor: theme.colors.surface }]}>
        <View style={styles.footerButtonsContainer}>
          {/* Open Community Chat Button */}
          <LinearGradient
            colors={[getCategoryColor(community.category), theme.colors.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.chatButtonGradient}
          >
            <TouchableOpacity
              onPress={() => navigation.navigate('CommunityChat', { community })}
              activeOpacity={0.8}
              style={styles.chatButton}
            >
              <MessageIcon size={20} color="#FFFFFF" filled={true} />
              <Text style={styles.chatButtonText}>Open Community Chat</Text>
            </TouchableOpacity>
          </LinearGradient>

          {/* Browse More Communities Button */}
          <LinearGradient
            colors={[theme.colors.deepForest, theme.colors.primary, theme.colors.gradientLight]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.primaryButtonGradient, styles.secondaryButton]}
          >
            <TouchableOpacity
              onPress={() => navigation.navigate('CommunitiesList')}
              activeOpacity={0.8}
              style={styles.primaryButton}
            >
              <Text style={styles.primaryButtonText}>
                Browse More Communities
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>

      {/* Info Dialog (for errors and info messages) */}
      <InfoDialog
        visible={infoDialogVisible.visible}
        title={infoDialogVisible.title}
        message={infoDialogVisible.message}
        buttonText="OK"
        type={infoDialogVisible.type}
        onClose={() => setInfoDialogVisible({ visible: false, title: '', message: '', type: 'default' })}
      />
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
    paddingBottom: normalize(120),
  },
  successContainer: {
    alignItems: 'center',
    marginBottom: normalize(40),
    marginTop: normalize(20),
  },
  successIconGradient: {
    width: normalize(140),
    height: normalize(140),
    borderRadius: normalize(70),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: normalize(24),
    borderWidth: normalize(4),
    borderColor: '#FFFFFF',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: normalize(8) },
    shadowOpacity: 0.2,
    shadowRadius: normalize(16),
    elevation: 10,
  },
  successTitle: {
    fontSize: normalizeFont(28),
    fontWeight: '800',
    marginBottom: normalize(12),
    textAlign: 'center',
    letterSpacing: -0.6,
    lineHeight: normalize(36),
  },
  successSubtitle: {
    fontSize: normalizeFont(17),
    textAlign: 'center',
    lineHeight: normalize(24),
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  section: {
    marginBottom: normalize(28),
  },
  sectionTitle: {
    fontSize: normalizeFont(22),
    fontWeight: '800',
    marginBottom: normalize(14),
    letterSpacing: -0.5,
  },
  sectionText: {
    fontSize: normalizeFont(16),
    lineHeight: normalize(24),
    fontWeight: '500',
    letterSpacing: -0.2,
  },
  socialLinksContainer: {
    marginBottom: normalize(28),
  },
  socialButtonGradient: {
    borderRadius: normalize(18),
    overflow: 'hidden',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.3,
    shadowRadius: normalize(12),
    elevation: 8,
  },
  socialButtonMargin: {
    marginTop: normalize(16),
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: normalize(18),
    paddingHorizontal: normalize(20),
    backgroundColor: 'transparent',
    minHeight: normalize(56),
    gap: normalize(12),
  },
  socialButtonText: {
    color: '#FFFFFF',
    fontSize: normalizeFont(17),
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  noLinksContainer: {
    borderRadius: normalize(18),
    padding: normalize(24),
    alignItems: 'center',
    borderWidth: normalize(1.5),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.08,
    shadowRadius: normalize(12),
    elevation: 3,
  },
  noLinksText: {
    fontSize: normalizeFont(15),
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  infoBoxGradient: {
    borderRadius: normalize(20),
    borderWidth: normalize(1.5),
    marginBottom: normalize(28),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(12),
    elevation: 4,
    overflow: 'hidden',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: normalize(20),
    padding: normalize(20),
    borderWidth: 0,
  },
  infoIconContainer: {
    width: normalize(40),
    height: normalize(40),
    borderRadius: normalize(12),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: normalize(14),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  infoText: {
    fontSize: normalizeFont(15),
    flex: 1,
    lineHeight: normalize(22),
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  footer: {
    padding: normalize(20),
    paddingBottom: normalize(110),
    borderTopWidth: normalize(1),
    backgroundColor: "#FFFFFF",
  },
  footerButtonsContainer: {
    gap: normalize(12),
  },
  chatButtonGradient: {
    borderRadius: normalize(18),
    overflow: 'hidden',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.35,
    shadowRadius: normalize(12),
    elevation: 10,
  },
  chatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: normalize(18),
    paddingHorizontal: normalize(24),
    backgroundColor: 'transparent',
    minHeight: normalize(56),
    gap: normalize(10),
  },
  chatButtonText: {
    fontSize: normalizeFont(18),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  primaryButtonGradient: {
    borderRadius: normalize(18),
    overflow: 'hidden',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.35,
    shadowRadius: normalize(12),
    elevation: 10,
  },
  secondaryButton: {
    marginTop: 0,
  },
  primaryButton: {
    borderRadius: normalize(18),
    paddingVertical: normalize(18),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    minHeight: normalize(56),
  },
  primaryButtonText: {
    fontSize: normalizeFont(18),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
});

