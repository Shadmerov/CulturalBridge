import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';

export default function InfoDialog({
  visible,
  title,
  message,
  buttonText = 'OK',
  onClose,
  type = 'default', // 'default', 'success', 'error', 'warning'
}) {
  const theme = useTheme();

  const getButtonStyle = () => {
    switch (type) {
      case 'success':
        return { backgroundColor: theme.colors.success };
      case 'error':
        return { backgroundColor: theme.colors.error };
      case 'warning':
        return { backgroundColor: theme.colors.warning };
      default:
        return { backgroundColor: theme.colors.primary };
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={[styles.dialogContainer, { backgroundColor: theme.colors.surface }]}>
              <View style={styles.content}>
                <Text style={[styles.title, { color: theme.colors.text }]}>
                  {title}
                </Text>
                <Text style={[styles.message, { color: theme.colors.textSecondary }]}>
                  {message}
                </Text>
              </View>

              <View style={styles.buttonContainer}>
                <LinearGradient
                  colors={[theme.colors.deepForest, theme.colors.primary, '#60A5FA']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.button, getButtonStyle()]}
                >
                  <TouchableOpacity
                    style={styles.buttonInner}
                    onPress={onClose}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.buttonText}>
                      {buttonText}
                    </Text>
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  dialogContainer: {
    borderRadius: 24,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 16,
    overflow: 'hidden',
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    letterSpacing: -0.2,
  },
  buttonContainer: {
    padding: 16,
    paddingTop: 0,
  },
  button: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonInner: {
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

