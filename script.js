// РЕГИСТРАЦИЯ
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const login = document.getElementById('regLogin').value;
        const password = document.getElementById('regPassword').value;
        const fullName = document.getElementById('regFullName').value;
        const phone = document.getElementById('regPhone').value;
        const email = document.getElementById('regEmail').value;
        
        localStorage.setItem('userLogin', login);
        localStorage.setItem('userPassword', password);
        localStorage.setItem('userFullName', fullName);
        localStorage.setItem('userPhone', phone);
        localStorage.setItem('userEmail', email);
        
        alert('✅ Регистрация прошла успешно!');
        window.location.href = 'login.html';
    });
}

// ВХОД
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const login = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        const savedLogin = localStorage.getItem('userLogin');
        const savedPassword = localStorage.getItem('userPassword');
        
        if (login === savedLogin && password === savedPassword) {
            alert('🔓 Добро пожаловать!');
            window.location.href = 'dashboard.html';
        } else {
            alert('❌ Неверный логин или пароль!');
        }
    });
}

// ЗАЯВКА
const appForm = document.getElementById('applicationForm');
if (appForm) {
    appForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('📨 Заявка отправлена!');
        window.location.href = 'dashboard.html';
    });
}

// ОТЗЫВ
const reviewBtn = document.getElementById('submitReview');
if (reviewBtn) {
    reviewBtn.addEventListener('click', () => {
        const text = document.getElementById('reviewText')?.value;
        if (text && text.trim() !== '') {
            alert('⭐ Спасибо за отзыв!');
            document.getElementById('reviewText').value = '';
        } else {
            alert('✏️ Напишите текст отзыва');
        }
    });
}

// АДМИНКА: ФИЛЬТР
const filterInput = document.getElementById('filterInput');
if (filterInput) {
    filterInput.addEventListener('input', (e) => {
        const filter = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('#applicationsTable tbody tr');
        rows.forEach(row => {
            const status = row.querySelector('.status')?.innerText.toLowerCase() || '';
            row.style.display = status.includes(filter) ? '' : 'none';
        });
    });
}

// АДМИНКА: СМЕНА СТАТУСА
document.querySelectorAll('.changeStatus').forEach(btn => {
    btn.addEventListener('click', () => {
        const row = btn.closest('tr');
        const statusCell = row.querySelector('.status');
        if (btn.innerText.includes('Идет обучение')) {
            statusCell.innerText = 'Идет обучение';
            btn.innerText = '→ Завершено';
            alert('Статус: "Идет обучение"');
        } else if (btn.innerText.includes('Завершено')) {
            statusCell.innerText = 'Обучение завершено';
            btn.disabled = true;
            btn.innerText = '✓ Завершено';
            alert('Статус: "Обучение завершено"');
        }
    });
});

// СЛАЙДЕР (объединённый)
const slider = document.querySelector('.slider');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');

if (slider && slider.children.length > 0) {
    const slides = Array.from(slider.children);
    const totalSlides = slides.length;
    let currentIndex = 0;
    
    function scrollToSlide(index) {
        if (index < 0) index = 0;
        if (index >= totalSlides) index = totalSlides - 1;
        slides[index].scrollIntoView({ behavior: 'smooth', inline: 'start' });
        currentIndex = index;
    }
    
    if (prevBtn) prevBtn.addEventListener('click', () => scrollToSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => scrollToSlide(currentIndex + 1));
    
    setInterval(() => {
        currentIndex = (currentIndex + 1) % totalSlides;
        slides[currentIndex].scrollIntoView({ behavior: 'smooth', inline: 'start' });
    }, 3000);
}