import React, { useEffect, useState, useCallback } from 'react'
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

export default function ProfileScreen() {
  const [user, setUser] = useState<any>(null)
  const [isDarkMode, setIsDarkMode] = useState(false)

  // Reload data tiap halaman ini dibuka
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

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('@auth_user')
      router.replace('/Login')
    } catch (e) {
      console.error('Failed to logout', e)
    }
  }

  const name = user?.name || 'Alex Rivera'
  const email = user?.email || 'alex.rivera@smartnote.ai'

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="menu-outline" size={28} color="#1C1C2E" />
          </TouchableOpacity>
        </View>
        <Text style={styles.headerLogo}>SmartNote</Text>
        <TouchableOpacity style={styles.headerAvatarWrap}>
          {user?.profilePic ? (
            <Image source={{ uri: user.profilePic }} style={styles.headerAvatar} />
          ) : (
            <View style={[styles.headerAvatar, { backgroundColor: '#1C1C2E', alignItems: 'center', justifyContent: 'center' }]}>
              <Ionicons name="person" size={12} color="#FFF" />
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* CENTER PROFILE */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            {user?.profilePic ? (
              <Image source={{ uri: user.profilePic }} style={styles.mainAvatar} contentFit="cover" />
            ) : (
              <View style={[styles.mainAvatar, { backgroundColor: '#1968CB', alignItems: 'center', justifyContent: 'center' }]}>
                <Text style={{ fontSize: 40, color: '#FFF', fontWeight: '700' }}>
                  {name.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
            <TouchableOpacity 
              style={styles.editBadge} 
              activeOpacity={0.8}
              onPress={() => router.push('/editProfile')}
            >
              <Ionicons name="pencil" size={14} color="#FFF" />
            </TouchableOpacity>
          </View>

          <Text style={styles.profileName}>{name}</Text>
          <Text style={styles.profileEmail}>{email}</Text>

          <View style={styles.premiumPill}>
            <Text style={styles.premiumPillText}>PREMIUM MEMBER</Text>
          </View>
        </View>

        {/* ACCOUNT & PREFERENCES BLOCK */}
        <View style={styles.cardBlock}>
          <Text style={styles.blockTitle}>AKUN & PREFERENSI</Text>

          <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/editProfile')}>
            <View style={styles.menuIconWrap}>
              <Ionicons name="person-outline" size={20} color="#1968CB" />
            </View>
            <Text style={styles.menuText}>Edit Profil</Text>
            <Ionicons name="chevron-forward" size={20} color="#9E9E9E" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconWrap}>
              <Ionicons name="shield-checkmark-outline" size={20} color="#1968CB" />
            </View>
            <Text style={styles.menuText}>Keamanan</Text>
            <Ionicons name="chevron-forward" size={20} color="#9E9E9E" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconWrap}>
              <Ionicons name="notifications-outline" size={20} color="#1968CB" />
            </View>
            <Text style={styles.menuText}>Notifikasi</Text>
            <Ionicons name="chevron-forward" size={20} color="#9E9E9E" />
          </TouchableOpacity>
        </View>

        {/* THEME TOGGLE BLOCK */}
        <View style={[styles.cardBlock, { marginTop: 16 }]}>
          <View style={styles.menuItem}>
            <View style={styles.menuIconWrap}>
              <Ionicons name="moon-outline" size={20} color="#1968CB" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.menuText}>Tema (Gelap/Terang)</Text>
              <Text style={styles.menuSubText}>{isDarkMode ? 'Mode Gelap Aktif' : 'Mode Terang Aktif'}</Text>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={setIsDarkMode}
              trackColor={{ false: '#E5E7EB', true: '#1968CB' }}
              thumbColor={'#FFFFFF'}
            />
          </View>
        </View>

        {/* LOGOUT BUTTON */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={20} color="#DC2626" />
          <Text style={styles.logoutText}>Keluar</Text>
        </TouchableOpacity>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerLogo}>SmartNote</Text>
          <Text style={styles.footerVersion}>VERSION 2.4.0 (2024)</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F8FA', // Light background exactly like the image
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007aff',
  },
  headerLogo: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1C1C2E',
    letterSpacing: -0.5,
  },
  headerAvatarWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: 'hidden',
  },
  headerAvatar: {
    width: '100%',
    height: '100%',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  profileSection: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  mainAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#1968CB',
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#F7F8FA',
  },
  profileName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1C1C2E',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  premiumPill: {
    backgroundColor: '#EAF0FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  premiumPillText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1968CB',
    letterSpacing: 0.5,
  },
  cardBlock: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  blockTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9E9E9E',
    letterSpacing: 1,
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F3F6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#1C1C2E',
  },
  menuSubText: {
    fontSize: 12,
    color: '#9E9E9E',
    marginTop: 2,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEF2F2',
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 10,
    gap: 8,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#DC2626',
  },
  footer: {
    alignItems: 'center',
    marginTop: 40,
  },
  footerLogo: {
    fontSize: 16,
    fontWeight: '700',
    color: '#9E9E9E',
    marginBottom: 4,
  },
  footerVersion: {
    fontSize: 10,
    fontWeight: '600',
    color: '#D1D5DB',
    letterSpacing: 1.5,
  },
})
