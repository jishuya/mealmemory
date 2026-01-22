import { View, ActivityIndicator, Modal, StyleSheet } from 'react-native';
import { theme } from '../../theme';

// 스피너
export function Spinner({ size = 'large', color = theme.colors.primary }) {
  return <ActivityIndicator size={size} color={color} />;
}

// 전체 화면 로딩
export function FullPageLoader({ visible }) {
  return (
    <Modal visible={visible} transparent>
      <View style={styles.overlay}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    </Modal>
  );
}

// 스켈레톤
export function Skeleton({ width, height, borderRadius = 4 }) {
  return (
    <View
      style={{
        width,
        height,
        borderRadius,
        backgroundColor: '#e0e0e0',
      }}
    />
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
