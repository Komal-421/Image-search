let input_el = document.querySelector("input");
let btn = document.querySelector("button");
let cont = document.querySelector(".imgs");




btn.addEventListener("click", ()=> {
    let item = input_el.value;
    console.log(item);
    getImages(item);
});

async function getImages(item){
    const url = `https://api.unsplash.com/search/photos?query=${item}&client_id=0737tpZTCEcm_BErtd3EFTPeGC8QfVVUkqxLe_5rGA0`;
    const res = await fetch(url);
    const data = await res.json();
    console.log(data);
    data.results.forEach(part => {
        const img = document.createElement("img");
        img.src = part.urls.raw;
        img.style.width = "30rem";
        img.style.height = "20rem";
        img.style.margin= "3rem"; 
        cont.appendChild(img);
        btn.addEventListener("click", ()=> {
            cont.removeChild(img);
        })
    });
}

