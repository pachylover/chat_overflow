class CreditsScene extends Phaser.Scene {
    constructor() {
        super('CreditsScene');
    }

    create() {
        // 배경 이미지 또는 색상 설정
        this.add.image(400, 300, 'credits_background').setScale(0.5); // 예시 이미지, BootScene에 로드 필요

        // 크레딧 텍스트
        this.add.text(400, 100, '크레딧', { fontSize: '48px', fill: '#fff' }).setOrigin(0.5);
        this.add.text(400, 250, '개발: 홍길동', { fontSize: '24px', fill: '#fff' }).setOrigin(0.5);
        this.add.text(400, 300, '음악: 이순신', { fontSize: '24px', fill: '#fff' }).setOrigin(0.5);
        this.add.text(400, 350, '아트: 김유신', { fontSize: '24px', fill: '#fff' }).setOrigin(0.5);

        // '타이틀로 돌아가기' 텍스트 버튼
        const backButton = this.add.text(400, 500, '타이틀로 돌아가기', { fontSize: '24px', fill: '#fff' }).setOrigin(0.5).setInteractive();

        // 버튼 클릭 이벤트
        backButton.on('pointerdown', () => {
            this.scene.start('TitleScene');
        });

        // 일정 시간(5초) 후 자동으로 타이틀 씬으로 전환
        this.time.delayedCall(5000, () => {
            this.scene.start('TitleScene');
        }, [], this);
    }
}