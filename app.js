const supabaseClient = window.supabase.createClient(
  "https://gotvmxuigbblvhznuuhr.supabase.co",
  "sb_publishable_T_HjT-Lzz5GFmiKZGF2R4A_-A2x64Tl"
);
const $ = s => document.querySelector(s);
const getLang = () => localStorage.getItem("lavera_lang") || "uk";
const getCurrency = () => localStorage.getItem("lavera_currency") || STORE.defaultCurrency;
const money = gbp => getCurrency()==="UAH" ? `${Math.round(gbp*STORE.gbpToUah).toLocaleString("uk-UA")} ₴` : `£${gbp.toFixed(2)}`;
const tr = (uk,en) => getLang()==="uk" ? uk : en;
const productName = p => typeof p.name === "string" ? p.name : (p.name[getLang()] || p.name.uk || "");
const productDesc = p => typeof p.description === "string" ? p.description : (p.description[getLang()] || p.description.uk || "");
const productImages = p => (Array.isArray(p.images) && p.images.length ? p.images : (p.image ? [p.image] : [])).filter(Boolean);
const imageHTML = (p, cls="") => `<div class="${cls}">${p.image ? `<img src="${p.image}" alt="${productName(p)}" onerror="this.style.display='none';this.parentElement.innerHTML='<div class=&quot;image-placeholder&quot;>LAVÉRA</div>'">` : '<div class="image-placeholder">LAVÉRA</div>'}</div>`;
function cart(){return JSON.parse(localStorage.getItem("lavera_cart")||"[]")}
function saveCart(c){localStorage.setItem("lavera_cart",JSON.stringify(c));updateCartCount()}
function updateCartCount(){const el=$("#cartCount");if(el)el.textContent=cart().reduce((n,x)=>n+x.qty,0)}
function addToCart(id,qty=1){let c=cart(),item=c.find(x=>x.id===id);if(item)item.qty+=qty;else c.push({id,qty});saveCart(c);alert(tr("Товар додано до кошика!","Added to your basket!"))}
function header(){const l=getLang();return `<header class="site-header"><div class="topbar"><a class="brand" href="index.html">${STORE.name}</a><button class="menu-toggle" id="menuToggle" aria-label="Menu">☰</button><nav class="nav" id="mainNav"><a href="index.html">${tr("Головна","Home")}</a><a href="catalog.html">${tr("Каталог","Shop")}</a><a href="about.html">${tr("Про нас","About")}</a><a href="contacts.html">${tr("Контакти","Contact")}</a><a href="account.html">${tr("Кабінет","Account")}</a><a href="admin.html">${tr("Адмінпанель","Admin")}</a></nav><div class="tools"><select id="langSelect" aria-label="Language"><option value="uk" ${l==="uk"?"selected":""}>UA</option><option value="en" ${l==="en"?"selected":""}>EN</option></select><select id="currencySelect" aria-label="Currency"><option value="GBP" ${getCurrency()==="GBP"?"selected":""}>£ GBP</option><option value="UAH" ${getCurrency()==="UAH"?"selected":""}>₴ UAH</option></select><a class="cart-link" href="cart.html">♡ ${tr("Кошик","Basket")} (<span id="cartCount">0</span>)</a></div></div></header>`}
function footer(){return `<footer class="site-footer"><div class="footer-inner"><div><a class="brand" href="index.html">${STORE.name}</a><p>© ${new Date().getFullYear()} ${STORE.name}. ${tr("Усі права захищені.","All rights reserved.")}</p></div><div class="footer-links"><a href="about.html">${tr("Про нас","About")}</a><a href="contacts.html">${tr("Контакти","Contact")}</a><a href="catalog.html">${tr("Каталог","Shop")}</a></div><p>${STORE.email}<br>${STORE.phone}</p></div></footer>`}
function card(p){const first=productImages(p)[0]||p.image;return `<article class="product-card">${p.badge?`<span class="badge">${p.badge[getLang()]||p.badge.uk||""}</span>`:""}<a href="product.html?id=${encodeURIComponent(p.id)}" class="product-image">${first?`<img src="${escapeHTML(first)}" alt="${escapeHTML(productName(p))}" onerror="this.outerHTML='<div class=&quot;image-placeholder&quot;>LAVÉRA</div>'">`:'<div class="image-placeholder">LAVÉRA</div>'}</a><div class="product-info"><a href="product.html?id=${encodeURIComponent(p.id)}"><h3>${escapeHTML(productName(p))}</h3></a><div class="price">${money(p.priceGBP)}</div><div class="card-bottom"><a class="text-link" href="product.html?id=${encodeURIComponent(p.id)}">${tr("Детальніше →","View details →")}</a><button class="mini-btn" onclick="addToCart('${p.id}')">${tr("До кошика +","Add +")}</button></div></div></article>`}
function renderHome(){const f=$("#featuredProducts");if(f)f.innerHTML=PRODUCTS.slice(0,3).map(card).join("");const r=$("#homeReviews");if(r)r.innerHTML=REVIEWS.map(x=>`<article class="review-card"><div class="stars">${"★".repeat(x.rating)}</div><p>“${x.text[getLang()]}”</p><strong>${x.name}</strong></article>`).join("")}
function renderCatalog(){const target=$("#catalogProducts");if(!target)return;const draw=()=>{let arr=[...PRODUCTS],cat=$("#categoryFilter").value,sort=$("#sortFilter").value;if(cat!=="all")arr=arr.filter(p=>p.category===cat);if(sort==="low")arr.sort((a,b)=>a.priceGBP-b.priceGBP);if(sort==="high")arr.sort((a,b)=>b.priceGBP-a.priceGBP);target.innerHTML=arr.length?arr.map(card).join(""):`<div class="empty">${tr("У цій категорії поки немає товарів.","No products in this category yet.")}</div>`};$("#categoryFilter").onchange=draw;$("#sortFilter").onchange=draw;draw()}
function renderProduct(){
 const root=$("#productPage");if(!root)return;
 const p=PRODUCTS.find(x=>x.id===new URLSearchParams(location.search).get("id"));
 if(!p){root.innerHTML=`<div class="empty">${tr("Товар не знайдено.","Product not found.")}<p><a class="btn" href="catalog.html">${tr("До каталогу","Back to shop")}</a></p></div>`;return}
 const key="lavera_reviews_"+p.id,reviews=JSON.parse(localStorage.getItem(key)||"[]"),imgs=productImages(p);
 const gallery=imgs.length?imgs.map((src,i)=>`<button class="gallery-thumb ${i===0?"active":""}" type="button" data-gallery-index="${i}" aria-label="Photo ${i+1}"><img src="${escapeHTML(src)}" alt="${productName(p)} photo ${i+1}" onerror="this.parentElement.style.display='none'"></button>`).join(""):"";
 root.innerHTML=`<div class="product-detail"><div><div class="detail-photo" id="mainProductPhoto">${imgs[0]?`<img src="${escapeHTML(imgs[0])}" alt="${escapeHTML(productName(p))}">`:'<div class="image-placeholder">LAVÉRA</div>'}</div>${imgs.length>1?`<div class="gallery-thumbs">${gallery}</div>`:""}</div><div class="detail-copy"><span class="eyebrow">${tr("КОЛЕКЦІЯ LAVÉRA","LAVÉRA COLLECTION")}</span><h1>${escapeHTML(productName(p))}</h1><div class="price">${money(p.priceGBP)}</div><p>${escapeHTML(productDesc(p))}</p>${p.features?.length?`<h3>${tr("Характеристики","Features")}</h3><ul>${p.features.map(x=>`<li>${escapeHTML(x)}</li>`).join("")}</ul>`:""}<p>${tr("Категорія:","Category:")} ${tr(({bags:"Сумочки",backpacks:"Рюкзаки",wallets:"Гаманці",accessories:"Аксесуари"})[p.category]||p.category,({bags:"Handbags",backpacks:"Backpacks",wallets:"Wallets",accessories:"Accessories"})[p.category]||p.category)}</p><label>${tr("Кількість","Quantity")} <input id="detailQty" class="qty" type="number" min="1" max="20" value="1"></label><button class="btn" id="detailAdd">${tr("Додати до кошика","Add to basket")}</button></div></div><section class="reviews-area"><h2>${tr("Відгуки та коментарі","Reviews & comments")}</h2><div id="productReviews">${reviews.map(x=>`<div class="review-card"><strong>${escapeHTML(x.name)}</strong><div class="stars">${"★".repeat(x.rating)}</div><p>${escapeHTML(x.text)}</p></div>`).join("")}</div><form id="reviewForm" class="review-form"><h3>${tr("Залишити відгук","Leave a review")}</h3><input name="name" required placeholder="${tr("Твоє ім’я","Your name")}"><select name="rating"><option value="5">★★★★★</option><option value="4">★★★★</option><option value="3">★★★</option><option value="2">★★</option><option value="1">★</option></select><textarea name="text" rows="3" required placeholder="${tr("Напиши свій відгук...","Write your review...")}"></textarea><button class="btn">${tr("Опублікувати","Post review")}</button><p class="small-note">${tr("У демо-версії відгуки зберігаються в цьому браузері.","In this demo, reviews are saved in this browser.")}</p></form></section>`;
 root.querySelectorAll("[data-gallery-index]").forEach(btn=>btn.onclick=()=>{const i=Number(btn.dataset.galleryIndex);$("#mainProductPhoto").innerHTML=`<img src="${escapeHTML(imgs[i])}" alt="${escapeHTML(productName(p))}" onerror="this.outerHTML='<div class=\"image-placeholder\">LAVÉRA</div>'">`;root.querySelectorAll(".gallery-thumb").forEach(x=>x.classList.toggle("active",x===btn))});
 $("#detailAdd").onclick=()=>addToCart(p.id,Math.max(1,Math.min(20,Number($("#detailQty").value)||1)));
 $("#reviewForm").onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);reviews.push({name:d.get("name"),text:d.get("text"),rating:Number(d.get("rating"))});localStorage.setItem(key,JSON.stringify(reviews));renderProduct()}
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderCart(){const root=$("#cartContent");if(!root)return;const c=cart();if(!c.length){root.innerHTML=`<div class="empty">${tr("Твій кошик поки порожній.","Your basket is empty.")}<p><a class="btn" href="catalog.html">${tr("Перейти до каталогу","Browse products")}</a></p></div>`;return}let total=0;root.innerHTML=c.map(x=>{const p=PRODUCTS.find(y=>y.id===x.id);if(!p)return"";total+=p.priceGBP*x.qty;return `<div class="cart-row"><div class="cart-thumb">${productImages(p)[0]?`<img src="${productImages(p)[0]}" onerror="this.style.display='none'">`:""}</div><div><h3>${productName(p)}</h3><span class="price">${money(p.priceGBP)}</span></div><input aria-label="Quantity" type="number" min="1" max="20" value="${x.qty}" onchange="changeQty('${p.id}',this.value)"><button class="mini-btn remove" onclick="removeItem('${p.id}')">${tr("Видалити","Remove")}</button></div>`}).join("")+`<div class="cart-total"><span>${tr("Разом:","Total:")}</span><strong>${money(total)}</strong><a class="btn" href="checkout.html">${tr("Оформити замовлення","Checkout")}</a></div>`}
function changeQty(id,q){let c=cart();let x=c.find(y=>y.id===id);if(x)x.qty=Math.max(1,Math.min(20,Number(q)||1));saveCart(c);renderCart()}
function removeItem(id){saveCart(cart().filter(x=>x.id!==id));renderCart()}

