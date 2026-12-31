import { toGiay } from './gap.js'

// Liên kết cũ tới phần hướng dẫn, nay nằm ở trang riêng.
if (/^#(huong-dan|cai|key|phim|hoi-dap)$/.test(location.hash)) location.replace('huong-dan.html' + location.hash)

const yen = matchMedia('(prefers-reduced-motion: reduce)')
const kep = (v) => Math.min(1, Math.max(0, v))
const em = (v) => 1 - (1 - v) ** 4

{ // Tờ giấy ở màn đầu: các mặt gấp mở ra lúc vào trang, tâm nếp nghiêng nhẹ theo chuột
  const svg = document.querySelector('[data-to]'), NS = 'http://www.w3.org/2000/svg'
  const D = { a: [690, 170], b: [1080, 60], c: [1580, 150], d: [1540, 880], e: [930, 800], f: [610, 620], o: [1120, 420] }
  const MAT = [['a b o', '#bb2525'], ['b c o', '#d23a3a'], ['c d o', '#a01f1f'], ['d e o', '#8a1a1a'], ['e f o', '#ab2121'], ['f a o', '#c93030']]
  const NEP = ['a o', 'b o', 'c o', 'd o', 'e o', 'f o', 'g o'], tao = (ten, t) => { const x = document.createElementNS(NS, ten); for (const k in t) x.setAttribute(k, t[k]); return svg.appendChild(x) }
  D.g = [885, 115]
  const mat = MAT.map(([m, fill]) => [m.split(' '), tao('polygon', { fill, stroke: fill, 'stroke-width': 1 })])
  const nep = NEP.map((m) => [m.split(' '), tao('polyline', { fill: 'none', stroke: '#f3b1a9', 'stroke-width': 2, 'stroke-dasharray': '12 9', opacity: 0.6 })])
  let mo = yen.matches ? 1 : 0, x = 0, y = 0, dx = 0, dy = 0, khung = 0
  const ve = () => {
    const o = [D.o[0] + x, D.o[1] + y], co = 0.3 + 0.7 * em(mo)
    const cho = (k) => (k === 'o' ? o : [o[0] + (D[k][0] - o[0]) * co, o[1] + (D[k][1] - o[1]) * co]).map((v) => v.toFixed(1)).join()
    for (const [m, el] of [...mat, ...nep]) el.setAttribute('points', m.map(cho).join(' '))
  }
  const chay = (gio) => {
    if (!chay.dau) chay.dau = gio
    if (mo < 1) mo = kep((gio - chay.dau) / 1100)
    x += (dx - x) * 0.09; y += (dy - y) * 0.09; ve()
    khung = mo < 1 || Math.abs(dx - x) + Math.abs(dy - y) > 0.3 ? requestAnimationFrame(chay) : 0
  }
  ve()
  if (!yen.matches) {
    khung = requestAnimationFrame(chay)
    document.querySelector('.mo').addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; dx = (e.clientX / innerWidth - 0.5) * 56; dy = (e.clientY / innerHeight - 0.5) * 36; khung ||= requestAnimationFrame(chay) })
  }
}

{ // Tờ giấy gấp theo cuộn: mỗi mục bên cạnh là một thế, giữa hai mục thì gấp
  const cv = document.querySelector('[data-gap]'), ve = toGiay(cv), muc = [...document.querySelectorAll('.buoc > div')]
  if (ve) {
    let khung = 0, dang = -1
    const the = () => {
      const moc = cv.getBoundingClientRect(), giua = matchMedia('(max-width: 900px)').matches ? moc.bottom + 90 : moc.top + moc.height / 2
      let t = 0
      for (let i = 0; i < 3; i++) { // Đường nối hai mục đi qua giữa màn thì gấp
        const noi = muc[i].getBoundingClientRect().bottom - giua, dai = innerHeight * 0.34
        t += kep(0.5 - noi / (2 * dai))
      }
      return t
    }
    const chay = () => { khung = 0; const t = yen.matches ? Math.round(the()) : the(); if (Math.abs(t - dang) > 0.0005) ve(dang = t) }
    const goi = () => { khung ||= requestAnimationFrame(chay) }
    addEventListener('scroll', goi, { passive: true }); new ResizeObserver(() => { dang = -1; goi() }).observe(cv); chay()
  }
}

{ // Hạc ở cuối trang: vẫy cánh vài nhịp khi hiện ra, kéo ngang để xoay
  const cv = document.querySelector('[data-hac]'), ve = toGiay(cv, 0.33)
  if (ve) {
    let ngang = 0, vay = 0, khung = 0
    const lai = () => { khung = 0; ve(3, { ngang, vay }) }, goi = () => { khung ||= requestAnimationFrame(lai) }
    new ResizeObserver(goi).observe(cv)
    new IntersectionObserver(([e], ob) => {
      if (!e.isIntersecting || yen.matches) return
      ob.disconnect(); const dau = performance.now()
      const nhip = (gio) => { const s = (gio - dau) / 1000; vay = s < 2.6 ? Math.sin(s * 7.2) * 0.34 * (1 - s / 2.6) : 0; goi(); if (s < 2.7) requestAnimationFrame(nhip) }
      requestAnimationFrame(nhip)
    }, { threshold: 0.4 }).observe(cv)
    cv.style.touchAction = 'pan-y'; cv.style.cursor = 'grab'
    cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing' })
    cv.addEventListener('pointermove', (e) => { if (cv.hasPointerCapture(e.pointerId)) { ngang += e.movementX * 0.011; goi() } })
    cv.addEventListener('pointerup', () => { cv.style.cursor = 'grab' })
  }
}

{ // Chọn môn: tờ ảnh lật xuống từ mép trên
  const tab = [...document.querySelectorAll('[role=tab]')]
  const mo = (t) => tab.forEach((x) => {
    const on = x === t, o = document.getElementById(x.getAttribute('aria-controls')), to = o.firstElementChild
    x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; to.classList.toggle('lat', on && o.hidden); o.hidden = !on
  })
  tab.forEach((t, i) => {
    t.addEventListener('click', () => mo(t))
    t.addEventListener('keydown', (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
      const k = e.key === 'Home' ? tab[0] : e.key === 'End' ? tab.at(-1) : d && tab.at((i + d) % tab.length)
      if (k) { e.preventDefault(); mo(k); k.focus() }
    })
  })
}
