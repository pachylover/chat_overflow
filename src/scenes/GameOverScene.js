class GameOverScene extends Phaser.Scene {
    constructor() {
        super('GameOverScene');
        this.finalScore = 0;
    }

    // GamePlayScene에서 전달받은 데이터 (점수) 처리
    init(data) {
        this.finalScore = data.score;
    }

    create() {
        // 배경 이미지 또는 색상 설정
        this.add.rectangle(400, 300, 800, 600, 0x000000, 0.7);

        // '게임 오버' 타이틀
        this.add.text(400, 150, '게임 오버!', { fontSize: '64px', fill: '#fff' }).setOrigin(0.5);

        // 최종 점수 표시
        this.add.text(400, 250, `최종 점수: ${this.finalScore}`, { fontSize: '48px', fill: '#fff' }).setOrigin(0.5);

        // '다시 시작' 버튼
        const restartButton = this.add.text(400, 400, '다시 시작', { fontSize: '32px', fill: '#fff' }).setOrigin(0.5).setInteractive();
        restartButton.on('pointerdown', () => {
            // GamePlayScene으로 전환
            this.scene.start('GamePlayScene');
        });

        // '타이틀로' 버튼
        const titleButton = this.add.text(400, 470, '타이틀로', { fontSize: '32px', fill: '#fff' }).setOrigin(0.5).setInteractive();
        titleButton.on('pointerdown', () => {
            // TitleScene으로 전환
            this.scene.start('TitleScene');
        });
    }
}