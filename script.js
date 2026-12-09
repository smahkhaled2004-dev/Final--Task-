document.addEventListener("DOMContentLoaded", function () {
    const welcomeBtn = document.getElementById("welcomeBtn");
    const welcomeMessage = document.getElementById("welcomeMessage");
    const toggleUsageBtn = document.getElementById("toggleUsageBtn");
    const usageSection = document.getElementById("usageSection");

    if (welcomeBtn && welcomeMessage) {
        welcomeBtn.addEventListener("click", function () {
            welcomeMessage.textContent =
                "أهلاً بكم في صفحتنا البحثية (الذكاء الاصطناعي للمطورين) - إعداد: سماح خالد عبدالدايم احمد (2502503).";
            welcomeMessage.style.display = "block";
        });
    }

    if (toggleUsageBtn && usageSection) {
        toggleUsageBtn.addEventListener("click", function () {
            const currentDisplay = window.getComputedStyle(usageSection).display;
            usageSection.style.display = currentDisplay === "none" ? "block" : "none";
        });
    }
});