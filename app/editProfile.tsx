import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import * as ImagePicker from 'expo-image-picker'
import { Image } from 'expo-image'

export default function EditProfileScreen() {
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [profilePic, setProfilePic] = useState<string | null>(null)
  const [userEmail, setUserEmail] = useState('') // untuk display, tidak diubah

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('@auth_user')
        if (storedUser) {
          const user = JSON.parse(storedUser)
          setName(user.name || '')
          setPassword(user.password || '')
          setProfilePic(user.profilePic || null)
          setUserEmail(user.email || '')
        }
      } catch (e) {
        console.error('Failed to load user info', e)
      }
    }
    loadUser()
  }, [])

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1], // Crop rasio persegi 1:1 biar cocok untuk avatar bundar
      quality: 0.8,
    })

    if (!result.canceled) {
      setProfilePic(result.assets[0].uri)
    }
  }

  const handleSave = async () => {
    if (!name.trim() || !password) {
      Alert.alert('Gagal', 'Nama dan Password tidak boleh kosong!')
      return
    }
    if (password.length < 3) {
      Alert.alert('Gagal', 'Password minimal 3 karakter.')
      return
    }

    try {
      const updatedUser = {
        name,
        password,
        profilePic,
        email: userEmail,
      }
      await AsyncStorage.setItem('@auth_user', JSON.stringify(updatedUser))
      Alert.alert('Berhasil', 'Profil berhasil diperbarui.', [
        { text: 'OK', onPress: () => router.back() }
      ])
    } catch (e) {
      console.error('Failed to update profile', e)
      Alert.alert('Error', 'Gagal menyimpan perubahan.')
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
            <Ionicons name="arrow-back" size={24} color="#1C1C2E" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Profil</Text>
          <View style={styles.headerBtnRight} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* UBAH FOTO PROFIL */}
          <View style={styles.avatarSection}>
            <TouchableOpacity onPress={pickImage} style={styles.avatarWrapper} activeOpacity={0.8}>
              {profilePic ? (
                <Image source={{ uri: profilePic }} style={styles.avatar} contentFit="cover" />
              ) : (
                <View style={[styles.avatar, { backgroundColor: '#1968CB', alignItems: 'center', justifyContent: 'center' }]}>
                  <Text style={{ fontSize: 40, color: '#FFF', fontWeight: '700' }}>
                    {name ? name.charAt(0).toUpperCase() : 'A'}
                  </Text>
                </View>
              )}
              <View style={styles.avatarCamOverlay}>
                <Ionicons name="camera" size={24} color="#FFF" />
              </View>
            </TouchableOpacity>
            <Text style={styles.avatarSubtext}>Tekan untuk mengubah foto profil</Text>
          </View>

          {/* FORM NAMA */}
          <Text style={styles.label}>NAMA PENGGUNA</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Masukkan Nama Anda"
            placeholderTextColor="#9E9E9E"
          />

          {/* FORM PASSWORD */}
          <Text style={styles.label}>UBAH PASSWORD</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Masukkan Password Baru"
            placeholderTextColor="#9E9E9E"
            secureTextEntry // Menyembunyikan password
          />

          <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.8}>
            <Text style={styles.saveBtnText}>Simpan Perubahan</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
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
    width: 40,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1C2E',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 60,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  avatarWrapper: {
    position: 'relative',
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarCamOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 36,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarSubtext: {
    marginTop: 12,
    fontSize: 13,
    color: '#9E9E9E',
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9E9E9E',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1C1C2E',
    marginBottom: 24,
  },
  saveBtn: {
    backgroundColor: '#1968CB',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  saveBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
})
