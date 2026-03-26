import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
  const mostrarMensagem = () => {
    Alert.alert(
      'Bem-vindo ao meu app! | HOMEWORK 01'
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />

      <View style={styles.screen}>
        <View style={[styles.glow, styles.glowTop]} />
        <View style={[styles.glow, styles.glowBottom]} />

        <View style={styles.card}>
          <View style={styles.topRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>MEU PERFIL</Text>
            </View>

            <View style={styles.statusPill}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>ONLINE</Text>
            </View>
          </View>

          <View style={styles.avatarShell}>
            <View style={styles.avatarRing}>
              <Image
                source={require('../../assets/images/perfil.png')}
                style={styles.avatar}
              />
            </View>
          </View>

          <Text style={styles.name}>Gabriel Chaves</Text>
          <Text style={styles.role}>Estudante de Sistemas para Internet</Text>
          <Text style={styles.quote}>
            "A vida e dura pra quem e mole." by Meu pai
          </Text>

          <Pressable
            onPress={mostrarMensagem}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>Abrir mensagem</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#04111F',
  },
  screen: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
    backgroundColor: '#04111F',
    overflow: 'hidden',
  },
  glow: {
    position: 'absolute',
    borderRadius: 999,
  },
  glowTop: {
    top: -80,
    right: -40,
    width: 240,
    height: 240,
    backgroundColor: 'rgba(0, 212, 255, 0.18)',
  },
  glowBottom: {
    bottom: -120,
    left: -60,
    width: 280,
    height: 280,
    backgroundColor: 'rgba(83, 109, 254, 0.16)',
  },
  card: {
    borderRadius: 32,
    padding: 24,
    backgroundColor: 'rgba(8, 18, 36, 0.92)',
    borderWidth: 1,
    borderColor: 'rgba(116, 215, 255, 0.22)',
    shadowColor: '#00C2FF',
    shadowOffset: {
      width: 0,
      height: 18,
    },
    shadowOpacity: 0.2,
    shadowRadius: 28,
    elevation: 12,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(9, 30, 56, 0.95)',
    borderWidth: 1,
    borderColor: 'rgba(77, 208, 225, 0.35)',
  },
  badgeText: {
    color: '#8DEBFF',
    fontSize: 11,
    letterSpacing: 1.6,
    fontWeight: '700',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(10, 28, 48, 0.9)',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: '#54F3B2',
  },
  statusText: {
    color: '#D9F7FF',
    fontSize: 12,
    letterSpacing: 1.2,
    fontWeight: '700',
  },
  avatarShell: {
    alignItems: 'center',
    marginBottom: 22,
  },
  avatarRing: {
    padding: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(109, 236, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(105, 234, 255, 0.6)',
    shadowColor: '#58E2FF',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  avatar: {
    width: 144,
    height: 144,
    borderRadius: 999,
  },
  eyebrow: {
    color: '#7ADFFF',
    textAlign: 'center',
    fontSize: 12,
    letterSpacing: 2.8,
    marginBottom: 10,
    fontWeight: '700',
  },
  name: {
    color: '#F5FBFF',
    textAlign: 'center',
    fontSize: 34,
    fontWeight: '800',
    marginBottom: 8,
  },
  role: {
    color: '#A5C4D8',
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  quote: {
    color: '#D9ECF7',
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 26,
    marginBottom: 24,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 28,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(10, 31, 56, 0.95)',
    borderWidth: 1,
    borderColor: 'rgba(132, 220, 255, 0.18)',
  },
  chipText: {
    color: '#D6F5FF',
    fontSize: 12,
    fontWeight: '700',
  },
  button: {
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: '#7AE7FF',
    shadowColor: '#7AE7FF',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.28,
    shadowRadius: 20,
    elevation: 10,
  },
  buttonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.985 }],
  },
  buttonText: {
    color: '#03111D',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
});
