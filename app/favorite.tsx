import React, { useState, useCallback } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { router, useFocusEffect } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Image } from 'expo-image'
import CardHome from '@/components/CardHome'
import DrawerMenu from '@/components/DrawerMenu'

export default function FavoriteScreen() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  
  // States untuk menyimpan kedua tipe favorit
  const [favoriteNotes, setFavoriteNotes] = useState<any[]>([])
  const [favoriteQuotes, setFavoriteQuotes] = useState<any[]>([])

  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        try {
          // Load Profile
          const storedUser = await AsyncStorage.getItem('@auth_user')
          if (storedUser) setUser(JSON.parse(storedUser))

          // Load Favorite Notes
          const storedNotes = await AsyncStorage.getItem('@favorite_notes')
          if (storedNotes) setFavoriteNotes(JSON.parse(storedNotes))
            else setFavoriteNotes([])

          // Load Favorite Quotes
          const storedQuotes = await AsyncStorage.getItem('@favorite_quotes')
          if (storedQuotes) setFavoriteQuotes(JSON.parse(storedQuotes))
            else setFavoriteQuotes([])
            
        } catch (e) {
          console.error('Failed to load favorites', e)
        }
      }
      loadData()
    }, [])
  )

  // Fungsi Toggle Spesifik (Agar pengguna tetap bisa unfavorite dari halaman ini)
  const toggleFavoriteNote = async (note: any) => {
    try {
      const newFavs = favoriteNotes.filter(f => f.id !== note.id)
      setFavoriteNotes(newFavs)
      await AsyncStorage.setItem('@favorite_notes', JSON.stringify(newFavs))
    } catch (e) {
      console.error(e)
    }
  }

  const toggleFavoriteQuote = async (quote: any) => {
    try {
      const newFavs = favoriteQuotes.filter(f => f.id !== quote.id)
      setFavoriteQuotes(newFavs)
      await AsyncStorage.setItem('@favorite_quotes', JSON.stringify(newFavs))
    } catch (e) {
      console.error(e)
    }
  }

  const hasFavorites = favoriteNotes.length > 0 || favoriteQuotes.length > 0

  return (
    <SafeAreaView style={styles.safeArea}>
      <DrawerMenu
        visible={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeItem="favorites"
        onSelectItem={(id) => {
          if (id === 'notes') router.push('/(tabs)')
          if (id === 'explore') router.push('/(tabs)/explore')
        }}
      />

      {/* HEADER COPIED EXACTLY FROM REFERENCE */}
      <View style={styles.header}>
        <TouchableOpacity
          style={[styles.iconBtn, { opacity: drawerOpen ? 0 : 1 }]}
          activeOpacity={0.7}
          onPress={() => setDrawerOpen(true)}
        >
          <Ionicons name="menu" size={22} color="#1C1C2E" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Catatan Favorit</Text>

        <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/profile')}>
          <View style={styles.avatarWrapper}>
            {user?.profilePic ? (
              <Image source={{ uri: user.profilePic }} style={styles.avatar} contentFit="cover" />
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

      {/* BODY CONTENT */}
      {hasFavorites ? (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Render Notes First */}
          {favoriteNotes.length > 0 && (
             <View style={{ marginBottom: 15 }}>
               <Text style={styles.sectionTitle}>Catatan Favorit ({favoriteNotes.length})</Text>
             </View>
          )}
          {favoriteNotes.map((note) => (
            <CardHome
              key={`note-${note.id}`}
              title={note.title}
              description={note.body}
              category={note.tag}
              date={note.date}
              thumbnail={note.imageUri ? { uri: note.imageUri } : undefined}
              isFavorited={true}
              onFavorite={() => toggleFavoriteNote(note)}
              onPress={() => router.push({ pathname: '/detailCatatan', params: { id: note.id } })}
            />
          ))}

          {/* Render Quotes Second */}
          {favoriteQuotes.length > 0 && (
             <View style={{ marginBottom: 15, marginTop: favoriteNotes.length > 0 ? 10 : 0 }}>
               <Text style={styles.sectionTitle}>Kutipan Favorit ({favoriteQuotes.length})</Text>
             </View>
          )}
          {favoriteQuotes.map((q) => (
            <CardHome
              key={`quote-${q.id}`}
              title={q.author}
              description={`"${q.quote}"`}
              isFavorited={true}
              onFavorite={() => toggleFavoriteQuote(q)}
            />
          ))}
        </ScrollView>
      ) : (
        /* EMPTY STATE UI - MATCHING THE IMAGE EXACTLY */
        <View style={styles.emptyContainer}>
          <View style={styles.emptyGlowBackground} />
          
          <View style={styles.floatingStarBox}>
            <Ionicons name="star" size={26} color="#4A90E2" />
          </View>
          
          <Text style={styles.emptyTitle}>Belum ada Favorit</Text>
          <Text style={styles.emptySubtitle}>
            Catatan yang Anda tandai sebagai{'\n'}favorit akan muncul di sini.
          </Text>

          <TouchableOpacity 
            style={styles.actionBtn} 
            activeOpacity={0.8}
            onPress={() => router.push('/(tabs)')}
          >
            <Text style={styles.actionBtnText}>Mulai Menandai</Text>
          </TouchableOpacity>
        </View>
      )}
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
    backgroundColor: 'transparent',
    zIndex: 10,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1C1C2E',
  },
  avatarWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1C1C2E',
    letterSpacing: 0.5,
  },

  // EMPTY STATE STYLES
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyGlowBackground: {
    position: 'absolute',
    top: '25%',
    width: 250,
    height: 250,
    backgroundColor: '#E8F1FC',
    borderRadius: 125,
    opacity: 0.6,
    transform: [{ scaleX: 1.5 }, { scaleY: 1.2 }],
    filter: 'blur(40px)', // subtle glow map illusion
  },
  floatingStarBox: {
    width: 64,
    height: 64,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1968CB',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    transform: [{ rotate: '12deg' }, { translateX: 30 }, { translateY: -40 }],
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1C1C2E',
    marginBottom: 12,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 40,
  },
  actionBtn: {
    backgroundColor: '#3B82F6',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 30,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
})
