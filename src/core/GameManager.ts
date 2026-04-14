import { PhysicsManager } from './PhysicsManager'
import { Ball } from '../entities/Ball'

export class GameManager {
  physics!: PhysicsManager
  ball!: Ball

  async init() {
    this.physics = new PhysicsManager()
    await this.physics.init()
  }

  createBall() {
    this.ball = new Ball(this.physics.world)
    return this.ball
  }

  update() {
    this.physics.update()
    this.ball?.update()
  }
}