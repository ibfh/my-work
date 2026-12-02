// 密码校验：这里存的是密码的 SHA-256 哈希，不是明文。
// 换密码请按 README.md 中的方法生成新哈希后替换本值。
const PASSWORD_HASH = "2575b8725728351c4336138e5f1b84404afa89d67d96308e05da519300e9df90";

const form = document.getElementById("login-form");
const input = document.getElementById("password");
const errorEl = document.getElementById("error");
const toggle = document.getElementById("toggle");

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, "0")).join("");
}

toggle.addEventListener("click", () => {
  input.type = input.type === "password" ? "text" : "password";
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const hash = await sha256Hex(input.value.trim());
  if (hash === PASSWORD_HASH) {
    sessionStorage.setItem("jsir_auth", "1");
    document.body.classList.add("unlocked");
    setTimeout(() => { location.href = "dashboard.html"; }, 350);
  } else {
    errorEl.hidden = false;
    form.classList.remove("shake");
    void form.offsetWidth; // 重新触发抖动动画
    form.classList.add("shake");
    input.select();
  }
});