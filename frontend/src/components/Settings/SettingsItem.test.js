import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { View, Text } from 'react-native';
import SettingsItem from './SettingsItem';

jest.mock('@expo/vector-icons', () => ({
  Ionicons: ({ name, size, color, testID, style }) => (
    <div 
      testID={testID || `icon-${name}`} 
      data-size={size} 
      data-color={color}
      style={style}
    />
  ),
}));

describe('SettingsItem', () => {
  const defaultProps = {
    title: 'Test Setting',
    description: 'Test description',
    icon: 'settings-outline',
    onPress: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with all props', () => {
    const { getByText, getByTestId } = render(<SettingsItem {...defaultProps} />);

    expect(getByText('Test Setting')).toBeTruthy();
    expect(getByText('Test description')).toBeTruthy();
    expect(getByTestId('icon-settings-outline')).toBeTruthy();
    expect(getByTestId('icon-chevron-forward')).toBeTruthy();
  });

  it('renders without description', () => {
    const { getByText, queryByText } = render(
      <SettingsItem {...defaultProps} description={undefined} />
    );

    expect(getByText('Test Setting')).toBeTruthy();
    expect(queryByText('Test description')).toBeFalsy();
  });

  it('renders without icon', () => {
    const { getByText, queryByTestId } = render(
      <SettingsItem {...defaultProps} icon={undefined} />
    );

    expect(getByText('Test Setting')).toBeTruthy();
    expect(queryByTestId('icon-settings-outline')).toBeFalsy();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <SettingsItem {...defaultProps} onPress={onPress} />
    );

    fireEvent.press(getByText('Test Setting'));
    expect(onPress).toHaveBeenCalled();
  });

  it('renders without arrow when showArrow is false', () => {
    const { queryByTestId } = render(
      <SettingsItem {...defaultProps} showArrow={false} />
    );

    expect(queryByTestId('icon-chevron-forward')).toBeFalsy();
  });

  it('renders without arrow when onPress is not provided', () => {
    const { queryByTestId } = render(
      <SettingsItem {...defaultProps} onPress={undefined} />
    );

    expect(queryByTestId('icon-chevron-forward')).toBeFalsy();
  });

  it('renders correctly without onPress', () => {
    const { getByText } = render(
      <SettingsItem {...defaultProps} onPress={undefined} />
    );

    expect(getByText('Test Setting')).toBeTruthy();
    expect(getByText('Test description')).toBeTruthy();
  });

  it('renders correctly with onPress', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <SettingsItem {...defaultProps} onPress={onPress} />
    );

    expect(getByText('Test Setting')).toBeTruthy();
    expect(getByText('Test description')).toBeTruthy();
  });

  it('renders with isLast prop', () => {
    const { getByText } = render(
      <SettingsItem {...defaultProps} isLast={true} />
    );

    expect(getByText('Test Setting')).toBeTruthy();
  });

  it('renders with isLast false', () => {
    const { getByText } = render(
      <SettingsItem {...defaultProps} isLast={false} />
    );

    expect(getByText('Test Setting')).toBeTruthy();
  });

  it('renders with rightContent', () => {
    const rightContent = (
      <View testID="right-content">
        <Text>Right Side</Text>
      </View>
    );

    const { getByText, getByTestId } = render(
      <SettingsItem {...defaultProps} rightContent={rightContent} />
    );

    expect(getByText('Test Setting')).toBeTruthy();
    expect(getByTestId('right-content')).toBeTruthy();
    expect(getByText('Right Side')).toBeTruthy();
  });

  it('positions arrow correctly when rightContent is present', () => {
    const rightContent = <Text>Right Content</Text>;

    const { getByTestId } = render(
      <SettingsItem {...defaultProps} rightContent={rightContent} />
    );

    const arrowIcon = getByTestId('icon-chevron-forward');
    expect(arrowIcon.props.style).toEqual(
      expect.objectContaining({
        marginLeft: expect.any(Number),
      })
    );
  });

  it('renders with long title', () => {
    const longTitle = 'This is a very long setting title that might wrap to multiple lines';
    const { getByText } = render(
      <SettingsItem {...defaultProps} title={longTitle} />
    );

    expect(getByText(longTitle)).toBeTruthy();
  });

  it('renders with long description', () => {
    const longDescription = 'This is a very long description that explains what this setting does in great detail and might wrap to multiple lines';
    const { getByText } = render(
      <SettingsItem {...defaultProps} description={longDescription} />
    );

    expect(getByText(longDescription)).toBeTruthy();
  });

  it('renders with different icon types', () => {
    const { getByTestId } = render(
      <SettingsItem {...defaultProps} icon="person-outline" />
    );

    expect(getByTestId('icon-person-outline')).toBeTruthy();
  });

  it('handles complex rightContent', () => {
    const complexRightContent = (
      <View testID="complex-right">
        <Text>Status: Active</Text>
        <View testID="nested-view">
          <Text>Nested Content</Text>
        </View>
      </View>
    );

    const { getByText, getByTestId } = render(
      <SettingsItem {...defaultProps} rightContent={complexRightContent} />
    );

    expect(getByText('Test Setting')).toBeTruthy();
    expect(getByTestId('complex-right')).toBeTruthy();
    expect(getByText('Status: Active')).toBeTruthy();
    expect(getByTestId('nested-view')).toBeTruthy();
    expect(getByText('Nested Content')).toBeTruthy();
  });

  it('maintains proper layout with icon, text, and rightContent', () => {
    const rightContent = <Text>Switch</Text>;

    const { getByText, getByTestId } = render(
      <SettingsItem 
        {...defaultProps} 
        rightContent={rightContent}
        showArrow={false}
      />
    );

    expect(getByTestId('icon-settings-outline')).toBeTruthy();
    expect(getByText('Test Setting')).toBeTruthy();
    expect(getByText('Test description')).toBeTruthy();
    expect(getByText('Switch')).toBeTruthy();
  });

  it('handles onPress correctly with rightContent', () => {
    const onPress = jest.fn();
    const rightContent = <Text>Toggle</Text>;

    const { getByText } = render(
      <SettingsItem {...defaultProps} onPress={onPress} rightContent={rightContent} />
    );

    fireEvent.press(getByText('Test Setting'));
    expect(onPress).toHaveBeenCalled();
  });
});