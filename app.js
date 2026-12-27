const themeData = {
"Магия и фэнтези":["Гарри Поттер","Хогвартс","Фантастические твари","Волшебная школа","Магическая библиотека","Лавка волшебника","Волшебные палочки","Зельеварение","Заклинания","Драконы","Эльфы и феи","Мифические существа","Средневековое фэнтези","Сказочный лес","Королевство магии","Магическая академия","Тайная комната","Волшебный дневник","Фэнтези-карта","Магический магазин"],
"Праздники и события":["Новый год","Рождество","День рождения","Юбилей","8 Марта","23 Февраля","День святого Валентина","Хэллоуин","Выпускной","Последний звонок","Свадьба","Годовщина","День учителя","День студента","Профессиональный праздник","Персональное поздравление","Праздничный календарь","Обратный отсчёт до праздника"],
"Игры и развлечения":["Minecraft","Roblox","The Sims","Genshin Impact","Honkai: Star Rail","Undertale","Deltarune","Five Nights at Freddy’s","Stardew Valley","Terraria","Among Us","Квест-комната","Викторина","Текстовый квест","Настольная игра","Симулятор питомца","Интерактивная история","Головоломки","Аркадная игра"],
"Аниме и мультфильмы":["Аниме","Студия Ghibli","Naruto","One Piece","Attack on Titan","Demon Slayer","Sailor Moon","Магическая битва","Аниме-персонаж","Мультфильмы Disney","Pixar","Вселенная Marvel","Вселенная DC","Супергерои","Комиксы","Манга"],
"Космос и наука":["Космос","Планеты Солнечной системы","Звёздное небо","Созвездия","Астрономия","Солнечная система","Чёрные дыры","Космическая станция","Ракеты и космонавтика","Научная лаборатория","Физика","Химия","Биология","Экология","Робототехника","Искусственный интеллект","Научный журнал"],
"Природа и животные":["Лес","Океан","Подводный мир","Цветочный сад","Ботанический атлас","Комнатные растения","Динозавры","Кошки","Собаки","Лошади","Бабочки","Птицы","Заповедник","Ферма","Садоводство","Погода и климат"],
"Образование":["Школьный проект","Колледж","Университет","Электроника","Электротехника","Программирование","Математика","История","География","Литература","Иностранные языки","Изучение английского","Интерактивный учебник","Тренажёр знаний","Электронный журнал","Расписание занятий","Система тестирования","Обучающий курс"],
"Бизнес и сервисы":["Интернет-магазин","Книжный магазин","Кофейня","Кондитерская","Цветочный магазин","Салон красоты","Портфолио мастера","Визитка компании","Сайт-визитка","Каталог товаров","Система бронирования","Служба доставки","Ресторан","Фотостудия","Туристическое агентство","Автосервис","Онлайн-запись","Клиентская база"],
"Программы и базы данных":["Учёт товаров","Складской учёт","Библиотечная система","База учеников","База сотрудников","Учёт заказов","Учёт клиентов","Учёт оборудования","Планировщик задач","Менеджер проектов","Калькулятор","Конвертер величин","Генератор документов","Система заметок","Учёт финансов","Архив документов","Система регистрации","Личный кабинет"],
"Музыка и искусство":["Музыкальный плеер","Музыкальная группа","Фан-сайт исполнителя","Плейлист","Галерея художника","Цифровой альбом","Театр","Кино","Фотография","Дизайн-портфолио","Музей","Мода и стиль","Танцы","Поэзия","Литературный журнал"],
"Общение и сообщества":["Форум","Фан-сообщество","Клуб по интересам","Сообщество студентов","Сайт класса","Семейный сайт","Сайт друзей","Календарь событий","Система опросов","Гостевая книга","Чат сообщества"],
"Другое":["Минимализм","Ретро","Винтаж","Киберпанк","Готика","Пастельная эстетика","Неоновый стиль","Корпоративный стиль","Тёмная тема","Светлая тема","Собственная идея"]
};
const themeGrid=document.getElementById("themeGrid"), themeSearch=document.getElementById("themeSearch"), category=document.getElementById("themeCategory"), selectedTheme=document.getElementById("selectedTheme"), customTheme=document.getElementById("customTheme");
let activeTheme="";
Object.keys(themeData).forEach(cat=>{const o=document.createElement("option");o.value=cat;o.textContent=cat;category.append(o)});
function renderThemes(){
 const q=themeSearch.value.trim().toLowerCase(), cat=category.value;themeGrid.innerHTML="";let count=0;
 Object.entries(themeData).forEach(([group,themes])=>{if(cat!=="all"&&cat!==group)return;themes.forEach(theme=>{if(q&&!theme.toLowerCase().includes(q)&&!group.toLowerCase().includes(q))return;count++;const b=document.createElement("button");b.type="button";b.className="theme-option"+(activeTheme===theme?" selected":"");b.textContent=theme;b.addEventListener("click",()=>{activeTheme=theme;selectedTheme.value=theme;customTheme.value="";renderThemes()});themeGrid.append(b)})});
 document.getElementById("themeCount").textContent=`Найдено тем: ${count}`;
 if(!count)themeGrid.innerHTML='<p class="muted">Ничего не найдено. Можешь указать свою тему ниже.</p>';
}
themeSearch.addEventListener("input",renderThemes);category.addEventListener("change",renderThemes);document.getElementById("clearTheme").addEventListener("click",()=>{themeSearch.value="";category.value="all";renderThemes()});
customTheme.addEventListener("input",()=>{if(customTheme.value.trim()){activeTheme="";selectedTheme.value=customTheme.value.trim();document.querySelectorAll(".theme-option").forEach(b=>b.classList.remove("selected"))}else selectedTheme.value=activeTheme});
renderThemes();

