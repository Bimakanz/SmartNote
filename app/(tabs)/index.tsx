import { View, Text, TouchableOpacity, Image, StyleSheet, Platform, ScrollView } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import React, { useState, useCallback } from 'react'
import { router, useFocusEffect } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import CardHome from '@/components/CardHome'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import DrawerMenu from '@/components/DrawerMenu'

export default function HomeScreen() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState('notes')
  const [notes, setNotes] = useState<any[]>([])
  const [favoriteNotes, setFavoriteNotes] = useState<any[]>([])
  const [user, setUser] = useState<any>(null)

  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        try {
          // Load Notes
          const storedNotes = await AsyncStorage.getItem('@my_notes')
          if (storedNotes) {
            setNotes(JSON.parse(storedNotes))
          }
          // Load Favorite Notes
          const storedFavs = await AsyncStorage.getItem('@favorite_notes')
          if (storedFavs) {
            setFavoriteNotes(JSON.parse(storedFavs))
          }
          // Load User
          const storedUser = await AsyncStorage.getItem('@auth_user')
          if (storedUser) {
            setUser(JSON.parse(storedUser))
          }
        } catch (e) {
          console.error('Failed to load data', e)
        }
      }
      loadData()
    }, [])
  )

  const toggleFavoriteNote = async (note: any) => {
    try {
      const isFav = favoriteNotes.some(f => f.id === note.id)
      let newFavs: any[]

      if (isFav) {
        newFavs = favoriteNotes.filter(f => f.id !== note.id)
      } else {
        newFavs = [note, ...favoriteNotes]
      }

      setFavoriteNotes(newFavs)
      await AsyncStorage.setItem('@favorite_notes', JSON.stringify(newFavs))
    } catch (e) {
      console.error('Failed to save favorite note', e)
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Drawer — di luar ScrollView karena Modal */}
      <DrawerMenu
        visible={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeItem={activeMenu}
        onSelectItem={(id) => {
          if (id === 'favorites') router.push('/favorite')
          else if (id === 'explore') router.push('/explore')
          else setActiveMenu(id)
        }}
      />

      {/* Header — fixed, di luar ScrollView */}
      <View style={styles.header}>
        <TouchableOpacity
          style={[styles.iconBtn, { opacity: drawerOpen ? 0 : 1 }]}
          activeOpacity={0.7}
          onPress={() => setDrawerOpen(true)}
        >
          <Ionicons name="menu" size={22} color="#1C1C2E" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>SmartNote</Text>

        {/* PROFILE ICON */}
        <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/profile')}>
          <View style={styles.avatarWrapper}>
            {user?.profilePic ? (
              <Image source={{ uri: user.profilePic }} style={styles.avatar} resizeMode="cover" />
            ) : (
              <View style={[styles.avatar, { backgroundColor: '#1968CB', alignItems: 'center', justifyContent: 'center' }]}>
                <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 18 }}>
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
                </Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>

      {/* Scrollable content */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {notes.length > 0 ? (
          notes.map((note) => {
            const isFav = favoriteNotes.some(f => f.id === note.id)
            return (
              <CardHome
                key={note.id}
                title={note.title}
                description={note.body}
                category={note.tag}
                date={note.date}
                thumbnail={note.imageUri ? { uri: note.imageUri } : undefined}
                isFavorited={isFav}
                onFavorite={() => toggleFavoriteNote(note)}
                onPress={() => router.push({ pathname: '/detailCatatan', params: { id: note.id } })}
              />
            )
          })
        ) : (
          <View style={{ alignItems: 'center', marginTop: 100, gap: 12 }}>
            <Ionicons name="document-text-outline" size={60} color="#D1D5DB" />
            <Text style={{ fontSize: 16, color: '#9E9E9E', fontWeight: '500' }}>
              Belum ada catatan. Tambahkan sekarang!
            </Text>
          </View>
        )}
      </ScrollView>

      {/* FAB — absolute, di luar ScrollView */}
      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => router.push('/catat')}
      >
        <LinearGradient
          colors={['#5B9BF5', '#1968CB']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.fabGradient}
        >
          <Ionicons name="add" size={30} color="#FFFFFF" />
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  scrollContent: {
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 120 : 110,
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: Platform.OS === 'ios' ? 110 : 100,
    shadowColor: '#1968CB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
    borderRadius: 30,
  },
  fabGradient: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#F7F8FA',
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1C2E',
  },
  avatarWrapper: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 2,
    borderColor: '#1968CB',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
  },
})