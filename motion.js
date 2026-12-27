// Subtiele beweging. Zonder JavaScript of bij "minder beweging" verandert er niets.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

  // Vloeiend openen en sluiten van veelgestelde vragen.
  document.querySelectorAll('details').forEach(details => {
    const summary = details.querySelector(':scope > summary')
    if (!summary || details.closest('.ata-nav') || !details.animate) return
    let running = null
    summary.addEventListener('click', event => {
      event.preventDefault()
      const from = details.offsetHeight
      const closing = details.open && !details.dataset.closing
      running?.cancel()
      details.style.height = ''
      if (closing) details.dataset.closing = '1'
      else { delete details.dataset.closing; details.open = true }
      const style = getComputedStyle(details)
      const edges = ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth'].reduce((sum, key) => sum + parseFloat(style[key]), 0)
      const to = closing ? summary.offsetHeight + edges : details.offsetHeight
      details.style.overflow = 'hidden'
      running = details.animate({ height: [from + 'px', to + 'px'] }, { duration: 260, easing: 'cubic-bezier(.22,1,.36,1)' })
      running.onfinish = () => {
        if (closing) details.open = false
        delete details.dataset.closing
        details.style.overflow = ''
      }
    })
  })

  if (!('IntersectionObserver' in window)) return
  const targets = document.querySelectorAll('[data-a], .home-block > .sec-label, .home-block > .service-lead, .bento > a, .rank, .case-layout > *, .problems > a, .faq-head, .faq-items > details, .help-card, .founder > *, .closing-cta > *, .detail > section:not(.explain), .explain > section, .detail .next-step, .case-card, .service-row')
  const observer = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return
    observer.unobserve(target)
    target.classList.add('in')
    // Daarna opruimen, zodat hovereffecten hun eigen overgang houden.
    setTimeout(() => target.classList.remove('rv', 'in'), 900)
  }), { rootMargin: '0px 0px -6% 0px' })
  targets.forEach(target => {
    // Wat al in beeld staat blijft staan: geen flits en geen verschuiving.
    if (target.getBoundingClientRect().top < innerHeight * 0.94) return
    target.style.setProperty('--d', Math.min([...target.parentNode.children].indexOf(target), 4) * 70 + 'ms')
    target.classList.add('rv')
    observer.observe(target)
  })
  addEventListener('beforeprint', () => document.querySelectorAll('.rv').forEach(el => el.classList.remove('rv')))
})()