function renderCheckout(){
 const summary=$("#checkoutSummary");
 if(!summary)return;

 const c=cart();

 if(!c.length){
  summary.innerHTML=`<div class="empty">
   ${tr("Кошик порожній. Спочатку додай товар.","Your basket is empty. Add a product first.")}
   <p><a href="catalog.html" class="btn">${tr("До каталогу","Shop now")}</a></p>
  </div>`;
  $("#orderForm").style.display="none";
  return;
 }

 let total=0;

 summary.innerHTML=`<div class="notice">
  ${c.map(x=>{
   const p=PRODUCTS.find(y=>y.id===x.id);
   if(!p)return "";
   total+=p.priceGBP*x.qty;
   return `${productName(p)} × ${x.qty}`;
  }).join("<br>")}
  <hr>
  <strong>${tr("Разом:","Total:")} ${money(total)}</strong>
 </div>`;

 $("#orderForm").onsubmit=async e=>{
  e.preventDefault();

  const form=e.target;
  const button=form.querySelector('[type="submit"]');
  const data=Object.fromEntries(new FormData(form));

  if(!window.supabase || !supabaseClient){
   alert("Помилка підключення Supabase. Перевір файли підключення.");
   return;
  }

  button.disabled=true;
  button.textContent=tr("Надсилання...","Sending...");



  const orderData={
  
   customer_name:data.name,
   customer_email:data.email,
   customer_phone:data.phone,
   delivery_address:data.address,
   delivery_service:data.delivery,
   delivery_method:data.delivery,
   customer_comment:data.comment || "",
   items:c.map(x=>{
    const p=PRODUCTS.find(y=>y.id===x.id);
    return {
     id:x.id,
     product_name:productName(p),
     quantity:x.qty,
     priceGBP:p.priceGBP
    };
   }).filter(x=>x.id),
   total_amount:Number(total.toFixed(2)),
   payment_status:"pending",
   order_status:"new"
  };

const {data: orderNumber, error}=await supabaseClient
  .rpc("create_order", {
    order_data: orderData
  });

if(error){
    console.error("Supabase order error:", error);
    alert("Помилка Supabase: " + error.message);
    button.disabled = false;
    button.textContent = tr("Підтвердити замовлення","Place order");
    return;
}

  saveCart([]);
  form.style.display="none";

  $("#orderResult").innerHTML=`
   <div class="notice">
    <h2>${tr("Дякуємо за замовлення!","Thank you for your order!")}</h2>
    <p>${tr("Номер замовлення:","Order number:")}
  <strong>${orderNumber}</strong></p>
    <p>${tr("Замовлення успішно надіслано!","Your order was successfully submitted!")}</p>
   </div>`;
 };
}


