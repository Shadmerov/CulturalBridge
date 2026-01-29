import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useJoinedItems } from '../hooks/usePersistence';
import { normalize, normalizeFont } from '../utils/responsive';
import { CalendarIcon, CommunitiesIcon, MessageIcon, LocationIcon, ClockIcon, PeopleIcon, SettingsIcon, StarIcon, LanguageIcon, OutdoorIcon, FoodIcon, GamesIcon, CultureIcon, HobbyIcon } from '../components/Icons';
import ConfirmDialog from '../components/ConfirmDialog';
import AsyncStorage from '@react-native-async-storage/async-storage';
import communitiesData from '../data/communities.json';
import activitiesData from '../data/activities.json';

const STORAGE_KEY_PREFIX = 'chat_conversation_';
const COMMUNITY_CHAT_PREFIX = 'community_chat_';

/**
 * Phase 4: Community Infrastructure
 * Leave Community feature in Profile section (Fixing P3-11)
 */
export default function ProfileScreen() {
  const navigation = useNavigation();
  const theme = useTheme();
  const { joinedItems: joinedCommunities, refresh: refreshCommunities } = useJoinedItems('joinedCommunities');
  const { joinedItems: joinedActivities, refresh: refreshActivities } = useJoinedItems('joinedActivities');
  const [joinedCommunitiesList, setJoinedCommunitiesList] = useState([]);
  const [joinedActivitiesList, setJoinedActivitiesList] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [conversationCount, setConversationCount] = useState(0);
  const [leaveCommunityDialog, setLeaveCommunityDialog] = useState({ visible: false, community: null });
  const [leaveActivityDialog, setLeaveActivityDialog] = useState({ visible: false, activity: null });
  const [userProfile, setUserProfile] = useState({
    name: 'Marco Rossi',
    email: 'marco.rossi@polito.it',
    location: 'Turin, Italy',
  });

  useEffect(() => {
    loadUserProfile();
    loadJoinedCommunities();
    loadJoinedActivities();
    loadConversationCount();
  }, [joinedCommunities, joinedActivities]);

  const loadUserProfile = async () => {
    try {
      const stored = await AsyncStorage.getItem('userProfile');
      if (stored) {
        setUserProfile(JSON.parse(stored));
      } else {
        // Save default profile on first load
        await AsyncStorage.setItem('userProfile', JSON.stringify(userProfile));
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadConversationCount();
    });
    return unsubscribe;
  }, [navigation]);

  const loadJoinedCommunities = () => {
    const communities = communitiesData.filter(c => joinedCommunities.includes(c.id));
    setJoinedCommunitiesList(communities);
  };

  const loadJoinedActivities = () => {
    const activities = activitiesData.filter(a => joinedActivities.includes(a.id));
    setJoinedActivitiesList(activities);
  };

  const loadConversationCount = async () => {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const chatKeys = keys.filter(key => key.startsWith(STORAGE_KEY_PREFIX));
      const communityChatKeys = keys.filter(key => key.startsWith(COMMUNITY_CHAT_PREFIX));
      
      // Count individual conversations (match the MessagesScreen logic)
      let individualCount = 0;
      for (const key of chatKeys) {
        const messages = await AsyncStorage.getItem(key);
        if (messages) {
          const parsed = JSON.parse(messages);
          if (parsed && parsed.length > 0) {
            individualCount++;
          }
        }
      }
      
      // Count community chats (match the MessagesScreen logic - count all with messages)
      let communityCount = 0;
      for (const key of communityChatKeys) {
        const messages = await AsyncStorage.getItem(key);
        if (messages) {
          const parsed = JSON.parse(messages);
          // Count all community chats that have messages (same as MessagesScreen)
          if (parsed && parsed.length > 0) {
            communityCount++;
          }
        }
      }
      
      setConversationCount(individualCount + communityCount);
    } catch (error) {
      console.error('Error loading conversation count:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    // Refresh both hooks
    refreshCommunities();
    refreshActivities();
    // Wait a bit for AsyncStorage to update
    setTimeout(() => {
      loadJoinedCommunities();
      loadJoinedActivities();
      loadConversationCount();
      setRefreshing(false);
    }, 500);
  };

  const handleLeaveCommunity = (community) => {
    setLeaveCommunityDialog({ visible: true, community });
  };

  const confirmLeaveCommunity = async () => {
    const { community } = leaveCommunityDialog;
    if (community) {
      // Remove from AsyncStorage
      const updated = joinedCommunities.filter(id => id !== community.id);
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      await AsyncStorage.setItem('joinedCommunities', JSON.stringify(updated));
      refreshCommunities();
      loadJoinedCommunities();
    }
    setLeaveCommunityDialog({ visible: false, community: null });
  };

  const handleLeaveActivity = (activity) => {
    setLeaveActivityDialog({ visible: true, activity });
  };

  const confirmLeaveActivity = async () => {
    const { activity } = leaveActivityDialog;
    if (activity) {
      // Remove from AsyncStorage
      const updated = joinedActivities.filter(id => id !== activity.id);
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      await AsyncStorage.setItem('joinedActivities', JSON.stringify(updated));
      refreshActivities();
      loadJoinedActivities();
    }
    setLeaveActivityDialog({ visible: false, activity: null });
  };

  const getCategoryIcon = (category) => {
    const iconMap = {
      'Language': LanguageIcon,
      'Outdoor': OutdoorIcon,
      'Food': FoodIcon,
      'Games': GamesIcon,
      'Culture': CultureIcon,
      'Hobby': HobbyIcon,
    };
    const IconComponent = iconMap[category] || CalendarIcon;
    return IconComponent;
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView 
        style={styles.content} 
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
      >
        {/* Enhanced Gradient Header */}
        <LinearGradient
          colors={[theme.colors.deepForest, theme.colors.primary, theme.colors.gradientLight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientHeader}
        >
          {/* Enhanced Settings Button */}
          <TouchableOpacity 
            style={styles.settingsButton}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('Settings')}
          >
            <View style={styles.settingsButtonContainer}>
              <SettingsIcon size={22} color="#FFFFFF" />
            </View>
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <View style={styles.avatarContainer}>
              <LinearGradient
                colors={[theme.colors.surface, theme.colors.surfaceSecondary]}
                style={styles.avatarGradient}
              >
                <View style={styles.avatar}>
                  <Text style={styles.avatarEmoji}>👤</Text>
                </View>
              </LinearGradient>
              <View style={styles.onlineBadge}>
                <View style={styles.onlineBadgeInner} />
              </View>
            </View>
            <Text style={styles.name}>{userProfile.name}</Text>
            <Text style={styles.email}>{userProfile.email}</Text>
            <View style={styles.locationContainer}>
              <LocationIcon size={14} color="#FFFFFF" />
              <Text style={styles.locationText}>{userProfile.location}</Text>
            </View>
            
            {/* Enhanced Profile Stats Row */}
            <View style={styles.profileStatsRow}>
              <View style={styles.profileStat}>
                <Text style={styles.profileStatNumber}>
                  {joinedActivitiesList.length + joinedCommunitiesList.length}
                </Text>
                <Text style={styles.profileStatLabel}>Joined</Text>
              </View>
              <View style={styles.profileStatDivider} />
              <View style={styles.profileStat}>
                <View style={styles.statIconRow}>
                  <MessageIcon size={16} color={theme.colors.primary} filled={true} />
                  <Text style={styles.profileStatNumber}>{conversationCount}</Text>
                </View>
                <Text style={styles.profileStatLabel}>Chats</Text>
              </View>
              <View style={styles.profileStatDivider} />
              <View style={styles.profileStat}>
                <View style={styles.statIconRow}>
                  <StarIcon size={16} color={theme.colors.warning} filled={true} />
                  <Text style={styles.profileStatNumber}>Pro</Text>
                </View>
                <Text style={styles.profileStatLabel}>Member</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* Enhanced Stats Cards */}
        <View style={styles.statsContainer}>
          <LinearGradient
            colors={[theme.colors.surface, theme.colors.tintSky]}
            style={[styles.statCard, { borderColor: theme.colors.border }]}
          >
            <View style={[styles.statIconContainer, { backgroundColor: theme.colors.tintBlue }]}>
              <CalendarIcon size={22} color={theme.colors.primary} filled={true} />
            </View>
            <Text style={[styles.statNumber, { color: theme.colors.text }]}>
              {joinedActivitiesList.length}
            </Text>
            <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
              Activities
            </Text>
          </LinearGradient>

          <LinearGradient
            colors={[theme.colors.surface, theme.colors.tintSky]}
            style={[styles.statCard, { borderColor: theme.colors.border }]}
          >
            <View style={[styles.statIconContainer, { backgroundColor: theme.colors.tintBlue }]}>
              <CommunitiesIcon size={22} color={theme.colors.primary} filled={true} />
            </View>
            <Text style={[styles.statNumber, { color: theme.colors.text }]}>
              {joinedCommunitiesList.length}
            </Text>
            <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
              Communities
            </Text>
          </LinearGradient>

          <LinearGradient
            colors={[theme.colors.surface, theme.colors.tintSky]}
            style={[styles.statCard, { borderColor: theme.colors.border }]}
          >
            <View style={[styles.statIconContainer, { backgroundColor: theme.colors.tintBlue }]}>
              <MessageIcon size={22} color={theme.colors.primary} filled={true} />
            </View>
            <Text style={[styles.statNumber, { color: theme.colors.text }]}>
              {joinedCommunitiesList.length + joinedActivitiesList.length}
            </Text>
            <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
              Connections
            </Text>
          </LinearGradient>
        </View>

        {/* My Activities Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                My Activities
              </Text>
              <Text style={[styles.sectionSubtitle, { color: theme.colors.textSecondary }]}>
                {joinedActivitiesList.length} active {joinedActivitiesList.length === 1 ? 'event' : 'events'}
              </Text>
            </View>
          </View>

          {joinedActivitiesList.length === 0 ? (
            <View style={[styles.emptyContainer, { backgroundColor: "#FFFFFF", borderColor: theme.colors.border }]}>
              <LinearGradient
                colors={[theme.colors.surface, theme.colors.tintSky]}
                style={styles.emptyIconContainer}
              >
                <CalendarIcon size={44} color={theme.colors.primary} filled={false} />
              </LinearGradient>
              <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>
                No activities yet
              </Text>
              <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
                Join activities to connect with others
              </Text>
            </View>
          ) : (
            joinedActivitiesList.map((activity) => (
              <TouchableOpacity
                key={activity.id}
                style={[styles.card, {
                  borderColor: theme.colors.border,
                  backgroundColor: theme.colors.surface,
                }]}
                activeOpacity={0.7}
                onPress={() => navigation.navigate('ActivityDetail', { activity })}
              >
                <View style={styles.cardHeader}>
                  <LinearGradient
                    colors={[theme.colors.surface, theme.colors.tintSky]}
                    style={styles.categoryIcon}
                  >
                    {React.createElement(getCategoryIcon(activity.category), { size: 20, color: theme.colors.primary, filled: true })}
                  </LinearGradient>
                  <View style={styles.cardInfo}>
                    <Text style={[styles.cardName, { color: theme.colors.text }]}>
                      {activity.name}
                    </Text>
                    <View style={styles.cardMetaRow}>
                      <View style={styles.cardMeta}>
                        <CalendarIcon size={14} color={theme.colors.textSecondary} filled={false} />
                        <Text style={[styles.metaText, { color: theme.colors.textSecondary }]}>
                          {activity.date}
                        </Text>
                      </View>
                      {activity.time && (
                        <View style={styles.cardMeta}>
                          <ClockIcon size={14} color={theme.colors.textSecondary} />
                          <Text style={[styles.metaText, { color: theme.colors.textSecondary }]}>
                            {activity.time.split(' - ')[0]}
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>
                </View>
                <View style={styles.cardFooter}>
                  <View style={styles.cardFooterLeft}>
                    <LocationIcon size={14} color={theme.colors.textSecondary} />
                    <Text style={[styles.footerText, { color: theme.colors.textSecondary }]}>
                      {activity.location.split(',')[0]}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={[styles.leaveButton, { borderColor: theme.colors.safetyRed, backgroundColor: theme.colors.tintPink }]}
                    onPress={(e) => {
                      e.stopPropagation();
                      handleLeaveActivity(activity);
                    }}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.leaveButtonText, { color: theme.colors.safetyRed }]}>
                      Leave
                    </Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>

        {/* My Communities Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                My Communities
              </Text>
              <Text style={[styles.sectionSubtitle, { color: theme.colors.textSecondary }]}>
                {joinedCommunitiesList.length} {joinedCommunitiesList.length === 1 ? 'community' : 'communities'} joined
              </Text>
            </View>
          </View>

          {joinedCommunitiesList.length === 0 ? (
            <View style={[styles.emptyContainer, { backgroundColor: "#FFFFFF", borderColor: theme.colors.border }]}>
              <LinearGradient
                colors={[theme.colors.surface, theme.colors.tintSky]}
                style={styles.emptyIconContainer}
              >
                <CommunitiesIcon size={44} color={theme.colors.primary} filled={false} />
              </LinearGradient>
              <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>
                No communities yet
              </Text>
              <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
                Join communities to find your people
              </Text>
            </View>
          ) : (
            joinedCommunitiesList.map((community) => (
              <TouchableOpacity
                key={community.id}
                style={[styles.card, {
                  borderColor: theme.colors.border,
                  backgroundColor: theme.colors.surface,
                }]}
                activeOpacity={0.7}
                onPress={() => navigation.navigate('CommunityDetail', { community })}
              >
                <View style={styles.cardHeader}>
                  <LinearGradient
                    colors={[theme.colors.surface, theme.colors.tintSky]}
                    style={styles.categoryIcon}
                  >
                    {React.createElement(getCategoryIcon(community.category), { size: 20, color: theme.colors.primary, filled: true })}
                  </LinearGradient>
                  <View style={styles.cardInfo}>
                    <Text style={[styles.cardName, { color: theme.colors.text }]}>
                      {community.name}
                    </Text>
                    <View style={styles.cardMetaRow}>
                      <View style={styles.cardMeta}>
                        <PeopleIcon size={14} color={theme.colors.textSecondary} />
                        <Text style={[styles.metaText, { color: theme.colors.textSecondary }]}>
                          {community.members} members
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
                <View style={styles.cardFooter}>
                  <View style={styles.cardFooterLeft}>
                    <View style={[styles.categoryBadge, { backgroundColor: theme.colors.tintBlue }]}>
                      <Text style={[styles.categoryBadgeText, { color: theme.colors.primary }]}>
                        {community.category}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={[styles.leaveButton, { borderColor: theme.colors.safetyRed, backgroundColor: theme.colors.tintPink }]}
                    onPress={(e) => {
                      e.stopPropagation();
                      handleLeaveCommunity(community);
                    }}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.leaveButtonText, { color: theme.colors.safetyRed }]}>
                      Leave
                    </Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>

      {/* Leave Community Confirmation Dialog */}
      <ConfirmDialog
        visible={leaveCommunityDialog.visible}
        title="Leave Community"
        message={leaveCommunityDialog.community ? `Are you sure you want to leave "${leaveCommunityDialog.community.name}"?` : ''}
        confirmText="Leave"
        cancelText="Cancel"
        type="destructive"
        onConfirm={confirmLeaveCommunity}
        onCancel={() => setLeaveCommunityDialog({ visible: false, community: null })}
      />

      {/* Leave Activity Confirmation Dialog */}
      <ConfirmDialog
        visible={leaveActivityDialog.visible}
        title="Leave Activity"
        message={leaveActivityDialog.activity ? `Are you sure you want to leave "${leaveActivityDialog.activity.name}"?` : ''}
        confirmText="Leave"
        cancelText="Cancel"
        type="destructive"
        onConfirm={confirmLeaveActivity}
        onCancel={() => setLeaveActivityDialog({ visible: false, activity: null })}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: normalize(110),
  },
  
  // Enhanced Gradient Header
  gradientHeader: {
    paddingTop: normalize(56),
    paddingBottom: normalize(36),
    paddingHorizontal: normalize(20),
    borderBottomLeftRadius: normalize(28),
    borderBottomRightRadius: normalize(28),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.25,
    shadowRadius: normalize(12),
    elevation: 12,
    overflow: 'hidden',
    minHeight: normalize(200),
  },
  settingsButton: {
    position: 'absolute',
    top: normalize(60),
    right: normalize(20),
    width: normalize(44),
    height: normalize(44),
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  settingsButtonContainer: {
    width: normalize(40),
    height: normalize(40),
    borderRadius: normalize(20),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: normalize(1),
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  headerContent: {
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: normalize(20),
  },
  avatarGradient: {
    width: normalize(110),
    height: normalize(110),
    borderRadius: normalize(55),
    padding: normalize(4),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: normalize(8) },
    shadowOpacity: 0.35,
    shadowRadius: normalize(14),
    elevation: 10,
  },
  avatar: {
    width: normalize(102),
    height: normalize(102),
    borderRadius: normalize(51),
    backgroundColor: '#FFFFFF',

    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: normalize(3),
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  avatarEmoji: {
    fontSize: normalize(52),
  },
  onlineBadge: {
    position: 'absolute',
    bottom: normalize(6),
    right: normalize(6),
    width: normalize(28),
    height: normalize(28),
    borderRadius: normalize(14),
    backgroundColor: '#10B981',
    borderWidth: normalize(3),
    borderColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: normalize(3) },
    shadowOpacity: 0.45,
    shadowRadius: normalize(6),
    elevation: 5,
  },
  onlineBadgeInner: {
    width: normalize(10),
    height: normalize(10),
    borderRadius: normalize(5),
    backgroundColor: '#FFFFFF',
  },
  name: {
    fontSize: normalizeFont(30),
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: normalize(8),
    letterSpacing: -0.6,
    textShadowColor: 'rgba(0, 0, 0, 0.25)',
    textShadowOffset: { width: 0, height: normalize(2) },
    textShadowRadius: normalize(4),
  },
  email: {
    fontSize: normalizeFont(16),
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.95)',
    marginBottom: normalize(12),
    letterSpacing: -0.2,
  },
  locationContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: normalize(16),
    paddingVertical: normalize(10),
    borderRadius: normalize(18),
    marginTop: normalize(8),
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(8),
    borderWidth: normalize(1.5),
    borderColor: 'rgba(255, 255, 255, 0.35)',
  },
  locationText: {
    fontSize: normalizeFont(14),
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  profileStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: normalize(28),
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    borderRadius: normalize(22),
    padding: normalize(18),
    width: '100%',
    borderWidth: normalize(1.5),
    borderColor: 'rgba(255, 255, 255, 0.25)',
    backdropFilter: 'blur(10px)',
  },
  profileStat: {
    alignItems: 'center',
    flex: 1,
  },
  profileStatNumber: {
    fontSize: normalizeFont(22),
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: normalize(6),
    letterSpacing: -0.3,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: normalize(1) },
    textShadowRadius: normalize(2),
  },
  profileStatLabel: {
    fontSize: normalizeFont(12),
    color: 'rgba(255, 255, 255, 0.95)',
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  profileStatDivider: {
    width: normalize(1.5),
    height: normalize(40),
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  statIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(6),
  },

  // Enhanced Stats Cards
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: normalize(16),
    marginTop: normalize(-40),
    marginBottom: normalize(28),
    gap: normalize(14),
  },
  statCard: {
    flex: 1,
    borderRadius: normalize(20),
    padding: normalize(18),
    alignItems: 'center',
    borderWidth: normalize(1.5),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(12),
    elevation: 8,
    overflow: 'hidden',
  },
  statIconContainer: {
    width: normalize(52),
    height: normalize(52),
    borderRadius: normalize(26),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalize(12),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(3) },
    shadowOpacity: 0.2,
    shadowRadius: normalize(6),
    elevation: 4,
  },
  statNumber: {
    fontSize: normalizeFont(26),
    fontWeight: '800',
    marginBottom: normalize(6),
    letterSpacing: -0.6,
  },
  statLabel: {
    fontSize: normalizeFont(12),
    fontWeight: '800',
    letterSpacing: 0.3,
  },

  // Enhanced Sections
  section: {
    marginBottom: normalize(32),
    paddingHorizontal: normalize(16),
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: normalize(20),
  },
  sectionTitle: {
    fontSize: normalizeFont(24),
    fontWeight: '800',
    letterSpacing: -0.6,
    marginBottom: normalize(6),
  },
  sectionSubtitle: {
    fontSize: normalizeFont(14),
    fontWeight: '700',
    letterSpacing: -0.2,
  },

  // Enhanced Empty State
  emptyContainer: {
    padding: normalize(44),
    alignItems: 'center',
    borderRadius: normalize(22),
    borderWidth: normalize(1.5),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(10),
    elevation: 4,
  },
  emptyIconContainer: {
    width: normalize(104),
    height: normalize(104),
    borderRadius: normalize(52),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalize(24),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(8),
    elevation: 4,
  },
  emptyTitle: {
    fontSize: normalizeFont(20),
    fontWeight: '800',
    marginBottom: normalize(10),
    letterSpacing: -0.4,
  },
  emptyText: {
    fontSize: normalizeFont(15),
    textAlign: 'center',
    lineHeight: normalize(24),
    fontWeight: '600',
    letterSpacing: -0.2,
  },

  // Unified Card Styles (for both Activities and Communities)
  card: {
    borderRadius: normalize(20),
    padding: normalize(20),
    marginBottom: normalize(16),
    borderWidth: normalize(1.5),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.12,
    shadowRadius: normalize(12),
    elevation: 5,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    marginBottom: normalize(16),
  },
  categoryIcon: {
    width: normalize(60),
    height: normalize(60),
    borderRadius: normalize(16),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: normalize(16),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(3) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(6),
    elevation: 3,
  },
  cardInfo: {
    flex: 1,
  },
  cardName: {
    fontSize: normalizeFont(18),
    fontWeight: '800',
    marginBottom: normalize(10),
    letterSpacing: -0.4,
  },
  cardMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: normalize(12),
  },
  cardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(6),
  },
  metaText: {
    fontSize: normalizeFont(14),
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: normalize(16),
    borderTopWidth: normalize(1.5),
    borderTopColor: '#E0F2FE',
  },
  cardFooterLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: normalize(8),
  },
  footerText: {
    fontSize: normalizeFont(13),
    fontWeight: '600',
    flexShrink: 1,
    letterSpacing: -0.1,
  },
  categoryBadge: {
    paddingHorizontal: normalize(12),
    paddingVertical: normalize(6),
    borderRadius: normalize(10),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.12,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  categoryBadgeText: {
    fontSize: normalizeFont(11),
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  leaveButton: {
    paddingHorizontal: normalize(20),
    paddingVertical: normalize(12),
    borderRadius: normalize(14),
    borderWidth: normalize(1.5),
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: normalize(3) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(6),
    elevation: 3,
  },
  leaveButtonText: {
    fontSize: normalizeFont(13),
    fontWeight: '800',
    letterSpacing: 0.4,
  },
});


