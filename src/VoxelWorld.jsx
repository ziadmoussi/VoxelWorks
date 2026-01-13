import { useState, useCallback } from 'react'
import { Box } from '@react-three/drei'
import * as THREE from 'three'

// Un composant pour un seul cube (Voxel)
function Cube({ position, onRemove, color = 'hotpink' }) {
    return (
        <Box
            position={position}
            castShadow
            receiveShadow
            onPointerDown={(e) => {
                if (e.button === 2) { // Clic droit
                    e.stopPropagation()
                    onRemove()
                }
            }}
        >
            <meshStandardMaterial color={color} />
        </Box>
    )
}

function VoxelWorld() {
    // Liste des cubes : chaque cube est stocké par sa position [x, y, z]
    const [cubes, setCubes] = useState([
        { pos: [0, 0, 0], color: '#4CAF50' },
        { pos: [1, 0, 0], color: '#8BC34A' },
        { pos: [0, 0, 1], color: '#CDDC39' }
    ])

    // Ajouter un cube sur la face cliquée
    const addCube = useCallback((e) => {
        e.stopPropagation()
        // On récupère la position de l'intersection et la normale de la face
        const { point, face } = e

        // On calcule la position du nouveau cube
        // On prend le centre du cube actuel et on ajoute la normale
        const newPos = [
            Math.round(point.x + face.normal.x * 0.5),
            Math.round(point.y + face.normal.y * 0.5),
            Math.round(point.z + face.normal.z * 0.5)
        ]

        // On évite d'ajouter si un cube existe déjà (optionnel ici)
        setCubes((prev) => [...prev, { pos: newPos, color: `hsl(${Math.random() * 360}, 70%, 60%)` }])
    }, [])

    // Supprimer un cube
    const removeCube = useCallback((index) => {
        setCubes((prev) => prev.filter((_, i) => i !== index))
    }, [])

    return (
        <group>
            {/* Sol (Plane invisible ou visible pour cliquer) */}
            <mesh
                rotation={[-Math.PI / 2, 0, 0]}
                position={[0, -0.501, 0]}
                receiveShadow
                onPointerDown={(e) => {
                    if (e.button === 0) { // Clic gauche
                        const point = e.point
                        const newPos = [Math.round(point.x), 0, Math.round(point.z)]
                        setCubes((prev) => [...prev, { pos: newPos, color: '#4CAF50' }])
                    }
                }}
            >
                <planeGeometry args={[100, 100]} />
                <meshStandardMaterial color="#222" />
            </mesh>

            {/* Rendu de tous les cubes */}
            {cubes.map((cube, index) => (
                <Cube
                    key={`${cube.pos.join('-')}-${index}`}
                    position={cube.pos}
                    color={cube.color}
                    onRemove={() => removeCube(index)}
                />
            ))}

            {/* Grille d'aide */}
            <gridHelper args={[20, 20, 0x888888, 0x444444]} position={[0, -0.5, 0]} />
        </group>
    )
}

export default VoxelWorld
