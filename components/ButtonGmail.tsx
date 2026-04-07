import React from 'react'
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Image,
  ViewStyle,
} from 'react-native'

interface ButtonGmailProps {
  onPress?: () => void
  style?: ViewStyle
}

const ButtonGmail: React.FC<ButtonGmailProps> = ({ onPress, style }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.button, style]}
    >
      <Image
        source={require('@/assets/images/google.png')}
        style={styles.icon}
        resizeMode="contain"
      />
      <Text style={styles.text}>Google Account</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 28,
    width: 300,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    marginTop: 12,
  },
  icon: {
    width: 22,
    height: 22,
    marginRight: 12,
  },
  text: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1C1C2E',
    letterSpacing: 0.3,
  },
})

export default ButtonGmail
