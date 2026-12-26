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
document.addEventListener('focusin', event => closeMenus(event.target.closest('.ata-menus details')))
