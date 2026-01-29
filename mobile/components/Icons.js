import React from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export const HomeIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'home' : 'home-outline'} 
    size={size} 
    color={color} 
  />
);

export const CalendarIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'calendar' : 'calendar-outline'} 
    size={size} 
    color={color} 
  />
);

export const CommunitiesIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'account-group' : 'account-group-outline'} 
    size={size} 
    color={color} 
  />
);

export const MessageIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'message' : 'message-outline'} 
    size={size} 
    color={color} 
  />
);

export const ProfileIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'account' : 'account-outline'} 
    size={size} 
    color={color} 
  />
);

export const ArrowBackIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="arrow-left" 
    size={size} 
    color={color} 
  />
);

export const CheckIcon = ({ size = 24, color = '#FFFFFF' }) => (
  <MaterialCommunityIcons 
    name="check" 
    size={size} 
    color={color} 
  />
);

export const ClockIcon = ({ size = 20, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'clock' : 'clock-outline'} 
    size={size} 
    color={color} 
  />
);

export const LocationIcon = ({ size = 20, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'map-marker' : 'map-marker-outline'} 
    size={size} 
    color={color} 
  />
);

export const PeopleIcon = ({ size = 20, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="account-group-outline" 
    size={size} 
    color={color} 
  />
);

export const ChatBubbleIcon = ({ size = 24, color = '#FFFFFF', filled = true }) => (
  <MaterialCommunityIcons 
    name={filled ? 'message' : 'message-outline'} 
    size={size} 
    color={color} 
  />
);

export const SparkleIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'sparkles' : 'star-outline'} 
    size={size} 
    color={color} 
  />
);

export const BellIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'bell' : 'bell-outline'} 
    size={size} 
    color={color} 
  />
);

export const SettingsIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'cog' : 'cog-outline'} 
    size={size} 
    color={color} 
  />
);

export const FireIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="fire" 
    size={size} 
    color={color} 
  />
);

export const StarIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'star' : 'star-outline'} 
    size={size} 
    color={color} 
  />
);

export const ArrowRightIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="arrow-right" 
    size={size} 
    color={color} 
  />
);

export const SearchIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="magnify" 
    size={size} 
    color={color} 
  />
);

export const CloseIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="close" 
    size={size} 
    color={color} 
  />
);

export const UserIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'account' : 'account-outline'} 
    size={size} 
    color={color} 
  />
);

export const LockIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'lock' : 'lock-outline'} 
    size={size} 
    color={color} 
  />
);

export const InfoIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'information' : 'information-outline'} 
    size={size} 
    color={color} 
  />
);

export const MoonIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'weather-night' : 'weather-night'} 
    size={size} 
    color={color} 
  />
);

export const MoreVerticalIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="dots-vertical" 
    size={size} 
    color={color} 
  />
);

export const ShareIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="share-variant" 
    size={size} 
    color={color} 
  />
);

export const MenuIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="menu" 
    size={size} 
    color={color} 
  />
);

export const CheckCircleIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'check-circle' : 'check-circle-outline'} 
    size={size} 
    color={color} 
  />
);

export const HeartIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'heart' : 'heart-outline'} 
    size={size} 
    color={color} 
  />
);

export const BookmarkIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'bookmark' : 'bookmark-outline'} 
    size={size} 
    color={color} 
  />
);

export const FilterIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="filter-variant" 
    size={size} 
    color={color} 
  />
);

export const PlusIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="plus" 
    size={size} 
    color={color} 
  />
);

export const MinusIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="minus" 
    size={size} 
    color={color} 
  />
);

export const EditIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="pencil" 
    size={size} 
    color={color} 
  />
);

export const DeleteIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="delete-outline" 
    size={size} 
    color={color} 
  />
);

export const LogoutIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="logout" 
    size={size} 
    color={color} 
  />
);

export const ReportIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="flag-outline" 
    size={size} 
    color={color} 
  />
);

export const PhoneIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="phone" 
    size={size} 
    color={color} 
  />
);

export const EmailIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="email-outline" 
    size={size} 
    color={color} 
  />
);

export const LinkIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="link-variant" 
    size={size} 
    color={color} 
  />
);

export const CheckIconFilled = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="check-circle" 
    size={size} 
    color={color} 
  />
);

// Category Icons
export const LanguageIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'translate' : 'translate'} 
    size={size} 
    color={color} 
  />
);

export const OutdoorIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'terrain' : 'terrain'} 
    size={size} 
    color={color} 
  />
);

export const FoodIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'food' : 'food-outline'} 
    size={size} 
    color={color} 
  />
);

export const GamesIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'dice-multiple' : 'dice-multiple-outline'} 
    size={size} 
    color={color} 
  />
);

export const CultureIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'palette' : 'palette-outline'} 
    size={size} 
    color={color} 
  />
);

export const HobbyIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'brush' : 'brush-outline'} 
    size={size} 
    color={color} 
  />
);

// Section Icons
export const DocumentIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'file-document' : 'file-document-outline'} 
    size={size} 
    color={color} 
  />
);

export const LightbulbIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'lightbulb' : 'lightbulb-outline'} 
    size={size} 
    color={color} 
  />
);

export const BackpackIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'bag-personal' : 'bag-personal-outline'} 
    size={size} 
    color={color} 
  />
);

export const BookIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'book-open-variant' : 'book-open-variant'} 
    size={size} 
    color={color} 
  />
);

export const CelebrationIcon = ({ size = 24, color = '#000000', filled = false }) => (
  <MaterialCommunityIcons 
    name={filled ? 'party-popper' : 'party-popper'} 
    size={size} 
    color={color} 
  />
);

export const TrashIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="delete-outline" 
    size={size} 
    color={color} 
  />
);

export const TelegramIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="telegram" 
    size={size} 
    color={color} 
  />
);

export const WhatsAppIcon = ({ size = 24, color = '#000000' }) => (
  <MaterialCommunityIcons 
    name="whatsapp" 
    size={size} 
    color={color} 
  />
);

