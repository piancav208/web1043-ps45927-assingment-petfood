let arrimg = ["banner1.jpg", "banner2.jpg", "banner3.jpg", "banner4.jpg"];
let cur = 0;

function hienthi(id) {
    let str = `<img src="asset/img/${arrimg[id]}" alt="Banner ${id + 1}">`;
    document.getElementById("banner").innerHTML = `
        ${str}
        <button class="prev" onclick="plusSlides(-1)">❮</button>
        <button class="next" onclick="plusSlides(1)">❯</button>
    `;
}

function plusSlides(n) {
    cur += n;
    if (cur >= arrimg.length) cur = 0;
    if (cur < 0) cur = arrimg.length - 1;
    hienthi(cur);
}

function next() {
    plusSlides(1);
}

setInterval(next, 3000);
