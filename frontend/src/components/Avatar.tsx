import React, { useEffect, useRef, useState } from 'react';

interface AvatarProps {
  audioLevel?: number;
  isSpeaking?: boolean;
  text?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ audioLevel = 0, isSpeaking = false, text }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mouthOpenness, setMouthOpenness] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawAvatar = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      // Face circle
      ctx.fillStyle = '#FFDBAC';
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, 80, 0, Math.PI * 2);
      ctx.fill();

      // Eyes
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(width / 2 - 20, height / 2 - 10, 8, 0, Math.PI * 2);
      ctx.arc(width / 2 + 20, height / 2 - 10, 8, 0, Math.PI * 2);
      ctx.fill();

      // Mouth with lip-sync
      const mouthHeight = 10 + mouthOpenness * 15;
      const mouthWidth = 30 + mouthOpenness * 10;
      
      ctx.fillStyle = '#8B4513';
      ctx.beginPath();
      ctx.ellipse(
        width / 2,
        height / 2 + 30,
        mouthWidth / 2,
        mouthHeight / 2,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      requestAnimationFrame(drawAvatar);
    };

    drawAvatar();
  }, [mouthOpenness]);

  useEffect(() => {
    if (!isSpeaking && audioLevel === 0) {
      setMouthOpenness(0);
      return;
    }

    // Simple phoneme estimation from text or audio level
    const targetOpenness = isSpeaking ? Math.min(audioLevel * 2, 1) : 0;
    
    const animate = () => {
      setMouthOpenness((prev) => {
        const diff = targetOpenness - prev;
        return prev + diff * 0.1; // Smooth interpolation
      });
      
      if (Math.abs(targetOpenness - mouthOpenness) > 0.01) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, [audioLevel, isSpeaking, text]);

  return (
    <div className="avatar-container">
      <canvas
        ref={canvasRef}
        width={200}
        height={200}
        style={{ border: '2px solid #333', borderRadius: '8px' }}
      />
      {text && (
        <div className="avatar-text" style={{ marginTop: '10px', textAlign: 'center' }}>
          {text}
        </div>
      )}
    </div>
  );
};

