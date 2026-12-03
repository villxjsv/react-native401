import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { Place } from '../types';
import { formatDistance } from '../utils/location';

interface Props {
  place: Place & { distance?: number };
  onPress: () => void;
  compact?: boolean;
}

export const PlaceCard = ({ place, onPress, compact }: Props) => {
  return (
    <Pressable onPress={onPress} style={[styles.card, compact && styles.compact]}>
      <View style={styles.row}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{place.type === 'event' ? 'Evento' : place.type === 'service' ? 'Servicio' : 'Sitio'}</Text>
        </View>
        {place.verified && <Text style={styles.verified}>Verificado</Text>}
      </View>
      <Text style={styles.title}>{place.title}</Text>
      <Text style={styles.meta}>{place.category} · {place.city}</Text>
      {!compact && <Text style={styles.desc} numberOfLines={2}>{place.description}</Text>}
      <View style={styles.footer}>
        <Text style={styles.schedule}>{place.schedule}</Text>
        {place.distance !== undefined && <Text style={styles.distance}>{formatDistance(place.distance)}</Text>}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: colors.white, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: colors.border },
  compact: { marginBottom: 0, width: 280, marginRight: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  badge: { backgroundColor: '#E0F2FE', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
  badgeText: { color: colors.primary, fontSize: 11, fontWeight: '700' },
  verified: { color: colors.emerald, fontSize: 12, fontWeight: '700' },
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
  meta: { fontSize: 12, color: colors.muted, marginTop: 2 },
  desc: { fontSize: 13, color: colors.muted, marginTop: 6 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  schedule: { fontSize: 12, color: colors.primary, fontWeight: '600' },
  distance: { fontSize: 12, color: colors.cyan, fontWeight: '700' },
});
