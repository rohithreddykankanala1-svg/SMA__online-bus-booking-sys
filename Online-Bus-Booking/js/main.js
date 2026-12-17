const STORAGE_KEYS={search:"gobus_search",selectedBus:"gobus_selected_bus",selectedSeats:"gobus_selected_seats",bookings:"gobus_bookings",latest:"gobus_latest_booking"};
function readStore(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function writeStore(key,value){localStorage.setItem(key,JSON.stringify(value))}
function money(value){return "₹"+Number(value).toLocaleString("en-IN")}
document.addEventListener("DOMContentLoaded",()=>{
 const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
 if(toggle&&nav)toggle.addEventListener("click",()=>nav.classList.toggle("open"));
 const date=document.getElementById("journeyDate");
 if(date){const today=new Date();const localDate=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);date.min=localDate;date.value=localDate;}
 const form=document.getElementById("searchForm");
 if(form)form.addEventListener("submit",e=>{e.preventDefault();const from=document.getElementById("from").value.trim(),to=document.getElementById("to").value.trim(),journeyDate=date.value;if(from.toLowerCase()===to.toLowerCase()){alert("From and To locations must be different.");return;}if(new Date(journeyDate+"T00:00:00")<new Date(new Date().toDateString())){alert("Please choose today or a future date.");return;}writeStore(STORAGE_KEYS.search,{from,to,journeyDate});location.href="buses.html";});
 const contact=document.getElementById("contactForm");if(contact)contact.addEventListener("submit",e=>{e.preventDefault();document.getElementById("contactMessage").textContent="Thanks! This demo form has been submitted locally.";contact.reset();});
});
