// Массив для хранения имён пользователей
let usernames = [];

// Получаем ссылки на DOM-элементы
const addButton = document.querySelector('#add');
const input = document.querySelector('.form-control');
const resultDiv = document.querySelector('#result');
const usersContainer = document.querySelector('.users-container');

// Функция отрисовки списка пользователей
function renderUsers() {
  // Очищаем контейнер
  usersContainer.innerHTML = '';

  // Проходим по массиву usernames и создаём элементы списка
  usernames.forEach((username, index) => {
    // Создаём элемент <li> с классами Bootstrap
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-start';
    li.setAttribute('data-index', index); // сохраняем индекс для удаления

    // Внутреннее содержимое: имя и кнопка удаления
    li.innerHTML = `
      <div class="ms-2 me-auto">${username}</div>
      <button type="button" class="user-delete btn btn-outline-primary">Х</button>
    `;

    // Добавляем элемент в контейнер
    usersContainer.appendChild(li);
  });

  // После добавления всех элементов навешиваем обработчики на кнопки удаления
  document.querySelectorAll('.user-delete').forEach(button => {
    button.addEventListener('click', (event) => {
      // Получаем родительский <li>
      const li = event.target.closest('li');
      if (li) {
        const index = li.getAttribute('data-index'); // индекс в массиве
        if (index !== null) {
          // Удаляем пользователя из массива
          usernames.splice(index, 1);
          // Перерисовываем список
          renderUsers();
          // Показываем сообщение (опционально)
          resultDiv.innerHTML = `Пользователь удалён`;
        }
      }
    });
  });
}

// Обработчик кнопки "Добавить"
addButton.addEventListener('click', () => {
  const newUser = input.value.trim(); // убираем лишние пробелы

  // Проверка на пустое имя
  if (newUser === '') {
    resultDiv.innerHTML = 'Введите имя пользователя';
    return;
  }

  // Проверка на дубликат
  if (usernames.includes(newUser)) {
    resultDiv.innerHTML = 'Такой пользователь уже есть в системе';
    return;
  }

  // Добавляем нового пользователя в массив
  usernames.push(newUser);
  // Перерисовываем список
  renderUsers();
  // Сообщение об успехе
  resultDiv.innerHTML = `Пользователь ${newUser} добавлен`;
  // Очищаем поле ввода
  input.value = '';
});

// Первоначальная отрисовка (если массив изначально не пуст)
renderUsers();