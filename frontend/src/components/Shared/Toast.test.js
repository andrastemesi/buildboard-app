import React from 'react';
import { render, act } from '@testing-library/react-native';
import Toast from './Toast';

// Mock LinearGradient to a simple View
jest.mock('expo-linear-gradient', () => {
  const { View } = require('react-native');
  return {
    LinearGradient: ({ children, style, colors }) => (
      <View testID={`gradient-${Array.isArray(colors) ? colors.join('-') : colors}`} style={style}>
        {children}
      </View>
    ),
  };
});

// Mock vector icons to plain Text
jest.mock('@expo/vector-icons', () => {
  const { Text } = require('react-native');
  return {
    Ionicons: ({ name }) => <Text>{name}</Text>,
  };
});

describe('Toast', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('renders a success toast with the correct message and icon', () => {
    const { getByText } = render(
      <Toast message="Success!" type="success" onHide={() => {}} />
    );
    expect(getByText('Success!')).toBeTruthy();
    expect(getByText('checkmark-circle')).toBeTruthy();
  });

  it('renders an error toast with the correct message and icon', () => {
    const { getByText } = render(
      <Toast message="Error!" type="error" onHide={() => {}} />
    );
    expect(getByText('Error!')).toBeTruthy();
    expect(getByText('close-circle')).toBeTruthy();
  });

  it('calls onHide after the timeout', () => {
    const onHideMock = jest.fn();
    render(<Toast message="Test" type="success" onHide={onHideMock} />);

    act(() => {
      jest.advanceTimersByTime(3150); // 2800ms timeout + 350ms animation
    });

    expect(onHideMock).toHaveBeenCalledTimes(1);
  });
});
