import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  Image,
  ImageSourcePropType,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'

interface CardHomeProps {
  type?: 'featured' | 'compact'
  category?: string
  title?: string
  description?: string
  date?: string
  image?: ImageSourcePropType
  thumbnail?: any
  author?: string
  isFavorited?: boolean
  onFavorite?: (val: boolean) => void
  onPress?: () => void
  style?: ViewStyle
}

const CardHome: React.FC<CardHomeProps> = ({
  type = 'compact',
  category,
  title,
  description,
  date,
  image,
  thumbnail,
  author,
  isFavorited = false,
  onFavorite,
  onPress,
  style,
}) => {
  const [favorited, setFavorited] = useState(isFavorited)

  React.useEffect(() => {
    setFavorited(isFavorited)
  }, [isFavorited])

  const handleFavorite = () => {
    const next = !favorited
    setFavorited(next)
    onFavorite?.(next)
  }
  if (type === 'featured') {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.88}
        style={[styles.card, styles.featuredCard, style]}
      >
        {/* Top row: badge + date + bookmark */}
        <View style={styles.topRow}>
          {category && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{category.toUpperCase()}</Text>
            </View>
          )}
          <View style={[styles.topRowRight, { marginLeft: 'auto' }]}>
            {date && <Text style={styles.featuredDate}>{date}</Text>}
            <TouchableOpacity onPress={handleFavorite} activeOpacity={0.7} style={styles.bookmarkBtn}>
              <Ionicons
                name={favorited ? 'bookmark' : 'bookmark-outline'}
                size={20}
                color={favorited ? '#1968CB' : '#9E9E9E'}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.featuredTitle} numberOfLines={2}>
          {title}
        </Text>

        {/* Description */}
        <Text style={styles.featuredDesc} numberOfLines={3}>
          {description}
        </Text>

        {/* Author row */}
        {(image || author) && (
          <View style={styles.authorRow}>
            {image && (
              <Image source={image} style={styles.authorAvatar} />
            )}
            {author && (
              <Text style={styles.authorName}>{author}</Text>
            )}
          </View>
        )}
      </TouchableOpacity>
    )
  }

  // type === 'compact'
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.88}
      style={[styles.card, styles.compactCard, style]}
    >
      {/* Category label (jika ada) */}
      {category && (
        <Text style={styles.compactCategory}>{category.toUpperCase()}</Text>
      )}

      {/* Title + Bookmark dalam satu row */}
      <View style={styles.titleRow}>
        <Text style={[styles.compactTitle, { flex: 1 }]} numberOfLines={2}>
          {title}
        </Text>
        <TouchableOpacity
          onPress={handleFavorite}
          activeOpacity={0.7}
          style={styles.bookmarkBtn}
        >
          <Ionicons
            name={favorited ? 'bookmark' : 'bookmark-outline'}
            size={18}
            color={favorited ? '#1968CB' : '#9E9E9E'}
          />
        </TouchableOpacity>
      </View>

      {/* Tampilkan Thumbnail Gambar Jika Ada */}
      {thumbnail && (
        <Image
          source={thumbnail}
          style={styles.thumbnailImage}
          resizeMode="cover"
        />
      )}

      {/* Description */}
      <Text style={styles.compactDesc} numberOfLines={2}>
        {description}
      </Text>

      {/* Date at bottom */}
      {(image || author) ? (
        <View style={styles.compactBottom}>
          <View style={styles.authorRow}>
            {image && (
              <Image source={image} style={styles.authorAvatar} />
            )}
            {author && (
              <Text style={styles.authorName}>{author}</Text>
            )}
          </View>
          {date && <Text style={styles.compactDate}>{date}</Text>}
        </View>
      ) : (
        date ? <Text style={styles.compactDate}>{date}</Text> : null
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    width: '90%',
    alignSelf: 'center',
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 14,
  },

  // ── FEATURED ──
  featuredCard: {
    // same base, could differ later
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  topRowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bookmarkBtn: {
    padding: 2,
  },
  compactTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  badge: {
    backgroundColor: '#EAF0FF',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1968CB',
    letterSpacing: 0.8,
  },
  featuredDate: {
    fontSize: 12,
    color: '#9E9E9E',
    fontWeight: '400',
  },
  featuredTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1C2E',
    marginBottom: 8,
    lineHeight: 28,
  },
  featuredDesc: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 21,
  },

  // ── COMPACT ──
  compactCard: {
    padding: 16,
    height: 'auto',
    marginBottom: 16,
  },
  thumbnailImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginTop: 10,
    marginBottom: 6,
  },
  compactCategory: {
    fontSize: 10,
    fontWeight: '600',
    color: '#9E9E9E',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  compactTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1C1C2E',
    marginBottom: 6,
    lineHeight: 24,
  },
  compactDesc: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 19,
    marginBottom: 12,
  },
  compactDate: {
    fontSize: 12,
    color: '#9E9E9E',
    fontWeight: '400',
  },

  // ── AUTHOR ──
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  authorAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
  },
  authorName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
  },
  compactBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
})

export default CardHome
