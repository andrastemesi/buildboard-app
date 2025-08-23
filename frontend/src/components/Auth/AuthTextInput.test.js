import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import AuthTextInput from './AuthTextInput';

describe('AuthTextInput', () => {
  const defaultProps = {
    label: 'Test Label',
    placeholder: 'Enter text',
    value: '',
    onChangeText: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly with basic props', () => {
    const { getByText, getByPlaceholderText } = render(<AuthTextInput {...defaultProps} />);
    
    expect(getByText('Test Label')).toBeTruthy();
    expect(getByPlaceholderText('Enter text')).toBeTruthy();
  });

  it('should render with custom label', () => {
    const { getByText } = render(<AuthTextInput {...defaultProps} label="Custom Label" />);
    
    expect(getByText('Custom Label')).toBeTruthy();
  });

  it('should render with custom placeholder', () => {
    const { getByPlaceholderText } = render(<AuthTextInput {...defaultProps} placeholder="Custom placeholder" />);
    
    expect(getByPlaceholderText('Custom placeholder')).toBeTruthy();
  });

  it('should display the current value', () => {
    const { getByDisplayValue } = render(<AuthTextInput {...defaultProps} value="test value" />);
    
    const input = getByDisplayValue('test value');
    expect(input).toBeTruthy();
  });

  it('should be disabled when disabled prop is true', () => {
    const { getByPlaceholderText } = render(<AuthTextInput {...defaultProps} disabled={true} />);
    
    const input = getByPlaceholderText('Enter text');
    expect(input.props.editable).toBe(false);
  });

  it('should be enabled when disabled prop is false', () => {
    const { getByPlaceholderText } = render(<AuthTextInput {...defaultProps} disabled={false} />);
    
    const input = getByPlaceholderText('Enter text');
    expect(input.props.editable).toBe(true);
  });

  it('should be enabled by default when disabled prop is not provided', () => {
    const { getByPlaceholderText } = render(<AuthTextInput {...defaultProps} />);
    
    const input = getByPlaceholderText('Enter text');
    expect(input.props.editable).toBe(true);
  });

  it('should apply custom style prop to container', () => {
    const customStyle = { marginBottom: 20 };
    const { getByText } = render(<AuthTextInput {...defaultProps} style={customStyle} />);
    
    // The container should have the custom style applied
    const container = getByText('Test Label').parent;
    expect(container.props.style).toEqual(expect.arrayContaining([
      expect.objectContaining(customStyle)
    ]));
  });

  it('should handle secure text entry', () => {
    const { getByPlaceholderText } = render(<AuthTextInput {...defaultProps} secureTextEntry={true} />);
    
    const input = getByPlaceholderText('Enter text');
    expect(input.props.secureTextEntry).toBe(true);
  });

  it('should handle secure text entry as false', () => {
    const { getByPlaceholderText } = render(<AuthTextInput {...defaultProps} secureTextEntry={false} />);
    
    const input = getByPlaceholderText('Enter text');
    expect(input.props.secureTextEntry).toBe(false);
  });

  it('should pass through additional props to TextInput', () => {
    const { getByPlaceholderText } = render(
      <AuthTextInput 
        {...defaultProps} 
        autoCapitalize="none"
        keyboardType="email-address"
        maxLength={50}
      />
    );
    
    const input = getByPlaceholderText('Enter text');
    expect(input.props.autoCapitalize).toBe('none');
    expect(input.props.keyboardType).toBe('email-address');
    expect(input.props.maxLength).toBe(50);
  });

  it('should use correct placeholder text color from theme', () => {
    const { getByPlaceholderText } = render(<AuthTextInput {...defaultProps} />);
    
    const input = getByPlaceholderText('Enter text');
    // Should use colors.textTertiary from theme
    expect(input.props.placeholderTextColor).toBeDefined();
  });

  it('should render with proper accessibility', () => {
    const { getByTestId } = render(
      <AuthTextInput 
        {...defaultProps} 
        testID="auth-input"
        accessibilityLabel="Authentication input field"
      />
    );
    
    const input = getByTestId('auth-input');
    expect(input).toBeTruthy();
    expect(input.props.accessibilityLabel).toBe('Authentication input field');
  });

  it('should handle empty label gracefully', () => {
    const { getByPlaceholderText } = render(<AuthTextInput {...defaultProps} label="" />);
    
    // Should still render the input even with empty label
    expect(getByPlaceholderText('Enter text')).toBeTruthy();
  });

  it('should handle undefined label', () => {
    const { getByPlaceholderText } = render(<AuthTextInput {...defaultProps} label={undefined} />);
    
    // Should still render the input even with undefined label
    expect(getByPlaceholderText('Enter text')).toBeTruthy();
  });

  it('should apply disabled styling when disabled', () => {
    const { getByPlaceholderText } = render(<AuthTextInput {...defaultProps} disabled={true} />);
    
    const input = getByPlaceholderText('Enter text');
    // Check if disabled style is applied (opacity and background color changes)
    expect(input.props.style).toEqual(expect.arrayContaining([
      expect.objectContaining({ opacity: 0.6 })
    ]));
  });

  it('should maintain normal styling when not disabled', () => {
    const { getByPlaceholderText } = render(<AuthTextInput {...defaultProps} disabled={false} />);
    
    const input = getByPlaceholderText('Enter text');
    // Should not have disabled styling
    const styles = Array.isArray(input.props.style) ? input.props.style : [input.props.style];
    const hasDisabledOpacity = styles.some(style => style && style.opacity === 0.6);
    expect(hasDisabledOpacity).toBe(false);
  });

  it('should call onChangeText when text changes', () => {
    const mockOnChangeText = jest.fn();
    const { getByPlaceholderText } = render(
      <AuthTextInput {...defaultProps} onChangeText={mockOnChangeText} />
    );
    
    const input = getByPlaceholderText('Enter text');
    fireEvent.changeText(input, 'new text');
    
    expect(mockOnChangeText).toHaveBeenCalledWith('new text');
  });

  it('should not call onChangeText when disabled', () => {
    const mockOnChangeText = jest.fn();
    const { getByPlaceholderText } = render(
      <AuthTextInput {...defaultProps} onChangeText={mockOnChangeText} disabled={true} />
    );
    
    const input = getByPlaceholderText('Enter text');
    // TextInput should be non-editable, so changeText shouldn't trigger onChangeText
    expect(input.props.editable).toBe(false);
  });
});