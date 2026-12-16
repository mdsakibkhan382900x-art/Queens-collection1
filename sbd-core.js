// ===== Queens Collection shared core (Shop + Seller + Admin সবাই এই ফাইল ব্যবহার করে) =====
const firebaseConfig = {
  "apiKey": "AIzaSyBPQ0ILJExyxMdDL7lly-EFtj9iEqz3DDw",
  "authDomain": "queens-collection-3bdd6.firebaseapp.com",
  "projectId": "queens-collection-3bdd6",
  "storageBucket": "queens-collection-3bdd6.firebasestorage.app",
  "messagingSenderId": "283535176995",
  "appId": "1:283535176995:web:a5268610502c494dfe8896",
  "measurementId": "G-X6426K8S6Q",
  "databaseURL": "https://queens-collection-3bdd6-default-rtdb.asia-southeast1.firebasedatabase.app"
};
const FEE = 60;
const DEFAULT_CATEGORIES = ['Electronics','Fashion & Apparel','Home & Kitchen','Beauty & Health','Groceries'];
const STATUSES = ['PENDING','CONFIRMED','SHIPPED','DELIVERED','CANCELLED'];
firebase.initializeApp(firebaseConfig);
const db = firebase.database(), R = p => db.ref('sbd/' + p);
const toList = v => v ? (Array.isArray(v) ? v : Object.values(v)).filter(Boolean) : [];
const pinHash = s => { s = 'sbd:' + s; let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
// WhatsApp নাম্বার → wa.me লিংক (01XXXXXXXXX বা +8801XXXXXXXXX দুটোই চলে; ভুল নাম্বারে '' ফেরত দেয়)
const waNum = s => { let d = String(s || '').replace(/\D/g, ''); if (d.startsWith('00')) d = d.slice(2); if (d.startsWith('0')) d = '88' + d; else if (d.length === 10 && d[0] === '1') d = '880' + d; return d; };
const waLink = (n, m) => { const d = waNum(n); return d.length >= 11 && d.length <= 15 ? 'https://wa.me/' + d + (m ? '?text=' + encodeURIComponent(m) : '') : ''; };
const taka = n => '৳' + Number(n || 0).toLocaleString('en-US');
const price = p => p.discountPrice || p.price;
// কালার: product.colors = [{ name, price? }] — কালারের নিজস্ব দাম থাকলে সেটাই বিক্রয় মূল্য, না থাকলে product এর দাম
const colorsOf = p => toList(p && p.colors).filter(c => c && c.name);
const colorImgs = (p, color) => { const k = color && colorsOf(p).find(x => x.name === color); return k ? [k.image, k.image2].filter(Boolean) : []; }; // কালারের নিজস্ব ছবি (সর্বোচ্চ ২টি)
const colorImg = (p, color) => colorImgs(p, color)[0] || '';
const unitPrice = (p, color) => { const k = color && colorsOf(p).find(x => x.name === color); return k && +k.price > 0 ? +k.price : price(p); };

const SEED_PRODUCTS = [
  { id: 'PROD-101', name: 'Wireless Bluetooth Earbuds Gaming low latency', category: 'Electronics', price: 1850, discountPrice: 1250, stock: 45, rating: 4.8, status: 'active', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=60', description: 'Wireless earbuds with noise cancellation.' },
  { id: 'PROD-102', name: 'Men Slim Fit Denim Jacket Casual Wear', category: 'Fashion & Apparel', price: 2800, discountPrice: 2100, stock: 20, rating: 4.6, status: 'active', image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&auto=format&fit=crop&q=60', description: 'Premium stretchable denim jacket.' },
  { id: 'PROD-103', name: 'Smart Fitness Watch Heart Rate Monitor', category: 'Electronics', price: 3500, discountPrice: 2650, stock: 12, rating: 4.9, status: 'active', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60', description: 'AMOLED waterproof smartwatch.' }
];
// প্রথমবার ডাটাবেস ফাঁকা থাকলে একবারই demo data বসাবে
async function seedIfEmpty() {
  const u = {};
  const t = await R('meta/seeded').transaction(v => v ? undefined : true);
  if (t.committed) SEED_PRODUCTS.forEach(p => u['products/' + p.id] = p);
  const c = await R('meta/catSeeded').transaction(v => v ? undefined : true);
  if (c.committed) DEFAULT_CATEGORIES.forEach((n, i) => u['categories/C' + i] = { id: 'C' + i, name: n });
  const sc = await R('meta/setSeeded').transaction(v => v ? undefined : true);
  if (sc.committed) {
    u['settings/popup'] = { enabled: true, title: 'স্বাগতম, Queens Collection-এ!', message: 'সারা বাংলাদেশে Cash on Delivery।\nনতুন অফার ও product দেখতে নিচে Shop Now চাপুন।', image: '', btn: 'Shop Now', once: true, updatedAt: Date.now() };
    u['settings/delivery'] = { inside: 70, outside: 150 };
    u['settings/payment'] = { bkash: '', nagad: '', binance: '', binanceRate: 0, note: 'Send Money করার সময় Reference এ আপনার নাম লিখুন।' };
  }
  if (Object.keys(u).length) await db.ref('sbd').update(u);
}
// Stock কমিয়ে order তৈরি (কোনো item না থাকলে rollback)
async function placeOrder(o) {
  const items = [], list = [];
  for (const it of o.items) { // আগে সব product ও stock যাচাই
    const prod = (await R('products/' + it.productId).once('value')).val();
    if (!prod || prod.status === 'hidden') throw new Error('Product পাওয়া যাচ্ছে না');
    if ((prod.stock || 0) < it.qty) throw new Error('Stock শেষ বা কম: ' + prod.name);
    if (colorsOf(prod).length && !colorsOf(prod).some(c => c.name === it.color)) throw new Error('কালার বাছুন বা আবার বাছুন: ' + prod.name);
    list.push([it, prod]);
  }
  for (const [it, prod] of list) { // তারপর stock কমানো (transaction, বেশি বিক্রি হবে না)
    const t = await R('products/' + it.productId + '/stock').transaction(s => s === null ? s : (s >= it.qty ? s - it.qty : undefined));
    if (!t.committed || t.snapshot.val() === null) throw new Error('Stock শেষ: ' + prod.name);
    items.push({ productId: prod.id, name: prod.name, image: (() => { const im = colorImg(prod, it.color) || prod.image || ''; return im.startsWith('data:') ? '' : im; })(), quantity: it.qty, price: unitPrice(prod, it.color), ...(it.color ? { color: it.color } : {}) });
  }
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const fee = +o.deliveryFee >= 0 && o.deliveryFee !== '' && o.deliveryFee != null ? +o.deliveryFee : FEE;
  const id = 'SBD-ORD-' + Date.now().toString(36).toUpperCase();
  const order = { id, date: new Date().toISOString().slice(0, 10), customerId: o.customerId, customerName: o.name, customerPhone: o.phone, division: o.division, district: o.district, upazila: o.upazila, address: o.address, items, subtotal, deliveryFee: fee, deliveryZone: o.zone || '', usdAmount: +o.usd || 0, totalAmount: subtotal + fee, paymentMethod: o.paymentMethod, trxId: o.trxId || '', paymentStatus: o.paymentMethod === 'Cash on Delivery' ? 'COD' : 'VERIFY', orderStatus: 'PENDING', createdAt: firebase.database.ServerValue.TIMESTAMP };
  await R('orders/' + id).set(order);
  return order;
}
// Customer: নাম-ছাড়া (anonymous) সাইন-ইন — প্রতি ডিভাইসের জন্য একটা স্থায়ী ID
function ensureAnon() {
  return new Promise((res, rej) => { const un = firebase.auth().onAuthStateChanged(u => { un(); u ? res(u) : firebase.auth().signInAnonymously().then(c => res(c.user)).catch(rej); }); });
}
// stock ফেরত (product মুছে ফেলা থাকলে নতুন করে ভুয়া product তৈরি করবে না)
const restoreStock = items => Promise.all(toList(items).map(i => R('products/' + i.productId).transaction(p => p ? { ...p, stock: (p.stock || 0) + i.quantity } : p)));
// Admin 'delete' = শুধু Admin তালিকা থেকে Hidden Folder এ পাঠানো (Customer এর My Orders এ থাকে)
const setOrderHidden = (o, flag) => R('orders/' + o.id).update({ adminHidden: flag ? true : null, hiddenAt: flag ? firebase.database.ServerValue.TIMESTAMP : null });
async function setOrderStatus(o, status, reason) {
  if (o.orderStatus === 'CANCELLED') throw new Error('Cancelled order আর বদলানো যাবে না');
  if (status === 'CANCELLED') { await restoreStock(o.items); return R('orders/' + o.id).update({ orderStatus: 'CANCELLED', stockRestored: true, cancelledBy: 'admin', cancelReason: reason || null }); }
  await R('orders/' + o.id + '/orderStatus').set(status);
}
// ----- React helpers -----
const h = React.createElement;
// ===== Icon library (SVG, emoji ছাড়া) =====
const ICONS = {"home":"M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z","package":"M21 8l-9-5-9 5v8l9 5 9-5V8zM3.3 7.5L12 12.5l8.7-5M12 22V12.5","grid":"M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z","cart":"M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 7H6M9 21h.01M18 21h.01","sparkles":"M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8zM19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8zM5 16l.6 1.4L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.6z","star":"M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.7l6.2-.9z","settings":"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z","folder":"M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","logout":"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9","search":"M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3","bell":"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0","calendar":"M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM16 2v4M8 2v4M3 10h18","menu":"M3 6h18M3 12h18M3 18h18","truck":"M1 4h13v12H1zM14 8h4l4 4v4h-8zM7.5 18.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zM19.5 18.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z","cash":"M2 6h20v12H2zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 12h.01M18 12h.01","check-circle":"M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4L12 14l-3-3","check":"M20 6L9 17l-5-5","heart":"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z","trash":"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6","edit":"M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z","copy":"M9 9h11v11H9zM5 15H4V4h11v1","send":"M22 2L11 13M22 2l-7 20-4-9-9-4z","x":"M18 6L6 18M6 6l12 12","arrow-left":"M19 12H5M12 19l-7-7 7-7","arrow-right":"M5 12h14M12 5l7 7-7 7","arrow-up-right":"M7 17L17 7M7 7h10v10","key":"M21 2l-9.6 9.6M15.5 7.5l3 3L22 7l-3-3M7.5 21a5.5 5.5 0 1 1 3.9-9.4A5.5 5.5 0 0 1 7.5 21z","shield":"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z","clipboard":"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 2h6v4H9zM9 12h6M9 16h6","layers":"M12 2L2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5","chart":"M18 20V10M12 20V4M6 20v-6","zap":"M13 2L3 14h9l-1 8 10-12h-9z","eye":"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z","eye-off":"M17.9 17.9A10.9 10.9 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2M1 1l22 22","undo":"M3 7v6h6M3 13a9 9 0 1 0 3-7.7L3 8","lock":"M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4","bag":"M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0","user":"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z","gift":"M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z","card":"M2 5h20v14H2zM2 10h20","crown":"M2 8l5 4 5-8 5 8 5-4-2 12H4z","clock":"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2","sliders":"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6","message":"M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z","phone":"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z","tag":"M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8zM7 7h.01"};
const Icon = ({ n, s = 20, fill, w = 1.9, className }) => h('svg', { viewBox: '0 0 24 24', width: s, height: s, fill: fill ? 'currentColor' : 'none', stroke: 'currentColor', strokeWidth: fill ? 1.2 : w, strokeLinecap: 'round', strokeLinejoin: 'round', className: 'ico ' + (className || ''), 'aria-hidden': 'true', focusable: 'false' }, h('path', { d: ICONS[n] || '' }));
const Stars = ({ r, s = 13 }) => h('span', { className: 'inline-flex gap-px align-middle' }, [1, 2, 3, 4, 5].map(i => h('span', { key: i, className: i <= Math.round(r) ? 'text-amber-400' : 'text-slate-300' }, h(Icon, { n: 'star', s, fill: true }))));

function fireErr(e) { // permission/network error হলে স্ক্রিনে দেখাবে
  console.error(e);
  if (document.getElementById('sbd-err')) return;
  const d = document.createElement('div'); d.id = 'sbd-err';
  d.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99;background:#dc2626;color:#fff;padding:8px;font:12px sans-serif;text-align:center';
  d.textContent = 'Firebase error: ' + (e && e.message || e) + ' — Rules Publish ও Authentication (Anonymous / Email) চালু করেছেন কি?';
  document.body.appendChild(d);
}
function useLive(path) { // real-time listener
  const [d, setD] = React.useState(undefined); // undefined = loading, null = ফাঁকা
  React.useEffect(() => { setD(undefined); const r = R(path); const f = r.on('value', s => setD(s.val()), fireErr); return () => r.off('value', f); }, [path]);
  return d;
}
function useConnected() {
  const [c, setC] = React.useState(false);
  React.useEffect(() => { const r = db.ref('.info/connected'); const f = r.on('value', s => setC(!!s.val())); return () => r.off('value', f); }, []);
  return c;
}
function useToast() {
  const [t, setT] = React.useState(null);
  const show = (m, err) => { setT({ m, err }); setTimeout(() => setT(null), 3500); };
  const el = t ? h('div', { className: 'toast-in fixed bottom-5 left-5 right-5 sm:right-auto z-[80] px-5 py-3 rounded-2xl shadow-2xl text-sm font-medium text-white ' + (t.err ? 'bg-red-600' : 'bg-slate-900') }, t.m) : null;
  return [el, show];
}
const LiveBadge = ({ on }) => h('span', { className: 'inline-flex items-center gap-1 text-[10px] font-bold ' + (on ? 'text-emerald-500' : 'text-amber-400') }, h('span', { className: 'w-2 h-2 rounded-full ' + (on ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400') }), on ? 'LIVE SYNC' : 'CONNECTING');
const STATUS_COLOR = { PENDING: 'bg-amber-100 text-amber-700', CONFIRMED: 'bg-blue-100 text-blue-700', SHIPPED: 'bg-indigo-100 text-indigo-700', DELIVERED: 'bg-emerald-100 text-emerald-700', CANCELLED: 'bg-red-100 text-red-700' };
const Badge = ({ s }) => h('span', { className: 'badge-p px-2.5 py-1 rounded-full text-[10px] font-bold ' + (STATUS_COLOR[s] || 'bg-slate-100') }, s);
const inp = 'inp-p w-full p-2 text-xs';
const card = 'card-p';
// নতুন order এলে callback (প্রথম load বাদে)
function useNewOrderAlert(orders, cb) {
  const seen = React.useRef(null);
  React.useEffect(() => {
    if (orders === undefined) return;
    const ids = new Set(orders.map(o => o.id));
    if (seen.current) orders.filter(o => !seen.current.has(o.id)).forEach(cb);
    seen.current = ids;
  }, [orders]);
}

function useCategories() { const c = useLive('categories'); return c === undefined ? [] : toList(c); }
// ছবি ছোট করে (≈600px JPEG) base64 হিসেবে ডাটাবেসে রাখার জন্য
function compressImage(file, max = 600) {
  return new Promise((res, rej) => {
    const r = new FileReader(); r.onerror = rej;
    r.onload = () => { const im = new Image(); im.onerror = rej; im.onload = () => {
      const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', 0.7));
    }; im.src = r.result; };
    r.readAsDataURL(file);
  });
}

function CountUp({ to, fmt = x => x }) { // সংখ্যা গুনে গুনে বাড়ার animation
  const [v, setV] = React.useState(0);
  React.useEffect(() => { let r; const s = performance.now(), from = v, d = 800;
    const f = t => { const k = Math.min(1, (t - s) / d); setV(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)))); if (k < 1) r = requestAnimationFrame(f); };
    r = requestAnimationFrame(f); return () => cancelAnimationFrame(r); }, [to]);
  return fmt(v);
}

// ===== সব Pop-up এর একই ডিজাইন: বেগুনি হেডার (মুকুট + Queens Collection + ✕), ঢেউ, নিচে বেগুনি ঢেউ =====
const QP_WAVE_TOP = h('svg', { className: 'qp-wave-t', viewBox: '0 0 400 26', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, h('path', { d: 'M0 26V12C50 0 110 24 200 13S340 2 400 12V26Z', fill: '#f6f1ff' }), h('path', { d: 'M0 14C50 2 110 26 200 15S340 4 400 14', fill: 'none', stroke: 'rgba(255,255,255,.35)', strokeWidth: 1.5 }));
const QP_WAVE_BOT = h('svg', { className: 'qp-wave-b', viewBox: '0 0 400 34', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, h('path', { d: 'M0 16C70 4 130 30 210 18S340 6 400 14V34H0Z', fill: '#c4b5fd', opacity: .7 }), h('path', { d: 'M0 24C80 12 140 34 220 24S350 14 400 22V34H0Z', fill: '#5b21b6' }));
function PopFrame({ onClose, children, foot, wide }) {
  return h('div', { className: 'qp-bg', onMouseDown: e => { if (e.target === e.currentTarget && onClose) onClose(); } },
    h('div', { className: 'qp-card' + (wide ? ' qp-wide' : ''), role: 'dialog', 'aria-modal': 'true', onMouseDown: e => e.stopPropagation() },
      h('div', { className: 'qp-head' }, h('div', { className: 'qp-brand' }, h(Icon, { n: 'crown', s: 30, fill: true }), h('i'), h('span', null, 'Queens Collection')),
        onClose ? h('button', { className: 'qp-x', onClick: onClose, 'aria-label': 'Close' }, h(Icon, { n: 'x', s: 22 })) : null, QP_WAVE_TOP),
      h('div', { className: 'qp-body' }, children), foot ? h('div', { className: 'qp-foot' }, foot) : null, QP_WAVE_BOT));
}
const QP_KIND = {
  warn: { pill: 'Warning!', cls: 'warn' }, danger: { pill: 'Warning!', cls: 'warn' },
  info: { pill: 'নিশ্চিত করুন', cls: 'info' }, success: { pill: 'সফল!', cls: 'ok' }
};
function QCDialog({ o, done }) {
  const k = QP_KIND[o.kind] || QP_KIND.warn, hasIn = !!o.input, fin = React.useRef(false);
  const [v, setV] = React.useState(hasIn ? (o.input.value || '') : '');
  const vRef = React.useRef(v); vRef.current = v;
  const fire = ok => { if (fin.current) return; fin.current = true; done(hasIn ? (ok ? vRef.current : null) : ok); };
  React.useEffect(() => {
    const key = e => { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); fire(o.cancel === null); } else if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') { e.stopPropagation(); e.preventDefault(); fire(true); } };
    window.addEventListener('keydown', key, true);
    const f = document.querySelector('.qp-card .qp-inp, .qp-card .qp-ok'); if (f) f.focus();
    return () => window.removeEventListener('keydown', key, true);
  }, []);
  const icon = h('div', { className: 'qp-ico ' + k.cls }, k.cls === 'warn' ? h('svg', { viewBox: '0 0 64 60', width: 58, height: 54 }, h('path', { d: 'M32 4 L60 54 Q62 58 57 58 H7 Q2 58 4 54 Z', fill: '#e11d1d', stroke: '#e11d1d', strokeWidth: 6, strokeLinejoin: 'round' }), h('rect', { x: 29, y: 21, width: 6, height: 20, rx: 3, fill: '#fff' }), h('circle', { cx: 32, cy: 48, r: 3.6, fill: '#fff' }))
    : h('span', { className: 'qp-ico-c' }, h(Icon, { n: k.cls === 'ok' ? 'check' : 'sparkles', s: 30, w: 3 })));
  const text = h('div', { className: 'qp-tx' }, icon, o.pill !== null ? h('div', { className: 'qp-pill ' + k.cls }, o.pill || k.pill) : null,
    o.heading ? h('h3', { className: 'qp-h' }, o.heading) : null, o.heading && (o.text || o.ask) ? h('div', { className: 'qp-div' }, h('span'), h(Icon, { n: 'crown', s: 18, fill: true }), h('span')) : null,
    o.text ? h('p', { className: 'qp-t' }, o.text) : null, o.ask ? h('p', { className: 'qp-ask' }, o.ask) : null,
    hasIn ? (o.input.multiline ? h('textarea', { className: 'qp-inp', rows: 3, value: v, placeholder: o.input.placeholder || '', onChange: e => setV(e.target.value) }) : h('input', { className: 'qp-inp', value: v, maxLength: o.input.max || 100, placeholder: o.input.placeholder || '', onChange: e => setV(e.target.value) })) : null);
  const body = o.image ? h('div', { className: 'qp-grid' }, h('div', { className: 'qp-img' }, h('img', { src: o.image, alt: '', onError: e => { e.target.style.display = 'none'; } })), text) : text;
  return h(PopFrame, { onClose: () => fire(o.cancel === null), foot: [
    o.cancel === null ? null : h('button', { key: 'c', className: 'qp-btn qp-cancel', onClick: () => fire(false) }, h(Icon, { n: 'x', s: 20, w: 3 }), ' ', o.cancel || 'Cancel'),
    h('button', { key: 'o', className: 'qp-btn qp-ok' + (o.cancel === null ? ' qp-one' : ''), onClick: () => fire(true) }, h(Icon, { n: 'check', s: 22, w: 3 }), ' ', o.ok || 'OK')] }, body);
}
// সুন্দর confirm/prompt (Promise ফেরত দেয়): const ok = await qcConfirm('...'); const name = await qcPrompt('...', 'পুরনো');
function qcAsk(o) {
  return new Promise(res => { const d = document.createElement('div'); document.body.appendChild(d); const root = ReactDOM.createRoot(d);
    root.render(h(QCDialog, { o, done: v => { setTimeout(() => { root.unmount(); d.remove(); }, 0); res(v); } })); });
}
const qcConfirm = (text, o = {}) => qcAsk({ kind: 'warn', text, ask: 'আপনি কি নিশ্চিত?', ...o });
const qcPrompt = (text, value, o = {}) => qcAsk({ kind: 'info', text, input: { value: value || '' }, ok: 'Save', ...o });
const qcNotice = (text, o = {}) => qcAsk({ kind: 'success', text, cancel: null, ...o });

function Popup({ p, onClose }) { // Welcome pop-up (Shop ও Admin preview দুই জায়গায়)
  return h(PopFrame, { onClose, wide: true, foot: h('button', { className: 'qp-btn qp-ok qp-one', onClick: onClose }, h(Icon, { n: 'check', s: 22, w: 3 }), ' ', p.btn || 'ঠিক আছে') },
    h('div', { className: 'qp-welcome' }, p.image ? h('div', { className: 'qp-wimg' }, h('img', { src: p.image, alt: '' })) : h('div', { className: 'qp-ico info' }, h('span', { className: 'qp-ico-c' }, h(Icon, { n: 'sparkles', s: 32 }))),
      h('h3', { className: 'qp-h' }, p.title), p.message ? h('p', { className: 'qp-t' }, p.message) : null));
}

// লাইভ USD → BDT রেট (বিনামূল্যের API, কয়েকটা উৎস পরপর চেষ্টা করে)
async function fetchUsdRate() {
  const src = [['https://open.er-api.com/v6/latest/USD', j => j.rates && j.rates.BDT], ['https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json', j => j.usd && j.usd.bdt], ['https://api.exchangerate-api.com/v4/latest/USD', j => j.rates && j.rates.BDT]];
  for (const [u, pick] of src) { try { const r = await fetch(u); const v = +pick(await r.json()); if (v > 50 && v < 500) return v; } catch (e) {} }
  return 0;
}
function useUsdRate() { // সর্বশেষ জানা রেট আগে দেখায়, তারপর live আপডেট (প্রতি ১০ মিনিটে)
  const [rate, setRate] = React.useState(() => { try { return +JSON.parse(localStorage.getItem('sbd_usd') || '{}').v || 0; } catch (e) { return 0; } });
  React.useEffect(() => {
    let off = false;
    const go = async () => { const v = await fetchUsdRate(); if (v && !off) { setRate(v); try { localStorage.setItem('sbd_usd', JSON.stringify({ v, t: Date.now() })); } catch (e) {} } };
    go(); const id = setInterval(go, 600000);
    return () => { off = true; clearInterval(id); };
  }, []);
  return rate;
}
