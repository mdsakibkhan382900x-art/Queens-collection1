"use strict";
const { useState, useEffect } = React;
const lsGet = (k, d) => { try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
}
catch {
    return d;
} };
const NOIMG = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&auto=format&fit=crop&q=60';
function Vid({ u }) {
    const m = u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    if (m)
        return React.createElement("iframe", { className: "w-full aspect-video rounded-xl", src: 'https://www.youtube.com/embed/' + m[1], allowFullScreen: true });
    if (/\.(mp4|webm|ogg)(\?|$)/i.test(u) || u.startsWith('data:video'))
        return React.createElement("video", { controls: true, className: "w-full rounded-xl bg-black", src: u });
    return React.createElement("a", { href: u, target: "_blank", rel: "noreferrer", className: "block p-3 bg-slate-100 rounded-xl text-xs text-blue-600 break-all" },
        "\u25B6 \u09AD\u09BF\u09A1\u09BF\u0993 \u09A6\u09C7\u0996\u09C1\u09A8: ",
        u);
}
const STEPS = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED'];
function Track({ s }) {
    if (s === 'CANCELLED')
        return React.createElement("div", { className: "text-[11px] font-bold text-red-500 py-1" },
            React.createElement(Icon, { n: "x", s: 13 }),
            " Order \u09AC\u09BE\u09A4\u09BF\u09B2 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7");
    const k = STEPS.indexOf(s);
    return React.createElement("div", { className: "track" },
        React.createElement("div", { className: "track-fill", style: { width: (k / 3 * 100) + '%' } }),
        STEPS.map((x, i) => React.createElement("div", { key: x, className: 'dot ' + (i <= k ? 'on' : '') },
            React.createElement("span", null, x[0] + x.slice(1).toLowerCase()))));
}
function PayBox({ m, num, note, amount, show }) {
    const col = m === 'bKash' ? '#e2136e' : '#f6921e';
    const copy = () => navigator.clipboard ? navigator.clipboard.writeText(num).then(() => show('নাম্বার কপি হয়েছে'), () => show('কপি করা যায়নি', true)) : show('কপি করা যায়নি', true);
    return React.createElement("div", { className: "fade-up rounded-2xl p-4 text-white space-y-2", style: { background: 'linear-gradient(135deg,' + col + ',#0f172a)' } },
        React.createElement("div", { className: "text-[11px] font-bold opacity-80" }, m + ' · Send Money'),
        num ? React.createElement("div", { className: "flex items-center gap-3" },
            React.createElement("b", { className: "text-2xl tracking-wider break-all" }, num),
            React.createElement("button", { type: "button", onClick: copy, className: "px-3 py-1 bg-white/20 rounded-lg text-xs font-bold" }, "Copy")) : React.createElement("div", { className: "text-sm" }, "Admin \u098F\u0996\u09A8\u09CB \u09A8\u09BE\u09AE\u09CD\u09AC\u09BE\u09B0 \u09A6\u09C7\u09A8\u09A8\u09BF \u2014 Cash on Delivery \u09AC\u09C7\u099B\u09C7 \u09A8\u09BF\u09A8"),
        React.createElement("p", { className: "text-xs opacity-90" },
            "\u098F\u0987 \u09A8\u09BE\u09AE\u09CD\u09AC\u09BE\u09B0\u09C7 ",
            React.createElement("b", null, taka(amount)),
            " Send Money \u0995\u09B0\u09C1\u09A8, \u09A4\u09BE\u09B0\u09AA\u09B0 \u09A8\u09BF\u099A\u09C7 Transaction ID \u09A6\u09BF\u09A8\u0964",
            note ? ' ' + note : ''));
}
function ReviewModal({ rev, uid, onClose, show }) {
    const [r, setR] = useState(0), [t, setT] = useState(''), [busy, setBusy] = useState(false);
    const send = async () => {
        if (!r)
            return show('Star দিন (১-৫)', true);
        setBusy(true);
        try {
            await R('reviews/' + rev.i.productId + '/' + rev.o.id).set({ uid, name: (rev.o.customerName || 'Customer').slice(0, 40), rating: r, text: t.trim().slice(0, 500), orderId: rev.o.id, createdAt: firebase.database.ServerValue.TIMESTAMP });
            show('Review দেওয়ার জন্য ধন্যবাদ!');
            onClose();
        }
        catch (e) {
            show('Review দেওয়া যায়নি: ' + e.message, true);
        }
        setBusy(false);
    };
    return React.createElement(PopFrame, { onClose: onClose, wide: true, foot: React.createElement(React.Fragment, null,
            React.createElement("button", { className: "qp-btn qp-cancel", onClick: onClose },
                React.createElement(Icon, { n: "x", s: 20, w: 3 }),
                " Cancel"),
            React.createElement("button", { disabled: busy, onClick: send, className: "qp-btn qp-ok" },
                React.createElement(Icon, { n: "check", s: 22, w: 3 }),
                " Submit")) },
        React.createElement("div", { className: "qp-welcome" },
            rev.i.image ? React.createElement("div", { className: "qp-wimg qp-small" },
                React.createElement("img", { src: rev.i.image, alt: "", onError: e => { e.target.style.display = 'none'; } })) : null,
            React.createElement("h3", { className: "qp-h" }, "Review \u09A6\u09BF\u09A8"),
            React.createElement("p", { className: "qp-t !mb-0" }, rev.i.name),
            React.createElement("div", { className: "qp-stars" }, [1, 2, 3, 4, 5].map(n => React.createElement("button", { key: n, type: "button", onClick: () => setR(n), className: n <= r ? 'on' : '', "aria-label": n + ' star' },
                React.createElement(Icon, { n: "star", s: 36, fill: true })))),
            React.createElement("textarea", { className: "qp-inp", rows: "4", placeholder: "\u0986\u09AA\u09A8\u09BE\u09B0 \u0985\u09AD\u09BF\u099C\u09CD\u099E\u09A4\u09BE \u09B2\u09BF\u0996\u09C1\u09A8 (\u0990\u099A\u09CD\u099B\u09BF\u0995)", value: t, onChange: e => setT(e.target.value) })));
}
const ShareI = ({ s = 16 }) => React.createElement("svg", { viewBox: "0 0 24 24", width: s, height: s, fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round" },
    React.createElement("circle", { cx: "18", cy: "5", r: "3" }),
    React.createElement("circle", { cx: "6", cy: "12", r: "3" }),
    React.createElement("circle", { cx: "18", cy: "19", r: "3" }),
    React.createElement("path", { d: "M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" }));
const ck = (id, c) => c ? id + '|' + c : id;
const parseK = k => { const i = k.indexOf('|'); return i < 0 ? [k, ''] : [k.slice(0, i), k.slice(i + 1)]; };
const linkId = () => { try {
    return new URLSearchParams(location.search).get('p') || null;
}
catch (e) {
    return null;
} };
function Shop() {
    const online = useConnected(), [toast, show] = useToast();
    const prodRaw = useLive('products'), cats = useCategories().map(c => c.name);
    const products = toList(prodRaw).filter(p => p.status !== 'hidden');
    const [orders, setOrders] = useState([]);
    const [dl0] = useState(linkId), [page, setPage] = useState(dl0 ? 'DETAIL' : 'HOME'), [q, setQ] = useState(''), [cat, setCat] = useState('ALL');
    const [cart, setCart] = useState(lsGet('sbd_cart', {}));
    const [f, setF] = useState({ name: '', phone: '', division: '', district: '', upazila: '', address: '', paymentMethod: 'Cash on Delivery', trxId: '', ...lsGet('sbd_form', {}), ...(['SSLCommerz', 'Binance Pay'].includes(lsGet('sbd_form', {}).paymentMethod) ? { paymentMethod: 'Cash on Delivery' } : {}) });
    const [busy, setBusy] = useState(false);
    const [uid, setUid] = useState(null), [rev, setRev] = useState(null), st = useLive('settings'), [pop, setPop] = useState(false), popChk = React.useRef(false), [detail, setDetail] = useState(dl0), [buy, setBuy] = useState(null), [pic, setPic] = useState(0);
    const [dc, setDc] = useState(''), [cp, setCp] = useState(null);
    const [lb, setLb] = useState(null), lbOpen = React.useRef(false), lbIdx = React.useRef(0), lbEl = React.useRef(null), closeLbRef = React.useRef(() => { }), tx = React.useRef(0);
    const [dq, setDq] = useState(1), [saved, setSaved] = useState(lsGet('sbd_saved', []));
    useEffect(() => { localStorage.setItem('sbd_saved', JSON.stringify(saved)); }, [saved]);
    const toggleSave = id => setSaved(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
    useEffect(() => { ensureAnon().then(u => setUid(u.uid)).catch(fireErr); }, []);
    useEffect(() => { localStorage.setItem('sbd_cart', JSON.stringify(cart)); }, [cart]);
    useEffect(() => {
        if (!uid)
            return;
        const r = R('orders').orderByChild('customerId').equalTo(uid);
        const fn = r.on('value', s => setOrders(toList(s.val()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))), fireErr);
        return () => r.off('value', fn);
    }, [uid]);
    const byId = Object.fromEntries(products.map(p => [p.id, p]));
    const eff = buy || cart;
    const lines = Object.entries(eff).map(([key, qty]) => { const [pid, color] = parseK(key); return { p: byId[pid], qty, id: key, pid, color }; });
    const useOf = pid => lines.filter(x => x.pid === pid).reduce((a, x) => a + x.qty, 0);
    const colorOk = l => !l.p || (colorsOf(l.p).length ? colorsOf(l.p).some(c => c.name === l.color) : !l.color);
    const bad = lines.some(l => !l.p || l.p.stock < useOf(l.pid) || !colorOk(l));
    const sub = lines.reduce((s, l) => s + (l.p ? unitPrice(l.p, l.color) * l.qty : 0), 0);
    const count = Object.values(cart).reduce((a, b) => a + b, 0);
    const addN = (p, n, color = '') => { const used = Object.entries(cart).filter(([k]) => parseK(k)[0] === p.id).reduce((a, [, q]) => a + q, 0); if (p.stock < used + n)
        return show('Stock এর বেশি নেওয়া যাবে না', true); const k = ck(p.id, color); setCart({ ...cart, [k]: (cart[k] || 0) + n }); show('Cart এ যোগ হয়েছে'); };
    const act = (p, n, mode, color) => {
        if (!p)
            return;
        if (p.stock < 1)
            return show('Stock শেষ', true);
        if (colorsOf(p).length && !color) {
            setCp({ p, n, mode });
            return;
        }
        if (mode === 'cart')
            addN(p, n, color);
        else
            orderNow(p, n, color);
    };
    const add = p => act(p, 1, 'cart', '');
    const chg = (id, d) => { const n = (cart[id] || 0) + d; const c = { ...cart }; if (n < 1)
        delete c[id];
    else
        c[id] = n; setCart(c); };
    const place = async (e) => {
        e.preventDefault();
        if (!uid)
            return show('একটু অপেক্ষা করুন, সংযোগ হচ্ছে...', true);
        if (!lines.length || bad)
            return show('Cart এ সমস্যা আছে', true);
        if (f.paymentMethod !== 'Cash on Delivery' && !f.trxId)
            return show('Transaction ID দিন', true);
        setBusy(true);
        try {
            await placeOrder({ ...f, customerId: uid, deliveryFee: fee, zone, items: lines.map(l => ({ productId: l.pid, qty: l.qty, color: l.color })) });
            localStorage.setItem('sbd_form', JSON.stringify(f));
            if (!buy)
                setCart({});
            setBuy(null);
            show('Order সফল হয়েছে!');
            nav('ACCOUNT');
        }
        catch (err) {
            show(err.message, true);
        }
        setBusy(false);
    };
    const nav = p => {
        if (p !== 'CHECKOUT' && p !== 'DETAIL')
            setBuy(null);
        if (p === 'HOME') {
            if (page !== 'HOME' && history.state && history.state.sbd)
                history.back();
            else
                setPage('HOME');
        }
        else {
            try {
                history[page === 'HOME' ? 'pushState' : 'replaceState']({ sbd: p }, '');
            }
            catch (e) { }
            setPage(p);
        }
        window.scrollTo(0, 0);
    };
    useEffect(() => {
        const pop = () => { if (lbOpen.current) {
            lbOpen.current = false;
            setPic(lbIdx.current);
            setLb(null);
            return;
        } setBuy(null); setPage('HOME'); window.scrollTo(0, 0); };
        const key = e => { if (e.key === 'Escape') {
            if (lbOpen.current) {
                closeLbRef.current();
                return;
            }
            if (pop)
                closePop();
            else if (page !== 'HOME')
                nav('HOME');
        } };
        window.addEventListener('popstate', pop);
        window.addEventListener('keydown', key);
        return () => { window.removeEventListener('popstate', pop); window.removeEventListener('keydown', key); };
    }, [page, pop]);
    const closeBar = React.createElement("div", { className: "sticky top-3 z-20 flex justify-end pointer-events-none" },
        React.createElement("button", { onClick: () => nav('HOME'), className: "pointer-events-auto px-4 py-1.5 bg-violet-700 text-white text-xs font-bold rounded-full shadow-lg inline-flex items-center gap-1" },
            React.createElement(Icon, { n: "x", s: 13 }),
            " Close"));
    const cancelOrder = async (o) => {
        if (!await qcConfirm('এই order টি cancel করতে চান?\n(Stock ফেরত চলে যাবে)', { heading: o.id, image: toList(o.items)[0] && toList(o.items)[0].image, ask: 'আপনি কি নিশ্চিত?', ok: 'Cancel Order', cancel: 'থাক' }))
            return;
        try {
            await R('orders/' + o.id + '/orderStatus').set('CANCELLED');
            show('Order cancel হয়েছে');
        }
        catch (e) {
            show('Admin Confirm করে ফেলেছেন — আর cancel করা যাবে না', true);
        }
    };
    const pay = (st && st.payment) || {};
    const revAll = useLive('reviews') || {};
    const rstat = pid => { const L = Object.values(revAll[pid] || {}).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)); return { n: L.length, avg: L.length ? L.reduce((s, x) => s + x.rating, 0) / L.length : 0, list: L }; };
    const myOrders = orders.filter(o => !o.customerHidden);
    const hideMine = async (o) => {
        if (!await qcConfirm('এই order টি আপনার My Orders থেকে মুছবেন?\n(শুধু আপনার তালিকা থেকে সরবে, অন্য কোথাও থেকে যাবে না)', { heading: o.id, image: toList(o.items)[0] && toList(o.items)[0].image, ok: 'মুছুন' }))
            return;
        try {
            await R('orders/' + o.id + '/customerHidden').set(true);
            show('History মুছে গেছে');
        }
        catch (e) {
            show('মুছা যায়নি', true);
        }
    };
    const dnum = (v, d) => v === undefined || v === null || v === '' ? d : +v;
    const dfee = { inside: dnum(st && st.delivery && st.delivery.inside, 70), outside: dnum(st && st.delivery && st.delivery.outside, 150) };
    const zone = f.zone || (f.district === 'Dhaka' ? 'inside' : 'outside'), fee = dfee[zone];
    const payNum = { 'bKash': pay.bkash, 'Nagad': pay.nagad };
    useEffect(() => {
        if (st === undefined || popChk.current)
            return;
        popChk.current = true;
        const p = st && st.popup;
        if (p && p.enabled && (p.title || p.message || p.image) && !(p.once && sessionStorage.getItem('sbd_pop') === String(p.updatedAt)))
            setPop(true);
    }, [st]);
    const closePop = () => { setPop(false); const p = st && st.popup; if (p && p.once)
        try {
            sessionStorage.setItem('sbd_pop', String(p.updatedAt));
        }
        catch (e) { } };
    const openDetail = id => { setDetail(id); setPic(0); setDq(1); setDc(''); nav('DETAIL'); };
    const openLb = (imgs, i) => { if (!imgs.length)
        return; lbOpen.current = true; lbIdx.current = i; setLb({ imgs, i }); try {
        history.pushState({ sbd: 'LB' }, '');
    }
    catch (e) { } };
    const closeLb = () => { if (!lbOpen.current)
        return; if (history.state && history.state.sbd === 'LB')
        history.back();
    else {
        lbOpen.current = false;
        setPic(lbIdx.current);
        setLb(null);
    } };
    closeLbRef.current = closeLb;
    const lbGo = d => { const el = lbEl.current; if (el)
        el.scrollBy({ left: d * el.clientWidth, behavior: 'smooth' }); };
    useEffect(() => {
        if (!dl0)
            return;
        try {
            const u = new URL(location.href);
            u.searchParams.delete('p');
            history.replaceState(null, '', u.toString());
            u.searchParams.set('p', dl0);
            history.pushState({ sbd: 'DETAIL' }, '', u.toString());
        }
        catch (e) { }
    }, []);
    useEffect(() => {
        try {
            const u = new URL(location.href), has = u.searchParams.has('p');
            if (page === 'DETAIL' && detail) {
                if (u.searchParams.get('p') !== detail) {
                    u.searchParams.set('p', detail);
                    history.replaceState(history.state, '', u.toString());
                }
            }
            else if (has) {
                u.searchParams.delete('p');
                history.replaceState(history.state, '', u.toString());
            }
        }
        catch (e) { }
    }, [page, detail]);
    const shareProduct = async (p) => {
        const u = new URL(location.href);
        u.search = '';
        u.hash = '';
        u.searchParams.set('p', p.id);
        const url = u.toString();
        try {
            if (navigator.share) {
                await navigator.share({ title: p.name, text: p.name + ' — ' + taka(price(p)), url });
                return;
            }
        }
        catch (e) {
            if (e && e.name === 'AbortError')
                return;
        }
        try {
            await navigator.clipboard.writeText(url);
            show('Product লিংক কপি হয়েছে');
        }
        catch (e) {
            const t = document.createElement('textarea');
            t.value = url;
            t.style.position = 'fixed';
            t.style.opacity = '0';
            document.body.appendChild(t);
            t.select();
            try {
                document.execCommand('copy');
                show('Product লিংক কপি হয়েছে');
            }
            catch (e2) {
                prompt('এই লিংকটি কপি করুন', url);
            }
            document.body.removeChild(t);
        }
    };
    const qcApi = React.useRef({});
    qcApi.current = { page, dfee, view: openDetail, go: (pg, o = {}) => { if (pg === 'DETAIL') {
            const p = byId[o.id] || products.find(x => x.stock > 0) || products[0];
            if (p)
                openDetail(p.id);
        }
        else
            nav(pg); } };
    const orderNow = (p, n = 1, color = '') => { if (!p || p.stock < 1)
        return show('Stock শেষ', true); setBuy({ [ck(p.id, color)]: Math.min(n, p.stock) }); nav('CHECKOUT'); };
    const dq2 = React.useDeferredValue(q), shown = products.filter(p => p.name.toLowerCase().includes(dq2.toLowerCase()) && (cat === 'ALL' || p.category === cat));
    const pm = ['Cash on Delivery', 'bKash', 'Nagad'];
    const savedList = saved.map(id => byId[id]).filter(Boolean);
    const pcard = (p, i) => {
        const off = p.discountPrice ? Math.round((1 - p.discountPrice / p.price) * 100) : 0, rs = rstat(p.id);
        return React.createElement("div", { key: p.id, "data-qc": "pcard", style: { animationDelay: Math.min(i, 8) * 50 + 'ms' }, className: "pc fade-up" },
            React.createElement("div", { className: "pc-img", onClick: () => openDetail(p.id) },
                React.createElement("img", { loading: "lazy", decoding: "async", src: p.image, alt: p.name }),
                React.createElement("button", { "data-qc": "heart", className: "pc-heart", "aria-label": "Save", onClick: e => { e.stopPropagation(); toggleSave(p.id); } },
                    React.createElement(Icon, { n: "heart", s: 16, fill: saved.includes(p.id) })),
                React.createElement("button", { className: "pc-heart", style: { left: 'auto', right: 8, top: 'auto', bottom: 8 }, "aria-label": "Share", onClick: e => { e.stopPropagation(); shareProduct(p); } },
                    React.createElement(ShareI, { s: 15 })),
                off > 0 && React.createElement("span", { className: "pc-off" },
                    "-",
                    off,
                    "%"),
                p.stock < 1 && React.createElement("div", { className: "absolute inset-0 bg-slate-900/60 text-white text-xs font-bold flex items-center justify-center" }, "Out of stock")),
            React.createElement("div", { className: "pc-body space-y-1" },
                React.createElement("h3", { className: "pc-name", onClick: () => openDetail(p.id) }, p.name),
                React.createElement("span", { className: "pc-cat" }, p.category),
                colorsOf(p).length > 0 && React.createElement("span", { className: "block text-[10px] font-bold text-violet-600" },
                    colorsOf(p).length,
                    " \u099F\u09BF \u0995\u09BE\u09B2\u09BE\u09B0"),
                rs.n > 0 && React.createElement("div", { className: "text-[11px]" },
                    React.createElement(Icon, { n: "star", s: 12, fill: true, className: "text-amber-400" }),
                    " ",
                    React.createElement("b", null, rs.avg.toFixed(1)),
                    " ",
                    React.createElement("span", { className: "text-slate-400" },
                        "(",
                        rs.n,
                        ")")),
                React.createElement("div", { className: "flex items-center justify-between pt-1" },
                    React.createElement("div", null,
                        React.createElement("b", { className: "pc-price" }, taka(price(p))),
                        p.discountPrice && React.createElement("s", { className: "ml-1 text-[11px] text-slate-400" }, taka(p.price))),
                    React.createElement("button", { "data-qc": "padd", disabled: p.stock < 1, onClick: () => add(p), className: "pc-add", "aria-label": "Add to cart" }, "+"))));
    };
    return (React.createElement("div", { className: "min-h-screen shop" },
        toast,
        cp && React.createElement("div", { className: "fixed inset-0 flex items-end md:items-center justify-center bg-black/50", style: { zIndex: 110 }, onClick: e => { if (e.target === e.currentTarget)
                setCp(null); } },
            React.createElement("div", { className: "w-full max-w-md bg-white rounded-t-3xl md:rounded-3xl p-5 space-y-3 fade-up" },
                React.createElement("div", { className: "flex items-center gap-3" },
                    React.createElement("img", { src: cp.p.image, alt: "", className: "w-14 h-14 rounded-xl object-cover bg-slate-100" }),
                    React.createElement("div", { className: "flex-1 min-w-0" },
                        React.createElement("b", { className: "block truncate text-sm" }, cp.p.name),
                        React.createElement("span", { className: "text-xs text-slate-500" }, "\u0986\u0997\u09C7 \u0995\u09BE\u09B2\u09BE\u09B0 \u09AC\u09BE\u099B\u09C1\u09A8")),
                    React.createElement("button", { onClick: () => setCp(null), className: "w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center", "aria-label": "Close" },
                        React.createElement(Icon, { n: "x", s: 18 }))),
                React.createElement("div", { className: "grid grid-cols-2 gap-2" }, colorsOf(cp.p).map(c => React.createElement("button", { type: "button", key: c.name, onClick: () => { const { p, n, mode } = cp; setCp(null); if (p.id === detail) {
                        setDc(c.name);
                        setPic(0);
                    } if (mode === 'cart')
                        addN(p, n, c.name);
                    else
                        orderNow(p, n, c.name); }, className: "pay-b" },
                    c.image && React.createElement("img", { src: c.image, alt: "", className: "w-16 h-16 rounded-xl object-cover mx-auto mb-1" }),
                    c.name,
                    React.createElement("b", { className: "block text-sm" }, taka(unitPrice(cp.p, c.name)))))))),
        lb && React.createElement("div", { className: "fixed inset-0 flex flex-col bg-black/95", style: { zIndex: 120 } },
            React.createElement("div", { className: "flex items-center justify-between p-3 text-white" },
                React.createElement("span", { className: "text-xs font-bold bg-white/15 rounded-full px-3 py-1" },
                    lb.i + 1,
                    " / ",
                    lb.imgs.length),
                React.createElement("button", { onClick: closeLb, className: "w-10 h-10 rounded-full bg-white/15 flex items-center justify-center", "aria-label": "Close" },
                    React.createElement(Icon, { n: "x", s: 20 }))),
            React.createElement("div", { className: "relative flex-1 min-h-0" },
                React.createElement("div", { ref: el => { lbEl.current = el; if (el && !el.dataset.init) {
                        el.dataset.init = '1';
                        el.scrollLeft = lb.i * el.clientWidth;
                    } }, onScroll: e => { const el = e.currentTarget, i = Math.round(el.scrollLeft / Math.max(1, el.clientWidth)); if (i !== lbIdx.current) {
                        lbIdx.current = i;
                        setLb(l => l && { ...l, i });
                    } }, className: "h-full flex overflow-x-auto snap-x snap-mandatory", style: { scrollbarWidth: 'none', touchAction: 'pan-x pinch-zoom' } }, lb.imgs.map((m, k) => React.createElement("div", { key: k, className: "flex-none w-full h-full snap-center snap-always flex items-center justify-center p-2", onClick: e => { if (e.target === e.currentTarget)
                        closeLb(); } },
                    React.createElement("img", { src: m, alt: "", draggable: "false", className: "max-w-full max-h-full object-contain select-none" })))),
                lb.imgs.length > 1 && lb.i > 0 && React.createElement("button", { onClick: () => lbGo(-1), className: "hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/20 text-white items-center justify-center", "aria-label": "Previous" },
                    React.createElement(Icon, { n: "arrow-left", s: 20 })),
                lb.imgs.length > 1 && lb.i < lb.imgs.length - 1 && React.createElement("button", { onClick: () => lbGo(1), className: "hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/20 text-white items-center justify-center", "aria-label": "Next" },
                    React.createElement(Icon, { n: "arrow-right", s: 20 }))),
            lb.imgs.length > 1 && lb.imgs.length <= 12 && React.createElement("div", { className: "flex justify-center gap-1.5 py-4" }, lb.imgs.map((m, k) => React.createElement("i", { key: k, className: "block rounded-full", style: { width: k === lb.i ? 18 : 7, height: 7, background: k === lb.i ? '#fff' : 'rgba(255,255,255,.4)', transition: 'width .2s' } })))),
        React.createElement(QCSupport, { uid: uid, products: products, api: qcApi, support: st && st.support, show: show }),
        rev && React.createElement(ReviewModal, { rev: rev, uid: uid, onClose: () => setRev(null), show: show }),
        pop && st && st.popup && React.createElement(Popup, { p: st.popup, onClose: closePop }),
        page === 'HOME' && React.createElement("main", { className: "page-in max-w-6xl mx-auto px-4 pt-5 space-y-5" },
            React.createElement("div", { className: "flex items-center gap-3" },
                React.createElement("div", { className: "shop-av", style: { background: '#fff', overflow: 'hidden' } },
                    React.createElement("img", { src: "icon-192.png", alt: "Queens Collection", style: { width: '100%', height: '100%', objectFit: 'contain', padding: 4 } })),
                React.createElement("div", { className: "flex-1 min-w-0" },
                    React.createElement("h1", { className: "shop-hello" }, "Queens Collection"),
                    React.createElement("p", { className: "text-xs text-slate-500 flex items-center gap-2" },
                        "\u0986\u099C \u0995\u09C0 \u0995\u09BF\u09A8\u09A4\u09C7 \u099A\u09BE\u09A8? ",
                        React.createElement(LiveBadge, { on: online }))),
                React.createElement("button", { "data-qc": "top-orders", onClick: () => nav('ACCOUNT'), className: "round-b", "aria-label": "My Orders" },
                    React.createElement(Icon, { n: "package", s: 19 }))),
            React.createElement("div", { className: "shop-search", "data-qc": "search" },
                React.createElement(Icon, { n: "search", s: 18 }),
                React.createElement("input", { value: q, onChange: e => setQ(e.target.value), placeholder: "Search products..." }),
                React.createElement("button", { "data-qc": "filter", className: "filter-b", title: "Filter \u09AE\u09C1\u099B\u09C1\u09A8", onClick: () => { setQ(''); setCat('ALL'); } },
                    React.createElement(Icon, { n: "sliders", s: 17 }))),
            React.createElement("div", { "data-qc": "cats", className: "flex gap-2 overflow-x-auto pb-1" }, ['ALL', ...cats].map(c => React.createElement("button", { key: c, onClick: () => setCat(c), className: 'chip ' + (cat === c ? 'chip-on' : '') }, c === 'ALL' ? 'All' : c))),
            React.createElement("div", { id: "sbd-grid", className: "flex items-center justify-between" },
                React.createElement("h2", { className: "font-extrabold text-base text-slate-900" }, cat === 'ALL' ? 'Popular now' : cat),
                React.createElement("button", { onClick: () => { setCat('ALL'); setQ(''); }, className: "text-xs font-bold text-violet-700 underline" }, "See all")),
            prodRaw === undefined ? React.createElement("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" }, [0, 1, 2, 3].map(i => React.createElement("div", { key: i, className: "skel" }))) : shown.length === 0 ? React.createElement("div", { className: card + ' text-center text-sm text-slate-400 py-10' }, "\u0995\u09CB\u09A8\u09CB product \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u09A8\u09BF") : React.createElement("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" }, shown.map(pcard))),
        page === 'SAVED' && React.createElement("main", { className: "page-in max-w-6xl mx-auto px-4 pt-5 space-y-4" },
            React.createElement("h1", { className: "shop-hello" }, "Saved"),
            savedList.length === 0 ? React.createElement("div", { className: card + ' text-center text-sm text-slate-400 py-12' },
                React.createElement("div", { className: "mb-2 flex justify-center text-violet-300" },
                    React.createElement(Icon, { n: "heart", s: 40 })),
                "\u0995\u09CB\u09A8\u09CB product Save \u0995\u09B0\u09BE \u09A8\u09C7\u0987 \u2014 Product \u098F\u09B0 \u09B9\u09BE\u09B0\u09CD\u099F \u09AC\u09BE\u099F\u09A8\u09C7 \u099A\u09BE\u09AA\u09C1\u09A8") : React.createElement("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" }, savedList.map(pcard))),
        page === 'DETAIL' && (() => {
            const p = byId[detail];
            if (!p)
                return React.createElement("main", { className: "page-in max-w-3xl mx-auto p-4" },
                    closeBar,
                    React.createElement("p", { className: card + ' mt-3 text-sm text-center' }, prodRaw === undefined ? 'Product লোড হচ্ছে...' : 'Product পাওয়া যাচ্ছে না — হয়তো সরিয়ে ফেলা হয়েছে'));
            const cols = colorsOf(p), sel = cols.some(c => c.name === dc) ? dc : '', cimgs = colorImgs(p, sel);
            const gal = [...new Set([p.image, ...toList(p.images)].filter(Boolean))], imgs = cimgs.length ? cimgs : gal, vids = toList(p.videos);
            const up = unitPrice(p, sel), cOv = sel && cols.some(c => c.name === sel && +c.price > 0);
            const rows = (p.details || '').split('\n').map(x => x.trim()).filter(Boolean);
            return React.createElement("main", { className: "page-in max-w-2xl mx-auto !p-0" },
                React.createElement("div", { "data-qc": "d-gallery", className: "dt-hero", style: { cursor: imgs.length ? 'zoom-in' : undefined }, onTouchStart: e => { tx.current = e.touches[0].clientX; }, onTouchEnd: e => { const d = e.changedTouches[0].clientX - tx.current, n = imgs.length; if (n > 1 && Math.abs(d) > 45)
                        setPic(i => (i + (d < 0 ? 1 : n - 1)) % n); }, onClick: e => { if (e.target.closest && e.target.closest('button'))
                        return; openLb(imgs, pic); } },
                    React.createElement("img", { key: pic, src: imgs[pic] || imgs[0] || NOIMG, className: "fade-up" }),
                    React.createElement("button", { onClick: () => nav('HOME'), className: "round-b dt-back", "aria-label": "Back" },
                        React.createElement(Icon, { n: "arrow-left", s: 19 })),
                    React.createElement("div", { className: "dt-act" },
                        React.createElement("button", { onClick: () => shareProduct(p), className: "round-b", "aria-label": "Share" },
                            React.createElement(ShareI, { s: 18 })),
                        React.createElement("button", { onClick: () => toggleSave(p.id), className: "round-b", "aria-label": "Save" },
                            React.createElement(Icon, { n: "heart", s: 16, fill: saved.includes(p.id) })),
                        React.createElement("button", { onClick: () => nav('CART'), className: "round-b", "aria-label": "Cart" },
                            React.createElement(Icon, { n: "cart" }),
                            count > 0 && React.createElement("b", { className: "absolute -top-1 -right-1 bg-red-500 text-white text-[10px] min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1" }, count))),
                    imgs.length > 1 && imgs.length <= 12 && React.createElement("div", { className: "dt-dots" }, imgs.map((m, i) => React.createElement("i", { key: i, onClick: e => { e.stopPropagation(); setPic(i); }, className: pic === i ? 'on' : '' })))),
                React.createElement("div", { className: "dt-sheet space-y-4" },
                    React.createElement("div", { className: "flex items-start justify-between gap-3" },
                        React.createElement("div", { className: "min-w-0" },
                            React.createElement("span", { className: "pc-cat" }, p.category),
                            React.createElement("h1", { className: "dt-name" }, p.name)),
                        React.createElement("div", { className: "text-right flex-none" },
                            rstat(p.id).n > 0 ? React.createElement("div", { className: "text-xs" },
                                React.createElement(Icon, { n: "star", s: 12, fill: true, className: "text-amber-400" }),
                                " ",
                                React.createElement("b", null, rstat(p.id).avg.toFixed(1)),
                                " ",
                                React.createElement("span", { className: "text-slate-400" },
                                    "(",
                                    rstat(p.id).n,
                                    " reviews)")) : React.createElement("div", { className: "text-[11px] text-slate-400" }, "\u098F\u0996\u09A8\u09CB Review \u09A8\u09C7\u0987"),
                            React.createElement("div", null,
                                React.createElement("b", { className: "text-2xl text-violet-700" }, taka(up)),
                                p.discountPrice && !cOv && React.createElement("s", { className: "ml-1 text-xs text-slate-400" }, taka(p.price))))),
                    React.createElement("p", { className: 'text-xs font-bold ' + (p.stock < 1 ? 'text-red-600' : 'text-emerald-600') }, p.stock < 1 ? 'Stock শেষ' : 'Stock আছে: ' + p.stock + ' টি'),
                    cols.length > 0 && React.createElement("div", { "data-qc": "d-color" },
                        React.createElement("span", { className: "text-[11px] font-bold text-slate-500" },
                            "\u0995\u09BE\u09B2\u09BE\u09B0 \u09AC\u09BE\u099B\u09C1\u09A8",
                            sel ? '' : ' (Cart/Order এর সময়ও জিজ্ঞেস করা হবে)'),
                        React.createElement("div", { className: "flex flex-wrap gap-2 mt-1" }, cols.map(c => React.createElement("button", { type: "button", key: c.name, onClick: () => { setDc(sel === c.name ? '' : c.name); setPic(0); }, className: 'pay-b ' + (sel === c.name ? 'pay-on' : ''), style: { paddingLeft: 16, paddingRight: 16 } },
                            c.image && React.createElement("img", { src: c.image, alt: "", className: "w-10 h-10 rounded-lg object-cover mx-auto mb-1" }),
                            c.name,
                            +c.price > 0 && React.createElement("b", { className: "block text-[11px]" }, taka(c.price)))))),
                    gal.length > 1 && React.createElement("div", { "data-qc": "d-gallery-strip" },
                        React.createElement("span", { className: "text-[11px] font-bold text-slate-500" },
                            "\u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u099B\u09AC\u09BF (",
                            gal.length,
                            "\u099F\u09BF) \u2014 \u09B8\u09BE\u0987\u09A1\u09C7 \u099F\u09C7\u09A8\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8, \u099B\u09AC\u09BF\u09A4\u09C7 \u099A\u09BE\u09AA\u09B2\u09C7 \u09AC\u09A1\u09BC \u09B9\u09AC\u09C7"),
                        React.createElement("div", { className: "flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 mt-1.5", style: { scrollbarWidth: 'none', touchAction: 'pan-x pan-y' } }, gal.map((m, k) => React.createElement("img", { key: k, loading: "lazy", decoding: "async", src: m, alt: "", draggable: "false", onClick: () => openLb(gal, k), className: "flex-none snap-start w-40 h-40 rounded-2xl object-cover bg-slate-100 cursor-zoom-in" })))),
                    p.description && React.createElement("p", { className: "text-sm text-slate-600 whitespace-pre-line leading-relaxed" }, p.description),
                    React.createElement("div", { className: "dt-feat" },
                        React.createElement("div", null,
                            React.createElement("span", null,
                                React.createElement(Icon, { n: "truck", s: 22 })),
                            "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 Delivery"),
                        React.createElement("div", null,
                            React.createElement("span", null,
                                React.createElement(Icon, { n: "cash", s: 22 })),
                            "Cash on Delivery"),
                        React.createElement("div", null,
                            React.createElement("span", null,
                                React.createElement(Icon, { n: "check-circle", s: 22 })),
                            "Live Stock")),
                    rows.length > 0 && React.createElement("div", { className: card },
                        React.createElement("h3", { className: "font-bold text-sm mb-2" }, "Product Details"),
                        React.createElement("table", { className: "w-full text-xs" },
                            React.createElement("tbody", null, rows.map((r, i) => { const k = r.indexOf(':'); return React.createElement("tr", { key: i, className: "border-t" }, k > 0 ? React.createElement(React.Fragment, null,
                                React.createElement("td", { className: "py-1.5 pr-3 font-semibold w-1/3 align-top" }, r.slice(0, k)),
                                React.createElement("td", { className: "py-1.5 text-slate-600" }, r.slice(k + 1).trim())) : React.createElement("td", { colSpan: "2", className: "py-1.5 text-slate-600" }, r)); })))),
                    vids.length > 0 && React.createElement("div", { className: "space-y-3" },
                        React.createElement("h3", { className: "font-bold text-sm" },
                            "Videos (",
                            vids.length,
                            ")"),
                        vids.map((v, i) => React.createElement(Vid, { key: i, u: v }))),
                    rstat(p.id).n > 0 && React.createElement("div", { className: "space-y-2" },
                        React.createElement("h3", { className: "font-bold text-sm" },
                            "Customer Reviews (",
                            rstat(p.id).n,
                            ")"),
                        rstat(p.id).list.map((rv, k) => React.createElement("div", { key: k, className: card + ' text-xs space-y-1 fade-up' },
                            React.createElement("div", { className: "flex items-center justify-between" },
                                React.createElement("b", null, rv.name || 'Customer'),
                                React.createElement(Stars, { r: rv.rating })),
                            rv.text && React.createElement("p", { className: "text-slate-600 whitespace-pre-line" }, rv.text),
                            React.createElement("p", { className: "text-[10px] text-slate-400" },
                                rv.createdAt ? new Date(rv.createdAt).toLocaleDateString() : '',
                                " \u00B7 ",
                                React.createElement(Icon, { n: "check", s: 12 }),
                                " Verified Purchase"),
                            rv.reply && React.createElement("div", { className: "ml-2 pl-3 border-l-2 border-violet-300 bg-violet-50 rounded-r-xl p-2 text-slate-700 whitespace-pre-line" },
                                React.createElement("b", { className: "text-violet-700" }, "Queens Collection \u098F\u09B0 Reply:"),
                                " ",
                                rv.reply)))),
                    React.createElement("div", { className: "space-y-3 pt-2" },
                        React.createElement("h3", { className: "font-bold text-sm" }, "\u0986\u09B0\u0993 Product \u09A6\u09C7\u0996\u09C1\u09A8"),
                        (() => { const rel = [...products.filter(x => x.id !== p.id && x.category === p.category), ...products.filter(x => x.id !== p.id && x.category !== p.category)].slice(0, 4); return rel.length > 0 && React.createElement("div", { className: "grid grid-cols-2 gap-3" }, rel.map(pcard)); })(),
                        React.createElement("button", { onClick: () => nav('HOME'), className: "btn-p w-full py-3 text-xs" }, "\u09B8\u09AC Product \u09A6\u09C7\u0996\u09C1\u09A8")),
                    React.createElement("div", { className: "h-2" })),
                React.createElement("div", { className: "dt-bar" },
                    React.createElement("div", { className: "dt-bar-in" },
                        React.createElement("div", { "data-qc": "d-qty", className: "qty-s" },
                            React.createElement("button", { onClick: () => setDq(Math.max(1, dq - 1)) }, "\u2212"),
                            React.createElement("span", null, dq),
                            React.createElement("button", { onClick: () => setDq(Math.min(Math.max(1, p.stock), dq + 1)) }, "+")),
                        React.createElement("button", { "data-qc": "d-add", disabled: p.stock < 1, onClick: () => act(p, dq, 'cart', sel), className: "btn-p flex-1 py-3 text-xs inline-flex items-center justify-center gap-2" },
                            React.createElement(Icon, { n: "cart", s: 16 }),
                            " Add To Cart ",
                            taka(up * dq)),
                        React.createElement("button", { "data-qc": "d-now", disabled: p.stock < 1, onClick: () => act(p, dq, 'now', sel), className: "btn-d px-4 py-3 text-xs" }, "Order Now"))));
        })(),
        page === 'CART' && React.createElement("main", { className: "page-in max-w-3xl mx-auto p-4 space-y-3" },
            closeBar,
            React.createElement("h2", { className: "font-bold" },
                "Cart (",
                lines.length,
                ")"),
            !lines.length ? React.createElement("div", { className: card + ' text-center' }, "Cart \u0996\u09BE\u09B2\u09BF") : React.createElement(React.Fragment, null,
                lines.map(l => React.createElement("div", { key: l.id, className: card + ' flex items-center gap-3 text-xs fade-up' },
                    l.p ? React.createElement(React.Fragment, null,
                        React.createElement("img", { loading: "lazy", decoding: "async", src: colorImg(l.p, l.color) || l.p.image, className: "w-12 h-12 rounded object-cover" }),
                        React.createElement("div", { className: "flex-1 min-w-0" },
                            React.createElement("b", { className: "block truncate" },
                                l.p.name,
                                l.color && React.createElement("span", { className: "text-violet-700 font-semibold" },
                                    " \u00B7 ",
                                    l.color)),
                            taka(unitPrice(l.p, l.color)),
                            l.p.stock < useOf(l.pid) && React.createElement("span", { className: "text-red-600 ml-2" },
                                "Stock \u09AE\u09BE\u09A4\u09CD\u09B0 ",
                                l.p.stock),
                            !colorOk(l) && React.createElement("span", { className: "text-red-600 ml-2" }, "\u0995\u09BE\u09B2\u09BE\u09B0 \u09AC\u09A6\u09B2\u09C7\u099B\u09C7 \u2014 Remove \u0995\u09B0\u09C7 \u0986\u09AC\u09BE\u09B0 \u09A8\u09BF\u09A8"))) : React.createElement("div", { className: "flex-1 text-red-600" }, "Product \u0986\u09B0 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u099A\u09CD\u099B\u09C7 \u09A8\u09BE"),
                    React.createElement("button", { onClick: () => chg(l.id, -1), className: "qty-b" }, "-"),
                    React.createElement("b", null, l.qty),
                    React.createElement("button", { onClick: () => chg(l.id, 1), className: "qty-b" }, "+"),
                    React.createElement("button", { onClick: () => setCart(Object.fromEntries(Object.entries(cart).filter(([k]) => k !== l.id))), className: "text-red-500", "aria-label": "Remove" },
                        React.createElement(Icon, { n: "trash", s: 17 })))),
                React.createElement("div", { className: card + ' flex justify-between items-center' },
                    React.createElement("div", null,
                        React.createElement("span", { className: "text-xs text-slate-500 block" }, "Subtotal (Delivery Checkout \u098F \u09AF\u09C1\u0995\u09CD\u09A4 \u09B9\u09AC\u09C7)"),
                        React.createElement("b", { className: "text-lg" }, taka(sub))),
                    React.createElement("button", { "data-qc": "c-checkout", disabled: bad, onClick: () => nav('CHECKOUT'), className: "btn-p px-6 py-2.5 text-xs" }, "Checkout")))),
        page === 'CHECKOUT' && React.createElement("main", { className: "page-in max-w-2xl mx-auto p-4 space-y-3" },
            closeBar,
            React.createElement("form", { onSubmit: place, className: card + ' space-y-3 p-6' },
                React.createElement("h2", { className: "font-bold" }, buy ? 'Order Now (শুধু এই product)' : 'Checkout'),
                lines.map(l => l.p && React.createElement("div", { key: l.id, className: "flex items-center gap-2 text-xs" },
                    React.createElement("img", { loading: "lazy", decoding: "async", src: colorImg(l.p, l.color) || l.p.image, className: "w-10 h-10 rounded object-cover" }),
                    React.createElement("span", { className: "flex-1 truncate" },
                        l.p.name,
                        l.color && ' · ' + l.color,
                        " \u00D7 ",
                        l.qty),
                    React.createElement("b", null, taka(unitPrice(l.p, l.color) * l.qty)))),
                React.createElement("input", { "data-qc": "k-name", required: true, className: inp, placeholder: "Full Name", value: f.name, onChange: e => setF({ ...f, name: e.target.value }) }),
                React.createElement("input", { "data-qc": "k-phone", required: true, type: "tel", className: inp, placeholder: "Phone", value: f.phone, onChange: e => setF({ ...f, phone: e.target.value }) }),
                React.createElement("div", { "data-qc": "k-loc", className: "grid grid-cols-1 md:grid-cols-3 gap-2" },
                    React.createElement("select", { required: true, className: inp, value: f.division, onChange: e => setF({ ...f, division: e.target.value, district: '', upazila: '', zone: '' }) },
                        React.createElement("option", { value: "" }, "\u09AC\u09BF\u09AD\u09BE\u0997 (Division)"),
                        Object.keys(BD).map(d => React.createElement("option", { key: d }, d))),
                    React.createElement("select", { required: true, disabled: !f.division, className: inp, value: f.district, onChange: e => setF({ ...f, district: e.target.value, upazila: '', zone: '' }) },
                        React.createElement("option", { value: "" }, "\u099C\u09C7\u09B2\u09BE (District)"),
                        Object.keys(BD[f.division] || {}).map(d => React.createElement("option", { key: d }, d))),
                    React.createElement("select", { required: true, disabled: !f.district, className: inp, value: f.upazila, onChange: e => setF({ ...f, upazila: e.target.value }) },
                        React.createElement("option", { value: "" }, "\u0989\u09AA\u099C\u09C7\u09B2\u09BE (Upazila)"),
                        ((BD[f.division] || {})[f.district] || []).map(d => React.createElement("option", { key: d }, d)))),
                React.createElement("textarea", { "data-qc": "k-addr", required: true, className: inp, placeholder: "\u09A0\u09BF\u0995\u09BE\u09A8\u09BE (\u09AC\u09BE\u09A1\u09BC\u09BF, \u09B0\u09CB\u09A1, \u098F\u09B2\u09BE\u0995\u09BE)", value: f.address, onChange: e => setF({ ...f, address: e.target.value }) }),
                React.createElement("div", { "data-qc": "k-zone" },
                    React.createElement("span", { className: "text-[11px] font-bold text-slate-500" }, "Delivery Charge (\u09AC\u09C7\u099B\u09C7 \u09A8\u09BF\u09A8)"),
                    React.createElement("div", { className: "grid grid-cols-2 gap-2 mt-1" }, [['inside', 'ঢাকার ভিতরে'], ['outside', 'ঢাকার বাইরে']].map(([k, l]) => React.createElement("button", { type: "button", key: k, onClick: () => setF({ ...f, zone: k }), className: 'pay-b ' + (zone === k ? 'pay-on' : '') },
                        l,
                        React.createElement("b", { className: "block text-sm" }, taka(dfee[k])))))),
                React.createElement("div", { "data-qc": "k-pay", className: "grid grid-cols-2 gap-2" }, pm.map(m => React.createElement("button", { type: "button", key: m, onClick: () => setF({ ...f, paymentMethod: m }), className: 'pay-b ' + (f.paymentMethod === m ? 'pay-on' : '') }, m))),
                ['bKash', 'Nagad'].includes(f.paymentMethod) && React.createElement(PayBox, { m: f.paymentMethod, num: payNum[f.paymentMethod], note: pay.note, amount: sub + fee, show: show }),
                f.paymentMethod !== 'Cash on Delivery' && React.createElement("input", { "data-qc": "k-trx", className: inp, placeholder: "Transaction ID", value: f.trxId, onChange: e => setF({ ...f, trxId: e.target.value }) }),
                React.createElement("div", { className: "rounded-2xl bg-slate-50 p-3 text-xs space-y-1" },
                    React.createElement("div", { className: "flex justify-between" },
                        React.createElement("span", null, "Subtotal"),
                        React.createElement("b", null, taka(sub))),
                    React.createElement("div", { className: "flex justify-between" },
                        React.createElement("span", null,
                            "Delivery (",
                            zone === 'inside' ? 'ঢাকার ভিতরে' : 'ঢাকার বাইরে',
                            ")"),
                        React.createElement("b", null, taka(fee))),
                    React.createElement("div", { className: "flex justify-between text-sm border-t pt-1" },
                        React.createElement("span", null, "Total"),
                        React.createElement("b", null, taka(sub + fee)))),
                React.createElement("button", { "data-qc": "k-confirm", disabled: busy, className: "btn-p w-full py-3 text-xs" }, busy ? 'Placing...' : 'Confirm Order · ' + taka(sub + fee)))),
        page === 'ACCOUNT' && React.createElement("main", { className: "page-in max-w-3xl mx-auto p-4 space-y-3" },
            closeBar,
            React.createElement("h2", { "data-qc": "o-title", className: "font-bold" },
                "My Orders (",
                myOrders.length,
                ") ",
                React.createElement("span", { className: "text-[10px] text-slate-400" }, "status live \u0986\u09AA\u09A1\u09C7\u099F \u09B9\u09AF\u09BC")),
            myOrders.map((o, oi) => React.createElement("div", { key: o.id, "data-qc": oi === 0 ? 'o-first' : undefined, className: card + ' fade-up text-xs space-y-1' },
                React.createElement("div", { className: "flex justify-between font-bold" },
                    React.createElement("span", null, o.id),
                    React.createElement(Badge, { s: o.orderStatus })),
                React.createElement(Track, { s: o.orderStatus }),
                o.orderStatus === 'CANCELLED' && o.cancelReason && React.createElement("div", { className: "rounded-xl bg-red-50 text-red-700 p-2.5 text-[11px] whitespace-pre-line" },
                    React.createElement("b", null, "\u09AC\u09BE\u09A4\u09BF\u09B2\u09C7\u09B0 \u0995\u09BE\u09B0\u09A3:"),
                    " ",
                    o.cancelReason),
                toList(o.items).map((i, k) => {
                    const lp = byId[i.productId];
                    return React.createElement("div", { key: k, className: "flex gap-3 items-center border-t pt-2" },
                        React.createElement("div", { className: "flex-1 min-w-0 space-y-0.5" },
                            React.createElement("b", { onClick: () => lp && openDetail(i.productId), className: "block truncate cursor-pointer text-sm" }, i.name),
                            i.color && React.createElement("span", { className: "block text-[11px] font-semibold text-violet-700" },
                                "\u0995\u09BE\u09B2\u09BE\u09B0: ",
                                i.color),
                            React.createElement("span", { className: "text-slate-500" },
                                i.quantity,
                                " \u00D7 ",
                                taka(i.price),
                                " = ",
                                taka(i.price * i.quantity)),
                            o.orderStatus === 'DELIVERED' && (() => { const rv = (revAll[i.productId] || {})[o.id]; return rv ? React.createElement("div", null,
                                React.createElement("div", { className: "text-[11px] font-bold text-amber-600" },
                                    React.createElement(Icon, { n: "check", s: 12 }),
                                    " \u0986\u09AA\u09A8\u09BE\u09B0 Review: ",
                                    React.createElement(Stars, { r: rv.rating })),
                                rv.reply && React.createElement("div", { className: "mt-1 pl-3 border-l-2 border-violet-300 bg-violet-50 rounded-r-xl p-2 text-[11px] text-slate-700 whitespace-pre-line" },
                                    React.createElement("b", { className: "text-violet-700" }, "Queens Collection \u098F\u09B0 Reply:"),
                                    " ",
                                    rv.reply)) : React.createElement("div", null,
                                React.createElement("button", { "data-qc": "o-review", onClick: () => setRev({ o, i }), className: "mt-1 px-3 py-1.5 rounded-lg bg-amber-100 text-amber-700 font-bold" },
                                    React.createElement(Icon, { n: "star", s: 13, fill: true }),
                                    " Review \u09A6\u09BF\u09A8")); })()),
                        React.createElement("img", { loading: "lazy", decoding: "async", onClick: () => lp && openDetail(i.productId), src: colorImg(lp, i.color) || (lp && lp.image) || i.image || NOIMG, className: "w-20 h-20 rounded-xl object-cover bg-slate-100 cursor-pointer" }));
                }),
                React.createElement("div", { className: "text-slate-500" }, [o.address, o.upazila, o.district, o.division].filter(Boolean).join(', ')),
                React.createElement("div", null,
                    o.paymentMethod,
                    " \u00B7 ",
                    React.createElement("b", null, taka(o.totalAmount))),
                o.orderStatus === 'PENDING' && React.createElement("button", { "data-qc": "o-cancel", onClick: () => cancelOrder(o), className: "w-full mt-1 py-2 rounded-xl border-2 border-red-200 text-red-600 font-bold hover:bg-red-50" },
                    React.createElement(Icon, { n: "x", s: 14 }),
                    " Order Cancel \u0995\u09B0\u09C1\u09A8"),
                (o.orderStatus === 'CONFIRMED' || o.orderStatus === 'SHIPPED') && React.createElement("p", { className: "text-[11px] text-slate-400 pt-1" },
                    React.createElement(Icon, { n: "lock", s: 12 }),
                    " Order Confirm \u09B9\u09AF\u09BC\u09C7 \u0997\u09C7\u099B\u09C7 \u2014 \u0986\u09B0 cancel \u0995\u09B0\u09BE \u09AF\u09BE\u09AC\u09C7 \u09A8\u09BE"),
                (o.orderStatus === 'DELIVERED' || o.orderStatus === 'CANCELLED') && React.createElement("button", { onClick: () => hideMine(o), className: "w-full mt-1 py-2 rounded-xl border-2 border-slate-200 text-slate-500 font-bold hover:bg-slate-50" },
                    React.createElement(Icon, { n: "trash", s: 14 }),
                    " History \u09AE\u09C1\u099B\u09C1\u09A8")))),
        !['DETAIL', 'CHECKOUT'].includes(page) && React.createElement("div", { className: "bn" },
            React.createElement("div", { className: "bn-in" },
                React.createElement("button", { "data-qc": "nav-home", onClick: () => nav('HOME'), className: 'bn-i ' + (page === 'HOME' ? 'on' : '') },
                    React.createElement(Icon, { n: "home" }),
                    "Home"),
                React.createElement("button", { "data-qc": "nav-shop", onClick: () => { setCat('ALL'); setQ(''); nav('HOME'); setTimeout(() => { const g = document.getElementById('sbd-grid'); if (g)
                        g.scrollIntoView({ behavior: 'smooth' }); }, 80); }, className: "bn-i" },
                    React.createElement(Icon, { n: "bag" }),
                    "Shop"),
                React.createElement("button", { "data-qc": "nav-cart", onClick: () => nav('CART'), className: "bn-fab", "aria-label": "Cart" },
                    React.createElement(Icon, { n: "cart", s: 26 }),
                    count > 0 && React.createElement("b", { key: count, className: "bump" }, count)),
                React.createElement("button", { "data-qc": "nav-saved", onClick: () => nav('SAVED'), className: 'bn-i ' + (page === 'SAVED' ? 'on' : '') },
                    React.createElement(Icon, { n: "heart" }),
                    "Saved"),
                React.createElement("button", { "data-qc": "nav-orders", onClick: () => nav('ACCOUNT'), className: 'bn-i ' + (page === 'ACCOUNT' ? 'on' : '') },
                    React.createElement(Icon, { n: "user" }),
                    "Orders")))));
}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(Shop, null));
