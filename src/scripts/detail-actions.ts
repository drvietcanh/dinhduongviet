export function initDetailActions(): void {
  const shareBtn = document.getElementById("shareRecipeBtn");
  const printBtn = document.getElementById("printRecipeBtn");

  if (shareBtn && shareBtn.dataset.detailActionInit !== "true") {
    shareBtn.dataset.detailActionInit = "true";
    shareBtn.addEventListener("click", () => {
      const title = document.title;
      const url = window.location.href;
      if (navigator.share) {
        navigator.share({ title, url }).catch(() => {});
      } else if (navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText(url)
          .then(() => {
            const status = document.getElementById("shareRecipeStatus");
            if (status) status.textContent = "Đã sao chép đường dẫn.";
          })
          .catch(() => {});
      }
    });
  }

  if (printBtn && printBtn.dataset.detailActionInit !== "true") {
    printBtn.dataset.detailActionInit = "true";
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }
}

initDetailActions();
