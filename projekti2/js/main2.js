document.addEventListener('DOMContentLoaded', function() {
    
    const seeMoreBtn = document.getElementById('seeMoreBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');

    
    seeMoreBtn.addEventListener('click', function () {
        modalOverlay.classList.add('open');
    });


    modalClose.addEventListener('click', function () {
        modalOverlay.classList.remove('open');
    });

    modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('open');
        }
    });

    let pct = 40;
    const progressFill = document.getElementById('progressFill');

    setInterval(function () {
        pct = pct >= 100 ? 0 : pct + 0.05;
        if (progressFill) {
            progressFill.style.width = pct + '%';
        }
    }, 300);

    const tickerInner = document.querySelector('.ticker-inner');
    
    if (tickerInner) {
        tickerInner.addEventListener('mouseenter', function () {
            tickerInner.style.animationPlayState = 'paused';
        });
        tickerInner.addEventListener('mouseleave', function () {
            tickerInner.style.animationPlayState = 'running';
        });
    }
});