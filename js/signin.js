document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('signin')
    const pwd = document.getElementById('password')
    const toggle = document.getElementById('togglePwd')

    toggle && toggle.addEventListener('click', () => {
        if (!pwd) return
        if (pwd.type === 'password') pwd.type = 'text'
        else pwd.type = 'password'
        pwd.focus()
    })

    form.addEventListener('submit', e => {
        e.preventDefault()
        const email = document.getElementById('email').value.trim()
            // basic validation
        if (!email || !document.getElementById('password').value.trim()) {
            alert('Please enter email and password')
            return
        }
        // redirect to success page with email param (simulate login)
        const params = new URLSearchParams({ email })
        location.href = 'success.html?' + params.toString()
    })
})