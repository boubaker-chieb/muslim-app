import React from 'react';
import { Dimensions } from 'react-native';
import Svg, { Circle, Line, Text as SvgText, G } from 'react-native-svg';

import { colors } from '../../constants/theme';

const { width } = Dimensions.get('window');
const compassSize = width * 0.8;
const centerX = compassSize / 2;
const centerY = compassSize / 2;
const radius = compassSize / 2 - 40;

export default function CompassRose({ qiblaBearing }) {
  return (
    <Svg width={compassSize} height={compassSize}>
      {/* Outer circle */}
      <Circle
        cx={centerX}
        cy={centerY}
        r={radius}
        fill="none"
        stroke={colors.border}
        strokeWidth="2"
      />
      
      {/* Inner circles */}
      <Circle
        cx={centerX}
        cy={centerY}
        r={radius * 0.8}
        fill="none"
        stroke={colors.border}
        strokeWidth="1"
        opacity="0.5"
      />
      <Circle
        cx={centerX}
        cy={centerY}
        r={radius * 0.6}
        fill="none"
        stroke={colors.border}
        strokeWidth="1"
        opacity="0.3"
      />

      {/* Direction markers */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => {
        const isCardinal = angle % 90 === 0;
        const startRadius = radius * (isCardinal ? 0.85 : 0.9);
        const endRadius = radius;
        
        const startX = centerX + startRadius * Math.sin(angle * Math.PI / 180);
        const startY = centerY - startRadius * Math.cos(angle * Math.PI / 180);
        const endX = centerX + endRadius * Math.sin(angle * Math.PI / 180);
        const endY = centerY - endRadius * Math.cos(angle * Math.PI / 180);

        return (
          <Line
            key={angle}
            x1={startX}
            y1={startY}
            x2={endX}
            y2={endY}
            stroke={colors.textSecondary}
            strokeWidth={isCardinal ? "3" : "1"}
          />
        );
      })}

      {/* Cardinal directions */}
      <SvgText
        x={centerX}
        y={centerY - radius * 0.7}
        textAnchor="middle"
        fontSize="18"
        fontWeight="bold"
        fill={colors.text}
      >
        ش
      </SvgText>
      <SvgText
        x={centerX + radius * 0.7}
        y={centerY + 6}
        textAnchor="middle"
        fontSize="18"
        fontWeight="bold"
        fill={colors.text}
      >
        ق
      </SvgText>
      <SvgText
        x={centerX}
        y={centerY + radius * 0.7 + 12}
        textAnchor="middle"
        fontSize="18"
        fontWeight="bold"
        fill={colors.text}
      >
        ج
      </SvgText>
      <SvgText
        x={centerX - radius * 0.7}
        y={centerY + 6}
        textAnchor="middle"
        fontSize="18"
        fontWeight="bold"
        fill={colors.text}
      >
        غ
      </SvgText>

      {/* Qibla direction indicator */}
      <G>
        <Line
          x1={centerX}
          y1={centerY}
          x2={centerX + (radius * 0.8) * Math.sin(qiblaBearing * Math.PI / 180)}
          y2={centerY - (radius * 0.8) * Math.cos(qiblaBearing * Math.PI / 180)}
          stroke={colors.primary}
          strokeWidth="4"
          strokeLinecap="round"
        />
        
        {/* Kaaba icon at end of Qibla line */}
        <Circle
          cx={centerX + (radius * 0.8) * Math.sin(qiblaBearing * Math.PI / 180)}
          cy={centerY - (radius * 0.8) * Math.cos(qiblaBearing * Math.PI / 180)}
          r="8"
          fill={colors.primary}
        />
      </G>

      {/* North pointer */}
      <G>
        <Line
          x1={centerX}
          y1={centerY}
          x2={centerX}
          y2={centerY - radius * 0.5}
          stroke={colors.error}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <Circle
          cx={centerX}
          cy={centerY - radius * 0.5}
          r="6"
          fill={colors.error}
        />
      </G>

      {/* Center dot */}
      <Circle
        cx={centerX}
        cy={centerY}
        r="4"
        fill={colors.text}
      />
    </Svg>
  );
}