// Находим элементы на странице
const toggleButton = document.getElementById('toggleButton');
const hiddenImage = document.getElementById('hiddenImage');

// Добавляем "слушатель событий" на кнопку
toggleButton.addEventListener('click', function() {
    // Проверяем, скрыта ли картинка в данный момент
    if (hiddenImage.style.display === 'none') {
        // Если скрыта, показываем ее (display: block делает элемент видимым)
        hiddenImage.style.display = 'block';
    } else {
        // Если видима, скрываем ее
        hiddenImage.style.display = 'none';
    }
});