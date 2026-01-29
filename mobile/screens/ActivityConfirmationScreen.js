import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { normalize, normalizeFont } from '../utils/responsive';
import { usePersistence } from '../hooks/usePersistence';
import { CalendarIcon, ClockIcon, LocationIcon, CheckIcon, StarIcon, HomeIcon, ArrowRightIcon, CloseIcon } from '../components/Icons';
import ConfirmDialog from '../components/ConfirmDialog';

/**
 * Phase 3: Activity Confirmation Screen
 * Leave Activity button (Fixing P3-6)
 */
export default function ActivityConfirmationScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const theme = useTheme();
  const activity = route.params?.activity;
  const [leaveDialogVisible, setLeaveDialogVisible] = useState(false);

  const { isJoined, leave } = usePersistence('joinedActivities', activity?.id);

  // Animation values
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    // Success animation sequence
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const getCategoryColor = (category) => {
    // All categories use blue to match app theme
    return theme.colors.primary;
  };

  if (!activity) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text style={{ color: theme.colors.text }}>Activity not found</Text>
      </SafeAreaView>
    );
  }

  const handleLeave = () => {
    setLeaveDialogVisible(true);
  };

  const confirmLeave = async () => {
    await leave();
    setLeaveDialogVisible(false);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Enhanced Gradient Header */}
      <LinearGradient
        colors={[theme.colors.deepForest, getCategoryColor(activity?.category), theme.colors.primary, theme.colors.gradientLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <TouchableOpacity
          onPress={() => navigation.navigate('Home')}
          style={styles.closeButton}
          activeOpacity={0.7}
        >
          <View style={styles.closeButtonContainer}>
            <CloseIcon size={24} color="#FFFFFF" />
          </View>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Success!</Text>
        </View>
        <View style={styles.placeholder} />
      </LinearGradient>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {/* Animated Success Section */}
        <Animated.View 
          style={[
            styles.successContainer,
            {
              transform: [{ scale: scaleAnim }],
            }
          ]}
        >
          <LinearGradient
            colors={[getCategoryColor(activity?.category) + '25', getCategoryColor(activity?.category) + '10']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.successCircle}
          >
            <LinearGradient
              colors={[getCategoryColor(activity?.category), getCategoryColor(activity?.category) + 'DD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.checkIconContainer}
            >
              <CheckIcon size={52} color="#FFFFFF" />
            </LinearGradient>
          </LinearGradient>
          <Text style={[styles.successTitle, { color: theme.colors.text }]}>
            You're All Set!
          </Text>
          <Text style={[styles.successSubtitle, { color: theme.colors.textSecondary }]}>
            Successfully joined the activity
          </Text>
        </Animated.View>

        {/* Activity Info Card */}
        <Animated.View 
          style={[
            styles.infoCard, 
            styles.cardShadow,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }
          ]}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(activity?.category) }]}>
              <Text style={styles.categoryText}>{activity?.category}</Text>
            </View>
          </View>
          
          <Text style={[styles.activityName, { color: theme.colors.text }]}>
            {activity?.name}
          </Text>

          <View style={styles.infoGrid}>
            <View style={[styles.infoItem, { backgroundColor: theme.colors.surface }]}>
              <View style={[styles.infoIconContainer, { backgroundColor: theme.colors.tintIndigo }]}>
                <CalendarIcon size={18} color={theme.colors.primary} filled={true} />
              </View>
              <View style={styles.infoContent}>
                <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>Date</Text>
                <Text style={[styles.infoValue, { color: theme.colors.text }]}>
                  {activity?.date}
                </Text>
              </View>
            </View>

            <View style={[styles.infoItem, { backgroundColor: theme.colors.surface }]}>
              <View style={[styles.infoIconContainer, { backgroundColor: theme.colors.tintBlue }]}>
                <ClockIcon size={18} color={theme.colors.primary} />
              </View>
              <View style={styles.infoContent}>
                <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>Time</Text>
                <Text style={[styles.infoValue, { color: theme.colors.text }]}>
                  {activity?.time}
                </Text>
              </View>
            </View>

            <View style={[styles.infoItem, { backgroundColor: theme.colors.surface }]}>
              <View style={[styles.infoIconContainer, { backgroundColor: theme.colors.tintYellow }]}>
                <LocationIcon size={18} color={theme.colors.warning} />
              </View>
              <View style={styles.infoContent}>
                <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>Location</Text>
                <Text style={[styles.infoValue, { color: theme.colors.text }]} numberOfLines={2}>
                  {activity?.location}
                </Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Next Steps */}
        <Animated.View 
          style={[
            styles.nextStepsCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }
          ]}
        >
          <View style={styles.nextStepsHeader}>
            <View style={[styles.nextStepsIcon, { backgroundColor: theme.colors.primary + '20' }]}>
              <StarIcon size={20} color={theme.colors.primary} filled={true} />
            </View>
            <Text style={[styles.nextStepsTitle, { color: theme.colors.text }]}>
              What's Next?
            </Text>
          </View>
          
          <View style={styles.stepsList}>
            <View style={[styles.stepItem, { backgroundColor: theme.colors.surface }]}>
              <View style={[styles.stepNumber, { backgroundColor: theme.colors.primary }]}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <Text style={[styles.stepText, { color: theme.colors.text }]}>
                You'll receive a reminder 24 hours before the activity
              </Text>
            </View>

            <View style={[styles.stepItem, { backgroundColor: theme.colors.surface }]}>
              <View style={[styles.stepNumber, { backgroundColor: theme.colors.primary }]}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <Text style={[styles.stepText, { color: theme.colors.text }]}>
                Check Messages tab for organizer updates
              </Text>
            </View>

            <View style={[styles.stepItem, { backgroundColor: theme.colors.surface }]}>
              <View style={[styles.stepNumber, { backgroundColor: theme.colors.primary }]}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <Text style={[styles.stepText, { color: theme.colors.text }]}>
                Arrive on time at the location
              </Text>
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Footer Actions */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.primaryButton, { backgroundColor: "#FFFFFF", borderWidth: normalize(2), borderColor: theme.colors.primary }]}
          onPress={() => navigation.navigate('Home')}
          activeOpacity={0.8}
        >
          <HomeIcon size={20} color={theme.colors.primary} filled={true} />
          <Text style={[styles.primaryButtonText, { color: theme.colors.primary }]}>
            Back to Home
          </Text>
        </TouchableOpacity>

        <View style={styles.buttonRow}>
          <LinearGradient
            colors={[theme.colors.deepForest, theme.colors.primary, theme.colors.gradientLight]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.secondaryButtonGradient}
          >
            <TouchableOpacity
              onPress={() => navigation.navigate('Activities')}
              activeOpacity={0.8}
              style={styles.secondaryButton}
            >
              <Text style={styles.secondaryButtonText}>
                More Activities
              </Text>
            </TouchableOpacity>
          </LinearGradient>

          {/* Leave Activity Button (Fixing P3-6) */}
          <TouchableOpacity
            style={[styles.leaveButton, { borderColor: theme.colors.safetyRed, backgroundColor: theme.colors.surface }]}
            onPress={handleLeave}
            activeOpacity={0.8}
          >
            <Text style={[styles.leaveButtonText, { color: theme.colors.safetyRed }]}>
              Leave
            </Text>
          </TouchableOpacity>
        </View>
      </View>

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
  closeButton: {
    width: normalize(44),
    height: normalize(44),
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonContainer: {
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
    marginTop: normalize(24),
  },
  successCircle: {
    width: normalize(160),
    height: normalize(160),
    borderRadius: normalize(80),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalize(28),
    borderWidth: normalize(4),
    borderColor: '#FFFFFF',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(8) },
    shadowOpacity: 0.35,
    shadowRadius: normalize(16),
    elevation: 10,
  },
  checkIconContainer: {
    width: normalize(120),
    height: normalize(120),
    borderRadius: normalize(60),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.3,
    shadowRadius: normalize(8),
    elevation: 6,
    overflow: 'hidden',
  },
  successTitle: {
    fontSize: normalizeFont(30),
    fontWeight: '800',
    marginBottom: normalize(12),
    letterSpacing: -0.7,
    textAlign: 'center',
    lineHeight: normalize(38),
  },
  successSubtitle: {
    fontSize: normalizeFont(17),
    textAlign: 'center',
    fontWeight: '600',
    letterSpacing: -0.2,
    lineHeight: normalize(24),
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: normalize(22),
    padding: normalize(24),
    marginBottom: normalize(24),
    borderWidth: normalize(1.5),
    borderColor: '#F1F5F9',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(16),
    elevation: 8,
  },
  cardShadow: {
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(16),
    elevation: 8,
  },
  cardHeader: {
    marginBottom: normalize(18),
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: normalize(16),
    paddingVertical: normalize(10),
    borderRadius: normalize(16),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(3) },
    shadowOpacity: 0.3,
    shadowRadius: normalize(6),
    elevation: 4,
    overflow: 'hidden',
  },
  categoryText: {
    fontSize: normalizeFont(13),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.4,
  },
  activityName: {
    fontSize: normalizeFont(24),
    fontWeight: '800',
    marginBottom: normalize(24),
    letterSpacing: -0.5,
    lineHeight: normalize(32),
  },
  infoGrid: {
    gap: normalize(14),
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: normalize(16),
    borderRadius: normalize(14),
    gap: normalize(14),
  },
  infoIconContainer: {
    width: normalize(48),
    height: normalize(48),
    borderRadius: normalize(12),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: normalizeFont(12),
    fontWeight: '700',
    marginBottom: normalize(6),
    letterSpacing: 0.2,
  },
  infoValue: {
    fontSize: normalizeFont(16),
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  nextStepsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: normalize(22),
    padding: normalize(24),
    marginBottom: normalize(24),
    borderWidth: normalize(1.5),
    borderColor: '#F1F5F9',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(16),
    elevation: 8,
  },
  nextStepsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: normalize(20),
    gap: normalize(12),
  },
  nextStepsIcon: {
    width: normalize(44),
    height: normalize(44),
    borderRadius: normalize(12),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  nextStepsTitle: {
    fontSize: normalizeFont(22),
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  stepsList: {
    gap: normalize(16),
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: normalize(16),
    borderRadius: normalize(14),
    gap: normalize(16),
  },
  stepNumber: {
    width: normalize(36),
    height: normalize(36),
    borderRadius: normalize(18),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(3) },
    shadowOpacity: 0.3,
    shadowRadius: normalize(6),
    elevation: 4,
  },
  stepNumberText: {
    fontSize: normalizeFont(16),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  stepText: {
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
    gap: normalize(16),
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: normalize(18),
    paddingVertical: normalize(18),
    gap: normalize(12),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.2,
    shadowRadius: normalize(8),
    elevation: 5,
  },
  primaryButtonText: {
    fontSize: normalizeFont(17),
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: normalize(14),
  },
  secondaryButtonGradient: {
    flex: 1,
    borderRadius: normalize(16),
    overflow: 'hidden',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.35,
    shadowRadius: normalize(10),
    elevation: 6,
  },
  secondaryButton: {
    flex: 1,
    borderRadius: normalize(16),
    paddingVertical: normalize(16),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  secondaryButtonText: {
    fontSize: normalizeFont(16),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  leaveButton: {
    flex: 1,
    borderRadius: normalize(16),
    paddingVertical: normalize(16),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: normalize(2),
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(8),
    elevation: 4,
  },
  leaveButtonText: {
    fontSize: normalizeFont(16),
    fontWeight: '800',
    letterSpacing: 0.3,
  },
});
