
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelector('.slides');
    if (!slides) return; 

    const slideItems = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const controlBtns = document.querySelectorAll('.control-btn');

    let currentSlide = 0;
    let autoPlayInterval;
    const slideCount = slideItems.length;

    function goToSlide(slideIndex) {
        if (slideIndex < 0) currentSlide = slideCount - 1;
        else if (slideIndex >= slideCount) currentSlide = 0;
        else currentSlide = slideIndex;

        slides.style.transform = `translateX(-${currentSlide * 100}%)`;

        controlBtns.forEach((btn, index) => {
            btn.classList.toggle('active', index === currentSlide);
        });
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(() => goToSlide(currentSlide + 1), 4000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    startAutoPlay();

    prevBtn.addEventListener('click', () => {
        goToSlide(currentSlide - 1);
        stopAutoPlay(); 
        startAutoPlay();
    });

    nextBtn.addEventListener('click', () => {
        goToSlide(currentSlide + 1);
        stopAutoPlay(); // 
        startAutoPlay();
    });

    controlBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            goToSlide(index);
            stopAutoPlay();
            startAutoPlay();
        });
    });

    document.querySelector('.slider').addEventListener('mouseenter', stopAutoPlay);
    document.querySelector('.slider').addEventListener('mouseleave', startAutoPlay);
});

function generateCaptcha() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    let captcha = '';
    const length = 6;
    for (let i = 0; i < length; i++) {
        captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return captcha;
}

function createCaptchaElement(captchaText) {
    const captchaImage = document.getElementById('captchaImage');
    if (!captchaImage) return;

    captchaImage.innerHTML = '';

    for (let i = 0; i < captchaText.length; i++) {
        const charSpan = document.createElement('span');
        charSpan.textContent = captchaText[i];
        const rotate = Math.floor(Math.random() * 20) - 10;
        const scale = 0.9 + Math.random() * 0.2;
        charSpan.style.display = 'inline-block';
        charSpan.style.transform = `rotate(${rotate}deg) scale(${scale})`;
        charSpan.style.margin = '0 2px';
        captchaImage.appendChild(charSpan);
    }

    return captchaText;
}

let currentCaptcha = '';

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    currentCaptcha = generateCaptcha();
    createCaptchaElement(currentCaptcha);

    document.getElementById('refreshCaptcha').addEventListener('click', function() {
        currentCaptcha = generateCaptcha();
        createCaptchaElement(currentCaptcha);
        document.getElementById('captchaInput').value = '';
    });

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const captcha = document.getElementById('captchaInput').value.trim();
        const agreement = document.getElementById('soglasie').checked;

        if (!name || !phone) {
            alert('Заполните Имя и Телефон');
            return;
        }

        if (captcha.toUpperCase() !== currentCaptcha.toUpperCase()) {
            alert('Неверный код с картинки');
            currentCaptcha = generateCaptcha();
            createCaptchaElement(currentCaptcha);
            document.getElementById('captchaInput').value = '';
            return;
        }

        if (!agreement) {
            alert('Необходимо дать согласие на обработку персональных данных');
            return;
        }

        alert('Сообщение отправлено!');
        contactForm.reset();
        currentCaptcha = generateCaptcha();
        createCaptchaElement(currentCaptcha);
    });
});