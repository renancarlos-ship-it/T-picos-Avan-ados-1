import Phaser from 'phaser';
import WoodBlock from './WoodBlock.js';

export default class Robot extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'player');

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true);

    // Configurações do robô
    this.speed = 200;
    this.direction = 1; // 1 = direita, -1 = esquerda

    // Vida e Pontuação
    this.life = 3;
    this.score = 0;

    // Controle de ataque
    this.attackDelay = 400;
    this.lastAttack = 0;
  }

  // Movimento horizontal
  moveLeft() {
    this.setVelocityX(-this.speed);
    this.direction = -1;
    this.setFlipX(true);
  }

  moveRight() {
    this.setVelocityX(this.speed);
    this.direction = 1;
    this.setFlipX(false);
  }

  stopX() {
    this.setVelocityX(0);
  }

  // Movimento vertical (para gravidade 0)
  moveUp() {
    this.setVelocityY(-this.speed);
  }

  moveDown() {
    this.setVelocityY(this.speed);
  }

  stopY() {
    this.setVelocityY(0);
  }

  // Ataque
  attack() {
    const now = this.scene.time.now;
    if (now - this.lastAttack < this.attackDelay) return;

    this.lastAttack = now;

    const block = new WoodBlock(
      this.scene,
      this.x + (24 * this.direction),
      this.y,
      this.direction,
      0
    );

    if (this.scene.playerBlocks) {
      this.scene.playerBlocks.add(block);
    }
  }

  // Pontuação e Dano
  addScore(points) {
    this.score += points;
  }

  takeDamage() {
    this.life--;

    if (this.life <= 0) {
      this.die();
    }
  }

  die() {
    this.setVelocity(0, 0);
    this.setActive(false);
    this.setVisible(false);
  }
}
