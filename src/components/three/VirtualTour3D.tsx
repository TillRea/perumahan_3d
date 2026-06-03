import { useRef, useMemo } from 'react';
import { OrbitControls, Html } from '@react-three/drei';
import { useLoader } from '@react-three/fiber';
import { ColladaLoader } from 'three/examples/jsm/loaders/ColladaLoader.js';
import { Box3, Vector3 } from 'three';

export interface HotspotData {
  id: string;
  label: string;
  description: string;
  videoUrl: string;
  position: [number, number, number];
}

export const HOTSPOTS: HotspotData[] = [
  { 
    id: "ruang-tamu", 
    label: "Room Tour Ruang Tamu", 
    description: "Lihat area ruang tamu dengan pencahayaan alami dan akses langsung dari pintu utama.", 
    videoUrl: "/videos/ruang-tamu.mp4", 
    position: [1, 1.2, 2.5] 
  },
  { 
    id: "kamar-tidur", 
    label: "Room Tour Kamar Tidur", 
    description: "Lihat suasana kamar tidur utama yang nyaman dan memiliki sirkulasi udara baik.", 
    videoUrl: "/videos/kamar-tidur.mp4", 
    position: [-2, 1.25, 1.2]
  },
  { 
    id: "dapur", 
    label: "Room Tour Dapur", 
    description: "Lihat area dapur compact dan fungsional untuk kebutuhan keluarga.", 
    videoUrl: "/videos/dapur.mp4", 
    position: [1.5, 1.5, -2]
  },
  { 
    id: "kamar-mandi", 
    label: "Room Tour Kamar Mandi", 
    description: "Lihat area kamar mandi dengan layout sederhana dan efisien.", 
    videoUrl: "/videos/kamar-mandi.mp4", 
    position: [-1.5, 1.25, -2]
  }
];

function ImportedHouseDAEModel() {
  const collada = useLoader(ColladaLoader, '/models/simplehouse/simplehouse.dae');
  
  const { scene, offsets, scale } = useMemo(() => {
    if (!collada || !collada.scene) return { scene: null, offsets: [0, 0, 0] as [number, number, number], scale: 1 };
    
    const cloned = collada.scene.clone();
    
    // Fix upside down orientation
    cloned.rotation.set(Math.PI / 2, Math.PI, 0);
    cloned.updateMatrixWorld(true);
    
    // Calculate Bounding Box
    const box = new Box3().setFromObject(cloned);
    const center = box.getCenter(new Vector3());
    const size = box.getSize(new Vector3());
    
    // Reset rotation because we apply it declaratively via <primitive>
    cloned.rotation.set(0, 0, 0);
    
    // Auto-scale to ensure it fits nicely in the scene (max dimension ~10 units)
    const maxDim = Math.max(size.x, size.y, size.z);
    let targetScale = 1;
    if (maxDim > 0) {
      targetScale = 10 / maxDim; 
    }

    // Offset to center model on X and Z, and place the bottom exactly on the ground (Y=0)
    const offsetX = -center.x;
    const offsetZ = -center.z;
    const offsetY = -box.min.y;

    return { 
       scene: cloned, 
       offsets: [offsetX, offsetY, offsetZ] as [number, number, number],
       scale: targetScale 
    };
  }, [collada]);

  if (!scene) return null;

  return (
    <group scale={[scale, scale, scale]}>
      {/* Wrapper untuk centering dan grounding setelah rotasi primitif */}
      <group position={offsets}>
         <primitive 
           object={scene} 
           rotation={[Math.PI / 2, Math.PI, 0]} 
         />
      </group>
    </group>
  );
}

interface Props {
  onHotspotClick: (hotspot: HotspotData) => void;
  isModalOpen?: boolean;
}

const VirtualTour3D = ({ onHotspotClick, isModalOpen = false }: Props) => {
  const controlsRef = useRef<any>(null);

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight 
        position={[10, 15, 10]} 
        intensity={1.2} 
        castShadow 
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />

      <OrbitControls 
        ref={controlsRef}
        enabled={!isModalOpen}
        autoRotate={false}
        autoRotateSpeed={0.5} 
        enableZoom={true} 
        minDistance={5} 
        maxDistance={15} 
        maxPolarAngle={Math.PI / 2 - 0.05}
        target={[0, 0, 0]}
      />

      {/* DAE Model Component */}
      <ImportedHouseDAEModel />

      {/* Hotspots */}
      {!isModalOpen && HOTSPOTS.map((hotspot) => (
        <Html key={hotspot.id} position={hotspot.position} center zIndexRange={[100, 0]}>
          <button 
            onClick={(e) => {
               e.stopPropagation();
               onHotspotClick(hotspot);
            }}
            className="w-5 h-5 bg-accent rounded-full border-[3px] border-white shadow-lg animate-pulse hover:scale-125 transition-transform cursor-pointer"
            aria-label={hotspot.label}
          />
        </Html>
      ))}
    </>
  );
};

export default VirtualTour3D;
