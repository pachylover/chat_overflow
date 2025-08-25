// main.js

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            debug: false
        }
    },
    scene: [
        BootScene,
        TitleScene,
        SettingsScene,
        CreditsScene,
        GamePlayScene,
        GameOverScene
    ],
    plugins: {
        scene: [
            {
                key: 'rexUI',
                plugin: RexPlugins.UI,
                mapping: 'rexUI'
            }
        ]
    }
};

const game = new Phaser.Game(config);