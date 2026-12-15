import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import type { Cafe } from '../types';
import { colors, radius, space } from '../theme';

interface CafeCardProps {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
  style?: ViewStyle;
}

const AVATAR_PALETTE = ['#B45309', '#0F766E', '#1D4ED8', '#BE123C', '#6D28D9', '#C2410C'];

export default function CafeCard({ cafe, liked, onToggleLike, style }: CafeCardProps) {
  const index = Math.max(0, Number(cafe.id) - 1);
  const avatarBg = cafe.avatarColor ?? AVATAR_PALETTE[index % AVATAR_PALETTE.length];
  const initial = cafe.name.trim().charAt(0).toUpperCase();

  return (
    <View style={[styles.card, liked && styles.cardLiked, style]}>
      <View style={[styles.avatar, { backgroundColor: avatarBg }]}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {cafe.name}
        </Text>
        <Text style={styles.address} numberOfLines={1}>
          {cafe.address}
        </Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>★ {cafe.rating.toFixed(1)}</Text>
        </View>
      </View>

      <Pressable onPress={onToggleLike} hitSlop={8}>
        <Text style={[styles.heart, liked && styles.heartLiked]}>
          {liked ? '♥' : '♡'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    gap: space.md,
  },
  cardLiked: {
    backgroundColor: colors.cardLiked,
    borderColor: colors.cardLikedBorder,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.card,
    fontSize: 20,
    fontWeight: '700',
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.ink,
  },
  address: {
    marginTop: space.xs,
    fontSize: 13,
    color: colors.muted,
  },
  badge: {
    alignSelf: 'flex-start',
    marginTop: space.sm,
    paddingHorizontal: space.sm,
    paddingVertical: 3,
    borderRadius: radius.sm,
    backgroundColor: colors.starBg,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.star,
  },
  heart: {
    fontSize: 24,
    paddingLeft: space.xs,
    color: colors.muted,
  },
  heartLiked: {
    color: colors.accent,
  },
});