import React from 'react';
import { render, waitFor, act } from '@testing-library/react-native';
import { AuthProvider, useAuth } from './AuthContext';
import { Text, Button } from 'react-native';
import * as authAPI from '../api/auth';
import * as userAPI from '../api/user';
import authStorage from '../utils/authStorage';
import apiClient from '../api/client';

// Mock dependencies
jest.mock('../api/auth');
jest.mock('../api/user');
jest.mock('../utils/authStorage');
jest.mock('../api/client');

// Test component to interact with AuthContext
const TestComponent = () => {
    const {
        user,
        token,
        login,
        register,
        logout,
        updateProfile,
        updatePassword,
        refreshProfile,
        loading,
        isAuthenticated
    } = useAuth();

    return (
        <>
            <Text testID="loading">{loading ? 'loading' : 'not-loading'}</Text>
            <Text testID="authenticated">{isAuthenticated ? 'authenticated' : 'not-authenticated'}</Text>
            <Text testID="user">{user ? JSON.stringify(user) : 'no-user'}</Text>
            <Text testID="token">{token || 'no-token'}</Text>
            <Button testID="login-button" title="Login" onPress={() => login('test@example.com', 'password')} />
            <Button testID="register-button" title="Register" onPress={() => register('test@example.com', 'password')} />
            <Button testID="logout-button" title="Logout" onPress={logout} />
            <Button testID="update-profile-button" title="Update Profile" onPress={() => updateProfile({ username: 'newuser' })} />
            <Button testID="update-password-button" title="Update Password" onPress={() => updatePassword('oldpass', 'newpass')} />
            <Button testID="refresh-profile-button" title="Refresh Profile" onPress={refreshProfile} />
        </>
    );
};

