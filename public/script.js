document.addEventListener("DOMContentLoaded", () => {
    const socket = io();
    const formMsg = document.getElementById('form');
    const inputMsg = document.getElementById('input');
    const messages = document.getElementById('messages');
    const messagesBox = document.getElementById('messages-box');
    const editBtn = document.getElementById('editBtn')
    const avatarDialog = document.getElementById("avatarDialog");
    const applyButton = document.getElementById("apply");
    const avatarName = document.getElementById("AvatarDialogNombre");
    const avatarColor = document.getElementById("AvatarDialogColor");
    const avatarPreview = document.getElementById('avatarPreview');
    const nextAvatarBtn = document.getElementById('nextAvatarBtn');
    const prevAvatarBtn = document.getElementById('prevAvatarBtn');
    const errorName = document.getElementById('errorName');

    avatarDialog.showModal();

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
        const name = document.createElement('span')
        name.innerText = data.user.nombre
        name.style.color = data.user.color

        item.append(name)
        item.append(`: ${data.msg}`)

        messages.appendChild(item);
        messagesBox.scrollTo(0, messagesBox.scrollHeight);
        console.log(data.user)

        const isAvatarExist = document.getElementById(data.user.id)
        if (!isAvatarExist) {
            const avatar = document.createElement('avatar')
            avatar.style.position = 'absolute'
            avatar.style.top = '50%'
            avatar.style.left = '50%'
            avatar.style.transform = 'translate(-50%, -50%)'
            avatar.style.fontSize = '50px'
            avatar.style.padding = '10px'
            avatar.innerText = data.user.avatar
            avatar.id = data.user.id

            const background = document.getElementById('background')
            background.append(avatar)
        }

    });

    editBtn.addEventListener('click', function (e) {
        e.preventDefault()
        avatarDialog.showModal();
    });

    avatarForm.addEventListener('submit', function (e) {
        e.preventDefault()
        if (avatarName.value === null || avatarName.value === undefined || avatarName.value === '') {
            errorName.innerText = 'Pon un nombre'
            return
        }
    })

    applyButton.addEventListener('click', function (e) {
        e.preventDefault();
        if (avatarName.value === null || avatarName.value === undefined || avatarName.value === '') {
            errorName.innerText = 'Pon un nombre'
            return
        }
        const userData = {}
        userData.nombre = avatarName.value
        userData.color = avatarColor.value
        userData.avatar = avatars[currentAvatar]

        socket.emit('edit avatar', userData);
        avatarDialog.close();
    });

    avatarPreview.innerText = avatars[currentAvatar];

    prevAvatarBtn.addEventListener("click", function () {
        const index = currentAvatar - 1 // Arreglar este error: no pilla la variable
        if (index > -1) {
            avatarPreview.innerText = avatars[index]
            currentAvatar = index
        }
    });
    nextAvatarBtn.addEventListener("click", function () {
        const index = currentAvatar + 1 // Arreglar este error: no pilla la variable
        if (index < avatars.length) {
            avatarPreview.innerText = avatars[index]
            currentAvatar = index
        }

    });
});