// 1.
const title = document.createElement("h1");
title.innerText = "José Simó López";
document.body.appendChild(title);

// 2.
const container = document.createElement("div");
container.classList.add("container");
document.body.appendChild(container);

// 3.
datos.forEach(item => {
    const article = document.createElement("div");
    article.classList.add("article");

    const name = document.createElement("div");
    name.classList.add("article-name");
    name.innerText = item.nombre;
    article.appendChild(name);

    const descripction = document.createElement("div");
    descripction.innerText = item.descripcion;
    article.appendChild(descripction);

    const price = document.createElement("div");
    price.innerText = `${item.precio}€`;
    article.appendChild(price);

    const img = document.createElement("img");
    img.src = item.imagen;
    img.alt = item.nombre;
    article.appendChild(img);

    container.appendChild(article);
});
