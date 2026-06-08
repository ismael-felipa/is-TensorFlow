import $ from 'jquery'
import './style.css'
import 'slick-carousel/slick/slick.css'

// Slick is a jQuery plugin (UMD): jQuery must exist as a global BEFORE the
// plugin loads. That's why slick-carousel is imported dynamically, once
// window.jQuery has been exposed.
window.jQuery = window.$ = $

const arrow = (dir, label) => {
  const path = dir === 'prev' ? 'M10 3L5 8L10 13' : 'M6 3L11 8L6 13'
  return `<button type="button" class="slick-${dir}" aria-label="${label}">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="${path}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </button>`
}

import('slick-carousel').then(() => {
  // ─── Hero slider ──────────────────────────────────────────────────────────
  $('[data-target="slider-track"]').slick({
    rows: 0,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 700,
    arrows: true,
    dots: true,
    draggable: true,
    swipeToSlide: true,
    prevArrow: arrow('prev', 'Previous slide'),
    nextArrow: arrow('next', 'Next slide'),
  })

  // ─── Category carousel ──────────────────────────────────────────────────────
  $('[data-target="cat-carousel-track"]').slick({
    rows: 0,
    slidesToShow: 5,
    slidesToScroll: 1,
    infinite: true,
    arrows: true,
    dots: false,
    draggable: true,
    swipeToSlide: true,
    prevArrow: arrow('prev', 'Previous category'),
    nextArrow: arrow('next', 'Next category'),
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 640,  settings: { slidesToShow: 2 } },
    ],
  })
})

// ─── Newsletter form ────────────────────────────────────────────────────────

document.querySelector('[data-target="newsletter-form"]')
  .addEventListener('submit', e => {
    e.preventDefault()
    const input = e.target.querySelector('[data-target="newsletter-email-input"]')
    if (!input.validity.valid) return input.focus()
    input.value = ''
    input.placeholder = 'Thanks for subscribing!'
    setTimeout(() => { input.placeholder = 'Your email address' }, 3000)
  })

// ─── Demo: visual interaction feedback ────────────────────────────────────────
// Hand-gesture navigation web demo: every click on a button or link shows a
// toast with the triggered element, as a visual reference of what happened.

let toastStack = null

function showToast(message) {
  if (!toastStack) {
    toastStack = document.createElement('div')
    toastStack.className = 'toast-stack'
    toastStack.setAttribute('aria-live', 'polite')
    document.body.appendChild(toastStack)
  }
  const toast = document.createElement('div')
  toast.className = 'toast'
  toast.textContent = message
  toastStack.appendChild(toast)
  requestAnimationFrame(() => toast.classList.add('is-visible'))
  setTimeout(() => {
    toast.classList.remove('is-visible')
    toast.addEventListener('transitionend', () => toast.remove(), { once: true })
  }, 2600)
}

function labelFor(el) {
  const text = el.textContent.trim().replace(/\s+/g, ' ')
  return text || el.getAttribute('aria-label') || el.dataset.target || 'element'
}

document.addEventListener('click', e => {
  const el = e.target.closest('a, button')
  if (!el) return
  const type = el.tagName === 'A' ? 'link' : 'button'
  showToast(`You clicked the ${type}: ${labelFor(el)}`)
})
