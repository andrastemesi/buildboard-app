import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { ToastProvider, useToast } from './ToastContext';
import { Text, Button } from 'react-native';

const TestComponent = () => {
  const { showToast } = useToast();
  return (
    <>
      <Button testID="show-success-button" title="Show Success" onPress={() => showToast('Success!', 'success')} />
      <Button testID="show-error-button" title="Show Error" onPress={() => showToast('Error!', 'error')} />
    </>
  );
};

describe('ToastContext', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  it('should show and hide a success toast', () => {
    const { getByText, queryByText, getByTestId } = render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

    fireEvent.press(getByTestId('show-success-button'));

    expect(getByText('Success!')).toBeTruthy();

    act(() => {
      jest.advanceTimersByTime(3000);
    });

    expect(queryByText('Success!')).toBeNull();
  });

  it('should show an error toast', () => {
    const { getByText, getByTestId } = render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

    fireEvent.press(getByTestId('show-error-button'));

    expect(getByText('Error!')).toBeTruthy();
  });

  it('should show a toast with default type', () => {
    const TestComponentWithDefault = () => {
      const { showToast } = useToast();
      return <Button testID="show-default-button" title="Show Default" onPress={() => showToast('Default!')} />;
    };

    const { getByText, getByTestId } = render(
      <ToastProvider>
        <TestComponentWithDefault />
      </ToastProvider>
    );

    fireEvent.press(getByTestId('show-default-button'));

    expect(getByText('Default!')).toBeTruthy();
  });
});
