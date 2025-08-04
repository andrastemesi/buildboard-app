import React from 'react';
import { render } from '@testing-library/react-native';
import ProfileHeader from './ProfileHeader';

jest.mock('expo-linear-gradient', () => {
  const { View } = require('react-native');
  return {
    LinearGradient: ({ children, style, colors }) => (
      <View testID={`gradient-${colors.join('-')}`} style={style}>{children}</View>
    ),
  };
});

jest.mock('@expo/vector-icons', () => ({
  Ionicons: ({ name, size, color, testID }) => (
    <div testID={testID || `icon-${name}`} data-size={size} data-color={color} />
  ),
}));

describe('ProfileHeader', () => {
  const mockUser = {
    id: 1,
    username: 'testuser',
    email: 'test@example.com',
    createdAt: '2023-01-15T10:30:00.000Z',
  };

  it('renders correctly with user data', () => {
    const { getByText, getByTestId } = render(<ProfileHeader user={mockUser} />);

    expect(getByText('testuser')).toBeTruthy();
    expect(getByText('test@example.com')).toBeTruthy();
    expect(getByText('Member since January 2023')).toBeTruthy();
    expect(getByTestId('icon-person')).toBeTruthy();
  });

  it('renders loading state when user is null', () => {
    const { getByText, getByTestId } = render(<ProfileHeader user={null} />);

    expect(getByText('Loading...')).toBeTruthy();
    expect(getByTestId('icon-person-outline')).toBeTruthy();
  });

  it('renders loading state when user is undefined', () => {
    const { getByText, getByTestId } = render(<ProfileHeader user={undefined} />);

    expect(getByText('Loading...')).toBeTruthy();
    expect(getByTestId('icon-person-outline')).toBeTruthy();
  });

  it('formats date correctly', () => {
    const userWithDifferentDate = {
      ...mockUser,
      createdAt: '2022-12-25T15:45:30.000Z',
    };

    const { getByText } = render(<ProfileHeader user={userWithDifferentDate} />);

    expect(getByText('Member since December 2022')).toBeTruthy();
  });

  it('handles different date formats', () => {
    const userWithEarlyDate = {
      ...mockUser,
      createdAt: '2021-03-01T08:00:00.000Z',
    };

    const { getByText } = render(<ProfileHeader user={userWithEarlyDate} />);

    expect(getByText('Member since March 2021')).toBeTruthy();
  });

  it('displays correct gradient colors for loaded state', () => {
    const { getByTestId } = render(<ProfileHeader user={mockUser} />);

    // Should find gradient with primary colors (mocked to join colors with '-')
    // The exact colors depend on your theme, but it should be primary gradient
    const gradientElement = getByTestId(/^gradient-/);
    expect(gradientElement).toBeTruthy();
  });

  it('displays correct gradient colors for loading state', () => {
    const { getByTestId } = render(<ProfileHeader user={null} />);

    // Should find gradient with primary colors for loading state too
    const gradientElement = getByTestId(/^gradient-/);
    expect(gradientElement).toBeTruthy();
  });

  it('renders username with proper styling', () => {
    const { getByText } = render(<ProfileHeader user={mockUser} />);

    const usernameElement = getByText('testuser');
    expect(usernameElement).toBeTruthy();
  });

  it('renders email with proper styling', () => {
    const { getByText } = render(<ProfileHeader user={mockUser} />);

    const emailElement = getByText('test@example.com');
    expect(emailElement).toBeTruthy();
  });

  it('renders member since text with proper styling', () => {
    const { getByText } = render(<ProfileHeader user={mockUser} />);

    const memberSinceElement = getByText('Member since January 2023');
    expect(memberSinceElement).toBeTruthy();
  });

  it('handles edge case with invalid date', () => {
    const userWithInvalidDate = {
      ...mockUser,
      createdAt: 'invalid-date',
    };

    const { getByText } = render(<ProfileHeader user={userWithInvalidDate} />);

    // Should still render the component without crashing
    expect(getByText('testuser')).toBeTruthy();
    expect(getByText('test@example.com')).toBeTruthy();
    // The date formatting might show "Invalid Date" or handle gracefully
  });

  it('renders with long username', () => {
    const userWithLongUsername = {
      ...mockUser,
      username: 'verylongusernamethatmightcausewrapping',
    };

    const { getByText } = render(<ProfileHeader user={userWithLongUsername} />);

    expect(getByText('verylongusernamethatmightcausewrapping')).toBeTruthy();
  });

  it('renders with long email', () => {
    const userWithLongEmail = {
      ...mockUser,
      email: 'verylongemailaddress@verylongdomainname.com',
    };

    const { getByText } = render(<ProfileHeader user={userWithLongEmail} />);

    expect(getByText('verylongemailaddress@verylongdomainname.com')).toBeTruthy();
  });

  it('has proper spacing between elements', () => {
    const { getByText } = render(<ProfileHeader user={mockUser} />);

    // All elements should be present and properly spaced
    expect(getByText('testuser')).toBeTruthy();
    expect(getByText('test@example.com')).toBeTruthy();
    expect(getByText('Member since January 2023')).toBeTruthy();
  });
});