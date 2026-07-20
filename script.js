const openGift = document.getElementById("openGift");

const giftScreen = document.getElementById("gift-screen");

const birthdayPage = document.getElementById("birthday-page");

openGift.addEventListener("click", () => {

    giftScreen.style.display = "none";

    birthdayPage.style.display = "block";

});

const button = document.getElementById('celebrateBtn');
const surprise = document.querySelector('.surprise');

button.addEventListener('click', function() {
    surprise.style.display = 'block';
});