describe('AuthContext', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        // Reset API client mock
        apiClient.defaults = { headers: { common: {} } };
    });

    describe('Initial state and authentication check', () => {
        it('should initialize with loading state and then finish loading', async () => {
            authStorage.getToken.mockResolvedValue(null);

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            expect(getByTestId('loading')).toHaveTextContent('loading');
            expect(getByTestId('authenticated')).toHaveTextContent('not-authenticated');
            expect(getByTestId('user')).toHaveTextContent('no-user');
            expect(getByTestId('token')).toHaveTextContent('no-token');

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });
        });

        it('should check auth state on mount when no token exists', async () => {
            authStorage.getToken.mockResolvedValue(null);

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            expect(authStorage.getToken).toHaveBeenCalled();
            expect(getByTestId('authenticated')).toHaveTextContent('not-authenticated');
        });

        it('should restore session when token exists', async () => {
            const mockToken = 'stored-token';
            const mockUser = { id: 1, email: 'test@example.com', username: 'testuser' };

            authStorage.getToken.mockResolvedValue(mockToken);
            userAPI.getUserProfile.mockResolvedValue(mockUser);

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            expect(authStorage.getToken).toHaveBeenCalled();
            expect(userAPI.getUserProfile).toHaveBeenCalled();
            expect(apiClient.defaults.headers.common['Authorization']).toBe(`Bearer ${mockToken}`);
            expect(getByTestId('authenticated')).toHaveTextContent('authenticated');
            expect(getByTestId('token')).toHaveTextContent(mockToken);
            expect(getByTestId('user')).toHaveTextContent(JSON.stringify(mockUser));
        });

        it('should logout if profile fetch fails during auth check', async () => {
            const mockToken = 'stored-token';

            authStorage.getToken.mockResolvedValue(mockToken);
            userAPI.getUserProfile.mockRejectedValue(new Error('Profile fetch failed'));
            authStorage.removeToken.mockResolvedValue();

            // Suppress expected console.error
            const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            expect(authStorage.removeToken).toHaveBeenCalled();
            expect(getByTestId('authenticated')).toHaveTextContent('not-authenticated');
            expect(getByTestId('token')).toHaveTextContent('no-token');
            expect(getByTestId('user')).toHaveTextContent('no-user');

            consoleSpy.mockRestore();
        });
    });

    describe('Login functionality', () => {
        it('should login successfully', async () => {
            const mockToken = 'access-token';
            const mockUser = { id: 1, email: 'test@example.com', username: 'testuser' };

            authStorage.getToken.mockResolvedValue(null);
            authAPI.login.mockResolvedValue({ data: { access_token: mockToken } });
            authStorage.storeToken.mockResolvedValue();
            userAPI.getUserProfile.mockResolvedValue(mockUser);

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            await act(async () => {
                const loginButton = getByTestId('login-button');
                loginButton.props.onPress();
            });

            await waitFor(() => {
                expect(getByTestId('authenticated')).toHaveTextContent('authenticated');
            });

            expect(authAPI.login).toHaveBeenCalledWith('test@example.com', 'password');
            expect(authStorage.storeToken).toHaveBeenCalledWith(mockToken);
            expect(userAPI.getUserProfile).toHaveBeenCalled();
            expect(getByTestId('token')).toHaveTextContent(mockToken);
            expect(getByTestId('user')).toHaveTextContent(JSON.stringify(mockUser));
        });

        it('should handle 401 login error', async () => {
            authStorage.getToken.mockResolvedValue(null);
            authAPI.login.mockRejectedValue({
                response: { status: 401 }
            });

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            let thrownError;
            await act(async () => {
                try {
                    const loginButton = getByTestId('login-button');
                    await loginButton.props.onPress();
                } catch (error) {
                    thrownError = error;
                }
            });

            expect(thrownError).toEqual(new Error('Invalid email or password.'));
            expect(getByTestId('authenticated')).toHaveTextContent('not-authenticated');
        });

        it('should handle 400 login error with message', async () => {
            authStorage.getToken.mockResolvedValue(null);
            authAPI.login.mockRejectedValue({
                response: {
                    status: 400,
                    data: { message: ['Email is required'] }
                }
            });

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            let thrownError;
            await act(async () => {
                try {
                    const loginButton = getByTestId('login-button');
                    await loginButton.props.onPress();
                } catch (error) {
                    thrownError = error;
                }
            });

            expect(thrownError).toEqual(new Error('Email is required'));
        });

        it('should handle unexpected login error', async () => {
            authStorage.getToken.mockResolvedValue(null);
            authAPI.login.mockRejectedValue(new Error('Network error'));

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            let thrownError;
            await act(async () => {
                try {
                    const loginButton = getByTestId('login-button');
                    await loginButton.props.onPress();
                } catch (error) {
                    thrownError = error;
                }
            });

            expect(thrownError).toEqual(new Error('An unexpected error occurred.'));
        });
    });

    describe('Registration functionality', () => {
        it('should register and login successfully', async () => {
            const mockToken = 'access-token';
            const mockUser = { id: 1, email: 'test@example.com', username: 'testuser' };

            authStorage.getToken.mockResolvedValue(null);
            authAPI.register.mockResolvedValue();
            authAPI.login.mockResolvedValue({ data: { access_token: mockToken } });
            authStorage.storeToken.mockResolvedValue();
            userAPI.getUserProfile.mockResolvedValue(mockUser);

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            await act(async () => {
                const registerButton = getByTestId('register-button');
                registerButton.props.onPress();
            });

            await waitFor(() => {
                expect(getByTestId('authenticated')).toHaveTextContent('authenticated');
            });

            expect(authAPI.register).toHaveBeenCalledWith('test@example.com', 'password');
            expect(authAPI.login).toHaveBeenCalledWith('test@example.com', 'password');
            expect(getByTestId('token')).toHaveTextContent(mockToken);
            expect(getByTestId('user')).toHaveTextContent(JSON.stringify(mockUser));
        });

        it('should handle 409 registration error (email exists)', async () => {
            authStorage.getToken.mockResolvedValue(null);
            authAPI.register.mockRejectedValue({
                response: { status: 409 }
            });

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            let thrownError;
            await act(async () => {
                try {
                    const registerButton = getByTestId('register-button');
                    await registerButton.props.onPress();
                } catch (error) {
                    thrownError = error;
                }
            });

            expect(thrownError).toEqual(new Error('An account with this email already exists.'));
        });

        it('should handle 400 registration error with message', async () => {
            authStorage.getToken.mockResolvedValue(null);
            authAPI.register.mockRejectedValue({
                response: {
                    status: 400,
                    data: { message: ['Password is too short'] }
                }
            });

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            let thrownError;
            await act(async () => {
                try {
                    const registerButton = getByTestId('register-button');
                    await registerButton.props.onPress();
                } catch (error) {
                    thrownError = error;
                }
            });

            expect(thrownError).toEqual(new Error('Password is too short'));
        });

        it('should handle unexpected registration error', async () => {
            authStorage.getToken.mockResolvedValue(null);
            authAPI.register.mockRejectedValue(new Error('Network error'));

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            let thrownError;
            await act(async () => {
                try {
                    const registerButton = getByTestId('register-button');
                    await registerButton.props.onPress();
                } catch (error) {
                    thrownError = error;
                }
            });

            expect(thrownError).toEqual(new Error('An unexpected error occurred.'));
        });
    });

    describe('Profile update functionality', () => {
        it('should update profile successfully', async () => {
            const mockToken = 'access-token';
            const initialUser = { id: 1, email: 'test@example.com', username: 'testuser' };
            const updatedUser = { id: 1, email: 'test@example.com', username: 'newuser' };

            authStorage.getToken.mockResolvedValue(mockToken);
            userAPI.getUserProfile.mockResolvedValue(initialUser);
            userAPI.updateUserProfile.mockResolvedValue(updatedUser);

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            await act(async () => {
                const updateButton = getByTestId('update-profile-button');
                updateButton.props.onPress();
            });

            await waitFor(() => {
                expect(getByTestId('user')).toHaveTextContent(JSON.stringify(updatedUser));
            });

            expect(userAPI.updateUserProfile).toHaveBeenCalledWith({ username: 'newuser' });
        });

        it('should handle 409 profile update error (username taken)', async () => {
            const mockToken = 'access-token';
            const mockUser = { id: 1, email: 'test@example.com', username: 'testuser' };

            authStorage.getToken.mockResolvedValue(mockToken);
            userAPI.getUserProfile.mockResolvedValue(mockUser);
            userAPI.updateUserProfile.mockRejectedValue({
                response: { status: 409 }
            });

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            let thrownError;
            await act(async () => {
                try {
                    const updateButton = getByTestId('update-profile-button');
                    await updateButton.props.onPress();
                } catch (error) {
                    thrownError = error;
                }
            });

            expect(thrownError).toEqual(new Error('Username is already taken.'));
        });

        it('should handle 400 profile update error', async () => {
            const mockToken = 'access-token';
            const mockUser = { id: 1, email: 'test@example.com', username: 'testuser' };

            authStorage.getToken.mockResolvedValue(mockToken);
            userAPI.getUserProfile.mockResolvedValue(mockUser);
            userAPI.updateUserProfile.mockRejectedValue({
                response: { status: 400 }
            });

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            let thrownError;
            await act(async () => {
                try {
                    const updateButton = getByTestId('update-profile-button');
                    await updateButton.props.onPress();
                } catch (error) {
                    thrownError = error;
                }
            });

            expect(thrownError).toEqual(new Error('Invalid profile data.'));
        });

        it('should handle unexpected profile update error', async () => {
            const mockToken = 'access-token';
            const mockUser = { id: 1, email: 'test@example.com', username: 'testuser' };

            authStorage.getToken.mockResolvedValue(mockToken);
            userAPI.getUserProfile.mockResolvedValue(mockUser);
            userAPI.updateUserProfile.mockRejectedValue(new Error('Network error'));

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            let thrownError;
            await act(async () => {
                try {
                    const updateButton = getByTestId('update-profile-button');
                    await updateButton.props.onPress();
                } catch (error) {
                    thrownError = error;
                }
            });

            expect(thrownError).toEqual(new Error('Failed to update profile.'));
        });
    });

    describe('Password update functionality', () => {
        it('should update password successfully', async () => {
            const mockToken = 'access-token';
            const mockUser = { id: 1, email: 'test@example.com', username: 'testuser' };

            authStorage.getToken.mockResolvedValue(mockToken);
            userAPI.getUserProfile.mockResolvedValue(mockUser);
            userAPI.changePassword.mockResolvedValue();

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            await act(async () => {
                const updatePasswordButton = getByTestId('update-password-button');
                updatePasswordButton.props.onPress();
            });

            expect(userAPI.changePassword).toHaveBeenCalledWith('oldpass', 'newpass');
        });

        it('should handle 401 password update error (incorrect current password)', async () => {
            const mockToken = 'access-token';
            const mockUser = { id: 1, email: 'test@example.com', username: 'testuser' };

            authStorage.getToken.mockResolvedValue(mockToken);
            userAPI.getUserProfile.mockResolvedValue(mockUser);
            userAPI.changePassword.mockRejectedValue({
                response: { status: 401 }
            });

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            let thrownError;
            await act(async () => {
                try {
                    const updatePasswordButton = getByTestId('update-password-button');
                    await updatePasswordButton.props.onPress();
                } catch (error) {
                    thrownError = error;
                }
            });

            expect(thrownError).toEqual(new Error('Current password is incorrect.'));
        });

        it('should handle 400 password update error', async () => {
            const mockToken = 'access-token';
            const mockUser = { id: 1, email: 'test@example.com', username: 'testuser' };

            authStorage.getToken.mockResolvedValue(mockToken);
            userAPI.getUserProfile.mockResolvedValue(mockUser);
            userAPI.changePassword.mockRejectedValue({
                response: { status: 400 }
            });

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            let thrownError;
            await act(async () => {
                try {
                    const updatePasswordButton = getByTestId('update-password-button');
                    await updatePasswordButton.props.onPress();
                } catch (error) {
                    thrownError = error;
                }
            });

            expect(thrownError).toEqual(new Error('Invalid password data.'));
        });

        it('should handle unexpected password update error', async () => {
            const mockToken = 'access-token';
            const mockUser = { id: 1, email: 'test@example.com', username: 'testuser' };

            authStorage.getToken.mockResolvedValue(mockToken);
            userAPI.getUserProfile.mockResolvedValue(mockUser);
            userAPI.changePassword.mockRejectedValue(new Error('Network error'));

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            let thrownError;
            await act(async () => {
                try {
                    const updatePasswordButton = getByTestId('update-password-button');
                    await updatePasswordButton.props.onPress();
                } catch (error) {
                    thrownError = error;
                }
            });

            expect(thrownError).toEqual(new Error('Failed to change password.'));
        });
    });

    describe('Refresh profile functionality', () => {
        it('should refresh profile successfully', async () => {
            const mockToken = 'access-token';
            const initialUser = { id: 1, email: 'test@example.com', username: 'testuser' };
            const refreshedUser = { id: 1, email: 'test@example.com', username: 'updateduser' };

            authStorage.getToken.mockResolvedValue(mockToken);
            userAPI.getUserProfile
                .mockResolvedValueOnce(initialUser)
                .mockResolvedValueOnce(refreshedUser);

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            expect(getByTestId('user')).toHaveTextContent(JSON.stringify(initialUser));

            await act(async () => {
                const refreshButton = getByTestId('refresh-profile-button');
                refreshButton.props.onPress();
            });

            await waitFor(() => {
                expect(getByTestId('user')).toHaveTextContent(JSON.stringify(refreshedUser));
            });

            expect(userAPI.getUserProfile).toHaveBeenCalledTimes(2);
        });

        it('should logout if refresh profile fails', async () => {
            const mockToken = 'access-token';
            const mockUser = { id: 1, email: 'test@example.com', username: 'testuser' };

            authStorage.getToken.mockResolvedValue(mockToken);
            userAPI.getUserProfile
                .mockResolvedValueOnce(mockUser)
                .mockRejectedValueOnce(new Error('Profile fetch failed'));
            authStorage.removeToken.mockResolvedValue();

            // Suppress expected console.error
            const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            expect(getByTestId('authenticated')).toHaveTextContent('authenticated');

            await act(async () => {
                const refreshButton = getByTestId('refresh-profile-button');
                refreshButton.props.onPress();
            });

            await waitFor(() => {
                expect(getByTestId('authenticated')).toHaveTextContent('not-authenticated');
            });

            expect(authStorage.removeToken).toHaveBeenCalled();
            expect(getByTestId('user')).toHaveTextContent('no-user');
            expect(getByTestId('token')).toHaveTextContent('no-token');

            consoleSpy.mockRestore();
        });
    });

    describe('Logout functionality', () => {
        it('should logout successfully', async () => {
            const mockToken = 'access-token';
            const mockUser = { id: 1, email: 'test@example.com', username: 'testuser' };

            authStorage.getToken.mockResolvedValue(mockToken);
            userAPI.getUserProfile.mockResolvedValue(mockUser);
            authStorage.removeToken.mockResolvedValue();

            const { getByTestId } = render(
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            );

            await waitFor(() => {
                expect(getByTestId('loading')).toHaveTextContent('not-loading');
            });

            expect(getByTestId('authenticated')).toHaveTextContent('authenticated');

            await act(async () => {
                const logoutButton = getByTestId('logout-button');
                logoutButton.props.onPress();
            });

            expect(authStorage.removeToken).toHaveBeenCalled();
            expect(getByTestId('authenticated')).toHaveTextContent('not-authenticated');
            expect(getByTestId('user')).toHaveTextContent('no-user');
            expect(getByTestId('token')).toHaveTextContent('no-token');
        });
    });

    describe('Context hook', () => {
        it('should throw error when useAuth is used outside AuthProvider', () => {
            const TestComponentOutsideProvider = () => {
                useAuth();
                return <Text>Test</Text>;
            };

            // Suppress console.error for this test
            const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

            expect(() => {
                render(<TestComponentOutsideProvider />);
            }).toThrow('useAuth must be used within an AuthProvider');

            consoleSpy.mockRestore();
        });
    });
});
