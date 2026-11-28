import React from 'react';
import Svg, { Path } from 'react-native-svg';

type Props = {
  size?: number; // биіктігі
  color?: string; // ақ нұсқа үшін (Splash, Onboarding)
};

// Figma: nectar сәбіз белгісі. color берілмесе — қызғылт сары сәбіз, жасыл жапырақ (Login)
export default function CarrotLogo({ size = 56, color }: Props) {
  const body = color ?? '#F3603F';
  const leaf = color ?? '#53B175';
  return (
    <Svg width={(size * 48) / 56} height={size} viewBox="0 0 48 56">
      {/* жапырақтар */}
      <Path
        d="M30.5 2.5c3.6 1 5.3 4.3 4.6 8.5 3.8-1.5 7.5-.8 9.9 2.3-3.4 2.4-7.3 3-10.9 1.9 2.2 3.1 2.3 6.6.3 9.4-2.8-1.8-4.4-4.9-4.6-8.5-1.9 1.3-4 1.6-6 .9 1-2.3 3-3.8 5.4-4.4-1.6-3.2-1-6.9 1.3-9.6z"
        fill={leaf}
      />
      {/* сәбіздің денесі */}
      <Path
        d="M26.6 17.8c3.6-1.6 7.8.2 9.4 3.8 1.2 2.7.6 5.7-1.3 7.8L8.6 53.6c-1.6 1.4-4 .4-4.1-1.7-.1-1 .2-2 .8-2.8L21.3 22c1.1-1.9 3-3.4 5.3-4.2z"
        fill={body}
      />
      {/* сәбіздегі сызықтар */}
      <Path
        d="M19.8 30.5l4.6 2.6M15.4 38.3l4.2 2.4M24.6 23.5l3.4 2"
        stroke={color ? 'rgba(83,177,117,0.9)' : 'rgba(255,255,255,0.55)'}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}
