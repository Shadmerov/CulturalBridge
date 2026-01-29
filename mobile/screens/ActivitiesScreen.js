import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { normalize, normalizeFont } from '../utils/responsive';
import { CalendarIcon, LocationIcon, PeopleIcon, ClockIcon, StarIcon, LanguageIcon, OutdoorIcon, FoodIcon, GamesIcon, CultureIcon } from '../components/Icons';
import activitiesData from '../data/activities.json';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Phase 3: Activity Discovery
 * Recognition UI: Time, Location, Participant Count directly on list (Fixing P3-4)
 * Category Filters (Fixing P3-15)
 */
export default function ActivitiesScreen() {
  const navigation = useNavigation();
  const theme = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState([]); // P2-3: Favorites feature
  const [filteredActivities, setFilteredActivities] = useState(activitiesData);

  // Extract unique categories
  const categories = ['All', ...new Set(activitiesData.map(a => a.category))];

  useEffect(() => {
    loadFavorites();
    loadFilters();
  }, []);

  const loadFilters = async () => {
    try {
      const savedCategory = await AsyncStorage.getItem('activitiesSelectedCategory');
      if (savedCategory !== null) {
        setSelectedCategory(savedCategory);
      }
    } catch (error) {
      console.error('Error loading filters:', error);
    }
  };

  const saveFilters = async () => {
    try {
      await AsyncStorage.setItem('activitiesSelectedCategory', selectedCategory);
    } catch (error) {
      console.error('Error saving filters:', error);
    }
  };

  useEffect(() => {
    filterActivities();
    saveFilters();
  }, [selectedCategory, favorites]);

  // Auto-refresh when screen comes into focus (for future use with joined activities)
  useFocusEffect(
    React.useCallback(() => {
      // Refresh logic can be added here if needed
    }, [])
  );

  const loadFavorites = async () => {
    try {
      const stored = await AsyncStorage.getItem('favoriteActivities');
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const toggleFavorite = async (activityId) => {
    try {
      let updatedFavorites = [...favorites];
      if (updatedFavorites.includes(activityId)) {
        updatedFavorites = updatedFavorites.filter(id => id !== activityId);
      } else {
        updatedFavorites.push(activityId);
      }
      setFavorites(updatedFavorites);
      await AsyncStorage.setItem('favoriteActivities', JSON.stringify(updatedFavorites));
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  };

  const isFavorite = (activityId) => favorites.includes(activityId);

  const filterActivities = () => {
    let filtered = activitiesData;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(a => a.category === selectedCategory);
    }

    setFilteredActivities(filtered);
  };

  const getCategoryIcon = (category) => {
    const iconMap = {
      'Language': LanguageIcon,
      'Outdoor': OutdoorIcon,
      'Food': FoodIcon,
      'Games': GamesIcon,
      'Culture': CultureIcon,
    };
    const IconComponent = iconMap[category] || CalendarIcon;
    return IconComponent;
  };

  const getCategoryColor = (category) => {
    // All categories use blue to match app theme
    return theme.colors.primary;
  };

  const renderActivityCard = ({ item }) => {
    const categoryColor = getCategoryColor(item.category);
    
    return (
      <TouchableOpacity
        style={[styles.activityCard, styles.cardShadow, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
        onPress={() => navigation.navigate('ActivityDetail', { activity: item })}
        activeOpacity={0.7}
      >
        <LinearGradient
          colors={[categoryColor + '08', 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cardGradientOverlay}
        >
          {/* Card Header with Icon and Badge */}
          <View style={styles.cardTopRow}>
            <LinearGradient
              colors={[categoryColor + '25', categoryColor + '10']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.categoryIconGradient}
            >
              <View style={[styles.categoryIconContainer, { backgroundColor: categoryColor + '20' }]}>
                {React.createElement(getCategoryIcon(item.category), { size: 28, color: categoryColor, filled: true })}
              </View>
            </LinearGradient>
            <View style={styles.cardHeaderRight}>
              <View style={[styles.categoryBadge, { backgroundColor: categoryColor }]}>
                <Text style={[styles.categoryText, { color: '#FFFFFF' }]}>
                  {item.category}
                </Text>
              </View>
              <View style={[styles.attendeesBadge, { backgroundColor: categoryColor + '15' }]}>
                <PeopleIcon size={14} color={categoryColor} />
                <Text style={[styles.attendeesText, { color: categoryColor }]}>
                  {item.attendees}
                </Text>
              </View>
              {/* Favorite button (P2-3) */}
              <TouchableOpacity
                style={styles.favoriteButton}
                onPress={(e) => {
                  e.stopPropagation();
                  toggleFavorite(item.id);
                }}
                activeOpacity={0.7}
              >
                <StarIcon size={18} color={isFavorite(item.id) ? theme.colors.warning : theme.colors.textTertiary} filled={isFavorite(item.id)} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Activity Name */}
          <Text style={[styles.activityName, { color: theme.colors.text }]}>
            {item.name}
          </Text>

          {/* Short Description */}
          <Text style={[styles.description, { color: theme.colors.textSecondary }]} numberOfLines={2}>
            {item.description.split('.')[0]}.
          </Text>

          {/* Info Grid */}
          <View style={styles.infoGrid}>
            <LinearGradient
              colors={['#2563EB15', '#2563EB08']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.infoItemGradient}
            >
              <View style={[styles.infoItem, { backgroundColor: 'transparent' }]}>
                <View style={[styles.infoIconContainer, { backgroundColor: '#2563EB' }]}>
                  <CalendarIcon size={14} color="#FFFFFF" filled={true} />
                </View>
                <Text style={[styles.infoText, { color: theme.colors.text }]} numberOfLines={1}>
                  {item.date}
                </Text>
              </View>
            </LinearGradient>
            <LinearGradient
              colors={[theme.colors.primary + '15', theme.colors.primary + '08']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.infoItemGradient}
            >
              <View style={[styles.infoItem, { backgroundColor: 'transparent' }]}>
                <View style={[styles.infoIconContainer, { backgroundColor: theme.colors.primary }]}>
                  <ClockIcon size={14} color="#FFFFFF" />
                </View>
                <Text style={[styles.infoText, { color: theme.colors.text }]} numberOfLines={1}>
                  {item.time.split(' - ')[0]}
                </Text>
              </View>
            </LinearGradient>
          </View>

          {/* Footer with Location */}
          <View style={[styles.cardFooter, { borderTopColor: theme.colors.border }]}>
            <View style={styles.locationRow}>
              <View style={[styles.locationIconContainer, { backgroundColor: theme.colors.tintYellow }]}>
                <LocationIcon size={12} color={theme.colors.warning} />
              </View>
              <Text style={[styles.locationText, { color: theme.colors.text }]} numberOfLines={1}>
                {item.location.split(',')[0]}
              </Text>
            </View>
            <LinearGradient
              colors={[categoryColor, categoryColor + 'DD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.viewButtonGradient}
            >
              <Text style={styles.viewButtonText}>View</Text>
            </LinearGradient>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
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
          <View style={styles.headerTop}>
            <View style={styles.headerLeft}>
              <View style={styles.iconContainer}>
                <LinearGradient
                  colors={['rgba(255, 255, 255, 0.25)', 'rgba(255, 255, 255, 0.15)']}
                  style={styles.iconGradient}
                >
                  <CalendarIcon size={32} color="#FFFFFF" filled={true} />
                </LinearGradient>
              </View>
              <View style={styles.headerTextContainer}>
                <Text style={styles.title}>Discover Activities</Text>
                <Text style={styles.subtitle}>
                  {filteredActivities.length} {filteredActivities.length === 1 ? 'activity' : 'activities'} available
                </Text>
              </View>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Category Filters */}
      <View style={styles.categorySection}>
        <Text style={[styles.categorySectionTitle, { color: theme.colors.text }]}>Categories</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoryContainer}
          contentContainerStyle={styles.categoryContent}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={styles.categoryButtonWrapper}
              onPress={() => setSelectedCategory(category)}
              activeOpacity={0.7}
            >
              {selectedCategory === category ? (
                <LinearGradient
                  colors={[theme.colors.deepForest, theme.colors.primary, theme.colors.gradientLight]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.categoryButtonGradient}
                >
                  <Text style={styles.categoryButtonTextActive}>
                    {category}
                  </Text>
                </LinearGradient>
              ) : (
                <View style={[styles.categoryButton, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
                  <Text style={[styles.categoryButtonText, { color: theme.colors.text }]}>
                    {category}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Activities List */}
      <FlatList
        data={filteredActivities}
        renderItem={renderActivityCard}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
              No activities found
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: normalize(48),
    paddingBottom: normalize(24),
    paddingHorizontal: normalize(20),
    minHeight: normalize(140),
    borderBottomLeftRadius: normalize(24),
    borderBottomRightRadius: normalize(24),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.25,
    shadowRadius: normalize(12),
    elevation: 12,
    overflow: 'hidden',
  },
  headerContent: {
    flex: 1,
  },
  headerTop: {
    marginBottom: normalize(16),
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(14),
  },
  iconContainer: {
    width: normalize(56),
    height: normalize(56),
    borderRadius: normalize(16),
    overflow: 'hidden',
  },
  iconGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTextContainer: {
    flex: 1,
  },
  title: {
    fontSize: normalizeFont(28),
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: normalize(6),
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: normalizeFont(14),
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
  },
  categorySection: {
    paddingHorizontal: normalize(16),
    marginBottom: normalize(12),
  },
  categorySectionTitle: {
    fontSize: normalizeFont(16),
    fontWeight: '700',
    marginBottom: normalize(12),
    letterSpacing: -0.3,
  },
  categoryContainer: {
    maxHeight: normalize(50),
  },
  categoryContent: {
    gap: normalize(8),
  },
  categoryButtonWrapper: {
    marginRight: normalize(8),
  },
  categoryButton: {
    paddingHorizontal: normalize(20),
    paddingVertical: normalize(12),
    borderRadius: normalize(20),
    minHeight: normalize(42),
    justifyContent: 'center',
    borderWidth: normalize(2),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.08,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  categoryButtonGradient: {
    paddingHorizontal: normalize(20),
    paddingVertical: normalize(12),
    borderRadius: normalize(20),
    minHeight: normalize(42),
    justifyContent: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.3,
    shadowRadius: normalize(8),
    elevation: 6,
  },
  categoryButtonText: {
    fontSize: normalizeFont(14),
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  categoryButtonTextActive: {
    fontSize: normalizeFont(14),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
  listContent: {
    padding: normalize(16),
    paddingBottom: normalize(100),
  },
  activityCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: normalize(20),
    marginBottom: normalize(16),
    borderWidth: normalize(1.5),
    borderColor: '#E0F2FE',
    overflow: 'hidden',
  },
  cardGradientOverlay: {
    borderRadius: normalize(20),
    padding: normalize(20),
  },
  cardShadow: {
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(3) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(10),
    elevation: 4,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: normalize(16),
  },
  categoryIconGradient: {
    width: normalize(56),
    height: normalize(56),
    borderRadius: normalize(16),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(8),
    elevation: 4,
  },
  categoryIconContainer: {
    width: '100%',
    height: '100%',
    borderRadius: normalize(16),
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryIconEmoji: {
    fontSize: normalizeFont(28),
  },
  cardHeaderRight: {
    flexDirection: 'row',
    gap: normalize(8),
    alignItems: 'center',
  },
  favoriteButton: {
    padding: normalize(4),
  },
  categoryBadge: {
    paddingHorizontal: normalize(12),
    paddingVertical: normalize(6),
    borderRadius: normalize(14),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(4),
    elevation: 3,
  },
  categoryText: {
    fontSize: normalizeFont(11),
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  attendeesBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: normalize(12),
    paddingVertical: normalize(8),
    borderRadius: normalize(14),
    gap: normalize(6),
  },
  attendeesText: {
    fontSize: normalizeFont(13),
    fontWeight: '800',
  },
  activityName: {
    fontSize: normalizeFont(20),
    fontWeight: '800',
    marginBottom: normalize(10),
    letterSpacing: -0.5,
    lineHeight: normalize(26),
  },
  description: {
    fontSize: normalizeFont(15),
    lineHeight: normalize(22),
    marginBottom: normalize(16),
    letterSpacing: -0.2,
  },
  infoGrid: {
    flexDirection: 'row',
    gap: normalize(12),
    marginBottom: normalize(16),
  },
  infoItemGradient: {
    flex: 1,
    borderRadius: normalize(12),
    overflow: 'hidden',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(10),
    flex: 1,
    padding: normalize(12),
    borderRadius: normalize(12),
  },
  infoIconContainer: {
    width: normalize(28),
    height: normalize(28),
    borderRadius: normalize(8),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.15,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  infoText: {
    fontSize: normalizeFont(13),
    fontWeight: '800',
    flexShrink: 1,
    letterSpacing: -0.2,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: normalize(16),
    borderTopWidth: normalize(1.5),
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(10),
    flex: 1,
    marginRight: normalize(12),
  },
  locationIconContainer: {
    width: normalize(28),
    height: normalize(28),
    borderRadius: normalize(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationText: {
    fontSize: normalizeFont(14),
    fontWeight: '700',
    flexShrink: 1,
    letterSpacing: -0.2,
  },
  viewButtonGradient: {
    paddingHorizontal: normalize(20),
    paddingVertical: normalize(10),
    borderRadius: normalize(12),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.3,
    shadowRadius: normalize(8),
    elevation: 6,
  },
  viewButtonText: {
    color: '#FFFFFF',
    fontSize: normalizeFont(14),
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  emptyContainer: {
    padding: normalize(32),
    alignItems: 'center',
  },
  emptyText: {
    fontSize: normalizeFont(16),
  },
});
