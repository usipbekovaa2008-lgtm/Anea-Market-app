import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

// Figma: order accepted — жасыл дөңгелек, ақ белгі және айналасындағы конфетти (269×240)
export function OrderAcceptedIllustration({ width = 269 }: { width?: number }) {
  return (
    <Svg width={width} height={(width * 240) / 270} viewBox="0 0 270 240">
      <Path d="M230 48c12-2 10-18 20-24s16-2 18-12" stroke="#F3603F" strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M219 197c12 4 18 13 16 24" stroke="#F7B23B" strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path
        d="M2 174c18-6 34-12 42-24 6-9-4-15-8-6-4 10 8 16 18 12 6-3 10-6 12-9"
        stroke="#6E89FA"
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
      <Circle cx={158} cy={116} r={79} fill="#53B175" />
      <Circle cx={158} cy={116} r={69} stroke="rgba(255,255,255,0.7)" strokeWidth={2} fill="none" />
      <Path d="M130 118l19 19 38-40" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx={131.5} cy={8.5} r={8.5} fill="#53B175" />
      <Circle cx={155.5} cy={22.5} r={4.5} fill="#F3603F" />
      <Circle cx={58.5} cy={86.5} r={7} stroke="#F7B23B" strokeWidth={1} fill="none" />
      <Circle cx={251.5} cy={112.5} r={7} stroke="#C05EFD" strokeWidth={1} fill="none" />
      <Circle cx={76.5} cy={207.5} r={8} stroke="#53B175" strokeWidth={1} fill="none" />
      <Circle cx={157} cy={224} r={4} fill="#53B175" />
      <Circle cx={180.5} cy={232.5} r={7.5} fill="#637BFE" />
    </Svg>
  );
}

// Figma: Checkout → Payment — кішкентай банк картасы белгісі (22×16)
export function CardIcon() {
  return (
    <Svg width={22} height={16} viewBox="0 0 22 16">
      <Rect width={22} height={16} rx={2} fill="#5383EC" />
      <Circle cx={9} cy={8} r={4} fill="#EB001B" />
      <Circle cx={13} cy={8} r={4} fill="#F79E1B" fillOpacity={0.9} />
    </Svg>
  );
}
