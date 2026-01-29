import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { normalize, normalizeFont } from '../utils/responsive';
import { useJoinedItems } from '../hooks/usePersistence';
import { PeopleIcon, CheckIcon, CommunitiesIcon, ArrowRightIcon, LanguageIcon, OutdoorIcon, FoodIcon, CultureIcon, HobbyIcon } from '../components/Icons';
import communitiesData from '../data/communities.json';

/**
 * Phase 4: Community Infrastructure
 * Communities list screen
 */
export default function CommunitiesScreen() {
  const navigation = useNavigation();
  const theme = useTheme();
  const { joinedItems, refresh } = useJoinedItems('joinedCommunities');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredCommunities, setFilteredCommunities] = useState(communitiesData);
  const [refreshing, setRefreshing] = useState(false);

  const categories = ['All', 'Language', 'Outdoor', 'Hobby', 'Food', 'Culture'];

  // Auto-refresh when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      refresh();
    }, [refresh])
  );

  useEffect(() => {
    loadFilters();
  }, []);

  useEffect(() => {
    filterCommunities();
    saveFilters();
  }, [selectedCategory]);

  const loadFilters = async () => {
    try {
      const savedCategory = await AsyncStorage.getItem('communitiesSelectedCategory');
      if (savedCategory !== null) {
        setSelectedCategory(savedCategory);
      }
    } catch (error) {
      console.error('Error loading filters:', error);
    }
  };

  const saveFilters = async () => {
    try {
      await AsyncStorage.setItem('communitiesSelectedCategory', selectedCategory);
    } catch (error) {
      console.error('Error saving filters:', error);
    }
  };

  const filterCommunities = () => {
    let filtered = communitiesData;

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(community => community.category === selectedCategory);
    }

    setFilteredCommunities(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    refresh();
    // Small delay for better UX
    setTimeout(() => {
      setRefreshing(false);
    }, 500);
  };

  const getCategoryIcon = (category) => {
    const iconMap = {
      'Language': LanguageIcon,
      'Outdoor': OutdoorIcon,
      'Hobby': HobbyIcon,
      'Food': FoodIcon,
      'Culture': CultureIcon,
    };
    const IconComponent = iconMap[category] || CommunitiesIcon;
    return IconComponent;
  };

  const getCategoryColor = (category) => {
    // All categories use blue to match app theme
    return theme.colors.primary;
  };

  const renderCommunityCard = ({ item }) => {
    const isJoined = joinedItems.includes(item.id);
    const categoryColor = getCategoryColor(item.category);

    return (
      <TouchableOpacity
        style={[styles.communityCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
        onPress={() => navigation.navigate('CommunityDetail', { community: item })}
        activeOpacity={0.7}
      >
        <LinearGradient
          colors={[categoryColor + '08', categoryColor + '03']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cardGradient}
        >
          <View style={styles.cardTopRow}>
            <View style={[styles.categoryIconContainer, { backgroundColor: categoryColor + '20' }]}>
              {React.createElement(getCategoryIcon(item.category), { size: 28, color: categoryColor, filled: true })}
            </View>
            <View style={[styles.categoryBadge, { backgroundColor: categoryColor }]}>
              <Text style={styles.categoryText}>{item.category}</Text>
            </View>
            {isJoined && (
              <View style={[styles.joinedBadge, { backgroundColor: theme.colors.success + '20', borderColor: theme.colors.success }]}>
                <CheckIcon size={12} color={theme.colors.success} />
                <Text style={[styles.joinedText, { color: theme.colors.success }]}>Joined</Text>
              </View>
            )}
          </View>

          <Text style={[styles.communityName, { color: theme.colors.text }]}>
            {item.name}
          </Text>

          <Text style={[styles.description, { color: theme.colors.textSecondary }]} numberOfLines={2}>
            {item.description}
          </Text>

          <View style={[styles.cardFooter, { borderTopColor: theme.colors.border }]}>
            <View style={styles.memberInfo}>
              <View style={[styles.memberIconContainer, { backgroundColor: categoryColor + '15' }]}>
                <PeopleIcon size={16} color={categoryColor} />
              </View>
              <Text style={[styles.memberCount, { color: theme.colors.textSecondary }]}>
                {item.members} members
              </Text>
            </View>
            <TouchableOpacity 
              style={[styles.viewButton, { backgroundColor: categoryColor }]}
              onPress={() => navigation.navigate('CommunityDetail', { community: item })}
              activeOpacity={0.8}
            >
              <Text style={styles.viewButtonText}>View</Text>
              <ArrowRightIcon size={16} color="#FFFFFF" />
            </TouchableOpacity>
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
        <View style={styles.headerTop}>
          <View style={styles.iconContainer}>
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.25)', 'rgba(255, 255, 255, 0.15)']}
              style={styles.iconGradient}
            >
              <CommunitiesIcon size={28} color="#FFFFFF" filled={true} />
            </LinearGradient>
          </View>
          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>Explore Communities</Text>
            <Text style={styles.subtitle}>
              {filteredCommunities.length} communities • {joinedItems.length} joined
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Category Filters */}
      <View style={styles.categorySection}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Categories</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContent}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category
                  ? { backgroundColor: theme.colors.primary }
                  : { backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border },
                styles.categoryButtonShadow,
              ]}
              onPress={() => setSelectedCategory(category)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.categoryButtonText,
                  selectedCategory === category ? { color: '#FFFFFF' } : { color: theme.colors.text },
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredCommunities}
        renderItem={renderCommunityCard}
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
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <View style={[styles.emptyIconContainer, { backgroundColor: theme.colors.surface }]}>
              <CommunitiesIcon size={64} color={theme.colors.primary} filled={false} />
            </View>
            <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>
              No communities found
            </Text>
            <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
              Try adjusting your category filter
            </Text>
            <TouchableOpacity
              style={[styles.resetFilterButton, { backgroundColor: theme.colors.primary }]}
              onPress={() => {
                setSelectedCategory('All');
              }}
              activeOpacity={0.8}
            >
              <Text style={styles.resetFilterButtonText}>Reset Filters</Text>
            </TouchableOpacity>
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
    paddingHorizontal: normalize(20),
    paddingTop: normalize(52),
    paddingBottom: normalize(24),
    minHeight: normalize(130),
    borderBottomLeftRadius: normalize(28),
    borderBottomRightRadius: normalize(28),
    overflow: 'hidden',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.25,
    shadowRadius: normalize(12),
    elevation: 8,
  },
  headerTop: {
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
    marginBottom: normalize(4),
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: normalizeFont(14),
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.85)',
    letterSpacing: 0.2,
  },
  categorySection: {
    marginBottom: normalize(24),
  },
  sectionTitle: {
    fontSize: normalizeFont(20),
    fontWeight: '700',
    paddingHorizontal: normalize(20),
    marginBottom: normalize(14),
    letterSpacing: -0.5,
  },
  categoryContent: {
    paddingHorizontal: normalize(20),
    gap: normalize(12),
  },
  categoryButton: {
    paddingHorizontal: normalize(20),
    paddingVertical: normalize(12),
    borderRadius: normalize(20),
    minHeight: normalize(44),
    justifyContent: 'center',
  },
  categoryButtonText: {
    fontSize: normalizeFont(14),
    fontWeight: '700',
  },
  categoryButtonShadow: {
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.08,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  listContent: {
    padding: normalize(20),
    paddingBottom: normalize(100),
    paddingTop: normalize(24),
  },
  communityCard: {
    borderRadius: normalize(20),
    marginBottom: normalize(18),
    overflow: 'hidden',
    borderWidth: normalize(1),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(12),
    elevation: 4,
  },
  cardGradient: {
    padding: normalize(20),
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: normalize(14),
    gap: normalize(10),
  },
  categoryIconContainer: {
    width: normalize(56),
    height: normalize(56),
    borderRadius: normalize(16),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(4),
    elevation: 2,
  },
  categoryBadge: {
    paddingHorizontal: normalize(12),
    paddingVertical: normalize(6),
    borderRadius: normalize(12),
  },
  categoryText: {
    fontSize: normalizeFont(12),
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  joinedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: normalize(10),
    paddingVertical: normalize(6),
    borderRadius: normalize(12),
    marginLeft: 'auto',
    gap: normalize(4),
    borderWidth: normalize(1),
  },
  joinedText: {
    fontSize: normalizeFont(11),
    fontWeight: '700',
  },
  communityName: {
    fontSize: normalizeFont(20),
    fontWeight: '700',
    marginBottom: normalize(12),
    letterSpacing: -0.5,
    lineHeight: normalize(26),
  },
  description: {
    fontSize: normalizeFont(15),
    lineHeight: normalize(22),
    marginBottom: normalize(18),
    letterSpacing: -0.2,
  },
  cardFooter: {
    paddingTop: normalize(14),
    borderTopWidth: normalize(1),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
  },
  memberInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(8),
  },
  memberIconContainer: {
    width: normalize(32),
    height: normalize(32),
    borderRadius: normalize(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberCount: {
    fontSize: normalizeFont(15),
    fontWeight: '600',
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: normalize(18),
    paddingVertical: normalize(10),
    borderRadius: normalize(12),
    gap: normalize(8),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.3,
    shadowRadius: normalize(8),
    elevation: 5,
  },
  viewButtonText: {
    fontSize: normalizeFont(14),
    fontWeight: '700',
    color: '#FFFFFF',
  },
  emptyContainer: {
    padding: normalize(56),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: "#FFFFFF",
    borderRadius: normalize(24),
    marginHorizontal: normalize(20),
    marginTop: normalize(40),
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: normalize(6) },
    shadowOpacity: 0.12,
    shadowRadius: normalize(16),
    elevation: 8,
  },
  emptyIconContainer: {
    width: normalize(140),
    height: normalize(140),
    borderRadius: normalize(70),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalize(24),
    borderWidth: normalize(4),
    borderColor: '#F1F5F9',
  },
  emptyTitle: {
    fontSize: normalizeFont(22),
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: normalize(10),
    letterSpacing: -0.5,
  },
  emptyText: {
    fontSize: normalizeFont(16),
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: normalize(32),
    lineHeight: normalize(24),
    paddingHorizontal: normalize(20),
  },
  resetFilterButton: {
    paddingVertical: normalize(12),
    paddingHorizontal: normalize(24),
    borderRadius: normalize(12),
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.3,
    shadowRadius: normalize(8),
    elevation: 5,
  },
  resetFilterButtonText: {
    fontSize: normalizeFont(15),
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
