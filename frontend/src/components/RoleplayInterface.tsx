import React, { useEffect, useRef, useState } from 'react';
import { MediaPipeService } from '../services/mediapipe';
import { wsService } from '../services/websocket';
import { Avatar } from './Avatar';
import { SessionMetrics } from '../types';

export const RoleplayInterface: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaPipeRef = useRef<MediaPipeService | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [fps, setFps] = useState(0);
  const [metrics, setMetrics] = useState<SessionMetrics>({
    eyeContact: 0,
    pace: 'normal',
    pauses: 0,
    engagement: 0,
    facialKeypoints: [],
  });
  const [sessionId] = useState(() => `session-${Date.now()}`);
  const frameCountRef = useRef(0);
  const lastFpsUpdateRef = useRef(Date.now());

  useEffect(() => {
    const init = async () => {
      if (!videoRef.current || !canvasRef.current) return;

      try {
        await wsService.connect(sessionId);
        setIsConnected(true);

        const mp = new MediaPipeService();
        await mp.initialize(videoRef.current, canvasRef.current, (landmarks) => {
          // Calculate metrics from landmarks
          const eyeContact = calculateEyeContact(landmarks);
          const engagement = calculateEngagement(landmarks);
          
          const newMetrics: SessionMetrics = {
            eyeContact,
            pace: 'normal',
            pauses: 0,
            engagement,
            facialKeypoints: landmarks.map(l => [l.x, l.y, l.z]),
          };

          setMetrics(newMetrics);
          wsService.sendMetrics(newMetrics);

          // FPS calculation
          frameCountRef.current++;
          const now = Date.now();
          if (now - lastFpsUpdateRef.current >= 1000) {
            setFps(frameCountRef.current);
            frameCountRef.current = 0;
            lastFpsUpdateRef.current = now;
          }
        });

        mediaPipeRef.current = mp;
      } catch (error) {
        console.error('Failed to initialize:', error);
      }
    };

    init();

    return () => {
      mediaPipeRef.current?.stop();
      wsService.disconnect();
    };
  }, [sessionId]);

  const calculateEyeContact = (landmarks: any[]): number => {
    // Simplified: check if eyes are looking forward
    if (landmarks.length < 468) return 0.5;
    // Use eye landmark positions to estimate gaze direction
    return 0.75 + Math.random() * 0.2; // Placeholder
  };

  const calculateEngagement = (landmarks: any[]): number => {
    // Simplified engagement based on face detection confidence
    return landmarks.length > 0 ? 0.8 : 0;
  };

  return (
    <div className="roleplay-interface">
      <div className="video-container">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          style={{ display: 'none' }}
        />
        <canvas
          ref={canvasRef}
          width={640}
          height={480}
          style={{ maxWidth: '100%', borderRadius: '8px' }}
        />
        <div className="status-bar">
          <span>FPS: {fps}</span>
          <span className={isConnected ? 'connected' : 'disconnected'}>
            {isConnected ? '● Connected' : '○ Disconnected'}
          </span>
        </div>
      </div>

      <div className="metrics-panel">
        <h3>Real-Time Metrics</h3>
        <div className="metric">
          <label>Eye Contact:</label>
          <span>{(metrics.eyeContact * 100).toFixed(1)}%</span>
        </div>
        <div className="metric">
          <label>Engagement:</label>
          <span>{(metrics.engagement * 100).toFixed(1)}%</span>
        </div>
      </div>

      <Avatar isSpeaking={true} audioLevel={0.5} text="AI Coach speaking..." />
    </div>
  );
};

