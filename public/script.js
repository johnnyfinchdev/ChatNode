const socket = io();
const formMsg = document.getElementById('form');
const inputMsg = document.getElementById('input');
const messages = document.getElementById('messages');
const messagesBox = document.getElementById('messages-box');
const editBtn = document.getElementById('editBtn')
const avatarDialog = document.getElementById("avatarDialog");
const cancelButton = document.getElementById("cancel");
const avatarForm = document.getElementById("avatarForm");
const avatarPreview = document.getElementById('avatarPreview');
const nextAvatarBtn = document.getElementById('nextAvatarBtn');
const prevAvatarBtn = document.getElementById('prevAvatarBtn');

const avatars = ['😎', '😀', '🤣', '😶‍🌫️', '🤐', '😪', '😮']
let currentAvatar = 0;

formMsg.addEventListener('submit', function (e) {
    e.preventDefault();
    if (inputMsg.value) {
        socket.emit('chat message', inputMsg.value);
        inputMsg.value = '';
    }
});

socket.on('chat message', function (data) {
    const item = document.createElement('li');
    item.textContent = data.name + ': ' + data.msg;
    messages.appendChild(item);
    messagesBox.scrollTo(0, messagesBox.scrollHeight);
});

editBtn.addEventListener('click', function (e) {
    e.preventDefault()
    avatarDialog.showModal();
})

cancelButton.addEventListener("click", function () {
    avatarDialog.close();
});

avatarForm.addEventListener('submit', function (e) {
    console.log('avatar')

    e.preventDefault();
    const data = new FormData(avatarForm);
    const userData = {}
    for (const [name, value] of data) {
        userData[name] = value
    }
    socket.emit('edit avatar', userData);
    avatarDialog.close();
});

avatarPreview.innerText = avatars[currentAvatar];

prevAvatarBtn.addEventListener("click", function () {
    const index = ++currentAvatar // Arreglar este error: no pilla la variable
    console.log(index)
    if (index + 1 < avatarPreview.length) {
        avatarPreview.innerText = avatars[index]
    }
});
nextAvatarBtn.addEventListener("click", function () {
    const index = --currentAvatar // Arreglar este error: no pilla la variable
    console.log(index)
    if (index - 1 !== 0) avatarPreview.innerText = avatars[index]
});