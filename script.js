const hamburgerBtn = document.getElementById('Menuicon');
const navMenu = document.querySelector('.navmenu');
const crossIcon = document.getElementById('Crossicon');

hamburgerBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

crossIcon.addEventListener('click', () => {
    navMenu.classList.remove('active');
});

navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
}); const getBookBtn = document.querySelector('.getbook');
const previewBookBtn = document.querySelector('.Previewbook');

getBookBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const pdfUrl = 'images/Grievances.pdf';
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = 'Grievances.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});

previewBookBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const pdfUrl = 'images/Grievances.pdf';
    window.open(pdfUrl, '_blank');
});

