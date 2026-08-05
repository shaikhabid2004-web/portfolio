import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Icosahedron, Sphere, Stars } from '@react-three/drei';

const Core = () => {
  const coreRef = useRef();
  
  useFrame((state, delta) => {
    coreRef.current.rotation.x += delta * 0.2;
    coreRef.current.rotation.y += delta * 0.3;
  });

  return (
    <group ref={coreRef}>
      {/* Outer Wireframe */}
      <Icosahedron args={[2.5, 1]} >
        <meshBasicMaterial color="#6366F1" wireframe />
      </Icosahedron>
      
      {/* Inner Glowing Core */}
      <Icosahedron args={[1.5, 2]} >
        <meshStandardMaterial color="#3B82F6" emissive="#3B82F6" emissiveIntensity={2} wireframe={false} />
      </Icosahedron>
    </group>
  );
};

const SkillNode = ({ position, skill, color }) => {
  const nodeRef = useRef();

  useFrame((state, delta) => {
    // Make the nodes bob up and down slightly
    nodeRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.2;
    // Rotate node to always face center or just rotate slowly
    nodeRef.current.rotation.y += delta * 0.5;
  });

  return (
    <group ref={nodeRef} position={position}>
      <Sphere args={[0.2, 16, 16]}>
        <meshBasicMaterial color={color} wireframe />
      </Sphere>
      <Text
        position={[0, -0.4, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="black"
      >
        {skill}
      </Text>
    </group>
  );
};

const skills = [
  { name: 'React', color: '#61DAFB' },
  { name: 'Node.js', color: '#339933' },
  { name: 'Python', color: '#3776AB' },
  { name: 'SQL', color: '#F29111' },
  { name: 'JavaScript', color: '#F7DF1E' },
  { name: 'Angular', color: '#DD0031' },
  { name: 'Tailwind', color: '#06B6D4' },
  { name: 'Git', color: '#F05032' },
];

const SkillOrbit = () => {
  const orbitRef = useRef();
  
  useFrame((state, delta) => {
    orbitRef.current.rotation.y += delta * 0.1; // Slowly rotate the entire orbit
    orbitRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.1; // Add slight wobble
  });

  // Distribute skills in a sphere-like pattern around the core
  const radius = 5;
  const nodes = useMemo(() => {
    return skills.map((skill, index) => {
      const phi = Math.acos(-1 + (2 * index) / skills.length);
      const theta = Math.sqrt(skills.length * Math.PI) * phi;
      
      return {
        ...skill,
        position: [
          radius * Math.cos(theta) * Math.sin(phi),
          radius * Math.sin(theta) * Math.sin(phi),
          radius * Math.cos(phi)
        ]
      };
    });
  }, []);

  return (
    <group ref={orbitRef}>
      {nodes.map((node, i) => (
        <SkillNode key={i} position={node.position} skill={node.name} color={node.color} />
      ))}
    </group>
  );
};

const CyberCore = () => {
  return (
    <section id="cyber-core" className="py-20 relative border-t border-[#3B82F6]/20 overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="mb-8 flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-widest text-white">
            <span className="text-[#6366F1]">04.</span> TECH ECOSYSTEM
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#6366F1]/50 to-transparent"></div>
        </div>

        <div className="relative w-full h-[500px] md:h-[600px] rounded-2xl overflow-hidden glass-card border border-[#6366F1]/30">
          
          <div className="absolute top-4 left-4 z-10 font-sans text-xs md:text-sm bg-black/60 p-3 rounded border border-[#6366F1]/30 text-gray-300 backdrop-blur-sm">
            <div className="text-[#6366F1] font-bold mb-1">SKILL UNIVERSE</div>
            <div>MODE: INTERACTIVE</div>
            <div>NODES: ACTIVE</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse"></span>
              All Systems Ready
            </div>
            <div className="mt-2 text-[10px] text-gray-500">Drag to rotate • Scroll to zoom</div>
          </div>

          <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#6366F1" />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#3B82F6" />
            
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            
            <Core />
            <SkillOrbit />
            
            <OrbitControls 
              enableZoom={true} 
              enablePan={false} 
              minDistance={3} 
              maxDistance={15}
              autoRotate={false}
            />
          </Canvas>
          
          {/* Overlay grid for cyber feel */}
          <div className="absolute inset-0 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDM5LjVMMCAwbDM5LjUgMCIgc3Ryb2tlPSJyZ2JhKDAsIDI1NSwgNjUsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIvPjwvc3ZnPg==')] opacity-20 mix-blend-overlay"></div>
        </div>
      </div>
    </section>
  );
};

export default CyberCore;
