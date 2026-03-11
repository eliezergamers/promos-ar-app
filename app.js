const contenedor = document.getElementById("promos")
const filtro = document.getElementById("diaFiltro")

function renderPromos(lista){

contenedor.innerHTML=""

lista.forEach(p=>{

const card=document.createElement("div")

card.className="card"

card.innerHTML=`

<h3>${p.titulo}</h3>

<p>${p.banco}</p>

<div class="descuento">${p.descuento}</div>

<p>Tope ${p.tope}</p>

<p>${p.dia}</p>

`

contenedor.appendChild(card)

})

}

renderPromos(PROMOS)

filtro.addEventListener("change",()=>{

const dia=filtro.value

if(dia==="todos"){

renderPromos(PROMOS)

}else{

const filtradas=PROMOS.filter(p=>p.dia===dia)

renderPromos(filtradas)

}

})