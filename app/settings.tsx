
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { router, useFocusEffect } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Image } from 'expo-image'
import React, { useState, useCallback } from 'react'

export default function SettingsScreen() {
  const [user, setUser] = useState<any>(null)

  useFocusEffect(
    useCallback(() => {
      const loadUser = async () => {
        try {
          const storedUser = await AsyncStorage.getItem('@auth_user')
          if (storedUser) {
            setUser(JSON.parse(storedUser))
          }
        } catch (e) {
          console.error('Failed to load user info', e)
        }
      }
      loadUser()
    }, [])
  )

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons name="arrow-back" size={24} color="#1968CB" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>The Digital Atelier</Text>
        </View>
        <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/profile')}>
          <View style={styles.avatarWrapper}>
            {user?.profilePic ? (
              <Image source={{ uri: user.profilePic }} style={styles.avatar} contentFit="cover" />
            ) : (
              <View style={[styles.avatar, { backgroundColor: '#1968CB', alignItems: 'center', justifyContent: 'center' }]}>
                <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 16 }}>
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
                </Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* TITLES */}
        <View style={styles.pageTitleContainer}>
          <Text style={styles.pageTitle}>Pusat{'\n'}Keamanan</Text>
          <Text style={styles.pageSubtitle}>
            Lindungi catatan dan ide kreatif Anda{'\n'}dengan protokol keamanan tingkat{'\n'}lanjut.
          </Text>
        </View>

        {/* CARD 1: Ubah Kata Sandi */}
        <View style={styles.card}>
          <View style={[styles.iconWrapper, { backgroundColor: '#F0F9FF' }]}>
            <Ionicons name="key-outline" size={18} color="#1968CB" />
          </View>
          <Text style={styles.cardTitle}>Ubah Kata Sandi</Text>
          <Text style={styles.cardSubtitle}>
            Terakhir diperbarui 3 bulan yang lalu.{'\n'}Gunakan kombinasi simbol dan angka{'\n'}untuk keamanan maksimal.
          </Text>
          <TouchableOpacity style={styles.actionRow} activeOpacity={0.7}>
            <Text style={styles.actionText}>Perbarui Sekarang</Text>
            <Ionicons name="chevron-forward" size={16} color="#1968CB" />
          </TouchableOpacity>
        </View>

        {/* CARD 2: 2FA */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <View style={[styles.iconWrapper, { backgroundColor: '#F0F5FD' }]}>
              <Ionicons name="shield-checkmark-outline" size={18} color="#1968CB" />
            </View>
            <Switch value={true} onValueChange={() => {}} trackColor={{ true: '#1968CB', false: '#E5E7EB' }} />
          </View>
          <Text style={styles.cardTitle}>Otentikasi Dua Faktor{'\n'}(2FA)</Text>
          <Text style={styles.cardSubtitle}>
            Tambahkan lapisan keamanan ekstra{'\n'}pada akun Anda dengan kode verifikasi{'\n'}dari perangkat seluler.
          </Text>
          <View style={styles.statusPill}>
            <Ionicons name="checkmark-circle-outline" size={12} color="#6B7280" />
            <Text style={styles.statusPillText}>AKTIF: GOOGLE AUTHENTICATOR</Text>
          </View>
        </View>

        {/* CARD 3: Perangkat Terhubung */}
        <View style={styles.card}>
          <View style={styles.deviceCardHeader}>
            <View>
              <Text style={styles.cardTitle}>Perangkat{'\n'}Terhubung</Text>
              <Text style={[styles.cardSubtitle, { marginBottom: 0, marginTop: 4 }]}>
                Kelola perangkat yang{'\n'}memiliki akses ke akun{'\n'}SmartNote Anda.
              </Text>
            </View>
            <TouchableOpacity style={styles.logoutAllBtn}>
              <Text style={styles.logoutAllText}>Keluar{'\n'}dari{'\n'}Semua{'\n'}Sesi</Text>
            </TouchableOpacity>
          </View>

          {/* Device 1 */}
          <View style={styles.deviceRow}>
            <View style={styles.deviceIconWrapper}>
              <Ionicons name="laptop-outline" size={24} color="#9CA3AF" />
            </View>
            <View style={styles.deviceContent}>
              <View style={styles.deviceNameRow}>
                <Text style={styles.deviceName}>MacBook Pro 14"</Text>
                <View style={styles.activeBadge}>
                  <Text style={styles.activeBadgeText}>SESI INI</Text>
                </View>
              </View>
              <Text style={styles.deviceMeta}>Jakarta, Indonesia • Safari{'\n'}di mac OS Sonoma</Text>
            </View>
            <Ionicons name="log-out-outline" size={20} color="#9CA3AF" />
          </View>

          {/* Device 2 */}
          <View style={[styles.deviceRow, { borderTopWidth: 0 }]}>
            <View style={styles.deviceIconWrapper}>
              <Ionicons name="phone-portrait-outline" size={24} color="#9CA3AF" />
            </View>
            <View style={styles.deviceContent}>
              <Text style={styles.deviceName}>iPhone 15 Pro</Text>
              <Text style={styles.deviceMeta}>Bandung, Indonesia •{'\n'}SmartNote App v2.4.1</Text>
            </View>
            <Ionicons name="log-out-outline" size={20} color="#9CA3AF" />
          </View>

          {/* Device 3 */}
          <View style={[styles.deviceRow, { borderTopWidth: 0 }]}>
            <View style={styles.deviceIconWrapper}>
              <Ionicons name="tablet-portrait-outline" size={24} color="#9CA3AF" />
            </View>
            <View style={styles.deviceContent}>
              <Text style={styles.deviceName}>iPad Pro 12.9"</Text>
              <Text style={styles.deviceMeta}>Jakarta, Indonesia •{'\n'}SmartNote App v2.4.1</Text>
            </View>
            <Ionicons name="log-out-outline" size={20} color="#9CA3AF" />
          </View>
        </View>

        {/* CARD 4: Log Aktivitas */}
        <View style={styles.smallCard}>
          <Ionicons name="time-outline" size={20} color="#6B7280" />
          <Text style={styles.smallCardTitle}>Log Aktivitas</Text>
          <Text style={styles.smallCardSub}>Lihat riwayat login dan perubahan keamanan akun{'\n'}Anda.</Text>
          <Text style={styles.smallCardAction}>LIHAT LOG</Text>
        </View>

        {/* CARD 5: Enkripsi Data */}
        <View style={styles.smallCard}>
          <Ionicons name="shield-outline" size={20} color="#6B7280" />
          <Text style={styles.smallCardTitle}>Enkripsi Data</Text>
          <Text style={styles.smallCardSub}>Aktifkan enkripsi end-to-end untuk catatan sensitif{'\n'}Anda.</Text>
          <Text style={styles.smallCardAction}>KONFIGURASI</Text>
        </View>

        {/* CARD 6: Notifikasi Login */}
        <View style={styles.smallCard}>
          <Ionicons name="mail-outline" size={20} color="#6B7280" />
          <Text style={styles.smallCardTitle}>Notifikasi Login</Text>
          <Text style={styles.smallCardSub}>Dapatkan peringatan instan jika ada akses{'\n'}mencurigakan.</Text>
          <Text style={styles.smallCardAction}>ATUR NOTIFIKASI</Text>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>Butuh Bantuan?</Text>
          <Text style={styles.footerSub}>Hubungi tim dukungan kami jika Anda menemukan{'\n'}aktivitas yang tidak sah.</Text>
          <View style={styles.footerBtns}>
            <TouchableOpacity style={styles.btnSecondary} activeOpacity={0.8}>
              <Text style={styles.btnSecondaryText}>Pusat{'\n'}Bantuan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnPrimary} activeOpacity={0.8}>
              <Text style={styles.btnPrimaryText}>Kontak{'\n'}Support</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1C1C2E',
  },
  avatarWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 40,
  },
  pageTitleContainer: {
    marginBottom: 24,
  },
  pageTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1C1C2E',
    lineHeight: 38,
    marginBottom: 8,
  },
  pageSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1C2E',
    marginBottom: 8,
    lineHeight: 24,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 18,
    marginBottom: 16,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1968CB',
    marginRight: 4,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  statusPillText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 0.5,
  },
  deviceCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  logoutAllBtn: {
    alignItems: 'center',
  },
  logoutAllText: {
    color: '#DC2626',
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 14,
  },
  deviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  deviceIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  deviceContent: {
    flex: 1,
  },
  deviceNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  deviceName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1C1C2E',
    marginRight: 8,
    marginBottom: 4,
  },
  activeBadge: {
    backgroundColor: '#EAF0FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    marginBottom: 4,
  },
  activeBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#1968CB',
    letterSpacing: 0.5,
  },
  deviceMeta: {
    fontSize: 11,
    color: '#6B7280',
    lineHeight: 16,
  },
  smallCard: {
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  smallCardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1C1C2E',
    marginTop: 8,
    marginBottom: 4,
  },
  smallCardSub: {
    fontSize: 11,
    color: '#6B7280',
    lineHeight: 16,
    marginBottom: 12,
  },
  smallCardAction: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1968CB',
    letterSpacing: 0.5,
  },
  footer: {
    marginTop: 40,
    alignItems: 'center',
  },
  footerTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1C1C2E',
    marginBottom: 4,
  },
  footerSub: {
    fontSize: 11,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 16,
    marginBottom: 20,
  },
  footerBtns: {
    flexDirection: 'row',
    gap: 12,
  },
  btnSecondary: {
    backgroundColor: '#E5E7EB',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
    alignItems: 'center',
  },
  btnSecondaryText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4B5563',
    textAlign: 'center',
  },
  btnPrimary: {
    backgroundColor: '#1968CB',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
    alignItems: 'center',
  },
  btnPrimaryText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
})
