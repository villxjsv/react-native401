import React, { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import QRCode from 'react-native-qrcode-svg';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors } from '../theme/colors';
import { getPasses, clearUser } from '../utils/storage';
import { Pass } from '../types';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Passes'> & { onLogout: () => void };

export const PassesScreen = ({ onLogout }: Props) => {
  const [passes, setPasses] = useState<Pass[]>([]);

  useFocusEffect(useCallback(() => { getPasses().then(setPasses); }, []));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mis Pases</Text>
        <Pressable onPress={async () => { await clearUser(); onLogout(); }}><Text style={styles.logout}>Salir</Text></Pressable>
      </View>
      <FlatList
        data={passes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={<Text style={styles.empty}>Aún no tienes pases. Confirma asistencia a un evento para generar tu QR.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.place}>{item.placeTitle}</Text>
              <Text style={styles.meta}>{item.placeAddress}</Text>
              <Text style={styles.meta}>{item.placeSchedule}</Text>
              <Text style={styles.status}>{item.status === 'active' ? 'ACTIVO' : 'USADO'}</Text>
            </View>
            <QRCode value={item.qrPayload} size={86} />
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: 16, backgroundColor: colors.primary, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: colors.white, fontSize: 24, fontWeight: '800' },
  logout: { color: colors.cyan, fontWeight: '700' },
  empty: { color: colors.muted, textAlign: 'center', marginTop: 40, paddingHorizontal: 20 },
  card: { backgroundColor: colors.white, borderRadius: 14, padding: 14, marginBottom: 12, flexDirection: 'row', gap: 12, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  place: { color: colors.text, fontSize: 16, fontWeight: '700' },
  meta: { color: colors.muted, fontSize: 12, marginTop: 2 },
  status: { color: colors.emerald, fontWeight: '800', marginTop: 8, fontSize: 12 },
});
