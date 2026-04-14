import { Canvas } from '@react-three/fiber'
import { Scene } from './components/Scene'

export default function App() {
  return (
    <Canvas camera={{ position: [0, 5, 10] }}>
      <ambientLight />
      <directionalLight position={[5, 10, 5]} />
      <Scene />
    </Canvas>
  )
}