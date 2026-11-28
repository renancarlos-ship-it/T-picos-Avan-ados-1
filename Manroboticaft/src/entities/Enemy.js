import Phaser from 'phaser';
import WoodBlock from './WoodBlock.js';

export default class Enemy extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'enemy');

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true);

    // Configurações
    this.speed = 60;
    this.direction = -1;
    this.life = 3;
    this.scoreValue = 20;

    // Tempo entre ataques
    this.attackDelay = 1500;
    this.lastAttack = 0;
  }

  update(player) {
    if (!this.active || !this.body) return;

    this.setVelocityX(this.speed * this.direction);
    this.setFlipX(this.direction < 0);

    if (this.body.blocked.left) {
      this.direction = 1;
    } else if (this.body.blocked.right) {
      this.direction = -1;
    }

    this.tryAttack(player);
  }

  tryAttack(player) {
    if (!player || !player.active) return;

    const now = this.scene.time.now;
    if (now - this.lastAttack < this.attackDelay) return;

    this.lastAttack = now;
    this.throwBlock(player);
  }

  throwBlock(player) {
    const direction = player.x < this.x ? -1 : 1;

    const block = new WoodBlock(
      this.scene,
      this.x,
      this.y,
      direction,
      10
    );

    if (this.scene.woodBlocks) {
      this.scene.woodBlocks.add(block);
    }
  }

  takeDamage() {
    this.life--;

    if (this.life <= 0) {
      this.scene.events.emit('woodBlockBroken', this.scoreValue);
      this.destroy();
    }
  }
}