import { useEffect, useRef } from 'react';

interface EggplantCanvasProps {
  width: number;
  height: number;
  color?: string;
}

export default function EggplantCanvas({ width, height, color = '#8B4513' }: EggplantCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas dimensions with higher resolution
    canvas.width = width * 2;
    canvas.height = height * 2;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Enable image smoothing
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Scale context to match the higher resolution
    ctx.scale(2, 2);

    // Load the eggplant image
    const img = new Image();
    img.src = '/images/penis6.svg';
    
    img.onload = () => {
      // Clear canvas
      ctx.clearRect(0, 0, width, height);
      
      // Calculate dimensions to fill container vertically
      const targetWidth = width * 1.2; 
      const targetHeight = height * 1.2; 
      const xOffset = (width - targetWidth) / 2.5; 
      const yOffset = -height * 0.02; 
      
      // Save context state
      ctx.save();
      
      // Draw the image to fill the container vertically
      ctx.drawImage(img, xOffset, yOffset, targetWidth, targetHeight);
      
      // Apply color overlay
      ctx.globalCompositeOperation = 'source-in';
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, width * 2, height * 2);
      
      // Restore context state
      ctx.restore();
    };
  }, [height, width, color]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'block'
      }}
    />
  );
}
