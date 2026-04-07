import CardHome from '@/components/CardHome'
import DrawerMenu from '@/components/DrawerMenu'
import FeaturedCard from '@/components/FeaturedCard'
import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import React, { useEffect, useState, useCallback } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { router, useFocusEffect } from 'expo-router'
import {
  ActivityIndicator,
  Image,
  Platform, ScrollView,
  StyleSheet,
  Text, TouchableOpacity,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

interface Quote {
  id: number
  quote: string
  author: string
}

export default function ExploreScreen() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState('notes')
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [favoriteQuotes, setFavoriteQuotes] = useState<Quote[]>([])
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
          console.error('Failed to load user', e)
        }
      }
      loadUser()
    }, [])
  )

  const fetchQuotes = () => {
    setLoading(true)
    setError(null)
    const randomSkip = Math.floor(Math.random() * 70) * 20
    fetch(`https://dummyjson.com/quotes?limit=20&skip=${randomSkip}`)
      .then((res) => {
        if (!res.ok) throw new Error('API Error')
        return res.json()
      })
      .then((data) => {
        if (data && data.quotes && data.quotes.length > 0) {
          setQuotes(data.quotes)
        } else {
          setError('Data kutipan kosong dari API.')
        }
        setLoading(false)
      })
      .catch((err) => {
        console.error("API error:", err)
        setError('Gagal memuat kutipan karena gangguan jaringan (CORS/Blokir).')
        setLoading(false)
      })
  }

  useEffect(() => {
    // Load favorites from AsyncStorage
    const loadFavorites = async () => {
      try {
        const storedFavs = await AsyncStorage.getItem('@favorite_quotes')
        if (storedFavs) {
          setFavoriteQuotes(JSON.parse(storedFavs))
        }
      } catch (e) {
        console.error('Failed to load favorites', e)
      }
    }
    loadFavorites()

    // Fetch API quotes for the first time
    fetchQuotes()
  }, [])

  const toggleFavorite = async (quote: Quote) => {
    try {
      const isFav = favoriteQuotes.some(f => f.id === quote.id)
      let newFavs: Quote[]

      if (isFav) {
        newFavs = favoriteQuotes.filter(f => f.id !== quote.id)
      } else {
        newFavs = [quote, ...favoriteQuotes]
      }

      setFavoriteQuotes(newFavs)
      await AsyncStorage.setItem('@favorite_quotes', JSON.stringify(newFavs))
    } catch (e) {
      console.error('Failed to save favorite', e)
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Drawer — di luar ScrollView */}
      <DrawerMenu
        visible={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeItem={activeMenu}
        onSelectItem={(id) => {
          if (id === 'favorites') router.push('/favorite')
          else if (id === 'notes') router.push('/(tabs)')
          else setActiveMenu(id)
        }}
      />

      {/* Header — fixed */}
      <View style={styles.header}>
        <TouchableOpacity
          style={[styles.iconBtn, { opacity: drawerOpen ? 0 : 1 }]}
          activeOpacity={0.7}
          onPress={() => setDrawerOpen(true)}
        >
          <Ionicons name="menu" size={22} color="#1C1C2E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Inspirasi Hari ini</Text>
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

        {/* Loading state */}
        {loading && (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#1968CB" />
            <Text style={styles.loadingText}>Memuat kutipan...</Text>
          </View>
        )}

        {/* Error state */}
        {error && activeMenu !== 'favorites' && (
          <View style={styles.errorBox}>
            <Ionicons name="cloud-offline-outline" size={48} color="#E74C3C" />
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryBtn} onPress={fetchQuotes}>
              <Ionicons name="refresh-outline" size={16} color="#FFFFFF" />
              <Text style={styles.retryBtnText}>Coba Lagi</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Mode Explore (Quotes dari API) */}
        <View style={{ flex: 1 }}>
            {/* Card pertama dari API → FeaturedCard */}
            {quotes.length > 0 && (
              <FeaturedCard
                quote={quotes[0].quote}
                author={quotes[0].author}
              />
            )}

            {/* Sisa quotes → CardHome */}
            {quotes.slice(1).map((q, idx) => {
              const isFav = favoriteQuotes.some(f => f.id === q.id)
              return (
                <CardHome
                  key={q.id}
                  title={q.author}
                  description={`"${q.quote}"`}
                  isFavorited={isFav}
                  onFavorite={() => toggleFavorite(q)}
                />
              )
            })}
        </View>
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
  loadingBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
    color: '#9E9E9E',
  },
  errorBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
    paddingHorizontal: 20,
    gap: 12,
  },
  errorText: {
    fontSize: 14,
    color: '#E74C3C',
    textAlign: 'center',
    lineHeight: 20,
  },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1968CB',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 8,
    gap: 8,
  },
  retryBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  emptyText: {
    fontSize: 15,
    color: '#9E9E9E',
    fontWeight: '500',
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
    color: '#1968CB',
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