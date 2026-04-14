import RAPIER from '@dimforge/rapier3d-compat'
import * as THREE from 'three'

export class Ball {
  body: RAPIER.RigidBody
  position: THREE.Vector3 = new THREE.Vector3()

  constructor(world: RAPIER.World) {
    const bodyDesc = RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(0, 1, 0)

    this.body = world.createRigidBody(bodyDesc)

    const collider = RAPIER.ColliderDesc.ball(0.3)
      .setRestitution(0.8)
      .setFriction(0.5)

    world.createCollider(collider, this.body)
  }

  update() {
    const pos = this.body.translation()
    this.position.set(pos.x, pos.y, pos.z)
  }

  hit(force: THREE.Vector3) {
    this.body.applyImpulse(
      { x: force.x, y: force.y, z: force.z },
      true
    )
  }
}