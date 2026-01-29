import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { normalize, normalizeFont } from '../utils/responsive';
import { ArrowBackIcon, ChatBubbleIcon, HomeIcon, CheckIcon, LightbulbIcon } from '../components/Icons';

/**
 * Phase 2: Loneliness Signal
 * "How do you feel today?" landing page with primary "Chat" action
 */
export default function ChatScreen() {
  const navigation = useNavigation();
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Enhanced Gradient Header */}
      <LinearGradient
        colors={[theme.colors.deepForest, theme.colors.primary, theme.colors.gradientLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton} activeOpacity={0.7}>
          <View style={styles.backButtonContainer}>
            <ArrowBackIcon size={24} color="#FFFFFF" />
          </View>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <View style={styles.headerIconContainer}>
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.25)', 'rgba(255, 255, 255, 0.15)']}
              style={styles.headerIconGradient}
            >
              <ChatBubbleIcon size={28} color="#FFFFFF" filled={true} />
            </LinearGradient>
          </View>
          <Text style={styles.headerTitle}>Find Support</Text>
        </View>
        <View style={{ width: normalize(44) }} />
      </LinearGradient>

      {/* Main Content */}
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Enhanced Hero Section */}
        <View style={styles.heroSection}>
          <LinearGradient
            colors={[theme.colors.deepForest, theme.colors.primary, theme.colors.gradientLight]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.iconGradient}
          >
            <View style={[styles.iconContainer, { backgroundColor: 'transparent' }]}>
              <ChatBubbleIcon size={56} color="#FFFFFF" filled={true} />
            </View>
          </LinearGradient>
          
          <View style={styles.heroTextContainer}>
            <Text style={[styles.title, { color: theme.colors.text }]}>
              How do you feel today?
            </Text>
            <Text style={[styles.description, { color: theme.colors.textSecondary }]}>
              We'll match you with another international student who's available to chat right now. 
              It's a safe space to share your feelings and find support.
            </Text>
          </View>
        </View>

        {/* Enhanced What to Expect Card */}
        <LinearGradient
          colors={[theme.colors.success + '12', theme.colors.success + '06', 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.infoBoxGradient}
        >
          <View style={[styles.infoBox, { backgroundColor: "#FFFFFF", borderColor: theme.colors.success + '25' }]}>
            <View style={styles.infoHeader}>
              <View style={[styles.infoIconContainer, { backgroundColor: theme.colors.success + '15' }]}>
                <Text style={styles.infoEmoji}>✨</Text>
              </View>
              <Text style={[styles.infoTitle, { color: theme.colors.text }]}>
                What to expect:
              </Text>
            </View>
            <View style={styles.infoList}>
              <View style={[styles.infoItem, { backgroundColor: theme.colors.success + '10' }]}>
                <LinearGradient
                  colors={[theme.colors.success, '#34D399']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.checkIconContainer}
                >
                  <CheckIcon size={18} color="#FFFFFF" />
                </LinearGradient>
                <Text style={[styles.infoText, { color: theme.colors.text }]}>
                  Anonymous and confidential conversations
                </Text>
              </View>
              <View style={[styles.infoItem, { backgroundColor: theme.colors.success + '10' }]}>
                <LinearGradient
                  colors={[theme.colors.success, '#34D399']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.checkIconContainer}
                >
                  <CheckIcon size={18} color="#FFFFFF" />
                </LinearGradient>
                <Text style={[styles.infoText, { color: theme.colors.text }]}>
                  Matched with someone who understands
                </Text>
              </View>
              <View style={[styles.infoItem, { backgroundColor: theme.colors.success + '10' }]}>
                <LinearGradient
                  colors={[theme.colors.success, '#34D399']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.checkIconContainer}
                >
                  <CheckIcon size={18} color="#FFFFFF" />
                </LinearGradient>
                <Text style={[styles.infoText, { color: theme.colors.text }]}>
                  Chat for as long as you need
                </Text>
              </View>
              <View style={[styles.infoItem, { backgroundColor: theme.colors.success + '10' }]}>
                <LinearGradient
                  colors={[theme.colors.success, '#34D399']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.checkIconContainer}
                >
                  <CheckIcon size={18} color="#FFFFFF" />
                </LinearGradient>
                <Text style={[styles.infoText, { color: theme.colors.text }]}>
                  Be kind and respectful to each other
                </Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* Enhanced How it Works Card */}
        <LinearGradient
          colors={[theme.colors.primary + '12', theme.colors.primary + '06', 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.guidanceBoxGradient}
        >
          <View style={[styles.guidanceBox, { backgroundColor: "#FFFFFF", borderColor: theme.colors.primary + '25' }]}>
            <View style={styles.guidanceHeader}>
              <View style={[styles.guidanceIconContainer, { backgroundColor: theme.colors.primary + '15' }]}>
                <Text style={styles.guidanceEmoji}>📋</Text>
              </View>
              <Text style={[styles.guidanceTitle, { color: theme.colors.text }]}>
                How it works:
              </Text>
            </View>
            <View style={styles.guidanceSteps}>
              <View style={styles.guidanceStep}>
                <LinearGradient
                  colors={[theme.colors.deepForest, theme.colors.primary, theme.colors.gradientLight]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.stepNumberGradient}
                >
                  <Text style={styles.stepNumberText}>1</Text>
                </LinearGradient>
                <Text style={[styles.guidanceStepText, { color: theme.colors.text }]}>
                  Tap "Start Chat" to begin matching
                </Text>
              </View>
              <View style={styles.guidanceStep}>
                <LinearGradient
                  colors={[theme.colors.deepForest, theme.colors.primary, theme.colors.gradientLight]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.stepNumberGradient}
                >
                  <Text style={styles.stepNumberText}>2</Text>
                </LinearGradient>
                <Text style={[styles.guidanceStepText, { color: theme.colors.text }]}>
                  Review your match's profile and interests
                </Text>
              </View>
              <View style={styles.guidanceStep}>
                <LinearGradient
                  colors={[theme.colors.deepForest, theme.colors.primary, theme.colors.gradientLight]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.stepNumberGradient}
                >
                  <Text style={styles.stepNumberText}>3</Text>
                </LinearGradient>
                <Text style={[styles.guidanceStepText, { color: theme.colors.text }]}>
                  Confirm to start chatting, or find another match
                </Text>
              </View>
            </View>
            <View style={styles.guidanceNoteContainer}>
              <View style={[styles.tipContainer, { backgroundColor: theme.colors.primary + '08' }]}>
                <LightbulbIcon size={20} color={theme.colors.primary} />
                <Text style={[styles.guidanceNote, { color: theme.colors.textSecondary }]}>
                  Tip: You can end the conversation anytime by navigating away
                </Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        <LinearGradient
          colors={[theme.colors.deepForest, theme.colors.primary, theme.colors.gradientLight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.primaryButtonGradient}
        >
          <TouchableOpacity
            style={[styles.primaryButton, { backgroundColor: 'transparent' }]}
            onPress={() => {
              try {
                // Navigate to ChatMatching screen within the same stack
                navigation.navigate('ChatMatching');
              } catch (error) {
                console.error('Navigation error:', error);
                // Fallback: try navigating with full path
                navigation.navigate('Messages', {
                  screen: 'ChatMatching',
                });
              }
            }}
            activeOpacity={0.8}
          >
            <ChatBubbleIcon size={20} color="#FFFFFF" filled={true} />
            <Text style={styles.buttonText}>Start Chat</Text>
          </TouchableOpacity>
        </LinearGradient>

        <TouchableOpacity
          style={[styles.secondaryButton, { borderColor: theme.colors.primary, backgroundColor: theme.colors.surface }]}
          onPress={() => {
            // Navigate back to MessagesList
            navigation.navigate('MessagesList');
          }}
          activeOpacity={0.8}
        >
          <HomeIcon size={20} color={theme.colors.primary} filled={true} />
          <Text style={[styles.buttonTextSecondary, { color: theme.colors.primary }]}>
            Back to Messages
          </Text>
        </TouchableOpacity>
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
    paddingBottom: normalize(20),
    paddingHorizontal: normalize(16),
    borderBottomLeftRadius: normalize(28),
    borderBottomRightRadius: normalize(28),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.25,
    shadowRadius: normalize(12),
    elevation: 12,
    overflow: 'hidden',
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
  },
  headerCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: normalize(12),
  },
  headerIconContainer: {
    width: normalize(56),
    height: normalize(56),
    borderRadius: normalize(16),
    overflow: 'hidden',
  },
  headerIconGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: normalizeFont(24),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: normalize(20),
    paddingVertical: normalize(32),
    paddingBottom: normalize(100),
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: normalize(32),
  },
  iconGradient: {
    width: normalize(128),
    height: normalize(128),
    borderRadius: normalize(64),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalize(28),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(8) },
    shadowOpacity: 0.35,
    shadowRadius: normalize(20),
    elevation: 12,
  },
  iconContainer: {
    width: '100%',
    height: '100%',
    borderRadius: normalize(64),
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTextContainer: {
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: normalizeFont(30),
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: normalize(12),
    letterSpacing: -0.7,
    lineHeight: normalize(38),
  },
  description: {
    fontSize: normalizeFont(17),
    textAlign: 'center',
    lineHeight: normalize(26),
    fontWeight: '600',
    paddingHorizontal: normalize(12),
    letterSpacing: -0.2,
  },
  infoBoxGradient: {
    width: '100%',
    borderRadius: normalize(24),
    marginBottom: normalize(24),
    borderWidth: normalize(1.5),
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(16),
    elevation: 6,
    overflow: 'hidden',
  },
  infoBox: {
    width: '100%',
    borderRadius: normalize(24),
    padding: normalize(26),
    borderWidth: 0,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: normalize(20),
    gap: normalize(12),
  },
  infoIconContainer: {
    width: normalize(44),
    height: normalize(44),
    borderRadius: normalize(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoEmoji: {
    fontSize: normalizeFont(24),
  },
  infoTitle: {
    fontSize: normalizeFont(21),
    fontWeight: '800',
    letterSpacing: -0.5,
    flex: 1,
  },
  infoList: {
    gap: normalize(14),
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: normalize(16),
    borderRadius: normalize(14),
    gap: normalize(14),
  },
  checkIconContainer: {
    width: normalize(32),
    height: normalize(32),
    borderRadius: normalize(16),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: normalize(3) },
    shadowOpacity: 0.25,
    shadowRadius: normalize(6),
    elevation: 3,
  },
  infoText: {
    fontSize: normalizeFont(15),
    flex: 1,
    lineHeight: normalize(22),
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  primaryButtonGradient: {
    width: '100%',
    borderRadius: normalize(18),
    marginBottom: normalize(16),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(8) },
    shadowOpacity: 0.4,
    shadowRadius: normalize(16),
    elevation: 10,
    overflow: 'hidden',
  },
  primaryButton: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: normalize(18),
    paddingVertical: normalize(20),
    paddingHorizontal: normalize(24),
    gap: normalize(14),
  },
  secondaryButton: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: normalize(18),
    paddingVertical: normalize(18),
    paddingHorizontal: normalize(24),
    borderWidth: normalize(2),
    gap: normalize(12),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.12,
    shadowRadius: normalize(10),
    elevation: 4,
  },
  buttonText: {
    fontSize: normalizeFont(18),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  buttonTextSecondary: {
    fontSize: normalizeFont(17),
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  guidanceBoxGradient: {
    width: '100%',
    borderRadius: normalize(24),
    marginBottom: normalize(24),
    borderWidth: normalize(1.5),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.12,
    shadowRadius: normalize(16),
    elevation: 6,
    overflow: 'hidden',
  },
  guidanceBox: {
    width: '100%',
    borderRadius: normalize(24),
    padding: normalize(26),
    borderWidth: 0,
  },
  guidanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: normalize(22),
    gap: normalize(12),
  },
  guidanceIconContainer: {
    width: normalize(44),
    height: normalize(44),
    borderRadius: normalize(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  guidanceEmoji: {
    fontSize: normalizeFont(24),
  },
  guidanceTitle: {
    fontSize: normalizeFont(21),
    fontWeight: '800',
    letterSpacing: -0.5,
    flex: 1,
  },
  guidanceSteps: {
    gap: normalize(16),
    marginBottom: normalize(22),
  },
  guidanceStep: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(16),
  },
  stepNumberGradient: {
    width: normalize(40),
    height: normalize(40),
    borderRadius: normalize(20),
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.3,
    shadowRadius: normalize(10),
    elevation: 5,
  },
  stepNumberText: {
    fontSize: normalizeFont(18),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  guidanceStepText: {
    fontSize: normalizeFont(16),
    flex: 1,
    lineHeight: normalize(24),
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  guidanceNoteContainer: {
    paddingTop: normalize(18),
    borderTopWidth: normalize(1.5),
    borderTopColor: 'rgba(37, 99, 235, 0.15)',
  },
  tipContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: normalize(14),
    borderRadius: normalize(12),
    gap: normalize(10),
  },
  guidanceNote: {
    fontSize: normalizeFont(14),
    flex: 1,
    lineHeight: normalize(20),
    fontWeight: '600',
    letterSpacing: -0.1,
  },
});

