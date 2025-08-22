jest.mock('expo-modules-core', () => ({
  requireNativeModule: jest.fn(() => ({
    setValueWithKeyAsync: jest.fn(() => Promise.resolve()),
    getValueWithKeyAsync: jest.fn(() => Promise.resolve(null)),
    deleteValueWithKeyAsync: jest.fn(() => Promise.resolve()),
  })),
  requireNativeViewManager: jest.fn(),
  requireOptionalNativeModule: jest.fn(() => ({
    EXDevLauncher: null,
  })),
}));

jest.mock('expo-constants', () => ({
  default: {
    platform: {},
    manifest: {},
    sessionId: 'test-session-id',
  },
}));

jest.mock('expo-linear-gradient', () => ({
  LinearGradient: 'LinearGradient',
}));

jest.mock('@expo/vector-icons', () => ({
  Ionicons: 'Icon',
}));

jest.mock('expo-image-picker', () => ({
  requestMediaLibraryPermissionsAsync: jest.fn(() => Promise.resolve({ granted: true })),
  launchImageLibraryAsync: jest.fn(() => Promise.resolve({
    canceled: false,
    assets: [{ uri: 'test://mock-image.jpg' }]
  })),
}));

jest.mock('expo-image-manipulator', () => ({
  manipulateAsync: jest.fn(() => Promise.resolve({ uri: 'mocked-manipulated-image.webp' })),
  SaveFormat: {
    WEBP: 'webp',
    JPEG: 'jpeg',
    PNG: 'png'
  },
  FlipType: {
    Vertical: 'vertical',
    Horizontal: 'horizontal'
  },
  RotateType: {
    Rotate90: 90,
    Rotate180: 180,
    Rotate270: 270
  }
}));

jest.mock('expo', () => ({
  EXDevLauncher: {
    isDevelopmentBuild: jest.fn(() => false),
  },
  NativeModulesProxy: {
    ExpoImageManipulator: {
      manipulateAsync: jest.fn(() => Promise.resolve({ uri: 'mocked-manipulated-image.webp' })),
    },
  },
  DevSettings: {},
  registerRootComponent: jest.fn(),
}));

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: 'SafeAreaView',
  SafeAreaProvider: ({ children }) => children,
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

jest.mock('expo-status-bar', () => ({
  StatusBar: 'StatusBar',
}));

