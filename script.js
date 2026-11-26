// MBSI Qoriqchi — yuklab olish logikasi
const downloadBtn = document.getElementById("downloadBtn");
const statusEl = document.getElementById("status");

// Yuklab olinadigan fayl (index.html bilan bir papkada turadi)
const FILE_NAME = "curbox-android-kt-rewrite.zip";

downloadBtn.addEventListener("click", () => {
  const a = document.createElement("a");
  a.href = FILE_NAME;        // shu papkadagi ZIP fayl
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
