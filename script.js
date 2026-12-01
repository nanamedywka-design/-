// Кнопка "Рассчитать стоимость": надпись "В разработке", без скролла
function showInDevelopment() {
    const note = document.getElementById('in-dev-note');
    if (!note) return;
    note.textContent = 'В разработке. Звоните, пишите.';
}

// Плавный скролл к контактам по клику на "Контакты" в шапке
// (якорь #contacts на секции контактов; скролл делает html { scroll-behavior: smooth; } в style.css)
document.addEventListener('DOMContentLoaded', function() {
    const contactsLink = document.querySelector('header nav a[href="#contacts"]');
    if (contactsLink) {
        contactsLink.addEventListener('click', function(e) {
            const target = document.getElementById('contacts');
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
            // если #contacts нет на странице — пусть браузер сам разберётся с якорем
        });
    }
});