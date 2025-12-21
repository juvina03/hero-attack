import Phaser, { Scale } from 'phaser'

import HeroAttackScene from './HeroAttack';
import StartScene from './StartScene';
import OverScene from './OverScene';
import GameOverScene from './GameOverScene';

const config = {
	type: Phaser.AUTO,
	parent: 'app',
	width: 400,
	height: 600,
	physics: {
		default: 'arcade',
		arcade: {
			//gravity: { y: 200 },
			debug: true,
		},
	},
	scene: [StartScene, HeroAttackScene, OverScene, GameOverScene],
	Scale:{
		mode: Phaser.Scale.FIT,
		autoCenter:Phaser.Scale.CENTER_BOTH,
	},
}

export default new Phaser.Game(config)
