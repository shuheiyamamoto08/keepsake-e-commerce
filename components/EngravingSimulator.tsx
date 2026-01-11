'use client';

import { useEffect, useRef } from 'react';
import { Color } from '@/lib/types';

interface EngravingSimulatorProps {
  productName: string;
  engravingText: string;
  font: string;
  color: string;
  position: 'cap' | 'body' | 'clip';
  selectedColor: Color | null;
}

export default function EngravingSimulator({
  productName,
  engravingText,
  font,
  color,
  position,
  selectedColor,
}: EngravingSimulatorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw pen body
    const penColor = selectedColor?.hexCode || '#C0C0C0';

    // Pen body (cylinder shape)
    const gradient = ctx.createLinearGradient(150, 0, 450, 0);
    gradient.addColorStop(0, shadeColor(penColor, -20));
    gradient.addColorStop(0.5, penColor);
    gradient.addColorStop(1, shadeColor(penColor, -20));

    ctx.fillStyle = gradient;
    ctx.fillRect(150, 200, 300, 80);

    // Pen cap (if position is cap)
    if (position === 'cap') {
      ctx.fillStyle = shadeColor(penColor, -30);
      ctx.fillRect(100, 200, 50, 80);
      ctx.beginPath();
      ctx.moveTo(100, 240);
      ctx.lineTo(50, 260);
      ctx.lineTo(50, 220);
      ctx.lineTo(100, 200);
      ctx.closePath();
      ctx.fill();
    }

    // Pen tip
    ctx.fillStyle = '#2C3E50';
    ctx.beginPath();
    ctx.moveTo(450, 200);
    ctx.lineTo(500, 220);
    ctx.lineTo(500, 260);
    ctx.lineTo(450, 280);
    ctx.closePath();
    ctx.fill();

    // Clip
    ctx.fillStyle = '#34495E';
    ctx.fillRect(180, 190, 15, 40);

    // Draw engraving text
    if (engravingText) {
      let textX = 300;
      let textY = 245;
      let fontSize = 24;

      if (position === 'cap') {
        textX = 125;
        fontSize = 16;
      } else if (position === 'clip') {
        textX = 190;
        textY = 210;
        fontSize = 12;
      }

      // Set font based on selection
      let fontFamily = 'sans-serif';
      if (font === '明朝') {
        fontFamily = 'serif';
      } else if (font === '筆記体') {
        fontFamily = 'cursive';
      } else if (font === 'ゴシック') {
        fontFamily = 'sans-serif';
      }

      ctx.font = `${fontSize}px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Set engraving color
      let engravingColorHex = '#FFD700';
      if (color === 'シルバー') {
        engravingColorHex = '#E0E0E0';
      } else if (color === 'ゴールド') {
        engravingColorHex = '#FFD700';
      } else if (color === 'ホワイト') {
        engravingColorHex = '#FFFFFF';
      } else if (color === 'ブラック') {
        engravingColorHex = '#000000';
      } else if (color === 'ナチュラル') {
        engravingColorHex = '#8B4513';
      }

      ctx.fillStyle = engravingColorHex;
      ctx.fillText(engravingText, textX, textY);

      // Add subtle shadow for depth
      ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
      ctx.shadowBlur = 2;
      ctx.shadowOffsetX = 1;
      ctx.shadowOffsetY = 1;
    }
  }, [engravingText, font, color, position, selectedColor]);

  // Helper function to shade colors
  const shadeColor = (color: string, percent: number): string => {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = ((num >> 8) & 0x00ff) + amt;
    const B = (num & 0x0000ff) + amt;
    return (
      '#' +
      (
        0x1000000 +
        (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
        (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
        (B < 255 ? (B < 1 ? 0 : B) : 255)
      )
        .toString(16)
        .slice(1)
    );
  };

  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg">
      <canvas
        ref={canvasRef}
        width={600}
        height={400}
        className="max-w-full h-auto"
      />
    </div>
  );
}
