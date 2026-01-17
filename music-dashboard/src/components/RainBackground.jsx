import { useEffect, useRef } from 'react';

export default function RainBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Lightning configuration
    let lightning = null;
    let flashOpacity = 0;
    let nextLightningTime = Date.now() + Math.random() * 5000 + 3000; // Random 3-8 seconds

    // Create fractal lightning from random position
    const createLightning = () => {
      const centerX = Math.random() * canvas.width;
      const centerY = Math.random() * canvas.height;
      const segments = [];

      // Recursive function to create fractal branches
      const createBranch = (x, y, angle, length, depth) => {
        if (depth <= 0 || length < 10) return;

        const endX = x + Math.cos(angle) * length;
        const endY = y + Math.sin(angle) * length;

        segments.push({
          x1: x,
          y1: y,
          x2: endX,
          y2: endY,
          depth: depth,
        });

        // Create 2-4 branches from this point
        const numBranches = Math.floor(Math.random() * 3) + 2;
        for (let i = 0; i < numBranches; i++) {
          const newAngle = angle + (Math.random() - 0.5) * Math.PI / 1.5;
          const newLength = length * (0.6 + Math.random() * 0.2);
          createBranch(endX, endY, newAngle, newLength, depth - 1);
        }
      };

      // Create initial branches in multiple directions
      const initialBranches = 6;
      const maxDepth = 4;
      const initialLength = 80;

      for (let i = 0; i < initialBranches; i++) {
        const angle = (Math.PI * 2 * i) / initialBranches + (Math.random() - 0.5) * 0.5;
        createBranch(centerX, centerY, angle, initialLength, maxDepth);
      }

      return {
        segments,
        centerX,
        centerY,
        life: 20,
        maxLife: 20,
      };
    };

    // Draw lightning
    const drawLightning = (bolt) => {
      const opacity = bolt.life / bolt.maxLife;

      // Draw glow at center
      const gradient = ctx.createRadialGradient(
        bolt.centerX,
        bolt.centerY,
        0,
        bolt.centerX,
        bolt.centerY,
        100
      );
      gradient.addColorStop(0, `rgba(200, 220, 255, ${opacity * 0.4})`);
      gradient.addColorStop(1, 'rgba(200, 220, 255, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(bolt.centerX - 100, bolt.centerY - 100, 200, 200);

      bolt.segments.forEach((segment) => {
        const lineWidth = segment.depth * 2;

        // Outer glow
        ctx.strokeStyle = `rgba(200, 220, 255, ${opacity * 0.3})`;
        ctx.lineWidth = lineWidth * 3;
        ctx.beginPath();
        ctx.moveTo(segment.x1, segment.y1);
        ctx.lineTo(segment.x2, segment.y2);
        ctx.stroke();

        // Core bolt
        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.lineWidth = lineWidth;
        ctx.shadowBlur = 15;
        ctx.shadowColor = `rgba(150, 200, 255, ${opacity})`;
        ctx.beginPath();
        ctx.moveTo(segment.x1, segment.y1);
        ctx.lineTo(segment.x2, segment.y2);
        ctx.stroke();
        ctx.shadowBlur = 0;
      });
    };

    // Floating particles
    const particles = [];
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    // Animation loop
    const animate = () => {
      // Clear with fade effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Screen flash effect
      if (flashOpacity > 0) {
        ctx.fillStyle = `rgba(200, 220, 255, ${flashOpacity})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        flashOpacity -= 0.03;
      }

      // Check if it's time for new lightning
      const currentTime = Date.now();
      if (currentTime > nextLightningTime && !lightning) {
        lightning = createLightning();
        flashOpacity = 0.2; // Flash the screen
        nextLightningTime = currentTime + Math.random() * 8000 + 4000; // Next in 4-12 seconds
      }

      // Draw and update lightning
      if (lightning) {
        drawLightning(lightning);
        lightning.life--;

        if (lightning.life <= 0) {
          lightning = null;
        }
      }

      // Draw floating particles
      particles.forEach((particle) => {
        ctx.fillStyle = `rgba(100, 150, 200, ${particle.opacity})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        // Wrap around screen
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  );
}
