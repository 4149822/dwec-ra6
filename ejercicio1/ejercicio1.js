// 1.
document.getElementById("titulo").innerText = "José Simó López";

// 2.
let articles = document.querySelectorAll("article");
articles[1].querySelector("img").src = "https://eadfp.murciaeduca.es/pluginfile.php/1/core_admin/logocompact/300x300/1758124032/Logo-EAD_01.png"; 

// 3.
articles[articles.length - 1].style.display = "none";

// 4.
articles.forEach((article, index) => {
    let div = article.querySelector("div");
    div.innerText = `${index + 1}. ${div.innerText}`
});

// 5.
articles.forEach(article => {
    let div = article.querySelector("div");
    div.classList.add("cabecera");
});

// 6.
articles.forEach(article => {
    let cuerpo = article.querySelector(".cuerpo");
    cuerpo.innerText = cuerpo.innerText.replace("Servicio Murciano de Salud", "S.M.S");
});