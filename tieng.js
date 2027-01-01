// Đổi tiếng mà vẫn ở đúng phần đang xem: hai bản dùng chung id.
document.querySelector('.tieng a:not([aria-current])').addEventListener('click', (e) => {
  const qua = [...document.querySelectorAll('main section[id], main li[id], main details[id]')].filter((x) => x.getBoundingClientRect().top < innerHeight * 0.4)
  if (scrollY > 200 && qua.length) e.currentTarget.hash = qua.at(-1).id
})
// Cuộn mượt làm trang đứng yên ở đầu khi vừa mở bằng liên kết có #, nên tới thẳng chỗ đó.
addEventListener('load', () => location.hash.length > 1 && document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }))
