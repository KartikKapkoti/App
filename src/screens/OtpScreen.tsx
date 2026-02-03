import React, {useEffect, useState} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/AppNavigator';
import {PrimaryButton} from '../components/PrimaryButton';
import {verifyOtp} from '../api/auth';
import {getUserId, saveToken} from '../storage/authStorage';
import {PAGE_BACKGROUND_THEME} from '../config';

type Props = NativeStackScreenProps<RootStackParamList, 'Otp'>;

export const OtpScreen: React.FC<Props> = ({navigation, route}) => {
  const [userId, setUserId] = useState(route.params?.userId ?? '');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      getUserId().then(stored => {
        if (stored) {
          setUserId(stored);
        }
      });
    }
  }, [userId]);

  const handleVerify = async () => {
    if (!userId) {
      setError('Missing user information. Please login again.');
      return;
    }

    if (otp.length !== 6) {
      setError('Please enter the 6-digit OTP.');
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const result = await verifyOtp(userId, otp);
      await saveToken(result.token);

      navigation.reset({
        index: 0,
        routes: [{name: 'Dashboard'}],
      });
    } catch (e: any) {
      setError(
        e?.message ?? 'Unable to verify OTP. Please check and try again.',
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
        <Text style={styles.title}>OTP Verification</Text>
        <Text style={styles.subtitle}>
          Enter the 6-digit code.
        </Text>

        <View style={styles.otpContainer}>
          <TextInput
            value={otp}
            onChangeText={value => {
              if (/^\d*$/.test(value) && value.length <= 6) {
                setOtp(value);
              }
            }}
            keyboardType="number-pad"
            maxLength={6}
            style={styles.otpInput}
            placeholder="••••••"
            placeholderTextColor="#9ca3af"
          />
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <PrimaryButton
          label="Verify & Continue"
          onPress={handleVerify}
          loading={loading}
          style={styles.button}
        />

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
    paddingTop: 80,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0e1844',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: '#4b5563',
  },
  otpContainer: {
    marginTop: 32,
  },
  otpInput: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#c7d2fe',
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 20,
    fontSize: 24,
    letterSpacing: 16,
    color: '#0e1844',
    textAlign: 'center',
  },
  button: {
    marginTop: 32,
  },
  errorText: {
    marginTop: 16,
    color: '#dc2626',
    fontSize: 13,
  },
});

