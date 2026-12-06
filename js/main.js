// Auto-deteksi format foto (.jpg, .jpeg, .png, .webp, dll) di semua halaman
document.addEventListener("DOMContentLoaded", () => {
  const extensions = [".jpg", ".jpeg", ".png", ".webp", ".JPG", ".JPEG", ".PNG", ".jpg.png", ".jpg.jpeg"];

  function resolveImage(basePath, onSuccess) {
    let idx = 0;
    function tryNext() {
      if (idx >= extensions.length) return;
      const testUrl = basePath + extensions[idx++];
      const tester = new Image();
      tester.onload = () => onSuccess(testUrl);
      tester.onerror = tryNext;
      tester.src = testUrl;
    }
    tryNext();
  }

  // Cek semua tag <img>
  document.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("src");
    if (!src || !src.includes("assets/images/")) return;
    const basePath = src.replace(/\.[^/.]+$/, "");
    img.onerror = function () {
      this.onerror = null;
      resolveImage(basePath, (validUrl) => {
        this.src = validUrl;
      });
    };
  });

  // Cek semua background-image (Hero & Page Banner)
  document.querySelectorAll("[style*='background-image']").forEach((el) => {
    const match = el.style.backgroundImage.match(/url\(['"]?(.*?)['"]?\)/);
    if (!match || !match[1].includes("assets/images/")) return;
    const basePath = match[1].replace(/\.[^/.]+$/, "");
    resolveImage(basePath, (validUrl) => {
      el.style.backgroundImage = `url('${validUrl}')`;
    });
  });
});