import type { AppColors, AppRadius, AppSpace } from './types';

// Design tokens shared by every screen — Latte & Caramel palette
export const colors: AppColors = {
  bg: '#F7F3EE',            // Nền kem sữa ấm dịu mắt
  card: '#FFFFFF',          // Nền thẻ quán trắng sạch
  cardLiked: '#FFF3E0',     // Nền thẻ khi đã thả tim (kem cam nhẹ)
  cardLikedBorder: '#D97706', // Viền nổi bật khi đã thả tim
  ink: '#2A1E17',           // Chữ chính nâu cà phê rang đậm
  muted: '#6D5F56',         // Chữ phụ nâu xám
  mute: '#6D5F56',          // Giữ tương thích nếu có chỗ gọi colors.mute
  brand: '#B45309',         // Màu thương hiệu nâu caramel
  accent: '#E11D48',        // Màu nhấn trái tim đỏ hồng
  pillBg: '#FFE4E6',        // Nền badge số tim ở góc trên
  star: '#B45309',          // Chữ sao đánh giá hổ phách đậm
  starBg: '#FEF3C7',        // Nền huy hiệu rating vàng nhạt
  border: '#E6DDD2',        // Viền mảnh đồng bộ tông ấm
};

export const space: AppSpace = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius: AppRadius = {
  sm: 8,
  md: 14,
  card: 20,
  pill: 999,
};