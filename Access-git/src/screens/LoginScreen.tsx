/**
 * Login screen component with form validation and error handling
 */

import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Alert,
} from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../store/slices/authSlice';
import {
  validateUsername,
  validateEmail,
  validatePassword,
} from '../utils/validation';
import { AppDispatch, RootState } from '../store/store';
import { SafeAreaView } from 'react-native-safe-area-context';

interface FormErrors {
  username?: string;
  email?: string;
  password?: string;
}

const LoginScreen: React.FC<any> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, error: authError } = useSelector(
    (state: RootState) => state.auth
  );

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    const usernameError = validateUsername(username);
    if (usernameError) newErrors.username = usernameError;

    const emailError = validateEmail(email);
    if (emailError) newErrors.email = emailError;

    const passwordError = validatePassword(password);
    if (passwordError) newErrors.password = passwordError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      // Temporarily mock login success for testing routing
      // await dispatch(
      //   login({
      //     username,
      //     email,
      //     password,
      //   })
      // ).unwrap();

      // Mock successful login
      dispatch({
        type: 'auth/login/fulfilled',
        payload: {
          success: true,
          token: 'mock-token',
          user: {
            id: '1',
            username: username,
            email: email,
          },
        },
      });

      navigation.replace('/home');
    } catch (error: any) {
      Alert.alert('Login Failed', error || 'An error occurred during login');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text variant="headlineLarge" style={styles.title}>
            Login
          </Text>
        </View>

        {authError && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{authError}</Text>
          </View>
        )}

        <View style={styles.formContainer}>
          <TextInput
            label="Username"
            value={username}
            onChangeText={setUsername}
            style={styles.input}
            placeholder="Enter your username"
            editable={!isLoading}
            error={!!errors.username}
          />
          {errors.username && (
            <Text style={styles.fieldError}>{errors.username}</Text>
          )}

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            editable={!isLoading}
            error={!!errors.email}
          />
          {errors.email && (
            <Text style={styles.fieldError}>{errors.email}</Text>
          )}

          <TextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            placeholder="Enter your password"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            editable={!isLoading}
            error={!!errors.password}
            right={
              <TextInput.Icon
                icon={showPassword ? 'eye-off' : 'eye'}
                onPress={() => setShowPassword(!showPassword)}
              />
            }
          />
          {errors.password && (
            <Text style={styles.fieldError}>{errors.password}</Text>
          )}

          <Button
            mode="contained"
            onPress={handleLogin}
            loading={isLoading}
            disabled={isLoading}
            style={styles.loginButton}
          >
            Sign In
          </Button>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#666',
  },
  errorContainer: {
    backgroundColor: '#ffebee',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#c62828',
  },
  errorText: {
    color: '#c62828',
    fontWeight: '500',
  },
  formContainer: {
    marginBottom: 24,
  },
  input: {
    marginBottom: 8,
    backgroundColor: '#f5f5f5',
  },
  fieldError: {
    color: '#c62828',
    fontSize: 12,
    marginBottom: 12,
    marginLeft: 4,
  },
  loginButton: {
    marginTop: 24,
    paddingVertical: 6,
    backgroundColor: 'green',
  },
  footer: {
    alignItems: 'center',
    marginTop: 24,
  },
  link: {
    color: '#1976d2',
    fontWeight: '600',
  },
});

export default LoginScreen;