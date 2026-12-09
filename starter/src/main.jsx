import { createRoot } from 'react-dom/client';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, MeshDistortMaterial, Stars } from '@react-three/drei';
import { motion } from 'framer-motion';

createRoot(document.getElementById('root')).render(
  <div style={{ height: '100vh', background: '#05060a' }}>
    <Canvas camera={{ position: [0, 0, 4] }}>
      <ambientLight intensity={0.6} /><directionalLight position={[3, 3, 3]} />
      <Stars />
      <Float><mesh><icosahedronGeometry args={[1, 8]} /><MeshDistortMaterial color="#ff8a3d" distort={0.4} speed={2} /></mesh></Float>
      <OrbitControls enableZoom={false} />
    </Canvas>
    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ position: 'absolute', top: 24, left: 32, color: '#fff', font: '700 28px system-ui' }}>Offline R3F starter</motion.h1>
  </div>
);
