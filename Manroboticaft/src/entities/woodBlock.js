import Phaser from 'phaser';

export default class WoodBlock extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, direction = -1, scoreValue = 10) {
    super(scene, x, y, 'woodBlock');

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true);

    this.speed = 250;
    this.direction = direction;
    this.scoreValue = scoreValue;
    this.isBroken = false;

    this.setVelocityX(this.speed * this.direction);
  }

  update() {
    if (!this.active || this.isBroken || !this.body) return;

    this.setVelocityX(this.speed * this.direction);

    if (this.body.blocked.left || this.body.blocked.right) {
      this.breakBlock();
    }
  }

  breakBlock() {
    if (this.isBroken) return;
    this.isBroken = true;

    if (this.scoreValue > 0) {
      this.scene.events.emit('woodBlockBroken', this.scoreValue);
    }

    this.setVelocity(0, 0);
    this.destroy();
  }
}