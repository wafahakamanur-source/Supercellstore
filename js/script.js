// AI Response Logic
const aiResponses = {
    "rekomendasi item": "Kami rekomendasikan Kaos Barbarian & Mousepad Clash Edition!",
    "produk murah": "Sticker Pack (Rp35k) & Keychain (Rp45k) paling murah!",
    "top up murah": "Paket 500 Gems hanya Rp49.000!",
    "halo": "Halo Chief! Selamat datang di Clash Store!"
};

function getAIResponse(msg) {
    for (let key in aiResponses) {
        if (msg.toLowerCase().includes(key)) return aiResponses[key];
    }
    return "Coba tanya: rekomendasi item, produk murah, atau top up murah.";
}

// Login Validation
if (window.location.pathname.includes('login.html')) {
    document.getElementById('loginForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        let user = document.getElementById('username').value;
        let pass = document.getElementById('password').value;
        if (user === 'admin' && pass === '12345') {
            alert('Login berhasil!');
            window.location.href = 'store.html';
        } else alert('Username atau password salah!');
    });
}

// Register Validation
if (window.location.pathname.includes('signup.html')) {
    document.getElementById('signupForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        let pass = document.getElementById('regPassword').value;
        let confirm = document.getElementById('confirmPassword').value;
        if (pass !== confirm) alert('Password tidak cocok!');
        else alert('Register berhasil! Silakan login.');
    });
}

// Top Up Logic
document.getElementById('buyTopupBtn')?.addEventListener('click', () => {
    alert('Top up berhasil! Terima kasih Chief.');
});

// Chat Logic
const chatToggle = document.getElementById('chatToggleBtn');
const chatWindow = document.getElementById('chatWindow');
chatToggle?.addEventListener('click', () => chatWindow.style.display = 'flex');
document.getElementById('closeChatBtn')?.addEventListener('click', () => chatWindow.style.display = 'none');
document.getElementById('sendChatBtn')?.addEventListener('click', () => {
    let input = document.getElementById('chatInput').value;
    let reply = getAIResponse(input);
    document.getElementById('chatBody').innerHTML += `<div class="user-message">${input}</div><div class="ai-message">${reply}</div>`;
    document.getElementById('chatInput').value = '';
});