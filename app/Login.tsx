import { View, Text, TouchableOpacity, Image } from 'react-native'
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

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Gagal', 'Email dan password tidak boleh kosong.')
      return
    }

    try {
      const storedUserSchema = await AsyncStorage.getItem('@auth_user')
      if (storedUserSchema) {
        const user = JSON.parse(storedUserSchema)
        if (user.email === email.toLowerCase() && user.password === password) {
          // Sukses login
          router.replace('/(tabs)')
        } else {
          Alert.alert('Gagal', 'Email atau password salah.')
        }
      } else {
        Alert.alert('Gagal', 'Akun tidak ditemukan. Silakan Register dulu.')
      }
    } catch (e) {
      Alert.alert('Error', 'Terjadi kesalahan saat login.')
    }
  }

  return (
    <SafeAreaView style={{ backgroundColor: 'white', flex: 1 }}>
      <View style={{ padding: 20, alignItems: 'center', marginTop: 50 }}>
        <Image
          source={require('@/assets/images/icontol.png')}
          style={{ width: 30, height: 40 }}
        />
        <Text style={{ marginTop: 30, fontSize: 35, fontWeight: '900', fontFamily: Fonts.rounded }}>
          SmartNote
        </Text>
        <Text style={{ marginTop: 10, fontSize: 15, fontWeight: '600' }}>
          Your thoughts, refined and organized.
        </Text>
      </View>

      <View style={{ padding: 25 }}>
        <View>
          <Text style={{ fontSize: 11, fontWeight: '700', color: '#9E9E9E', letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 10 }}>EMAIL</Text>
          <TextInput
            placeholder='Alexrivera@gmail.com'
            placeholderTextColor={'#9E9E9E'}
            keyboardType='email-address'
            autoCapitalize='none'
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

        <View style={{ marginTop: 25, alignItems: 'center' }}>
          <ButtonAwal title='Login' onPress={handleLogin} />
          <Text style={{ marginTop: 10, fontSize: 13, fontWeight: '500' }}>
            OR LOGIN WITH
          </Text>
          <ButtonGmail />
        </View>

        <View style={{ marginTop: 10, flexDirection: 'row', justifyContent: 'center' }}>
          <Text style={{ fontSize: 13, fontWeight: '400' }}>
            Don't have an account?{' '}
          </Text>
          <TouchableOpacity onPress={() => router.replace('/Register')}>
            <Text style={{ fontSize: 13, fontWeight: '600', color: '#1968CB' }}>Register</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}