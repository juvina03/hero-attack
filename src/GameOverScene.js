import Phaser from "phaser";

export default class GameOverScene extends Phaser.Scene {
    constructor() {
        super("game-over-scene");
    }

    init(data) {
        this.replayButton = undefined;
        this.score = data.score;
        this.coin = data.coin;
    }

    preload() {
        this.load.image("background", "images/bg-01.jpg");
    }

    create() {
        this.add.image(200, 320, "background");
        this.add.text(120, 200, "You LOSE!", {
            fontSize: "32px",
            color: "black",
        });
        this.add.text(80, 280, "Score: " + this.score, {
            fontSize: "16px",
            color: "black",
        });
        this.add.text(240, 280, "Score: " + this.coin, {
            fontSize: "16px",
            color: "black",
        });

        //replay button
        this.replayButton = this.add.text(110, 340, 'replay-button', {
            fontSize: "24px",
            color: "black",
        }).setInteractive();

        this.replayButton.once(
            "pointerup",
            () => {
                this.scene.start("hero-attack-scene");
            },
            this
        );
        //Kode untuk berpindah scene. Diisi dengan key yang ditulis pada kode super di method constructor
    }
}