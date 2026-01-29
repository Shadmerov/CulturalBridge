import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  Modal,
  TouchableWithoutFeedback,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useNotifications } from '../context/NotificationContext';
import { normalize, normalizeFont } from '../utils/responsive';
import { usePersistence } from '../hooks/usePersistence';
import { PeopleIcon, ArrowBackIcon, CheckIcon, ProfileIcon, StarIcon, CommunitiesIcon, MessageIcon, MoreVerticalIcon, CloseIcon, LanguageIcon, OutdoorIcon, FoodIcon, CultureIcon, HobbyIcon, DocumentIcon, BookIcon } from '../components/Icons';
import ConfirmDialog from '../components/ConfirmDialog';
import InfoDialog from '../components/InfoDialog';

/**
 * Phase 4: Community Infrastructure
 * Community Detail pages accessible before joining (Fixing P3-10)
 * Shows history and member photos
 */
export default function CommunityDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const theme = useTheme();
  const { addNotification } = useNotifications();
  const community = route.params?.community;
  const [joinDialogVisible, setJoinDialogVisible] = useState(false);

  const { isJoined, join, leave } = usePersistence('joinedCommunities', community?.id);
  const [optionsMenuVisible, setOptionsMenuVisible] = useState(false);
  const [leaveDialogVisible, setLeaveDialogVisible] = useState(false);
  const [reportDialogVisible, setReportDialogVisible] = useState(false);
  const [reportSuccessDialogVisible, setReportSuccessDialogVisible] = useState(false);
  const [shareDialogVisible, setShareDialogVisible] = useState(false);
  const [infoDialogVisible, setInfoDialogVisible] = useState({ visible: false, title: '', message: '', type: 'default' });

  const getCategoryColor = (category) => {
    // All categories use blue to match app theme
    return theme.colors.primary;
  };

  const getCategoryIcon = (category) => {
    const iconMap = {
      'Language': LanguageIcon,
      'Outdoor': OutdoorIcon,
      'Hobby': HobbyIcon,
      'Food': FoodIcon,
      'Culture': CultureIcon,
    };
    const IconComponent = iconMap[category] || CommunitiesIcon;
    return IconComponent;
  };

  if (!community) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text style={{ color: theme.colors.text }}>Community not found</Text>
      </SafeAreaView>
    );
  }

  const handleJoin = () => {
    setJoinDialogVisible(true);
  };

  const confirmJoin = async () => {
    await join();
    setJoinDialogVisible(false);
    // Add notification
    addNotification(
      'Community Joined!',
      `Welcome to "${community.name}"! Connect with ${community.members} members and start engaging.`
    );
    navigation.navigate('CommunityWelcome', { community });
  };

  const handleOptionsPress = () => {
    setOptionsMenuVisible(true);
  };

  const handleShare = () => {
    setOptionsMenuVisible(false);
    const shareText = `Check out ${community.name} on CulturalBridge! ${community.description}`;
    setShareDialogVisible(true);
  };

  const handleLeave = () => {
    setOptionsMenuVisible(false);
    setLeaveDialogVisible(true);
  };

  const confirmLeave = async () => {
    await leave();
    setLeaveDialogVisible(false);
    addNotification(
      'Community Left',
      `You've left "${community.name}". You can rejoin anytime from the Communities tab.`
    );
    navigation.goBack();
  };

  const handleReport = () => {
    setOptionsMenuVisible(false);
    setReportDialogVisible(true);
  };

  const confirmReport = () => {
    setReportDialogVisible(false);
    setReportSuccessDialogVisible(true);
  };

  const handleSocialLink = async (url, platform) => {
    setOptionsMenuVisible(false);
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
        colors={[getCategoryColor(community.category), theme.colors.primary, theme.colors.gradientLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <View style={styles.backButtonContainer}>
            <ArrowBackIcon size={24} color="#FFFFFF" />
          </View>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Community Details</Text>
        </View>
        <TouchableOpacity 
          style={styles.shareButton} 
          activeOpacity={0.7}
          onPress={handleOptionsPress}
        >
          <View style={styles.shareButtonContainer}>
            <MoreVerticalIcon size={20} color="#FFFFFF" />
          </View>
        </TouchableOpacity>
      </LinearGradient>

      <View style={styles.scrollContainer}>
        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {/* Enhanced Hero Card */}
        <View style={[styles.heroCard, { backgroundColor: "#FFFFFF", borderColor: theme.colors.border }]}>
          <View style={styles.heroHeader}>
            <LinearGradient
              colors={[getCategoryColor(community.category) + '25', getCategoryColor(community.category) + '10']}
              style={styles.categoryIconLarge}
            >
              <View style={[styles.categoryIconInner, { backgroundColor: getCategoryColor(community.category) + '20' }]}>
                {React.createElement(getCategoryIcon(community.category), { size: 40, color: getCategoryColor(community.category), filled: true })}
              </View>
            </LinearGradient>
            <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(community.category) }]}>
              <Text style={styles.categoryText}>{community.category}</Text>
            </View>
          </View>

          {/* Community Name */}
          <Text style={[styles.communityName, { color: theme.colors.text }]}>
            {community.name}
          </Text>

          {/* Enhanced Member Stats */}
          <View style={[styles.memberStatsBar, { backgroundColor: getCategoryColor(community.category) + '08' }]}>
            <View style={[styles.memberIconWrapper, { backgroundColor: getCategoryColor(community.category) + '20' }]}>
              <PeopleIcon size={22} color={getCategoryColor(community.category)} />
            </View>
            <Text style={[styles.memberStatsText, { color: theme.colors.text }]}>
              {community.members} active members
            </Text>
            <View style={[styles.growthBadge, { backgroundColor: theme.colors.success + '20' }]}>
              <Text style={[styles.growthText, { color: theme.colors.success }]}>+12% ↑</Text>
            </View>
          </View>
        </View>

        {/* Enhanced Description */}
        <View style={[styles.sectionCard, { backgroundColor: "#FFFFFF", borderColor: theme.colors.border }]}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIconContainer, { backgroundColor: getCategoryColor(community.category) + '15' }]}>
              <DocumentIcon size={20} color={getCategoryColor(community.category)} />
            </View>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>About</Text>
          </View>
          <Text style={[styles.sectionText, { color: theme.colors.text }]}>
            {community.description}
          </Text>
        </View>

        {/* Enhanced History */}
        <View style={[styles.sectionCard, { backgroundColor: "#FFFFFF", borderColor: theme.colors.border }]}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIconContainer, { backgroundColor: getCategoryColor(community.category) + '15' }]}>
              <BookIcon size={20} color={getCategoryColor(community.category)} />
            </View>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>History</Text>
          </View>
          {community.history.map((item, index) => (
            <View key={index} style={[styles.bulletItem, { backgroundColor: getCategoryColor(community.category) + '08' }]}>
              <View style={[styles.bulletDot, { backgroundColor: getCategoryColor(community.category) }]} />
              <Text style={[styles.bulletText, { color: theme.colors.text }]}>
                {item}
              </Text>
            </View>
          ))}
        </View>

        {/* Enhanced Active Members */}
        <View style={[styles.sectionCard, { backgroundColor: "#FFFFFF", borderColor: theme.colors.border }]}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIconContainer, { backgroundColor: getCategoryColor(community.category) + '15' }]}>
              <PeopleIcon size={20} color={getCategoryColor(community.category)} />
            </View>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Active Members</Text>
          </View>
          <View style={styles.memberPhotosContainer}>
            {community.memberPhotos.map((member, index) => (
              <View key={index} style={[styles.memberCard, { backgroundColor: "#FFFFFF", borderColor: theme.colors.border }]}>
                <LinearGradient
                  colors={[getCategoryColor(community.category) + '25', getCategoryColor(community.category) + '10']}
                  style={styles.memberAvatarGradient}
                >
                  <View style={[styles.memberAvatar, { backgroundColor: getCategoryColor(community.category) + '20' }]}>
                    <ProfileIcon size={28} color={getCategoryColor(community.category)} filled={true} />
                  </View>
                </LinearGradient>
                <Text style={[styles.memberPhotoName, { color: theme.colors.text }]}>
                  {member.name}
                </Text>
                <View style={[styles.countryBadge, { backgroundColor: theme.colors.surface }]}>
                  <Text style={[styles.memberPhotoCountry, { color: theme.colors.textSecondary }]}>
                    {member.country}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Enhanced Rules */}
        <View style={[styles.sectionCard, { backgroundColor: "#FFFFFF", borderColor: theme.colors.border }]}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIconContainer, { backgroundColor: theme.colors.warning + '15' }]}>
              <CheckIcon size={20} color={theme.colors.warning} />
            </View>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Community Rules</Text>
          </View>
          {community.rules.map((rule, index) => (
            <View key={index} style={[styles.ruleItem, { backgroundColor: getCategoryColor(community.category) + '08' }]}>
              <View style={[styles.ruleNumber, { backgroundColor: getCategoryColor(community.category) }]}>
                <Text style={styles.ruleNumberText}>{index + 1}</Text>
              </View>
              <Text style={[styles.ruleText, { color: theme.colors.text }]}>
                {rule}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
      </View>

      {/* Action Buttons */}
      <View style={styles.footer}>
        {isJoined ? (
          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity
              style={[styles.chatButton, { backgroundColor: getCategoryColor(community.category) }]}
              onPress={() => navigation.navigate('CommunityChat', { community })}
              activeOpacity={0.8}
            >
              <MessageIcon size={20} color="#FFFFFF" filled={true} />
              <Text style={styles.chatButtonText}>Open Chat</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <LinearGradient
            colors={[getCategoryColor(community.category), theme.colors.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.joinButton}
          >
            <TouchableOpacity
              style={styles.joinButtonTouchable}
              onPress={handleJoin}
              activeOpacity={0.8}
            >
              <CommunitiesIcon size={20} color="#FFFFFF" filled={true} />
              <Text style={styles.joinButtonText}>
                Join This Community
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        )}
      </View>

      {/* Join Community Confirmation Dialog */}
      <ConfirmDialog
        visible={joinDialogVisible}
        title="Join Community"
        message={community ? `Are you sure you want to join "${community.name}"?` : ''}
        confirmText="Join"
        cancelText="Cancel"
        type="primary"
        onConfirm={confirmJoin}
        onCancel={() => setJoinDialogVisible(false)}
      />

      {/* Leave Community Confirmation Dialog */}
      <ConfirmDialog
        visible={leaveDialogVisible}
        title="Leave Community"
        message={community ? `Are you sure you want to leave "${community.name}"?` : ''}
        confirmText="Leave"
        cancelText="Cancel"
        type="destructive"
        onConfirm={confirmLeave}
        onCancel={() => setLeaveDialogVisible(false)}
      />

      {/* Report Community Confirmation Dialog */}
      <ConfirmDialog
        visible={reportDialogVisible}
        title="Report Community"
        message={community ? `Are you sure you want to report "${community.name}"? This will help us keep the platform safe.` : ''}
        confirmText="Report"
        cancelText="Cancel"
        type="destructive"
        onConfirm={confirmReport}
        onCancel={() => setReportDialogVisible(false)}
      />

      {/* Report Success Dialog */}
      <InfoDialog
        visible={reportSuccessDialogVisible}
        title="Thank You"
        message="Your report has been submitted. We will review it shortly."
        buttonText="OK"
        type="success"
        onClose={() => setReportSuccessDialogVisible(false)}
      />

      {/* Share Community Dialog */}
      <InfoDialog
        visible={shareDialogVisible}
        title="Share Community"
        message={`Check out ${community?.name} on CulturalBridge! ${community?.description}`}
        buttonText="OK"
        type="default"
        onClose={() => setShareDialogVisible(false)}
      />

      {/* Info Dialog (for errors and info messages) */}
      <InfoDialog
        visible={infoDialogVisible.visible}
        title={infoDialogVisible.title}
        message={infoDialogVisible.message}
        buttonText="OK"
        type={infoDialogVisible.type}
        onClose={() => setInfoDialogVisible({ visible: false, title: '', message: '', type: 'default' })}
      />

      {/* Options Menu Modal */}
      <Modal
        visible={optionsMenuVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setOptionsMenuVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setOptionsMenuVisible(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={[styles.optionsMenu, { backgroundColor: theme.colors.surface }]}>
                <View style={styles.optionsHeader}>
                  <Text style={[styles.optionsTitle, { color: theme.colors.text }]}>
                    Options
                  </Text>
                  <TouchableOpacity
                    onPress={() => setOptionsMenuVisible(false)}
                    style={styles.closeOptionsButton}
                  >
                    <CloseIcon size={18} color={theme.colors.textSecondary} />
                  </TouchableOpacity>
                </View>

                {isJoined && (
                  <TouchableOpacity
                    style={styles.optionItem}
                    onPress={handleLeave}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.optionText, { color: theme.colors.safetyRed }]}>
                      Leave Community
                    </Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  style={styles.optionItem}
                  onPress={handleShare}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.optionText, { color: theme.colors.text }]}>
                    Share Community
                  </Text>
                </TouchableOpacity>

                {community.socialLinks?.telegram && (
                  <TouchableOpacity
                    style={styles.optionItem}
                    onPress={() => handleSocialLink(community.socialLinks.telegram, 'Telegram')}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.optionText, { color: theme.colors.text }]}>
                      Open Telegram Group
                    </Text>
                  </TouchableOpacity>
                )}

                {community.socialLinks?.whatsapp && (
                  <TouchableOpacity
                    style={styles.optionItem}
                    onPress={() => handleSocialLink(community.socialLinks.whatsapp, 'WhatsApp')}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.optionText, { color: theme.colors.text }]}>
                      Open WhatsApp Group
                    </Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  style={[styles.optionItem, styles.optionItemLast]}
                  onPress={handleReport}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.optionText, { color: theme.colors.safetyRed }]}>
                    Report Community
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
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
    paddingTop: 52,
    paddingBottom: 20,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.4,
  },
  shareButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareButtonContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContainer: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 140, // Extra padding to account for footer (110px paddingBottom) and tab bar
    paddingTop: 24,
  },
  heroCard: {
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  heroHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  categoryIconLarge: {
    width: 80,
    height: 80,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  categoryIconInner: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryBadge: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 14,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  communityName: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 20,
    letterSpacing: -0.7,
    lineHeight: 34,
  },
  memberStatsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  memberIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberStatsText: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    letterSpacing: -0.2,
  },
  growthBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  growthText: {
    fontSize: 12,
    fontWeight: '700',
  },
  sectionCard: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 18,
    borderWidth: 1,
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  sectionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  sectionText: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
    letterSpacing: -0.2,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    padding: 14,
    borderRadius: 12,
    gap: 14,
  },
  bulletDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  bulletText: {
    fontSize: 15,
    flex: 1,
    lineHeight: 22,
    fontWeight: '500',
    letterSpacing: -0.2,
  },
  memberPhotosContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    gap: 12,
  },
  memberCard: {
    width: 100,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  memberAvatarGradient: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    overflow: 'hidden',
  },
  memberAvatar: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberPhotoName: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
    textAlign: 'center',
    letterSpacing: -0.2,
  },
  countryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  memberPhotoCountry: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  ruleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    padding: 16,
    borderRadius: 14,
    gap: 16,
  },
  ruleNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  ruleNumberText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  ruleText: {
    fontSize: 15,
    flex: 1,
    lineHeight: 22,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  footer: {
    padding: 20,
    paddingTop: 20,
    paddingBottom: 110, // Account for bottom tab bar (74px) + safe area + extra padding
    backgroundColor: "#FFFFFF",
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
    minHeight: 100, // Ensure minimum height for visibility
  },
  joinButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  joinButtonTouchable: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 24,
    gap: 10,
  },
  joinButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  actionButtonsContainer: {
    gap: 12,
  },
  chatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderRadius: 16,
    gap: 10,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  chatButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  optionsMenu: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
    paddingBottom: 40,
    maxHeight: '60%',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 20,
  },
  optionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0F2FE',
  },
  optionsTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  closeOptionsButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionItem: {
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  optionItemLast: {
    borderBottomWidth: 0,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
});
