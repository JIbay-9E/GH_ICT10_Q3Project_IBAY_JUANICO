// Simple nav toggle: toggles 'open' class on the nav element
document.addEventListener('DOMContentLoaded', function(){
  const toggles = document.querySelectorAll('.nav-toggle')
  toggles.forEach(btn=>{
    btn.addEventListener('click', function(){
      const nav = btn.closest('.site-nav')
      const expanded = btn.getAttribute('aria-expanded') === 'true'
      btn.setAttribute('aria-expanded', String(!expanded))
      nav.classList.toggle('open')
    })
  })
})
