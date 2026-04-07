import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'

interface FeaturedCardProps {
  badge?: string
  quote: string
  author: string
  onPress?: () => void
  style?: ViewStyle
}

const FeaturedCard: React.FC<FeaturedCardProps> = ({
  badge = 'FEATURED QUOTE',
  quote,
  author,
  onPress,
  style,
}) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.88} style={style}>
      <LinearGradient
        colors={['#2563EB', '#1749B1']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        {/* Badge */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>

       

        {/* Author */}
        <Text style={styles.author}>— {author}</Text>
         {/* Quote */}
        <Text style={styles.quote}>"{quote}"</Text>
      </LinearGradient>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 20,
    height: 180,
    width: '90%',
    alignSelf: 'center',
    paddingBottom: 24,
    shadowColor: '#1749B1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.20)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginBottom: 16,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.8,
  },
  quote: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 25,
    marginBottom: 16,
  },
  author: {
    fontSize: 15,
    fontWeight: '400',
    color: 'rgba(255,255,255,0.75)',
    marginBottom: 5,
  },
})

export default FeaturedCard
