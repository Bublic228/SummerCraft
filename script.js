function copyIP(ip) {
    navigator.clipboard.writeText(ip).then(() => {
        const btn = document.querySelector(".ip-btn");
        const oldText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Скопировано!';
        btn.style.background = "#22c55e";
        btn.style.color = "#fff";
        setTimeout(() => {
            btn.innerHTML = oldText;
            btn.style.background = "#eab308";
            btn.style.color = "#0f172a";
        }, 2000);
    }).catch(err => {
        alert("Ошибка копирования. IP сервера: " + ip);
    });
}

function openTab(tabId) {
    const buttons = document.querySelectorAll(".tab-btn");
    const contents = document.querySelectorAll(".tab-content");
    buttons.forEach(btn => btn.classList.remove("active"));
    contents.forEach(content => content.classList.remove("active"));
    document.getElementById(tabId).classList.add("active");
    const activeBtn = Array.from(buttons).find(btn => btn.getAttribute("onclick").includes(tabId));
    if(activeBtn) activeBtn.classList.add("active");
}

function showReward(monitoringName) {
    const msgBox = document.getElementById("reward-message");
    msgBox.innerHTML = "⏳ Переход на " + monitoringName + "... Подождите.";
    setTimeout(() => {
        msgBox.innerHTML = "✅ Вы успешно проголосовали! Награда будет выдана в игре.";
        msgBox.style.color = "#22c55e";
        setTimeout(() => { msgBox.innerHTML = ""; }, 5000);
    }, 1500);
}

document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        }
    });
});