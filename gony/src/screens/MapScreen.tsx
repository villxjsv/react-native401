import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, Region } from 'react-native-maps';
import * as Location from 'expo-location';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors } from '../theme/colors';
import { SEED_PLACES } from '../data/seedPlaces';
import { Place, PlaceType } from '../types';
import { withDistance } from '../utils/location';
import { PlaceCard } from '../components/PlaceCard';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Main'>;

const INITIAL_REGION: Region = {
  latitude: 18.07,
  longitude: -94.41,
  latitudeDelta: 0.25,
  longitudeDelta: 0.25,
};

const FILTERS: Array<{ key: 'all' | PlaceType; label: string }> = [
  { key: 'all', label: 'Todos' },
  { key: 'event', label: 'Eventos' },
  { key: 'service', label: 'Servicios' },
  { key: 'poi', label: 'Sitios' },
];

export const MapScreen = ({ navigation }: Props) => {
  const [region, setRegion] = useState<Region>(INITIAL_REGION);
  const [userLoc, setUserLoc] = useState<{ latitude: number; longitude: number } | null>(null);
  const [filter, setFilter] = useState<'all' | PlaceType>('all');
  const [selected, setSelected] = useState<(Place & { distance?: number }) | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        const coords = { latitude: loc.coords.latitude, longitude: loc.coords.longitude };
        setUserLoc(coords);
        setRegion({ ...coords, latitudeDelta: 0.08, longitudeDelta: 0.08 });
      }
      setLoading(false);
    })();
  }, []);

  const places = useMemo(() => {
    const base = filter === 'all' ? SEED_PLACES : SEED_PLACES.filter((p) => p.type === filter);
    if (userLoc) return withDistance(base, userLoc.latitude, userLoc.longitude);
    return base.map((p) => ({ ...p, distance: undefined as number | undefined }));
  }, [filter, userLoc]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>GONY</Text>
        <Text style={styles.subtitle}>Explora lo que tienes cerca</Text>
        <View style={styles.filters}>
          {FILTERS.map((f) => (
            <Pressable key={f.key} onPress={() => setFilter(f.key)} style={[styles.filter, filter === f.key && styles.filterActive]}>
              <Text style={[styles.filterText, filter === f.key && styles.filterTextActive]}>{f.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.mapWrap}>
        {loading ? <ActivityIndicator color={colors.cyan} style={{ marginTop: 40 }} /> : (
          <MapView style={StyleSheet.absoluteFill} region={region} onRegionChangeComplete={setRegion} showsUserLocation>
            {places.map((p) => (
              <Marker
                key={p.id}
                coordinate={{ latitude: p.latitude, longitude: p.longitude }}
                pinColor={p.type === 'event' ? colors.cyan : p.type === 'service' ? colors.emerald : colors.primary}
                onPress={() => setSelected(p)}
              />
            ))}
          </MapView>
        )}
      </View>

      <View style={styles.listWrap}>
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Cercanos ({places.length})</Text>
          <Pressable onPress={() => navigation.navigate('Passes')}><Text style={styles.passesLink}>Mis Pases</Text></Pressable>
        </View>
        {selected && (
          <View style={{ marginBottom: 10 }}>
            <PlaceCard place={selected} onPress={() => navigation.navigate('Detail', { place: selected })} compact />
          </View>
        )}
        <FlatList
          data={places}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <PlaceCard place={item} onPress={() => navigation.navigate('Detail', { place: item })} />}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: 16, backgroundColor: colors.primary },
  title: { color: colors.white, fontSize: 28, fontWeight: '900' },
  subtitle: { color: '#CBD5E1', marginTop: 2 },
  filters: { flexDirection: 'row', gap: 8, marginTop: 12 },
  filter: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, backgroundColor: '#1E3A6D' },
  filterActive: { backgroundColor: colors.cyan },
  filterText: { color: '#CBD5E1', fontWeight: '600', fontSize: 12 },
  filterTextActive: { color: colors.primary },
  mapWrap: { height: 260, backgroundColor: '#DDE7F3' },
  listWrap: { flex: 1, padding: 16 },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  listTitle: { fontSize: 16, fontWeight: '800', color: colors.text },
  passesLink: { color: colors.cyan, fontWeight: '700' },
});
