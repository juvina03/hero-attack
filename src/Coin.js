import Phaser from 'phaser';

export default class Coin extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, texture) {
        super(scene, x, y, texture);
        
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.scene = scene;
        this.speed = 100; // Fixed speed for coins
    }

    spawn(positionX) {
        this.setPosition(positionX, -10);
        this.setActive(true);
        this.setVisible(true);
        this.setVelocityY(this.speed);
    }

    collect() {
        // Deactivate instead of destroy to allow Group recycling
        this.setActive(false);
        this.setVisible(false);
        this.setVelocityY(0);
    }

    update() {
        if (this.active) {
            this.setVelocityY(this.speed);

            // Cleanup if it falls off screen
            if (this.y > this.scene.scale.height + 50) {
                this.setActive(false);
                this.setVisible(false);
            }
        }
    }
}