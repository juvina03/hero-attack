import Phaser from "phaser";

export default class StartScene extends Phaser.Scene {
  constructor() {
    super("start-scene");
  }

  init(data) {
    this.playButton = undefined;
    //this.score = data.score;
  }

  preload() {
    this.load.image("background", "images/bg-01.jpg");
    //this.load.image("replay-button", "images/replay.png");
  }

  create() {
    this.add.image(200, 280, "background").setScale(0.85);
    this.add.text(70, 260, "Hero Attack", {
        fontSize: "40px",
        fontStyle: "italic",
        color: "rgb(90, 61, 18)",
    }).setDepth(2);

    //play button
    this.playButton = this.add.text(120, 320, 'Play Now', {
        fontSize: "32px", 
        color:"rgb(60, 50, 35)",
        fontStyle: "bold"
    }).setInteractive().setDepth(1);

    this.playButton.once("pointerup", () => {
          this.scene.start("hero-attack-scene");
        },
        this
      );
      //Kode untuk berpindah scene. Diisi dengan key yang ditulis pada kode super di method constructor
  }
}
