// MBSI Qoriqchi — yuklab olish logikasi
const downloadBtn = document.getElementById("downloadBtn");
const statusEl = document.getElementById("status");

// Yuklab olinadigan fayl (index.html bilan bir papkada turadi)
const FILE_NAME = "MBSI-Qoriqchi-V3.apk";
// Ilova versiyasi: yangi APK qo'yilganda shu raqam ham oshiriladi, shunda brauzer eski nusxani bermaydi
const APP_VERSION = "11";

downloadBtn.addEventListener("click", () => {
  const a = document.createElement("a");
  a.href = FILE_NAME + "?v=" + APP_VERSION;        // shu papkadagi APK fayl
  a.download = FILE_NAME;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  statusEl.textContent = "✓ Yuklab olish boshlandi: " + FILE_NAME;
  statusEl.classList.add("show");

  downloadBtn.classList.add("done");
  downloadBtn.querySelector(".btn-text").textContent = "Yuklab olinmoqda…";
  setTimeout(() => {
    downloadBtn.classList.remove("done");
    downloadBtn.querySelector(".btn-text").textContent = "Yuklab olish";
  }, 2500);
});
