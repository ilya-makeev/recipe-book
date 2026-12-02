const modal = document.getElementById('modal');
const titleEl = document.querySelector('.modal__title');
const listEl = document.querySelector('.modal__list');
const textEl = document.querySelector('.modal__text');
const imgEl = document.querySelector('.modal__img');

let prevOverflow = '';


function openModal(btn) {
    // Заполняем титульник и основной текст
    titleEl.textContent = btn.dataset.title || '';
    textEl.textContent = btn.dataset.text || '';

    // считываем список
    let ingredients = [];
    try {ingredients = JSON.parse(btn.dataset.list || '[]'); }
    catch (e) {console.warn('Битый data-list', btn.dataset.list); }

    // очищаем список перед наполнением
    listEl.innerHTML = '';

    // заполняем список
    ingredients.forEach(t => {
        const li = document.createElement('li');
        li.textContent = t;
        listEl.appendChild(li);
        
    });

    prevOverflow = document.body.style.overflow;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

document.querySelector('.recipe__list').addEventListener('click', (e) => {
    const btn = e.target.closest('.recipe-card__btn');
    if(!btn) return;
    openModal(btn);
})


function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';

}

// делегирование
modal.addEventListener('click', (e) => {
    if(e.target.closest('.modal-close__btn') || e.target === target) {
        closeModal();
    }
});