jest.mock('react-native', () => ({
  Platform: {
    select: jest.fn(obj => obj.default)
  },
  StyleSheet: {
    create: jest.fn(styles => styles),
    flatten: jest.fn(style => style),
    compose: jest.fn((style1, style2) => ({ ...style1, ...style2 }))
  },
  Modal: 'Modal',
  View: 'View',
  Text: 'Text',
  TouchableOpacity: 'TouchableOpacity',
  TouchableWithoutFeedback: 'TouchableWithoutFeedback',
  Pressable: 'Pressable',
  Button: 'Button',
  FlatList: ({ data, renderItem, ListEmptyComponent, keyExtractor, testID, refreshControl, ...props }) => {
    const React = require('react');
    const { View: RNView } = require('react-native');
    return (
      <RNView testID={testID} {...props}>
        {refreshControl}
        {data && data.length
          ? data.map((item, index) => {
              const element = renderItem({ item, index });
              const key = keyExtractor ? keyExtractor(item, index) : (item && item.id) ? item.id : index;
              return React.cloneElement(element, { key });
            })
          : ListEmptyComponent ? <ListEmptyComponent /> : null}
      </RNView>
    );
  },
  Animated: {
    Value: class MockAnimatedValue {
      constructor(value) {
        this._value = value;
        this._listeners = [];
      }
      
      setValue(value) {
        this._value = value;
        this._listeners.forEach(listener => listener({ value }));
      }
      
      addListener(listener) {
        this._listeners.push(listener);
        return this._listeners.length - 1;
      }
      
      removeListener(id) {
        this._listeners.splice(id, 1);
      }
      
      interpolate() {
        return 0;
      }
    },
    timing: jest.fn(() => ({ 
      start: jest.fn((callback) => {
        if (callback) callback();
      }) 
    })),
    spring: jest.fn(() => ({ 
      start: jest.fn((callback) => {
        if (callback) callback();
      }) 
    })),
    parallel: jest.fn(() => ({ 
      start: jest.fn((callback) => {
        if (callback) callback();
      }) 
    })),
    View: 'AnimatedView',
    Image: 'AnimatedImage',
  },
  ScrollView: 'ScrollView',
  Image: 'Image',
  TextInput: 'TextInput',
  RefreshControl: ({ refreshing, onRefresh, tintColor, testID }) => {
    const React = require('react');
    return React.createElement('View', { 
      testID: testID || 'refresh-control',
      'data-refreshing': refreshing,
      onPress: onRefresh,
      style: { backgroundColor: tintColor }
    }, `RefreshControl-${refreshing ? 'refreshing' : 'idle'}`);
  },
  Switch: ({ value, onValueChange, testID, accessibilityRole }) => {
    const React = require('react');
    return React.createElement('button', { 
      testID: testID,
      role: accessibilityRole || 'switch',
      'data-value': value,
      onPress: () => onValueChange && onValueChange(!value),
    }, `Switch-${value ? 'on' : 'off'}`);
  },
  ActivityIndicator: ({ size, testID }) => {
    const React = require('react');
    return React.createElement('Text', { testID: testID || 'activity-indicator' }, `ActivityIndicator-${size}`);
  },
  Dimensions: {
    get: jest.fn((dimension) => {
      if (dimension === 'window') {
        return { width: 375, height: 812 };
      }
      return { width: 0, height: 0 };
    }),
  },
  Keyboard: {
    dismiss: jest.fn(),
  },
  KeyboardAvoidingView: 'KeyboardAvoidingView',
  Alert: { alert: jest.fn() },
  Linking: {
    openURL: jest.fn().mockResolvedValue(true),
  },
  PanResponder: {
    create: jest.fn((config) => ({
      panHandlers: {
        onStartShouldSetResponder: config?.onStartShouldSetPanResponder || jest.fn(),
        onMoveShouldSetResponder: config?.onMoveShouldSetPanResponder || jest.fn(),
        onResponderGrant: config?.onPanResponderGrant || jest.fn(),
        onResponderMove: config?.onPanResponderMove || jest.fn(),
        onResponderRelease: config?.onPanResponderRelease || jest.fn(),
        onResponderTerminate: config?.onPanResponderTerminate || jest.fn(),
        onStartShouldSetResponderCapture: config?.onStartShouldSetPanResponderCapture || jest.fn(),
        onMoveShouldSetResponderCapture: config?.onMoveShouldSetPanResponderCapture || jest.fn(),
      },
      // Store config for testing access
      _config: config || {}
    }))
  },
}));

// Mock the Dimensions API
jest.mock('react-native/Libraries/Utilities/Dimensions', () => ({
  get: jest.fn().mockReturnValue({ width: 375, height: 812 })
}));

// Set up global test environment
global.__DEV__ = true;

// Suppress act warnings for async finally blocks in auth screens
// These warnings are expected since setIsLoading(false) runs in finally blocks
// and the component properly handles the async state updates
const originalConsoleError = console.error;
console.error = (...args) => {
  const message = String(args[0] || '');
  // Skip all act warnings for auth screens - these happen in finally blocks
  // and are properly handled by the component's async logic
  if (message.includes('An update to RegisterScreen inside a test') ||
      message.includes('An update to LoginScreen inside a test') ||
      message.includes('was not wrapped in act')) {
    return;
  }
  originalConsoleError.apply(console, args);
};

// Mock Alert globally for all tests
// jest.mock('react-native/Libraries/Alert/Alert', () => ({
//   alert: jest.fn(),
// }));
