document.addEventListener('DOMContentLoaded', () => {
    const treat = document.getElementById('treat-img');
    const treatContainer = document.getElementById('treat-container');
    const mouthZone = document.getElementById('mouth-zone');
    const successOverlay = document.getElementById('success-overlay');
    const resetBtn = document.getElementById('reset-btn');
    const successVideo = document.getElementById('success-video');
    const kinaContainer = document.getElementById('kina-container');

    // 初期位置を保存
    const initialTreatPos = {
        bottom: '50px',
        right: '50px',
        left: 'auto',
        top: 'auto'
    };

    let isDragging = false;
    let startX, startY, initialLeft, initialTop;

    // マウス/タッチ移動のハンドラー
    const moveHandler = (e) => {
        if (!isDragging) return;
        e.preventDefault();

        const clientX = e.clientX || e.touches[0].clientX;
        const clientY = e.clientY || e.touches[0].clientY;

        const dx = clientX - startX;
        const dy = clientY - startY;

        treatContainer.style.transform = `translate(${dx}px, ${dy}px)`;
    };

    // マウス/タッチ終了のハンドラー
    const endHandler = (e) => {
        if (!isDragging) return;
        isDragging = false;

        // 当たり判定チェック
        const treatRect = treat.getBoundingClientRect();
        const mouthRect = mouthZone.getBoundingClientRect();

        // 中心点同士の距離などが本来は良いが、今回は重なり判定で簡易実装
        const overlap = !(treatRect.right < mouthRect.left ||
            treatRect.left > mouthRect.right ||
            treatRect.bottom < mouthRect.top ||
            treatRect.top > mouthRect.bottom);

        if (overlap) {
            triggerSuccess();
        } else {
            // 元に戻るアニメーション
            treatContainer.style.transition = 'transform 0.3s ease';
            treatContainer.style.transform = 'translate(0, 0)';
            setTimeout(() => {
                treatContainer.style.transition = ''; // トランジションをリセット
            }, 300);
        }

        document.removeEventListener('mousemove', moveHandler);
        document.removeEventListener('mouseup', endHandler);
        document.removeEventListener('touchmove', moveHandler);
        document.removeEventListener('touchend', endHandler);
    };

    // 初期化：ドラッグイベント設定
    treatContainer.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;

        // トランジションを一時的に無効化（追従性向上のため）
        treatContainer.style.transition = 'none';

        document.addEventListener('mousemove', moveHandler);
        document.addEventListener('mouseup', endHandler);
    });

    // スマホ対応
    treatContainer.addEventListener('touchstart', (e) => {
        isDragging = true;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        treatContainer.style.transition = 'none';
        document.addEventListener('touchmove', moveHandler, { passive: false });
        document.addEventListener('touchend', endHandler);
    });

    // 成功演出
    function triggerSuccess() {
        // おやつを消す
        treat.style.visibility = 'hidden';

        // オーバーレイを表示
        setTimeout(() => {
            successOverlay.classList.remove('hidden');

            // 動画再生
            successVideo.hidden = false;
            successVideo.currentTime = 0;
            successVideo.play().catch(e => console.log('Video play failed:', e));

            // 音声再生
            const successAudio = document.getElementById('success-audio');
            if (successAudio) {
                successAudio.currentTime = 0;
                successAudio.play().catch(e => console.log('Audio play failed:', e));
            }

            // 可愛いメッセージアニメーションなどをここに追加可能
        }, 200);
    }

    // リセット処理
    resetBtn.addEventListener('click', () => {
        successOverlay.classList.add('hidden');
        successVideo.pause();
        successVideo.hidden = true;

        // おやつを復活させて元の位置へ
        treat.style.visibility = 'visible';
        treatContainer.style.transition = 'transform 0.5s ease';
        treatContainer.style.transform = 'translate(0, 0)';

        setTimeout(() => {
            treatContainer.style.transition = '';
        }, 500);
    });
});
