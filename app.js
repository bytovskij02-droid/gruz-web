// Сюди встав посилання на свій Google Apps Script (закінчується на /exec)
const SCRIPT_URL="https://script.google.com/macros/s/AKfycbwwj6kmshsHbcWDBZvi3eYVQLJsBBn-4W0WoISaw-BXM8C8Zyg-oTFwEUwD5wf4TKezkg/exec";
const PHONE="+380636395928";
const RU=document.documentElement.lang=="ru";
const L=(u,r)=>RU?r:u, E=RU?"-ru":"";
const S=RU?[["Такелажные работы", "Сейфы, станки, пианино и другое тяжёлое оборудование.", "поднять сейф на 3 этаж без лифта"], ["Демонтажные работы", "Перегородки, плитка, полы, старая мебель и конструкции.", "убрать перегородку и снять плитку в ванной"], ["Подъём материалов", "Смеси, гипсокартон, кирпич на любой этаж.", "поднять гипсокартон на 5 этаж без лифта"], ["Квартирный переезд", "Разборка мебели, упаковка, переноска.", "перевезти вещи из двухкомнатной квартиры, 4 этаж, есть лифт"], ["Офисный переезд", "Техника, мебель и архивы с минимальным простоем.", "перевезти офис: столы, компьютеры и архив"], ["Вывоз мусора", "Строительный и бытовой мусор с погрузкой и вывозом.", "вывезти мешки со строительным мусором после ремонта"]]:[
["Такелажні роботи","Сейфи, верстати, піаніно та інше важке обладнання.","підняти сейф на 3 поверх без ліфта"],
["Демонтажні роботи","Перегородки, плитка, підлоги, старі меблі та конструкції.","прибрати перегородку та зняти плитку у ванній"],
["Підйом матеріалів","Суміші, гіпсокартон, цегла на будь-який поверх.","підняти гіпсокартон на 5 поверх без ліфта"],
["Квартирний переїзд","Розбирання меблів, пакування, перенесення.","перевезти речі з двокімнатної квартири, 4 поверх, є ліфт"],
["Офісний переїзд","Техніка, меблі та архіви з мінімальним простоєм.","перевезти офіс: столи, комп’ютери та архів"],
["Вивезення сміття","Будівельне та побутове сміття з навантаженням і вивезенням.","вивезти мішки з будівельним сміттям після ремонту"]];
const $=q=>document.querySelector(q);
async function send(form){
 const out=form.querySelector(".msg")||form.appendChild(Object.assign(document.createElement("p"),{className:"msg"}));
 const data=Object.fromEntries(new FormData(form));
 if(data.site)return;
 if(data.s!==undefined)data.s=S[data.s][0];
 const btn=form.querySelector("button");btn.disabled=true;out.textContent=L("Надсилаємо…","Отправляем…");
 try{
  if(!SCRIPT_URL)throw 0;
  const r=await fetch(SCRIPT_URL,{method:"POST",body:new URLSearchParams(data)});
  if(!(await r.json()).ok)throw 0;
  form.reset();out.textContent=L("Дякуємо! Заявку надіслано, ми зателефонуємо.","Спасибо! Заявка отправлена, мы перезвоним.");
 }catch(e){out.innerHTML=`${L("Не вдалося надіслати. Зателефонуйте нам:","Не удалось отправить. Позвоните нам:")} <a href="tel:${PHONE}">${PHONE}</a>`}
 btn.disabled=false;
}
if($("#list"))$("#list").innerHTML=S.map(([n,d],i)=>`<div class="card big"><h3>${n}</h3><p>${d}</p><a class="btn" href="zayavka${E}.html?s=${i}">${L("Замовити</a>","Заказать</a>")}</div>`).join("");
const form=$("#form");
if(form){
 form.s.innerHTML=S.map(([n],i)=>`<option value="${i}">${n}</option>`).join("");
 form.s.value=new URLSearchParams(location.search).get("s")||0;
 // приклад у полі «Опишіть завдання» залежить від послуги
 const hint=()=>form.d.placeholder=L("Наприклад: ","Например: ")+S[form.s.value][2];
 form.s.onchange=hint;form.onreset=()=>setTimeout(hint);hint();
 form.onsubmit=e=>{e.preventDefault();send(form)};
}
// випадаюче меню послуг і вікно дзвінка на кожній сторінці
const nav=$(`header a[href="poslugy${E}.html"]`);
nav.outerHTML=`<div class="dd"><button type="button">${L("Послуги ▾","Услуги ▾")}</button><div class="menu"><a href="poslugy${E}.html">${L("Усі послуги","Все услуги")}</a>${S.map(([n],i)=>`<a href="zayavka${E}.html?s=${i}">${n}</a>`).join("")}</div></div>`;
document.body.insertAdjacentHTML("beforeend",`<div class="dock"><button class="btn" type="button" id="callBtn">${L("Замовити дзвінок","Заказать звонок")}</button></div>`);
document.addEventListener("click",e=>{
 const dd=e.target.closest(".dd>button")?.parentNode;
 document.querySelectorAll(".dd").forEach(d=>d.classList.toggle("open",d==dd&&!d.classList.contains("open")));
 if(e.target.id=="callBtn"&&!$(".win")){
  document.body.insertAdjacentHTML("beforeend",`<div class="win"><div class="bar">${L("Зворотний дзвінок","Обратный звонок")}<button type="button">×</button></div><form class="body">${L("<label>Телефон","<label>Телефон")}<input name="t" type="tel" required></label><input name="site" hidden><button class="btn">${L("Передзвоніть мені","Перезвоните мне")}</button></form></div>`);
  const w=$(".win");
  w.querySelector(".bar button").onclick=()=>w.remove();
  w.querySelector("form").onsubmit=ev=>{ev.preventDefault();send(ev.target)};
 }
});

document.querySelectorAll(".shot img").forEach(i=>{
 const next=()=>{if(i.dataset.alt){i.src=i.dataset.alt;delete i.dataset.alt}else i.remove()};
 i.onerror=next;if(i.complete&&!i.naturalWidth)next();
});

// кругла кнопка дзвінка, завжди на екрані
document.body.insertAdjacentHTML("beforeend",`<a href="tel:${PHONE}" aria-label="${L("Подзвонити","Позвонить")}" style="position:fixed;right:16px;bottom:88px;z-index:20;width:60px;height:60px;border-radius:50%;background:#c2410c;display:flex;align-items:center;justify-content:center;font-size:28px;text-decoration:none;box-shadow:0 4px 14px #0008">📞</a>`);
