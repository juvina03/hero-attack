import Phaser from "phaser";
import Enemy from "./Enemy";
import Coin from "./Coin";

export default class HeroAttackScene extends Phaser.Scene {
  constructor() {
    super("hero-attack-scene");
  }

  init(data) {
    //this.replayButton = undefined;
    this.score = 0;
    this.coin = 0;
    this.scoreLabel = undefined;
    this.coinLabel = undefined;
    this.player = undefined;
    this.enemy = undefined;

    this.nav_left = false;
    this.nav_right = false;
    this.speed = 120;

    this.cursors = undefined;

    this.enemies = undefined;
    this.enemySpeed = 50;
    this.slash = undefined;

    this.life = 1;
  }

  preload() {
    this.load.image("background", "images/bg-01.jpg");
    //this.load.image("coin", "images/Coins.png");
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

    //enemy
    this.load.spritesheet("enemy", "images/Front-Attacking.png", {
      frameWidth: 840, frameHeight: 720,
    });

    //Slash
    this.load.spritesheet("slash", "images/Slash vertical.png", {
      frameWidth: 80, frameHeight: 42
    });

    //coin
    this.load.spritesheet("coin", "images/Coins.png", {
      frameWidth: 459, frameHeight: 459,
    });
    //this.load.image("hero-hurt", "images/Back-Hurt.png");
  }

  create() {
    this.add.image(200, 280, "background").setScale(0.85);
    this.player = this.physics.add.sprite(210, 520, "heroAttack").setScale(0.2);
    this.createPlayer();
    this.createEnemy();
    this.createCoin();
    this.cursors = this.input.keyboard.createCursorKeys();

    //labels
    this.scoreLabel = this.add.text(16, 16, "Score: " + this.score, {
      fontSize: "16px",
      color: "black",
    });
    this.coinLabel = this.add.text(16, 32, "Coin: " + this.coin, {
      fontSize: "16px",
      color: "black",
    });

    //Groups
    this.enemies = this.physics.add.group({
      classType: Enemy,
      maxSize: 5,  //-----> banyaknya enemy dalam satu grup
      runChildUpdate: true,
    });

    // Create a physics group for slashes
    this.slashes = this.physics.add.group();

    // Create the Coin Group
    this.coins = this.physics.add.group({
      classType: Coin,
      runChildUpdate: true,
    });

    //Timers
    // Spawn enemies on a timer
    this.time.addEvent({
      delay: Phaser.Math.Between(1000, 3000),
      callback: this.spawnEnemy,
      callbackScope: this,
      loop: true,
    });
    // Spawn coins on a timer
    this.time.addEvent({
      delay: Phaser.Math.Between(4000, 7000),
      callback: this.spawnCoin,
      callbackScope: this,
      loop: true,
    });

    // Create the slash animation once
    this.anims.create({
      key: "slash-anim",
      frames: this.anims.generateFrameNumbers("slash", { start: 0, end: 2 }), // Adjust start/end based on your sheet
      frameRate: 10,
      repeat: -1
    });

    // Add overlap logic
    this.physics.add.overlap(this.player, this.coins, this.collectCoin, null, this);

    // Add overlap check between slashes and enemies
    this.physics.add.overlap(this.slashes, this.enemies, this.hitEnemy, null, this);

    // Add overlap check between slashes and enemies
    this.physics.add.overlap(this.player, this.enemies, this.Lose, null, this);


  }

  update() {
    this.movePlayer();
    //this.scoreLabel.setText("Score : " + this.score);

    // Destroy slashes that go off-screen
    this.slashes.children.iterate((child) => {
      // Cast child to any or Phaser.Physics.Arcade.Sprite to access .y
      const slash = child;
      // @ts-ignore
      if (slash && slash.y < -50) {
        slash.destroy();
      }
      return true; // This fixes the 'EachSetCallback' error
    });
  }

  movePlayer() {
    // Use JustDown to fire only once per press
    if (Phaser.Input.Keyboard.JustDown(this.cursors.up)) {
      this.fireSlash();
    }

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
      frameRate: 10,
      repeat: -1,
    });
    return this.enemy;
  }

  createCoin() {
    // Create the coin animation once
    this.anims.create({
      key: "coin-anim",
      frames: this.anims.generateFrameNumbers("coin", { start: 0, end: 9 }), // Adjust start/end based on your sheet
      frameRate: 10,
      repeat: -1
    });
    return this.coin;
  }

  spawnEnemy() {
    const config = {
      speed: Phaser.Math.Between(50, 120),
    };
    // @ts-ignore
    const enemy = this.enemies.get(0, 0, 'enemy', config);
    const positionX = Phaser.Math.Between(50, 350);

    if (enemy) {
      enemy.setScale(0.2);
      enemy.spawn(positionX, config); // Pass config here
      enemy.play("enemyAttack");
    }
  }

  spawnCoin() {
    const coinconfig = {
      speed: Phaser.Math.Between(50, 120),
    };
    // @ts-ignore
    const coin = this.coins.get(0, 0, 'coin', coinconfig);
    const positionX = Phaser.Math.Between(50, 350);
    if (coin) {
      coin.setScale(0.1); // Adjust based on your coin image size
      coin.spawn(positionX);
      coin.play("coin-anim");
    }
  }

  collectCoin(player, coin) {
    //coin.collect(); // Use the method we made in Coin.js
    coin.destroy();
    this.coin += 1;
    this.coinLabel.setText("Coin: " + this.coin);

    // WIN CONDITION: 10 Coins
    if (this.coin >= 10) {
      this.physics.pause(); // Stop the game
      //this.add.text(100, 300, 'YOU WIN!', { fontSize: '48px', color: '#0f0' });
      // You can also transition to a WinScene here
      //----------------------------------//
      this.scene.start("over-scene", { score: this.score, coin: this.coin });
    }
  }

  fireSlash() {
    // Create a slash at the player's current position
    const slash = this.slashes.create(this.player.x, this.player.y - 50, "slash");

    if (slash) {
      slash.setScale(2); // Adjust scale as needed
      slash.body.setAllowGravity(false); // Make sure it doesn't fall down
      slash.setVelocityY(-300); // Move upward
      slash.play("slash-anim");
    }
  }

  hitEnemy(slash, enemy) {
    slash.destroy(); // Remove the slash
    enemy.die();     // Call the die method in your Enemy.js

    this.score += 10;
    this.scoreLabel.setText("Score: " + this.score);
  }

  Lose(player, enemy) {
    this.life--;
    if (this.life == 0) {
      this.physics.pause(); // Stop the game
      this.scene.start("game-over-scene", { score: this.score, coin: this.coin });
    }
  }
}