// Tờ giấy vuông gấp thành hạc. Ba thế đầu tính đúng theo nếp gấp (vuông, gốc vuông, gốc chim); thế hạc đặt tay.
const R = Math.SQRT2, H = Math.SQRT1_2, K = 2 - R, Q = R - 1
const tron = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
/** Mỗi đỉnh có bốn vị trí [x, y, z], y hướng lên. C là góc giấy, M trung điểm cạnh, P Q là nếp của gốc chim, N cổ và đuôi. */
const D = {
  O: [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0.1, 0]],
  C0: [[0, -R, 0], [0, -R, 0.05], [0, K, 0.07], [-0.12, 0.62, 1.2]],
  C1: [[R, 0, 0], [0, -R, 0.01], [0, -R, 0.01], [1.42, 0.5, 0]],
  C2: [[0, R, 0], [0, -R, -0.05], [0, K, -0.07], [-0.12, 0.62, -1.2]],
  C3: [[-R, 0, 0], [0, -R, -0.01], [0, -R, -0.01], [-1.3, 0.72, 0]],
  M0: [[H, -H, 0], [H, -H, 0.03], [0, -Q, 0.1], [0.12, -0.52, 0.1]],
  M1: [[H, H, 0], [H, -H, -0.03], [0, -Q, -0.09], [0.12, -0.52, -0.1]],
  M2: [[-H, H, 0], [-H, -H, -0.03], [0, -Q, -0.09], [-0.12, -0.52, -0.1]],
  M3: [[-H, -H, 0], [-H, -H, 0.03], [0, -Q, 0.09], [-0.12, -0.52, 0.1]],
  P0: [[K * H, -K * H, 0], [Q, -Q, 0.03], [Q, -Q, 0.04], [0.42, -0.4, 0.13]],
  P1: [[K * H, K * H, 0], [Q, -Q, -0.03], [Q, -Q, -0.04], [0.42, -0.4, -0.13]],
  P2: [[-K * H, K * H, 0], [-Q, -Q, -0.03], [-Q, -Q, -0.04], [-0.42, -0.4, -0.13]],
  P3: [[-K * H, -K * H, 0], [-Q, -Q, 0.03], [-Q, -Q, 0.04], [-0.42, -0.4, 0.13]],
  Q0: [[0, -Q, 0], [0, -Q, 0.05], [0, -Q, 0.06], [0, -0.16, 0.2]],
  Q2: [[0, Q, 0], [0, -Q, -0.05], [0, -Q, -0.06], [0, -0.16, -0.2]],
}
const giua = (a, b, t, cuoi) => [0, 1, 2].map((i) => tron(D[a][i], D[b][i], t)).concat([cuoi])
Object.assign(D, { N1: giua('O', 'C1', 0.5, [0.5, -0.14, 0]), N3: giua('O', 'C3', 0.5, [-0.48, -0.12, 0]) })
Object.assign(D, {
  H1: giua('N1', 'C1', 0.7, [1.1, 0.74, 0]),
  K0: giua('P0', 'C1', 0.7, [1.14, 0.62, 0.04]), K1: giua('P1', 'C1', 0.7, [1.14, 0.62, -0.04]),
  L0: giua('M0', 'C1', 0.7, [1.13, 0.62, 0.02]), L1: giua('M1', 'C1', 0.7, [1.13, 0.62, -0.02]),
})
const MAT = 'O Q0 P0,O Q0 P3,Q0 P0 C0,Q0 P3 C0,C0 P0 M0,C0 P3 M3,O Q2 P1,O Q2 P2,Q2 P1 C2,Q2 P2 C2,C2 P1 M1,C2 P2 M2,O N1 P0,O N1 P1,N1 H1 K0,N1 H1 K1,N1 K0 P0,N1 K1 P1,H1 C1 K0,H1 C1 K1,P0 K0 L0,P1 K1 L1,P0 L0 M0,P1 L1 M1,K0 C1 L0,K1 C1 L1,O N3 P2,O N3 P3,N3 C3 P2,N3 C3 P3,C3 P2 M2,C3 P3 M3'
  .split(',').map((m) => m.split(' '))
const canh = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
/** Chiều của từng mặt lúc giấy còn phẳng, để biết đang nhìn mặt đỏ hay mặt trắng. */
const XUOI = MAT.map((m) => Math.sign(canh(...m.map((k) => D[k][0]))))
/** Giấy đi vòng ra trước hay sau khi gấp: [thế xuất phát, đỉnh, độ vòng]. */
const VONG = [{ C1: 0.9, C3: 0.9, C2: -1.5, M1: -0.8, M2: -0.8 }, { C0: 1.1, C2: -1.1, M0: 0.35, M3: 0.35, M1: -0.35, M2: -0.35 }, { C1: 0.25, C3: -0.25 }]
const DO = [214, 46, 46], TRANG = [246, 240, 240]

const NEP = 'O Q0,Q0 C0,O Q2,Q2 C2,O N1,N1 H1,H1 C1,O N3,N3 C3,O P0,P0 M0,O P1,P1 M1,O P2,P2 M2,O P3,P3 M3,C0 P0,C0 P3,C1 P0,C1 P1,C2 P1,C2 P2,C3 P2,C3 P3,P0 P3,P1 P2'.split(',').map((s) => s.split(' '))

