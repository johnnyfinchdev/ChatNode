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
    const background = document.getElementById('background')


    let avatar = undefined;

    avatarDialog.showModal();

    const avatars = ['😎', '😀', '🤣', '😶‍🌫️', '🤐', '😪', '😮']
    let currentAvatar = 0;

    // Datos del usuario:
    const name = localStorage.getItem("nameAvatar") ?? '';
    const color = localStorage.getItem("colorAvatar") ?? '#448aff';
    const emoji = localStorage.getItem("emojiAvatar") ?? 0;
    avatarName.value = name
    avatarColor.value = color
    currentAvatar = Number(emoji)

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
        spanwAvatar(data)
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
        let userData = {}
        userData.nombre = avatarName.value
        userData.color = avatarColor.value
        userData.avatar = avatars[currentAvatar]

        localStorage.setItem("nameAvatar", userData.nombre);
        localStorage.setItem("colorAvatar", userData.color);
        localStorage.setItem("emojiAvatar", currentAvatar);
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
        console.log(index)
        if (index < avatars.length) {
            avatarPreview.innerText = avatars[index]
            currentAvatar = index
        }

    });

    background.addEventListener('click', function (e) {
        if (avatar) {
            const x = e.pageX
            const y = e.pageY
            avatar.style.top = `${y}px`
            avatar.style.left = `${x}px`
            avatar.style.transform = 'translate(0%, 0%)'
            if (userData) {
                socket.emit('avatar move', { user: userData, x: x, y: y });
            }
        }
    })

    socket.on('avatar move', function (data) {
        console.log(socket)
        document.getElementById(data.user.id)
        const x = data.x
        const y = data.y
        avatar.style.top = `${y}px`
        avatar.style.left = `${x}px`
        avatar.style.transform = 'translate(0%, 0%)'
    })

    socket.on('avatarEdited', function (data) {
        spanwAvatar(data)
    })

    socket.on('avatar disconnect', function (data) {
        document.getElementById(data).remove()
    })

    function spanwAvatar(data) {
        const isAvatarExist = document.getElementById(data.user.id)
        if (!isAvatarExist) {
            avatar = document.createElement('avatar')
            avatar.style.position = 'absolute'
            avatar.style.top = data.user.x
            avatar.style.left = data.user.y
            avatar.style.transform = 'translate(-50%, -50%)'
            avatar.style.fontSize = '50px'
            avatar.innerText = data.user.avatar
            avatar.style.cursor = 'pointer'
            avatar.id = data.user.id

            background.append(avatar)
        }

    }
});