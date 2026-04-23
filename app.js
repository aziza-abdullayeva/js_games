// JS Codes

const button = document.querySelector(".btn");
const first_player = document.querySelector('.first_player')
const second_player = document.querySelector('.second_player')
const result = document.querySelector('.result');
const btn = document.querySelector('.btn');

button.addEventListener("click", () => {
    const first_random_number = Math.round(Math.random() * 2);
    const second_random_number = Math.round(Math.random() * 2);

});

    if (first_random_number == 0) {
        first_player_img.setAttribute('src', './img/qogoz.png')
    } else if (first_random_number == 1) {
        first_player_img.setAttribute('src', './img/tosh.png')
    } else {
        first_player_img.setAttribute('src', ' ./img/qaychi.png')
    }


    if (second_random_number == 0) {
        second_player_img.setAttribute('src', './img/qogoz.png')
    } else if (second_random_number == 1) {
        second_player_img.setAttribute('src', './img/tosh.png')
    } else {
        second_player_img.setAttribute('src', ' ./img/qaychi.png')
    }

