import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { normalize, normalizeFont } from '../utils/responsive';
import { MessageIcon, ChatBubbleIcon, ProfileIcon, ClockIcon, CommunitiesIcon } from '../components/Icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import communitiesData from '../data/communities.json';

const STORAGE_KEY_PREFIX = 'chat_conversation_';
const MATCH_DATA_KEY_PREFIX = 'chat_match_data_';
const COMMUNITY_CHAT_PREFIX = 'community_chat_';

export default function MessagesScreen() {
  const navigation = useNavigation();
  const theme = useTheme();
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadConversations();
    });
    return unsubscribe;
  }, [navigation]);

  const loadConversations = async () => {
    try {
      setLoading(true);
      const keys = await AsyncStorage.getAllKeys();
      const chatKeys = keys.filter(key => key.startsWith(STORAGE_KEY_PREFIX));
      const communityChatKeys = keys.filter(key => key.startsWith(COMMUNITY_CHAT_PREFIX));
      
      // Load individual chats
      const individualChats = await Promise.all(
        chatKeys.map(async (key) => {
          const messages = JSON.parse(await AsyncStorage.getItem(key));
          if (messages && messages.length > 0) {
            const lastMessage = messages[messages.length - 1];
            const matchId = key.replace(STORAGE_KEY_PREFIX, '');
            
            // Load stored match data
            const matchDataKey = `${MATCH_DATA_KEY_PREFIX}${matchId}`;
            const storedMatchData = await AsyncStorage.getItem(matchDataKey);
            
            let matchData = null;
            if (storedMatchData) {
              matchData = JSON.parse(storedMatchData);
            } else {
              // Fallback if match data not found
              matchData = {
                id: matchId,
                name: `Match ${matchId}`,
                bio: 'Your matched conversation partner',
              };
            }
            
            return {
              id: `individual_${matchId}`,
              name: matchData.name,
              matchData: matchData,
              communityData: null,
              lastMessage: lastMessage.text,
              timestamp: lastMessage.timestamp,
              unread: false,
              type: 'individual',
            };
          }
          return null;
        })
      );

      // Load community chats
      const communityChats = await Promise.all(
        communityChatKeys.map(async (key) => {
          const messages = JSON.parse(await AsyncStorage.getItem(key));
          if (messages && messages.length > 0) {
            const lastMessage = messages[messages.length - 1];
            const communityId = parseInt(key.replace(COMMUNITY_CHAT_PREFIX, ''));
            
            // Find community data
            const community = communitiesData.find(c => c.id === communityId);
            if (community) {
              return {
                id: `community_${communityId}`,
                name: community.name,
                matchData: null,
                communityData: community,
                lastMessage: lastMessage.text,
                timestamp: lastMessage.timestamp,
                unread: false,
                type: 'community',
              };
            }
          }
          return null;
        })
      );

      const allConversations = [...individualChats, ...communityChats].filter(c => c !== null);
      setConversations(allConversations.sort((a, b) => 
        new Date(b.timestamp) - new Date(a.timestamp)
      ));
      setLoading(false);
    } catch (error) {
      console.error('Error loading conversations:', error);
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadConversations();
    setRefreshing(false);
  };

  const getCategoryColor = (category) => {
    // All categories use blue to match app theme
    return theme.colors.primary;
  };

  const renderConversation = ({ item }) => {
    const isCommunity = item.type === 'community';
    const categoryColor = isCommunity && item.communityData 
      ? getCategoryColor(item.communityData.category) 
      : theme.colors.primary;

    return (
      <TouchableOpacity
        style={[styles.conversationCard, { backgroundColor: theme.colors.surface }]}
        onPress={() => {
          if (isCommunity && item.communityData) {
            // Navigate to community chat
            navigation.navigate('Communities', {
              screen: 'CommunityChat',
              params: { community: item.communityData },
            });
          } else if (item.matchData) {
            // Navigate to individual chat
            navigation.navigate('ChatConversation', {
              matchData: item.matchData,
            });
          }
        }}
        activeOpacity={0.7}
      >
        <LinearGradient
          colors={[categoryColor + '15', categoryColor + '05']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.avatarGradient}
        >
          <View style={[styles.avatarContainer, { backgroundColor: categoryColor + '20' }]}>
            {isCommunity ? (
              <CommunitiesIcon size={32} color={categoryColor} filled={true} />
            ) : (
              <ProfileIcon size={32} color={categoryColor} filled={true} />
            )}
          </View>
        </LinearGradient>
        <View style={styles.conversationInfo}>
          <View style={styles.conversationHeader}>
            <View style={styles.nameContainer}>
              <Text style={[styles.conversationName, { color: theme.colors.text }]}>
                {item.name}
              </Text>
              {isCommunity && (
                <View style={[styles.communityBadge, { backgroundColor: categoryColor + '15' }]}>
                  <Text style={[styles.communityBadgeText, { color: categoryColor }]}>Community</Text>
                </View>
              )}
              {item.unread && (
                <View style={[styles.unreadBadge, { backgroundColor: categoryColor }]} />
              )}
            </View>
            <View style={styles.timestampContainer}>
              <ClockIcon size={12} color={theme.colors.textTertiary} />
              <Text style={[styles.timestamp, { color: theme.colors.textTertiary }]}>
                {formatTimestamp(item.timestamp)}
              </Text>
            </View>
          </View>
          <View style={styles.messageRow}>
            <View style={styles.messagePreviewContainer}>
              <Text
                style={[styles.lastMessage, { color: theme.colors.textSecondary }]}
                numberOfLines={2}
              >
                {item.lastMessage}
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.arrowContainer}>
          <Text style={[styles.arrowIcon, { color: theme.colors.textTertiary }]}>›</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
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
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <View style={styles.iconContainer}>
              <LinearGradient
                colors={['rgba(255, 255, 255, 0.25)', 'rgba(255, 255, 255, 0.15)']}
                style={styles.iconGradient}
              >
                <MessageIcon size={28} color="#FFFFFF" filled={true} />
              </LinearGradient>
            </View>
            <View style={styles.headerTextContainer}>
              <Text style={styles.title}>Messages</Text>
              <Text style={styles.subtitle}>
                {conversations.length} {conversations.length === 1 ? 'conversation' : 'conversations'}
              </Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {loading ? (
        <View style={styles.emptyContainer}>
          <View style={[styles.loadingIcon, { backgroundColor: theme.colors.surface }]}>
            <MessageIcon size={48} color={theme.colors.primary} filled={false} />
          </View>
          <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
            Loading conversations...
          </Text>
        </View>
      ) : conversations.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={[styles.emptyIconContainer, { backgroundColor: theme.colors.surface }]}>
            <ChatBubbleIcon size={64} color={theme.colors.primary} filled={false} />
          </View>
          <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>
            No conversations yet
          </Text>
          <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
            Start a chat to connect with someone who understands
          </Text>
          <TouchableOpacity
            style={[styles.startChatButton, { backgroundColor: theme.colors.primary }]}
            onPress={() => navigation.navigate('Chat')}
            activeOpacity={0.8}
          >
            <ChatBubbleIcon size={20} color="#FFFFFF" filled={true} />
            <Text style={styles.startChatButtonText}>
              Find Support
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={conversations}
          renderItem={renderConversation}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={theme.colors.primary}
              colors={[theme.colors.primary]}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: normalize(52),
    paddingBottom: normalize(24),
    paddingHorizontal: normalize(20),
    borderBottomLeftRadius: normalize(28),
    borderBottomRightRadius: normalize(28),
    overflow: 'hidden',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.25,
    shadowRadius: normalize(12),
    elevation: 8,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(16),
  },
  iconContainer: {
    width: normalize(56),
    height: normalize(56),
    borderRadius: normalize(16),
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTextContainer: {
    flex: 1,
  },
  title: {
    fontSize: normalizeFont(32),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.8,
    marginBottom: normalize(4),
  },
  subtitle: {
    fontSize: normalizeFont(14),
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.85)',
    letterSpacing: 0.2,
  },
  listContent: {
    padding: normalize(20),
    paddingBottom: normalize(100),
    paddingTop: normalize(24),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: normalize(48),
  },
  loadingIcon: {
    width: normalize(120),
    height: normalize(120),
    borderRadius: normalize(60),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalize(32),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.12,
    shadowRadius: normalize(16),
    elevation: 6,
    borderWidth: normalize(3),
    borderColor: '#F1F5F9',
  },
  emptyIconContainer: {
    width: normalize(160),
    height: normalize(160),
    borderRadius: normalize(80),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalize(32),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(8) },
    shadowOpacity: 0.12,
    shadowRadius: normalize(20),
    elevation: 8,
    borderWidth: normalize(4),
    borderColor: '#F1F5F9',
  },
  emptyTitle: {
    fontSize: normalizeFont(26),
    fontWeight: '800',
    marginBottom: normalize(12),
    letterSpacing: -0.6,
  },
  emptyText: {
    fontSize: normalizeFont(16),
    textAlign: 'center',
    marginBottom: normalize(40),
    lineHeight: normalize(24),
    paddingHorizontal: normalize(32),
    letterSpacing: 0.1,
  },
  startChatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: normalize(36),
    paddingVertical: normalize(20),
    borderRadius: normalize(18),
    gap: normalize(14),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(8) },
    shadowOpacity: 0.4,
    shadowRadius: normalize(16),
    elevation: 10,
  },
  startChatButtonText: {
    fontSize: normalizeFont(18),
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  conversationCard: {
    flexDirection: 'row',
    padding: normalize(20),
    marginBottom: normalize(18),
    borderRadius: normalize(22),
    backgroundColor: "#FFFFFF",
    borderWidth: normalize(1.5),
    borderColor: '#E2E8F0',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.12,
    shadowRadius: normalize(16),
    elevation: 5,
    alignItems: 'center',
    overflow: 'hidden',
  },
  avatarGradient: {
    width: normalize(68),
    height: normalize(68),
    borderRadius: normalize(22),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: normalize(18),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(8),
    elevation: 4,
  },
  avatarContainer: {
    width: normalize(60),
    height: normalize(60),
    borderRadius: normalize(18),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(3) },
    shadowOpacity: 0.25,
    shadowRadius: normalize(8),
    elevation: 4,
  },
  conversationInfo: {
    flex: 1,
    justifyContent: 'center',
    minHeight: normalize(64),
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: normalize(8),
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(8),
    flex: 1,
  },
  conversationName: {
    fontSize: normalizeFont(19),
    fontWeight: '800',
    letterSpacing: -0.4,
    color: '#1E293B',
  },
  communityBadge: {
    paddingHorizontal: normalize(10),
    paddingVertical: normalize(4),
    borderRadius: normalize(10),
    marginLeft: normalize(10),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  communityBadgeText: {
    fontSize: normalizeFont(10),
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  unreadBadge: {
    width: normalize(10),
    height: normalize(10),
    borderRadius: normalize(5),
    marginTop: normalize(4),
    marginLeft: normalize(6),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.3,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  timestampContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(4),
    paddingTop: normalize(2),
  },
  timestamp: {
    fontSize: normalizeFont(12),
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  messagePreviewContainer: {
    flex: 1,
    paddingRight: normalize(8),
  },
  lastMessage: {
    fontSize: normalizeFont(15),
    fontWeight: '600',
    lineHeight: normalize(22),
    letterSpacing: -0.2,
    color: '#64748B',
  },
  arrowContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: normalize(12),
    width: normalize(32),
  },
  arrowIcon: {
    fontSize: normalizeFont(32),
    fontWeight: '200',
    opacity: 0.35,
  },
});
