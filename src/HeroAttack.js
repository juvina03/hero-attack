import Phaser from "phaser"

import FallingObject from "./Enemy";

export default class HeroAttackScene extends Phaser.Scene {
  constructor() {
    super("hero-attack-scene");
  }

  init(data) {
    //this.replayButton = undefined;
    this.score = 0;
    this.scoreLabel = undefined;
    this.player = undefined;
    this.enemy = undefined;

    this.nav_left = false;
    this.nav_right = false;
    this.speed = 120;

    this.cursors = undefined;

    this.enemies = undefined;
    this.enemySpeed = 50;
  }

  preload() {
    this.load.image("background", "images/bg-01.jpg");
    this.load.image("coin", "images/Coins.png");
    //this.load.image("monster", "images/Front-Attacking.png");
    this.load.image("replay-btn", "images/replay.png")

    //Hero
    this.load.spritesheet("heroAttack", "images/Back-Attacking.png", {
      frameWidth: 840, frameHeight: 720,
    });
    this.load.spritesheet("heroIdle", "images/Back-Idle.png", {
      frameWidth: 840, frameHeight: 720,
    });
    this.load.spritesheet("heroDying", "images/Dying.png", {
      frameWidth: 840, frameHeight: 720,
    });
    this.load.spritesheet("enemy", "images/Front-Aggacking.png", {
      frameWidth: 840, frameHeight: 720,
    });

    //coin
    this.load.spritesheet("coin", "images/Coins.png", {
      frameWidth: 66, frameHeight: 66,
    });
    //this.load.image("hero-hurt", "images/Back-Hurt.png");
  }

  create() {
    this.add.image(200, 280, "background").setScale(0.85);
    this.player = this.physics.add.sprite(210, 520, "heroAttack").setScale(0.2);
    this.createPlayer();
    this.enemy = this.physics.add.sprite(210, 100, "enemy").setScale(0.2);
    this.createEnemy();
    this.cursors = this.input.keyboard.createCursorKeys();
    this.scoreLabel = this.add.text(16, 16, "Score: " + this.score, {
      fontSize: "16px",
      color: "black",
    });
    this.createEnemy();
  }

  update() {
    this.movePlayer();
    //this.scoreLabel.setText("Score : " + this.score);
  }

  movePlayer() {
    if (this.cursors.left.isDown) {
      this.player.setVelocityX(-100);
      this.player.anims.play("move", true);
    } else if (this.cursors.right.isDown) {
      this.player.setVelocityX(100);
      this.player.anims.play("move", true);
      //Memanggil nama animasi.True artinya animasi forever looping
    } else if (this.cursors.up.isDown) {
      this.player.setVelocityX(0);
      this.player.anims.play("attack", true);
      //Memanggil nama animasi.True artinya animasi forever looping
    } else {
      this.player.setVelocityX(0);
      this.player.anims.play("idle");
    }
  }

  createPlayer() {
    this.anims.create({
      key: "idle",
      frames: [{
        key: "heroAttack",
        frame: 9,
      },],
    });
    this.anims.create({
      key: "move",
      frames: this.anims.generateFrameNumbers("heroAttack", {
        start: 8, end: 9,
      }),
      frameRate: 10,
      repeat: -1,
    });
    this.anims.create({
      key: "attack",
      frames: this.anims.generateFrameNumbers("heroAttack", {
        start: 0, end: 9,
      }),
    });
    return this.player;
  }

  createEnemy() {
    this.anims.create({
      key: "enemyAttack",
      frames: this.anims.generateFrameNumbers("enemy", {
        start: 0, end: 9,
      }),
    });
    return this.enemy;
  }

}