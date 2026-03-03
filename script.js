const url =  "https://api.sampleapis.com/coffee/hot"
const grid = document.querySelector(".grid");

document.addEventListener("DOMContentLoaded", ()=> {
    fetch("https://api.escuelajs.co/api/v1/products")
    .then(resp => resp.json())
    .then(data => {
        console.log(data)
        megjelenit(data)
    })
})

function megjelenit(data) {
    data.forEach(element => {
        const div = document.createElement("div")
        const p = document.createElement("p")
        const img = document.createElement("img")
        const button = document.createElement("button")

        p.innerHTML = element.title
        img.src = element.images[0]
        button.innerText = "Törlés"
        button.id = element.id
        
        div.className = "item"
        div.appendChild(p)
        div.appendChild(img)
        div.appendChild(button)

        grid.appendChild(div)
    });
}

grid.addEventListener("click", (e)=> {
    if(e.target.tagName === "BUTTON") {
        let id = e.target.id;
        fetch(`https://api.escuelajs.co/api/v1/products/${id}`, {
            method : "DELETE"
        })
        e.target.parentElement.remove()
    }
})

fetch(url)
    .then (response => response.json())
    .then (json => console.log(json))
    .catch(err => console.log(err))

document.getElementById("feltolt").addEventListener("click", feltol);
document.getElementById("feltolt").addEventListener("click", feltol);
document.getElementById("modosit").addEventListener("click", modosit);
document.getElementById("modosit2").addEventListener("click", modosi2);
document.getElementById("torol").addEventListener("click", torol);

function torol() {
    
    fetch("https://api.sampleapis.com/coffee/hot/96PQqWr",{
        method: "DELETE",
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify(adat)
    })
    .then(response => response.json())
    .then(json => console.log(json))
}

function modosit() {
    const adat = {
        title : "0112 Szilagyi_Roland módosítva",
        description : "webprog gyak",
        ingredients : ["tej", "js", "tejszínhab"],
        image : ""
    }

    fetch("https://api.sampleapis.com/coffee/hot/96PQqWr",{
        method: "PATCH",
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify(adat)
    })
    .then(response => response.json())
    .then(json => console.log(json))
}

function modosi2() {
    const adat = {
        title : "0112 Szilagyi_Roland módosítva",
        description : "webprog gyak",
        ingredients : ["tej", "js", "tejszínhab"],
        image : ""
    }

    fetch("https://api.sampleapis.com/coffee/hot/rDAQ_0r",{
        method: "PUT",
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify(adat)
    })
    .then(response => response.json())
    .then(json => console.log(json))
}


function feltol() {
    const adat = {
        title : "0112 Szilagyi_Roland",
        description : "webprog gyak",
        ingredients : ["tej", "js", "tejszínhab"],
        image : ""
    }

    fetch("https://api.sampleapis.com/coffee/hot",{
        method: "POST",
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify(adat)
    })
    .then(response => response.json())
    .then(json => console.log(json))
}