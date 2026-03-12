document.addEventListener('DOMContentLoaded',()=>{const sections={main:document.getElementById('main-section'),rate:document.getElementById('rate-section'),map:document.getElementById('map-section'),tips:document.getElementById('tips-section')};
function switchSection(n){Object.values(sections).forEach(s=>s.classList.remove('active'));sections[n].classList.add('active');}
// Nav buttons
document.getElementById('rate-area-btn').addEventListener('click',()=>switchSection('rate'));
document.getElementById('view-ratings-btn').addEventListener('click',()=>{loadRatings();switchSection('map');});
document.getElementById('safety-tips-btn').addEventListener('click',()=>switchSection('tips'));
document.querySelectorAll('.back-btn').forEach(btn=>btn.addEventListener('click',()=>switchSection('main')));

// Star rating
let selectedRating=0;const stars=document.querySelectorAll('.star');
stars.forEach(star=>{star.addEventListener('click',()=>{selectedRating=parseInt(star.dataset.value);updateStars();});star.addEventListener('mouseenter',()=>{const val=parseInt(star.dataset.value);stars.forEach((s,i)=>{s.classList.toggle('active',i<val);});});});
document.getElementById('star-rating').addEventListener('mouseleave',updateStars);
function updateStars(){stars.forEach((s,i)=>{s.classList.toggle('active',i<selectedRating);});}

// Submit rating
document.getElementById('submit-rating-btn').addEventListener('click',()=>{const area=document.getElementById('area-name').value.trim();const city=document.getElementById('area-city').value.trim();const time=document.getElementById('area-time').value;const comments=document.getElementById('area-comments').value.trim();
if(!area||!city||selectedRating===0){alert('Please fill in area name, city, and select a rating.');return;}
const ratings=JSON.parse(localStorage.getItem('saferoute_ratings')||'[]');ratings.push({area,city,time,rating:selectedRating,comments,date:new Date().toISOString()});localStorage.setItem('saferoute_ratings',JSON.stringify(ratings));
// Reset form
document.getElementById('area-name').value='';document.getElementById('area-city').value='';document.getElementById('area-comments').value='';selectedRating=0;updateStars();
alert('Thank you! Your rating has been submitted anonymously.');switchSection('main');});

// Load ratings
function loadRatings(){const ratingsList=document.getElementById('ratings-list');const ratings=JSON.parse(localStorage.getItem('saferoute_ratings')||'[]');
// Add sample data if empty
if(ratings.length===0){const samples=[{area:'MG Road',city:'Pune',time:'night',rating:4,comments:'Well-lit, good CCTV coverage. Feels safe even at 10 PM.',date:'2026-03-10T18:30:00Z'},{area:'Koregaon Park Lane 5',city:'Pune',time:'night',rating:2,comments:'Very dark after 9 PM. No streetlights. Avoid walking alone.',date:'2026-03-09T22:00:00Z'},{area:'Brigade Road',city:'Bangalore',time:'evening',rating:5,comments:'Very crowded and well-lit. Many shops open. Completely safe.',date:'2026-03-08T19:30:00Z'},{area:'Chandni Chowk Back Lane',city:'Delhi',time:'night',rating:1,comments:'Extremely unsafe at night. No lights, narrow lanes. Take auto.',date:'2026-03-07T23:00:00Z'},{area:'Marine Drive',city:'Mumbai',time:'evening',rating:5,comments:'Police presence, well-lit, lots of families. One of the safest.',date:'2026-03-06T20:00:00Z'}];localStorage.setItem('saferoute_ratings',JSON.stringify(samples));loadRatings();return;}
const timeLabels={day:'🌞 Daytime',evening:'🌅 Evening',night:'🌙 Night'};
ratingsList.innerHTML=ratings.sort((a,b)=>new Date(b.date)-new Date(a.date)).map(r=>{const starsHtml='★'.repeat(r.rating)+'☆'.repeat(5-r.rating);const safetyColor=r.rating>=4?'var(--success)':r.rating>=3?'var(--warning)':'var(--danger)';return`<div class="rating-card"><div class="rating-header"><h4>${r.area}, ${r.city}</h4><span class="rating-stars" style="color:${safetyColor}">${starsHtml}</span></div><div class="rating-meta"><span>${timeLabels[r.time]||r.time}</span><span>${new Date(r.date).toLocaleDateString()}</span></div>${r.comments?`<p class="rating-comment">"${r.comments}"</p>`:''}</div>`;}).join('');}});
