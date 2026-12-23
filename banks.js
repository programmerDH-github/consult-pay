// 은행 앱을 여는 주소. 은행이 앱을 개편하면 바뀔 수 있습니다. (2026-12-23 조사)
// [이름, 버튼 글자, 배경색, 글자색, iOS 주소, 안드로이드 주소, 안드로이드 패키지, 숫자만 복사]
// 마지막 칸이 true 면 은행 이름 없이 계좌번호 숫자만 복사합니다.
window.BANKS = [
  ["카카오뱅크","kakao","#fee500","#1e1e1e","kakaobank://","kakaobank://","com.kakaobank.channel"],
  ["국민은행","KB","#ffbc00","#40372c","kbbank://","kbbank://call","com.kbstar.kbbank"],
  ["토스","toss","#0064ff","#ffffff","supertoss://send","supertoss://send","viva.republica.toss"],
  ["우리은행","WON","#0067ac","#ffffff","NewSmartPib://","wooribank://","com.wooribank.smart.npib"],
  ["신한은행","SOL","#0046ff","#ffffff","shinhanSol://","shinhansol://","com.shinhan.sbanking"],
  ["하나은행","하나","#008485","#ffffff","hanabank-oqf://","hanabank-oqf://","com.hanabank.oqf"],
  ["NH콕뱅크","콕","#00843d","#ffffff","nhcok://","nhcok://","nh.smart.nhcok"],
  ["NH스마트","NH","#0a4da2","#ffffff","newnhsmartbanking://","newnhsmartbanking://","nh.smart.banking"],
  ["기업은행","IBK","#004a9c","#ffffff","ionebank://","ionebank://","com.ibk.android.ionebank",true],
  ["전북은행","JB","#1f3f93","#ffffff","jbprivatebank://","jbprivatebank://","kr.co.jbbank.privatebank"],
  ["케이뱅크","K","#0a0a8c","#ffffff","ukbanksmartbankrelay://","ukbanksmartbankshortcut://","com.kbankwith.smartbank"],
  ["NH올원뱅크","올원","#3f8f29","#ffffff","nhallone://","nhallone://","com.nonghyup.nhallonebank"],
  // 여기부터 "다른 은행 보기"를 눌러야 나옵니다.
  ["새마을금고","MG","#0072bc","#ffffff","kfccsb://","kfccsb://","com.smg.spbs"],
  ["우체국","우체국","#c8202f","#ffffff","com.epost.psf.sd://","com.epost.psf.sd://","com.epost.psf.sdsi"],
  ["iM뱅크","iM","#00a28a","#06231f","mbanking://open","mbanking://open","kr.co.dgb.dgbm"],
  ["부산은행","BNK","#b8182b","#ffffff","bslink://call","bslink://call","kr.co.busanbank.mbp"],
  ["SC제일은행","SC","#0b6b3a","#ffffff","scbmobile://","scbmobile://","com.scbank.ma30"],
  ["제주은행","제주","#1a4fa0","#ffffff","newjbanksmart://action","newjbanksmart://action","com.jejubank.smartnew"]
].map(([name,mark,bg,fg,ios,android,pkg,digitsOnly=false])=>({name,mark,bg,fg,ios,android,pkg,digitsOnly}));
window.MAIN_BANKS = 12;
