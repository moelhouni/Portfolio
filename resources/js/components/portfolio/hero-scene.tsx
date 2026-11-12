import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function Core() {
    const group = useRef<THREE.Group>(null);
    const wire = useRef<THREE.Mesh>(null);
    const { viewport } = useThree();
    const wide = viewport.width > 6;
    const offsetX = wide ? viewport.width * 0.24 : 0;
    const scale = wide ? 1 : 0.7;

    useFrame((state, delta) => {
        if (!group.current || !wire.current) return;
        const { x, y } = state.pointer;
        const scroll = window.scrollY / window.innerHeight;
        group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x * 0.6 + scroll * 1.5, 0.05);
        group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.4, 0.05);
        group.current.position.set(offsetX, -scroll * 1.2, wide ? 0 : -1.5);
        group.current.scale.setScalar(scale);
        wire.current.rotation.z += delta * 0.15;
    });

    return (
        <group ref={group}>
            <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
                <mesh>
                    <icosahedronGeometry args={[1.35, 32]} />
                    <MeshDistortMaterial color="#5b3cff" emissive="#2a0fa8" emissiveIntensity={0.6} roughness={0.15} metalness={0.8} distort={0.45} speed={2} />
                </mesh>
                <mesh ref={wire} scale={1.75}>
                    <icosahedronGeometry args={[1, 2]} />
                    <meshBasicMaterial color="#00e0b8" wireframe transparent opacity={0.25} />
                </mesh>
            </Float>
        </group>
    );
}

function Rings() {
    const ref = useRef<THREE.Group>(null);
    const rings = useMemo(() => [2.6, 3.2, 3.9], []);
    useFrame((_, d) => {
        if (ref.current) ref.current.rotation.z += d * 0.05;
    });
    return (
        <group ref={ref} rotation={[Math.PI / 2.4, 0, 0]}>
            {rings.map((r, i) => (
                <mesh key={r}>
                    <torusGeometry args={[r, 0.006, 8, 160]} />
                    <meshBasicMaterial color={i % 2 ? '#00e0b8' : '#8b6cff'} transparent opacity={0.35} />
                </mesh>
            ))}
        </group>
    );
}

export default function HeroScene() {
    return (
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
            <ambientLight intensity={0.3} />
            <pointLight position={[4, 3, 4]} intensity={60} color="#00e0b8" />
            <pointLight position={[-4, -2, 2]} intensity={50} color="#ff4d8d" />
            <Core />
            <group position={[0, 0, 0]}><Rings /></group>
            <Sparkles count={160} scale={[12, 8, 6]} size={2.2} speed={0.4} color="#b9a8ff" />
        </Canvas>
    );
}
