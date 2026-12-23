# 상담료 입금 페이지

- `index.html` 고객용: 은행 앱을 누르면 계좌번호를 복사하고 앱을 엽니다. 주소 끝 `#150000`이 안내 금액입니다.
- `staff.html` 직원용: 금액을 넣으면 고객용 주소가 담긴 QR을 만듭니다.
- `config.js` 사무실 이름, 계좌, 예금주. **평소에는 이 파일만 고치면 됩니다.**
- `banks.js` 은행 앱을 여는 주소. 특정 은행 앱이 안 열리면 여기를 고칩니다.
- `qrcode.js` QR 생성 라이브러리 (qrcode-generator 1.4.4, MIT)

입금 확인 기능은 없습니다. 고객이 "송금 마쳤어요"를 눌러도 은행 앱에서 입금을 직접 확인하세요.
고객 정보와 입금 기록은 저장하거나 전송하지 않습니다.

- 고객용: https://programmerdh-github.github.io/consult-pay/
- 직원용: https://programmerdh-github.github.io/consult-pay/staff.html

`icons/`의 은행 로고는 각 은행의 상표입니다(Google Play 앱 아이콘). 지우면 글자 버튼이 대신 나옵니다.
파일을 고친 뒤에는 `index.html`의 `?v=` 숫자를 올려야 고객 휴대폰에 바로 반영됩니다.
