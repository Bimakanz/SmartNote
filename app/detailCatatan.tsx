import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { router, useLocalSearchParams } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Image } from 'expo-image'

export default function DetailCatatanScreen() {
  const { id } = useLocalSearchParams()
  const [note, setNote] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const storedNotes = await AsyncStorage.getItem('@my_notes')
        if (storedNotes) {
          const notes: any[] = JSON.parse(storedNotes)
          const found = notes.find((n) => n.id === id)
          setNote(found || null)
        }
      } catch (e) {
        console.error('Failed to load detail note', e)
      } finally {
        setLoading(false)
      }
    }
    fetchNote()
  }, [id])

  const handleDelete = () => {
    Alert.alert(
      'Hapus Catatan',
      'Apakah kamu yakin ingin menghapus catatan ini?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            try {
              const storedNotes = await AsyncStorage.getItem('@my_notes')
              if (storedNotes) {
                const notes: any[] = JSON.parse(storedNotes)
                const updatedNotes = notes.filter((n) => n.id !== id)
                await AsyncStorage.setItem('@my_notes', JSON.stringify(updatedNotes))
                router.back()
              }
            } catch (e) {
              console.error('Failed to delete note', e)
              Alert.alert('Error', 'Gagal menghapus catatan.')
            }
          },
        },
      ]
    )
  }

  const handleEdit = () => {
    router.push({ pathname: '/catat', params: { editId: id } })
  }

  const showOptionsMenu = () => {
    Alert.alert('Opsi Catatan', 'Pilih aksi yang ingin dilakukan', [
      { text: 'Edit', onPress: handleEdit },
      { text: 'Hapus', onPress: handleDelete, style: 'destructive' },
      { text: 'Batal', style: 'cancel' },
    ])
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#1968CB" />
      </SafeAreaView>
    )
  }

  if (!note) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Ionicons name="document-outline" size={60} color="#D1D5DB" />
        <Text style={styles.errorText}>Catatan tidak ditemukan!</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>Kembali</Text>
        </TouchableOpacity>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
          <Ionicons name="arrow-back" size={24} color="#1C1C2E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail Catatan</Text>
        <TouchableOpacity style={styles.headerBtnRight} onPress={showOptionsMenu}>
          <Ionicons name="ellipsis-vertical" size={20} color="#1C1C2E" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* JUDUL */}
        <Text style={styles.title}>{note.title}</Text>
        
        {/* PILLS ROW (META DATA) */}
        <View style={styles.pillsRow}>
          <View style={styles.pill}>
            <Ionicons name="calendar-outline" size={14} color="#1968CB" />
            <Text style={styles.pillText}>{note.date}</Text>
          </View>
          <View style={styles.pill}>
            <Ionicons name="pricetag-outline" size={14} color="#1968CB" />
            <Text style={styles.pillText}>{note.tag}</Text>
          </View>
        </View>

        {/* GAMBAR (Di Atas Paragraf) */}
        {note.imageUri && (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: note.imageUri }}
              style={styles.image}
              contentFit="cover"
            />
          </View>
        )}

        {/* PARAGRAF / ISI CATATAN */}
        <Text style={styles.body}>{note.body}</Text>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  centerContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  errorText: {
    fontSize: 16,
    color: '#4B5563',
    fontWeight: '500',
  },
  backBtn: {
    marginTop: 10,
    backgroundColor: '#EAF0FF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  backBtnText: {
    color: '#1968CB',
    fontWeight: '600',
    fontSize: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F7F8FA',
  },
  headerBtn: {
    padding: 8,
    marginLeft: -8,
  },
  headerBtnRight: {
    padding: 8,
    marginRight: -8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1C2E',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1C1C2E',
    marginBottom: 16,
    lineHeight: 34,
  },
  pillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 26,
    gap: 10,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  pillText: {
    fontSize: 12,
    color: '#4B5563',
    fontWeight: '500',
  },
  imageContainer: {
    width: '100%',
    height: 220,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 24,
    backgroundColor: '#F3F4F6',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  body: {
    fontSize: 16,
    color: '#4B5563',
    lineHeight: 28,
  },
})
