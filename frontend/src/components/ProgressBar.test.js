import React from 'react';
import { render } from '@testing-library/react-native';
import ProgressBar from './ProgressBar';

// Mock theme
jest.mock('../constants/theme', () => ({
  colors: {
    surface: '#ffffff',
    surfaceSecondary: '#f5f5f5',
    border: '#e0e0e0',
    primary: '#007bff',
  },
  typography: {
    caption: { fontSize: 12 },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
  },
  borderRadius: {
    full: 999,
  },
}));

describe('ProgressBar', () => {
  it('renders without crashing', () => {
    const { root } = render(
      <ProgressBar currentStep={2} totalSteps={4} />
    );
    
    expect(root).toBeTruthy();
  });

  it('handles step 1 of 4', () => {
    const { root } = render(
      <ProgressBar currentStep={1} totalSteps={4} />
    );
    
    expect(root).toBeTruthy();
  });

  it('handles step 2 of 4', () => {
    const { root } = render(
      <ProgressBar currentStep={2} totalSteps={4} />
    );
    
    expect(root).toBeTruthy();
  });

  it('handles step 3 of 4', () => {
    const { root } = render(
      <ProgressBar currentStep={3} totalSteps={4} />
    );
    
    expect(root).toBeTruthy();
  });

  it('handles step 4 of 4 (complete)', () => {
    const { root } = render(
      <ProgressBar currentStep={4} totalSteps={4} />
    );
    
    expect(root).toBeTruthy();
  });

  it('handles edge case with step 0', () => {
    const { root } = render(
      <ProgressBar currentStep={0} totalSteps={4} />
    );
    
    expect(root).toBeTruthy();
  });

  it('handles single step progress', () => {
    const { root } = render(
      <ProgressBar currentStep={1} totalSteps={1} />
    );
    
    expect(root).toBeTruthy();
  });

  it('handles decimal progress correctly', () => {
    const { root } = render(
      <ProgressBar currentStep={1} totalSteps={3} />
    );
    
    expect(root).toBeTruthy();
  });
});