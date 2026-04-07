import React, { useEffect, useRef, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Modal,
  Pressable,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { BlurView } from 'expo-blur'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Image } from 'expo-image'
import { router } from 'expo-router'

const { width } = Dimensions.get('window')
const DRAWER_WIDTH = width * 0.72

interface MenuItem {
  id: string
  label: string
  icon: keyof typeof Ionicons.glyphMap
}

const menuItems: MenuItem[] = [
  { id: 'notes',     label: 'All Notes', icon: 'document-text-outline' },
  { id: 'favorites', label: 'Favorites', icon: 'star-outline'           },
  { id: 'archive',   label: 'Archive',   icon: 'archive-outline'        },
  { id: 'trash',     label: 'Trash',     icon: 'trash-outline'          },
]

interface DrawerMenuProps {
  visible: boolean
  onClose: () => void
  activeItem?: string
  onSelectItem?: (id: string) => void
}

const DrawerMenu: React.FC<DrawerMenuProps> = ({
  visible,
  onClose,
  activeItem = 'notes',
  onSelectItem,
}) => {
  const [slideAnim] = useState(new Animated.Value(-DRAWER_WIDTH))
  const [overlayAnim] = useState(new Animated.Value(0))
  const [modalVisible, setModalVisible] = useState(false)
  const insets = useSafeAreaInsets()

  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    if (visible) {
      // Ambil data user secara real-time pas laci dibuka
      const loadUser = async () => {
        try {
          const storedUser = await AsyncStorage.getItem('@auth_user')
          if (storedUser) {
            setUser(JSON.parse(storedUser))
          }
        } catch (e) {
          console.error('Failed to load user in drawer', e)
        }
      }
      loadUser()

      // Tampilkan Modal dulu, BARU animasi masuk
      setModalVisible(true)
      slideAnim.setValue(-DRAWER_WIDTH)
      overlayAnim.setValue(0)
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
          bounciness: 0,
          speed: 20,
        }),
        Animated.timing(overlayAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start()
    } else {
      // Animasi keluar DULU, baru sembunyikan Modal
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -DRAWER_WIDTH,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.timing(overlayAnim, {
          toValue: 0,
          duration: 220,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setModalVisible(false)
      })
    }
  }, [visible])

  return (
    <Modal transparent visible={modalVisible} animationType="none" onRequestClose={onClose}>
      {/* Overlay */}
      <Animated.View style={[styles.overlay, { opacity: overlayAnim }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      </Animated.View>

      {/* Drawer */}
      <Animated.View
        style={[
          styles.drawer,
          { transform: [{ translateX: slideAnim }], paddingTop: insets.top + 16 },
        ]}
      >
        {/* Blur Effect Background */}
        <BlurView intensity={55} tint="light" style={StyleSheet.absoluteFill} />

        {/* Profile */}
        <View style={styles.profile}>
          <View style={styles.profileAvatarWrap}>
            {user?.profilePic ? (
              <Image
                source={{ uri: user.profilePic }}
                style={styles.profileAvatar}
                contentFit="cover"
              />
            ) : (
              <View style={[styles.profileAvatar, { backgroundColor: '#1968CB', alignItems: 'center', justifyContent: 'center' }]}>
                <Text style={{ fontSize: 24, color: '#FFF', fontWeight: '700' }}>
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
                </Text>
              </View>
            )}
          </View>
          <Text style={styles.profileName}>{user?.name || 'Alex Rivera'}</Text>
          <View style={styles.profileEmailRow}>
            <Text style={styles.profileEmail}>{user?.email || 'alex.rivera@smartnote.ai'}</Text>
            <Ionicons name="checkmark-circle" size={14} color="#1968CB" style={{ marginLeft: 4 }} />
          </View>
          <View style={styles.premiumBadge}>
            <Text style={styles.premiumText}>PREMIUM MEMBER</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Menu items */}
        <View style={styles.menuList}>
          {menuItems.map((item) => {
            const isActive = activeItem === item.id
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.menuItem, isActive && styles.menuItemActive]}
                activeOpacity={0.75}
                onPress={() => {
                  onSelectItem?.(item.id)
                  onClose()
                }}
              >
                <Ionicons
                  name={isActive
                    ? (item.icon.replace('-outline', '') as any)
                    : item.icon}
                  size={20}
                  color={isActive ? '#1968CB' : '#6B7280'}
                  style={{ marginRight: 14 }}
                />
                <Text style={[styles.menuLabel, isActive && styles.menuLabelActive]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            )
          })}
          {/* Settings */}
          <TouchableOpacity 
            style={[styles.menuItem, { marginTop: 8 }]} 
            activeOpacity={0.75}
            onPress={() => {
              onClose()
              router.push('/settings')
            }}
          >
            <Ionicons name="settings-outline" size={20} color="#6B7280" style={{ marginRight: 14 }} />
            <Text style={styles.menuLabel}>Settings</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom branding */}
        <Text style={styles.brandText}>SmartNote</Text>
      </Animated.View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  drawer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: DRAWER_WIDTH,
    backgroundColor: 'rgba(255,255,255,0.3)', // Jauh lebih translucent
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    borderTopRightRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
    elevation: 12,
  },

  // Profile
  profile: {
    paddingHorizontal: 22,
    paddingBottom: 20,
  },
  profileAvatarWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    marginBottom: 12,
  },
  profileAvatar: {
    width: 56,
    height: 56,
  },
  profileName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1C1C2E',
    marginBottom: 3,
  },
  profileEmailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  profileEmail: {
    fontSize: 12,
    color: '#6B7280',
  },
  premiumBadge: {
    alignSelf: 'flex-start',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  premiumText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#007aff',
    letterSpacing: 0.8,
  },

  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginHorizontal: 22,
    marginBottom: 12,
  },

  // Menu
  menuList: {
    flex: 1,
    paddingHorizontal: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginBottom: 2,
  },
  menuItemActive: {
    backgroundColor: '#EAF0FF',
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: '#6B7280',
  },
  menuLabelActive: {
    color: '#1968CB',
    fontWeight: '600',
  },

  // Bottom
  bottomBrand: {
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  brandText: {
    fontSize: 15,
    fontWeight: '700',
    textAlign:'center',
    marginBottom:10,
    color: '#1968CB',
  },
})

export default DrawerMenu
