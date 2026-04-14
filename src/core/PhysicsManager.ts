
import RAPIER from '@dimforge/rapier3d-compat'

export class PhysicsManager {
  world!: RAPIER.World

  async init() {
    await RAPIER.init()

    this.world = new RAPIER.World({
      x: 0,
      y: -9.81,
      z: 0
    })

    // suelo físico
    const ground = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.fixed()
    )

    this.world.createCollider(
      RAPIER.ColliderDesc.cuboid(10, 0.1, 10),
      ground
    )
  }

  update() {
    this.world.step()
  }
}