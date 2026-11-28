import Phaser from 'phaser';
import Enemy from '../entities/Enemy.js';
import Robot from '../entities/robotc.js';

export default class GameScene extends Phaser.Scene {
  constructor(config) {
    super({ key: 'GameScene' });

    this.config = config;

    this.player = null;
    this.enemies = null;
    this.woodBlocks = null;
    this.playerBlocks = null;

    this.cursors = null;
    this.attackKey = null;

    this.score = 0;
    this.scoreText = null;
  }

  init() {
    this.player = null;
    this.score = 0;
  }

  create() {
    this.createBackground();
    this.createScoreUI();

    this.woodBlocks = this.add.group({ runChildUpdate: true });
    this.playerBlocks = this.add.group({ runChildUpdate: true });

    this.createPlayer();
    this.createEnemies();

    this.cursors = this.input.keyboard.createCursorKeys();
    this.attackKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    this.setupCollisions();

    this.events.off('woodBlockBroken', this.addScore, this);
    this.events.on('woodBlockBroken', this.addScore, this);

    this.input.mouse.disableContextMenu();
    this.setupTouchEvents();
  }

  update() {
    this.handlePlayerControls();

    if (this.enemies) {
      this.enemies.getChildren().forEach((enemy) => {
        if (enemy && enemy.active) {
          enemy.update(this.player);
        }
      });
    }
  }

  handlePlayerControls() {
    if (!this.player || !this.player.active || !this.cursors) return;

    if (this.cursors.left.isDown) {
      this.player.moveLeft();
    } else if (this.cursors.right.isDown) {
      this.player.moveRight();
    } else if (!this.input.activePointer.isDown) {
      this.player.stopX();
    }

    if (this.cursors.up.isDown) {
      this.player.moveUp();
    } else if (this.cursors.down.isDown) {
      this.player.moveDown();
    } else if (!this.input.activePointer.isDown) {
      this.player.stopY();
    }

    if (Phaser.Input.Keyboard.JustDown(this.attackKey)) {
      this.player.attack();
    }
  }

  createBackground() {
    this.add.image(
      this.config.width * 0.5,
      this.config.height * 0.5,
      'background'
    );
  }

  createScoreUI() {
    this.scoreText = this.add.text(16, 16, 'Score: 0', {
      fontSize: '24px',
      fontFamily: 'Arial',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 4
    });

    this.scoreText.setDepth(100);
  }

  addScore(points = 10) {
    this.score += points;

    if (this.scoreText) {
      this.scoreText.setText(`Score: ${this.score}`);
    }
  }

  createPlayer() {
    this.player = new Robot(this, this.config.width * 0.5, 300);
  }

  createEnemies() {
    this.enemies = this.add.group();

    const enemy1 = new Enemy(this, 300, 200);
    const enemy2 = new Enemy(this, 500, 300);
    const enemy3 = new Enemy(this, 700, 150);

    this.enemies.addMultiple([enemy1, enemy2, enemy3]);
  }

  setupCollisions() {
    // Robot encosta no bloco do inimigo -> quebra o bloco e soma pontos
    this.physics.add.overlap(
      this.player,
      this.woodBlocks,
      this.onPlayerHitWoodBlock,
      null,
      this
    );

    // Bloco do Robot acerta o inimigo -> inimigo toma dano
    this.physics.add.overlap(
      this.enemies,
      this.playerBlocks,
      (enemy, block) => {
        if (!enemy.active || !block.active) return;
        enemy.takeDamage();
        block.breakBlock();
      },
      null,
      this
    );

    // Bloco do Robot acerta o bloco do inimigo no ar -> ambos quebram e somam pontos
    this.physics.add.overlap(
      this.playerBlocks,
      this.woodBlocks,
      (playerBlock, enemyBlock) => {
        if (!playerBlock.active || !enemyBlock.active) return;
        playerBlock.breakBlock();
        enemyBlock.breakBlock();
      },
      null,
      this
    );
  }

  onPlayerHitWoodBlock(player, block) {
    if (!block || !block.active) return;
    block.breakBlock();
  }

  setupTouchEvents() {
    this.input.on('pointerdown', (pointer) => {
      if (this.player && this.player.active) {
        this.player.setPosition(pointer.x, pointer.y);
      }
    });

    this.input.on('pointermove', (pointer) => {
      if (pointer.isDown && this.player && this.player.active) {
        this.player.setPosition(pointer.x, pointer.y);
      }
    });
  }
}