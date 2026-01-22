import { useEffect } from 'react';
import { Animated, Text, StyleSheet } from 'react-native';
import { theme } from '../../theme';

/**
 * @param {'success' | 'error' | 'warning' | 'info'} type
 * @param {'top' | 'bottom'} position
 */
export function Toast({
  visible,
  message,
  type = 'info',
  position = 'bottom',
  duration = 3000,
  onHide,
}) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        onHide?.();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [visible, duration, onHide]);

  if (!visible) return null;

  return (
    <Animated.View style={[
      styles.container,
      styles[position],
      styles[type],
    ]}>
      <Text style={styles.message}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: theme.spacing[4],
    right: theme.spacing[4],
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    borderRadius: theme.radius.md,
    ...theme.shadows.md,
  },
  top: {
    top: 60,
  },
  bottom: {
    bottom: 40,
  },
  success: {
    backgroundColor: theme.colors.success,
  },
  error: {
    backgroundColor: theme.colors.error,
  },
  warning: {
    backgroundColor: theme.colors.warning,
  },
  info: {
    backgroundColor: theme.colors.info,
  },
  message: {
    color: theme.colors.white,
    fontSize: theme.typography.fontSize.base,
    fontWeight: '500',
  },
});
