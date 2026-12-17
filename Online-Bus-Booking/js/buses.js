const sampleBuses=[
{id:"GB101",operator:"GreenLine Travels",type:"AC Sleeper",departure:"21:30",arrival:"06:00",duration:"8h 30m",price:950,seats:24,from:"Hyderabad",to:"Bengaluru"},
{id:"GB102",operator:"City Express",type:"Non-AC Seater",departure:"22:15",arrival:"07:15",duration:"9h 00m",price:620,seats:18,from:"Hyderabad",to:"Bengaluru"},
{id:"GB103",operator:"Royal Roadways",type:"AC Seater",departure:"07:00",arrival:"16:00",duration:"9h 00m",price:780,seats:30,from:"Hyderabad",to:"Bengaluru"},
{id:"GB104",operator:"Metro Comfort",type:"AC Sleeper",departure:"20:00",arrival:"05:30",duration:"9h 30m",price:1100,seats:16,from:"Hyderabad",to:"Vijayawada"},
{id:"GB105",operator:"Coastal Travels",type:"Non-AC Sleeper",departure:"21:00",arrival:"06:30",duration:"9h 30m",price:700,seats:20,from:"Vijayawada",to:"Visakhapatnam"},
{id:"GB106",operator:"Southern Star",type:"AC Seater",departure:"06:30",arrival:"14:30",duration:"8h 00m",price:850,seats:28,from:"Bengaluru",to:"Chennai"}
];
document.addEventListener("DOMContentLoaded",()=>{
 const list=document.getElementById("busList");if(!list)return;
 const search=readStore(STORAGE_KEYS.search,null);
 if(!search){list.innerHTML='<div class="empty-state">Please search for a route from the <a href="index.html">home page</a> first.</div>';return;}
 document.getElementById("routeSummary").textContent=`${search.from} → ${search.to} · ${new Date(search.journeyDate+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}`;
 const matches=sampleBuses.filter(b=>b.from.toLowerCase()===search.from.toLowerCase()&&b.to.toLowerCase()===search.to.toLowerCase());
 if(!matches.length){list.innerHTML='<div class="empty-state">No sample buses found for this route. Try Hyderabad → Bengaluru, Hyderabad → Vijayawada, Vijayawada → Visakhapatnam or Bengaluru → Chennai.</div>';return;}
 list.innerHTML=matches.map(b=>`<article class="bus-card"><div><h3>${b.operator}</h3><div class="bus-meta">${b.type} · ${b.duration} · Bus ${b.id}</div></div><div class="bus-times"><strong>${b.departure} <span style="color:#246bfe">→</span> ${b.arrival}</strong><span>${b.from} to ${b.to}</span></div><div class="bus-price"><strong>${money(b.price)}</strong><small>${b.seats} seats listed</small></div><button class="btn btn-primary" data-bus="${b.id}">View seats →</button></article>`).join("");
 list.querySelectorAll("button[data-bus]").forEach(btn=>btn.addEventListener("click",()=>{const bus=matches.find(b=>b.id===btn.dataset.bus);writeStore(STORAGE_KEYS.selectedBus,bus);writeStore(STORAGE_KEYS.selectedSeats,[]);location.href="seats.html";}));
});
