class BootScene extends Phaser.Scene {
    constructor() {
        super('BootScene');
    }

    // 게임 시작 전, 리소스 로드
    preload() {
        // 이미지 로드
        this.load.image('title_background', 'assets/images/title_background.png');
        this.load.image('start_button', 'assets/images/start_button.png');

        // 스프라이트시트 로드 (JSON으로 프레임 정보와 함께)
        this.load.atlas('character', 'assets/spritesheets/character.png', 'assets/spritesheets/character.json');

        // 오디오 로드
        this.load.audio('bgm', 'assets/sounds/bgm.mp3');
        this.load.audio('click_sound', 'assets/sounds/click.mp3');
    }

    // 리소스 로드가 완료된 후 실행
    create() {
        // 로딩 완료 후, 다음 씬으로 전환
        this.scene.start('TitleScene');
    }
}