import Phaser from 'phaser'

export default class Enemy extends
    Phaser.Physics.Arcade.Sprite {  //-----> Kelas ini digunakan untuk membuat object dengan tipe sprite
    //-------- Terdapat 3 method yang dibuat dalam kelas ini. Lengkapi dengan lanjut ke tahap berikutnya! -------//

    constructor(scene, x, y, texture, config) {
        super(scene, x, y, texture);
        // This line is required to make the sprite appear and have physics!
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.scene = scene;
        this.speed = this.speed = config && config.speed ? config.speed : 50;
        //this.rotationVal = config.rotation;
    }

    spawn(positionX) { // Pass config here instead
    this.setPosition(positionX, -10);
        this.setActive(true);
        this.setVisible(true);
        // Reset velocity when spawning
        this.setVelocityY(this.speed);
}
    die() {
        this.destroy()
    }
    update() {
        if (this.active) {
            this.setVelocityY(this.speed);

            if (this.y > this.scene.scale.height + 50) {
                this.die();
            }
        }
    }
}