function renderAccount() {
  const registerForm = $("#registerForm");
  const loginForm = $("#loginForm");
  const resetForm = $("#passwordResetForm");
  const result = $("#accountResult");
  const forgotButton = $("#forgotPassword");

  if (!registerForm || !loginForm || !resetForm || !result) return;

  const showMessage = message => {
    result.textContent = message;
  };

  const showProfile = user => {
    registerForm.style.display = "none";
    loginForm.style.display = "none";
    resetForm.hidden = true;
    forgotButton.style.display = "none";

    result.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "Вітаємо, " +
      (user.user_metadata?.full_name || user.email) + "!";

    const email = document.createElement("p");
    email.textContent = "Email: " + user.email;

    const logout = document.createElement("button");
    logout.type = "button";
    logout.className = "btn full";
    logout.textContent = "Вийти з акаунта";

    logout.onclick = async () => {
      const { error } = await supabaseClient.auth.signOut();

      if (error) {
        showMessage(error.message);
      } else {
        location.reload();
      }
    };

    result.append(heading, email, logout);
  };

  registerForm.onsubmit = async e => {
    e.preventDefault();

    const d = Object.fromEntries(new FormData(registerForm));

    if (d.password !== d.confirmPassword) {
      showMessage("Паролі не збігаються.");
      return;
    }

    const { data, error } = await supabaseClient.auth.signUp({
      email: d.email.trim(),
      password: d.password,
      options: {
        data: { full_name: d.name.trim() }
      }
    });

    if (error) {
      showMessage("Помилка реєстрації: " + error.message);
      return;
    }

    registerForm.reset();

    if (data.session) {
      showProfile(data.user);
    } else {
      showMessage("Реєстрацію створено. Якщо потрібно, підтвердь email.");
    }
  };

  loginForm.onsubmit = async e => {
    e.preventDefault();

    const d = Object.fromEntries(new FormData(loginForm));

    const { data, error } =
      await supabaseClient.auth.signInWithPassword({
        email: d.email.trim(),
        password: d.password
      });

    if (error) {
      showMessage("Помилка входу: " + error.message);
      return;
    }

    showProfile(data.user);
  };

  forgotButton.onclick = async () => {
    const email = loginForm.elements.email.value.trim();

    if (!email) {
      showMessage("Спочатку введи свій email у формі входу.");
      loginForm.elements.email.focus();
      return;
    }

    forgotButton.disabled = true;
    showMessage("Надсилаємо лист...");

    const { error } =
      await supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + window.location.pathname
      });

    forgotButton.disabled = false;

    if (error) {
      showMessage("Помилка: " + error.message);
      return;
    }

    showMessage(
      "Якщо акаунт із цією адресою існує, на нього надіслано лист для відновлення пароля. Перевір також папку Спам."
    );
  };

  resetForm.onsubmit = async e => {
    e.preventDefault();

    const d = Object.fromEntries(new FormData(resetForm));

    if (d.newPassword !== d.confirmNewPassword) {
      showMessage("Паролі не збігаються.");
      return;
    }

    const { data, error } =
      await supabaseClient.auth.updateUser({
        password: d.newPassword
      });

    if (error) {
      showMessage("Не вдалося змінити пароль: " + error.message);
      return;
    }

    resetForm.reset();
    resetForm.hidden = true;
    showMessage("Пароль успішно змінено!");
    showProfile(data.user);
  };

  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") {
      registerForm.style.display = "none";
      loginForm.style.display = "none";
      forgotButton.style.display = "none";
      resetForm.hidden = false;
      showMessage("Введи новий пароль.");
    }
  });

  supabaseClient.auth.getSession().then(({ data, error }) => {
    if (error) {
      showMessage(error.message);
      return;
    }

    if (data.session) {
      showProfile(data.session.user);
    }
  });
}


  if (!registerForm || !loginForm || !result) return;

  if (!supabaseClient) {
    result.textContent = "Помилка підключення Supabase.";
    return;
  }

  const showMessage = (message) => {
    result.innerHTML = "";
    const p = document.createElement("p");
    p.className = "notice";
    p.textContent = message;
    result.appendChild(p);
  };

  const showProfile = (user) => {
    registerForm.style.display = "none";
    loginForm.style.display = "none";

    const name =
      user.user_metadata?.full_name ||
      user.email ||
      "Покупець";

    result.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = `Вітаємо, ${name}!`;

    const email = document.createElement("p");
    email.textContent = `Email: ${user.email}`;

    const logout = document.createElement("button");
    logout.type = "button";
    logout.className = "btn full";
    logout.textContent = "Вийти з акаунта";

    logout.onclick = async () => {
      logout.disabled = true;

      const { error } = await supabaseClient.auth.signOut();

      if (error) {
        showMessage(error.message);
        logout.disabled = false;
        return;
      }

      location.reload();
    };

    result.append(heading, email, logout);
  };

  registerForm.onsubmit = async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(
      new FormData(registerForm)
    );

    if (data.password !== data.confirmPassword) {
      showMessage("Паролі не збігаються.");
      return;
    }

    const button = registerForm.querySelector(
      '[type="submit"]'
    );

    button.disabled = true;

    const { data: signupData, error } =
      await supabaseClient.auth.signUp({
        email: data.email.trim(),
        password: data.password,
        options: {
          data: {
            full_name: data.name.trim()
          }
        }
      });

    button.disabled = false;

    if (error) {
      showMessage("Помилка реєстрації: " + error.message);
      return;
    }

    registerForm.reset();

    if (signupData.session) {
      showProfile(signupData.user);
    } else {
      showMessage(
        "Реєстрацію створено! Перевір свою електронну пошту та підтвердь email, щоб увійти."
      );
    }
  };

  loginForm.onsubmit = async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(
      new FormData(loginForm)
    );

    const button = loginForm.querySelector(
      '[type="submit"]'
    );

    button.disabled = true;

    const { data: loginData, error } =
      await supabaseClient.auth.signInWithPassword({
        email: data.email.trim(),
        password: data.password
      });

    button.disabled = false;

    if (error) {
      showMessage("Не вдалося увійти: " + error.message);
      return;
    }

    loginForm.reset();
    showProfile(loginData.user);
  };

  supabaseClient.auth.getSession().then(({ data, error }) => {
    if (error) {
      showMessage(error.message);
      return;
    }

    if (data.session) {
      showProfile(data.session.user);
    }
  });
}

