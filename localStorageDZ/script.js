const form1 = document.getElementById("form1")
form1.addEventListener('submit', (event) => {
    event.preventDefault()
    const formData1 = new FormData(form1)
    const name = formData1.get('name')
    const email = formData1.get('email')

    localStorage.setItem('form1_name', name)
    localStorage.setItem('form1_email', email)
    
    alert(`Имя: ${name}\nЭлектронная почта: ${email}`)
})

const form2 = document.getElementById("form2")

form2.addEventListener('submit', (event) => {
    event.preventDefault()
    const formData2 = new FormData(form2)
    const login = formData2.get("login")
    const password1 = formData2.get("password1")
    const password2 = formData2.get("password2")
    
    if (password1 === password2) {
        localStorage.setItem('login', login)
        localStorage.setItem('password', password1)
        
        alert(`Логин: ${login}\nПароль: ${password1}`)
    } else {
        alert("Пароли не совпадают")
    }
})

const form3 = document.getElementById('form3')
form3.addEventListener('submit', (event) => {
    event.preventDefault()
    const formData3 = new FormData(form3)
    const date = formData3.get('date')
    const soobsheniye = formData3.get('soobsheniye')
    
    // Сохраняем в localStorage
    localStorage.setItem('form3_date', date)
    localStorage.setItem('form3_message', soobsheniye)
    
    alert(`Дата: ${date}\nВвод: ${soobsheniye}`)
})

let count = (localStorage.getItem('visits') || 0)
count++
localStorage.setItem('visits', count)
document.getElementById('count').textContent = count