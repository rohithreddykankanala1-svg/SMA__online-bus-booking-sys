document.addEventListener("DOMContentLoaded",()=>{
 const bus=readStore(STORAGE_KEYS.selectedBus,null),search=readStore(STORAGE_KEYS.search,null),grid=document.getElementById("seatGrid");if(!grid)return;
 if(!bus||!search){grid.innerHTML='<p class="muted">Your trip selection is missing. Please start again from the <a href="index.html">home page</a>.</p>';return;}
 document.getElementById("seatBusInfo").textContent=`${bus.operator} · ${bus.type}`;
 document.getElementById("seatRoute").textContent=`${search.from} → ${search.to} · ${new Date(search.journeyDate+"T00:00:00").toLocaleDateString("en-IN")}`;
 document.getElementById("seatPrice").textContent=money(bus.price);
 const bookings=readStore(STORAGE_KEYS.bookings,[]);
 const booked=new Set(bookings.filter(b=>b.status!=="Cancelled"&&b.busId===bus.id&&b.journeyDate===search.journeyDate).flatMap(b=>b.seats));
 const selected=new Set(readStore(STORAGE_KEYS.selectedSeats,[]));
 // A few seats are pre-booked to demonstrate the booked-seat state.
 [3,8,14].forEach(n=>{if(n<=bus.seats)booked.add("S"+n);});
 for(let i=1;i<=bus.seats;i++){const id="S"+i,button=document.createElement("button");button.className="seat";button.type="button";button.textContent=id;button.dataset.seat=id;if(booked.has(id)){button.disabled=true;button.title="Already booked";}else if(selected.has(id))button.classList.add("selected");grid.appendChild(button);}
 function update(){const seats=[...selected];document.getElementById("selectedSeats").textContent=seats.length?seats.join(", "):"None";document.getElementById("seatTotal").textContent=money(seats.length*bus.price);document.getElementById("continueBooking").disabled=!seats.length;writeStore(STORAGE_KEYS.selectedSeats,seats);}
 grid.addEventListener("click",e=>{const btn=e.target.closest("button[data-seat]");if(!btn||btn.disabled)return;const id=btn.dataset.seat;if(selected.has(id)){selected.delete(id);btn.classList.remove("selected");}else{selected.add(id);btn.classList.add("selected");}update();});
 document.getElementById("continueBooking").addEventListener("click",()=>{if(!selected.size)return;writeStore(STORAGE_KEYS.selectedSeats,[...selected]);location.href="passenger.html";});update();
});