function renderContacts(){const c=$("#contactDetails");if(!c)return;const rows=[["Email",`mailto:${STORE.email}`,STORE.email], [tr("Телефон","Phone"),`tel:${STORE.phone}`,STORE.phone],["Telegram",STORE.telegram,STORE.telegram],["Instagram",STORE.instagram,STORE.instagram],["Facebook",STORE.facebook,STORE.facebook]];c.innerHTML=rows.map(([n,u,v])=>`<div class="contact-line"><strong>${n}</strong><a href="${u}" target="_blank" rel="noopener">${v}</a></div>`).join("")}
function applyTranslations(){const dict={uk:{heroEyebrow:"НОВА КОЛЕКЦІЯ",heroTitle:"Деталі, що створюють настрій",heroText:"Сумочки та аксесуари для кожного твого дня.",shopNow:"Переглянути каталог",featured:"ОБРАНЕ ДЛЯ ТЕБЕ",popular:"Популярні товари",allProducts:"Усі товари →",ourMood:"НАШ НАСТРІЙ",bannerTitle:"Менше зайвого. Більше твого.",bannerText:"Речі, які легко поєднувати та приємно носити.",reviewsEyebrow:"ВАШІ ВРАЖЕННЯ",reviewsTitle:"Відгуки покупців",collection:"КОЛЕКЦІЯ LAVÉRA",catalog:"Каталог",catalogIntro:"Знайди річ, яка пасує саме тобі.",category:"Категорія",allCategories:"Усі категорії",sort:"Сортування",cart:"Кошик",checkout:"Оформлення замовлення",yourName:"Ім’я та прізвище",phone:"Номер телефону",address:"Адреса доставки",delivery:"Спосіб доставки",comment:"Коментар до замовлення",placeOrder:"Підтвердити замовлення",demoNotice:"Демо-режим: замовлення зберігається лише в цьому браузері й не надсилається магазину.",account:"Особистий кабінет",password:"Пароль",register:"Зареєструватися / Увійти",accountNotice:"Демо-реєстрація: дані зберігаються локально в браузері. Не використовуй справжній пароль.",contacts:"Контакти",contactIntro:"Напиши нам — ми допоможемо з вибором.",about:"Про магазин",aboutTitle:"LAVÉRA — твій щоденний акцент",aboutText:"Ми збираємо колекцію сумочок та аксесуарів, які поєднують простоту, комфорт і жіночний характер. Наша ідея — допомогти знайти саме ту деталь, з якою кожен день відчувається особливим."},en:{heroEyebrow:"NEW COLLECTION",heroTitle:"Little details, lovely moments",heroText:"Handbags and accessories for every day.",shopNow:"Explore the collection",featured:"PICKED FOR YOU",popular:"Popular pieces",allProducts:"View all →",ourMood:"OUR MOOD",bannerTitle:"Less fuss. More you.",bannerText:"Easy-to-style pieces made for everyday moments.",reviewsEyebrow:"KIND WORDS",reviewsTitle:"Customer reviews",collection:"THE LAVÉRA COLLECTION",catalog:"Shop all",catalogIntro:"Find the piece that feels like you.",category:"Category",allCategories:"All categories",sort:"Sort by",cart:"Basket",checkout:"Checkout",yourName:"Full name",phone:"Phone number",address:"Delivery address",delivery:"Delivery method",comment:"Order note",placeOrder:"Place order",demoNotice:"Demo mode: the order is saved only in this browser and is not sent to the store.",account:"My account",password:"Password",register:"Register / Sign in",accountNotice:"Demo account: details are stored locally in this browser. Do not use your real password.",contacts:"Contact",contactIntro:"Get in touch — we are happy to help.",about:"About us",aboutTitle:"LAVÉRA — your everyday accent",aboutText:"We curate handbags and accessories that bring together simplicity, comfort and a feminine touch. Our idea is to help you find that special detail that makes every day feel lovely."}};document.documentElement.lang=getLang();document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(dict[getLang()][k])el.textContent=dict[getLang()][k]})}

