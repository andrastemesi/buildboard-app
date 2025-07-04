import React from 'react';
import { render, act, fireEvent } from '@testing-library/react-native';
import { Text, TouchableOpacity } from 'react-native';
import { BuildLogContext, BuildLogProvider } from './BuildLogContext';

const TestComponent = () => (
  <BuildLogContext.Consumer>
    {({ buildLogs, setBuildLogs }) => (
      <>
        <Text testID="count">{buildLogs.length}</Text>
        <TouchableOpacity
          testID="update-button"
          onPress={() => setBuildLogs([{ id: 'test', title: 'Test Build' }])}
        >
          <Text>Update</Text>
        </TouchableOpacity>
      </>
    )}
  </BuildLogContext.Consumer>
);

describe('BuildLogContext', () => {
  it('provides initial mock data', () => {
    const { getByTestId } = render(
      <BuildLogProvider>
        <TestComponent />
      </BuildLogProvider>
    );
    // There are 2 initial builds in the mock data
    expect(getByTestId('count').props.children).toBe(2);
  });

  it('allows updating build logs', () => {
    const { getByTestId } = render(
      <BuildLogProvider>
        <TestComponent />
      </BuildLogProvider>
    );
    const button = getByTestId('update-button');
    fireEvent.press(button);
    expect(getByTestId('count').props.children).toBe(1);
  });
}); 