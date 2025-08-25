// src/scenes/TitleScene.js

class TitleScene extends Phaser.Scene {
    constructor() {
        super('TitleScene');
    }

    // Button 클래스 사용을 위해 필요
    preload() {
        this.load.script('button', 'src/ui/Button.js');
    }

    create() {
        // 배경 이미지 추가
        this.add.image(400, 300, 'title_background').setScale(0.5);

        // '게임 시작' 버튼 생성
        this.add.image(400, 300, 'start_button')
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => {
                this.scene.start('GamePlayScene');
            });

        const buttonStyle = { fontSize: '32px', fill: '#fff' };

        // Button 클래스를 사용하여 '설정' 버튼 생성
        new Button(this, 400, 400, '설정', buttonStyle, () => {
            this.scene.start('SettingsScene');
        }).setOrigin(0.5);

        // Button 클래스를 사용하여 '크레딧' 버튼 생성
        new Button(this, 400, 450, '크레딧', buttonStyle, () => {
            this.scene.start('CreditsScene');
        }).setOrigin(0.5);

        // 배경 음악 재생 (이전과 동일)
        if (!this.sound.get('bgm')) {
            const bgm = this.sound.add('bgm', { loop: true });
            bgm.play();
        }
    }
}