/** to: cỡ giấy so với khung. Trả về hàm ve(t, { vay, ngang }): t từ 0 (phẳng) tới 3 (hạc), vay là độ vẫy cánh, ngang là góc xoay thêm. null nếu máy không có WebGL. */
export function toGiay(cv, to = 0.31) {
  const gl = cv.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true })
  if (!gl) return null
  const pr = gl.createProgram()
  for (const [loai, ma] of [[gl.VERTEX_SHADER, 'attribute vec3 p;attribute vec4 m;varying vec4 v;void main(){v=m;gl_Position=vec4(p,1.);}'], [gl.FRAGMENT_SHADER, 'precision mediump float;varying vec4 v;void main(){gl_FragColor=vec4(v.rgb*v.a,v.a);}']]) {
    const s = gl.createShader(loai)
    gl.shaderSource(s, ma); gl.compileShader(s); gl.attachShader(pr, s)
  }
  gl.linkProgram(pr); gl.useProgram(pr)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  for (const [ten, n, lui] of [['p', 3, 0], ['m', 4, 12]]) {
    const cho = gl.getAttribLocation(pr, ten)
    gl.enableVertexAttribArray(cho); gl.vertexAttribPointer(cho, n, gl.FLOAT, false, 28, lui)
  }
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  return (t, { vay = 0, ngang = 0 } = {}) => {
    const r = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight
    if (!w || !h) return
    if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r) }
    gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    const i = Math.min(2, Math.floor(t)), u = t - i, e = u * u * (3 - 2 * u), cung = Math.sin(Math.PI * e)
    const muc = (a) => a[i] + (a[i + 1] - a[i]) * e
    const yaw = muc([-0.12, 0.3, -0.3, -0.62]) + ngang, pitch = muc([0.5, 0.16, 0.12, 0.3]), nang = muc([0, 0.7, 0.42, -0.1])
    const [sy, cy, sp, cp] = [Math.sin(yaw), Math.cos(yaw), Math.sin(pitch), Math.cos(pitch)]
    const co = Math.min(w, h * 1.05) * to * muc([1, 1.45, 1.25, 1.12]), cho = {}, so = []
    for (const k in D) {
      let [x, y, z] = tron(D[k][i], D[k][i + 1], e)
      z += (VONG[i][k] ?? 0) * cung
      if (k === 'C0' || k === 'C2') y += vay
      y += nang
      const x1 = x * cy + z * sy, z1 = z * cy - x * sy, y1 = y * cp - z1 * sp, z2 = z1 * cp + y * sp, xa = 5.2 / (5.2 - z2)
      cho[k] = [(x1 * co * xa * 2) / w, (y1 * co * xa * 2) / h, -z2 / 4, x1, y1, z2]
    }
    const them = (p, mau, a = 1, gan = 0) => so.push(p[0], p[1], p[2] - gan, mau[0], mau[1], mau[2], a)
    MAT.forEach((m, j) => {
      const [a, b, c] = m.map((k) => cho[k]), p = [3, 4, 5].map((g) => b[g] - a[g]), q = [3, 4, 5].map((g) => c[g] - a[g])
      const n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], d = Math.hypot(...n) || 1
      const s = Math.sign(n[2]) || 1, sang = Math.max(0, ((n[0] * -0.4 + n[1] * 0.34 + n[2] * 0.85) * s) / d)
      // Hạc xong thì mặt nào cũng đỏ; giữa chừng thì lật ra mặt trắng của giấy.
      const trang = s * XUOI[j] < 0 ? Math.max(0, 1 - Math.max(0, t - 2) * 1.6) : 0
      const mau = DO.map((v, g) => Math.min(1, ((v + (TRANG[g] - v) * trang) * (0.46 + sang * 0.56)) / 255))
      for (const v of [a, b, c]) them(v, mau)
    })
    // Nếp in sẵn, mờ dần khi giấy đã gấp theo nó.
    const nep = Math.max(0, 1 - t * 2.4) * 0.8
    if (nep) for (const [ka, kb] of NEP) {
      const a = cho[ka], b = cho[kb], dx = (b[0] - a[0]) * w, dy = (b[1] - a[1]) * h, dai = Math.hypot(dx, dy) / 2, nx = (-dy / dai / 2) * 0.8 / w * 2, ny = (dx / dai / 2) * 0.8 / h * 2
      for (let g = 0; g < dai; g += 16) {
        const [f, l] = [g / dai, Math.min(1, (g + 9) / dai)].map((v) => [0, 1, 2].map((x) => a[x] + (b[x] - a[x]) * v)), mau = [1, 0.88, 0.86]
        const goc = [[f[0] + nx, f[1] + ny, f[2]], [f[0] - nx, f[1] - ny, f[2]], [l[0] + nx, l[1] + ny, l[2]], [l[0] - nx, l[1] - ny, l[2]]]
        for (const v of [0, 1, 2, 2, 1, 3]) them(goc[v], mau, nep, 0.004)
      }
    }
    // Chấm vàng của logo, hiện khi hạc gấp xong.
    const cham = Math.max(0, (t - 2.7) / 0.3)
    if (cham) {
      const [x, y, z] = cho.H1, rx = (0.08 * co * cham * 2) / w, ry = (0.08 * co * cham * 2) / h, tam = [x + (0.13 * co * 2) / w, y + (0.17 * co * 2) / h, z]
      const vong = (g) => [tam[0] + Math.cos(g / 5) * rx, tam[1] + Math.sin(g / 5) * ry, z]
      for (let g = 0; g < 32; g++) for (const p of [tam, vong(g), vong(g + 1)]) them(p, [0.96, 0.65, 0.14])
    }
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(so), gl.DYNAMIC_DRAW)
    gl.drawArrays(gl.TRIANGLES, 0, so.length / 7)
  }
}
