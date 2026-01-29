import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useNotifications } from '../context/NotificationContext';
import { normalize, normalizeFont } from '../utils/responsive';
import { ArrowBackIcon, ProfileIcon, MessageIcon, LocationIcon, CalendarIcon } from '../components/Icons';
import ConfirmDialog from '../components/ConfirmDialog';
import InfoDialog from '../components/InfoDialog';

/**
 * Phase 2: The Matching Engine
 * "Searching for Match" screen with ActivityIndicator (Fixing P2-16)
 * "Match Found" screen with user bio and interests (Recognition-based design)
 */
export default function ChatMatchingScreen() {
  const navigation = useNavigation();
  const theme = useTheme();
  const { addNotification } = useNotifications();
  const [isSearching, setIsSearching] = useState(true);
  const [matchFound, setMatchFound] = useState(false);
  const [matchData, setMatchData] = useState(null);
  const [startChatDialog, setStartChatDialog] = useState(false);
  const [letsMeetDialog, setLetsMeetDialog] = useState(false);
  const [letsMeetSuccessDialog, setLetsMeetSuccessDialog] = useState(false);

  const startMatching = () => {
    setIsSearching(true);
    setMatchFound(false);
    setMatchData(null);

    // Simulate matching process (3-5 seconds) - Roadmap requirement
    const timer = setTimeout(() => {
      setIsSearching(false);
      setMatchFound(true);
      
      // Mock match data - realistic profiles for usability testing (Phase 5)
      const profiles = [
        {
          name: 'Alex',
          bio: 'Hi! I\'m Alex, a master\'s student in Computer Engineering at POLITO from Germany. I\'ve been in Turin for 8 months now. I love hiking in the mountains around Turin, photography, and trying new foods. I understand how challenging it can be to adapt to a new country and culture. Always happy to chat and help fellow students!',
          interests: ['Hiking', 'Photography', 'Food', 'Languages', 'Technology'],
          university: 'POLITO',
          country: 'Germany',
          program: 'Computer Engineering',
          timeInTurin: '8 months'
        },
        {
          name: 'Sara',
          bio: 'Hello! I\'m Sara, a PhD student in Architecture from Spain. I\'ve been living in Turin for over a year now. I enjoy exploring the city\'s beautiful architecture, joining cultural events, and meeting people from different backgrounds. I know how lonely it can feel sometimes, so I\'m here to listen and support.',
          interests: ['Architecture', 'Culture', 'Art', 'Travel', 'Photography'],
          university: 'POLITO',
          country: 'Spain',
          program: 'Architecture',
          timeInTurin: '1 year'
        }
      ];
      
      // Randomly select a profile
      const selectedProfile = profiles[Math.floor(Math.random() * profiles.length)];
      // Add ID for AsyncStorage key
      const profileWithId = { ...selectedProfile, id: Date.now().toString() };
      setMatchData(profileWithId);
      
      // Add notification when match is found
      addNotification(
        'Match Found! ✨',
        `We found ${profileWithId.name} for you! They're ready to chat and provide support.`
      );
    }, 3000 + Math.random() * 2000); // 3-5 seconds

    return () => clearTimeout(timer);
  };

  useEffect(() => {
    startMatching();
  }, []);

  const handleStartChat = () => {
    // Confirmation dialog before starting chat (Fixing P3-7)
    setStartChatDialog(true);
  };

  const confirmStartChat = async () => {
    // Ensure match data is stored before navigating
    if (matchData) {
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      const matchDataKey = `chat_match_data_${matchData.id}`;
      await AsyncStorage.setItem(matchDataKey, JSON.stringify(matchData));
      // Add notification
      addNotification(
        'New Chat Started!',
        `You've started a conversation with ${matchData.name}. Start chatting and get the support you need!`
      );
    }
    setStartChatDialog(false);
    navigation.navigate('ChatConversation', { matchData });
  };

  const handleCancel = () => {
    // Restart matching instead of going back
    startMatching();
  };

  const handleLetsMeet = () => {
    setLetsMeetDialog(true);
  };

  const confirmLetsMeet = async () => {
    setLetsMeetDialog(false);
    // Store match data if not already stored
    if (matchData) {
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      const matchDataKey = `chat_match_data_${matchData.id}`;
      await AsyncStorage.setItem(matchDataKey, JSON.stringify(matchData));
      
      // Store meet request
      const meetRequestKey = `meet_request_${matchData.id}`;
      const meetRequest = {
        matchId: matchData.id,
        matchName: matchData.name,
        timestamp: new Date().toISOString(),
        status: 'pending'
      };
      await AsyncStorage.setItem(meetRequestKey, JSON.stringify(meetRequest));
      
      // Add notification
      addNotification(
        'Meet Request Sent! 🤝',
        `You've sent a meet request to ${matchData.name}. They'll be notified and can respond in the chat.`
      );
    }
    setLetsMeetSuccessDialog(true);
  };

  if (isSearching) {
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
                <MessageIcon size={28} color="#FFFFFF" filled={true} />
              </LinearGradient>
            </View>
            <Text style={styles.headerTitle}>Finding a Match</Text>
          </View>
          <View style={{ width: normalize(44) }} />
        </LinearGradient>

        {/* Enhanced Main Content */}
        <View style={styles.content}>
          <View style={styles.searchingContainer}>
            <LinearGradient
              colors={[theme.colors.primary + '20', theme.colors.primary + '10']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.loaderContainer}
            >
              <View style={[styles.loaderCircle, { backgroundColor: theme.colors.primary + '15' }]}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
              </View>
            </LinearGradient>
            
            <Text style={[styles.title, { color: theme.colors.text }]}>
              Searching for someone to chat with...
            </Text>
            <Text style={[styles.description, { color: theme.colors.textSecondary }]}>
              We're finding you a match based on your interests and availability. This usually takes just a few seconds.
            </Text>
            
            <View style={styles.searchingDots}>
              <View style={[styles.dot, { backgroundColor: theme.colors.primary }]} />
              <View style={[styles.dot, styles.dotDelay1, { backgroundColor: theme.colors.primary }]} />
              <View style={[styles.dot, styles.dotDelay2, { backgroundColor: theme.colors.primary }]} />
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (matchFound && matchData) {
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
                <MessageIcon size={28} color="#FFFFFF" filled={true} />
              </LinearGradient>
            </View>
            <Text style={styles.headerTitle}>Match Found!</Text>
          </View>
          <View style={{ width: normalize(44) }} />
        </LinearGradient>

        {/* Enhanced Main Content */}
        <View style={styles.content}>
          <ScrollView
            style={styles.scrollContent}
            contentContainerStyle={styles.scrollContentContainer}
            showsVerticalScrollIndicator={false}
          >
            {/* Enhanced Match Header */}
            <View style={styles.matchHeader}>
              <LinearGradient
                colors={[theme.colors.primary + '15', theme.colors.primary + '08', 'transparent']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.matchHeaderCard}
              >
                <View style={styles.matchHeaderContent}>
                  {/* Enhanced Match Avatar */}
                  <LinearGradient
                    colors={[theme.colors.primary, theme.colors.gradientLight, theme.colors.gradientSecondary]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.avatarGradient}
                  >
                    <View style={[styles.avatarContainer, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
                      <ProfileIcon size={56} color="#FFFFFF" filled={true} />
                    </View>
                  </LinearGradient>

                  <View style={styles.matchTitleContainer}>
                    <View style={[styles.matchBadge, { backgroundColor: theme.colors.primary + '15', borderColor: theme.colors.primary + '25' }]}>
                      <Text style={[styles.matchBadgeText, { color: theme.colors.primary }]}>✨ Match Found</Text>
                    </View>
                    <Text style={[styles.matchTitle, { color: theme.colors.text }]}>
                      You've been matched with {matchData.name}!
                    </Text>
                    <View style={styles.matchSubtitleContainer}>
                      <Text style={[styles.matchSubtitle, { color: theme.colors.textSecondary }]}>
                        {matchData.university} • {matchData.country}
                      </Text>
                    </View>
                  </View>
                </View>
              </LinearGradient>
            </View>

            {/* Enhanced Profile Details */}
            <View style={styles.profileDetailsContainer}>
              <View style={[styles.profileDetailCard, { backgroundColor: "#FFFFFF", borderColor: theme.colors.border }]}>
                <View style={[styles.detailIconContainer, { backgroundColor: theme.colors.primary + '15' }]}>
                  <CalendarIcon size={20} color={theme.colors.primary} filled={true} />
                </View>
                <View style={styles.detailContent}>
                  <Text style={[styles.detailLabel, { color: theme.colors.textSecondary }]}>Program</Text>
                  <Text style={[styles.detailValue, { color: theme.colors.text }]}>{matchData.program}</Text>
                </View>
              </View>
              <View style={[styles.profileDetailCard, { backgroundColor: "#FFFFFF", borderColor: theme.colors.border }]}>
                <View style={[styles.detailIconContainer, { backgroundColor: theme.colors.success + '15' }]}>
                  <LocationIcon size={20} color={theme.colors.success} />
                </View>
                <View style={styles.detailContent}>
                  <Text style={[styles.detailLabel, { color: theme.colors.textSecondary }]}>Time in Turin</Text>
                  <Text style={[styles.detailValue, { color: theme.colors.text }]}>{matchData.timeInTurin}</Text>
                </View>
              </View>
            </View>

            {/* Enhanced Bio Section */}
            <LinearGradient
              colors={[theme.colors.primary + '12', theme.colors.primary + '06', 'transparent']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.bioBoxGradient}
            >
              <View style={[styles.bioBox, { backgroundColor: "#FFFFFF", borderColor: theme.colors.primary + '25' }]}>
                <View style={styles.bioHeader}>
                  <View style={[styles.bioIconContainer, { backgroundColor: theme.colors.primary + '15' }]}>
                    <MessageIcon size={16} color={theme.colors.textSecondary} />
                  </View>
                  <Text style={[styles.bioTitle, { color: theme.colors.text }]}>
                    About {matchData.name}
                  </Text>
                </View>
                <Text style={[styles.bioText, { color: theme.colors.text }]}>
                  {matchData.bio}
                </Text>
                
                {/* Enhanced Interests */}
                <View style={[styles.interestsContainer, { borderTopColor: theme.colors.primary + '15' }]}>
                  <View style={styles.interestsHeader}>
                    <View style={[styles.interestsIconContainer, { backgroundColor: theme.colors.primary + '15' }]}>
                      <Text style={styles.interestsEmoji}>🎯</Text>
                    </View>
                    <Text style={[styles.interestsTitle, { color: theme.colors.text }]}>
                      Interests
                    </Text>
                  </View>
                  <View style={styles.interestsList}>
                    {matchData.interests.map((interest, index) => (
                      <LinearGradient
                        key={index}
                        colors={[theme.colors.primary, theme.colors.gradientLight]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.interestTagGradient}
                      >
                        <View style={[styles.interestTag, { backgroundColor: 'transparent' }]}>
                          <Text style={[styles.interestText, { color: '#FFFFFF' }]}>
                            {interest}
                          </Text>
                        </View>
                      </LinearGradient>
                    ))}
                  </View>
                </View>
              </View>
            </LinearGradient>
          </ScrollView>

          {/* Enhanced Action Buttons - Fixed at bottom */}
          <View style={[styles.actionsContainer, { backgroundColor: theme.colors.background, borderTopColor: theme.colors.border }]}>
            <LinearGradient
              colors={[theme.colors.deepForest, theme.colors.primary, theme.colors.gradientLight]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.primaryButtonGradient}
            >
              <TouchableOpacity
                style={[styles.primaryButton, { backgroundColor: 'transparent' }]}
                onPress={handleStartChat}
                activeOpacity={0.8}
              >
                <MessageIcon size={20} color="#FFFFFF" filled={true} />
                <Text style={[styles.buttonText, { color: '#FFFFFF' }]}>
                  Start Chatting
                </Text>
              </TouchableOpacity>
            </LinearGradient>

            <LinearGradient
              colors={[theme.colors.success, theme.colors.success + 'DD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.meetButtonGradient}
            >
              <TouchableOpacity
                style={[styles.meetButton, { backgroundColor: 'transparent' }]}
                onPress={handleLetsMeet}
                activeOpacity={0.8}
              >
                <LocationIcon size={20} color="#FFFFFF" />
                <Text style={[styles.buttonText, { color: '#FFFFFF' }]}>
                  Let's Meet
                </Text>
              </TouchableOpacity>
            </LinearGradient>

            <TouchableOpacity
              style={[styles.secondaryButton, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}
              onPress={handleCancel}
              activeOpacity={0.7}
            >
              <Text style={[styles.buttonTextSecondary, { color: theme.colors.text }]}>
                Find Another Match
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Start Chat Confirmation Dialog */}
        <ConfirmDialog
          visible={startChatDialog}
          title="Start Chatting?"
          message={matchData ? `You're about to start a conversation with ${matchData.name}. This will connect you to an anonymous chat session.` : ''}
          confirmText="Start Chat"
          cancelText="Cancel"
          type="primary"
          onConfirm={confirmStartChat}
          onCancel={() => setStartChatDialog(false)}
        />

        {/* Let's Meet Confirmation Dialog */}
        <ConfirmDialog
          visible={letsMeetDialog}
          title="Let's Meet?"
          message={matchData ? `Would you like to suggest meeting ${matchData.name} in person? This will send them a meet request and start a chat conversation where you can coordinate.` : ''}
          confirmText="Send Request"
          cancelText="Cancel"
          type="primary"
          onConfirm={confirmLetsMeet}
          onCancel={() => setLetsMeetDialog(false)}
        />

        {/* Let's Meet Success Dialog */}
        <InfoDialog
          visible={letsMeetSuccessDialog}
          title="Meet Request Sent! 🤝"
          message={matchData ? `Your meet request has been sent to ${matchData.name}. You can now start chatting to coordinate a time and place to meet.` : ''}
          buttonText="Start Chatting"
          type="success"
          onClose={() => {
            setLetsMeetSuccessDialog(false);
            if (matchData) {
              navigation.navigate('ChatConversation', { matchData });
            }
          }}
        />
      </SafeAreaView>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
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
    flex: 1,
  },
  searchingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: normalize(24),
  },
  loaderContainer: {
    width: normalize(120),
    height: normalize(120),
    borderRadius: normalize(60),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalize(32),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(8) },
    shadowOpacity: 0.2,
    shadowRadius: normalize(16),
    elevation: 8,
  },
  loaderCircle: {
    width: normalize(100),
    height: normalize(100),
    borderRadius: normalize(50),
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: normalizeFont(26),
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: normalize(16),
    letterSpacing: -0.6,
  },
  description: {
    fontSize: normalizeFont(16),
    textAlign: 'center',
    lineHeight: normalize(24),
    paddingHorizontal: normalize(16),
  },
  searchingDots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(8),
    marginTop: normalize(32),
  },
  dot: {
    width: normalize(12),
    height: normalize(12),
    borderRadius: normalize(6),
    opacity: 0.3,
  },
  dotDelay1: {
    opacity: 0.6,
  },
  dotDelay2: {
    opacity: 0.9,
  },
  scrollContent: {
    flex: 1,
  },
  scrollContentContainer: {
    paddingHorizontal: normalize(20),
    paddingVertical: normalize(24),
    paddingBottom: normalize(16),
  },
  matchHeader: {
    marginBottom: normalize(24),
  },
  matchHeaderCard: {
    borderRadius: normalize(24),
    overflow: 'hidden',
    borderWidth: normalize(1.5),
    borderColor: 'rgba(37, 99, 235, 0.15)',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.12,
    shadowRadius: normalize(16),
    elevation: 6,
  },
  matchHeaderContent: {
    backgroundColor: "#FFFFFF",
    padding: normalize(28),
    alignItems: 'center',
  },
  avatarGradient: {
    width: normalize(140),
    height: normalize(140),
    borderRadius: normalize(70),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalize(24),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(8) },
    shadowOpacity: 0.35,
    shadowRadius: normalize(20),
    elevation: 12,
  },
  avatarContainer: {
    width: normalize(128),
    height: normalize(128),
    borderRadius: normalize(64),
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchTitleContainer: {
    alignItems: 'center',
    width: '100%',
  },
  matchBadge: {
    paddingHorizontal: normalize(16),
    paddingVertical: normalize(8),
    borderRadius: normalize(20),
    marginBottom: normalize(12),
    borderWidth: normalize(1.5),
  },
  matchBadgeText: {
    fontSize: normalizeFont(13),
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  matchTitle: {
    fontSize: normalizeFont(26),
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: normalize(12),
    letterSpacing: -0.6,
    lineHeight: normalize(34),
  },
  matchSubtitleContainer: {
    paddingHorizontal: normalize(18),
    paddingVertical: normalize(10),
    borderRadius: normalize(20),
    backgroundColor: '#F1F5F9',
    borderWidth: normalize(1),
    borderColor: '#E2E8F0',
  },
  matchSubtitle: {
    fontSize: normalizeFont(15),
    textAlign: 'center',
    fontWeight: '700',
    letterSpacing: -0.1,
  },
  profileDetailsContainer: {
    flexDirection: 'row',
    gap: normalize(12),
    marginBottom: normalize(24),
  },
  profileDetailCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: normalize(16),
    borderRadius: normalize(18),
    borderWidth: normalize(1.5),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(3) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(10),
    elevation: 4,
    gap: normalize(12),
  },
  detailIconContainer: {
    width: normalize(44),
    height: normalize(44),
    borderRadius: normalize(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: normalizeFont(12),
    fontWeight: '700',
    marginBottom: normalize(4),
    letterSpacing: 0.2,
  },
  detailValue: {
    fontSize: normalizeFont(15),
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  bioBoxGradient: {
    borderRadius: normalize(24),
    overflow: 'hidden',
    borderWidth: normalize(1.5),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.12,
    shadowRadius: normalize(16),
    elevation: 6,
  },
  bioBox: {
    borderRadius: normalize(24),
    padding: normalize(26),
    borderWidth: 0,
  },
  bioHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: normalize(16),
    gap: normalize(12),
  },
  bioIconContainer: {
    width: normalize(44),
    height: normalize(44),
    borderRadius: normalize(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  bioTitle: {
    fontSize: normalizeFont(21),
    fontWeight: '800',
    letterSpacing: -0.5,
    flex: 1,
  },
  bioText: {
    fontSize: normalizeFont(16),
    lineHeight: normalize(26),
    marginBottom: normalize(24),
    letterSpacing: -0.2,
    fontWeight: '600',
  },
  interestsContainer: {
    paddingTop: normalize(20),
    borderTopWidth: normalize(1.5),
  },
  interestsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: normalize(16),
    gap: normalize(12),
  },
  interestsIconContainer: {
    width: normalize(40),
    height: normalize(40),
    borderRadius: normalize(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  interestsEmoji: {
    fontSize: normalizeFont(22),
  },
  interestsTitle: {
    fontSize: normalizeFont(18),
    fontWeight: '800',
    letterSpacing: -0.3,
    flex: 1,
  },
  interestsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: normalize(10),
  },
  interestTagGradient: {
    borderRadius: normalize(20),
    overflow: 'hidden',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(3) },
    shadowOpacity: 0.25,
    shadowRadius: normalize(6),
    elevation: 3,
  },
  interestTag: {
    paddingHorizontal: normalize(18),
    paddingVertical: normalize(10),
    borderRadius: normalize(20),
  },
  interestText: {
    fontSize: normalizeFont(14),
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  actionsContainer: {
    width: '100%',
    paddingHorizontal: normalize(20),
    paddingTop: normalize(24),
    paddingBottom: normalize(100),
    borderTopWidth: normalize(1.5),
    backgroundColor: "#FFFFFF",
  },
  primaryButtonGradient: {
    borderRadius: normalize(18),
    marginBottom: normalize(14),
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
    paddingVertical: normalize(18),
    paddingHorizontal: normalize(24),
    gap: normalize(12),
  },
  meetButtonGradient: {
    borderRadius: normalize(18),
    marginBottom: normalize(14),
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: normalize(8) },
    shadowOpacity: 0.4,
    shadowRadius: normalize(16),
    elevation: 10,
    overflow: 'hidden',
  },
  meetButton: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: normalize(18),
    paddingVertical: normalize(18),
    paddingHorizontal: normalize(24),
    gap: normalize(12),
  },
  secondaryButton: {
    width: '100%',
    borderRadius: normalize(18),
    paddingVertical: normalize(18),
    paddingHorizontal: normalize(24),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: normalize(2),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.12,
    shadowRadius: normalize(10),
    elevation: 4,
  },
  buttonText: {
    fontSize: normalizeFont(17),
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  buttonTextSecondary: {
    fontSize: normalizeFont(16),
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
