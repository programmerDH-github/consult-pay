(() => {
const P = window.PAY, $ = i => document.getElementById(i), MAX = 100000000;
const page = new URL("index.html", location.href).href;
const isFile = location.protocol === "file:";
const base = (P.siteUrl || (isFile ? "https://example.com/" : page.replace(/index\.html$/, ""))).split("#")[0];
let amt = 0;
function set(n) {
  amt = Math.min(Math.max(n || 0, 0), MAX);
  $("amt").value = amt ? amt.toLocaleString("ko-KR") : "";
  $("amount").textContent = amt ? amt.toLocaleString("ko-KR") + "원" : "금액 미지정";
  const q = qrcode(0, "M");
  q.addData(base + (amt ? "#" + amt : "")); q.make();
  $("qr").innerHTML = q.createSvgTag({ cellSize: 8, margin: 32, scalable: true });
}
const unpublished = isFile && !P.siteUrl;
$("demo").hidden = !P.demo && !unpublished;
if (unpublished) $("demo").textContent = "아직 인터넷에 올리지 않아 이 QR은 사용할 수 없습니다. 고객에게 보여주거나 인쇄하지 마세요.";
$("show").disabled = $("print").disabled = unpublished; $("who").textContent = P.office;
$("amt").oninput = e => set(Number(e.target.value.replace(/\D/g, "")));
document.querySelectorAll("[data-add]").forEach(b => { b.onclick = () => set(amt + Number(b.dataset.add)); });
$("clear").onclick = () => { set(0); $("amt").focus(); };
$("preview").onclick = () => open(page + (amt ? "#" + amt : ""), "_blank");
$("print").onclick = () => print();
$("show").onclick = () => {
  const on = document.body.classList.toggle("show");
  $("show").textContent = on ? "돌아가기" : "고객에게 크게 보여주기";
};
set(Number((location.hash.match(/^#(\d{1,9})$/) || [])[1]));
})();