document.getElementById("year").textContent=new Date().getFullYear();
const menuToggle=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open))});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

// Вставь сюда URL веб-приложения Google Apps Script после публикации.
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxpx5X5CMe35t84sOKZnDcVUttzfiN0hjR-0atuCkC3t9402vBRVs2nd9Y-TFaXkKG9/exec";

function jsonp(params){
 return new Promise((resolve,reject)=>{
  const callback="gasCallback_"+Math.random().toString(36).slice(2);
  const script=document.createElement("script");
  const timer=setTimeout(()=>{cleanup();reject(new Error("Время ожидания истекло"))},15000);
  function cleanup(){clearTimeout(timer);delete window[callback];script.remove()}
  window[callback]=(data)=>{cleanup();resolve(data)};
  const query=new URLSearchParams({...params,callback});
  script.src=GOOGLE_SCRIPT_URL+"?"+query.toString();
  script.onerror=()=>{cleanup();reject(new Error("Не удалось связаться с Google Apps Script"))};
  document.body.append(script);
 });
}
const adminTokenKey="alinyonok_admin_token";
const getAdminToken=()=>sessionStorage.getItem(adminTokenKey)||"";
async function sha256Hex(value){const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value));return Array.from(new Uint8Array(bytes)).map(b=>b.toString(16).padStart(2,"0")).join("")}

const form=document.getElementById("orderForm"),formMessage=document.getElementById("formMessage"),submitBtn=document.getElementById("submitOrder");
form.addEventListener("submit",async e=>{
 e.preventDefault();formMessage.className="form-message";formMessage.textContent="";
 const theme=(customTheme.value.trim()||activeTheme).trim();
 if(!theme){formMessage.textContent="Пожалуйста, выбери тему или напиши свою.";formMessage.classList.add("error");return}
 if(!GOOGLE_SCRIPT_URL.startsWith("https://script.google.com/")){formMessage.textContent="Сначала подключим Google Apps Script. Следуй инструкции в README.";formMessage.classList.add("error");return}
 const order={theme,work_type:document.getElementById("workType").value,recipient_age:Number(document.getElementById("recipientAge").value),wishes:document.getElementById("wishes").value.trim(),customer_email:document.getElementById("customerEmail").value.trim(),customer_phone:document.getElementById("customerPhone").value.trim(),customer_tiktok:document.getElementById("customerTikTok").value.trim(),privacy_consent:document.getElementById("privacyConsent").checked};
 submitBtn.disabled=true;submitBtn.textContent="Отправляем...";
 try{
  // Apps Script принимает POST; no-cors нужен из-за ограничений браузера на ответы Google Web Apps.
  await fetch(GOOGLE_SCRIPT_URL,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"submit",order})});
  formMessage.textContent="Заявка отправлена. Если данные заполнены верно, она появится в таблице.";
  form.reset();activeTheme="";selectedTheme.value="";renderThemes();
 }catch(err){formMessage.textContent="Не удалось отправить заявку. Попробуй ещё раз позже.";formMessage.classList.add("error");}
 submitBtn.disabled=false;submitBtn.innerHTML='Отправить заказ <span>↗</span>';
});

