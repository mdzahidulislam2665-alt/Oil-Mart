
let deferredPrompt = null;

const installBtn = document.getElementById("installBtn");

if (installBtn) {
  installBtn.style.display = "none";
}

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredPrompt = event;

  if (installBtn) {
    installBtn.style.display = "block";
  }
});

if (installBtn) {
  installBtn.addEventListener("click", async () => {
    if (!deferredPrompt) {
      alert("Chrome Menu থেকে Install App নির্বাচন করুন।");
      return;
    }

    deferredPrompt.prompt();

    const result = await deferredPrompt.userChoice;

    if (result.outcome === "accepted") {
      installBtn.style.display = "none";
    }

    deferredPrompt = null;
  });
}

window.addEventListener("appinstalled", () => {
  if (installBtn) {
    installBtn.style.display = "none";
  }
});
