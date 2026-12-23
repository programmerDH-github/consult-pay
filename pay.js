(() => {
const P = window.PAY, $ = i => document.getElementById(i);
const digits = P.account.replace(/\D/g, "");
const ua = navigator.userAgent;
const isAndroid = /Android/i.test(ua);
const isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
let amt = 0, last = null;

function readAmount() {
  const h = location.hash.slice(1);
  amt = /^\d{1,9}$/.test(h) ? Number(h) : 0;
  const t = amt.toLocaleString("ko-KR") + "원";
  $("amount").textContent = $("doneAmount").textContent = $("afterAmount").textContent = t;
  $("amountHint").textContent = amt ? `은행 앱에서 ${t}을 입력해 주세요.` : "안내받으신 금액을 은행 앱에서 입력해 주세요.";
  $("amountRow").hidden = $("copyAmount").hidden = $("doneAmountRow").hidden = $("afterAmountRow").hidden = !amt;
}
function view(id) {
  for (const v of ["choose", "after", "done"]) $(v).hidden = v !== id;
  scrollTo(0, 0);
}
function say(text) { $("status").textContent = text; }

async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
  const t = document.createElement("textarea");
  t.value = text; t.readOnly = true; t.className = "offscreen";
  document.body.append(t); t.select(); t.setSelectionRange(0, text.length);
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (e) {}
  t.remove();
  return ok;
}
function appUrl(b, fill = true) {
  let u = isAndroid ? b.android : b.ios;
  if (b.name === "토스") {
    // 비공식 주소 형식: 토스만 계좌와 금액을 미리 채울 수 있음
    u = fill ? "supertoss://send?bank=" + encodeURIComponent(P.bank.replace(/은행$/, "")) +
      "&accountNo=" + digits + (amt ? "&amount=" + amt : "") : "supertoss://";
  }
  if (!isAndroid) return u;
  const [scheme, rest] = u.split("://");
  return `intent://${rest}#Intent;scheme=${scheme};package=${b.pkg};end`;
}
async function openBank(b, fill = true) {
  const text = fill && !b.digitsOnly ? P.bank + " " + digits : digits;
  if (!await copy(text)) {
    view("choose");
    say("복사하지 못했습니다. 위의 계좌번호를 길게 눌러 복사해 주세요.");
    return;
  }
  if (!isAndroid && !isIOS) {
    say("계좌번호를 복사했습니다. 은행 앱은 휴대폰에서만 열립니다.");
    return;
  }
  last = b; say("");
  $("afterBank").textContent = b.name;
  view("after");
  (window.__go || (u => { location.href = u; }))(appUrl(b, fill));
}
function tile(b) {
  const el = document.createElement("button"), m = document.createElement("span"), n = document.createElement("span");
  el.className = "bank"; m.className = "mark"; m.textContent = b.mark;
  m.style.background = b.bg; m.style.color = b.fg; m.setAttribute("aria-hidden", "true");
  // 로고 그림이 없거나 안 뜨면 글자 버튼이 그대로 보입니다.
  const img = new Image(56, 56);
  img.alt = ""; img.onerror = () => img.remove(); img.src = "icons/" + b.pkg + ".webp";
  m.append(img);
  n.textContent = b.name; el.append(m, n);
  el.onclick = () => openBank(b);
  return el;
}

document.querySelectorAll("[data-t]").forEach(e => { e.textContent = P[e.dataset.t]; });
$("demo").hidden = !P.demo;
if (P.phone) { $("call").hidden = false; $("call").href = "tel:" + P.phone.replace(/[^\d+]/g, ""); $("call").textContent = "문의 " + P.phone; }
BANKS.forEach((b, i) => $(i < MAIN_BANKS ? "banks" : "moreBanks").append(tile(b)));
$("more").onclick = () => {
  const open = $("moreBanks").hidden;
  $("moreBanks").hidden = !open;
  $("more").setAttribute("aria-expanded", open);
  $("more").textContent = open ? "다른 은행 접기" : "다른 은행 보기";
};
$("copyAccount").onclick = async () => say(await copy(digits) ? "계좌번호를 복사했습니다." : "복사하지 못했습니다. 계좌번호를 길게 눌러 주세요.");
$("copyAmount").onclick = async () => say(await copy(String(amt)) ? "금액을 복사했습니다." : "복사하지 못했습니다.");
$("finish").onclick = () => view("done");
$("other").onclick = $("back").onclick = () => view("choose");
$("retry").onclick = () => last && openBank(last, false);
addEventListener("hashchange", readAmount);
readAmount(); view("choose");
})();
