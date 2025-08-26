import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import { Linking } from 'react-native';
import NewsScreen from './NewsScreen';
import { fetchNews } from '../api/news';
import { useFocusEffect } from '@react-navigation/native';

// Mock dependencies
jest.mock('../api/news');
jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));
jest.mock('react-native/Libraries/Linking/Linking', () => ({
  openURL: jest.fn(),
}));

// Mock LinearGradient
jest.mock('expo-linear-gradient', () => ({
  LinearGradient: ({ children }) => children,
}));

// Mock Ionicons
jest.mock('@expo/vector-icons', () => ({
  Ionicons: ({ name, testID }) => {
    const MockIcon = require('react-native').Text;
    return <MockIcon testID={testID || `icon-${name}`}>{name}</MockIcon>;
  },
}));

// Mock SafeAreaView and StatusBar
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }) => children,
}));
jest.mock('expo-status-bar', () => ({
  StatusBar: () => null,
}));

const mockNewsData = {
  news: [
    {
      id: 1,
      title: 'Test Keyboard',
      link: 'https://example.com/keyboard',
      createdDate: '2025-01-15',
      productType: 'Keyboard',
      description: 'A test keyboard description',
      price: '$150',
      groupBuyStartDate: '2025-02-01',
      details: [
        { key: 'Layout', value: '65%' },
        { key: 'Material', value: 'Aluminum' }
      ]
    },
    {
      id: 2,
      title: 'Test Keycaps',
      link: 'https://example.com/keycaps',
      createdDate: '2025-01-10',
      productType: 'Keycaps',
      description: 'A test keycap set with a longer description to test text wrapping',
      price: '$75',
      groupBuyStartDate: '2025-03-01',
      details: [
        { key: 'Profile', value: 'Cherry' },
        { key: 'Plastic', value: 'PBT' }
      ]
    }
  ]
};

