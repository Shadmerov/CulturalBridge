import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useNotifications } from '../context/NotificationContext';
import { normalize, normalizeFont } from '../utils/responsive';
import { ProfileIcon, ArrowBackIcon, ArrowRightIcon, ClockIcon, CommunitiesIcon } from '../components/Icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const COMMUNITY_CHAT_PREFIX = 'community_chat_';
const CURRENT_USER_NAME = 'You'; // In a real app, this would come from user profile

// Sample community members for mock messages
const SAMPLE_MEMBERS = [
  { name: 'Alex', country: 'Germany' },
  { name: 'Sara', country: 'Spain' },
  { name: 'Marco', country: 'Italy' },
  { name: 'Emma', country: 'France' },
  { name: 'David', country: 'UK' },
];

export default function CommunityChatScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const theme = useTheme();
  const { addNotification } = useNotifications();
  const community = route.params?.community;
  const flatListRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(true);

  const storageKey = community ? `${COMMUNITY_CHAT_PREFIX}${community.id}` : null;

  const getCategoryColor = (category) => {
    // All categories use blue to match app theme
    return theme.colors.primary;
  };

  useEffect(() => {
    loadMessages();
  }, [community?.id]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      if (community?.id) {
        loadMessages();
      }
    });
    return unsubscribe;
  }, [navigation, community?.id]);

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  const loadMessages = async () => {
    if (!storageKey) {
      setLoading(false);
      return;
    }

    try {
      const stored = await AsyncStorage.getItem(storageKey);
      if (stored) {
        const parsedMessages = JSON.parse(stored);
        setMessages(parsedMessages);
      } else {
        // Initialize with welcome message and sample community messages
        const now = Date.now();
        const initialMessages = [
          {
            id: now,
            text: `Welcome to ${community.name}! Start chatting with other members. 👋`,
            sender: 'System',
            senderName: 'System',
            timestamp: new Date(now - 3600000).toISOString(), // 1 hour ago
          },
          {
            id: now + 1,
            text: `Hey everyone! 👋 I'm new here. Looking forward to connecting with you all!`,
            sender: 'them',
            senderName: SAMPLE_MEMBERS[0].name,
            timestamp: new Date(now - 3300000).toISOString(), // 55 minutes ago
          },
          {
            id: now + 2,
            text: `Welcome! Feel free to ask any questions. We're all here to help! 😊`,
            sender: 'them',
            senderName: SAMPLE_MEMBERS[1].name,
            timestamp: new Date(now - 3000000).toISOString(), // 50 minutes ago
          },
          {
            id: now + 3,
            text: `Does anyone know about the upcoming event this weekend?`,
            sender: 'them',
            senderName: SAMPLE_MEMBERS[2].name,
            timestamp: new Date(now - 1800000).toISOString(), // 30 minutes ago
          },
          {
            id: now + 4,
            text: `Yes! Check the community details for more info. It's going to be great!`,
            sender: 'them',
            senderName: SAMPLE_MEMBERS[3].name,
            timestamp: new Date(now - 900000).toISOString(), // 15 minutes ago
          },
        ];
        setMessages(initialMessages);
        await AsyncStorage.setItem(storageKey, JSON.stringify(initialMessages));
      }
      setLoading(false);
    } catch (error) {
      console.error('Error loading messages:', error);
      setLoading(false);
    }
  };

  const saveMessages = async (newMessages) => {
    if (!storageKey) return;

    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(newMessages));
    } catch (error) {
      console.error('Error saving messages:', error);
    }
  };

  const handleSend = async () => {
    if (!inputText.trim() || !storageKey) return;

    const newMessage = {
      id: Date.now(),
      text: inputText.trim(),
      sender: 'me',
      senderName: CURRENT_USER_NAME,
      timestamp: new Date().toISOString(),
    };

    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    await saveMessages(updatedMessages);
    setInputText('');

    // Simulate a response from another member after a short delay (optional, for demo)
    // In a real app, this would come from a server
    setTimeout(() => {
      const randomMember = SAMPLE_MEMBERS[Math.floor(Math.random() * SAMPLE_MEMBERS.length)];
      const responses = [
        'That\'s a great point!',
        'Thanks for sharing!',
        'I agree with that!',
        'Interesting! Tell me more.',
        'That sounds awesome!',
      ];
      const responseMessage = {
        id: Date.now() + 1,
        text: responses[Math.floor(Math.random() * responses.length)],
        sender: 'them',
        senderName: randomMember.name,
        timestamp: new Date().toISOString(),
      };
      const finalMessages = [...updatedMessages, responseMessage];
      setMessages(finalMessages);
      saveMessages(finalMessages);
      
      // Add notification for new message
      addNotification(
        `New message in ${community.name}`,
        `${randomMember.name}: ${responseMessage.text}`
      );
    }, 2000 + Math.random() * 3000); // 2-5 seconds delay
  };

  const formatMessageTime = (timestamp) => {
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
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  const renderMessage = ({ item, index }) => {
    const isMe = item.sender === 'me';
    const isSystem = item.sender === 'System';
    const prevMessage = index > 0 ? messages[index - 1] : null;
    const showTimestamp = !prevMessage || 
      new Date(item.timestamp) - new Date(prevMessage.timestamp) > 300000; // 5 minutes
    const showSenderName = !isMe && !isSystem && (!prevMessage || prevMessage.sender !== item.sender || prevMessage.senderName !== item.senderName || showTimestamp);
    
    const categoryColor = community ? getCategoryColor(community.category) : theme.colors.primary;
    
    // Get member info for avatar color
    const memberInfo = SAMPLE_MEMBERS.find(m => m.name === item.senderName);
    const memberInitial = item.senderName ? item.senderName.charAt(0).toUpperCase() : '?';

    if (isSystem) {
      return (
        <View style={styles.systemMessageContainer}>
          <Text style={[styles.systemMessageText, { color: theme.colors.textSecondary }]}>
            {item.text}
          </Text>
        </View>
      );
    }

    return (
      <View>
        {showTimestamp && (
          <View style={styles.timestampDivider}>
            <Text style={[styles.timestampText, { color: theme.colors.textTertiary }]}>
              {formatMessageTime(item.timestamp)}
            </Text>
          </View>
        )}
        <View
          style={[
            styles.messageContainer,
            isMe ? styles.messageContainerMe : styles.messageContainerThem,
          ]}
        >
          {!isMe && (
            <View style={[styles.avatarContainer, { backgroundColor: categoryColor + '20' }]}>
              <Text style={[styles.avatarText, { color: categoryColor }]}>
                {memberInitial}
              </Text>
            </View>
          )}
          <View style={styles.messageContent}>
            {showSenderName && (
              <Text style={[styles.senderName, { color: categoryColor }]}>
                {item.senderName}
              </Text>
            )}
            {isMe ? (
              <LinearGradient
                colors={[theme.colors.deepForest, theme.colors.primary, theme.colors.gradientLight]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.messageBubble, styles.messageBubbleMe]}
              >
                <Text style={[styles.messageText, { color: '#FFFFFF' }]}>
                  {item.text}
                </Text>
              </LinearGradient>
            ) : (
              <View
                style={[
                  styles.messageBubble,
                  styles.messageBubbleThem,
                  { backgroundColor: theme.colors.softMint },
                ]}
              >
                <Text style={[styles.messageText, { color: theme.colors.text }]}>
                  {item.text}
                </Text>
              </View>
            )}
          </View>
          {isMe && (
            <View style={[styles.avatarContainer, { backgroundColor: theme.colors.primary + '20' }]}>
              <Text style={[styles.avatarText, { color: theme.colors.primary }]}>
                Y
              </Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  if (!community) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: theme.colors.text }]}>Community not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={[styles.loadingText, { color: theme.colors.textSecondary }]}>
            Loading chat...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const categoryColor = getCategoryColor(community.category);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Enhanced Gradient Header */}
      <LinearGradient
        colors={[categoryColor, theme.colors.primary, theme.colors.gradientLight]}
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
          <View style={styles.headerAvatarContainer}>
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.25)', 'rgba(255, 255, 255, 0.15)']}
              style={styles.headerAvatarGradient}
            >
              <CommunitiesIcon size={24} color="#FFFFFF" filled={true} />
            </LinearGradient>
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.headerName}>
              {community.name}
            </Text>
            <Text style={styles.headerSubtitle}>
              {community.members} members
            </Text>
          </View>
        </View>
        
        <View style={styles.placeholderButton} />
      </LinearGradient>

      {/* Messages List */}
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View style={styles.messagesContainer}>
          <FlatList
            ref={flatListRef}
            data={messages}
            renderItem={renderMessage}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.messagesList}
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
            showsVerticalScrollIndicator={false}
            style={styles.flatList}
          />
        </View>

        {/* Enhanced Input Area */}
        <View style={[styles.inputContainer, { borderTopColor: theme.colors.border, backgroundColor: theme.colors.background }]}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.colors.surface,
                  color: theme.colors.text,
                  borderColor: theme.colors.border,
                },
              ]}
              placeholder="Type a message..."
              placeholderTextColor={theme.colors.textTertiary}
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={500}
            />
            {inputText.trim() ? (
              <LinearGradient
                colors={[theme.colors.deepForest, theme.colors.primary, theme.colors.gradientLight]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.sendButtonGradient}
              >
                <TouchableOpacity
                  onPress={handleSend}
                  activeOpacity={0.8}
                  style={styles.sendButton}
                >
                  <ArrowRightIcon size={22} color="#FFFFFF" />
                </TouchableOpacity>
              </LinearGradient>
            ) : (
              <View style={[styles.sendButtonDisabled, { backgroundColor: theme.colors.border }]}>
                <TouchableOpacity
                  style={styles.sendButtonDisabledInner}
                  disabled={true}
                  activeOpacity={0.7}
                >
                  <ArrowRightIcon size={22} color={theme.colors.textTertiary} />
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: normalize(16),
  },
  loadingText: {
    fontSize: normalizeFont(16),
    fontWeight: '600',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: normalizeFont(18),
    fontWeight: '700',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: normalize(52),
    paddingBottom: normalize(20),
    paddingHorizontal: normalize(16),
    borderBottomLeftRadius: normalize(28),
    borderBottomRightRadius: normalize(28),
    overflow: 'hidden',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.25,
    shadowRadius: normalize(12),
    elevation: 12,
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
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: normalize(12),
    gap: normalize(12),
  },
  headerAvatarContainer: {
    position: 'relative',
  },
  headerAvatarGradient: {
    width: normalize(48),
    height: normalize(48),
    borderRadius: normalize(24),
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: {
    flex: 1,
  },
  headerName: {
    fontSize: normalizeFont(19),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.3,
    marginBottom: normalize(4),
  },
  headerSubtitle: {
    fontSize: normalizeFont(13),
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
    letterSpacing: 0.1,
  },
  placeholderButton: {
    width: normalize(44),
  },
  messagesContainer: {
    flex: 1,
  },
  flatList: {
    flex: 1,
  },
  messagesList: {
    padding: normalize(20),
    paddingBottom: normalize(100),
  },
  systemMessageContainer: {
    alignItems: 'center',
    marginVertical: normalize(16),
    paddingHorizontal: normalize(16),
  },
  systemMessageText: {
    fontSize: normalizeFont(13),
    fontWeight: '600',
    fontStyle: 'italic',
    textAlign: 'center',
    letterSpacing: -0.1,
  },
  timestampDivider: {
    alignItems: 'center',
    marginVertical: normalize(16),
  },
  timestampText: {
    fontSize: normalizeFont(12),
    fontWeight: '700',
    paddingHorizontal: normalize(14),
    paddingVertical: normalize(6),
    backgroundColor: '#F1F5F9',
    borderRadius: normalize(14),
    overflow: 'hidden',
    letterSpacing: 0.2,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: normalize(16),
    alignItems: 'flex-start',
    gap: normalize(8),
  },
  messageContainerMe: {
    justifyContent: 'flex-end',
  },
  messageContainerThem: {
    justifyContent: 'flex-start',
  },
  avatarContainer: {
    width: normalize(36),
    height: normalize(36),
    borderRadius: normalize(18),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: normalize(4),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  avatarText: {
    fontSize: normalizeFont(14),
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  messageContent: {
    flex: 1,
    maxWidth: '75%',
  },
  senderName: {
    fontSize: normalizeFont(12),
    fontWeight: '800',
    marginBottom: normalize(4),
    marginLeft: normalize(4),
    letterSpacing: 0.2,
  },
  messageBubble: {
    paddingHorizontal: normalize(18),
    paddingVertical: normalize(14),
    borderRadius: normalize(22),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(8),
    elevation: 4,
    overflow: 'hidden',
  },
  messageBubbleMe: {
    borderBottomRightRadius: normalize(6),
  },
  messageBubbleThem: {
    borderBottomLeftRadius: normalize(6),
  },
  messageText: {
    fontSize: normalizeFont(16),
    lineHeight: normalize(24),
    letterSpacing: -0.2,
    fontWeight: '600',
  },
  inputContainer: {
    padding: normalize(16),
    paddingBottom: normalize(90),
    paddingTop: normalize(12),
    borderTopWidth: normalize(1),
    minHeight: normalize(80),
    flexShrink: 0,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: normalize(12),
  },
  input: {
    flex: 1,
    borderRadius: normalize(26),
    paddingHorizontal: normalize(20),
    paddingVertical: normalize(14),
    minHeight: normalize(52),
    maxHeight: normalize(100),
    fontSize: normalizeFont(16),
    borderWidth: normalize(2),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.08,
    shadowRadius: normalize(8),
    elevation: 2,
    fontWeight: '500',
  },
  sendButtonGradient: {
    width: normalize(52),
    height: normalize(52),
    borderRadius: normalize(26),
    overflow: 'hidden',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.35,
    shadowRadius: normalize(12),
    elevation: 6,
  },
  sendButton: {
    width: '100%',
    height: '100%',
    borderRadius: normalize(26),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  sendButtonDisabled: {
    width: normalize(52),
    height: normalize(52),
    borderRadius: normalize(26),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.05,
    shadowRadius: normalize(4),
    elevation: 1,
  },
  sendButtonDisabledInner: {
    width: '100%',
    height: '100%',
    borderRadius: normalize(26),
    justifyContent: 'center',
    alignItems: 'center',
  },
});

