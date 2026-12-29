/* शाळेची माहिती येथे एकदाच बदला / Edit school details here, once. */
const SCHOOL = {
  name:    ['समता बालक, प्राथमिक, माध्यमिक विद्यालय', 'Samata Balak, Prathamik, Madhyamik Vidyalaya'],
  short:   ['समता विद्यालय', 'Samata Vidyalaya'],   // header and browser tab
  trust:   ['स्वामी विवेकानंद मित्र मंडळ', 'Swami Vivekanand Mitra Mandal'],
  motto:   ['॥ विद्या विनयेन शोभते ॥', 'Vidya Vinayena Shobhate: learning shines through humility'],
  address: ['चक्रपाणी वसाहत, भोसरी, पुणे - ४११ ०३९', 'Chakrapani Vasahat, Bhosari, Pune - 411 039'],
  phone:   ['९४०३३ ५७९२६', '94033 57926'],
  email:   ['samataschool2013@gmail.com', 'samataschool2013@gmail.com'],
  head:    ['पडवळ एस. एन.', 'Padwal S. N.'],
  hours:   ['[कार्यालयीन वेळ]', '[Office hours]'],
  udise:   ['[यू-डायस क्रमांक]', '[UDISE number]'],
  index:   ['[मंडळ सांकेतांक]', '[Board index number]'],
  mobile:  '919403357926'   // with 91, no spaces. Empty: call and WhatsApp buttons open the contact page.
};
const PAGES = [
  ['index','मुख्यपृष्ठ','Home'],['about','आमच्याविषयी','About'],['academics','शैक्षणिक','Academics'],
  ['admissions','प्रवेश','Admissions'],['staff','शिक्षक','Teachers'],['facilities','सुविधा','Facilities'],
  ['results','निकाल','Results'],['activities','उपक्रम','Activities'],['notices','सूचना','Notices'],['contact','संपर्क','Contact']
];
const QUOTES = [['वाचाल तर वाचाल.','Read, and you will thrive.'],['थेंबे थेंबे तळे साचे.','Drop by drop, a lake is filled.'],
  ['शिकाल तर टिकाल.','Learn, and you will last.'],['प्रयत्नांती परमेश्वर.','Effort leads to success.']];

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const cfg = k => `<span data-cfg="${k}"></span>`;
const t = (mr, en) => `<span data-en="${en}">${mr}</span>`;
const here = document.body.dataset.page;
const call = SCHOOL.mobile ? `tel:+${SCHOOL.mobile}` : 'contact.html';
const chat = SCHOOL.mobile ? `https://wa.me/${SCHOOL.mobile}` : 'contact.html';

document.body.insertAdjacentHTML('afterbegin', `
<a class="skip" href="#main">${t('मुख्य मजकुराकडे जा','Skip to content')}</a>
<div class="proto">${t('नमुना संकेतस्थळ: [कंसातील] माहिती, तारखा व आकडे बदलायचे आहेत.','Prototype: [bracketed] details, dates and figures are samples to replace.')}</div>
<header class="top"><div class="wrap bar">
<a class="brand" href="index.html"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#b93424"/><path d="M8 16q9-4 16 2 7-6 16-2v18q-9-4-16 2-7-6-16-2z" fill="#fff"/><path d="M24 18v18" stroke="#b93424" stroke-width="2"/><circle cx="24" cy="10" r="4" fill="#f4a81d"/></svg>${cfg('short')}</a>
<nav id="nav" aria-label="Main"><ul>${PAGES.map(([f,m,e]) => `<li><a href="${f}.html"${f===here?' aria-current="page"':''} data-en="${e}">${m}</a></li>`).join('')}</ul></nav>
<button class="lang" type="button"></button>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav" data-en="Menu">मेनू</button>
</div></header>`);
document.body.insertAdjacentHTML('beforeend', `
<footer><div class="wrap">
<div><h3>${cfg('name')}</h3><p>${cfg('trust')}</p><p>${cfg('address')}</p><p>${t('यू-डायस','UDISE')}: ${cfg('udise')}</p><p>${t('मंडळ सांकेतांक','Board index')}: ${cfg('index')}</p></div>
<div><h3>${t('संपर्क','Contact')}</h3><p>${cfg('phone')}</p><p>${cfg('email')}</p><p>${cfg('hours')}</p></div>
<div><h3>${t('विद्यार्थी सुरक्षा','Student safety')}</h3><p>${t('चाइल्ड हेल्पलाइन','Child Helpline')}: <a href="tel:1098">1098</a></p><p><a href="contact.html#safety" data-en="Raise a concern">तक्रार नोंदवा</a></p></div>
</div></footer>
<div class="quick"><a href="${call}" data-en="Call">फोन करा</a><a href="${chat}">WhatsApp</a><a href="admissions.html" data-en="Admissions">प्रवेश</a></div>`);

let lang = 'mr';
try { lang = localStorage.getItem('lang') || 'mr'; } catch {}
$$('[data-en]').forEach(el => el.dataset.mr = el.innerHTML);
const pageTitle = PAGES.find(p => p[0] === here);

function setLang(l) {
  lang = l; const i = l === 'en' ? 1 : 0;
  document.documentElement.lang = l;
  $$('[data-en]').forEach(el => el.innerHTML = el.dataset[l]);
  $$('[data-cfg]').forEach(el => {
    const k = el.dataset.cfg, v = SCHOOL[k][i];
    const href = k === 'phone' && SCHOOL.mobile ? `tel:+${SCHOOL.mobile}` : k === 'email' && v.includes('@') ? `mailto:${v}` : '';
    el.innerHTML = href ? `<a href="${href}">${v}</a>` : v;
  });
  $('.lang').textContent = i ? 'मराठी' : 'English';
  $('.lang').lang = i ? 'mr' : 'en';
  document.title = `${pageTitle[i + 1]} | ${SCHOOL.short[i]}`;
  const now = new Date(), loc = i ? 'en-IN' : 'mr-IN-u-nu-deva';
  if ($('#day')) {
    $('#day').textContent = now.toLocaleDateString(loc, {weekday:'long'});
    $('#date').textContent = now.toLocaleDateString(loc, {day:'numeric',month:'long',year:'numeric'});
    $('#quote').textContent = QUOTES[now.getDate() % QUOTES.length][i];
  }
  showWord();
  try { localStorage.setItem('lang', l); } catch {}
}
function showWord() {
  const b = $('.letters [aria-pressed=true]'); if (!b) return;
  $('.word').innerHTML = `${b.textContent} – ${b.dataset.word} <small>${b.dataset.mean}</small>`;
}
$$('.letters button').forEach(b => b.onclick = () => {
  $$('.letters button').forEach(x => x.setAttribute('aria-pressed', x === b)); showWord();
});
$('.lang').onclick = () => setLang(lang === 'en' ? 'mr' : 'en');
$('.menu').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
$$('.filters button').forEach(b => b.onclick = () => {
  $$('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('[data-cat]').forEach(li => li.hidden = b.dataset.f !== 'all' && li.dataset.cat !== b.dataset.f);
});
$$('form').forEach(f => f.onsubmit = e => { e.preventDefault(); $('.sent', f).hidden = false; });
setLang(lang);
