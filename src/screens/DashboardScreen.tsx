import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  ActivityIndicator,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/AppNavigator';
import {fetchDashboard} from '../api/dashboard';
import {clearAuth, getToken} from '../storage/authStorage';
import {PAGE_BACKGROUND_THEME} from '../config';

type Props = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;

export const DashboardScreen: React.FC<Props> = ({navigation}) => {
  const insets = useSafeAreaInsets();
  const initDone = useRef(false);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [colorHex, setColorHex] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const backgroundColor = useMemo(() => {
    if (!colorHex) {
      return PAGE_BACKGROUND_THEME;
    }
    return colorHex;
  }, [colorHex]);

  useEffect(() => {
    if (initDone.current) return;
    initDone.current = true;
    const init = async () => {
      const storedToken = await getToken();
      if (!storedToken) {
        navigation.reset({
          index: 0,
          routes: [{name: 'Login'}],
        });
        return;
      }
      setToken(storedToken);
      await loadDashboard(storedToken, false);
    };
    init().finally(() => setLoading(false));
  }, [navigation]);

  const loadDashboard = async (authToken?: string | null, isRefresh = true) => {
    const effectiveToken = authToken ?? token;
    if (!effectiveToken) {
      return;
    }

    if (isRefresh) {
      setRefreshing(true);
    }

    setError(null);
    try {
      const result = await fetchDashboard(effectiveToken);
      setColorHex(result.colorHex);
    } catch (e: any) {
      setError(
        e?.message ??
          'Unable to load dashboard. Please pull to refresh or logout and login again.',
      );
    } finally {
      if (isRefresh) {
        setRefreshing(false);
      }
    }
  };

  const handleLogout = async () => {
    await clearAuth();
    navigation.reset({
      index: 0,
      routes: [{name: 'Login'}],
    });
  };

  const isLightBg = !colorHex || colorHex.toLowerCase() === PAGE_BACKGROUND_THEME.toLowerCase();

  if (loading) {
    return (
      <SafeAreaView style={[styles.flex, styles.center, {backgroundColor}]}>
        <StatusBar barStyle="dark-content" />
        <ActivityIndicator size="large" color="#1565c0" />
        <Text style={styles.loadingText}>Loading dashboard…</Text>
      </SafeAreaView>
    );
  }

  const headerPaddingTop =
    insets.top > 0
      ? insets.top + 8
      : Platform.OS === 'android'
        ? 40
        : 20;

  return (
    <SafeAreaView style={[styles.flex, {backgroundColor}]}>
      <StatusBar barStyle={isLightBg ? 'dark-content' : 'light-content'} />
      <View style={[styles.header, {paddingTop: headerPaddingTop}]}>
        <Text style={styles.headerTitle}>Dashboard</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.body}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Dynamic theme color</Text>
          <Text style={styles.cardColorValue}>
            {colorHex ?? 'No color in response'}
          </Text>

          <View
            style={[
              styles.colorPreview,
              {backgroundColor: colorHex ?? '#e5e7eb'},
            ]}
          />

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <TouchableOpacity
            style={[
              styles.refreshButton,
              refreshing && styles.refreshButtonDisabled,
            ]}
            disabled={refreshing}
            onPress={() => loadDashboard(undefined, true)}>
            {refreshing ? (
              <ActivityIndicator color="#1565c0" />
            ) : (
              <Text style={styles.refreshLabel}>Refresh color</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0e1844',
  },
  logoutButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#1565c0',
  },
  logoutText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 13,
  },
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(21, 101, 192, 0.2)',
  },
  cardLabel: {
    fontSize: 14,
    color: '#4b5563',
  },
  cardColorValue: {
    marginTop: 4,
    fontSize: 20,
    fontWeight: '700',
    color: '#0e1844',
  },
  colorPreview: {
    marginTop: 16,
    height: 80,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  refreshButton: {
    marginTop: 20,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: '#E0E7FF',
    alignItems: 'center',
  },
  refreshButtonDisabled: {
    opacity: 0.7,
  },
  refreshLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1565c0',
  },
  errorText: {
    marginTop: 12,
    fontSize: 13,
    color: '#dc2626',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#0e1844',
  },
});

