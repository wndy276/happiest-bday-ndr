function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    document.getElementById(pageId).classList.add('active');

    if (pageId === 'ending-page') {
        runConfetti();
    }
}

function runConfetti() {
    const confettiContainer = document.getElementById('confetti');
    confettiContainer.innerHTML = '🎉🥳🎂✨'; 
    confettiContainer.style.fontSize = '3em';
    
}