const row = document.querySelector(".row");

fetch("https://api.escuelajs.co/api/v1/products")
    .then(response => response.json())
    .then(data => {
        console.log(data);
        megjelenit(data)
    })

function megjelenit(data) {
    data.forEach(element => {
        row.innerHTML += `<div class="card" style="width: 18rem;">
        <img src="${element.images[0]}" class="card-img-top" alt="...">
        <div class="card-body">
          <h5 class="card-title">${element.title}</h5>
          <p class="card-text">${element.description}</p>
          <a href="#" class="btn bg-info">Törlés</a>
        </div>
      </div>`
    });
}