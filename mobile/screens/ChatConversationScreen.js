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
import { normalize, normalizeFont } from '../utils/responsive';
import { ProfileIcon, ArrowBackIcon, ArrowRightIcon, ClockIcon, LocationIcon, TrashIcon } from '../components/Icons';
import ConfirmDialog from '../components/ConfirmDialog';
import InfoDialog from '../components/InfoDialog';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Phase 2: Persistent Messaging
 * Store sent messages in AsyncStorage so conversation persists across app restarts
 */
const STORAGE_KEY_PREFIX = 'chat_conversation_';
const MATCH_DATA_KEY_PREFIX = 'chat_match_data_';

export default function ChatConversationScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const theme = useTheme();
  const matchData = route.params?.matchData;
  const flatListRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(true);
  const [storedMatchData, setStoredMatchData] = useState(null);
  const [eraseDialogVisible, setEraseDialogVisible] = useState(false);
  const [errorDialogVisible, setErrorDialogVisible] = useState(false);
  const [letsMeetDialog, setLetsMeetDialog] = useState(false);
  const [letsMeetSuccessDialog, setLetsMeetSuccessDialog] = useState(false);

  const storageKey = matchData ? `${STORAGE_KEY_PREFIX}${matchData.id}` : null;
  const matchDataKey = matchData ? `${MATCH_DATA_KEY_PREFIX}${matchData.id}` : null;

  useEffect(() => {
    loadConversation();
  }, [matchData?.id]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      if (matchData?.id) {
        loadConversation();
      }
    });
    return unsubscribe;
  }, [navigation, matchData?.id]);

  useEffect(() => {
    // Scroll to bottom when new message is added
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  const loadConversation = async () => {
    if (!storageKey) {
      setLoading(false);
      return;
    }

    try {
      // Load match data
      const storedMatch = await AsyncStorage.getItem(matchDataKey);
      if (storedMatch) {
        setStoredMatchData(JSON.parse(storedMatch));
      } else if (matchData) {
        // Store match data for first time
        await AsyncStorage.setItem(matchDataKey, JSON.stringify(matchData));
        setStoredMatchData(matchData);
      }

      // Load messages
      const stored = await AsyncStorage.getItem(storageKey);
      if (stored) {
        const parsedMessages = JSON.parse(stored);
        setMessages(parsedMessages);
      } else if (matchData) {
        // Initialize with welcome message
        const welcomeMessage = {
          id: Date.now(),
          text: `Hi! I'm ${matchData.name}. ${matchData.bio}`,
          sender: 'them',
          timestamp: new Date().toISOString(),
        };
        setMessages([welcomeMessage]);
        await AsyncStorage.setItem(storageKey, JSON.stringify([welcomeMessage]));
      }
      setLoading(false);
    } catch (error) {
      console.error('Error loading conversation:', error);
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

  const handleEraseHistory = () => {
    setEraseDialogVisible(true);
  };

  const confirmEraseHistory = async () => {
    try {
      // Remove conversation messages
      if (storageKey) {
        await AsyncStorage.removeItem(storageKey);
      }
      // Remove match data
      if (matchDataKey) {
        await AsyncStorage.removeItem(matchDataKey);
      }
      // Clear local state
      setMessages([]);
      setEraseDialogVisible(false);
      // Navigate back to Messages tab
      navigation.goBack();
            } catch (error) {
      console.error('Error erasing chat history:', error);
      setEraseDialogVisible(false);
      setErrorDialogVisible(true);
    }
  };

  const handleLetsMeet = () => {
    setLetsMeetDialog(true);
  };

  const confirmLetsMeet = async () => {
    setLetsMeetDialog(false);
    if (displayMatchData && storageKey) {
      // Store meet request
      const meetRequestKey = `meet_request_${displayMatchData.id}`;
      const meetRequest = {
        matchId: displayMatchData.id,
        matchName: displayMatchData.name,
        timestamp: new Date().toISOString(),
        status: 'pending'
      };
      await AsyncStorage.setItem(meetRequestKey, JSON.stringify(meetRequest));
      
      // Add a message to the conversation
      const meetMessage = {
        id: Date.now(),
        text: `I'd love to meet up! Would you like to grab coffee or explore Turin together?`,
        sender: 'me',
        timestamp: new Date().toISOString(),
      };
      const updatedMessages = [...messages, meetMessage];
      setMessages(updatedMessages);
      await saveMessages(updatedMessages);
      
      setLetsMeetSuccessDialog(true);
    }
  };

  const handleSend = async () => {
    if (!inputText.trim() || !storageKey) return;

    const newMessage = {
      id: Date.now(),
      text: inputText.trim(),
      sender: 'me',
      timestamp: new Date().toISOString(),
    };

    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    await saveMessages(updatedMessages);
    setInputText('');

    // Simulate response after 1-2 seconds
    setTimeout(() => {
      const responses = [
        "That's interesting! Tell me more.",
        "I understand how you feel.",
        "Thanks for sharing that with me.",
        "I'm here to listen.",
        "That sounds great!",
        "I appreciate you opening up to me.",
        "You're not alone in this.",
        "That must have been difficult for you.",
        "I'm glad you're sharing this with me.",
        "How did that make you feel?",
        "That's a valid perspective.",
        "I can relate to what you're saying.",
        "Thank you for trusting me with this.",
        "You're doing great by talking about it.",
        "I'm here to support you through this.",
        "That takes courage to share.",
        "How can I help you feel better?",
        "You're stronger than you think.",
        "I believe in you.",
        "Let's work through this together.",
      ];
      const responseMessage = {
        id: Date.now() + 1,
        text: responses[Math.floor(Math.random() * responses.length)],
        sender: 'them',
        timestamp: new Date().toISOString(),
      };
      const finalMessages = [...updatedMessages, responseMessage];
      setMessages(finalMessages);
      saveMessages(finalMessages);
    }, 1000 + Math.random() * 1000);
  };

  const formatMessageTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderMessage = ({ item, index }) => {
    const isMe = item.sender === 'me';
    const prevMessage = index > 0 ? messages[index - 1] : null;
    const showTimestamp = !prevMessage || 
      new Date(item.timestamp) - new Date(prevMessage.timestamp) > 300000; // 5 minutes
    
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
            <View style={[styles.avatarContainer, { backgroundColor: theme.colors.softMint }]}>
              <ProfileIcon size={20} color={theme.colors.primary} filled={true} />
            </View>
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
          {isMe && (
            <View style={[styles.avatarContainer, { backgroundColor: theme.colors.primary + '20' }]}>
              <ProfileIcon size={20} color={theme.colors.primary} filled={true} />
            </View>
          )}
        </View>
      </View>
    );
  };

  const displayMatchData = storedMatchData || matchData;

  if (!displayMatchData) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: theme.colors.text }]}>Chat not found</Text>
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
            Loading conversation...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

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
          <View style={styles.headerAvatarContainer}>
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.25)', 'rgba(255, 255, 255, 0.15)']}
              style={styles.headerAvatarGradient}
            >
              <ProfileIcon size={24} color="#FFFFFF" filled={true} />
            </LinearGradient>
            <View style={styles.onlineIndicator} />
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.headerName}>
              {displayMatchData.name}
            </Text>
            <View style={styles.headerStatusContainer}>
              <View style={styles.onlineDot} />
              <Text style={styles.headerStatus}>
                Online
              </Text>
            </View>
          </View>
        </View>
        
        <View style={styles.headerRight}>
          <TouchableOpacity
            onPress={handleLetsMeet}
            style={styles.meetButtonHeader}
            activeOpacity={0.7}
          >
            <View style={styles.meetButtonHeaderContainer}>
              <LocationIcon size={18} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleEraseHistory}
            style={styles.menuButton}
            activeOpacity={0.7}
          >
            <View style={styles.menuButtonContainer}>
              <TrashIcon size={20} color={theme.colors.error} />
            </View>
          </TouchableOpacity>
        </View>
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
                style={styles.sendButton}
              >
                <TouchableOpacity
                  onPress={handleSend}
                  activeOpacity={0.8}
                  style={{ width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}
                >
                  <ArrowRightIcon size={22} color="#FFFFFF" />
                </TouchableOpacity>
              </LinearGradient>
            ) : (
              <TouchableOpacity
                style={[
                  styles.sendButton,
                  { backgroundColor: theme.colors.border },
                ]}
                disabled={true}
                activeOpacity={0.7}
              >
                <ArrowRightIcon size={22} color={theme.colors.textTertiary} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>

      {/* Erase Chat History Confirmation Dialog */}
      <ConfirmDialog
        visible={eraseDialogVisible}
        title="Erase Chat History"
        message="Are you sure you want to delete this conversation completely? This action cannot be undone."
        confirmText="Erase"
        cancelText="Cancel"
        type="destructive"
        onConfirm={confirmEraseHistory}
        onCancel={() => setEraseDialogVisible(false)}
      />

      {/* Error Dialog */}
      <InfoDialog
        visible={errorDialogVisible}
        title="Error"
        message="Failed to erase chat history. Please try again."
        buttonText="OK"
        type="error"
        onClose={() => setErrorDialogVisible(false)}
      />

      {/* Let's Meet Confirmation Dialog */}
      <ConfirmDialog
        visible={letsMeetDialog}
        title="Let's Meet?"
        message={displayMatchData ? `Would you like to suggest meeting ${displayMatchData.name} in person? This will send them a message suggesting to meet up.` : ''}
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
        message={displayMatchData ? `Your meet request has been sent to ${displayMatchData.name}. They'll see your message and can respond to coordinate a time and place.` : ''}
        buttonText="OK"
        type="success"
        onClose={() => setLetsMeetSuccessDialog(false)}
      />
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
    fontWeight: '500',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: normalizeFont(18),
    fontWeight: '600',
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
    elevation: 8,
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
    marginLeft: normalize(12),
    gap: normalize(12),
  },
  headerAvatarContainer: {
    position: 'relative',
  },
  headerAvatarGradient: {
    width: normalize(44),
    height: normalize(44),
    borderRadius: normalize(22),
    justifyContent: 'center',
    alignItems: 'center',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: normalize(14),
    height: normalize(14),
    borderRadius: normalize(7),
    backgroundColor: '#10B981',
    borderWidth: normalize(2),
    borderColor: '#FFFFFF',
  },
  headerInfo: {
    flex: 1,
  },
  headerName: {
    fontSize: normalizeFont(18),
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.3,
    marginBottom: normalize(2),
  },
  headerStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(6),
  },
  onlineDot: {
    width: normalize(6),
    height: normalize(6),
    borderRadius: normalize(3),
    backgroundColor: '#10B981',
  },
  headerStatus: {
    fontSize: normalizeFont(13),
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.85)',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(8),
  },
  meetButtonHeader: {
    width: normalize(44),
    height: normalize(44),
    justifyContent: 'center',
    alignItems: 'center',
  },
  meetButtonHeaderContainer: {
    width: normalize(40),
    height: normalize(40),
    borderRadius: normalize(20),
    backgroundColor: 'rgba(16, 185, 129, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: normalize(1),
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  menuButton: {
    width: normalize(44),
    height: normalize(44),
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuButtonContainer: {
    width: normalize(40),
    height: normalize(40),
    borderRadius: normalize(20),
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  messagesContainer: {
    flex: 1,
  },
  flatList: {
    flex: 1,
  },
  messagesList: {
    padding: normalize(20),
    paddingBottom: normalize(100), // Extra padding at bottom to account for input area and tab bar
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
    alignItems: 'flex-end',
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
    marginBottom: normalize(4),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  messageBubble: {
    maxWidth: '75%',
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
    paddingBottom: normalize(90), // Account for bottom tab bar (74px) + extra padding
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
  sendButton: {
    width: normalize(52),
    height: normalize(52),
    borderRadius: normalize(26),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.35,
    shadowRadius: normalize(12),
    elevation: 6,
  },
});
