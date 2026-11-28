import Phaser from 'phaser';
import WoodBlock from './WoodBlock.js'; // Corrigido (estava 'Enemy./.js')

export default class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        // Troque 'player' pela chave exata da spritesheet/imagem do seu jogador
        super(scene, x, y, 'player');

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);

        // Configurações do Player
        // ---------------------------------------------------------------------
        this.speed = 160;
        this.jumpForce = -350;
        this.direction = 1; // 1 = direita, -1 = esquerda
        this.life = 5;

        // Tempo entre ataques (cooldown)
        this.attackDelay = 500;
        this.lastAttack = 0;

        // Controles de teclado
        this.cursors = scene.input.keyboard.createCursorKeys();
        this.attackKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    }

    // -------------------------------------------------------------------------
    // Atualização (chame player.update() no update da sua Scene)
    // -------------------------------------------------------------------------
    update() {
        if (!this.active || !this.body) return;

        // Movimento horizontal
        if (this.cursors.left.isDown) {
            this.setVelocityX(-this.speed);
            this.direction = -1;
            this.setFlipX(true); // Vira o sprite para a esquerda
        } else if (this.cursors.right.isDown) {
            this.setVelocityX(this.speed);
            this.direction = 1;
            this.setFlipX(false); // Vira o sprite para a direita
        } else {
            this.setVelocityX(0);
        }

        // Pulo (só pula se estiver tocando o chão)
        if (this.cursors.up.isDown && this.body.blocked.down) {
            this.setVelocityY(this.jumpForce);
        }

        // Ataque ao apertar ESPAÇO
        if (Phaser.Input.Keyboard.JustDown(this.attackKey)) {
            this.tryAttack();
        }
    }

    // -------------------------------------------------------------------------
    // Ataque
    // -------------------------------------------------------------------------
    tryAttack() {
        const now = this.scene.time.now;

        if (now - this.lastAttack < this.attackDelay) {
            return;
        }

        this.lastAttack = now;
        this.throwBlock();
    }

    throwBlock() {
        const block = new WoodBlock(
            this.scene,
            this.x,
            this.y,
            this.direction, // Lança para onde o player está olhando
            0 // 0 pontos se for bloco do player (ou ajuste conforme sua regra)
        );

        // Dica: use um grupo separado para os tiros do player (ex: playerBlocks)
        // para que o bloco do player não dê dano nele mesmo!
        if (this.scene.playerBlocks) {
            this.scene.playerBlocks.add(block);
        } else if (this.scene.woodBlocks) {
            this.scene.woodBlocks.add(block);
        }
    }

    // -------------------------------------------------------------------------
    // Recebe dano
    // -------------------------------------------------------------------------
    takeDamage() {
        this.life--;
        console.log(`Player atingido! Vida: ${this.life}`);

        if (this.life <= 0) {
            this.scene.events.emit('playerDied');
            this.destroy();
        }
    }
}