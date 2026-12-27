const groups = document.querySelectorAll('.ata-menus details')
function closeMenus(except) {
  groups.forEach(group => { if (group !== except) group.open = false })
}
groups.forEach(group => {
  group.addEventListener('toggle', () => { if (group.open) closeMenus(group) })
  group.addEventListener('keydown', event => {
    if (event.key === 'Escape' && group.open) {
      group.open = false
      group.querySelector('summary').focus()
    }
  })
})
document.addEventListener('click', event => {
  closeMenus(event.target.closest('a') ? null : event.target.closest('.ata-menus details'))
})
document.addEventListener('focusin', event => {
  // In the open mobile menu, closing on focus would shift the tapped item away before the click lands.
  if (!document.querySelector('.ata-nav.open')) closeMenus(event.target.closest('.ata-menus details'))
})

const nav = document.querySelector('.ata-nav')
if (nav) {
  const menus = nav.querySelector('.ata-menus')
  const burger = document.createElement('button')
  burger.type = 'button'
  burger.className = 'ata-burger'
  burger.setAttribute('aria-label', 'Menu')
  burger.innerHTML = '<i></i><i></i><i></i>'
  menus.id = 'ata-menus'
  burger.setAttribute('aria-controls', menus.id)
  const toggleMenu = open => {
    nav.classList.toggle('open', open)
    burger.setAttribute('aria-expanded', open)
    if (!open) closeMenus(null)
  }
  nav.querySelector('.ata-actions').append(burger)
  nav.classList.add('has-burger')
  toggleMenu(false)
  burger.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')))
  nav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      toggleMenu(false)
      burger.focus()
    }
  })
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) || event.target.closest('a')) toggleMenu(false)
  })

  // Mark the current page. Looked up on each language change because labels are rewritten.
  const clean = path => path.replace(/(index)?\.html$/, '').replace(/\/$/, '')
  menus.querySelectorAll('a[href^="/"]:not([href*="#"])').forEach(link => {
    if (clean(link.pathname) !== clean(location.pathname)) return
    link.setAttribute('aria-current', 'page')
    link.closest('details')?.classList.add('current')
  })
}
