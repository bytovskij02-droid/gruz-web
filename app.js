// Сюди встав посилання на свій Google Apps Script (закінчується на /exec)
const SCRIPT_URL="";
const PHONE="+380636395928";
const S=[
["Такелажні роботи","Сейфи, верстати, піаніно та інше важке обладнання."],
["Демонтажні роботи","Перегородки, плитка, підлоги, старі меблі та конструкції."],
["Підйом матеріалів","Суміші, гіпсокартон, цегла на будь-який поверх."],
["Квартирний переїзд","Розбирання меблів, пакування, перенесення."],
["Офісний переїзд","Техніка, меблі та архіви з мінімальним простоєм."],
["Вивезення сміття","Будівельне та побутове сміття з навантаженням і вивезенням."]];
const $=q=>document.querySelector(q);
async function send(form){
 const out=form.querySelector(".msg")||form.appendChild(Object.assign(document.createElement("p"),{className:"msg"}));
 const data=Object.fromEntries(new FormData(form));
 if(data.site)return;
 if(data.s!==undefined)data.s=S[data.s][0];
 const btn=form.querySelector("button");btn.disabled=true;out.textContent="Надсилаємо…";
 try{
  if(!SCRIPT_URL)throw 0;
  const r=await fetch(SCRIPT_URL,{method:"POST",body:new URLSearchParams(data)});
  if(!(await r.json()).ok)throw 0;
  form.reset();out.textContent="Дякуємо! Заявку надіслано, ми зателефонуємо.";
 }catch(e){out.innerHTML=`Не вдалося надіслати. Зателефонуйте нам: <a href="tel:${PHONE}">${PHONE}</a>`}
 btn.disabled=false;
}
if($("#list"))$("#list").innerHTML=S.map(([n,d],i)=>`<div class="card big"><h3>${n}</h3><p>${d}</p><a class="btn" href="zayavka.html?s=${i}">Замовити</a></div>`).join("");
const form=$("#form");
if(form){
 form.s.innerHTML=S.map(([n],i)=>`<option value="${i}">${n}</option>`).join("");
 form.s.value=new URLSearchParams(location.search).get("s")||0;
 form.onsubmit=e=>{e.preventDefault();send(form)};
}
// випадаюче меню послуг і вікно дзвінка на кожній сторінці
const nav=$('header a[href="poslugy.html"]');
nav.outerHTML=`<div class="dd"><button type="button">Послуги ▾</button><div class="menu"><a href="poslugy.html">Усі послуги</a>${S.map(([n],i)=>`<a href="zayavka.html?s=${i}">${n}</a>`).join("")}</div></div>`;
document.body.insertAdjacentHTML("beforeend",'<div class="dock"><button class="btn" type="button" id="callBtn">Замовити дзвінок</button></div>');
document.addEventListener("click",e=>{
 const dd=e.target.closest(".dd>button")?.parentNode;
 document.querySelectorAll(".dd").forEach(d=>d.classList.toggle("open",d==dd&&!d.classList.contains("open")));
 if(e.target.id=="callBtn"&&!$(".win")){
  document.body.insertAdjacentHTML("beforeend",'<div class="win"><div class="bar">Зворотний дзвінок<button type="button">×</button></div><form class="body"><label>Телефон<input name="t" type="tel" required></label><input name="site" hidden><button class="btn">Передзвоніть мені</button></form></div>');
  const w=$(".win");
  w.querySelector(".bar button").onclick=()=>w.remove();
  w.querySelector("form").onsubmit=ev=>{ev.preventDefault();send(ev.target)};
 }
});

document.querySelectorAll(".shot img").forEach(i=>{
 const next=()=>{if(i.dataset.alt){i.src=i.dataset.alt;delete i.dataset.alt}else i.remove()};
 i.onerror=next;if(i.complete&&!i.naturalWidth)next();
});
