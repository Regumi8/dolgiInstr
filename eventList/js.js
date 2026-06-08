// 1
const hoverBlock = document.getElementById('hoverBlock');

hoverBlock.addEventListener('mouseenter', function() {
    this.classList.add('highlight')
})

hoverBlock.addEventListener('mouseleave', function() {
    this.classList.remove('highlight')
})

// 2
const header = document.getElementById('pageHeader')

window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
        header.style.backgroundColor = '#ff6b6b'
        header.style.color = 'white'
        header.style.transition = 'all 0.3s ease'
    } else {
        header.style.backgroundColor = '#333'
        header.style.color = 'white'
    }
})

// 3
const menuButton = document.getElementById('menuButton')
const menu = document.getElementById('menu')

menuButton.addEventListener('click', function() {
    if (menu.style.display === 'none') {
        menu.style.display = 'block'
    } else {
        menu.style.display = 'none'
    }
})

// 4
let messageAdded = false

window.addEventListener('resize', function() {
    if (!messageAdded) {
        const messageDiv = document.createElement('div')
        messageDiv.textContent = 'Окно изменено'
        messageDiv.style.position = 'fixed'
        messageDiv.style.bottom = '10px'
        messageDiv.style.right = '10px'
        messageDiv.style.backgroundColor = 'yellow'
        messageDiv.style.padding = '10px'
        messageDiv.style.border = '1px solid black'
        messageDiv.style.zIndex = '999'
        
        document.body.appendChild(messageDiv)
        messageAdded = true;
        
        setTimeout(function() {
            messageDiv.remove()
        }, 3000)
    }
})