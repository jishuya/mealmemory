## 프로젝트 기본 정보

- 프로젝트명: MealMemory(한끼추억)
- 설명: 단순 레시피북이 아닌 **"가족 식사 추억 다이어리"**
    - 레시피 저장 + 가족 반응/추억 기록 + 스마트 추천 연결
- Expo 사용 여부: Yes
- TypeScript 사용: No

---

## 1. 디자인 시스템 구축

- 컬러 팔레트 (Primary, Secondary, Neutral, Semantic colors)
- 타이포그래피 스케일 (fontSize, lineHeight, fontWeight)
- 스페이싱 시스템 (4px 또는 8px 기반)
- 반응형 유틸리티 (기기별 사이즈 대응)
- 테마 구조 (Light/Dark 모드 지원)
- 코드
    
    ```jsx
    import { Platform } from 'react-native';
    
    // ============================================
    // 1. COLORS (나중에 채우기)
    // ============================================
    const palette = {
      // TODO: 브랜드 색상 정하면 채우기
      primary: '#000000',
      secondary: '#000000',
      
      // Semantic (공통)
      success: '#22c55e',
      error: '#ef4444',
      warning: '#f59e0b',
      info: '#3b82f6',
      
      white: '#ffffff',
      black: '#000000',
    };
    
    export const lightColors = {
      ...palette,
      background: '#ffffff',
      surface: '#f5f5f5',
      textPrimary: '#111111',
      textSecondary: '#666666',
      border: '#e0e0e0',
    };
    
    export const darkColors = {
      ...palette,
      background: '#111111',
      surface: '#1e1e1e',
      textPrimary: '#ffffff',
      textSecondary: '#999999',
      border: '#333333',
    };
    
    // ============================================
    // 2. TYPOGRAPHY
    // ============================================
    export const typography = {
      fontFamily: {
        regular: 'System',  // TODO: 커스텀 폰트 적용시 변경
        medium: 'System',
        bold: 'System',
      },
      fontSize: {
        xs: 12,
        sm: 14,
        base: 16,
        lg: 18,
        xl: 20,
        '2xl': 24,
        '3xl': 30,
      },
    };
    
    // ============================================
    // 3. SPACING (4px 기반)
    // ============================================
    export const spacing = {
      1: 4,
      2: 8,
      3: 12,
      4: 16,
      5: 20,
      6: 24,
      8: 32,
      10: 40,
      12: 48,
    };
    
    // ============================================
    // 4. RADIUS
    // ============================================
    export const radius = {
      sm: 4,
      md: 8,
      lg: 16,
      xl: 24,
      full: 9999,
    };
    
    // ============================================
    // 5. SHADOWS
    // ============================================
    export const shadows = {
      sm: Platform.select({
        ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2 },
        android: { elevation: 2 },
      }),
      md: Platform.select({
        ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 6 },
        android: { elevation: 4 },
      }),
      lg: Platform.select({
        ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 15 },
        android: { elevation: 8 },
      }),
    };
    
    // ============================================
    // 6. Z-INDEX
    // ============================================
    export const zIndex = {
      dropdown: 40,
      modal: 50,
      toast: 60,
    };
    
    // ============================================
    // THEME 통합
    // ============================================
    export const theme = {
      colors,
      typography,
      spacing,
      radius,
      shadows,
      zIndex,
    };
    ```
    

## 2. 공통 UI 컴포넌트 디자인

필수 컴포넌트 목록:

