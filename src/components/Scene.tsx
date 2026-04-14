import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { GameManager } from '../core/GameManager'
import * as THREE from 'three'

export function Scene() {
  const game = useRef<GameManager | null>(null)
  const meshRef = useRef<THREE.Mesh>(null)

  useEffect(() => {
    const gm = new GameManager()

    gm.init().then(() => {
      gm.createBall()
      game.current = gm
    })
  }, [])

  useFrame(() => {
    if (!game.current || !meshRef.current) return

    game.current.update()

    // sincronizar Three con física
    const pos = game.current.ball.position
    meshRef.current.position.copy(pos)
  })

  const hit = () => {
    game.current?.ball.hit(new THREE.Vector3(5, 0, 5))
  }

  return (
    <>
      {/* suelo visual */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="green" />
      </mesh>

      {/* bola */}
      <mesh ref={meshRef} onClick={hit}>
        <sphereGeometry args={[0.3]} />
        <meshStandardMaterial color="white" />
      </mesh>
    </>
  )
}