import { View, StyleSheet } from 'react-native';
import { theme } from '../../theme';

export function Card({ children, style }) {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing[4],
    ...theme.shadows.md,
  },
});
