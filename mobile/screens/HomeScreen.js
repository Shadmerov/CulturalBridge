import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useNotifications } from '../context/NotificationContext';
import { normalize, normalizeFont } from '../utils/responsive';
import { MessageIcon, CalendarIcon, CommunitiesIcon, BellIcon, CloseIcon, ProfileIcon, LocationIcon } from '../components/Icons';

export default function HomeScreen() {
  const navigation = useNavigation();
  const theme = useTheme();
  const { notifications, unreadCount, markAllAsRead, updateNotificationTimes } = useNotifications();
  const [notificationsVisible, setNotificationsVisible] = useState(false);

  // Update notification times when modal opens
  useEffect(() => {
    if (notificationsVisible) {
      updateNotificationTimes();
      // Mark all as read when user opens the modal
      markAllAsRead();
    }
  }, [notificationsVisible]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Enhanced Gradient Header */}
      <LinearGradient
        colors={[theme.colors.deepForest, theme.colors.primary, theme.colors.gradientLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <View style={styles.headerLeft}>
            <View style={styles.headerTitleContainer}>
              <Text style={styles.title}>CulturalBridge</Text>
            </View>
            <View style={styles.locationContainer}>
              <LocationIcon size={12} color="#FFFFFF" />
              <Text style={styles.locationText}>Turin, Italy</Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity 
              onPress={() => setNotificationsVisible(true)}
              style={styles.notificationButton}
              activeOpacity={0.7}
            >
              <View style={styles.notificationIconContainer}>
                <LinearGradient
                  colors={['rgba(255, 255, 255, 0.25)', 'rgba(255, 255, 255, 0.15)']}
                  style={styles.notificationIconGradient}
                >
                  <BellIcon size={24} color="#FFFFFF" filled={true} />
                </LinearGradient>
              </View>
              {unreadCount > 0 && (
                <View style={[styles.notificationBadge, { backgroundColor: theme.colors.safetyRed }]}>
                  <Text style={styles.badgeText}>{unreadCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      {/* Enhanced Notifications Modal */}
      <Modal
        visible={notificationsVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setNotificationsVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setNotificationsVisible(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
                {/* Enhanced Modal Header */}
                <LinearGradient
                  colors={[theme.colors.deepForest, theme.colors.primary]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.modalHeaderGradient}
                >
                  <View style={styles.modalHeader}>
                    <View style={styles.modalHeaderLeft}>
                      <View style={styles.modalIconContainer}>
                        <BellIcon size={24} color="#FFFFFF" filled={true} />
                      </View>
                      <Text style={styles.modalTitle}>
                        Notifications
                      </Text>
                      {notifications.length > 0 && (
                        <View style={[styles.modalBadge, { backgroundColor: 'rgba(255, 255, 255, 0.3)' }]}>
                          <Text style={styles.modalBadgeText}>{notifications.length}</Text>
                        </View>
                      )}
                    </View>
                    <TouchableOpacity 
                      onPress={() => setNotificationsVisible(false)}
                      style={styles.modalCloseButton}
                      activeOpacity={0.7}
                    >
                      <View style={styles.modalCloseButtonContainer}>
                        <CloseIcon size={20} color="#FFFFFF" />
                      </View>
                    </TouchableOpacity>
                  </View>
                </LinearGradient>
                
                {notifications.length === 0 ? (
                  <View style={styles.emptyNotificationsContainer}>
                    <View style={[styles.emptyNotificationsIcon, { backgroundColor: theme.colors.primary + '15' }]}>
                      <BellIcon size={48} color={theme.colors.primary} filled={false} />
                    </View>
                    <Text style={[styles.emptyNotificationsTitle, { color: theme.colors.text }]}>
                      No Notifications
                    </Text>
                    <Text style={[styles.emptyNotificationsText, { color: theme.colors.textSecondary }]}>
                      You're all caught up! Check back later for updates.
                    </Text>
                  </View>
                ) : (
                  <ScrollView 
                    style={styles.notificationsList}
                    showsVerticalScrollIndicator={false}
                  >
                    {notifications.map((notification, index) => (
                      <View
                        key={notification.id}
                        style={[
                          styles.notificationItem, 
                          { 
                            borderBottomColor: index < notifications.length - 1 ? theme.colors.border : 'transparent',
                            backgroundColor: theme.colors.surface
                          }
                        ]}
                      >
                        <View style={styles.notificationContent}>
                          <View style={[styles.notificationDot, { backgroundColor: theme.colors.primary }]} />
                          <View style={styles.notificationTextContainer}>
                            <Text style={[styles.notificationTitle, { color: theme.colors.text }]}>
                              {notification.title}
                            </Text>
                            <Text style={[styles.notificationMessage, { color: theme.colors.textSecondary }]}>
                              {notification.message}
                            </Text>
                            <Text style={[styles.notificationTime, { color: theme.colors.textTertiary }]}>
                              {notification.time}
                            </Text>
                          </View>
                        </View>
                      </View>
                    ))}
                  </ScrollView>
                )}
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {/* Enhanced Welcome Section */}
        <View style={styles.welcomeSection}>
          <LinearGradient
            colors={[theme.colors.primary + '08', 'transparent']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.welcomeCard, { borderColor: theme.colors.primary + '20' }]}
          >
            <View style={[styles.welcomeContent, { backgroundColor: theme.colors.surface }]}>
              <View style={styles.welcomeHeader}>
                <LinearGradient
                  colors={[theme.colors.primary, theme.colors.gradientLight, theme.colors.gradientSecondary]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.welcomeIconContainer}
                >
                  <ProfileIcon size={28} color="#FFFFFF" filled={true} />
                </LinearGradient>
                <View style={styles.welcomeTextContainer}>
                  <Text style={[styles.welcomeTitle, { color: theme.colors.text }]}>
                    Welcome back, Marco!
                  </Text>
                  <Text style={[styles.welcomeSubtitle, { color: theme.colors.textSecondary }]}>
                    Discover new connections today
                  </Text>
                </View>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Enhanced Section Title */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Quick Actions</Text>
          <Text style={[styles.sectionSubtitle, { color: theme.colors.textSecondary }]}>
            Get started with these options
          </Text>
        </View>

        {/* Cards Container */}
        <View style={styles.cardsContainer}>
          {/* Enhanced Need Support Card */}
          <TouchableOpacity
            style={[styles.card, styles.cardShadow, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Messages', { screen: 'Chat' })}
          >
            <LinearGradient
              colors={[theme.colors.primary + '12', theme.colors.primary + '05', 'transparent']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.cardGradientOverlay}
            >
              <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                  <LinearGradient
                    colors={[theme.colors.primary, theme.colors.gradientLight, theme.colors.gradientSecondary]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.iconContainerGradient}
                  >
                    <View style={styles.iconContainerInner}>
                      <MessageIcon size={28} color="#FFFFFF" filled={true} />
                    </View>
                  </LinearGradient>
                  <View style={[styles.cardBadge, { backgroundColor: theme.colors.primary }]}>
                    <View style={styles.badgeDot} />
                    <Text style={styles.badgeLabel}>INSTANT</Text>
                  </View>
                </View>
                <View style={styles.cardBody}>
                  <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                    Need Support?
                  </Text>
                  <Text style={[styles.cardDescription, { color: theme.colors.textSecondary }]}>
                    Connect with someone right now for emotional support and guidance
                  </Text>
                </View>
                <View style={[styles.cardFooter, { borderTopColor: theme.colors.primary + '20' }]}>
                  <Text style={[styles.cardAction, { color: theme.colors.primary }]}>
                    Start Chat
                  </Text>
                  <View style={[styles.arrowContainer, { backgroundColor: theme.colors.primary + '15' }]}>
                    <Text style={[styles.arrowIcon, { color: theme.colors.primary }]}>→</Text>
                  </View>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Enhanced Find Activities Card */}
          <TouchableOpacity
            style={[styles.card, styles.cardShadow, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Activities')}
          >
            <LinearGradient
              colors={[theme.colors.success + '12', theme.colors.success + '05', 'transparent']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.cardGradientOverlay}
            >
              <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                  <LinearGradient
                    colors={[theme.colors.success, theme.colors.success, theme.colors.success + 'CC']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.iconContainerGradient}
                  >
                    <View style={styles.iconContainerInner}>
                      <CalendarIcon size={28} color="#FFFFFF" filled={true} />
                    </View>
                  </LinearGradient>
                  <View style={[styles.cardBadge, { backgroundColor: theme.colors.success }]}>
                    <View style={styles.badgeDot} />
                    <Text style={styles.badgeLabel}>TRENDING</Text>
                  </View>
                </View>
                <View style={styles.cardBody}>
                  <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                    Find Activities
                  </Text>
                  <Text style={[styles.cardDescription, { color: theme.colors.textSecondary }]}>
                    Discover exciting events and activities happening in Turin this week
                  </Text>
                </View>
                <View style={[styles.cardFooter, { borderTopColor: theme.colors.success + '20' }]}>
                  <Text style={[styles.cardAction, { color: theme.colors.success }]}>
                    Browse Activities
                  </Text>
                  <View style={[styles.arrowContainer, { backgroundColor: theme.colors.success + '15' }]}>
                    <Text style={[styles.arrowIcon, { color: theme.colors.success }]}>→</Text>
                  </View>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Enhanced Join Communities Card */}
          <TouchableOpacity
            style={[styles.card, styles.cardShadow, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Communities')}
          >
            <LinearGradient
              colors={[theme.colors.warning + '12', theme.colors.warning + '05', 'transparent']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.cardGradientOverlay}
            >
              <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                  <LinearGradient
                    colors={[theme.colors.warning, theme.colors.warning, theme.colors.warning + 'CC']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.iconContainerGradient}
                  >
                    <View style={styles.iconContainerInner}>
                      <CommunitiesIcon size={28} color="#FFFFFF" filled={true} />
                    </View>
                  </LinearGradient>
                  <View style={[styles.cardBadge, { backgroundColor: theme.colors.warning }]}>
                    <View style={styles.badgeDot} />
                    <Text style={styles.badgeLabel}>POPULAR</Text>
                  </View>
                </View>
                <View style={styles.cardBody}>
                  <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                    Join Communities
                  </Text>
                  <Text style={[styles.cardDescription, { color: theme.colors.textSecondary }]}>
                    Connect with people who share your interests and build lasting friendships
                  </Text>
                </View>
                <View style={[styles.cardFooter, { borderTopColor: theme.colors.warning + '20' }]}>
                  <Text style={[styles.cardAction, { color: theme.colors.warning }]}>
                    Explore Communities
                  </Text>
                  <View style={[styles.arrowContainer, { backgroundColor: theme.colors.warning + '15' }]}>
                    <Text style={[styles.arrowIcon, { color: theme.colors.warning }]}>→</Text>
                  </View>
                </View>
              </View>
            </LinearGradient>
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
    paddingTop: normalize(48),
    paddingBottom: normalize(20),
    paddingHorizontal: normalize(20),
    borderBottomLeftRadius: normalize(24),
    borderBottomRightRadius: normalize(24),
    overflow: 'hidden',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.25,
    shadowRadius: normalize(12),
    elevation: 12,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flex: 1,
  },
  headerTitleContainer: {
    marginBottom: normalize(8),
  },
  title: {
    fontSize: normalizeFont(28),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.8,
  },
  locationContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: normalize(12),
    paddingVertical: normalize(6),
    borderRadius: normalize(14),
    marginTop: normalize(6),
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(6),
    borderWidth: normalize(1),
    borderColor: 'rgba(255, 255, 255, 0.35)',
    alignSelf: 'flex-start',
  },
  locationText: {
    fontSize: normalizeFont(12),
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(12),
  },
  notificationButton: {
    position: 'relative',
    padding: normalize(4),
    marginRight: normalize(12),
  },
  notificationIconContainer: {
    width: normalize(44),
    height: normalize(44),
    borderRadius: normalize(12),
    overflow: 'hidden',
  },
  notificationIconGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationBadge: {
    position: 'absolute',
    top: normalize(-2),
    right: normalize(-2),
    borderRadius: normalize(10),
    minWidth: normalize(20),
    height: normalize(20),
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: normalize(6),
    borderWidth: normalize(2),
    borderColor: '#1E3A5F',
    zIndex: 1,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: normalizeFont(11),
    fontWeight: '700',
  },
  avatarButton: {
    padding: normalize(2),
  },
  avatar: {
    width: normalize(38),
    height: normalize(38),
    borderRadius: normalize(19),
    backgroundColor: '#FFFFFF',
    borderWidth: normalize(2),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.2,
    shadowRadius: normalize(4),
    elevation: 3,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    paddingTop: normalize(20),
    paddingBottom: normalize(100),
  },
  welcomeSection: {
    marginBottom: normalize(24),
    paddingHorizontal: normalize(16),
  },
  welcomeCard: {
    borderRadius: normalize(20),
    overflow: 'hidden',
    borderWidth: normalize(1.5),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(12),
    elevation: 4,
  },
  welcomeContent: {
    padding: normalize(20),
  },
  welcomeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(16),
  },
  welcomeIconContainer: {
    width: normalize(64),
    height: normalize(64),
    borderRadius: normalize(18),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.25,
    shadowRadius: normalize(10),
    elevation: 6,
  },
  welcomeTextContainer: {
    flex: 1,
  },
  welcomeTitle: {
    fontSize: normalizeFont(24),
    fontWeight: '800',
    marginBottom: normalize(4),
    letterSpacing: -0.5,
  },
  welcomeSubtitle: {
    fontSize: normalizeFont(15),
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  sectionHeader: {
    paddingHorizontal: normalize(16),
    marginBottom: normalize(20),
  },
  sectionTitle: {
    fontSize: normalizeFont(22),
    fontWeight: '800',
    marginBottom: normalize(4),
    letterSpacing: -0.4,
  },
  sectionSubtitle: {
    fontSize: normalizeFont(14),
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  cardsContainer: {
    flex: 1,
    paddingHorizontal: normalize(16),
    paddingBottom: normalize(16),
  },
  card: {
    borderRadius: normalize(24),
    marginBottom: normalize(20),
    borderWidth: normalize(1.5),
    overflow: 'hidden',
  },
  cardGradientOverlay: {
    borderRadius: normalize(24),
  },
  cardContent: {
    padding: normalize(24),
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: normalize(20),
  },
  iconContainerGradient: {
    width: normalize(64),
    height: normalize(64),
    borderRadius: normalize(18),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.25,
    shadowRadius: normalize(10),
    elevation: 8,
  },
  iconContainerInner: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: normalize(14),
    paddingVertical: normalize(8),
    borderRadius: normalize(16),
    gap: normalize(6),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: normalize(3) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(6),
    elevation: 3,
  },
  badgeDot: {
    width: normalize(6),
    height: normalize(6),
    borderRadius: normalize(3),
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
  },
  badgeLabel: {
    color: '#FFFFFF',
    fontSize: normalizeFont(11),
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  cardBody: {
    marginBottom: normalize(20),
  },
  cardTitle: {
    fontSize: normalizeFont(22),
    fontWeight: '800',
    marginBottom: normalize(8),
    letterSpacing: -0.5,
    lineHeight: normalize(28),
  },
  cardDescription: {
    fontSize: normalizeFont(15),
    lineHeight: normalize(22),
    letterSpacing: -0.2,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: normalize(16),
    borderTopWidth: normalize(1.5),
  },
  cardAction: {
    fontSize: normalizeFont(16),
    fontWeight: '800',
    letterSpacing: 0.2,
    flex: 1,
  },
  arrowContainer: {
    width: normalize(36),
    height: normalize(36),
    borderRadius: normalize(18),
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: normalize(12),
  },
  arrowIcon: {
    fontSize: normalizeFont(18),
    fontWeight: '700',
  },
  cardShadow: {
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.12,
    shadowRadius: normalize(16),
    elevation: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(30, 58, 95, 0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: normalize(28),
    borderTopRightRadius: normalize(28),
    maxHeight: '85%',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(-8) },
    shadowOpacity: 0.3,
    shadowRadius: normalize(24),
    elevation: 20,
    overflow: 'hidden',
  },
  modalHeaderGradient: {
    paddingTop: normalize(16),
    paddingBottom: normalize(20),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: normalize(20),
  },
  modalHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(12),
    flex: 1,
  },
  modalIconContainer: {
    width: normalize(40),
    height: normalize(40),
    borderRadius: normalize(12),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: normalizeFont(24),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  modalCloseButton: {
    width: normalize(40),
    height: normalize(40),
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseButtonContainer: {
    width: normalize(36),
    height: normalize(36),
    borderRadius: normalize(18),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationsList: {
    paddingTop: normalize(8),
  },
  notificationItem: {
    paddingHorizontal: normalize(20),
    paddingVertical: normalize(20),
    borderBottomWidth: normalize(1),
  },
  notificationContent: {
    flexDirection: 'row',
    gap: normalize(14),
  },
  notificationDot: {
    width: normalize(10),
    height: normalize(10),
    borderRadius: normalize(5),
    marginTop: normalize(6),
  },
  notificationTextContainer: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: normalizeFont(17),
    fontWeight: '700',
    marginBottom: normalize(6),
    letterSpacing: -0.3,
  },
  notificationMessage: {
    fontSize: normalizeFont(15),
    lineHeight: normalize(22),
    marginBottom: normalize(8),
    letterSpacing: -0.2,
  },
  notificationTime: {
    fontSize: normalizeFont(13),
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  modalBadge: {
    marginLeft: normalize(8),
    paddingHorizontal: normalize(8),
    paddingVertical: normalize(4),
    borderRadius: normalize(10),
    minWidth: normalize(24),
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBadgeText: {
    color: '#FFFFFF',
    fontSize: normalizeFont(12),
    fontWeight: '700',
  },
  emptyNotificationsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: normalize(60),
    paddingHorizontal: normalize(40),
  },
  emptyNotificationsIcon: {
    width: normalize(100),
    height: normalize(100),
    borderRadius: normalize(50),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalize(24),
  },
  emptyNotificationsTitle: {
    fontSize: normalizeFont(22),
    fontWeight: '800',
    marginBottom: normalize(12),
    letterSpacing: -0.4,
  },
  emptyNotificationsText: {
    fontSize: normalizeFont(15),
    textAlign: 'center',
    lineHeight: normalize(22),
    letterSpacing: -0.2,
  },
});
