
// heart icon
const heartCountSpan = document.querySelector('nav button span');
const heartButtons = document.querySelectorAll('.card button i.fa-heart');

let heartCount = 0;

heartButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        heartCount++;
        heartCountSpan.textContent = heartCount;
        btn.classList.add('text-red-500');
    });
});

// coins
let coins = 100;
const coinSpan = document.querySelectorAll('nav button span')[1];
coinSpan.textContent = coins;

const callHistory = document.querySelector('#cart-box');

document.querySelectorAll('.card a[href^="tel:"]').forEach(btn => {
    btn.addEventListener('click', e => {
        e.preventDefault();
        const card = btn.closest('.card');
        const name = card.querySelector('h2').textContent;
        const number = card.querySelector('span.text-xl').textContent;

        if (coins < 20) return alert("Not enough coins!");
        coins -= 20;
        coinSpan.textContent = coins;
        alert(`Calling ${name} at ${number}`);

        const div = document.createElement('div');
        div.className = "px-4 py-2 border-b border-gray-200";
        div.innerHTML = `<strong>${name}</strong><br><span>${number}</span>`;
        callHistory.appendChild(div); 
    });
});


