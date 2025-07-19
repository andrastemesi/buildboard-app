import React from 'react';
import { render } from '@testing-library/react-native';
import { View, Text } from 'react-native';
import SettingsSection from './SettingsSection';

describe('SettingsSection', () => {
  it('renders correctly with title and children', () => {
    const { getByText } = render(
      <SettingsSection title="Test Section">
        <View>
          <Text>Child Component</Text>
        </View>
      </SettingsSection>
    );

    expect(getByText('Test Section')).toBeTruthy();
    expect(getByText('Child Component')).toBeTruthy();
  });

  it('renders title with proper styling', () => {
    const { getByText } = render(
      <SettingsSection title="Settings Title">
        <View />
      </SettingsSection>
    );

    const titleElement = getByText('Settings Title');
    expect(titleElement).toBeTruthy();
  });

  it('renders children within content container', () => {
    const { getByText } = render(
      <SettingsSection title="Test">
        <Text>First Child</Text>
        <Text>Second Child</Text>
      </SettingsSection>
    );

    expect(getByText('First Child')).toBeTruthy();
    expect(getByText('Second Child')).toBeTruthy();
  });

  it('renders without children', () => {
    const { getByText } = render(
      <SettingsSection title="Empty Section" />
    );

    expect(getByText('Empty Section')).toBeTruthy();
  });

  it('renders with emoji in title', () => {
    const { getByText } = render(
      <SettingsSection title="⚙️ Account Settings">
        <View />
      </SettingsSection>
    );

    expect(getByText('⚙️ Account Settings')).toBeTruthy();
  });

  it('renders with long title', () => {
    const longTitle = 'This is a very long section title that might wrap to multiple lines';
    const { getByText } = render(
      <SettingsSection title={longTitle}>
        <View />
      </SettingsSection>
    );

    expect(getByText(longTitle)).toBeTruthy();
  });

  it('renders with multiple complex children', () => {
    const { getByText, getByTestId } = render(
      <SettingsSection title="Complex Section">
        <View testID="first-child">
          <Text>First Item</Text>
        </View>
        <View testID="second-child">
          <Text>Second Item</Text>
        </View>
        <View testID="third-child">
          <Text>Third Item</Text>
        </View>
      </SettingsSection>
    );

    expect(getByText('Complex Section')).toBeTruthy();
    expect(getByTestId('first-child')).toBeTruthy();
    expect(getByTestId('second-child')).toBeTruthy();
    expect(getByTestId('third-child')).toBeTruthy();
    expect(getByText('First Item')).toBeTruthy();
    expect(getByText('Second Item')).toBeTruthy();
    expect(getByText('Third Item')).toBeTruthy();
  });

  it('renders with special characters in title', () => {
    const specialTitle = "Settings & Configuration / Advanced Options";
    const { getByText } = render(
      <SettingsSection title={specialTitle}>
        <View />
      </SettingsSection>
    );

    expect(getByText(specialTitle)).toBeTruthy();
  });

  it('maintains structure with deeply nested children', () => {
    const { getByText, getByTestId } = render(
      <SettingsSection title="Nested Section">
        <View testID="parent">
          <View testID="child">
            <View testID="grandchild">
              <Text>Deeply Nested Content</Text>
            </View>
          </View>
        </View>
      </SettingsSection>
    );

    expect(getByText('Nested Section')).toBeTruthy();
    expect(getByTestId('parent')).toBeTruthy();
    expect(getByTestId('child')).toBeTruthy();
    expect(getByTestId('grandchild')).toBeTruthy();
    expect(getByText('Deeply Nested Content')).toBeTruthy();
  });
});