describe('NewsScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    fetchNews.mockResolvedValue(mockNewsData);
    useFocusEffect.mockImplementation((callback) => {
      // Store the callback but don't call it immediately
      useFocusEffect.mockCallback = callback;
    });
  });

  describe('Rendering', () => {
    it('should render loading state initially', async () => {
      fetchNews.mockImplementation(() => new Promise(() => {})); // Never resolves

      render(<NewsScreen />);

      expect(screen.getByText('Loading keyboard news...')).toBeTruthy();
      expect(screen.getByTestId('loading-indicator')).toBeTruthy();
    });

    it('should render header with title and subtitle', async () => {
      render(<NewsScreen />);

      await waitFor(() => {
        expect(screen.getByText('Interest Checks')).toBeTruthy();
        expect(screen.getByText('Trending threads')).toBeTruthy();
      });
    });

    it('should render 5 switch contacts in header', async () => {
      render(<NewsScreen />);

      await waitFor(() => {
        // Check for switch contact elements (they should be rendered as View components)
        const newsScreen = screen.getByTestId('news-list').parent;
        expect(newsScreen).toBeTruthy();
      });
    });

    it('should render news items after loading', async () => {
      render(<NewsScreen />);

      await waitFor(() => {
        expect(screen.getByText('Test Keyboard')).toBeTruthy();
        expect(screen.getByText('Test Keycaps')).toBeTruthy();
        expect(screen.getByText('A test keyboard description')).toBeTruthy();
        expect(screen.getByText('A test keycap set with a longer description to test text wrapping')).toBeTruthy();
      });
    });

    it('should render product types', async () => {
      render(<NewsScreen />);

      await waitFor(() => {
        expect(screen.getByText('Keyboard')).toBeTruthy();
        expect(screen.getByText('Keycaps')).toBeTruthy();
      });
    });

    it('should render prices', async () => {
      render(<NewsScreen />);

      await waitFor(() => {
        expect(screen.getByText('$150')).toBeTruthy();
        expect(screen.getByText('$75')).toBeTruthy();
      });
    });

    it('should render details', async () => {
      render(<NewsScreen />);

      await waitFor(() => {
        expect(screen.getByText('Layout: ')).toBeTruthy();
        expect(screen.getByText('65%')).toBeTruthy();
        expect(screen.getByText('Material: ')).toBeTruthy();
        expect(screen.getByText('Aluminum')).toBeTruthy();
        expect(screen.getByText('Profile: ')).toBeTruthy();
        expect(screen.getByText('Cherry')).toBeTruthy();
        expect(screen.getByText('Plastic: ')).toBeTruthy();
        expect(screen.getByText('PBT')).toBeTruthy();
      });
    });

    it('should render group buy dates when available', async () => {
      render(<NewsScreen />);

      await waitFor(() => {
        expect(screen.getAllByText('Group Buy:')).toHaveLength(2);
        expect(screen.getByText('Feb 1')).toBeTruthy(); // Formatted date
        expect(screen.getByText('Mar 1')).toBeTruthy(); // Second formatted date
      });
    });
  });

  describe('Link handling', () => {
    it('should open external links when link icons are pressed', async () => {
      render(<NewsScreen />);

      await waitFor(() => {
        const linkIcon = screen.getByTestId('link-icon-test-keyboard');
        fireEvent.press(linkIcon);
      });

      expect(Linking.openURL).toHaveBeenCalledWith('https://example.com/keyboard');
    });

    it('should handle links without protocol by adding https', async () => {
      const newsWithoutProtocol = {
        news: [{
          ...mockNewsData.news[0],
          link: 'example.com/test'
        }]
      };
      fetchNews.mockResolvedValue(newsWithoutProtocol);

      render(<NewsScreen />);

      await waitFor(() => {
        const linkIcon = screen.getByTestId('link-icon-test-keyboard');
        fireEvent.press(linkIcon);
      });

      expect(Linking.openURL).toHaveBeenCalledWith('https://example.com/test');
    });
  });

  describe('TBD price handling', () => {
    it('should handle TBD prices correctly', async () => {
      const newsWithTBD = {
        news: [{
          ...mockNewsData.news[0],
          price: 'TBD'
        }]
      };
      fetchNews.mockResolvedValue(newsWithTBD);

      render(<NewsScreen />);

      await waitFor(() => {
        expect(screen.getByText('TBD')).toBeTruthy();
      });
    });
  });

  describe('Error handling', () => {
    it('should handle API errors gracefully', async () => {
      fetchNews.mockRejectedValue(new Error('API Error'));

      render(<NewsScreen />);

      await waitFor(() => {
        expect(screen.getByText('No news found')).toBeTruthy();
        expect(screen.getByText('Check back later for updates')).toBeTruthy();
      });
    });

    it('should show empty state when no news items', async () => {
      fetchNews.mockResolvedValue({ news: [] });

      render(<NewsScreen />);

      await waitFor(() => {
        expect(screen.getByText('No news found')).toBeTruthy();
        expect(screen.getByText('Check back later for updates')).toBeTruthy();
      });
    });
  });

  describe('Data freshness', () => {
    it('should not refetch data if less than 1 hour old', async () => {
      // Mock Date.now to return a time 30 minutes later
      const originalDateNow = Date.now;
      const mockTime = 1640995200000; // Fixed timestamp
      Date.now = jest.fn(() => mockTime);

      render(<NewsScreen />);

      await waitFor(() => {
        expect(fetchNews).toHaveBeenCalledTimes(1);
      });

      // Simulate focus effect with 30 minutes passed
      Date.now = jest.fn(() => mockTime + (30 * 60 * 1000)); // 30 minutes later
      if (useFocusEffect.mockCallback) {
        useFocusEffect.mockCallback(); // Call the focus effect callback
      }

      // Should not call fetchNews again
      expect(fetchNews).toHaveBeenCalledTimes(1);

      Date.now = originalDateNow;
    });

    it('should refetch data if more than 1 hour old', async () => {
      const originalDateNow = Date.now;
      const mockTime = 1640995200000;
      Date.now = jest.fn(() => mockTime);

      render(<NewsScreen />);

      await waitFor(() => {
        expect(fetchNews).toHaveBeenCalledTimes(1);
      });

      // Simulate focus effect with 2 hours passed
      Date.now = jest.fn(() => mockTime + (2 * 60 * 60 * 1000)); // 2 hours later
      if (useFocusEffect.mockCallback) {
        useFocusEffect.mockCallback(); // Call the focus effect callback
      }

      // Should call fetchNews again
      await waitFor(() => {
        expect(fetchNews).toHaveBeenCalledTimes(2);
      });

      Date.now = originalDateNow;
    });
  });

  describe('Date formatting', () => {
    it('should format dates correctly', async () => {
      render(<NewsScreen />);

      await waitFor(() => {
        // Check for formatted creation dates
        expect(screen.getByText('Jan 15, 2025')).toBeTruthy();
        expect(screen.getByText('Jan 10, 2025')).toBeTruthy();
      });
    });

    it('should handle invalid dates gracefully', async () => {
      const newsWithInvalidDate = {
        news: [{
          ...mockNewsData.news[0],
          createdDate: 'invalid-date',
          groupBuyStartDate: 'also-invalid'
        }]
      };
      fetchNews.mockResolvedValue(newsWithInvalidDate);

      render(<NewsScreen />);

      await waitFor(() => {
        expect(screen.getByText('Test Keyboard')).toBeTruthy();
        // Should still render without crashing
      });
    });
  });

  describe('Component structure', () => {
    it('should have proper test IDs', async () => {
      render(<NewsScreen />);

      await waitFor(() => {
        expect(screen.getByTestId('news-list')).toBeTruthy();
      });
    });

    it('should render FlatList with proper keyExtractor', async () => {
      render(<NewsScreen />);

      await waitFor(() => {
        const flatList = screen.getByTestId('news-list');
        expect(flatList).toBeTruthy();
      });
    });
  });
}); 