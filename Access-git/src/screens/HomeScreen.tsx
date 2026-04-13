/**
 * Home screen component
 */

import React from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
} from 'react-native';
import { Text, Card } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen: React.FC<any> = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>


        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.cardTitle}>
              User Profile
            </Text>
            <View style={styles.profileItem}>
              <Text variant="bodyMedium" style={styles.label}>
                Username:
              </Text>
              <Text variant="bodyMedium">{user?.username || 'N/A'}</Text>
            </View>
            <View style={styles.profileItem}>
              <Text variant="bodyMedium" style={styles.label}>
                Email:
              </Text>
              <Text variant="bodyMedium">{user?.email || 'N/A'}</Text>
            </View>
            <View style={styles.profileItem}>
              <Text variant="bodyMedium" style={styles.label}>
                User ID:
              </Text>
              <Text variant="bodyMedium" style={styles.mono}>
                {user?.id || 'N/A'}
              </Text>
            </View>
          </Card.Content>
        </Card>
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
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  greeting: {
    color: '#666',
  },
  card: {
    marginBottom: 24,
    elevation: 4,
  },
  cardTitle: {
    fontWeight: '600',
    marginBottom: 16,
  },
  profileItem: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  label: {
    fontWeight: '600',
    marginBottom: 4,
    color: '#666',
  },
  mono: {
    fontFamily: 'monospace',
    fontSize: 12,
  },
});

export default HomeScreen;