import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { Ionicons } from '@expo/vector-icons'
import ButtonAwal from '@/components/ButtonAwal'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Fonts } from '@/constants/theme'
import TextInput from '@/components/TextInput'
import ButtonGmail from '@/components/ButtonGmail'
import { router } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Alert } from 'react-native'

export default function RegisterScreen() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleRegister = async () => {
    // 1. Validasi Input tidak boleh kosong
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert('Gagal', 'Semua kolom harus diisi.')
      return
    }
    // 2. Email harus mengandung '@'
    if (!email.includes('@')) {
      Alert.alert('Gagal', 'Format email tidak valid.')
      return
    }
    // 3. Password minimal 3 karakter
    if (password.length < 3) {
      Alert.alert('Gagal', 'Password minimal 3 karakter.')
      return
    }
    // 4. Confirm password harus sama
    if (password !== confirmPassword) {
      Alert.alert('Gagal', 'Konfirmasi password tidak cocok.')
      return
    }

    try {
      // Simpan kredensial
      const userData = {
        name: name,
        email: email.toLowerCase(),
        password: password,
        profilePic: null, // akan dipakai di profil / edit profil
      }

      await AsyncStorage.setItem('@auth_user', JSON.stringify(userData))
      Alert.alert('Sukses', 'Akun berhasil dibuat!', [
        { text: 'Lanjut Login', onPress: () => router.replace('/Login') }
      ])
    } catch (e) {
      Alert.alert('Error', 'Gagal mendaftar. Silakan coba lagi.')
    }
  }

  return (
    <SafeAreaView style={{ backgroundColor: 'white', flex: 1 }}>
      <View style={{ padding: 20, alignItems: 'center' }}>
        <Text style={{ fontSize: 25, fontWeight: 700, fontFamily: Fonts.rounded }}>
          SmartNote
        </Text>
        <Text style={{ marginTop: 30, fontSize: 30, fontWeight: 600, fontFamily: Fonts.rounded }}>
          Create Account
        </Text>
        <Text style={{ marginTop: 10, fontSize: 15, fontWeight: 400 }}>
          Begin Your Journey in The Digital Atelier
        </Text>
      </View>
      {/* TEXTINPUT  */}
      <View style={{ padding: 25 }}>
        <View>
          <Text style={{ fontSize: 11, fontWeight: 700, color: '#9E9E9E', letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 10 }}>NAMA</Text>
          <TextInput
            placeholder='Alex Rivera'
            placeholderTextColor={'#9E9E9E'}
            icon={<Ionicons name='person-outline' size={18} color={'#9E9E9E'} />}
            value={name}
            onChangeText={setName}
          />
        </View>
        <View style={{ marginTop: 15 }}>
          <Text style={{ fontSize: 11, fontWeight: '700', color: '#9E9E9E', letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 10 }}>EMAIL</Text>
          <TextInput
            placeholder='Alexrivera@gmail.com'
            placeholderTextColor={'#9E9E9E'}
            keyboardType="email-address"
            autoCapitalize="none"
            icon={<Ionicons name='mail-outline' size={18} color={'#9E9E9E'} />}
            value={email}
            onChangeText={setEmail}
          />
        </View>
        <View style={{ marginTop: 15 }}>
          <Text style={{ fontSize: 11, fontWeight: '700', color: '#9E9E9E', letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 10 }}>PASSWORD</Text>
          <TextInput
            placeholder='••••••••••'
            placeholderTextColor={'#9E9E9E'}
            icon={<Ionicons name='lock-closed-outline' size={18} color={'#9E9E9E'} />}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
            rightIcon={
              <Ionicons
                name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                size={18}
                color={'#9E9E9E'}
              />
            }
            onRightIconPress={() => setShowPassword(!showPassword)}
          />
        </View>
        <View style={{ marginTop: 15 }}>
          <Text style={{ fontSize: 11, fontWeight: '700', color: '#9E9E9E', letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 10 }}>CONFIRM</Text>
          <TextInput
            placeholder='••••••••••'
            placeholderTextColor={'#9E9E9E'}
            icon={<Ionicons name='shield-checkmark-outline' size={18} color={'#9E9E9E'} />}
            secureTextEntry={!showConfirmPassword}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            rightIcon={
              <Ionicons
                name={showConfirmPassword ? 'eye-outline' : 'eye-off-outline'}
                size={18}
                color={'#9E9E9E'}
              />
            }
            onRightIconPress={() => setShowConfirmPassword(!showConfirmPassword)}
          />
        </View>

        <View style={{ marginTop: 25, alignItems: 'center' }}>
          <ButtonAwal title='Register' onPress={handleRegister} />
          <Text style={{ marginTop: 10, fontSize: 13, fontWeight: 500 }}>
            OR REGISTER WITH
          </Text>
          <ButtonGmail  />
        </View>
             
        <View style={{ marginTop: 10, flexDirection: 'row', justifyContent: 'center' }}>
          <Text style={{ fontSize: 13, fontWeight: '400' }}>
            Already have an account?{' '}
          </Text>
          <TouchableOpacity onPress={() => router.push('/Login')}>
            <Text style={{ fontSize: 13, fontWeight: '600', color: '#1968CB' }}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}