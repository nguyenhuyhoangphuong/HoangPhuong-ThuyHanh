{
const D = window.THIEP;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const [NAM, THANG, NGAY] = D.ngay.split('-');
const re = esc(D.chuRe), dau = esc(D.coDau), thu = esc(D.thu), al = esc(D.amLich);
const [re1, dau1] = [D.chuRe, D.coDau].map(s => esc(s.trim().split(' ').pop()));
/* coDauTruoc: true thì tên cô dâu đứng trước */
const vai = s => s ? `<p class="vai">${esc(s)}</p>` : '';
const [t1, t2, v1, v2] = D.coDauTruoc ? [dau, re, vai(D.vaiCoDau), vai(D.vaiChuRe)] : [re, dau, vai(D.vaiChuRe), vai(D.vaiCoDau)];
const ngayDu = `${NGAY}.${THANG}.${NAM}`;
const gio = D.gio ? `Vào lúc ${esc(D.gio)}` : 'Giờ mời xem trên thiệp giấy';
const maps = D.banDo || 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(D.timBanDo || D.diaChi);
const khach = esc((new URLSearchParams(location.search).get('khach') || 'Quý khách').slice(0, 60));
const trongClaude = /claude/.test(location.hostname);
const anh = (n, a = '') => `<img src="img/${n}.webp" alt="${a}" loading="lazy">`;
const p1 = `<img src="img/p1.webp" alt="${re} hôn lên trán ${dau}, hai bên là hoa đỏ">`;
const cut = '<div class="cut"><img src="img/cut.webp" alt=""></div>';
const nutAnh = (n, c = '') => `<button class="${c}" data-anh="${n}" aria-label="Xem ảnh lớn">${anh(n, 'Ảnh cưới của ' + re + ' và ' + dau)}</button>`;

/* Chữ song hỷ vẽ bằng nét thẳng */
const HY = `<svg class="hy" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="5" aria-hidden="true"><path d="M4 12H96M12 24H42M58 24H88M27 3V24M73 3V24M13 33H41V46H13zM59 33H87V46H59zM20 48L24 58M34 48L30 58M66 48L70 58M80 48L76 58M2 61H98M13 71H41V95H13zM59 71H87V95H59z"/></svg>`;

/* Hoa đồng nội vẽ màu nước, theo họa tiết trên thiệp giấy */
const hoa = id => {
  const bong = (x, y, r, m, n = 5, q = 0) => `<g transform="translate(${x} ${y}) rotate(${q})">` +
    Array.from({ length: n }, (_, i) => `<path transform="rotate(${i * 360 / n})" d="M0 0C${-r * .75} ${-r * .3} ${-r * .62} ${-r * 1.05} ${-r * .08} ${-r * .93}C${r * .1} ${-r * 1.08} ${r * .78} ${-r * .95} 0 0z" fill="url(#${id}${m})"/>` +
      `<path transform="rotate(${i * 360 / n})" d="M0 0Q${-r * .1} ${-r * .4} 0 ${-r * .7}" stroke="#fff" stroke-opacity=".45" fill="none"/>`).join('') +
    `<circle r="${r * .13}" fill="#e5a93c"/></g>`;
  const la = (x, y, q, l = 26) => `<path transform="translate(${x} ${y}) rotate(${q})" d="M0 0Q${l * .4} ${-l * .42} ${l} 0Q${l * .4} ${l * .32} 0 0z" fill="url(#${id}l)"/>`;
  const g = (k, a, b) => `<radialGradient id="${id}${k}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="46"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></radialGradient>`;
  return `<svg class="hoa" viewBox="0 0 230 520" aria-hidden="true"><defs>${g('h', '#f7c3b4', '#e07a66')}${g('t', '#8a4bb0', '#43186b')}${g('d', '#fbd9d0', '#ea9c8c')}
  <linearGradient id="${id}l"><stop stop-color="#7f8b57"/><stop offset="1" stop-color="#b7bf8e"/></linearGradient>
  <filter id="${id}f"><feTurbulence baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></defs>
  <g filter="url(#${id}f)"><g fill="none" stroke="#94925f" stroke-width="2"><path d="M90 520C94 400 70 300 62 210M96 520C110 380 120 210 172 60M92 520C100 420 150 370 182 330M88 520C80 440 40 400 26 350M100 520C108 300 80 150 60 60M120 300C140 210 180 170 205 130"/></g>
  ${la(98, 440, -40, 44)}${la(94, 470, 200, 46)}${la(104, 390, -20, 36)}${la(82, 360, 195, 34)}${la(110, 330, -50, 30)}${la(74, 290, 205, 28)}${la(116, 268, 215, 26)}${la(128, 230, -30, 24)}${la(86, 220, -35, 24)}${la(140, 180, 200, 22)}${la(88, 150, -40, 22)}${la(150, 130, -10, 20)}${la(66, 100, 200, 20)}${la(160, 360, -60, 26)}${la(44, 400, 190, 28)}${la(176, 178, -20, 18)}
  ${bong(62, 208, 58, 'h', 5, 14)}${bong(184, 326, 40, 'd', 5, 30)}${bong(172, 56, 27, 't', 4, 20)}${bong(207, 124, 24, 't', 4, 50)}${bong(26, 346, 30, 'd', 5, 5)}${bong(60, 54, 32, 't', 5, 10)}${bong(118, 118, 13, 'h', 5, 40)}</g></svg>`;
};

/* ---- Phần dùng chung ---- */
const dem = '<div class="dem" data-dem></div>';
const loiMoi = `<p>Trân trọng kính mời <b>${khach}</b></p><p>Tới dự bữa cơm thân mật, chung vui cùng gia đình chúng tôi trong ngày hai con về chung một nhà.</p><p>Sự hiện diện của Quý vị là niềm vinh hạnh cho gia đình chúng tôi.</p>`;
const nha = `<div class="nha"><div><h3>Nhà trai</h3>${D.nhaTrai.map(x => `<p>${esc(x)}</p>`).join('')}</div><div><h3>Nhà gái</h3>${D.nhaGai.map(x => `<p>${esc(x)}</p>`).join('')}</div></div>`;
const lich = () => {
  const d1 = (new Date(+NAM, THANG - 1, 1).getDay() + 6) % 7, n = new Date(+NAM, +THANG, 0).getDate();
  return `<div class="lich">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(x => `<i>${x}</i>`).join('')}${'<span></span>'.repeat(d1)}${Array.from({ length: n }, (_, i) => `<span${i + 1 == +NGAY ? ' class="cuoi"' : ''}>${i + 1}</span>`).join('')}</div>`;
};
const themLich = () => {
  const g = D.gio && D.gio.match(/(\d+)\D+(\d+)/), z = x => String(x).padStart(2, '0'), n = NAM + THANG + NGAY;
  const sau = new Date(+NAM, THANG - 1, +NGAY + 1), n2 = sau.getFullYear() + z(sau.getMonth() + 1) + z(sau.getDate());
  const t = g ? `${n}T${z(g[1])}${g[2]}00/${n}T${z(Math.min(+g[1] + 3, 23))}${g[2]}00&ctz=Asia/Ho_Chi_Minh` : `${n}/${n2}`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent((D.tenLe || 'Đám cưới') + ' ' + (D.coDauTruoc ? D.coDau + ' & ' + D.chuRe : D.chuRe + ' & ' + D.coDau))}&dates=${t}&location=${encodeURIComponent(D.diaChi)}`;
};
const nutLich = `<a class="nut" href="${esc(themLich())}" target="_blank" rel="noopener">Thêm vào lịch</a>`;
const ngayVui = (t = `Tháng ${+THANG}, ${NAM}`) => `<section class="hien giua"><h2 class="tua">${t}</h2>${lich()}<div class="hang">${nutLich}</div></section>`;
const cho = (c = '') => `<section class="hien giua ${c}" id="duong"><h2 class="tua">Đường đến nhà trai</h2><p><b>${esc(D.diaChi)}</b></p>${trongClaude ? '<br>' : `<iframe class="bando" title="Bản đồ" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(D.timBanDo || D.diaChi)}&output=embed"></iframe>`}<div class="hang"><a class="nut" href="${esc(maps)}" target="_blank" rel="noopener">Mở Google Maps</a></div></section>`;
const thuHoi = (c = '') => `<section class="hien ${c}" id="hoi-am"><h2 class="tua">Xác nhận &amp; lời chúc</h2><form>
  <label>Tên của bạn<input id="ten" name="ten" required maxlength="80" autocomplete="name"></label>
  <fieldset class="chon" aria-label="Bạn có tham dự không?"><label><input type="radio" name="di" id="co" value="Tham dự" checked><span>Mình sẽ đến</span></label><label><input type="radio" name="di" id="khong" value="Vắng mặt"><span>Mình vắng mặt</span></label></fieldset>
  <div class="so"><span>Số người đi cùng, kể cả bạn</span><span><button type="button" data-so="-1" aria-label="Bớt một người">−</button><output id="so">1</output><button type="button" data-so="1" aria-label="Thêm một người">+</button></span></div>
  <label>Lời chúc<textarea id="chuc" name="chuc" maxlength="600"></textarea></label>
  <button class="nut">Gửi cho cô dâu chú rể</button><p class="bao" role="status"></p></form><div class="loi"></div></section>`;
const M = D.mungCuoi;
const mung = (c = '') => `<section class="hien giua ${c}" id="mung"><h2 class="tua">Hộp mừng cưới</h2><button class="phong" aria-expanded="false">${HY}<span>Chạm để mở</span></button><div class="tk" hidden>${M.soTaiKhoan ? `${M.anhQR ? `<img src="${esc(M.anhQR)}" alt="Mã QR chuyển khoản">` : ''}<p>${esc(M.nganHang)}</p><b>${esc(M.soTaiKhoan)}</b><p>${esc(M.chuTaiKhoan)}</p><button class="nut" data-chep>Sao chép số tài khoản</button>` : '<p>Thông tin mừng cưới sẽ được cập nhật tại đây.</p>'}</div></section>`;
const cam = (n, t = 'Rất hân hạnh được đón tiếp') => `<section class="cam"><div class="a">${anh(n, re + ' và ' + dau)}</div><div><h2>${t}</h2><p>${re} &amp; ${dau}, ${ngayDu}</p></div></section>`;
const album = (...a) => `<section class="hien" style="padding-inline:0"><h2 class="tua">Album cưới</h2><div class="keo" tabindex="0">${a.map(n => nutAnh(n)).join('')}</div><div class="mui"><button data-keo="-1" aria-label="Ảnh trước">←</button><button data-keo="1" aria-label="Ảnh sau">→</button></div></section>`;
const moi = `<div class="moi"><div>Kính mời<span class="khach">${khach}</span><button class="nut" data-mo>Mở thiệp</button></div></div>`;

/* ---- Các mẫu ---- */
const TIM = '<svg viewBox="0 0 24 22" width="26" fill="currentColor" aria-hidden="true"><path d="M12 22C5 16 0 12 0 6.500 0 2.500 3 0 6.300 0 8.700 0 10.900 1.200 12 3.200 13.100 1.200 15.300 0 17.700 0 21 0 24 2.500 24 6.500 24 12 19 16 12 22z"/></svg>';
const ongBa = a => { const o = a.some(x => /^Bố/.test(x)), b = a.some(x => /^Mẹ/.test(x)); return `<p>${o && b ? 'Ông Bà' : o ? 'Ông' : 'Bà'}</p>${a.map(x => `<b>${esc(x.replace(/^(Bố|Mẹ):\s*/, ''))}</b>`).join('')}`; };
const ALBUM = [5, 1, 14, 7, 18, 15, 4, 16, 6, 17, 12, 10];
const GOI_Y = ['Chúc hai bạn trăm năm hạnh phúc, sớm có tin vui!', 'Chúc mừng hạnh phúc! Mong hai bạn luôn thương nhau như ngày đầu.', 'Chúc cô dâu chú rể một đời bình an, đầu bạc răng long.', 'Mừng hai bạn về chung một nhà. Chúc tổ ấm mới luôn đầy tiếng cười!'];
let goi = 0;
const MAU = [null, {
  ten: 'Nhung đỏ', ta: 'Gần trang mẫu nhất: phong bì niêm sáp, ảnh nền tan vào trang, thiệp màu rượu vang.',
  bia: () => `<div class="m1c"><div class="tb"></div><div class="ta"></div><div class="ten"><small>Lễ thành hôn</small>${re1} &amp; ${dau1}</div><button class="an" data-mo aria-label="Mở thiệp">${re1[0]}${dau1[0]}</button>${moi}</div>`,
  than: () => `<section class="m1h"><div class="a">${p1}</div><p class="le">Lễ thành hôn</p><h1 class="ten">${re}<i>&amp;</i>${dau}</h1><p class="ng">${ngayDu}</p>${dem}</section>
  <section class="thu giua hien">${loiMoi}</section>
  <section class="m1d hien"><div><div class="r"><h3>Chú rể</h3><p>${re}</p></div><div class="o">${anh('g1', re)}</div></div><div><div class="o l">${anh('b1', dau)}</div><div><h3>Cô dâu</h3><p>${dau}</p></div></div></section>
  <section class="m1q hien"><div class="a">${anh('p6', 'Hai người cùng đọc lời thề')}</div><p>Từ hôm nay, chuyện của hai người thành chuyện một nhà</p></section>
  <section class="m1t hien">${nha}<p style="margin-top:24px">Trân trọng báo tin lễ thành hôn của</p><div class="ten">${re}<br>&amp;<br>${dau}</div><p>${gio}</p><div class="to"><span>${thu}</span><b>${NGAY}</b><span>Tháng ${THANG}<br>${NAM}</span></div><p>${al}</p><p style="margin-top:18px"><b>${esc(D.diaDiem)}</b><br>${esc(D.diaChi)}</p></section>
  ${ngayVui()}<div class="m1g hien">${nutAnh('p7')}${nutAnh('p2')}${nutAnh('p4')}</div>${cho()}${album('p3', 'p8', 'p16', 'p12', 'p5', 'p17', 'p11')}${thuHoi()}${mung()}${cam('p16')}`
}, {
  ten: 'Tạp chí', ta: 'Bìa tạp chí với tên hai bạn nằm sau lưng cô dâu chú rể, chữ lớn, trắng, đen và đỏ.',
  bia: () => `<div class="m2c"><div class="bang"><div>Kính mời<span class="khach">${khach}</span></div><button class="nut" data-mo>Mở thiệp</button></div></div>`,
  than: () => `<section class="m2h"><div class="a">${p1}</div><h1>${re1} ${dau1}</h1>${cut}<p class="tr"><span>Lễ thành hôn</span><span>Save the date</span></p><p class="ng">${NGAY}.${THANG}</p><p class="ph">${thu}<br>Năm ${NAM}<br>Phú Thọ</p></section>
  <section class="thu m2l hien"><h2 class="tua">Lời mời</h2>${loiMoi}</section>
  <section class="m2d hien"><figure>${anh('g2', re)}<figcaption>Chú rể<b>${re}</b></figcaption></figure><figure>${anh('b2', dau)}<figcaption>Cô dâu<b>${dau}</b></figcaption></figure></section>
  <section class="m2n hien" style="margin-top:56px"><p class="m">Giữ ngày này cho chúng mình</p><p class="s">${NGAY}.${THANG}</p><div><span>${thu}, ${NAM}</span><span style="text-align:right">${al}</span></div></section>
  <section class="hien"><h2 class="tua">Còn lại</h2>${dem}</section>
  <div class="m2g hien">${nutAnh('p6', 'r')}${nutAnh('p13')}${nutAnh('p11')}</div>
  <section class="m2f hien"><h2 class="tua">Thông tin lễ cưới</h2><dl><div><dt>Nhà trai</dt><dd>${D.nhaTrai.map(esc).join('<br>')}</dd></div><div><dt>Nhà gái</dt><dd>${D.nhaGai.map(esc).join('<br>')}</dd></div><div><dt>Thời gian</dt><dd>${thu}, ${ngayDu}<br>${gio}</dd></div><div><dt>Địa điểm</dt><dd>${esc(D.diaDiem)}<br>${esc(D.diaChi)}</dd></div></dl></section>
  <div class="m2g hien">${nutAnh('p2')}${nutAnh('p7')}${nutAnh('p14', 'r')}${nutAnh('p4')}${nutAnh('p10')}</div>
  ${ngayVui()}${cho()}${thuHoi()}${mung()}${cam('p8', 'Hẹn gặp bạn hôm đó')}`
}, {
  ten: 'Hoa đồng nội', ta: 'Cùng bộ với thiệp giấy của bạn: hoa màu nước, viền đứt hồng, chữ đỏ, bìa lật mở.',
  bia: () => `<div class="m3c"><div class="to">${hoa('x')}<div class="ten"><small>Lễ thành hôn</small>${re}<i>♥</i>${dau}</div>${moi}</div></div>`,
  than: () => `<section class="la m3h"><div class="ten"><span>${re}</span><i>♥</i><span>${dau}</span></div><div style="position:relative"><div class="a">${p1}</div>${hoa('y')}</div><p class="gach">${thu}, ${ngayDu}</p><p>${al}</p><br>${dem}<br></section>
  <section class="la thu giua hien">${loiMoi}<div style="padding-top:22px">${nha}</div></section>
  <section class="la m3d hien"><div><div class="o">${anh('g3', re)}</div><p>Chú rể</p><h3>${re}</h3></div><div><div class="o">${anh('b3', dau)}</div><p>Cô dâu</p><h3>${dau}</h3></div></section>
  <section class="la giua hien"><h2 class="tua" style="margin-bottom:6px">Lễ thành hôn</h2><p>${gio}</p><p class="gach">${thu}, ngày ${NGAY} tháng ${THANG} năm ${NAM}</p><p>${al}</p><br><p><b>${esc(D.diaDiem)}</b><br>${esc(D.diaChi)}</p><br>${lich()}<div class="hang">${nutLich}</div></section>
  <section class="m3g hien">${nutAnh('p3')}${nutAnh('p15', 'v')}${nutAnh('p16')}${nutAnh('p14', 'v')}${nutAnh('p5')}${nutAnh('p17')}</section>
  ${cho('la')}${thuHoi('la')}${mung('la')}${cam('p5')}`
}, {
  ten: 'Tiệm ảnh', ta: 'Vui và trẻ: kéo rèm buồng chụp, dải ảnh photobooth, vé mời, màu tím và cam từ bộ ảnh hoa tím.',
  bia: () => `<div class="m4c"><div class="man"></div><div class="man"></div><div class="bien"><b>${re1} &amp; ${dau1}</b><p style="margin:6px 0 16px">mời bạn vào chụp chung một tấm</p>Thân gửi<span class="khach">${khach}</span><button class="nut" data-mo>Kéo rèm</button></div></div>`,
  than: () => `<section class="m4h"><div class="a">${p1}</div><h1><span>${re}</span><br><span>${dau}</span></h1><p class="tay">${thu} ${ngayDu}, về chung một nhà!</p>${dem}</section>
  <section class="m4s hien"><div class="dai">${nutAnh('p13')}${nutAnh('p10')}${nutAnh('p15')}<p class="tay">cười lên nào</p></div><div class="dai">${nutAnh('p18')}${nutAnh('p11')}${nutAnh('p12')}<p class="tay">thêm tấm nữa</p></div></section>
  <section class="thu giua hien">${loiMoi}</section>
  <section class="m4d hien"><figure><div class="o">${anh('g4', re)}</div><p class="tay">${re}</p>Chú rể</figure><figure><div class="o">${anh('b4', dau)}</div><p class="tay">${dau}</p>Cô dâu</figure></section>
  <section class="ve hien"><div class="t"><b>${NGAY}</b><div>${thu}<br>Tháng ${THANG}, ${NAM}<br><small>${al}</small></div></div><div class="d"><div><small>Giờ</small><strong>${gio}</strong></div><div><small>Địa điểm</small><strong>${esc(D.diaDiem)}<br>${esc(D.diaChi)}</strong></div>${nha}</div></section>
  <section class="hien" style="padding-inline:0"><div class="m4x"><h2>Tháng ${+THANG}, ${NAM}</h2>${lich()}<div class="hang">${nutLich}</div></div></section>
  ${cho()}${album('p16', 'p17', 'p7', 'p3', 'p5', 'p12')}${thuHoi()}${mung()}${cam('p17', 'Nhớ đến nhé!')}`
}, {
  ten: 'Đông Dương', ta: 'Trang trọng: cửa song hỷ xanh ngọc mở đôi, vòm cong, gạch bông, thiệp son viền đồng.',
  bia: () => `<div class="m5c"><div class="cua gachbong">${HY}</div><div class="cua gachbong">${HY}</div><div class="ten"><span>${re}<br>&amp; ${dau}</span></div>${moi}</div>`,
  than: () => `<section class="m5h"><div class="gachbong" style="position:absolute;inset:0 0 auto;height:70cqw;-webkit-mask:linear-gradient(#000,#0000);mask:linear-gradient(#000,#0000)"></div><div class="k"><div class="v"></div><div class="a">${p1}</div>${cut}</div><h1>${re}<i>&amp;</i>${dau}</h1><p style="font-size:21px;margin-bottom:24px">${thu}, ${ngayDu}</p>${dem}</section>
  <div class="vach gachbong"></div><section class="thu giua hien">${loiMoi}</section>
  <section class="m5d hien"><div><div class="o">${anh('g5', re)}</div><p>Chú rể</p><h3>${re}</h3></div><div><div class="o">${anh('b5', dau)}</div><p>Cô dâu</p><h3>${dau}</h3></div></section>
  <section class="m5t hien"><div style="width:74px;margin:0 auto 22px">${HY}</div>${nha}<p style="margin-top:22px">Trân trọng báo tin lễ thành hôn của</p><div class="ten">${re}<br>&amp; ${dau}</div><p>${gio}</p><p class="to">${thu}, ${NGAY} tháng ${THANG} năm ${NAM}</p><p>${al}</p><br><p><b>${esc(D.diaDiem)}</b><br>${esc(D.diaChi)}</p></section>
  ${ngayVui()}<div class="m5g hien">${nutAnh('p14', 'r')}${nutAnh('p7')}${nutAnh('p4')}${nutAnh('p6', 'r')}${nutAnh('p2')}${nutAnh('p16')}</div>
  ${cho()}<div class="vach gachbong"></div>${thuHoi()}${mung()}${cam('p15')}`
}, {
  ten: 'Nâu tối giản', ta: 'Theo đúng thiệp Chung Đôi của bạn: giấy kem, ảnh dán băng dính, hoa khô, con dấu sáp, album xoay.',
  dock: '<button class="song" data-nhac aria-label="Bật nhạc"><i></i><i></i><i></i><i></i></button>',
  bia: () => `<div class="m6c">${Array.from({ length: 9 }, (_, i) => `<b class="roi" style="left:${(i * 37 + 8) % 97}%;animation-delay:-${i * 2.3}s;animation-duration:${13 + i % 4 * 3}s;scale:${.7 + i % 3 * .25}"></b>`).join('')}<div class="to"><img class="h1" src="img/hoakho.webp" alt=""><img class="h2" src="img/hoakho.webp" alt=""><button class="tm" data-mo aria-label="Mở thiệp">${TIM}</button><p class="ten">${t1}<br><small>&amp;</small><br>${t2}</p><p class="vach6">❦</p><p class="n">${NGAY} tháng ${THANG}, ${NAM}</p><p class="n">Thân mời${khach === 'Quý khách' ? '' : '<br>' + khach}</p><button class="nut" data-mo>Mở thiệp</button></div></div>`,
  than: () => `<section class="m6h"><img class="mo1" src="img/lamo.webp" alt=""><img class="pho" src="img/pho.webp" alt=""><p class="of">The Wedding Of</p><h1><span>${t1}</span><i>&amp;</i><span>${t2}</span></h1>
    <div class="khung"><div class="pol"><div class="a"><img src="img/p13.webp" alt="${re} và ${dau}"></div></div><img class="bang" src="img/bang.webp" alt=""><img class="kho" src="img/hoakho.webp" alt=""><img class="dau" src="img/dau.webp" alt=""></div></section>
  <section class="giay6 hien"><img class="la1" src="img/canhla.webp" alt=""><img class="kho1" src="img/hoakho.webp" alt=""><h2>Thông tin lễ cưới</h2>
    <div class="hai"><div><h3>Nhà trai</h3>${ongBa(D.nhaTrai)}<small>${esc(D.diaChiNhaTrai || D.diaChi)}</small></div><div><h3>Nhà gái</h3>${ongBa(D.nhaGai)}<small>${esc(D.diaChiNhaGai)}</small></div></div>
    <p class="tin">Trân trọng báo tin<br>lễ thành hôn của con chúng tôi</p><p class="ten">${t1}</p>${v1}<p class="va">&amp;</p><p class="ten">${t2}</p>${v2}</section>
  <section class="al6 hien"><img class="mo2" src="img/lamo.webp" alt=""><h2>Album ảnh</h2><div class="vong" tabindex="0" role="group" aria-label="Album ảnh, vuốt hoặc dùng phím mũi tên">${ALBUM.map(n => nutAnh('p' + n)).join('')}</div><p class="dem6"></p></section>
  <section class="giay6 hien"><img class="la2" src="img/canhla.webp" alt=""><img class="kho2" src="img/hoakho.webp" alt=""><h2>Thông tin tiệc cưới</h2><p class="tin">Tiệc cưới sẽ diễn ra vào lúc:</p><p class="gio6">${esc(D.gio) || 'Xem trên thiệp giấy'}</p>
    <div class="ng6"><span>${thu}</span><b>${NGAY}</b><span>Tháng ${THANG}</span></div><p class="nam6">${NAM}</p><p class="al">(${al})</p><p class="cd">Cùng đếm ngược</p><p data-dem6></p>
    <div class="lich6"><h3>Tháng ${THANG} / ${NAM}</h3>${lich()}</div><p><a class="gc" href="${esc(themLich())}" target="_blank" rel="noopener">Thêm vào lịch</a></p><button class="nut" data-xn>Xác nhận tham dự</button></section>
  <section class="map6 hien"><img class="pho" src="img/pho.webp" alt=""><h2>Tiệc cưới sẽ tổ chức tại</h2><p>${esc(D.diaChi)}</p>${trongClaude ? '' : `<iframe class="bando" title="Bản đồ" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(D.timBanDo || D.diaChi)}&output=embed"></iframe>`}<a class="cdg" href="${esc(maps)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linejoin="round"><path d="M21 3L3 10.500l7.500 3L13.500 21z"/></svg>Chỉ đường</a></section>
  <section class="so6 hien" id="hoi-am"><img class="mo3" src="img/lamo.webp" alt=""><div class="note"><h2>Sổ lưu bút</h2><form><input id="ten" name="ten" required maxlength="80" placeholder="Nhập tên*" aria-label="Tên của bạn" autocomplete="name"><textarea id="chuc" name="chuc" required maxlength="600" placeholder="Nhập lời chúc*" aria-label="Lời chúc"></textarea><div class="cuoi6"><button type="button" class="dua" data-dua aria-label="Gợi ý lời chúc" title="Gợi ý lời chúc"><svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20L14 10M17 3v4M15 5h4M20 11v3M18.500 12.500h3M9 4v2M8 5h2"/></svg></button><button class="nut">Gửi lời chúc</button></div><p class="bao" role="status"></p></form><img class="la3" src="img/canhla.webp" alt=""></div><div class="loi"><p class="trong">Chưa có lời chúc nào. Hãy là người đầu tiên!</p></div></section>
  <p class="ket">Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!</p>
  ${D.soundcloud && !trongClaude ? `<div class="ghinhac"><iframe id="sc" title="Nhạc nền: ${esc(D.tenBai)}" allow="autoplay" src="https://w.soundcloud.com/player/?url=${encodeURIComponent(D.soundcloud)}&color=%23796a60&inverse=false&auto_play=false&show_user=true&hide_related=true&show_comments=false"></iframe></div>` : ''}
  <dialog class="xn"><button class="x" data-dong aria-label="Đóng">×</button><h2>Xác nhận tham dự</h2><form><label>Tên của bạn<input id="ten2" name="ten" required maxlength="80" autocomplete="name"></label><fieldset class="chon" aria-label="Bạn có tham dự không?"><label><input type="radio" name="di" id="co" value="Tham dự" checked><span>Mình sẽ đến</span></label><label><input type="radio" name="di" id="khong" value="Vắng mặt"><span>Mình vắng mặt</span></label></fieldset><div class="so"><span>Số người, kể cả bạn</span><span><button type="button" data-so="-1" aria-label="Bớt một người">−</button><output id="so">1</output><button type="button" data-so="1" aria-label="Thêm một người">+</button></span></div><button class="nut">Gửi xác nhận</button><p class="bao" role="status"></p></form></dialog>`,
  chay: () => {
    const v = $('.vong'), A = [...v.children], N = A.length; let i = 0, x0 = null, keo = 0;
    const xep = (d = 0) => {
      const W = Math.min(v.clientWidth * .485, 300);
      A.forEach((e, k) => {
        let o = ((k - i + d) % N + N) % N; if (o > N / 2) o -= N; const a = Math.abs(o), s = Math.sign(o);
        const x = a <= 1 ? o * W * .7 : s * W * (.7 + (a - 1) * .5);
        e.style.cssText = `width:${W}px;margin-left:${-W / 2}px;transform:translateX(${x}px) scale(${Math.max(.45, 1 - a * .22)}) rotateY(${-Math.max(-1.500, Math.min(1.500, o)) * 46}deg);opacity:${a > 2.600 ? 0 : 1 - a * .22};z-index:${20 - Math.round(a * 4)};pointer-events:${a > 2.600 ? 'none' : 'auto'}`;
        e.tabIndex = a < .5 ? 0 : -1;
      });
      $('.dem6').textContent = `${i + 1} / ${N}`;
    };
    const di = k => { i = (i + k + N) % N; xep(); };
    v.onpointerdown = e => { x0 = e.clientX; keo = 0; tuChay = 0; };
    v.onpointermove = e => { if (x0 !== null) { keo = e.clientX - x0; if (Math.abs(keo) > 6) { v.classList.add('keo6'); xep(keo / 180); } } };
    const tha = () => { if (x0 === null) return; v.classList.remove('keo6'); const k = Math.round(-keo / 130); x0 = null; k ? di(k) : xep(); };
    v.onpointerup = v.onpointerleave = v.onpointercancel = tha;
    v.addEventListener('click', e => { const b = e.target.closest('button'), k = A.indexOf(b); if (Math.abs(keo) > 6) e.stopPropagation(); else if (k !== i && k >= 0) { e.stopPropagation(); i = k; xep(); } });
    v.onkeydown = e => { if (e.key === 'ArrowLeft') di(-1); if (e.key === 'ArrowRight') di(1); };
    v.ondragstart = () => false; onresize = () => v.isConnected && xep(); xep(); let tuChay = 1;
    const h = setInterval(() => { if (!v.isConnected) return clearInterval(h); if (x0 === null && tuChay && !giam && document.body.classList.contains('mo') && !hop.open) di(1); }, 3200);
  }
}];
const giam = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---- Nhạc nền: hòa âm Canon của Pachelbel, tiếng hộp nhạc, tạo ngay trong trình duyệt ---- */
let ac, hen, buoc = 0, ke = 0;
const HOP = [[50, 57, 62, 66], [45, 52, 57, 61], [47, 54, 59, 62], [42, 49, 54, 57], [43, 50, 55, 59], [38, 45, 50, 54], [43, 50, 55, 59], [45, 52, 57, 61]], GD = [78, 76, 74, 73, 71, 69, 71, 73];
const not = (m, t, v, d) => {
  const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = 440 * 2 ** ((m - 69) / 12);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d);
};
const hopNhac = bat => {
  clearInterval(hen); hen = 0;
  if (bat) try {
    ac ??= new AudioContext(); ac.resume(); ke = ac.currentTime + .1;
    hen = setInterval(() => {
      while (ke < ac.currentTime + .6) {
        const h = HOP[(buoc >> 3) % 8], i = buoc % 8;
        not(h[[0, 1, 2, 3, 2, 1, 2, 3][i]] + 12, ke, .045, 1.8);
        if (!i) { not(GD[(buoc >> 3) % 8] + (buoc % 128 > 63 ? -4 : 0), ke, .05, 3); not(h[0], ke, .06, 3); }
        ke += .32; buoc++;
      }
    }, 150);
  } catch { hen = 0; } else ac?.suspend();
  nutNhac(!!hen);
};
const nutNhac = bat => {
  dangHat = bat; const b = $('[data-nhac]'); if (b) { b.classList.toggle('on', bat); if (b.matches('.song')) b.setAttribute('aria-label', bat ? 'Tắt nhạc' : 'Bật nhạc'); else b.textContent = bat ? 'Tắt nhạc' : 'Bật nhạc'; }
};
/* Có link SoundCloud thì phát bài đó bằng trình phát chính thức, chỉ có tiếng; lỗi thì quay về hộp nhạc */
let dangHat = false, sc = null, scOk = false, scHong = false, muon = false;
const hong = () => { if (scHong) return; scHong = true; $('.ghinhac')?.remove(); if (muon) hopNhac(true); };
const taoNhac = () => {
  sc = null; scOk = false; if (!$('#sc') || scHong) return;
  const lam = () => {
    const k = $('#sc'); if (!k || sc) return; sc = SC.Widget(k); const E = SC.Widget.Events;
    sc.bind(E.READY, () => { if (scOk) return; scOk = true; sc.setVolume(70); if (muon) sc.play(); });
    sc.bind(E.PLAY, () => { if (!muon) return sc.pause(); nutNhac(true); });
    sc.bind(E.PAUSE, () => nutNhac(false));
    sc.bind(E.FINISH, () => { sc.seekTo(0); if (muon) sc.play(); });
    sc.bind(E.ERROR, hong);
  };
  if (window.SC?.Widget) return lam();
  const s = document.createElement('script'); s.src = 'https://w.soundcloud.com/player/api.js'; s.onload = lam; s.onerror = hong; document.head.append(s);
};
const nhac = (bat, tuNut) => {
  muon = bat;
  if (!$('#sc') || scHong) return hopNhac(bat);
  if (!scOk) { if (bat) setTimeout(() => { if (!scOk) hong(); }, 9000); return; }
  if (!bat) return sc.pause();
  sc.play();
  /* Điện thoại có thể chặn tự phát: đưa khách tới trình phát để chạm */
  if (tuNut) setTimeout(() => { if (muon && !dangHat) $('.ghinhac')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 2500);
};

/* ---- Ảnh tải lỗi (mạng yếu) thì tự tải lại, tối đa 5 lần ---- */
addEventListener('error', e => {
  const i = e.target; if (i.tagName !== 'IMG') return;
  const goc = i.src.split('?')[0], lan = i.dataset.goc === goc ? +i.dataset.lan : 0; if (lan >= 5) return;
  i.dataset.goc = goc; i.dataset.lan = lan + 1;
  setTimeout(() => { if (i.src.split('?')[0] === goc) i.src = `${goc}?lan=${lan + 1}`; }, 700 * 2 ** lan);
}, true);

/* ---- Hiển thị ---- */
let n = -1, so = 1;
const mauTu = () => { const h = location.hash.match(/^#mau-([1-6])$/); return h ? +h[1] : null; };
const ve = (k, daMo) => {
  n = k; nhac(false); so = 1;
  document.body.dataset.mau = k; document.body.className = '';
  const app = $('#app');
  const le = s => !D.tenLe ? s : s.replace(/Lễ thành hôn/g, esc(D.tenLe)).replace(/lễ thành hôn/g, esc(D.tenLe.toLowerCase())).replace(/Thông tin lễ cưới/g, 'Thông tin ' + esc(D.tenLe.toLowerCase())).replace(/Đường đến nhà trai/g, 'Đường đến nhà gái');
  if (!k) {
    app.innerHTML = `<main class="ch"><h1>${re1} &amp; ${dau1}</h1><p>Sáu mẫu thiệp cưới online, cùng một nội dung lấy từ thiệp giấy và cùng bộ ảnh cưới. Chạm vào một mẫu để mở và lướt thử như khách mời.</p><div class="ds">${[6, 1, 2, 3, 4, 5].map(i => [MAU[i], i]).map(([m, i]) => `<a href="#mau-${i}"><div class="o"><img src="img/xem${i}.webp" alt="Xem trước mẫu ${m.ten}"></div><h2>Mẫu ${i}: ${m.ten}</h2><p>${m.ta}</p><u>Mở thử</u></a>`).join('')}</div></main>`;
    scrollTo(0, 0); return;
  }
  app.innerHTML = `<div class="nen"></div><div class="pg">${le(MAU[k].than())}</div><div class="bia">${le(MAU[k].bia())}</div>
    ${MAU[k].dock || '<nav class="dock"><button data-nhac>Bật nhạc</button><a href="#hoi-am" data-toi>Gửi lời chúc</a><a href="#mung" data-toi>Mừng cưới</a></nav>'}${D.mau === 0 ? '<a class="doi" href="#chon">Đổi mẫu</a>' : ''}`;
  if (daMo) document.body.classList.add('mo'); else document.body.classList.add('khoa');
  scrollTo(0, 0); MAU[k].chay?.(); taoNhac(); nhip(); loiChuc();
  const io = new IntersectionObserver(a => a.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('cho'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.hien').forEach(e => { e.classList.add('cho'); io.observe(e); });
};
const nhip = () => {
  const e = $('[data-dem]'); if (!e) return;
  const g = (D.gio.match(/(\d+)\D+(\d+)/) || [0, '0', '00']), t = new Date(`${D.ngay}T${g[1].padStart(2, '0')}:${g[2]}:00+07:00`) - Date.now();
  if (t <= 0) { e.innerHTML = `<div>${t > -864e5 ? 'Hôm nay là ngày vui!' : 'Cảm ơn bạn đã chung vui!'}</div>`; return; }
  e.innerHTML = [[t / 864e5, 'ngày'], [t / 36e5 % 24, 'giờ'], [t / 6e4 % 60, 'phút']].map(([v, d]) => `<div><b>${Math.floor(v)}</b>${d}</div>`).join('');
};
setInterval(nhip, 20000);
/* Mẫu 6: đếm từng giây và tự cuộn chậm sau khi mở, chạm vào là dừng */
setInterval(() => {
  const e = $('[data-dem6]'); if (!e) return;
  const t = new Date(`${D.ngay}T${(D.gio || '00:00').padStart(5, '0')}:00+07:00`) - Date.now();
  e.textContent = t <= 0 ? (t > -864e5 ? 'Hôm nay là ngày vui!' : 'Cảm ơn bạn đã chung vui!') : `${Math.floor(t / 864e5)} ngày ${Math.floor(t / 36e5 % 24)} giờ ${Math.floor(t / 6e4 % 60)} phút ${Math.floor(t / 1e3 % 60)} giây`;
}, 1000);
let cuon = 0;
const dungCuon = () => { clearTimeout(cuon); cancelAnimationFrame(cuon); cuon = 0; };
for (const x of ['pointerdown', 'wheel', 'touchstart', 'keydown']) addEventListener(x, dungCuon, { passive: true, capture: true });
const tuCuon = () => { if (giam) return; dungCuon(); cuon = setTimeout(() => { let y = scrollY, c = performance.now(); const b = t => { y += (t - c) * .048; c = t; scrollTo(0, y); if (y < document.documentElement.scrollHeight - innerHeight && n === 6) cuon = requestAnimationFrame(b); else cuon = 0; }; cuon = requestAnimationFrame(b); }, 3500); };
const BEN = D.tenLe ? 'Nhà gái' : 'Nhà trai';
const loiChuc = async () => {
  if (!D.noiNhan) return;
  try {
    const ds = await (await fetch(`${D.noiNhan}?ben=${encodeURIComponent(BEN)}`)).json(), o = $('.loi'); if (!o || !ds.length) return;
    o.replaceChildren(...ds.slice(-30).reverse().map(x => { const p = document.createElement('p'), b = document.createElement('b'); b.textContent = x.ten + ': '; p.append(b, String(x.chuc)); return p; }));
  } catch { }
};
const hop = document.createElement('dialog'); let ds = [], vt = 0;
hop.innerHTML = '<button class="x" aria-label="Đóng">×</button><button class="t" aria-label="Ảnh trước">←</button><button class="s" aria-label="Ảnh sau">→</button><img alt="Ảnh cưới">';
document.body.append(hop);
const xem = i => { vt = (i + ds.length) % ds.length; $('img', hop).src = `img/${ds[vt]}.webp`; };
hop.addEventListener('click', e => { const c = e.target.className; if (c === 't') xem(vt - 1); else if (c === 's') xem(vt + 1); else hop.close(); });
hop.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') xem(vt - 1); if (e.key === 'ArrowRight') xem(vt + 1); });

const app = $('#app');
app.addEventListener('click', async e => {
  const q = s => e.target.closest(s); let b;
  if (q('[data-mo]')) { document.body.classList.add('mo'); document.body.classList.remove('khoa'); nhac(true); $$('#app img').forEach(i => i.loading = 'eager'); if (n === 6) tuCuon(); }
  else if (q('[data-xn]')) { $('.xn').showModal(); }
  else if (q('[data-dong]')) { $('.xn').close(); }
  else if (q('[data-dua]')) { $('#chuc').value = GOI_Y[goi++ % GOI_Y.length]; }
  else if (q('[data-nhac]')) nhac(!dangHat, true);
  else if (b = q('[data-toi]')) { e.preventDefault(); $(b.getAttribute('href')).scrollIntoView({ behavior: 'smooth' }); }
  else if (b = q('[data-so]')) { so = Math.min(20, Math.max(1, so + +b.dataset.so)); $('#so').textContent = so; }
  else if (b = q('[data-keo]')) { const k = $('.keo'); k.scrollBy({ left: b.dataset.keo * k.clientWidth * .74, behavior: 'smooth' }); }
  else if (b = q('.phong')) { const t = $('.tk'); t.hidden = !t.hidden; b.setAttribute('aria-expanded', !t.hidden); }
  else if (b = q('[data-chep]')) { try { await navigator.clipboard.writeText(M.soTaiKhoan); b.textContent = 'Đã sao chép'; } catch { b.textContent = 'Hãy giữ vào số để sao chép'; } }
  else if (b = q('[data-anh]')) { ds = [...new Set($$('[data-anh]').map(x => x.dataset.anh))]; xem(ds.indexOf(b.dataset.anh)); hop.showModal(); }
});
app.addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target, bao = $('.bao', f), nut = $('.nut', f), v = s => $(s, f)?.value ?? '';
  if (!D.noiNhan) { bao.textContent = 'Đây là bản xem thử, lời nhắn chưa được gửi đi.'; return; }
  nut.disabled = true; bao.textContent = 'Đang gửi…';
  try {
    const r = await fetch(D.noiNhan, { method: 'POST', body: JSON.stringify({ ben: BEN, ten: v('[name=ten]'), thamDu: v('[name=di]:checked'), soNguoi: !$('output', f) ? '' : v('[name=di]:checked') === 'Vắng mặt' ? 0 : so, chuc: v('[name=chuc]') }) });
    if (!r.ok || !(await r.json()).ok) throw 0;
    f.reset(); if ($('output', f)) { so = 1; $('#so').textContent = 1; } bao.textContent = 'Đã gửi. Cảm ơn bạn nhiều!'; loiChuc();
  } catch { bao.textContent = 'Chưa gửi được. Bạn kiểm tra mạng rồi thử lại nhé.'; }
  nut.disabled = false;
});
addEventListener('hashchange', () => { const k = mauTu() ?? D.mau; if (k !== n) { dungCuon(); ve(k); } });
const batDau = s => {
  ve(mauTu() ?? D.mau, s?.mo);
  if (s?.mo && $('#ten')) { $('#ten').value = s.ten || ''; $('#chuc').value = s.chuc || ''; so = s.so || 1; $('#so').textContent = so; if (s.khong) $('#khong').checked = true; if ($('#ten2')) $('#ten2').value = s.ten2 || ''; }
};
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ mo: document.body.classList.contains('mo'), ten: $('#ten')?.value, chuc: $('#chuc')?.value, ten2: $('#ten2')?.value, so, khong: $('#khong')?.checked }));
if (hot?.ready) hot.ready(batDau); else batDau(hot?.data);
}
