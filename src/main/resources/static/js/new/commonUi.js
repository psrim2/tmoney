(function (global) {
    function formatDate(dateStr) {
        if (!dateStr) return "-";

        if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;

        if (/^\d{8}$/.test(dateStr)) {
            return dateStr.slice(0, 4) + '.' +
                dateStr.slice(4, 6) + '.' +
                dateStr.slice(6, 8);
        }

        const d = new Date(dateStr);
        if (isNaN(d)) return dateStr;

        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const dd = String(d.getDate()).padStart(2, "0");

        return `${yyyy}.${mm}.${dd}`;
    }



    function formatCarddash(value) {
        if (!value) return '';

        // 숫자 또는 * 만 허용
        const cleaned = value.replace(/[^0-9*]/g, '').slice(0, 16);

        const parts = [];
        for (let i = 0; i < cleaned.length; i += 4) {
            parts.push(cleaned.substring(i, i + 4));
        }

        return parts.join('-');
    }

    // 인증 후 
    function disableAcntBtn(btn) {
        btn.disabled = true;
        btn.classList.replace('btn-primary', 'btn-darkgray');
    }

    // 제일 처음 작성 하는 버튼
    function crudBtn(btn) {
        btn.disabled = false;
        btn.classList.replace('btn-primary', 'btn-darkgray');

    }

    // 색만 변화 수정 가능
    function ableAcntBtn(btn) {
        btn.disabled = false;
        btn.classList.replace('btn-darkgray', 'btn-primary');
    }

    // 클릭 불가 수정 완료
    function ableAcntBtnDone(btn) {
        btn.disabled = true;
        btn.classList.replace('btn-darkgray', 'btn-primary');
    }

    // second : 초
    // timerDisplay : 남은 시간을 보여 주는 태그
    // button : 디스에이블, 에이블 시키는 버튼
    // field : 디스플레이 되는 필드
    //timerInterval : 타이머 

    // option => 쿨타임 해결을 위해 추가 
    //const {isCooldown = false, onDone = null } = options
    function startTimer(seconds, timerDisplay, button, field, timerRef, veli1Ref, veli2Ref, veliBtn, input, options = {}) {

        const { isCooldown = false, onDone = null } = options
        // 기존 타이머 있으면 제거
        if (timerRef.id) {
            clearInterval(timerRef.id);
            timerRef.id = null;
        }
        let remaining = seconds;
        timerRef.remaining = seconds
        timerDisplay.style.display = 'block';
        timerDisplay.textContent = `남은 시간: ${remaining}초`;


        // 쿨타임 시작때는 버튼 잠그기! 
        if (isCooldown) {
            veliBtn.disabled = true;
            veliBtn.classList.add('btn-darkgray')
            //veliBtn.setAttribute('aria-disabled', 'true');

            button.disabled = true;
            button.classList.add('btn-darkgray')
            //button.setAttribute('aria-disabled', 'true');
        }



        timerRef.id = setInterval(() => {
            remaining--;
            timerRef.remaining = remaining
            timerDisplay.textContent = `남은 시간: ${remaining}초`;

            if (remaining <= 0) {
                clearInterval(timerRef.id);
                timerRef.id = null;

                // 쿨타임 모드 
                if (isCooldown) {
                    crudBtn(button);
                    crudBtn(veliBtn);
                    timerDisplay.style.display = 'none'
                    if (typeof onDone === 'function') {
                        onDone()
                    }
                    return
                }


                if (field) {
                    field.style.display = 'none';
                    input.value = ''
                }
                timerDisplay.textContent = '인증번호 입력 시간이 초과되었습니다. 인증을 다시 진행해주세요.';

                crudBtn(button);
                crudBtn(veliBtn);

                veli1Ref.value = false;
                veli2Ref.value = false;

                Common.modalShow({
                    title: '인증 실패',
                    message: '인증번호 입력 시간이 초과되었습니다. 인증을 다시 진행해주세요.',
                    buttons: 'close'
                });
            }
        }, 1000);
    }

    // 남은시간을 빼며 초만 나타내는 함수 

    function extractRemainText(text) {
        return text.replace(/^남은 시간:\s*/, '');
    }
    function showTimer(slotSel, timerId) {
        const slot = document.getElementById(slotSel);
        const timer = document.getElementById(timerId);
        if (!timer || !slot) return;
        slot.style.display = 'block'
        slot.appendChild(timer);
        timer.style.display = 'block'
    }




    global.CommonUi = Object.freeze({
        formatDate,
        formatCarddash,
        disableAcntBtn,
        crudBtn,
        ableAcntBtn,
        ableAcntBtnDone,
        startTimer,
        extractRemainText,
        showTimer
    });
})(window);
