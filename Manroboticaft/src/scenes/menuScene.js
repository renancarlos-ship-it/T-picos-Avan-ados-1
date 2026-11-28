import Phaser from 'phaser';

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  create() {
    const w = this.scale.width;
    const h = this.scale.height;

    this.cameras.main.setBackgroundColor('#070d19');

    // Título do jogo
    this.add.text(w * 0.5, 110, 'MANO ROBÓTICA FT', {
      fontSize: '42px',
      fontFamily: 'Arial Black, Arial, sans-serif',
      color: '#38bdf8',
      stroke: '#000000',
      strokeThickness: 6
    }).setOrigin(0.5);

    const highScore = localStorage.getItem('manoRoboticaHighScore') || 0;
    this.add.text(w * 0.5, 165, `3 FASES & CENÁRIOS ÚNICOS  •  RECORDE: ${highScore} PTS`, {
      fontSize: '16px',
      fontFamily: 'Arial, sans-serif',
      color: '#facc15'
    }).setOrigin(0.5);

    // Botões para escolher cada uma das 3 fases
    const fases = [
      { id: 1, nome: 'Fase 1: Oficina Robótica', cor: 0x0284c7, y: 245 },
      { id: 2, nome: 'Fase 2: Fábrica de Combate', cor: 0xe11d48, y: 315 },
      { id: 3, nome: 'Fase 3: Núcleo Supremo (MEGA BOT)', cor: 0xd97706, y: 385 }
    ];

    fases.forEach((fase) => {
      const btn = this.add.rectangle(w * 0.5, fase.y, 420, 50, fase.cor)
        .setInteractive({ useHandCursor: true })
        .setStrokeStyle(2, 0xffffff);

      this.add.text(w * 0.5, fase.y, fase.nome, {
        fontSize: '18px',
        fontFamily: 'Arial Black, Arial, sans-serif',
        color: '#ffffff'
      }).setOrigin(0.5);

      btn.on('pointerdown', () => {
        this.scene.start('GameScene', { startStage: fase.id });
      });
    });

    // Botão principal para começar da Fase 1
    const startBtn = this.add.rectangle(w * 0.5, 485, 360, 56, 0x16a34a)
      .setInteractive({ useHandCursor: true })
      .setStrokeStyle(3, 0x86efac);

    this.add.text(w * 0.5, 485, '▶ INICIAR CAMPANHA (FASE 1 → 3)', {
      fontSize: '18px',
      fontFamily: 'Arial Black, Arial, sans-serif',
      color: '#ffffff'
    }).setOrigin(0.5);

    startBtn.on('pointerdown', () => {
      this.scene.start('GameScene', { startStage: 1 });
    });
  }
}
