import Phaser from 'phaser';

export default class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreloadScene' });
  }

  preload() {
    this.displayProgressBar();

    this.load.image('background', 'assets/images/avelino.png');
    // Quando tiver as imagens prontas, descomente abaixo:
    // this.load.image('player', 'assets/images/player.png');
    // this.load.image('enemy', 'assets/images/enemy.png');
    // this.load.image('woodBlock', 'assets/images/woodBlock.png');
  }

  create() {
    if (!this.textures.exists('player')) {
      const g = this.make.graphics({ add: false });
      g.fillStyle(0x00aaff).fillRect(0, 0, 32, 48);
      g.generateTexture('player', 32, 48);
    }

    if (!this.textures.exists('enemy')) {
      const g = this.make.graphics({ add: false });
      g.fillStyle(0xff3333).fillRect(0, 0, 32, 48);
      g.generateTexture('enemy', 32, 48);
    }

    if (!this.textures.exists('woodBlock')) {
      const g = this.make.graphics({ add: false });
      g.fillStyle(0x8b5a2b).fillRect(0, 0, 24, 24);
      g.generateTexture('woodBlock', 24, 24);
    }

    this.scene.start('GameScene');
  }

  displayProgressBar() {
    const { width, height } = this.cameras.main;

    const progressBarBg = this.add.graphics();
    progressBarBg.fillStyle(0x222222, 0.8);
    progressBarBg.fillRect(width / 4 - 2, height / 2 - 12, width / 2 + 4, 24);

    const progressBar = this.add.graphics();

    const loadingText = this.add.text(
      width / 2,
      height / 2 - 30,
      'Loading...',
      { fontSize: '20px', fill: '#fff' }
    ).setOrigin(0.5);

    this.load.on('progress', (value) => {
      progressBar.clear();
      progressBar.fillStyle(0xffffff, 1);
      progressBar.fillRect(width / 4, height / 2 - 10, (width / 2) * value, 20);
    });

    this.load.on('complete', () => {
      progressBar.destroy();
      progressBarBg.destroy();
      loadingText.destroy();
    });
  }
}