const toggleButton = document.getElementById('theme-toggle');

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme')
    toggleButton.textContent = 'Включить светлую тему'
} else {
    toggleButton.textContent = 'Включить темную тему'
}

toggleButton.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme')

    if (document.body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark')
        toggleButton.textContent = 'Включить светлую тему'
    } else {
        toggleButton.textContent = 'Включить темную тему';
        localStorage.setItem('theme', 'light')
    }
})


const messageArea = document.getElementById('message')
const counterDisplay = document.getElementById('char-counter')

const maxChars = 200

messageArea.addEventListener('input', function() {
    const currentLength = messageArea.value.length

    const charsLeft = maxChars - currentLength

    counterDisplay.textContent = `Осталось символов: ${charsLeft}`

    if (charsLeft <= 20) {
        counterDisplay.style.color = '#e74c3c'
    } else {
        counterDisplay.style.color = '#7f8c8d'
    }

    if (currentLength > maxChars) {
        messageArea.value.substring(0, maxChars)
        counterDisplay.textContent = 'Осталось символов 0'
    }
})




// toggleButton.addEventListener('click', function() {
//     document.body.classList.toggle('dark-theme');

//     if (document.body.classList.contains('dark-theme')) {
//         toggleButton.textContent = 'Включить светлую тему';
//     } else {
//         toggleButton.textContent = 'Включить темную тему'
//     }
// })