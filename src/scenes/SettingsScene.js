class SettingsScene extends Phaser.Scene {
    constructor() {
        super('SettingsScene');
        // 볼륨 변수를 Scene에 저장
        this.bgmVolume = 0.5;
        this.sfxVolume = 0.5;
    }

    create() {
        // 배경 이미지 또는 색상 설정
        this.add.rectangle(400, 300, 800, 600, 0x333333);

        // '설정' 타이틀
        this.add.text(400, 100, '설정', { fontSize: '48px', fill: '#fff' }).setOrigin(0.5);

        // BGM 볼륨 슬라이더
        this.add.text(200, 200, 'BGM 볼륨', { fontSize: '24px', fill: '#fff' });
        const bgmSlider = this.add.rexUI.add.slider({
            x: 500, y: 210,
            width: 300,
            height: 20,
            orientation: 'x',
            track: this.add.rexUI.add.roundRectangle(0, 0, 0, 0, 10, 0x888888),
            thumb: this.add.rexUI.add.roundRectangle(0, 0, 0, 0, 10, 0xffffff),
            value: this.bgmVolume,
            space: {
                left: 10, right: 10, top: 10, bottom: 10
            }
        }).layout();

        // BGM 볼륨 텍스트
        const bgmVolumeText = this.add.text(500, 250, `볼륨: ${Math.floor(this.bgmVolume * 100)}`, { fontSize: '20px', fill: '#fff' }).setOrigin(0.5);

        bgmSlider.on('valuechange', (value) => {
            this.bgmVolume = value;
            bgmVolumeText.setText(`볼륨: ${Math.floor(this.bgmVolume * 100)}`);
            this.sound.get('bgm').setVolume(this.bgmVolume);
        });

        // SFX 볼륨 슬라이더
        this.add.text(200, 300, '효과음 볼륨', { fontSize: '24px', fill: '#fff' });
        const sfxSlider = this.add.rexUI.add.slider({
            x: 500, y: 310,
            width: 300,
            height: 20,
            orientation: 'x',
            track: this.add.rexUI.add.roundRectangle(0, 0, 0, 0, 10, 0x888888),
            thumb: this.add.rexUI.add.roundRectangle(0, 0, 0, 0, 10, 0xffffff),
            value: this.sfxVolume,
            space: {
                left: 10, right: 10, top: 10, bottom: 10
            }
        }).layout();

        // SFX 볼륨 텍스트
        const sfxVolumeText = this.add.text(500, 350, `볼륨: ${Math.floor(this.sfxVolume * 100)}`, { fontSize: '20px', fill: '#fff' }).setOrigin(0.5);

        sfxSlider.on('valuechange', (value) => {
            this.sfxVolume = value;
            sfxVolumeText.setText(`볼륨: ${Math.floor(this.sfxVolume * 100)}`);
            // 모든 효과음의 볼륨을 조절하는 로직 추가 필요
        });

        // '타이틀로 돌아가기' 버튼
        const backButton = this.add.text(400, 500, '타이틀로 돌아가기', { fontSize: '32px', fill: '#fff' }).setOrigin(0.5).setInteractive();
        backButton.on('pointerdown', () => {
            this.scene.start('TitleScene');
        });
    }
}