- 폴더구조
    
    ```jsx
    src/
    └── components/
        ├── common/
        │   ├── Button.jsx
        │   ├── Input.jsx
        │   ├── Text.jsx
        │   └── Card.jsx
        ├── feedback/
        │   ├── Modal.jsx
        │   ├── Toast.jsx
        │   ├── Loading.jsx
        │   └── Skeleton.jsx
        ├── display/
        │   ├── Badge.jsx
        │   ├── EmptyState.jsx
        │   └── ErrorBoundary.jsx
        └── index.js
    ```
    
    - Button.jsx
        
        ```jsx
        // src/components/common/Button.jsx
        import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';
        
        /**
         * @param {'primary' | 'secondary' | 'danger' | 'ghost'} variant
         * @param {'sm' | 'md' | 'lg'} size
         * @param {boolean} loading
         * @param {boolean} disabled
         */
        export function Button({
          children,
          variant = 'primary',
          size = 'md',
          loading = false,
          disabled = false,
          onPress,
          style,
        }) {
          // TODO: variant, size에 따른 스타일 정의
          
          return (
            <TouchableOpacity
              onPress={onPress}
              disabled={disabled || loading}
              style={[
                styles.base,
                // styles[variant],
                // styles[size],
                disabled && styles.disabled,
                style,
              ]}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.text}>{children}</Text>
              )}
            </TouchableOpacity>
          );
        }
        
        const styles = {
          base: {
            // TODO: 기본 스타일
          },
          disabled: {
            opacity: 0.5,
          },
          text: {
            // TODO: 텍스트 스타일
          },
        };
        ```
        
    - Input.jsx
    
    ```jsx
    // src/components/common/Input.jsx
    import { View, Text, TextInput } from 'react-native';
    
    /**
     * @param {string} label
     * @param {string} error
     * @param {string} placeholder
     */
    export function Input({
      label,
      error,
      placeholder,
      value,
      onChangeText,
      secureTextEntry = false,
      style,
      ...props
    }) {
      return (
        <View style={styles.container}>
          {label && <Text style={styles.label}>{label}</Text>}
          
          <TextInput
            style={[
              styles.input,
              error && styles.inputError,
              style,
            ]}
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry}
            {...props}
          />
          
          {error && <Text style={styles.error}>{error}</Text>}
        </View>
      );
    }
    
    const styles = {
      container: {
        // TODO
      },
      label: {
        // TODO
      },
      input: {
        // TODO
      },
      inputError: {
        // TODO: 에러 시 빨간 테두리 등
      },
      error: {
        // TODO: 에러 메시지 스타일
      },
    };
    ```
    
    - Modal.jsx
    
    ```jsx
    // src/components/feedback/Modal.jsx
    import { Modal as RNModal, View, Text, TouchableOpacity } from 'react-native';
    
    /**
     * @param {'alert' | 'confirm' | 'form'} type
     */
    export function Modal({
      visible,
      onClose,
      title,
      children,
      type = 'alert',
      onConfirm,
      confirmText = '확인',
      cancelText = '취소',
    }) {
      return (
        <RNModal
          visible={visible}
          transparent
          animationType="fade"
          onRequestClose={onClose}
        >
          <View style={styles.overlay}>
            <View style={styles.content}>
              {title && <Text style={styles.title}>{title}</Text>}
              
              <View style={styles.body}>
                {children}
              </View>
              
              <View style={styles.buttons}>
                {type === 'confirm' && (
                  <TouchableOpacity onPress={onClose} style={styles.cancelButton}>
                    <Text>{cancelText}</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity onPress={onConfirm || onClose} style={styles.confirmButton}>
                  <Text>{confirmText}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </RNModal>
      );
    }
    
    const styles = {
      overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
      },
      content: {
        // TODO: 배경, 패딩, 둥글기
      },
      title: {
        // TODO
      },
      body: {
        // TODO
      },
      buttons: {
        flexDirection: 'row',
        // TODO
      },
      cancelButton: {
        // TODO
      },
      confirmButton: {
        // TODO
      },
    };
    ```
    
    - Toast.jsx
    
    ```jsx
    // src/components/feedback/Toast.jsx
    import { useEffect } from 'react';
    import { Animated, Text } from 'react-native';
    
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
      // TODO: Animated 또는 react-native-reanimated로 애니메이션 구현
      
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
    
    const styles = {
      container: {
        position: 'absolute',
        left: 16,
        right: 16,
        // TODO
      },
      top: {
        top: 60,
      },
      bottom: {
        bottom: 40,
      },
      success: {
        // TODO: 초록 배경
      },
      error: {
        // TODO: 빨간 배경
      },
      warning: {
        // TODO: 노란 배경
      },
      info: {
        // TODO: 파란 배경
      },
      message: {
        // TODO
      },
    };
    ```
    
    - Loading.jsx
    
    ```jsx
    // src/components/feedback/Loading.jsx
    import { View, ActivityIndicator, Modal } from 'react-native';
    
    // 스피너
    export function Spinner({ size = 'large', color }) {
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
      // TODO: 애니메이션 shimmer 효과 추가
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
    
    const styles = {
      overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
      },
    };
    ```
    
    - Badge.jsx
    
    ```jsx
    // src/components/display/Badge.jsx
    import { View, Text } from 'react-native';
    
    /**
     * @param {'default' | 'success' | 'error' | 'warning'} variant
     */
    export function Badge({ children, variant = 'default' }) {
      return (
        <View style={[styles.badge, styles[variant]]}>
          <Text style={styles.text}>{children}</Text>
        </View>
      );
    }
    
    const styles = {
      badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 9999,
        // TODO
      },
      default: {
        // TODO
      },
      success: {
        // TODO
      },
      error: {
        // TODO
      },
      warning: {
        // TODO
      },
      text: {
        fontSize: 12,
        // TODO
      },
    };
    ```
    
    - EmptyState.jsx
    
    ```jsx
    // src/components/display/EmptyState.jsx
    import { View, Text } from 'react-native';
    
    export function EmptyState({
      icon,
      title,
      description,
      action, // 버튼 등
    }) {
      return (
        <View style={styles.container}>
          {icon && <View style={styles.icon}>{icon}</View>}
          {title && <Text style={styles.title}>{title}</Text>}
          {description && <Text style={styles.description}>{description}</Text>}
          {action && <View style={styles.action}>{action}</View>}
        </View>
      );
    }
    
    const styles = {
      container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
      },
      icon: {
        marginBottom: 16,
      },
      title: {
        // TODO
      },
      description: {
        // TODO
      },
      action: {
        marginTop: 16,
      },
    };
    ```
    
    - ErrorBoundary.jsx
    
    ```jsx
    // src/components/display/ErrorBoundary.jsx
    import React from 'react';
    import { View, Text, TouchableOpacity } from 'react-native';
    
    export class ErrorBoundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { hasError: false };
      }
    
      static getDerivedStateFromError(error) {
        return { hasError: true };
      }
    
      componentDidCatch(error, errorInfo) {
        // TODO: 에러 로깅 서비스에 전송
        console.error(error, errorInfo);
      }
    
      render() {
        if (this.state.hasError) {
          return (
            <View style={styles.container}>
              <Text style={styles.title}>문제가 발생했습니다</Text>
              <TouchableOpacity
                onPress={() => this.setState({ hasError: false })}
                style={styles.button}
              >
                <Text>다시 시도</Text>
              </TouchableOpacity>
            </View>
          );
        }
    
        return this.props.children;
      }
    }
    
    const styles = {
      container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      },
      title: {
        // TODO
      },
      button: {
        // TODO
      },
    };
    ```
    
    - 
    - 

