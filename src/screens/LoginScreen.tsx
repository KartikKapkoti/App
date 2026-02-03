import React, {useState} from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/AppNavigator';
import {TextField} from '../components/TextField';
import {PrimaryButton} from '../components/PrimaryButton';
import {login} from '../api/auth';
import {saveUserId} from '../storage/authStorage';
import {PAGE_BACKGROUND_THEME} from '../config';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({navigation}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const result = await login(username.trim(), password.trim());
      await saveUserId(result.userId);
      navigation.navigate('Otp', {userId: result.userId});
    } catch (e: any) {
      setError(
        e?.message ??
          'Unable to login. Please check your credentials and try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>
        <View style={styles.logoContainer}>
          <View style={styles.logoWrapper}>
            <Image
              source={require('../assets/accevate.png')}
              style={[styles.logo, styles.logoTint]}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.brand}>Accevate</Text>
          <Text style={styles.subtitle}>Secure ERP access for schools</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Welcome back</Text>
          <Text style={styles.cardSubtitle}>
            Sign in to continue to your dashboard.
          </Text>

          <View style={styles.form}>
            <TextField
              label="Username"
              value={username}
              autoCapitalize="none"
              autoCorrect={false}
              onChangeText={setUsername}
              returnKeyType="next"
            />
            <TextField
              label="Password"
              value={password}
              secureTextEntry={!passwordVisible}
              onChangeText={setPassword}
              returnKeyType="done"
              onSubmitEditing={handleLogin}
              rightAdornment={
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => setPasswordVisible(v => !v)}>
                  <Text style={styles.togglePasswordText}>
                    {passwordVisible ? 'Hide' : 'Show'}
                  </Text>
                </TouchableOpacity>
              }
            />

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <PrimaryButton
              label="Continue"
              onPress={handleLogin}
              loading={loading}
              style={styles.button}
            />
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: PAGE_BACKGROUND_THEME,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 64,
    paddingBottom: 32,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoWrapper: {
    backgroundColor: '#E0E7FF',
    padding: 16,
    borderRadius: 20,
    marginBottom: 12,
  },
  logo: {
    width: 80,
    height: 80,
  },
  logoTint: {
    tintColor: '#1565c0',
  },
  brand: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0e1844',
    letterSpacing: 0.5,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#4b5563',
  },
  card: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 6,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  cardSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: '#6b7280',
  },
  form: {
    marginTop: 24,
  },
  button: {
    marginTop: 12,
  },
  errorText: {
    color: '#dc2626',
    marginBottom: 8,
    fontSize: 13,
  },
  togglePasswordText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563eb',
  },
});

