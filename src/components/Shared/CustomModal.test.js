import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import CustomModal from './CustomModal';
import { colors } from '../../constants/theme';

jest.mock('expo-linear-gradient', () => {
  const { View } = require('react-native');
  return {
    LinearGradient: ({ children, style, colors }) => (
      <View testID={`gradient-${colors.join('-')}`} style={style}>{children}</View>
    ),
  };
});

describe('CustomModal', () => {
  const defaultProps = {
    visible: true,
    title: 'Test Title',
    message: 'Test Message',
    onConfirm: jest.fn(),
    onCancel: jest.fn(),
  };

  it('renders correctly with all props', () => {
    const { getByText } = render(<CustomModal {...defaultProps} />);
    
    expect(getByText('Test Title')).toBeTruthy();
    expect(getByText('Test Message')).toBeTruthy();
    expect(getByText('Cancel')).toBeTruthy();
    expect(getByText('OK')).toBeTruthy();
  });

  it('renders with custom button text', () => {
    const props = {
      ...defaultProps,
      confirmText: 'Yes',
      cancelText: 'No',
    };
    const { getByText } = render(<CustomModal {...props} />);
    
    expect(getByText('Yes')).toBeTruthy();
    expect(getByText('No')).toBeTruthy();
  });

  it('calls onConfirm when confirm button is pressed', () => {
    const onConfirm = jest.fn();
    const { getByText } = render(
      <CustomModal {...defaultProps} onConfirm={onConfirm} />
    );
    
    fireEvent.press(getByText('OK'));
    expect(onConfirm).toHaveBeenCalled();
  });

  it('calls onCancel when cancel button is pressed', () => {
    const onCancel = jest.fn();
    const { getByText } = render(
      <CustomModal {...defaultProps} onCancel={onCancel} />
    );
    
    fireEvent.press(getByText('Cancel'));
    expect(onCancel).toHaveBeenCalled();
  });

  it('renders only confirm button when onlyConfirm is true', () => {
    const { queryByText } = render(
      <CustomModal {...defaultProps} onlyConfirm={true} />
    );
    
    expect(queryByText('Cancel')).toBeNull();
    expect(queryByText('OK')).toBeTruthy();
  });

  it('renders without title when title prop is not provided', () => {
    const { queryByText } = render(
      <CustomModal {...defaultProps} title={undefined} />
    );
    
    expect(queryByText('Test Title')).toBeNull();
    expect(queryByText('Test Message')).toBeTruthy();
  });

  it('uses error colors for destructive modals', () => {
    const { getByTestId } = render(
      <CustomModal {...defaultProps} destructive={true} />
    );
    
    // The gradient should use error colors when destructive is true
    const expectedTestId = `gradient-${colors.error}-${colors.error}80`;
    expect(getByTestId(expectedTestId)).toBeTruthy();
  });

  it('uses primary gradient colors for non-destructive modals', () => {
    const { getByTestId } = render(
      <CustomModal {...defaultProps} destructive={false} />
    );
    
    // The gradient should use primary gradient colors when destructive is false
    const expectedTestId = `gradient-${colors.gradientPrimary.join('-')}`;
    expect(getByTestId(expectedTestId)).toBeTruthy();
  });
}); 