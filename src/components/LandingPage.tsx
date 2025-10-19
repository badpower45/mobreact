});
// احذف أي تعريفات أو دوال أو متغيرات زائدة بعد هذا السطر
import React, { useContext } from 'react';
import { View, Text, Button, ScrollView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppContext } from '../App';

export function LandingPage() {
  const { offers } = useContext(AppContext);
  const navigation = useNavigation();
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>منصة الخصومات</Text>
      {offers.map((offer: any) => (
        <View key={offer.id} style={styles.offerCard}>
          <Text style={styles.offerName}>{offer.name} ({offer.category})</Text>
          <Text>خصم: {offer.discount}%</Text>
          <Button title="احصل على الكوبون" onPress={() => navigation.navigate('CustomerDiscount', { offerId: offer.id })} />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f4f6',
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  offerCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  offerName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
});

export function LandingPage() {
  const { offers } = useContext(AppContext);
  const navigation = useNavigation();
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>منصة الخصومات</Text>
      {offers.map(offer => (
        <View key={offer.id} style={styles.offerCard}>
          <Text style={styles.offerName}>{offer.name} ({offer.category})</Text>
          <Text>خصم: {offer.discount}%</Text>
          <Button title="احصل على الكوبون" onPress={() => navigation.navigate('CustomerDiscount', { offerId: offer.id })} />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f4f6',
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  offerCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  offerName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
});
}