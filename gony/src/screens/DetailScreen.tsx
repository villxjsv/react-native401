import React, { useState } from 'react';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors } from '../theme/colors';
import { RootStackParamList } from '../navigation/types';
import { savePass } from '../utils/storage';
import { Pass } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export const DetailScreen = ({ route, navigation }: Props) => {
  const { place } = route.params;
  const [saving, setSaving] = useState(false);

  const contact = () => Linking.openURL(`tel:${place.contact}`).catch(() => Alert.alert('No se pudo abrir el contacto'));

  const generatePass = async () => {
    if (place.type !== 'event') {
      Alert.alert('No disponible', 'Los pases QR solo aplican a eventos en esta versión.');
      return;
    }
    setSaving(true);
    const pass: Pass = {
      id: `pass-${Date.now()}`,
      placeId: place.id,
      placeTitle: place.title,
      placeAddress: place.address,
      placeSchedule: place.schedule,
      createdAt: new Date().toISOString(),
      qrPayload: `GONY|${place.id}|${Date.now()}`,
      status: 'active',
    };
    await savePass(pass);
    setSaving(false);
    Alert.alert('Pase generado', 'Tu QR fue guardado en Mis Pases.', [
      { text: 'Ver Mis Pases', onPress: () => navigation.navigate('Passes') },
      { text: 'OK' },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.type}>{place.type.toUpperCase()} · {place.category}</Text>
          <Text style={styles.title}>{place.title}</Text>
          {place.verified && <Text style={styles.verified}>Identidad verificada (INE)</Text>}
        </View>

        <View style={styles.card}>
          <Info label="Descripción" value={place.description} />
          <Info label="Ciudad" value={place.city} />
          <Info label="Dirección" value={place.address} />
          <Info label="Horario" value={place.schedule} />
          <Info label="Contacto" value={place.contact} />
        </View>

        <Pressable style={styles.secondaryBtn} onPress={contact}><Text style={styles.secondaryText}>Contacto directo</Text></Pressable>
        <Pressable style={[styles.primaryBtn, saving && { opacity: 0.6 }]} onPress={generatePass} disabled={saving}>
          <Text style={styles.primaryText}>{saving ? 'Generando...' : 'Confirmar asistencia / Generar QR'}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

const Info = ({ label, value }: { label: string; value: string }) => (
  <View style={{ marginBottom: 12 }}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16 },
  header: { backgroundColor: colors.primary, padding: 20, borderRadius: 16, marginBottom: 16 },
  type: { color: colors.cyan, fontWeight: '700', fontSize: 12 },
  title: { color: colors.white, fontSize: 24, fontWeight: '800', marginTop: 6 },
  verified: { color: colors.emerald, fontWeight: '700', marginTop: 8 },
  card: { backgroundColor: colors.white, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: colors.border },
  label: { color: colors.muted, fontSize: 12, fontWeight: '700', marginBottom: 2 },
  value: { color: colors.text, fontSize: 14, lineHeight: 20 },
  primaryBtn: { backgroundColor: colors.cyan, padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  primaryText: { color: colors.primary, fontWeight: '800' },
  secondaryBtn: { backgroundColor: colors.white, padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 16, borderWidth: 1, borderColor: colors.primary },
  secondaryText: { color: colors.primary, fontWeight: '700' },
});