function renderAdmin(){
 const root=$("#adminPanel");if(!root)return;
 const esc=escapeHTML;
 const draw=()=>{
  const current=PRODUCTS;
  root.innerHTML=`<div class="page-heading"><span class="eyebrow">LAVÉRA</span><h1>${tr("Керування товарами","Product management")}</h1><p>${tr("Додавай, змінюй або видаляй товари. Зміни зберігаються в цьому браузері.","Add, edit or delete products. Changes are saved in this browser.")}</p></div>
  <div class="admin-layout"><section class="admin-list"><h2>${tr("Товари магазину","Store products")}</h2>${current.map(p=>`<div class="admin-product"><div><strong>${esc(productName(p))}</strong><small>${money(p.priceGBP)}</small></div><div class="admin-actions"><button class="mini-btn" data-edit="${esc(p.id)}">${tr("Редагувати","Edit")}</button><button class="mini-btn" data-delete="${esc(p.id)}">${tr("Видалити","Delete")}</button></div></div>`).join("")}</section>
  <section class="form-card"><h2 id="adminFormTitle">${tr("Додати товар","Add product")}</h2><form id="productEditor" class="admin-form">
   <input name="id" placeholder="ID (наприклад bag-07)" required>
   <input name="name" placeholder="${tr("Назва товару","Product name")}" required>
   <input name="priceGBP" type="number" min="0" step="0.01" placeholder="${tr("Ціна у фунтах (£)","Price in GBP (£)")}" required>
   <select name="category"><option value="bags">Сумочки</option><option value="backpacks">Рюкзаки</option><option value="wallets">Гаманці</option><option value="accessories">Аксесуари</option></select>
   <textarea name="description" rows="4" placeholder="${tr("Повний опис товару","Full product description")}" required></textarea>
   <textarea name="features" rows="3" placeholder="${tr("Характеристики — кожна з нового рядка","Features — one per line")}"></textarea>
   <textarea name="images" rows="3" placeholder="${tr("Шляхи до фото — кожен з нового рядка, наприклад images/bag1.jpg","Image paths — one per line, e.g. images/bag1.jpg")}"></textarea>
   <button class="btn" type="submit">${tr("Зберегти товар","Save product")}</button><button class="mini-btn" type="button" id="newProduct">${tr("Очистити форму","Clear form")}</button>
  </form><hr><h3>${tr("Резервна копія товарів","Product backup")}</h3><p class="small-note">${tr("Експортуй товари у файл перед очищенням браузера або перенесенням на інший пристрій.","Export products before clearing browser data or moving to another device.")}</p><button class="mini-btn" id="exportProducts">${tr("Завантажити JSON","Download JSON")}</button><label class="import-label">${tr("Імпортувати JSON","Import JSON")}<input id="importProducts" type="file" accept=".json,application/json"></label></section></div>
  <p class="notice">${tr("Важливо: це статична демо-адмінпанель. Зміни зберігаються лише в цьому браузері й не з'являться автоматично для інших відвідувачів сайту. Для спільного онлайн-магазину потрібна база даних і сервер.","Important: this is a static demo admin panel. Changes are saved only in this browser and will not automatically appear for other visitors. A shared online store needs a database and server.")}</p>`;
  root.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>{const p=PRODUCTS.find(x=>x.id===b.dataset.edit),f=$("#productEditor");f.elements.id.value=p.id;f.elements.name.value=productName(p);f.elements.priceGBP.value=p.priceGBP;f.elements.category.value=p.category;f.elements.description.value=productDesc(p);f.elements.features.value=(p.features||[]).join("\n");f.elements.images.value=productImages(p).join("\n");$("#adminFormTitle").textContent=tr("Редагувати товар","Edit product");f.scrollIntoView({behavior:"smooth"})});
  root.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>{if(confirm(tr("Видалити цей товар?","Delete this product?"))){PRODUCTS=PRODUCTS.filter(p=>p.id!==b.dataset.delete);localStorage.setItem("lavera_products",JSON.stringify(PRODUCTS));draw()}});
  $("#newProduct").onclick=()=>{$("#productEditor").reset();$("#adminFormTitle").textContent=tr("Додати товар","Add product")};
  $("#productEditor").onsubmit=e=>{e.preventDefault();const f=e.target,d=new FormData(f),id=String(d.get("id")).trim(),existing=PRODUCTS.findIndex(p=>p.id===id),item={id,name:{uk:String(d.get("name")).trim(),en:String(d.get("name")).trim()},category:d.get("category"),priceGBP:Number(d.get("priceGBP")),description:{uk:String(d.get("description")).trim(),en:String(d.get("description")).trim()},features:String(d.get("features")).split("\n").map(x=>x.trim()).filter(Boolean),images:String(d.get("images")).split("\n").map(x=>x.trim()).filter(Boolean)};if(!Number.isFinite(item.priceGBP)||item.priceGBP<0){alert(tr("Перевір ціну.","Check the price."));return}if(existing>=0)PRODUCTS[existing]=item;else PRODUCTS.push(item);localStorage.setItem("lavera_products",JSON.stringify(PRODUCTS));alert(tr("Товар збережено!","Product saved!"));draw()};
  $("#exportProducts").onclick=()=>{const blob=new Blob([JSON.stringify(PRODUCTS,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="lavera-products.json";a.click();URL.revokeObjectURL(url)};
  $("#importProducts").onchange=async e=>{try{const parsed=JSON.parse(await e.target.files[0].text());if(!Array.isArray(parsed))throw Error();PRODUCTS=parsed;localStorage.setItem("lavera_products",JSON.stringify(PRODUCTS));draw();alert(tr("Товари імпортовано.","Products imported."))}catch{alert(tr("Не вдалося прочитати JSON-файл.","Could not read JSON file."))}};
 };
 draw();
}

function init(){const h=$("#header");if(h)h.innerHTML=header();const f=$("#footer");if(f)f.innerHTML=footer();updateCartCount();applyTranslations();renderHome();renderCatalog();renderProduct();renderCart();renderCheckout();renderAccount();renderContacts();renderAdmin();const toggle=$("#menuToggle");if(toggle)toggle.onclick=()=>$("#mainNav").classList.toggle("open");const lang=$("#langSelect");if(lang)lang.onchange=()=>{localStorage.setItem("lavera_lang",lang.value);location.reload()};const cur=$("#currencySelect");if(cur)cur.onchange=()=>{localStorage.setItem("lavera_currency",cur.value);location.reload()}}
document.addEventListener("DOMContentLoaded",init);
