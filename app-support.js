"use strict";
const WaLogo = ({ s = 22 }) => React.createElement("svg", { viewBox: "0 0 24 24", width: s, height: s, fill: "#fff", "aria-hidden": "true" },
    React.createElement("path", { d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" }));
const QCLogo = ({ s = 42 }) => React.createElement("svg", { viewBox: "0 0 48 48", width: s, height: s, "aria-label": "QC AI", style: { display: 'block' } },
    React.createElement("defs", null,
        React.createElement("linearGradient", { id: "qcLogoG", x1: "0", y1: "0", x2: "1", y2: "1" },
            React.createElement("stop", { offset: "0", stopColor: "#8b5cf6" }),
            React.createElement("stop", { offset: "1", stopColor: "#2563eb" }))),
    React.createElement("circle", { cx: "24", cy: "24", r: "24", fill: "url(#qcLogoG)" }),
    React.createElement("circle", { cx: "22", cy: "22.5", r: "10.5", fill: "none", stroke: "#fff", strokeWidth: "3.6" }),
    React.createElement("path", { d: "M29.6 30.1l7 7", stroke: "#fff", strokeWidth: "3.6", strokeLinecap: "round" }),
    React.createElement("path", { d: "M22 17.2l1.5 3.8 3.8 1.5-3.8 1.5-1.5 3.8-1.5-3.8-3.8-1.5 3.8-1.5z", fill: "#fff" }),
    React.createElement("path", { d: "M36 7.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z", fill: "#bae6fd" }));
(() => {
    const { useState, useEffect, useRef } = React;
    const WELCOME = 'হ্যালো! আমি **QC AI** — Queens Collection-এর সহকারী। অর্ডার কীভাবে করবেন ধাপে ধাপে মার্ক করে দেখিয়ে দিতে পারি, যেকোনো পেজ খুলে দিতে পারি, আর কোন বাটনের কী কাজ চিনিয়ে দিতে পারি। নিচ থেকে বেছে নিন বা লিখুন।';
    const SUGG = ['কীভাবে অর্ডার করব?', 'সব ফিচার দেখাও', 'আমার অর্ডার কোথায়?', 'পেমেন্ট কীভাবে করব?', 'Delivery Charge কত?', 'Cart খুলে দাও', 'Return / Refund কীভাবে?', 'WhatsApp এ কথা বলতে চাই'];
    const fmtMsg = t => String(t).split('**').map((x, i) => i % 2 ? React.createElement("b", { key: i }, x) : x);
    const hhmm = ts => new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const norm = s => String(s).toLowerCase().replace(/[?!।,.:;"'()]/g, ' ').replace(/\s+/g, ' ').trim();
    function useQ(path) {
        const [v, setV] = useState(null);
        useEffect(() => { if (!path)
            return; const r = R(path); const f = r.on('value', s => setV(s.val()), () => { }); return () => r.off('value', f); }, [path]);
        return v;
    }
    const S = (page, sel, text, miss) => ({ page, sel, text, miss });
    const TOURS = {
        order: { title: 'অর্ডার করার গাইড', steps: [
                S('HOME', ['search', 'cats'], '**ধাপ ১ — Product খুঁজুন।** উপরের Search বক্সে নাম লিখুন, অথবা নিচের Category বাটনে চেপে শুধু সেই ধরনের product দেখুন। "All" চাপলে সব দেখাবে।'),
                S('HOME', ['pcard'], '**ধাপ ২ — পছন্দের product খুলুন।** Product-এর ছবি বা নামে চাপলে পুরো বিবরণ (ছবি, দাম, Stock, Details, Review) খুলবে।', 'এখনো কোনো product লোড হয়নি — একটু পরে আবার চেষ্টা করুন।'),
                S('HOME', ['padd'], '**দ্রুত কিনতে** product-এর ডান নিচের এই **➕** বাটনে চাপুন — product সরাসরি Cart-এ যোগ হয়ে যাবে।', 'Product না থাকলে এই বাটন আসে না।'),
                S('DETAIL', ['d-gallery'], 'এটা **Product Detail** পেজ। এখানে ছবি, দাম, Stock, বিবরণ, ভিডিও ও অন্য ক্রেতাদের Review দেখা যায়। Stock শেষ হলে কেনা যায় না।'),
                S('DETAIL', ['d-qty', 'd-add'], 'কয়টি লাগবে **− / +** দিয়ে ঠিক করুন, তারপর **Add To Cart** চাপুন — product আপনার Cart-এ জমা হবে, আরও কিছু কিনতে চাইলে কিনতে পারবেন।'),
                S('DETAIL', ['d-now'], '**Order Now** চাপলে শুধু এই product দিয়ে সরাসরি Checkout-এ চলে যাবেন (Cart-এর অন্য জিনিস বাদ থাকবে)।'),
                S('HOME', ['nav-cart'], '**ধাপ ৩ — Cart খুলুন।** নিচের মাঝের গোল Cart বাটনে চাপুন। ওপরের লাল সংখ্যা বলে Cart-এ কয়টি জিনিস আছে।'),
                S('CART', ['c-checkout'], 'Cart-এ দাম ও পরিমাণ ঠিক আছে কিনা দেখে **Checkout** চাপুন। (− / + দিয়ে পরিমাণ বদলানো যায়, ডাস্টবিনে চাপলে মুছে যায়।)', 'এখন আপনার Cart খালি, তাই Checkout বাটন দেখা যাচ্ছে না। Product Cart-এ যোগ করলে এই জায়গায় **Checkout** আসবে।'),
                S('CHECKOUT', ['k-name', 'k-phone'], '**ধাপ ৪ — তথ্য দিন।** আপনার পুরো নাম ও চালু Phone নাম্বার লিখুন — Delivery-র সময় এই নাম্বারে যোগাযোগ হবে।'),
                S('CHECKOUT', ['k-loc', 'k-addr'], 'এরপর **বিভাগ → জেলা → উপজেলা** ক্রমে বাছুন, তারপর বাড়ি/রোড/এলাকাসহ পুরো ঠিকানা লিখুন।'),
                S('CHECKOUT', ['k-zone'], c => '**Delivery Charge** — ঢাকার ভিতরে ' + taka(c.dfee.inside) + ', ঢাকার বাইরে ' + taka(c.dfee.outside) + '। জেলা বাছলে নিজে থেকেই ঠিক হয়ে যায়, চাইলে হাতেও বদলানো যায়।'),
                S('CHECKOUT', ['k-pay'], '**Payment পদ্ধতি বাছুন।** Cash on Delivery হলে পণ্য হাতে পেয়ে টাকা দেবেন। bKash / Nagad বাছলে নিচে নাম্বার আসবে — সেখানে টাকা পাঠিয়ে **Transaction ID** লিখতে হবে।'),
                S('CHECKOUT', ['k-confirm'], '**সব ঠিক থাকলে Confirm Order চাপুন** — আপনার Order হয়ে যাবে এবং Stock থেকে কমে যাবে।'),
                S('ACCOUNT', ['o-title'], '**ধাপ ৫ — Order ট্র্যাক করুন।** এই My Orders পেজে Pending → Confirmed → Shipped → Delivered অবস্থা সাথে সাথে বদলায়। Pending থাকলে cancel করা যায়, Delivered হলে Review দেওয়া যায়।')
            ] },
        pay: { title: 'Payment গাইড', steps: [
                S('CHECKOUT', ['k-pay'], '**Payment পদ্ধতি এখানে বাছুন।** Cash on Delivery = পণ্য হাতে পেয়ে টাকা। bKash / Nagad = আগে টাকা পাঠাতে হবে; বাছলে নিচে নাম্বার ও পরিমাণ দেখাবে (Copy বাটনসহ)।'),
                S('CHECKOUT', ['k-trx'], 'bKash / Nagad-তে টাকা পাঠানোর পর পাওয়া **Transaction ID** এই ঘরে লিখুন। Admin মিলিয়ে দেখে Order Confirm করবেন।', 'bKash / Nagad বাছলে এই জায়গায় Transaction ID-র ঘর আসবে (Cash on Delivery-তে লাগে না)।'),
                S('CHECKOUT', ['k-confirm'], 'সব তথ্য দেওয়া হলে **Confirm Order** চাপুন।')
            ] },
        track: { title: 'অর্ডার ট্র্যাক', steps: [
                S('ACCOUNT', ['o-title'], 'এটা **My Orders** — আপনার সব অর্ডার এখানে। Admin status বদলালে এখানে সাথে সাথে বদলে যায়।'),
                S('ACCOUNT', ['o-first'], 'প্রতিটা অর্ডারে **Pending → Confirmed → Shipped → Delivered** ট্র্যাকার, product-এর ছবি, ঠিকানা ও মোট টাকা দেখা যায়। Product-এর নামে চাপলে সেই product-এর পেজ খোলে।', 'এখনো কোনো অর্ডার করা হয়নি। প্রথম অর্ডার করলে এখানে দেখা যাবে।')
            ] },
        cancel: { title: 'Order Cancel', steps: [
                S('ACCOUNT', ['o-cancel'], '**শুধু Pending অর্ডার** এই বাটনে cancel করা যায়। Admin Confirm করে ফেললে আর cancel করা যায় না; cancel হলে Stock ফেরত চলে যায়।', 'এখন কোনো Pending অর্ডার নেই, তাই cancel বাটন দেখা যাচ্ছে না। Pending অর্ডারের নিচে **Order Cancel করুন** বাটন আসে।')
            ] },
        review: { title: 'Review দেওয়া', steps: [
                S('ACCOUNT', ['o-review'], 'অর্ডার **Delivered** হলে product-এর পাশে **Review দিন** বাটন আসে — ১–৫ star ও লেখা দিতে পারবেন।', 'এখন কোনো Delivered অর্ডার নেই। Delivered হলে My Orders-এ **Review দিন** বাটন আসবে।')
            ] },
        all: { title: 'সব ফিচার', steps: [
                S('HOME', ['search'], '**Search** — product-এর নাম লিখলেই নিচের তালিকা ছেঁকে যায়।'),
                S('HOME', ['filter'], '**Filter বাটন** — Search ও Category একসাথে মুছে সব product ফিরিয়ে আনে।'),
                S('HOME', ['cats'], '**Category** — চাপলে শুধু সেই ধরনের product দেখায়।'),
                S('HOME', ['pcard'], '**Product কার্ড** — ছবি/নামে চাপলে পুরো বিবরণ খোলে। দামের পাশের কাটা দাম আর ছাড়ের % ব্যাজও এখানে।', 'এখনো product লোড হয়নি।'),
                S('HOME', ['heart'], '**হার্ট** — চাপলে product "Saved" তালিকায় জমা থাকে, পরে সহজে খুঁজে পাবেন।', 'এখনো product লোড হয়নি।'),
                S('HOME', ['padd'], '**➕ বাটন** — এক চাপে Cart-এ যোগ করে।', 'এখনো product লোড হয়নি।'),
                S('HOME', ['top-orders'], 'উপরের ডানের এই বক্স-আইকন **My Orders** খোলে।'),
                S('HOME', ['nav-home'], '**Home** — সবসময় মূল পেজে ফেরায়।'),
                S('HOME', ['nav-shop'], '**Shop** — সব product-এর তালিকায় নিয়ে যায়।'),
                S('HOME', ['nav-cart'], '**Cart** (মাঝের গোল বাটন) — যা কিনতে চান সব এখানে জমা হয়; লাল সংখ্যা = কয়টি জিনিস।'),
                S('HOME', ['nav-saved'], '**Saved** — হার্ট দেওয়া product-গুলো।'),
                S('HOME', ['nav-orders'], '**Orders** — আপনার অর্ডার, ট্র্যাকিং, Cancel ও Review।'),
                S('HOME', ['support'], '**Support বাটন** — এটা চাপলে WhatsApp-এ সরাসরি কথা বলা বা QC AI-কে প্রশ্ন করা যায়।')
            ] }
    };
    const FEATS = [
        { id: 'zone', re: /^$/, s: S('CHECKOUT', ['k-zone'], c => '**Delivery Charge** — ঢাকার ভিতরে ' + taka(c.dfee.inside) + ', ঢাকার বাইরে ' + taka(c.dfee.outside) + '। জেলা বাছলে নিজে ঠিক হয়।') },
        { id: 'k-trx', re: /transaction|trx|ট্রানজ্যাকশন|ট্রাঞ্জ|লেনদেন আইডি/, s: S('CHECKOUT', ['k-trx'], '**Transaction ID** — bKash/Nagad-এ টাকা পাঠানোর পর পাওয়া আইডি এখানে লিখতে হয়।', 'bKash / Nagad বাছলে এই জায়গায় Transaction ID-র ঘর আসবে।') },
        { id: 'k-confirm', re: /confirm order|কনফার্ম অর্ডার|অর্ডার কনফার্ম বাটন/, s: S('CHECKOUT', ['k-confirm'], '**Confirm Order** — সব তথ্য ঠিক থাকলে এটা চাপলেই Order হয়ে যায়।') },
        { id: 'd-now', re: /order now|অর্ডার নাও|এখনই কিন|সরাসরি কিন/, s: S('DETAIL', ['d-now'], '**Order Now** — শুধু এই product দিয়ে সরাসরি Checkout-এ নিয়ে যায়।') },
        { id: 'd-add', re: /add to cart|কার্টে (যোগ|রাখ|দিব|দেব)|কার্ট এ (যোগ|রাখ)/, s: S('DETAIL', ['d-add'], '**Add To Cart** — product Cart-এ জমা করে; পরে একসাথে Checkout করা যায়।') },
        { id: 'd-qty', re: /quantity|কোয়ান্টিটি|পরিমাণ|কয়টা কিন|কয়টি কিন/, s: S('DETAIL', ['d-qty'], '**− / +** — কয়টি কিনবেন ঠিক করুন। Stock-এর বেশি নেওয়া যায় না।') },
        { id: 'd-gallery', re: /গ্যালারি|gallery|ভিডিও|video|product detail|প্রোডাক্ট ডিটেইল|বিবরণ/, s: S('DETAIL', ['d-gallery'], '**Product Detail** — ছবি, দাম, Stock, বিবরণ, ভিডিও ও Review এই পেজে।') },
        { id: 'filter', re: /filter|ফিল্টার/, s: S('HOME', ['filter'], '**Filter বাটন** — Search ও Category একসাথে মুছে সব product ফিরিয়ে আনে।') },
        { id: 'search', re: /search|সার্চ|সার্চ বক্স|খোঁজার বক্স/, s: S('HOME', ['search'], '**Search** — product-এর নাম লিখলেই নিচের তালিকা ছেঁকে যায়।') },
        { id: 'cats', re: /category|ক্যাটাগরি|ক্যাটেগরি/, s: S('HOME', ['cats'], '**Category** — চাপলে শুধু সেই ধরনের product দেখায়; "All" চাপলে সব।') },
        { id: 'heart', re: /heart|হার্ট|save|সেভ|wishlist|উইশলিস্ট|ফেভারিট|favou?rite|পছন্দের তালিকা/, s: S('HOME', ['heart'], '**হার্ট** — চাপলে product "Saved" তালিকায় জমা থাকে।', 'এখনো product লোড হয়নি।') },
        { id: 'padd', re: /➕|প্লাস বাটন|quick add|দ্রুত কার্ট/, s: S('HOME', ['padd'], '**➕** — এক চাপে product Cart-এ যোগ করে।', 'এখনো product লোড হয়নি।') },
        { id: 'pcard', re: /product card|প্রোডাক্ট কার্ড|পণ্যের কার্ড/, s: S('HOME', ['pcard'], '**Product কার্ড** — ছবি/নামে চাপলে বিবরণ খোলে; ➕ দিয়ে Cart-এ যোগ হয়; হার্ট দিয়ে Save।', 'এখনো product লোড হয়নি।') },
        { id: 'nav-cart', re: /cart|কার্ট|ঝুড়ি/, s: S('HOME', ['nav-cart'], '**Cart** — যা কিনতে চান সব এখানে জমা হয়; লাল সংখ্যা = কয়টি জিনিস আছে।') },
        { id: 'nav-saved', re: /saved|সেভড/, s: S('HOME', ['nav-saved'], '**Saved** — হার্ট দেওয়া product-গুলো এখানে থাকে।') },
        { id: 'nav-orders', re: /my order|মাই অর্ডার|history|হিস্ট্রি|ইতিহাস/, s: S('HOME', ['nav-orders'], '**Orders** — আপনার সব অর্ডার, ট্র্যাকিং, Cancel ও Review এখানে।') },
        { id: 'support', re: /support বাটন|সাপোর্ট বাটন/, s: S('HOME', ['support'], '**Support বাটন** — WhatsApp-এ কথা বলা বা QC AI-কে প্রশ্ন করা যায়।') }
    ];
    const PAGES = [['CHECKOUT', /checkout|চেকআউট|চেক আউট/, 'Checkout'], ['CART', /cart|কার্ট|ঝুড়ি/, 'Cart'], ['SAVED', /saved|সেভ|পছন্দ|wishlist|হার্ট/, 'Saved'], ['ACCOUNT', /order|অর্ডার|account|অ্যাকাউন্ট|হিস্ট্রি|history/, 'My Orders'], ['HOME', /home|হোম|মূল পাতা|প্রথম পাতা|শপ|shop|দোকান|product|প্রোডাক্ট|পণ্য/, 'Home (Shop)']];
    const A = (label, o) => ({ label, ...o });
    const ASKS = { order: A('অর্ডার গাইড শুরু করুন', { tour: 'order' }), all: A('সব ফিচার ঘুরে দেখুন', { tour: 'all' }), wa: A('WhatsApp এ কথা বলুন', { wa: true }) };
    function localReply(raw, ctx) {
        const t = norm(raw), has = r => r.test(t), wa = ctx.waUrl;
        const m = (content, actions, extra) => ({ msg: { content, actions: (actions || []).filter(a => !a.wa || wa) }, ...extra });
        if (has(/^((hi|hello|hey|hlw)( |$)|হাই|হ্যালো|হেলো|আসসালামু|assalamu|সালাম|নমস্কার)/))
            return m('হ্যালো! আমি **QC AI**। কী জানতে চান? নিচের বাটনগুলো চেপে শুরু করতে পারেন।', [ASKS.order, ASKS.all, ASKS.wa]);
        if (has(/whatsapp|হোয়াটসঅ্যাপ|হোয়াটস অ্যাপ|হোয়াটসএপ|হোয়াটসআপ|মানুষের সাথে|কাস্টমার কেয়ার|সরাসরি কথা|কল করব|\bhuman\b|\bagent\b|যোগাযোগ|সাপোর্ট টিম|কথা বলতে চাই|কথা বলব/))
            return m(wa ? 'অবশ্যই! নিচের বাটন চাপলে সরাসরি আমাদের **WhatsApp**-এ চলে যাবেন।' : 'দুঃখিত, এখন WhatsApp যোগাযোগের নাম্বার দেওয়া নেই। আমি অর্ডার গাইড, পেজ খোলা ও বাটন চেনানোর কাজে সাহায্য করতে পারি।', [ASKS.wa, ASKS.order]);
        if (has(/(কিভাবে|কীভাবে|কি ভাবে|কী ভাবে|কেমনে|কেমন করে|\bhow\b|kivabe|kibhabe|kemne).*(অর্ডার|order|কিন|কেন|buy|purchase|কেনাকাটা|কেনা)|(অর্ডার|order).*(করব|করবো|করতে|করার|করি|নিয়ম|পদ্ধতি|দেব|দিব|দিতে|korbo|korte)|অর্ডার দেওয়া|কিনতে চাই|কিনব|কেনার নিয়ম|টিউটোরিয়াল|tutorial|শিখিয়ে|গাইড|guide|দেখিয়ে দাও/))
            return m('অর্ডার করা খুব সহজ — **৫টি ধাপ**: ১) Product খুঁজুন → ২) Product খুলুন → ৩) Cart-এ রাখুন → ৪) Checkout-এ নাম, ঠিকানা ও Payment দিন → ৫) Confirm Order চাপুন।\nনিচের বাটন চাপলে আমি প্রতিটা ধাপের জায়গা **মার্ক করে** দেখিয়ে দেব।', [ASKS.order, A('Payment গাইড', { tour: 'pay' })]);
        if (has(/ফিচার|feature|কি কি আছে|কী কী আছে|কি কি করা যায়|কী কী করা যায়|কি কি পারো|কী কী পারো|কোনটার কি|কোনটা কি|কোনটার কী|কোন বাটনের|কি কাজ করে|কী কাজ করে|সাইটটা কি|ওয়েবসাইট|পুরো সাইট|কোড|ঘুরিয়ে|\btour\b|what can you|what do you do/))
            return m('এই শপের মূল ফিচারগুলো:\n• **Search ও Category** — product খোঁজা\n• **Product কার্ড** — বিবরণ, দাম, ছাড়, Review\n• **হার্ট (Saved)** — পছন্দের product জমানো\n• **Cart ও Checkout** — কেনা, ঠিকানা, Delivery, Payment\n• **My Orders** — ট্র্যাকিং, Cancel, Review\n• **Support** — WhatsApp ও QC AI\n\n"সব ফিচার ঘুরে দেখুন" চাপলে আমি একটা একটা করে মার্ক করে বুঝিয়ে দেব। কোনো একটা চিনতে নিচের বাটনও চাপতে পারেন।', [ASKS.all, A('Search', { feat: 'search' }), A('Category', { feat: 'cats' }), A('হার্ট / Save', { feat: 'heart' }), A('Cart', { feat: 'nav-cart' }), A('Saved', { feat: 'nav-saved' }), A('My Orders', { feat: 'nav-orders' })]);
        if (has(/(আমার|my|মাই).*(অর্ডার|order)|অর্ডার.*(কোথায়|অবস্থা|স্ট্যাটাস|status|কতদূর|দেখব|দেখতে)|track|ট্র্যাক|order kothay/))
            return m('আপনার সব অর্ডার ও তার অবস্থা **My Orders** পেজে (নিচের "Orders" বাটন) live দেখা যায়: Pending → Confirmed → Shipped → Delivered।', [A('অর্ডার ট্র্যাকিং দেখিয়ে দাও', { tour: 'track' }), A('My Orders খুলুন', { go: 'ACCOUNT' })]);
        if (has(/কোথায়|কোনখানে|কোনটা|কোন টা|\bwhere\b|চিনিয়ে|মার্ক|দেখিয়ে|কি কাজ|কী কাজ/)) {
            const f = FEATS.find(x => x.re.test(t));
            if (f)
                return m(typeof f.s.text === 'function' ? f.s.text(ctx) : f.s.text, [A('মার্ক করে দেখাও', { step: f.id }), A('সব ফিচার ঘুরে দেখুন', { tour: 'all' })]);
        }
        const op = has(/খোল|খুল|যাও|যান|যেতে|নিয়ে চল|দেখাও|দেখান|\bopen\b|go to|goto|ওপেন/);
        if (op) {
            const pg = PAGES.find(p => p[1].test(t));
            if (pg)
                return m(pg[2] + ' পেজ খুলে দিচ্ছি।', [A('ধাপে ধাপে বুঝিয়ে দাও', { tour: { HOME: 'all', SAVED: 'all', ACCOUNT: 'track', CART: 'order', CHECKOUT: 'pay' }[pg[0]] })], { go: pg[0] });
        }
        if (has(/পেমেন্ট|payment|বিকাশ|bkash|নগদ|nagad|টাকা (পাঠ|দিব|দেব|কীভাবে|কিভাবে)|cash on|\bcod\b|ক্যাশ অন/))
            return m('Payment-এর ৩টি উপায়: **Cash on Delivery** (পণ্য হাতে পেয়ে টাকা), **bKash** ও **Nagad**। শেষ দুটিতে Checkout-এ নাম্বার দেখাবে — সেখানে টাকা পাঠিয়ে **Transaction ID** লিখতে হবে।', [A('Payment-এর জায়গা মার্ক করে দেখাও', { tour: 'pay' }), A('Checkout খুলুন', { go: 'CHECKOUT' })]);
        if (has(/ডেলিভারি|delivery|শিপিং|shipping|কুরিয়ার|courier|চার্জ|charge|ডেলিভারী/)) {
            const when = has(/কত দিন|কতদিন|কবে|কখন|সময়|how long|when/);
            return m('**Delivery Charge:** ঢাকার ভিতরে **' + taka(ctx.dfee.inside) + '**, ঢাকার বাইরে **' + taka(ctx.dfee.outside) + '**। Checkout-এ জেলা বাছলে নিজে থেকেই ঠিক হয়।' + (when ? '\nডেলিভারি কত দিনে পৌঁছাবে সেটা আমি নিশ্চিত করে বলতে পারছি না' + (wa ? ' — WhatsApp-এ জিজ্ঞেস করুন।' : '।') : ''), [A('Charge কোথায় মার্ক করে দেখাও', { step: 'zone' }), when ? ASKS.wa : null].filter(Boolean));
        }
        if (has(/cancel|ক্যান্সেল|ক্যানসেল|বাতিল/))
            return m('শুধু **Pending** অবস্থার অর্ডার নিজে cancel করা যায় (My Orders-এ "Order Cancel করুন")। Admin Confirm করে ফেললে আর cancel করা যায় না।', [A('Cancel বাটন মার্ক করে দেখাও', { tour: 'cancel' }), ASKS.wa]);
        if (has(/review|রিভিউ|রেটিং|rating|মতামত/))
            return m('অর্ডার **Delivered** হলে My Orders-এ **Review দিন** বাটন আসে — ১–৫ star ও লেখা দিতে পারবেন। Review product-এর পেজে সবাই দেখে।', [A('Review বাটন মার্ক করে দেখাও', { tour: 'review' })]);
        if (has(/return|রিটার্ন|ফেরত|refund|রিফান্ড|রিফাণ্ড|এক্সচেঞ্জ|exchange/))
            return m('Return/Refund-এর কোনো স্বয়ংক্রিয় বাটন নেই।' + (wa ? ' নিয়ম জানতে বা আবেদন করতে সরাসরি WhatsApp-এ জানান।' : ' নিয়ম জানতে দোকানের সাথে যোগাযোগ করুন।'), [ASKS.wa], { serverFirst: true });
        const f = FEATS.find(x => x.re.test(t));
        if (f)
            return m(typeof f.s.text === 'function' ? f.s.text(ctx) : f.s.text, [A('মার্ক করে দেখাও', { step: f.id }), A('সব ফিচার ঘুরে দেখুন', { tour: 'all' })]);
        return null;
    }
    const STOP = /^(খুঁজে|খুজে|দাও|দিন|দেখাও|চাই|আছে|কি|কী|কোনো|কোন|একটা|একটি|product|প্রোডাক্ট|পণ্য|আমাকে|আমার|please|show|find|me|a|the|for|want|need)$/;
    function localSearch(raw, products) {
        const toks = norm(raw).split(' ').filter(w => w.length > 1 && !STOP.test(w));
        if (!toks.length)
            return [];
        return products.map(p => { const hay = (p.name + ' ' + (p.category || '') + ' ' + (p.description || '')).toLowerCase(); return [toks.filter(w => hay.includes(w)).length, p]; }).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 3).map(x => x[1]);
    }
    function QCTour({ tour, api, onEnd }) {
        const [i, setI] = useState(0), [rect, setRect] = useState(null), [missed, setMissed] = useState(false);
        const st = tour.steps[i], last = i === tour.steps.length - 1;
        const stRef = useRef(st);
        stRef.current = st;
        useEffect(() => {
            setMissed(false);
            setRect(null);
            const a = api.current;
            if (st.page && a.page !== st.page)
                a.go(st.page);
        }, [i]);
        useEffect(() => {
            let raf, scrolled = false;
            const t0 = performance.now();
            const loop = () => {
                const els = stRef.current.sel.map(s => document.querySelector('[data-qc="' + s + '"]')).filter(Boolean);
                if (els.length) {
                    if (!scrolled) {
                        scrolled = true;
                        try {
                            els[0].scrollIntoView({ block: 'center', behavior: 'smooth' });
                        }
                        catch (e) { }
                    }
                    let x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9;
                    els.forEach(e => { const r = e.getBoundingClientRect(); x1 = Math.min(x1, r.left); y1 = Math.min(y1, r.top); x2 = Math.max(x2, r.right); y2 = Math.max(y2, r.bottom); });
                    const n = { x: Math.round(x1), y: Math.round(y1), w: Math.round(x2 - x1), h: Math.round(y2 - y1) };
                    setRect(p => p && p.x === n.x && p.y === n.y && p.w === n.w && p.h === n.h ? p : n);
                }
                else {
                    setRect(p => p ? null : p);
                    if (performance.now() - t0 > 1800)
                        setMissed(true);
                }
                raf = requestAnimationFrame(loop);
            };
            raf = requestAnimationFrame(loop);
            return () => cancelAnimationFrame(raf);
        }, [i]);
        useEffect(() => { const k = e => { if (e.key === 'Escape')
            onEnd(false); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
        const c = api.current, txt = typeof st.text === 'function' ? st.text(c) : st.text;
        const dockTop = rect && rect.y + rect.h / 2 > window.innerHeight / 2;
        return React.createElement(React.Fragment, null,
            React.createElement("div", { className: "qc-block", onClick: e => e.stopPropagation() }),
            rect ? React.createElement("div", { className: "qc-spot", style: { left: rect.x - 6, top: rect.y - 6, width: rect.w + 12, height: rect.h + 12 } },
                React.createElement("span", { className: "qc-tag" }, "\u098F\u0996\u09BE\u09A8\u09C7")) : React.createElement("div", { className: "qc-dim" }),
            React.createElement("div", { className: 'qc-tip ' + (dockTop ? 'top' : 'bot'), role: "dialog", "aria-label": "QC AI \u0997\u09BE\u0987\u09A1" },
                React.createElement("div", { className: "flex items-center gap-2 mb-1.5" },
                    React.createElement("span", { className: "ai-logo", style: { width: 24, height: 24, background: 'none' } },
                        React.createElement(QCLogo, { s: 24 })),
                    React.createElement("b", { className: "text-[11px] text-violet-700" },
                        "QC AI \u00B7 ",
                        tour.title),
                    React.createElement("span", { className: "ml-auto text-[11px] text-slate-400 font-bold" },
                        i + 1,
                        "/",
                        tour.steps.length)),
                React.createElement("p", { className: "qc-txt" },
                    fmtMsg(txt),
                    missed && !rect && st.miss && React.createElement("span", { className: "block mt-2 text-amber-700 bg-amber-50 rounded-lg p-2 text-xs" }, fmtMsg(st.miss))),
                React.createElement("div", { className: "qc-bar" },
                    React.createElement("i", { style: { width: ((i + 1) / tour.steps.length * 100) + '%' } })),
                React.createElement("div", { className: "flex gap-2 mt-2.5" },
                    React.createElement("button", { onClick: () => onEnd(false), className: "px-3 py-2 rounded-xl text-xs font-bold text-slate-500 bg-slate-100" }, "\u09AC\u09A8\u09CD\u09A7"),
                    React.createElement("button", { disabled: i === 0, onClick: () => setI(i - 1), className: "px-3 py-2 rounded-xl text-xs font-bold text-violet-700 bg-violet-50 disabled:opacity-40" }, "\u2190 \u0986\u0997\u09C7"),
                    React.createElement("button", { onClick: () => last ? onEnd(true) : setI(i + 1), className: "btn-p flex-1 py-2 text-xs" }, last ? 'শেষ করুন ✓' : 'পরের ধাপ →'))));
    }
    function QCSupport({ uid, products, api, support, show }) {
        const pub = useQ('aiSettings/public'), chats = useQ(uid ? 'aiChats/' + uid : null) || {};
        const [menu, setMenu] = useState(false), [open, setOpen] = useState(false), [tour, setTour] = useState(null), [loc, setLoc] = useState([]);
        const [cid, setCid] = useState(null), [hist, setHist] = useState(false), [pending, setPending] = useState([]), [busy, setBusy] = useState(false), [text, setText] = useState('');
        const end = useRef(null), off = useRef(0);
        useEffect(() => { const r = db.ref('.info/serverTimeOffset'), f = r.on('value', s => { off.current = s.val() || 0; }); return () => r.off('value', f); }, []);
        const now = () => Date.now() + off.current;
        const sp = support || {}, waUrl = sp.waEnabled !== false ? waLink(sp.whatsapp, sp.waMsg || 'হ্যালো Queens Collection, আমার একটু সাহায্য দরকার।') : '';
        const aiOn = sp.aiEnabled !== false, serverOn = !!pub && pub.enabled === true && !pub.maintenance;
        const dbm = cid && chats[cid] ? Object.values(chats[cid].messages || {}).sort((a, b) => a.ts - b.ts) : [];
        const all = [...dbm, ...loc, ...pending].sort((a, b) => (a.ts || 0) - (b.ts || 0));
        useEffect(() => { if (end.current)
            end.current.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [all.length, busy, open]);
        useEffect(() => { const k = e => { if (e.key === 'Escape' && open && !tour)
            setOpen(false); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [open, tour]);
        const byId = Object.fromEntries(products.map(p => [p.id, p]));
        const mobile = () => window.innerWidth <= 640;
        const newChat = () => { setCid(null); setPending([]); setLoc([]); setHist(false); };
        const bot = (o) => setLoc(l => [...l, { role: 'assistant', local: true, ts: now(), ...o }]);
        const startTour = t => { setOpen(false); setMenu(false); setTour(t); };
        const endTour = done => { setTour(null); setOpen(true); if (done)
            bot({ content: 'গাইড শেষ! আর কিছু জানতে চাইলে লিখুন বা নিচের বাটন চাপুন।', actions: [ASKS.all, ASKS.order, ...(waUrl ? [ASKS.wa] : [])].filter(a => !a.tour || a.tour !== tour.__id) }); };
        const begin = id => { const t = TOURS[id]; if (t)
            startTour({ ...t, __id: id }); };
        const act = a => {
            if (a.tour)
                return begin(a.tour);
            if (a.step || a.feat) {
                const f = FEATS.find(x => x.id === (a.step || a.feat));
                if (f)
                    startTour({ title: 'মার্ক করে দেখাচ্ছি', steps: [f.s], __id: 'feat' });
                return;
            }
            if (a.go) {
                api.current.go(a.go);
                if (mobile())
                    setOpen(false);
                return;
            }
            if (a.ask)
                return send(a.ask);
        };
        const send = async (t) => {
            t = (typeof t === 'string' ? t : text).trim();
            if (!t || busy)
                return;
            setText('');
            const ctx = { dfee: api.current.dfee, waUrl }, um = { role: 'user', content: t, ts: now() }, r = localReply(t, ctx);
            if (r && !(r.serverFirst && serverOn)) {
                setLoc(l => [...l, um, { role: 'assistant', local: true, ts: um.ts + 1, ...r.msg }]);
                if (r.go) {
                    api.current.go(r.go);
                    if (mobile())
                        setOpen(false);
                }
                return;
            }
            if (serverOn) {
                setPending([um]);
                setBusy(true);
                try {
                    const res = await firebase.app().functions('asia-southeast1').httpsCallable('aiChat', { timeout: 85000 })({ conversationId: cid, message: t });
                    setCid(res.data.conversationId);
                    setPending([]);
                }
                catch (e) {
                    setPending(p => [...p, { role: 'error', content: /[ঀ-৿]/.test(e.message || '') ? e.message : 'দুঃখিত, এখন উত্তর দেওয়া যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।', ts: now() + 1 }]);
                }
                setBusy(false);
                return;
            }
            const found = localSearch(t, products);
            if (found.length)
                setLoc(l => [...l, um, { role: 'assistant', local: true, ts: um.ts + 1, content: 'এই product গুলো পেয়েছি:', products: found.map(p => p.id), actions: [] }]);
            else
                setLoc(l => [...l, um, { role: 'assistant', local: true, ts: um.ts + 1, content: 'দুঃখিত, এই প্রশ্নের উত্তর আমার কাছে নেই। আমি অর্ডারের গাইড, পেজ খুলে দেওয়া আর বাটন চিনিয়ে দেওয়ার কাজ ভালো পারি।' + (waUrl ? ' চাইলে সরাসরি WhatsApp-এ মানুষের সাথে কথা বলুন।' : ''), actions: [ASKS.order, ASKS.all, ...(waUrl ? [ASKS.wa] : [])] }]);
        };
        const copy = t => navigator.clipboard ? navigator.clipboard.writeText(t).then(() => show('কপি হয়েছে'), () => show('কপি করা যায়নি', true)) : show('কপি করা যায়নি', true);
        const rename = async (c) => { const n = await qcPrompt('চ্যাটের নতুন নাম দিন', chats[c].title || '', { heading: 'নাম বদলান', ok: 'Save', pill: null }); if (n && n.trim())
            R('aiChats/' + uid + '/' + c + '/title').set(n.trim().slice(0, 60)).catch(() => show('নাম বদলানো যায়নি', true)); };
        const del = async (c) => { if (await qcConfirm('এই চ্যাট মুছে ফেলা হবে।', { heading: chats[c].title || 'চ্যাট', ok: 'মুছুন' })) {
            R('aiChats/' + uid + '/' + c).remove().catch(() => show('মুছা যায়নি', true));
            if (c === cid)
                newChat();
        } };
        const openWa = () => { setMenu(false); window.open(waUrl, '_blank', 'noopener'); };
        const openAi = () => { setMenu(false); setOpen(true); };
        const opts = [waUrl && 'wa', aiOn && 'ai'].filter(Boolean);
        const fab = opts.length === 0 ? null : React.createElement("button", { "data-qc": "support", onClick: () => opts.length === 1 ? (opts[0] === 'wa' ? openWa() : openAi()) : setMenu(!menu), className: 'sp-fab ' + (menu ? 'on' : ''), "aria-label": "Support", title: "Support" },
            React.createElement(Icon, { n: menu ? 'x' : 'message', s: 26 }));
        if (tour)
            return React.createElement(React.Fragment, null,
                React.createElement(QCTour, { tour: tour, api: api, onEnd: endTour }),
                fab);
        if (!open)
            return opts.length === 0 ? null : React.createElement(React.Fragment, null,
                menu && opts.length > 1 && React.createElement("div", { className: "sp-scrim", onClick: () => setMenu(false) }),
                menu && opts.length > 1 && React.createElement("div", { className: "sp-dial" },
                    opts.includes('ai') && React.createElement("button", { className: "sp-item ai", onClick: openAi, style: { animationDelay: '.05s' } },
                        React.createElement("span", { className: "ic", style: { background: 'none' } },
                            React.createElement(QCLogo, { s: 42 })),
                        React.createElement("span", { className: "text-left leading-tight" },
                            React.createElement("b", { className: "block" }, "QC AI"),
                            React.createElement("small", null, "\u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0997\u09BE\u0987\u09A1 \u00B7 \u09AA\u09C7\u099C \u0996\u09CB\u09B2\u09BE \u00B7 \u09AE\u09BE\u09B0\u09CD\u0995 \u0995\u09B0\u09BE"))),
                    opts.includes('wa') && React.createElement("a", { className: "sp-item wa", href: waUrl, target: "_blank", rel: "noopener noreferrer", onClick: () => setMenu(false) },
                        React.createElement("span", { className: "ic" },
                            React.createElement(WaLogo, { s: 26 })),
                        React.createElement("span", { className: "text-left leading-tight" },
                            React.createElement("b", { className: "block" }, "WhatsApp"),
                            React.createElement("small", null, "\u09B8\u09B0\u09BE\u09B8\u09B0\u09BF \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u099A\u09CD\u09AF\u09BE\u099F")))),
                fab);
        const list = Object.entries(chats).sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));
        return React.createElement("div", { className: "ai-panel" },
            React.createElement("div", { className: "ai-head" },
                React.createElement("span", { className: "ai-logo", style: { background: 'none' } },
                    React.createElement(QCLogo, { s: 32 })),
                React.createElement("div", { className: "flex-1 min-w-0" },
                    React.createElement("b", { className: "block text-sm" }, "QC AI"),
                    React.createElement("span", { className: "text-[10px] opacity-80" }, pub && pub.maintenance ? 'রক্ষণাবেক্ষণ চলছে' : '● অনলাইন · Queens Collection এর সহকারী')),
                waUrl && React.createElement("a", { className: "ai-ib", title: "WhatsApp", href: waUrl, target: "_blank", rel: "noopener noreferrer", style: { background: '#25d366' } },
                    React.createElement(WaLogo, { s: 20 })),
                serverOn && React.createElement("button", { className: "ai-ib", title: "\u099A\u09CD\u09AF\u09BE\u099F \u0987\u09A4\u09BF\u09B9\u09BE\u09B8", onClick: () => setHist(!hist) },
                    React.createElement(Icon, { n: "menu", s: 16 })),
                React.createElement("button", { className: "ai-ib", title: "\u09A8\u09A4\u09C1\u09A8 \u099A\u09CD\u09AF\u09BE\u099F", onClick: newChat }, "\uFF0B"),
                React.createElement("button", { className: "ai-ib", title: "Minimize", onClick: () => setOpen(false) }, "\u2013"),
                React.createElement("button", { className: "ai-ib", title: "Close", onClick: () => { setOpen(false); newChat(); } },
                    React.createElement(Icon, { n: "x", s: 16 }))),
            hist && React.createElement("div", { className: "ai-hist" },
                React.createElement("button", { onClick: newChat, className: "btn-p w-full py-2 text-xs mb-3" }, "\uFF0B \u09A8\u09A4\u09C1\u09A8 \u099A\u09CD\u09AF\u09BE\u099F"),
                list.length === 0 && React.createElement("p", { className: "text-xs text-slate-400 text-center py-6" }, "\u098F\u0996\u09A8\u09CB \u0995\u09CB\u09A8\u09CB \u099A\u09CD\u09AF\u09BE\u099F \u09A8\u09C7\u0987"),
                list.map(([c, v]) => React.createElement("div", { key: c, className: 'flex items-center gap-2 p-2.5 rounded-xl mb-1.5 border ' + (c === cid ? 'bg-violet-50 border-violet-200' : 'border-slate-100') },
                    React.createElement("div", { onClick: () => { setCid(c); setPending([]); setLoc([]); setHist(false); }, className: "flex-1 min-w-0 cursor-pointer" },
                        React.createElement("b", { className: "block text-xs truncate" }, v.title || 'চ্যাট'),
                        React.createElement("span", { className: "text-[10px] text-slate-400" }, v.updatedAt ? new Date(v.updatedAt).toLocaleString() : '')),
                    React.createElement("button", { onClick: () => rename(c), className: "text-slate-500", "aria-label": "Rename" },
                        React.createElement(Icon, { n: "edit", s: 15 })),
                    React.createElement("button", { onClick: () => del(c), className: "text-slate-500", "aria-label": "Delete" },
                        React.createElement(Icon, { n: "trash", s: 15 }))))),
            React.createElement("div", { className: "ai-body" },
                React.createElement("div", { className: "ai-m bot" }, fmtMsg((pub && pub.welcome) || WELCOME)),
                all.length === 0 && React.createElement("div", { className: "flex flex-wrap gap-2" }, SUGG.filter(q => waUrl || !/WhatsApp/.test(q)).map(q => React.createElement("button", { key: q, onClick: () => send(q), className: "ai-chip" }, q))),
                all.map((m, i) => m.role === 'error' ? React.createElement("div", { key: i, className: "ai-m err" }, m.content) : React.createElement("div", { key: i, className: 'ai-m ' + (m.role === 'user' ? 'me' : 'bot') },
                    m.role === 'user' ? m.content : fmtMsg(m.content),
                    m.role === 'assistant' && toList(m.products).map(id => byId[id]).filter(Boolean).map(p => React.createElement("div", { key: p.id, className: "ai-pc" },
                        React.createElement("img", { loading: "lazy", decoding: "async", src: p.image, className: "w-14 h-14 rounded-xl object-cover bg-slate-100" }),
                        React.createElement("div", { className: "flex-1 min-w-0" },
                            React.createElement("b", { className: "block text-xs truncate text-slate-800" }, p.name),
                            React.createElement("span", { className: "text-xs text-slate-700" },
                                taka(price(p)),
                                " \u00B7 ",
                                p.stock > 0 ? React.createElement("span", { className: "text-emerald-600" }, "\u09B8\u09CD\u099F\u0995\u09C7 \u0986\u099B\u09C7") : React.createElement("span", { className: "text-red-500" }, "Stock \u09B6\u09C7\u09B7"))),
                        React.createElement("button", { onClick: () => { api.current.view(p.id); if (mobile())
                                setOpen(false); }, className: "btn-p px-3 py-1.5 text-[11px]" }, "View Product"))),
                    m.role === 'assistant' && toList(m.actions).length > 0 && React.createElement("div", { className: "flex flex-wrap gap-2 mt-2.5" }, toList(m.actions).map((a, k) => a.wa ? (waUrl && React.createElement("a", { key: k, href: waUrl, target: "_blank", rel: "noopener noreferrer", className: "ai-act wa" },
                        React.createElement(Icon, { n: "phone", s: 13 }),
                        " ",
                        a.label)) : React.createElement("button", { key: k, onClick: () => act(a), className: "ai-act" }, a.label))),
                    React.createElement("div", { className: "ai-ts" },
                        React.createElement("span", null, hhmm(m.ts)),
                        m.role === 'assistant' && React.createElement("button", { onClick: () => copy(m.content), className: "inline-flex items-center gap-1" },
                            React.createElement(Icon, { n: "copy", s: 12 }),
                            " Copy")))),
                busy && React.createElement("div", { className: "ai-m bot" },
                    React.createElement("div", { className: "ai-typing" },
                        React.createElement("i", null),
                        React.createElement("i", null),
                        React.createElement("i", null)),
                    React.createElement("span", { className: "text-[10px] opacity-60" }, "QC AI \u09AD\u09BE\u09AC\u099B\u09C7...")),
                React.createElement("div", { ref: end })),
            React.createElement("div", { className: "ai-foot" },
                React.createElement("input", { value: text, maxLength: 1000, disabled: busy, onChange: e => setText(e.target.value), onKeyDown: e => e.key === 'Enter' && send(), placeholder: "\u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09B2\u09BF\u0996\u09C1\u09A8...", className: "flex-1 p-2.5 text-sm" }),
                React.createElement("button", { onClick: () => send(), disabled: busy || !text.trim(), className: "btn-p px-4 text-sm", "aria-label": "Send" },
                    React.createElement(Icon, { n: "send", s: 17 }))));
    }
    window.QCSupport = QCSupport;
})();
