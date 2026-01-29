import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Custom hook for managing persistent data in AsyncStorage
 * Following roadmap: usePersistence hook to toggle "Joined" status in AsyncStorage
 * 
 * Usage:
 * const { isJoined, toggleJoin } = usePersistence('joinedActivities', activityId);
 */
export const usePersistence = (storageKey, itemId) => {
  const [isJoined, setIsJoined] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load initial state from AsyncStorage
    loadJoinedStatus();
  }, [storageKey, itemId]);

  const loadJoinedStatus = async () => {
    try {
      const stored = await AsyncStorage.getItem(storageKey);
      if (stored) {
        const items = JSON.parse(stored);
        setIsJoined(items.includes(itemId));
      }
      setLoading(false);
    } catch (error) {
      console.error(`Error loading ${storageKey}:`, error);
      setLoading(false);
    }
  };

  const toggleJoin = async () => {
    try {
      const stored = await AsyncStorage.getItem(storageKey);
      const items = stored ? JSON.parse(stored) : [];
      
      let updatedItems;
      if (items.includes(itemId)) {
        // Remove item
        updatedItems = items.filter(id => id !== itemId);
        setIsJoined(false);
      } else {
        // Add item
        updatedItems = [...items, itemId];
        setIsJoined(true);
      }
      
      await AsyncStorage.setItem(storageKey, JSON.stringify(updatedItems));
    } catch (error) {
      console.error(`Error updating ${storageKey}:`, error);
    }
  };

  const join = async () => {
    if (!isJoined) {
      await toggleJoin();
    }
  };

  const leave = async () => {
    if (isJoined) {
      await toggleJoin();
    }
  };

  return {
    isJoined,
    loading,
    toggleJoin,
    join,
    leave,
  };
};

/**
 * Hook to get all joined items for a storage key
 */
export const useJoinedItems = (storageKey) => {
  const [joinedItems, setJoinedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadJoinedItems();
  }, [storageKey]);

  const loadJoinedItems = async () => {
    try {
      const stored = await AsyncStorage.getItem(storageKey);
      if (stored) {
        setJoinedItems(JSON.parse(stored));
      }
      setLoading(false);
    } catch (error) {
      console.error(`Error loading ${storageKey}:`, error);
      setLoading(false);
    }
  };

  // Refresh function
  const refresh = () => {
    loadJoinedItems();
  };

  return { joinedItems, loading, refresh };
};

export default usePersistence;

