import React from 'react';
import Svg, { Path, Circle, Ellipse } from 'react-native-svg';

// Figma: Select Location — бүктелген карта және көк белгі (224×170)
export default function MapIllustration({ width = 224 }: { width?: number }) {
  const height = (width * 170) / 224;
  return (
    <Svg width={width} height={height} viewBox="0 0 224 170">
      {/* картаның көлеңкесі */}
      <Ellipse cx="118" cy="156" rx="96" ry="10" fill="#E8E8E8" />

      {/* бүктелген карта: үш бөлік */}
      <Path d="M18 88 L70 70 L100 150 L44 168 Z" fill="#A8D5B9" />
      <Path d="M70 70 L132 92 L166 166 L100 150 Z" fill="#F4E3C6" />
      <Path d="M132 92 L186 74 L218 148 L166 166 Z" fill="#B7DFF5" />

      {/* жолдар */}
      <Path d="M30 112 L84 100 L120 124 L190 106" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" />
      <Path d="M58 158 L92 112 L150 140 L204 128" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* бүктеме көлеңкелері */}
      <Path d="M70 70 L100 150 L106 148 L76 72 Z" fill="rgba(0,0,0,0.07)" />
      <Path d="M132 92 L166 166 L172 164 L138 90 Z" fill="rgba(0,0,0,0.07)" />

      {/* көк белгі */}
      <Path
        d="M112 6c-17.7 0-32 14.1-32 31.6 0 23.7 32 58.4 32 58.4s32-34.7 32-58.4C144 20.1 129.7 6 112 6z"
        fill="#5383EC"
      />
      <Path
        d="M112 6c-17.7 0-32 14.1-32 31.6 0 6.1 2.1 12.8 5.4 19.4C88 38.7 99.3 24 116 20.5c9.4-2 18.1.4 24.8 5.7C135.6 14.3 124.7 6 112 6z"
        fill="#7FA5F5"
      />
      <Circle cx="112" cy="37" r="12" fill="#FFFFFF" />
      <Ellipse cx="112" cy="98" rx="8" ry="3" fill="rgba(0,0,0,0.15)" />
    </Svg>
  );
}
