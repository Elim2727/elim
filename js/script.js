document.addEventListener('DOMContentLoaded', () => {
            const cardsEl = document.getElementById('cards')
            const yearEl = document.getElementById('year')
            const searchInput = document.getElementById('searchInput')
            const themeToggle = document.getElementById('themeToggle')
            const selectedDetail = document.getElementById('selectedDetail')

            yearEl.textContent = new Date().getFullYear()

            const projects = [
                { id: 1, title: 'Airtel Rwanda — Network Admin', desc: 'Network & System Administrator (full-time)', tags: ['telecom', 'ops'], likes: 24, icon: 'company-a.svg' },
                { id: 2, title: 'Twapeia — Machine Learning', desc: 'Machine learning engineer (contract)', tags: ['ml', 'python'], likes: 12, icon: 'company-b.svg' },
                { id: 3, title: 'Mpuza, Inc. — Legal Officer', desc: 'Legal officer (part-time)', tags: ['legal'], likes: 8, icon: 'company-c.svg' }
            ]

            function makeLogoEl(icon) {
                const img = document.createElement('img')
                img.className = 'logo'
                img.alt = ''
                img.src = `icons/${icon}`
                img.loading = 'lazy'
                return img
            }

            function render(list) {
                cardsEl.innerHTML = ''
                list.forEach(p => {
                            const card = document.createElement('article')
                            card.className = 'card'

                            const logo = makeLogoEl(p.icon || 'placeholder.svg')
                            const body = document.createElement('div')
                            body.className = 'body'
                            body.innerHTML = `<h3>${p.title}</h3><p>${p.desc}</p><div class="meta">${p.tags.map(t => `<span>#${t}</span>`).join(' ')}</div><div class="actions"><button class="btn ghost" data-id="${p.id}">View</button><button class="btn primary" data-like="${p.id}">❤ ${p.likes}</button></div>`

      card.appendChild(logo)
      card.appendChild(body)
      cardsEl.appendChild(card)
    })
  }

  function showDetail(id) {
    const p = projects.find(x => x.id === id)
    if (!p) return
    selectedDetail.innerHTML = `
      <h3>${p.title}</h3>
      <div style="display:flex;gap:12px;align-items:center;margin-bottom:12px">
        <img src="icons/${p.icon}" alt="" style="width:64px;height:64px;border-radius:8px;object-fit:contain;background:linear-gradient(135deg,var(--accent),var(--accent-2))">
        <div><p class="meta">Tags: ${p.tags.join(', ')}</p></div>
      </div>
      <p>${p.desc}</p>
    `
  }

  cardsEl.addEventListener('click', e => {
    const open = e.target.closest('[data-id]')
    const like = e.target.closest('[data-like]')
    if (open) {
      const id = Number(open.getAttribute('data-id'))
      showDetail(id)
    }
    if (like) {
      const id = Number(like.getAttribute('data-like'))
      const p = projects.find(x => x.id === id)
      p.likes++
      render(projects)
    }
  })

  searchInput.addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase()
    if (!q) return render(projects)
    const filtered = projects.filter(p => (p.title + p.desc + p.tags.join(' ')).toLowerCase().includes(q))
    render(filtered)
  })

  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('light')
  })

  render(projects)
})