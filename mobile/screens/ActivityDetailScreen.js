import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useNotifications } from '../context/NotificationContext';
import { normalize, normalizeFont } from '../utils/responsive';
import { usePersistence } from '../hooks/usePersistence';
import { CalendarIcon, ClockIcon, LocationIcon, PeopleIcon, ProfileIcon, ArrowBackIcon, MoreVerticalIcon, CloseIcon, LanguageIcon, OutdoorIcon, FoodIcon, GamesIcon, CultureIcon, DocumentIcon, LightbulbIcon, BackpackIcon, CheckIcon } from '../components/Icons';
import ConfirmDialog from '../components/ConfirmDialog';
import InfoDialog from '../components/InfoDialog';

/**
 * Phase 3: Activity Detail Screen
 * Join Flow: Alert.alert for confirmation before joining (Fixing P3-5)
 */
export default function ActivityDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const theme = useTheme();
  const { addNotification } = useNotifications();
  const activity = route.params?.activity;
  const [joinDialogVisible, setJoinDialogVisible] = useState(false);

  const { isJoined, join, leave } = usePersistence('joinedActivities', activity?.id);
  const [optionsMenuVisible, setOptionsMenuVisible] = useState(false);
  const [leaveDialogVisible, setLeaveDialogVisible] = useState(false);
  const [reportDialogVisible, setReportDialogVisible] = useState(false);
  const [reportSuccessDialogVisible, setReportSuccessDialogVisible] = useState(false);
  const [shareDialogVisible, setShareDialogVisible] = useState(false);

  if (!activity) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text style={{ color: theme.colors.text }}>Activity not found</Text>
      </SafeAreaView>
    );
  }

  const handleJoin = () => {
    // Confirmation dialog before joining (Fixing P3-5)
    setJoinDialogVisible(true);
  };

  const confirmJoin = async () => {
    await join();
    setJoinDialogVisible(false);
    // Add notification
    addNotification(
      'Activity Joined!',
      `You've successfully joined "${activity.name}". Don't forget to check the details!`
    );
    navigation.navigate('ActivityConfirmation', { activity });
  };

  const handleOptionsPress = () => {
    setOptionsMenuVisible(true);
  };

  const handleShare = () => {
    setOptionsMenuVisible(false);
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
      'Activity Left',
      `You've left "${activity.name}". You can rejoin anytime from the Activities tab.`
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

  const getCategoryColor = (category) => {
    // All categories use blue to match app theme
    return theme.colors.primary;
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
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <View style={styles.backButtonContainer}>
            <ArrowBackIcon size={24} color="#FFFFFF" />
          </View>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Activity Details</Text>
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

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {/* Enhanced Hero Section */}
        <View style={styles.heroCard}>
          <View style={styles.heroHeader}>
            <LinearGradient
              colors={[getCategoryColor(activity.category) + '20', getCategoryColor(activity.category) + '10']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.categoryIconLargeGradient}
            >
              <View style={[styles.categoryIconLarge, { backgroundColor: 'transparent' }]}>
                {activity.category === 'Language' ? <LanguageIcon size={36} color={getCategoryColor(activity.category)} filled={true} /> :
                 activity.category === 'Outdoor' ? <OutdoorIcon size={36} color={getCategoryColor(activity.category)} filled={true} /> :
                 activity.category === 'Food' ? <FoodIcon size={36} color={getCategoryColor(activity.category)} filled={true} /> :
                 activity.category === 'Games' ? <GamesIcon size={36} color={getCategoryColor(activity.category)} filled={true} /> :
                 <CultureIcon size={36} color={getCategoryColor(activity.category)} filled={true} />}
              </View>
            </LinearGradient>
            <LinearGradient
              colors={[getCategoryColor(activity.category), getCategoryColor(activity.category) + 'DD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.categoryBadgeGradient}
            >
              <Text style={styles.categoryText}>{activity.category}</Text>
            </LinearGradient>
          </View>
        
          {/* Activity Name */}
          <Text style={[styles.activityName, { color: theme.colors.text }]}>
            {activity.name}
          </Text>
          
          {/* Enhanced Attendees Info */}
          <View style={[styles.attendeesBar, { backgroundColor: theme.colors.backgroundSecondary }]}>
            <View style={[styles.attendeesIconContainer, { backgroundColor: getCategoryColor(activity.category) + '15' }]}>
              <PeopleIcon size={18} color={getCategoryColor(activity.category)} />
            </View>
            <Text style={[styles.attendeesText, { color: theme.colors.text }]}>
              {activity.attendees} / {activity.maxAttendees} joined
            </Text>
            <View style={styles.progressBarContainer}>
              <LinearGradient
                colors={[getCategoryColor(activity.category), getCategoryColor(activity.category) + 'DD']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.progressBar, { 
                  width: `${(activity.attendees / activity.maxAttendees) * 100}%`,
                }]}
              />
            </View>
          </View>
        </View>

        {/* Key Info Cards */}
        <View style={styles.infoCardsGrid}>
          <View style={[styles.infoCard, { backgroundColor: theme.colors.surface }]}>
            <View style={[styles.infoIconContainer, { backgroundColor: theme.colors.tintIndigo }]}>
              <CalendarIcon size={20} color={theme.colors.primary} filled={true} />
            </View>
            <Text style={[styles.infoCardLabel, { color: theme.colors.textSecondary }]}>Date</Text>
            <Text style={[styles.infoCardValue, { color: theme.colors.text }]}>{activity.date}</Text>
          </View>

          <View style={[styles.infoCard, { backgroundColor: theme.colors.surface }]}>
            <View style={[styles.infoIconContainer, { backgroundColor: theme.colors.tintBlue }]}>
              <ClockIcon size={20} color={theme.colors.primary} />
            </View>
            <Text style={[styles.infoCardLabel, { color: theme.colors.textSecondary }]}>Time</Text>
            <Text style={[styles.infoCardValue, { color: theme.colors.text }]} numberOfLines={1}>{activity.time}</Text>
          </View>
        </View>

        {/* Location Card */}
        <View style={[styles.locationCard, { backgroundColor: theme.colors.surface }]}>
          <View style={[styles.locationIconContainer, { backgroundColor: theme.colors.tintYellow }]}>
            <LocationIcon size={24} color={theme.colors.warning} />
          </View>
          <View style={styles.locationContent}>
            <Text style={[styles.locationLabel, { color: theme.colors.textSecondary }]}>Location</Text>
            <Text style={[styles.locationValue, { color: theme.colors.text }]}>{activity.location}</Text>
          </View>
        </View>

        {/* Organizer Card */}
        <View style={[styles.organizerCard, { backgroundColor: theme.colors.surface }]}>
          <View style={[styles.organizerAvatar, { backgroundColor: theme.colors.surface }]}>
            <ProfileIcon size={24} color={theme.colors.primary} filled={true} />
          </View>
          <View style={styles.organizerContent}>
            <Text style={[styles.organizerLabel, { color: theme.colors.textSecondary }]}>Organized by</Text>
            <Text style={[styles.organizerName, { color: theme.colors.text }]}>{activity.organizer}</Text>
          </View>
          <TouchableOpacity style={[styles.contactButton, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.contactButtonText, { color: theme.colors.primary }]}>Contact</Text>
          </TouchableOpacity>
        </View>

        {/* Description */}
        <View style={[styles.sectionCard, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.sectionHeader}>
            <DocumentIcon size={24} color={theme.colors.primary} />
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Description</Text>
          </View>
          <Text style={[styles.sectionText, { color: theme.colors.textSecondary }]}>
            {activity.description}
          </Text>
        </View>

        {/* What to Know */}
        <View style={[styles.sectionCard, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.sectionHeader}>
            <LightbulbIcon size={24} color={theme.colors.primary} />
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>What to Know</Text>
          </View>
          {activity.whatToKnow.map((item, index) => (
            <View key={index} style={[styles.bulletItem, { backgroundColor: theme.colors.surface }]}>
              <View style={[styles.bulletDot, { backgroundColor: theme.colors.primary }]} />
              <Text style={[styles.bulletText, { color: theme.colors.text }]}>
                {item}
              </Text>
            </View>
          ))}
        </View>

        {/* What to Bring */}
        <View style={[styles.sectionCard, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.sectionHeader}>
            <BackpackIcon size={24} color={theme.colors.primary} />
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>What to Bring</Text>
          </View>
          <Text style={[styles.sectionText, { color: theme.colors.text }]}>
            {activity.whatToBring}
          </Text>
        </View>
      </ScrollView>

      {/* Enhanced Join Button */}
      <View style={styles.footer}>
        {isJoined ? (
          <View style={[styles.joinButton, styles.joinButtonDisabled]}>
            <View style={styles.joinButtonContent}>
              <CheckIcon size={18} color={theme.colors.textSecondary} />
              <Text style={[styles.joinButtonText, { color: theme.colors.textSecondary }]}>
                Already Joined
              </Text>
            </View>
          </View>
        ) : (
          <LinearGradient
            colors={[theme.colors.deepForest, getCategoryColor(activity.category), theme.colors.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.joinButtonGradient}
          >
            <TouchableOpacity
              style={styles.joinButtonTouchable}
              onPress={handleJoin}
              activeOpacity={0.8}
            >
              <View style={styles.joinIconContainer}>
                <CheckIcon size={18} color="#FFFFFF" />
              </View>
              <Text style={styles.joinButtonText}>
                Join This Activity
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        )}
      </View>

      {/* Join Activity Confirmation Dialog */}
      <ConfirmDialog
        visible={joinDialogVisible}
        title="Join Activity"
        message={activity ? `Are you sure you want to join "${activity.name}"?` : ''}
        confirmText="Join"
        cancelText="Cancel"
        type="primary"
        onConfirm={confirmJoin}
        onCancel={() => setJoinDialogVisible(false)}
      />

      {/* Leave Activity Confirmation Dialog */}
      <ConfirmDialog
        visible={leaveDialogVisible}
        title="Leave Activity"
        message={activity ? `Are you sure you want to leave "${activity.name}"?` : ''}
        confirmText="Leave"
        cancelText="Cancel"
        type="destructive"
        onConfirm={confirmLeave}
        onCancel={() => setLeaveDialogVisible(false)}
      />

      {/* Report Activity Confirmation Dialog */}
      <ConfirmDialog
        visible={reportDialogVisible}
        title="Report Activity"
        message={activity ? `Are you sure you want to report "${activity.name}"? This will help us keep the platform safe.` : ''}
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

      {/* Share Activity Dialog */}
      <InfoDialog
        visible={shareDialogVisible}
        title="Share Activity"
        message={`Check out ${activity?.name} on CulturalBridge! ${activity?.description}`}
        buttonText="OK"
        type="default"
        onClose={() => setShareDialogVisible(false)}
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
                      Leave Activity
                    </Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  style={styles.optionItem}
                  onPress={handleShare}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.optionText, { color: theme.colors.text }]}>
                    Share Activity
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.optionItem, styles.optionItemLast]}
                  onPress={handleReport}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.optionText, { color: theme.colors.safetyRed }]}>
                    Report Activity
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
  shareButton: {
    width: normalize(44),
    height: normalize(44),
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareButtonContainer: {
    width: normalize(40),
    height: normalize(40),
    borderRadius: normalize(20),
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: normalize(1),
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: normalize(20),
    paddingBottom: normalize(120),
  },
  heroCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: normalize(24),
    marginBottom: normalize(20),
    padding: normalize(24),
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(16),
    elevation: 8,
  },
  heroHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: normalize(16),
  },
  categoryIconLargeGradient: {
    width: normalize(64),
    height: normalize(64),
    borderRadius: normalize(16),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(8),
    elevation: 4,
    overflow: 'hidden',
  },
  categoryIconLarge: {
    width: '100%',
    height: '100%',
    borderRadius: normalize(16),
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryBadgeGradient: {
    paddingHorizontal: normalize(18),
    paddingVertical: normalize(8),
    borderRadius: normalize(20),
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.2,
    shadowRadius: normalize(6),
    elevation: 5,
    overflow: 'hidden',
  },
  categoryText: {
    fontSize: normalizeFont(13),
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  activityName: {
    fontSize: normalizeFont(26),
    fontWeight: '800',
    marginBottom: normalize(20),
    letterSpacing: -0.5,
    lineHeight: normalize(34),
    marginTop: normalize(4),
  },
  attendeesBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: normalize(14),
    borderRadius: normalize(14),
    gap: normalize(12),
    backgroundColor: "#F1F5F9", // theme.colors.backgroundSecondary
    borderWidth: normalize(1),
    borderColor: '#E8E8E8',
  },
  attendeesIconContainer: {
    width: normalize(36),
    height: normalize(36),
    borderRadius: normalize(10),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: normalize(1) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(3),
    elevation: 2,
  },
  attendeesText: {
    fontSize: normalizeFont(14),
    fontWeight: '600',
    flex: 1,
    letterSpacing: -0.2,
  },
  progressBarContainer: {
    width: normalize(70),
    height: normalize(8),
    backgroundColor: '#E0E0E0',
    borderRadius: normalize(4),
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: normalize(4),
  },
  infoCardsGrid: {
    flexDirection: 'row',
    gap: normalize(14),
    marginBottom: normalize(20),
  },
  infoCard: {
    flex: 1,
    padding: normalize(20),
    borderRadius: normalize(20),
    borderWidth: normalize(1.5),
    borderColor: '#F1F5F9',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(12),
    elevation: 5,
  },
  infoIconContainer: {
    width: normalize(48),
    height: normalize(48),
    borderRadius: normalize(14),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalize(14),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  infoCardLabel: {
    fontSize: normalizeFont(12),
    fontWeight: '700',
    marginBottom: normalize(6),
    letterSpacing: 0.2,
  },
  infoCardValue: {
    fontSize: normalizeFont(16),
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  locationCard: {
    flexDirection: 'row',
    padding: normalize(20),
    borderRadius: normalize(20),
    marginBottom: normalize(20),
    borderWidth: normalize(1.5),
    borderColor: '#F1F5F9',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(12),
    elevation: 5,
  },
  locationIconContainer: {
    width: normalize(56),
    height: normalize(56),
    borderRadius: normalize(16),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: normalize(16),
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  locationContent: {
    flex: 1,
    justifyContent: 'center',
  },
  locationLabel: {
    fontSize: normalizeFont(12),
    fontWeight: '700',
    marginBottom: normalize(6),
    letterSpacing: 0.2,
  },
  locationValue: {
    fontSize: normalizeFont(16),
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  organizerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: normalize(20),
    borderRadius: normalize(20),
    marginBottom: normalize(20),
    borderWidth: normalize(1.5),
    borderColor: '#F1F5F9',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(12),
    elevation: 5,
  },
  organizerAvatar: {
    width: normalize(56),
    height: normalize(56),
    borderRadius: normalize(28),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: normalize(16),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  organizerContent: {
    flex: 1,
  },
  organizerLabel: {
    fontSize: normalizeFont(12),
    fontWeight: '700',
    marginBottom: normalize(4),
    letterSpacing: 0.2,
  },
  organizerName: {
    fontSize: normalizeFont(17),
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  contactButton: {
    paddingHorizontal: normalize(20),
    paddingVertical: normalize(12),
    borderRadius: normalize(14),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  contactButtonText: {
    fontSize: normalizeFont(13),
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  sectionCard: {
    padding: normalize(22),
    borderRadius: normalize(20),
    marginBottom: normalize(18),
    borderWidth: normalize(1.5),
    borderColor: '#F1F5F9',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(12),
    elevation: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: normalize(16),
    gap: normalize(12),
  },
  sectionTitle: {
    fontSize: normalizeFont(20),
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  sectionText: {
    fontSize: normalizeFont(16),
    lineHeight: normalize(24),
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: normalize(12),
    padding: normalize(14),
    borderRadius: normalize(12),
    gap: normalize(14),
  },
  bulletDot: {
    width: normalize(10),
    height: normalize(10),
    borderRadius: normalize(5),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.2,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  bulletText: {
    fontSize: normalizeFont(15),
    flex: 1,
    lineHeight: normalize(22),
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  footer: {
    padding: normalize(20),
    paddingBottom: normalize(110),
    backgroundColor: "#FFFFFF",
    borderTopWidth: normalize(1),
    borderTopColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: normalize(-6) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(12),
    elevation: 12,
  },
  joinButtonGradient: {
    borderRadius: normalize(18),
    overflow: 'hidden',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.35,
    shadowRadius: normalize(12),
    elevation: 10,
  },
  joinButton: {
    borderRadius: normalize(18),
    overflow: 'hidden',
  },
  joinButtonDisabled: {
    backgroundColor: '#F1F5F9',
    paddingVertical: normalize(18),
    paddingHorizontal: normalize(24),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: normalize(1.5),
    borderColor: '#E2E8F0',
  },
  joinButtonTouchable: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: normalize(18),
    paddingHorizontal: normalize(24),
    gap: normalize(12),
    backgroundColor: 'transparent',
  },
  joinButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(8),
  },
  joinIconContainer: {
    width: normalize(32),
    height: normalize(32),
    borderRadius: normalize(16),
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: normalize(1),
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  joinButtonText: {
    fontSize: normalizeFont(18),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  optionsMenu: {
    borderTopLeftRadius: normalize(24),
    borderTopRightRadius: normalize(24),
    paddingTop: normalize(20),
    paddingBottom: normalize(40),
    maxHeight: '60%',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(-8) },
    shadowOpacity: 0.3,
    shadowRadius: normalize(24),
    elevation: 20,
  },
  optionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: normalize(20),
    paddingBottom: normalize(16),
    borderBottomWidth: normalize(1),
    borderBottomColor: '#E0F2FE',
  },
  optionsTitle: {
    fontSize: normalizeFont(20),
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  closeOptionsButton: {
    width: normalize(32),
    height: normalize(32),
    borderRadius: normalize(16),
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionItem: {
    paddingHorizontal: normalize(20),
    paddingVertical: normalize(18),
    borderBottomWidth: normalize(1),
    borderBottomColor: '#F1F5F9',
  },
  optionItemLast: {
    borderBottomWidth: 0,
  },
  optionText: {
    fontSize: normalizeFont(16),
    fontWeight: '600',
    letterSpacing: -0.2,
  },
});

