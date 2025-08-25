// src/ui/Button.js

class Button extends Phaser.GameObjects.Text {
    constructor(scene, x, y, text, style, callback) {
        super(scene, x, y, text, style);

        // 버튼 상호작용 설정
        this.setInteractive({ useHandCursor: true })
            .on('pointerdown', () => {
                if (callback) {
                    callback();
                }
            })
            .on('pointerover', () => this.setStyle({ fill: '#ff0' })) // 호버 시 색상 변경
            .on('pointerout', () => this.setStyle({ fill: style.fill })); // 호버 해제 시 원래 색상으로 복귀

        // Scene에 버튼 추가
        scene.add.existing(this);
    }
}