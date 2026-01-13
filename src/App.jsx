import { Canvas } from '@react-three/fiber'
import { OrbitControls, Sky, ContactShadows } from '@react-three/drei'
import VoxelWorld from './VoxelWorld'

function App() {
    return (
        <div style={{ width: '100%', height: '100%' }}>
            <div className="instructions">
                <h1>VoxelWorks 🏗️</h1>
                <p>Clique gauche : Ajouter un bloc</p>
                <p>Clic droit : Supprimer un bloc</p>
                <p>Glisser : Tourner la vue</p>
            </div>

            <Canvas shadows camera={{ position: [5, 5, 5], fov: 50 }}>
                {/* Lumières */}
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} castShadow intensity={1.5} />
                <directionalLight
                    position={[-10, 20, 10]}
                    intensity={1}
                    castShadow
                    shadow-mapSize={[1024, 1024]}
                />

                {/* Environnement */}
                <Sky sunPosition={[100, 20, 100]} />
                <ContactShadows position={[0, -0.5, 0]} opacity={0.5} scale={20} blur={2.5} far={4.5} />

                {/* Le monde voxel */}
                <VoxelWorld />

                <OrbitControls makeDefault />
            </Canvas>
        </div>
    )
}

export default App
