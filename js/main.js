let tabsLis = document.querySelectorAll('.tabs li'),
boxes = document.querySelectorAll('.content .box'),
search = document.querySelector('#search'),
searchBox = document.querySelector('#search-box'),
exit = document.querySelector('#exit'),
settings = document.querySelector('#settings'),
settingsBox = document.querySelector('#settings-box'),
back = document.querySelector('#back'),
chatBox = document.querySelector('#chat-box'),
open = document.querySelector('.open');
tabsLis.forEach((tab) => {
tab.addEventListener('click', function (e) {
tabsLis.forEach((tab) => {
tab.classList.remove("active");
});
e.currentTarget.classList.add('active');
boxes.forEach((box) => {
box.classList.remove('active');
document.querySelector('.' + e.currentTarget.dataset.whatsapp).classList.add('active');
});
});
});
search.addEventListener('click', () => {
searchBox.classList.add('show');
});
exit.addEventListener('click', () => {
searchBox.classList.remove('show');
});
settings.addEventListener('click', () => {
settingsBox.classList.add('show');
});
(document.body || document.documentElement).addEventListener('click', function (event) {
if ((event.target !== settingsBox) && (event.target !== settings))
settingsBox.classList.remove('show');
}, false);
back.addEventListener('click', () => {
chatBox.classList.add('hide');
});
open.addEventListener('click', () => {
chatBox.classList.remove('hide');
});