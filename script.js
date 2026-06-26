const places = {

"อาคารเรียน":{

desc:
"อาคารเรียนรวม",

time:
"08:00–17:00",

img:
"images/building.jpg"

},



"ร้านอาหาร":{

desc:
"ศูนย์อาหาร",

time:
"06:30–18:00",

img:
"images/food.jpg"

},



"ห้องสมุด":{

desc:
"ศูนย์เรียนรู้",

time:
"08:30–20:00",

img:
"images/library.jpg"

},



"รถรับส่ง":{

desc:
"บริการรับส่ง",

time:
"07:00–18:00",

img:
"images/bus.jpg"

},



"ที่จอดรถ":{

desc:
"พื้นที่จอดรถ",

time:
"24 ชั่วโมง",

img:
"images/parking.jpg"

},



"บริการนิสิต":{

desc:
"บริการนักศึกษา",

time:
"08:30–16:30",

img:
"images/student.jpg"

};



function showInfo(name){

let p=

places[name];



document
.getElementById(
"detail"
)

.innerHTML=

`

<img

src="${p.img}"

class="cover"

>



<h1>

${name}

</h1>



<p>

${p.desc}

</p>



<p>

🕒

${p.time}

</p>



<button
onclick="navigate('${name}')">

🧭 ดูเส้นทาง

</button>

`;

}



function searchPlace(){

let text=

document
.getElementById(
"search"
)

.value;



for(
let x in places
){

if(

x.includes(
text
)

){

showInfo(x);

return;

}

}



document
.getElementById(
"detail"
)

.innerHTML=

`

<div class="info">

ไม่พบสถานที่

</div>

`;

}



function navigate(place){

alert(

"กำลังนำทางไป "

+ place

);

}



function startRoute(){

let from=

document
.getElementById(
"from"
)

.value;



let to=

document
.getElementById(
"to"
)

.value;



document
.getElementById(
"detail"
)

.innerHTML=

`

<div class="info">

<h2>

🧭 ระบบนำทาง

</h2>



<p>

จาก

${from}

→

${to}

</p>



<p>

ระยะทางประมาณ

300 เมตร

</p>

</div>

`;

}