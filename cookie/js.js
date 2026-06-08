//1
class CookieManager {
    static set(name, value, days) {
        const date = new Date()
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000))
        const expires = `expires=${date.toUTCString()}`
        document.cookie = `${name}=${value}; ${expires}; path=/`
    }

    static get(name) {
        const cookieName = `${name}=`
        const cookies = document.cookie.split(';')
        for (let cookie of cookies) {
            cookie = cookie.trim()
            if (cookie.indexOf(cookieName) === 0) {
                return cookie.substring(cookieName.length, cookie.length)
            }
        }
        return null
    }

    static delete(name) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`
    }
}

//1
document.addEventListener('DOMContentLoaded', function() {
    
    const popup = document.getElementById('cookiePopup')
    const closeBtn = document.getElementById('closeCookieBtn')
    
    if (!popup || !closeBtn) return
    
    const isAccepted = CookieManager.get('cookieAccepted')
    
    if (!isAccepted) {
        popup.style.display = 'flex'
        
        closeBtn.addEventListener('click', function() {
            CookieManager.set('cookieAccepted', 'true', 365)
            popup.style.display = 'none'
        })
    }
})

//2
document.addEventListener('DOMContentLoaded', function() {
    
    const visitsBlock = document.getElementById('visitsBlock')
    if (!visitsBlock) return
    
    let visits = CookieManager.get('visits')
    
    if (visits === null) {
        visits = 1
    } else {
        visits = parseInt(visits) + 1
    }
    
    CookieManager.set('visits', visits, 365)
    
    function getDeclension(number, one, two, five) {
        number = Math.abs(number) % 100
        const n1 = number % 10
        if (number > 10 && number < 20) return five
        if (n1 > 1 && n1 < 5) return two
        if (n1 === 1) return one
        return five
    }
    
    visitsBlock.innerHTML = `
        <div class="visits-text">Вы посетили эту страницу</div>
        <div class="visits-number">${visits} ${getDeclension(visits, 'раз', 'раза', 'раз')}</div>
        <div class="visits-text">${visits === 1 ? 'Добро пожаловать! 🎉' : visits < 5 ? 'Рады снова вас видеть! 😊' : visits < 10 ? 'Вы наш постоянный гость! 🌟' : 'Спасибо, что остаётесь с нами! 💪'}</div>
    `
    window.currentVisits = visits
})

// 3
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Задание 3: Инициализация имени...')
    
    const usernameBlock = document.getElementById('usernameBlock')
    if (!usernameBlock) return
    
    let currentVisits = CookieManager.get('visits')
    currentVisits = currentVisits ? parseInt(currentVisits) : 1
    const savedUsername = CookieManager.get('username')
    const usernameSetAtVisits = CookieManager.get('usernameSetAtVisits')
    
    let shouldReset = false
    if (savedUsername && usernameSetAtVisits) {
        const visitsSinceSet = currentVisits - parseInt(usernameSetAtVisits)
        
        if (visitsSinceSet >= 7) {
            console.log('⚠️ Прошло 7+ посещений, сбрасываем имя!')
            CookieManager.delete('username')
            CookieManager.delete('usernameSetAtVisits')
            shouldReset = true
        }
    }
    
    function showGreeting(username) {
        usernameBlock.innerHTML = `
            <div class="greeting">👋 Привет, ${username}!</div>
            <div style="font-size: 12px; color: #999; margin-top: 5px; margin-bottom: 10px;">
                💡 Имя сохранится на 7 посещений (сейчас посещение №${currentVisits})
            </div>
            <button class="logout-btn" id="logoutBtn">🚪 Выйти (сбросить имя)</button>
        `
        const logoutBtn = document.getElementById('logoutBtn')
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                CookieManager.delete('username')
                CookieManager.delete('usernameSetAtVisits')
                showLoginForm()
            })
        }
    }
    
    function showLoginForm() {
        usernameBlock.innerHTML = `
            <div class="username-input">
                <input type="text" id="usernameInput" placeholder="Введите ваше имя..." maxlength="50">
                <button id="saveUsernameBtn">Сохранить</button>
            </div>
            <div style="font-size: 12px; color: #999; margin-top: 10px;">
                💡 Имя сохранится на 7 посещений (текущее посещение №${currentVisits})
            </div>
        `
        
        const saveBtn = document.getElementById('saveUsernameBtn')
        const input = document.getElementById('usernameInput')
        
        if (saveBtn && input) {
            saveBtn.addEventListener('click', () => {
                const username = input.value.trim()
                if (username === '') {
                    alert('Пожалуйста, введите ваше имя!')
                    return
                }
                CookieManager.set('username', username, 365)
                CookieManager.set('usernameSetAtVisits', currentVisits, 365)
                showGreeting(username)
            })
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') saveBtn.click()
            })
        }
    }
    
    const finalUsername = CookieManager.get('username')
    if (finalUsername && !shouldReset) {
        showGreeting(finalUsername)
    } else {
        showLoginForm()
    }
})

//4
document.addEventListener('DOMContentLoaded', function() {
    
    const banner = document.getElementById('adBanner')
    const closeBtn = document.getElementById('closeAdBtn')
    
    if (!banner || !closeBtn) return
    
    let currentVisits = CookieManager.get('visits')
    currentVisits = currentVisits ? parseInt(currentVisits) : 1
    let lastAdShownAtVisits = CookieManager.get('lastAdShownAtVisits')
    
    let shouldShowAd = false
    
    if (!lastAdShownAtVisits) {
        shouldShowAd = true
    } else {
        const visitsSinceLastAd = currentVisits - parseInt(lastAdShownAtVisits)
        
        if (visitsSinceLastAd >= 7) {
            shouldShowAd = true
        } else {
            const remaining = 7 - visitsSinceLastAd
        }
    }
    
    if (shouldShowAd) {
        setTimeout(() => {
            banner.style.display = 'block'
            console.log('✅ Баннер показан')
        }, 1000)
        
        CookieManager.set('lastAdShownAtVisits', currentVisits, 365)
        
        const handleClose = function() {
            banner.style.display = 'none'
            console.log('✅ Баннер закрыт, следующий показ через 7 посещений')
            closeBtn.removeEventListener('click', handleClose)
        }
        closeBtn.addEventListener('click', handleClose)
    }
})