const modal=document.getElementById("adminModal"),loginView=document.getElementById("adminLoginView"),ordersView=document.getElementById("adminOrdersView");
function showAdmin(){modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";if(getAdminToken())checkSession();else{loginView.hidden=false;ordersView.hidden=true}}
function closeAdmin(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow=""}
document.getElementById("openAdmin").addEventListener("click",showAdmin);document.getElementById("closeAdmin").addEventListener("click",closeAdmin);modal.querySelector(".modal-backdrop").addEventListener("click",closeAdmin);
async function checkSession(){try{const r=await jsonp({action:"list",token:getAdminToken()});if(!r.ok)throw new Error(r.error||"Нет доступа");loginView.hidden=true;ordersView.hidden=false;renderOrders(r.orders||[])}catch(e){sessionStorage.removeItem(adminTokenKey);loginView.hidden=false;ordersView.hidden=true;document.getElementById("loginMessage").textContent="Сессия завершена. Войди ещё раз."}}
document.getElementById("loginForm").addEventListener("submit",async e=>{e.preventDefault();const msg=document.getElementById("loginMessage");msg.textContent="Проверяем данные...";try{const passwordHash=await sha256Hex(document.getElementById("adminPassword").value);const challenge=await jsonp({action:"challenge"});if(!challenge.ok)throw new Error("Не удалось начать вход");const proof=await sha256Hex(passwordHash+challenge.nonce);const r=await jsonp({action:"login",nonce:challenge.nonce,proof});if(!r.ok)throw new Error("Неверный пароль");sessionStorage.setItem(adminTokenKey,r.token);document.getElementById("adminPassword").value="";msg.textContent="";checkSession()}catch(err){msg.textContent="Не удалось войти. Проверь пароль и подключение.";msg.classList.add("error")}});
document.getElementById("logoutAdmin").addEventListener("click",()=>{sessionStorage.removeItem(adminTokenKey);loginView.hidden=false;ordersView.hidden=true});
document.getElementById("refreshOrders").addEventListener("click",checkSession);
function renderOrders(data){
 const list=document.getElementById("ordersList"),total=document.getElementById("ordersTotal");total.textContent=`Всего заявок: ${data.length}`;list.innerHTML="";
 if(!data.length){list.innerHTML="<p class='muted'>Пока заказов нет.</p>";return}
 data.forEach(o=>{
  const article=document.createElement("article");article.className="order-item";
  const date=o.created_at?new Date(o.created_at).toLocaleString("ru-RU"):"Дата не указана";
  const title=document.createElement("h3");title.textContent=`Заказ · ${o.theme}`;
  const meta=document.createElement("div");meta.className="order-meta";meta.textContent=`${date} · ${o.work_type} · Статус: ${o.status}`;
  const details=document.createElement("div");details.className="order-details";details.textContent=`Возраст получателя: ${o.recipient_age}\nПожелания: ${o.wishes}\n\nEmail: ${o.customer_email}\nТелефон: ${o.customer_phone}\nTikTok: ${o.customer_tiktok}`;
  const actions=document.createElement("div");actions.className="order-actions";
  const status=document.createElement("select");["Новый","В работе","Завершён"].forEach(v=>{const op=document.createElement("option");op.value=v;op.textContent=v;if(v===o.status)op.selected=true;status.append(op)});
  status.addEventListener("change",async()=>{try{const r=await jsonp({action:"update",token:getAdminToken(),row:o.row,status:status.value});if(!r.ok)throw new Error();meta.textContent=`${date} · ${o.work_type} · Статус: ${status.value}`;toast("Статус обновлён")}catch(e){toast("Не удалось изменить статус")}});
  const del=document.createElement("button");del.className="btn btn-outline btn-small danger";del.textContent="Удалить заказ";
  del.addEventListener("click",async()=>{const choice=prompt("Причина удаления:\n1 — Спам\n2 — Дубликат\n3 — Заказ отменён\n4 — Другое\n\nВведи номер или свою причину:");if(!choice)return;const reasons={"1":"Спам","2":"Дубликат","3":"Заказ отменён","4":"Другое"};const reason=reasons[choice.trim()]||choice.trim();try{const r=await jsonp({action:"delete",token:getAdminToken(),row:o.row,reason});if(!r.ok)throw new Error();toast("Заказ удалён");checkSession()}catch(e){toast("Не удалось удалить заказ")}});
  actions.append(status,del);article.append(title,meta,details,actions);list.append(article);
 });
}
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2800)}
