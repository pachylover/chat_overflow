class GamePlayScene extends Phaser.Scene {
    constructor() {
        super('GamePlayScene');
        this.score = 0;
    }

    create() {
        // 배경 설정
        this.add.rectangle(400, 300, 800, 600, 0x000000);

        // 플레이어 생성
        this.player = this.add.sprite(100, 300, 'character', 'idle_1.png').setScale(2);
        this.anims.create({
            key: 'run',
            frames: this.anims.generateFrameNames('character', {
                start: 1, end: 4, prefix: 'run_'
            }),
            frameRate: 10,
            repeat: -1
        });

        // 적 그룹 생성
        this.enemies = this.physics.add.group({
            key: 'enemy',
            repeat: 5,
            setXY: { x: 800, y: 300, stepX: 150 }
        });

        // 점수 텍스트 생성
        this.scoreText = this.add.text(16, 16, '점수: 0', {
            fontSize: '32px',
            fill: '#fff'
        });

        // 키보드 입력 설정
        this.cursors = this.input.keyboard.createCursorKeys();

        // 충돌 처리
        this.physics.add.collider(this.player, this.enemies, this.onHitEnemy, null, this);
    }

    update() {
        // 플레이어 움직임
        if (this.cursors.left.isDown) {
            this.player.x -= 5;
            this.player.play('run', true);
            this.player.flipX = true;
        } else if (this.cursors.right.isDown) {
            this.player.x += 5;
            this.player.play('run', true);
            this.player.flipX = false;
        } else {
            this.player.anims.stop();
        }

        // 적 움직임
        this.enemies.children.each(enemy => {
            enemy.x -= 2;
            if (enemy.x < 0) {
                enemy.x = 800;
                this.score += 10;
                this.scoreText.setText('점수: ' + this.score);
            }
        });

        // 게임 오버 조건 (예: 플레이어가 화면 밖으로 나갈 때)
        if (this.player.x < -50 || this.player.x > 850) {
            this.gameOver();
        }
    }

    // 적과 충돌 시 호출되는 함수
    onHitEnemy(player, enemy) {
        // 충돌한 적을 비활성화하고 제거
        enemy.disableBody(true, true);
        this.gameOver();
    }

    // 게임 오버 처리
    gameOver() {
        // 현재 Scene을 멈추고 GameOverScene 시작, 점수 전달
        this.scene.start('GameOverScene', { score: this.score });
    }
}