## 3. 폴더 구조 정의

```jsx
src/
├── components/
│   ├── common/              # 공통 UI 컴포넌트
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── ScreenLayout.jsx
│   │   └── index.js
│   ├── feedback/            # 피드백 컴포넌트
│   │   ├── Modal.jsx
│   │   ├── Toast.jsx
│   │   ├── Loading.jsx
│   │   └── index.js
│   └── display/             # 표시용 컴포넌트
│       ├── Badge.jsx
│       ├── EmptyState.jsx
│       └── index.js
│
├── screens/                 # 화면 단위
│   ├── auth/
│   │   ├── LoginScreen.jsx
│   │   └── SignupScreen.jsx
│   ├── home/
│   │   └── HomeScreen.jsx
│   └── settings/
│       └── SettingsScreen.jsx
│
├── navigation/              # 네비게이션
│   ├── RootNavigator.jsx
│   ├── AuthStack.jsx
│   ├── MainTab.jsx
│   └── index.js
│
├── hooks/                   # 커스텀 훅
│   ├── useAuth.js
│   └── useStorage.js
│
├── services/                # API 통신
│   ├── api.js               # axios instance
│   └── authService.js
│
├── stores/                  # 상태관리 (Zustand 등)
│   ├── useAuthStore.js
│   └── useAppStore.js
│
├── theme/                   # 디자인 시스템
│   ├── index.js
│   └── ThemeProvider.jsx
│
├── utils/                   # 유틸 함수
│   ├── format.js
│   └── validation.js
│
├── constants/               # 상수
│   └── config.js
│
└── assets/                  # 이미지, 폰트 등
    ├── images/
    └── fonts/

App.js                       # 앱 진입점
app.json                     # Expo 설정
babel.config.js
```

## 4. ESLint / Prettier 설정

- React Native 환경에 맞는 규칙
- import 정렬 (eslint-plugin-import)
- 절대경로 alias 설정 (@/ 사용)
- .eslintrc.js, .prettierrc, babel.config.js 파일 제공

## 5. 환경변수 구조 (.env)

- app.config.js 설정
- .env 파일 구조
- Constants로 접근하는 방법

## 6. API 통신 설정

- axios instance (baseURL, timeout)
- request interceptor (토큰 추가)
- response interceptor (401 에러 처리)
- 예시 service 파일 1개

## 7. 라우팅 구조

- AuthStack.jsx (Login, Signup)
- MainTab.jsx (Home, Settings)
- RootNavigator.jsx (로그인 여부에 따라 분기)
- App.js에 SafeAreaProvider, NavigationContainer 연결

## 8. 상태관리 선택

- useAuthStore.js (user, isLoggedIn, setUser, logout)

## 9. Git 컨벤션

### 10. 전역에서 SafeAreaView 초기 셋팅