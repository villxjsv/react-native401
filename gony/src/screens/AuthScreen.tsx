import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors } from '../theme/colors';
import { RootStackParamList } from '../navigation/types';
import { saveUser } from '../utils/storage';

type Props = NativeStackScreenProps<RootStackParamList, 'Auth'> & { onAuth: () => void };

export const AuthScreen = ({ onAuth }: Props) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleLogin = async () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert('Datos requeridos', 'Ingresa tu nombre y correo para continuar.');
      return;
    }
    await saveUser({ name: name.trim(), email: email.trim() });
    onAuth();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.brand}>GONY</Text>
        <Text style={styles.tagline}>GO Near You — Lo que buscas, cerca de ti.</Text>
        <Text style={styles.subtitle}>Eventos, sitios y servicios verificados cerca de ti.</Text>
      </View>
      <View style={styles.form}>
        <Text style={styles.label}>Nombre</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Tu nombre" placeholderTextColor={colors.muted} />
        <Text style={styles.label}>Correo</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="correo@ejemplo.com" placeholderTextColor={colors.muted} autoCapitalize="none" keyboardType="email-address" />
        <Pressable style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Entrar al mapa</Text>
        </Pressable>
        <Text style={styles.note}>MVP demo: el acceso se guarda localmente para la presentación.</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  hero: { backgroundColor: colors.primary, padding: 28, paddingTop: 40 },
  brand: { color: colors.white, fontSize: 42, fontWeight: '900', letterSpacing: 2 },
  tagline: { color: colors.cyan, fontSize: 14, fontWeight: '700', marginTop: 8 },
  subtitle: { color: '#CBD5E1', fontSize: 14, marginTop: 10 },
  form: { padding: 24 },
  label: { color: colors.text, fontWeight: '600', marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 14, color: colors.text },
  button: { backgroundColor: colors.cyan, padding: 16, borderRadius: 12, marginTop: 24, alignItems: 'center' },
  buttonText: { color: colors.primary, fontWeight: '800', fontSize: 16 },
  note: { color: colors.muted, fontSize: 12, textAlign: 'center', marginTop: 14 },
});
