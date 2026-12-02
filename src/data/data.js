const u=(id,w=1400)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
export const I={hero:u('1566073771259-6a8506099945',2000),ext:u('1542314831-068cd1dbfeeb'),lobby:u('1551882547-ff40c63fe5fa'),pool:u('1520250497591-112f2f40a3f4'),pool2:u('1571896349842-33c89424de2d'),resort:u('1445019980597-93fa8acb246c'),
 r1:u('1582719478250-c89cae4dc85b'),r2:u('1578683010236-d716f9a3f461'),r3:u('1590490360182-c33d57733427'),r4:u('1618773928121-c32242e63f39'),r5:u('1631049307264-da0ec9d70304'),
 d1:u('1414235077428-338989a2e8c0'),d2:u('1517248135467-4c7edcad34c6'),spa:u('1544148103-0773bf10d330'),spa2:u('1540555700478-4be289fbecef'),ev:u('1519167758481-83f550bb49b3'),hot:u('1564501049412-61c2a3083791')};
export const ROOMS=[
{id:'deluxe',name:'Deluxe Room',price:12500,size:'420 sq ft',guests:2,bed:'King bed',img:I.r1,gallery:[I.r1,I.r5,I.r2],desc:'A calm, light-filled room with a garden view, a marble bathroom and a writing desk by the window.',amenities:['Garden view','Rain shower','Nespresso machine','Smart TV','Free Wi-Fi','Turndown service']},
{id:'executive',name:'Executive Room',price:18500,size:'560 sq ft',guests:3,bed:'King bed + sofa bed',img:I.r2,gallery:[I.r2,I.r3,I.r1],desc:'A spacious room on the upper floors with lounge access, a work area and city skyline views.',amenities:['City view','Lounge access','Soaking tub','Work desk','Free Wi-Fi','Evening cocktails']},
{id:'premium-suite',name:'Premium Suite',price:32000,size:'980 sq ft',guests:3,bed:'King bed',img:I.r3,gallery:[I.r3,I.r4,I.r5],desc:'A separate living room, a dressing area and a bathroom with a freestanding tub, overlooking the pool terrace.',amenities:['Pool view','Separate living room','Butler service','Freestanding tub','Minibar','Airport transfer']},
{id:'presidential-suite',name:'Presidential Suite',price:85000,size:'2,400 sq ft',guests:4,bed:'Two king beds',img:I.r4,gallery:[I.r4,I.r3,I.r2],desc:'Our signature residence with a private terrace, dining room, study and a dedicated butler and chauffeur.',amenities:['Panoramic terrace','Private dining','Personal butler','Chauffeur car','Spa bath','Private check-in']}];
export const DINING=[
{id:'aurelia',name:'Aurelia Fine Dining',cuisine:'Contemporary Indian & European',hours:'7:00 pm – 11:30 pm',img:I.d1,desc:'A tasting-menu restaurant where regional Indian produce meets classical European technique.'},
{id:'rooftop',name:'The Rooftop Lounge',cuisine:'Grill, small plates & cocktails',hours:'5:00 pm – 1:00 am',img:I.d2,desc:'Open-air seating on the 14th floor with wood-fired grills and a long cocktail list at sunset.'},
{id:'coffee',name:'The Coffee House',cuisine:'All-day café & bakery',hours:'6:30 am – 10:30 pm',img:I.lobby,desc:'Single-origin coffee, breakfast, pastries baked in-house and light lunches in the lobby garden.'}];
export const EXPERIENCES=[
{name:'Swimming Pool',img:I.pool,text:'A 25-metre heated pool with shaded cabanas, a children’s pool and poolside service from sunrise to dusk.'},
{name:'Luxury Spa',img:I.spa,text:'Eight treatment rooms, a hammam and Ayurvedic therapies led by trained practitioners.'},
{name:'Fitness Centre',img:I.spa2,text:'Open 24 hours with strength and cardio equipment, a yoga studio and personal trainers on request.'},
{name:'Romantic Getaway',img:I.pool2,text:'Private candlelit dinners, couples’ massages and flower-draped suites for a special occasion.'},
{name:'Family Experience',img:I.resort,text:'Kids’ club, treasure hunts, family cooking classes and connecting rooms.'},
{name:'Business Events',img:I.ev,text:'A 400-seat ballroom, six boardrooms and a dedicated events team for conferences and weddings.'}];
export const OFFERS=[
{id:'weekend',name:'Weekend Escape',img:I.hot,text:'Two nights with daily breakfast and a late 4 pm check-out.',save:'Save 15%',room:'deluxe'},
{id:'honeymoon',name:'Honeymoon Package',img:I.pool2,text:'Suite upgrade, couples’ spa session and a private dinner.',save:'Includes dinner',room:'premium-suite'},
{id:'family',name:'Family Holiday',img:I.resort,text:'Connecting rooms, kids eat free and a daily kids’ club pass.',save:'Kids stay free',room:'executive'},
{id:'longstay',name:'Long Stay Offer',img:I.r5,text:'Stay five nights or more and receive laundry and airport transfers.',save:'Save 20%',room:'executive'}];
const g=(cat,img)=>({cat,img});
export const GALLERY=[g('Exterior',I.ext),g('Rooms',I.r1),g('Pool',I.pool),g('Dining',I.d1),g('Events',I.ev),g('Rooms',I.r3),g('Exterior',I.hot),g('Pool',I.pool2),g('Dining',I.d2),g('Rooms',I.r4),g('Exterior',I.hero),g('Events',I.lobby)];
export const TESTIMONIALS=[
{n:'Ananya Mehta',t:'The staff remembered every preference from our last visit. The suite felt like a private home.'},
{n:'Rohan Kapoor',t:'Aurelia’s tasting menu was the best meal we had all year. Service was unhurried and precise.'},
{n:'Sarah & James',t:'We came for a weekend and stayed four nights. The spa and the rooftop sunsets are worth the trip.'}];
export const SEED_BOOKINGS=[
{ref:'GA-4K2P9X',name:'Vikram Singh',room:'Premium Suite',checkIn:'2026-12-10',checkOut:'2026-12-13',total:113280,status:'Confirmed'},
{ref:'GA-7MQ1ZD',name:'Priya Nair',room:'Deluxe Room',checkIn:'2026-12-14',checkOut:'2026-12-16',total:29500,status:'Pending'},
{ref:'GA-9TT3BC',name:'David Clark',room:'Presidential Suite',checkIn:'2026-12-20',checkOut:'2026-12-24',total:401200,status:'Confirmed'}];
export const NAV=[['/','Home'],['/rooms','Rooms'],['/dining','Dining'],['/experiences','Experiences'],['/offers','Offers'],['/gallery','Gallery'],['/about','About'],['/contact','Contact']];
