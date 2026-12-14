import { Image } from 'react-native';

/** Vast kroon-icoon voor Premium, overal waar eerder de 👑-emoji stond. */
export function PremiumCrownIcon({ size = 16 }: { size?: number }) {
  return (
    <Image
      source={require('@/assets/images/premium-crown.png')}
      resizeMode="cover"
      style={{ width: size, height: size, borderRadius: size / 4 }}
    />
  );
}
