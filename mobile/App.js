import 'react-native-gesture-handler';
import React from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';
import { normalize, normalizeFont } from './utils/responsive';

// Screens
import HomeScreen from './screens/HomeScreen';
import ActivitiesScreen from './screens/ActivitiesScreen';
import ActivityDetailScreen from './screens/ActivityDetailScreen';
import ActivityConfirmationScreen from './screens/ActivityConfirmationScreen';
import CommunitiesScreen from './screens/CommunitiesScreen';
import CommunityDetailScreen from './screens/CommunityDetailScreen';
import CommunityWelcomeScreen from './screens/CommunityWelcomeScreen';
import CommunityChatScreen from './screens/CommunityChatScreen';
import MessagesScreen from './screens/MessagesScreen';
import ChatScreen from './screens/ChatScreen';
import ChatMatchingScreen from './screens/ChatMatchingScreen';
import ChatConversationScreen from './screens/ChatConversationScreen';
import ProfileScreen from './screens/ProfileScreen';
import SettingsScreen from './screens/SettingsScreen';

// Import Icons
import { HomeIcon, CalendarIcon, CommunitiesIcon, MessageIcon, ProfileIcon } from './components/Icons';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack Navigators for each tab
function ActivitiesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ActivitiesList" component={ActivitiesScreen} />
      <Stack.Screen name="ActivityDetail" component={ActivityDetailScreen} />
      <Stack.Screen name="ActivityConfirmation" component={ActivityConfirmationScreen} />
    </Stack.Navigator>
  );
}

function CommunitiesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CommunitiesList" component={CommunitiesScreen} />
      <Stack.Screen name="CommunityDetail" component={CommunityDetailScreen} />
      <Stack.Screen name="CommunityWelcome" component={CommunityWelcomeScreen} />
      <Stack.Screen name="CommunityChat" component={CommunityChatScreen} />
    </Stack.Navigator>
  );
}

function MessagesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MessagesList" component={MessagesScreen} />
      <Stack.Screen name="Chat" component={ChatScreen} />
      <Stack.Screen name="ChatMatching" component={ChatMatchingScreen} />
      <Stack.Screen name="ChatConversation" component={ChatConversationScreen} />
    </Stack.Navigator>
  );
}

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
    </Stack.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileMain" component={ProfileScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}

function AppNavigator() {
  const theme = useTheme();

  return (
    <NavigationContainer>
      <StatusBar style={theme.isDarkMode ? "light" : "dark"} />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.textTertiary,
          tabBarStyle: {
            height: normalize(70),
            paddingBottom: normalize(8),
            paddingTop: normalize(8),
            paddingHorizontal: normalize(4),
            backgroundColor: theme.colors.surface,
            borderTopWidth: 0,
            shadowColor: theme.isDarkMode ? '#000' : '#1E3A5F',
            shadowOffset: { width: 0, height: normalize(-4) },
            shadowOpacity: theme.isDarkMode ? 0.3 : 0.1,
            shadowRadius: normalize(12),
            elevation: 8,
            position: 'absolute',
            borderTopLeftRadius: normalize(24),
            borderTopRightRadius: normalize(24),
          },
          tabBarLabelStyle: {
            fontSize: normalizeFont(11),
            fontWeight: '600',
            marginTop: normalize(2),
            marginBottom: 0,
            letterSpacing: 0.2,
            color: theme.colors.textTertiary,
          },
          tabBarIcon: ({ focused, color, size }) => {
            const iconColor = focused ? theme.colors.primary : theme.colors.textTertiary;
            const iconSize = focused ? normalize(24) : normalize(22);
            
            let IconComponent;
            switch (route.name) {
              case 'Home':
                IconComponent = HomeIcon;
                break;
              case 'Activities':
                IconComponent = CalendarIcon;
                break;
              case 'Communities':
                IconComponent = CommunitiesIcon;
                break;
              case 'Messages':
                IconComponent = MessageIcon;
                break;
              case 'Profile':
                IconComponent = ProfileIcon;
                break;
              default:
                IconComponent = HomeIcon;
            }
            
            return (
              <View style={{ 
                alignItems: 'center', 
                justifyContent: 'center',
                width: normalize(40),
                height: normalize(40),
                borderRadius: normalize(12),
                backgroundColor: focused ? theme.colors.primary + '15' : 'transparent',
              }}>
                <IconComponent size={iconSize} color={iconColor} filled={focused} />
              </View>
            );
          },
          tabBarItemStyle: {
            borderRadius: normalize(12),
            marginHorizontal: normalize(4),
            marginVertical: normalize(2),
            paddingVertical: normalize(4),
            paddingHorizontal: normalize(4),
          },
          tabBarActiveBackgroundColor: 'transparent',
          tabBarInactiveBackgroundColor: 'transparent',
          tabBarHideOnKeyboard: true,
          tabBarAccessibilityLabel: route.name,
        })}
      >
          <Tab.Screen 
            name="Home" 
            component={HomeStack}
            options={{
              tabBarLabel: 'Home',
              tabBarAccessibilityLabel: 'Home tab',
            }}
          />
          <Tab.Screen 
            name="Activities" 
            component={ActivitiesStack}
            options={{
              tabBarLabel: 'Activities',
              tabBarAccessibilityLabel: 'Activities tab',
            }}
          />
          <Tab.Screen 
            name="Communities" 
            component={CommunitiesStack}
            options={{
              tabBarLabel: 'Communities',
              tabBarAccessibilityLabel: 'Communities tab',
            }}
          />
          <Tab.Screen 
            name="Messages" 
            component={MessagesStack}
            options={{
              tabBarLabel: 'Messages',
              tabBarAccessibilityLabel: 'Messages tab',
            }}
          />
          <Tab.Screen 
            name="Profile" 
            component={ProfileStack}
            options={{
              tabBarLabel: 'Profile',
              tabBarAccessibilityLabel: 'Profile tab',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <AppNavigator />
      </NotificationProvider>
    </ThemeProvider>
  );
}
