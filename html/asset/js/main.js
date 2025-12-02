
//trang sản phẩm
const arrcat = [
  { id: 1, name: "Thức ăn hạt cho mèo" },
  { id: 2, name: "Thức ăn hạt cho chó" },
  { id: 3, name: "Pate cho mèo" },
  { id: 4, name: "Pate cho chó" },
];
function htmlcat(cat) {
  return `<li onclick ="showDM(${cat.id})">${cat.name}</li>`
}
function showcat() {
  let str = ``;
  for (let i = 0; i < arrcat.length; i++) {
    const ele = arrcat[i];
    str += htmlcat(ele)

  }
  document.getElementById("cat").innerHTML = str;
}
let arrPro = [
  { id: 1, name: "Shiwkas", brand: "Shiwkas", img: ["hatcat1.png","hatcat1.png","hatcat1.png"], price: 32.2, iddm: 1, hot: 1, view: 100, desc: "Hạt dinh dưỡng cao cấp cho mèo trưởng thành." },
  { id: 2, name: "Royal Canin", brand: "Royal Canin", img: ["hatcat2.png","hatcat2.png","hatcat2.png"], price: 30.1, iddm: 1, hot: 1, view: 90, desc: "Hạt thức ăn chuyên dụng từ Royal Canin, dành cho mèo mọi lứa tuổi." },
  { id: 3, name: "Magnus", brand: "Magnus", img: ["hatcat3.png","hatcat3.png","hatcat3.png"], price: 30.1, iddm: 1, hot: 0, view: 85, desc: "Thức ăn giàu protein giúp lông mèo mượt mà và chắc khỏe." },
  { id: 4, name: "Kit Cat", brand: "Kit Cat", img: ["hatcat5.png","hatcat5.png","hatcat5.png"], price: 29.4, iddm: 1, hot: 0, view: 75, desc: "Hạt dinh dưỡng vị cá hồi cho mèo kén ăn." },
  { id: 5, name: "Pedigree", brand: "Pedigree", img: ["hatdog1.png","hatdog1.png","hatdog1.png"], price: 26.8, iddm: 2, hot: 1, view: 110, desc: "Hạt khô cho chó lớn với công thức bổ sung canxi." },
  { id: 6, name: "Autarky", brand: "Autarky", img: ["hatdog2.png","hatdog2.png","hatdog2.png"], price: 27.7, iddm: 2, hot: 0, view: 60, desc: "Thức ăn khô cho chó với nguồn nguyên liệu tự nhiên." },
  { id: 7, name: "Gusto", brand: "Gusto", img: ["hatdog3.png","hatdog3.png","hatdog3.png"], price: 27.8, iddm: 2, hot: 0, view: 50, desc: "Hạt mềm, dễ tiêu hóa, dành cho chó nhỏ." },
  { id: 8, name: "Royal Canin", brand: "Royal Canin", img: ["hatdog4.png","hatdog4.png","hatdog4.png"], price: 29.8, iddm: 2, hot: 0, view: 70, desc: "Thức ăn chuyên biệt giúp cải thiện lông và da chó." },
  { id: 9, name: "Ganador", brand: "Ganador", img: ["hatdog5.jpg","hatdog5.jpg","hatdog5.jpg"], price: 30.3, iddm: 2, hot: 1, view: 95, desc: "Hạt cao cấp chứa vitamin và khoáng chất cho chó." },
  { id: 10, name: "Yarrah", brand: "Yarrah", img: ["patecat1.png","patecat1.png","patecat1.png"], price: 40.6, iddm: 3, hot: 1, view: 100, desc: "Pate hữu cơ cho mèo, không chứa chất bảo quản." },
  { id: 11, name: "Tuna & Shirasu", brand: "Tuna & Shirasu", img: ["patecat2.jpg","patecat2.jpg","patecat2.jpg"], price: 28, iddm: 3, hot: 0, view: 65, desc: "Pate vị cá ngừ và cá Shirasu ngon miệng cho mèo." },
  { id: 12, name: "Royal Canin", brand: "Royal Canin", img: ["patecat3.jpg","patecat3.jpg","patecat3.jpg"], price: 30.1, iddm: 3, hot: 0, view: 80, desc: "Pate mềm dễ ăn, hỗ trợ tiêu hóa cho mèo nhỏ." },
  { id: 13, name: "Whiskat", brand: "Whiskat", img: ["patecat4.jpg","patecat4.jpg","patecat4.jpg"], price: 29.4, iddm: 3, hot: 0, view: 60, desc: "Pate thơm ngon cho mèo kén ăn, dễ hấp thu." },
  { id: 14, name: "Monge", brand: "Monge", img: ["patedog2.jpg","patedog2.jpg","patedog2.jpg"], price: 26.8, iddm: 4, hot: 0, view: 55, desc: "Pate mềm, dễ tiêu hóa, phù hợp với chó nhỏ tuổi." },
  { id: 15, name: "Royal Canin", brand: "Royal Canin", img: ["patedog3.jpg","patedog3.jpg","patedog3.jpg"], price: 27.7, iddm: 4, hot: 0, view: 70, desc: "Pate ẩm dành cho chó già hoặc có hệ tiêu hóa yếu." }
];



function htmlpro(pro) {
  let obj = JSON.stringify(pro);
  return `
    <div class="box">
      <a href="chitietsp.html?id=${pro.id}">
        <img src="asset/img/${pro.img[0]}" alt="${pro.name}">
      </a>
      <h3>${pro.name}</h3>
      <p><span>${pro.price}</span></p>
      <div class="content">
        <input type="number" class="qty-input" value="1" min="1">
        <button class="add-cart-button" onclick="addCartById(this, ${pro.id})">+</button>
        <button class="buy-button">Mua ngay</button>
      </div>
    </div>
  `;
}
//để tìm sản phẩm từ arrPro
function addCartById(ctrl, id) {
    const obj = arrPro.find(p => p.id === id);
    if (obj) {
        addCart(ctrl, obj);
    } else {
        console.error("Không tìm thấy sản phẩm ID:", id);
    }
}


function showpro(mang, noihienthi) {
  let str = ``;
  for (let i = 0; i < mang.length; i++) {
    const ele = mang[i];
    str += htmlpro(ele);
  }
  noihienthi.innerHTML = str;
};

function showDM(idcat) {
  let arrDM = [];
  for (let i = 0; i < arrPro.length; i++) {
    const ele = arrPro[i];
    if (ele.iddm == idcat) {
      arrDM.push(ele);
    }

  }
  showpro(arrDM, document.getElementById("pro"));
};
function showHot() {
  let arrHot = [];
  let dem = 0
  for (let i = 0; i < arrPro.length; i++) {
    const ele = arrPro[i];
    if (ele.hot == 1) {
      dem++;
      if (dem < 6) {
        arrHot.push(ele);
      }

    }

  }
  showpro(arrHot, document.getElementById("hot"));
};

function showNew() {
  let arrNew = [];
  let dem = 0;
  for (let i = arrPro.length - 1; i >= 0; i--) {
    const ele = arrPro[i];
    dem++;
    if (dem <= 5) {
      arrNew.push(ele);
    } else {
      break;
    }
  }
  showpro(arrNew, document.getElementById("new"));
}

let arrPate = [
  { id: 1, name: "Yarrah", img: ["patecat1.png"], price: "$40.6", iddm: 3 },
  { id: 2, name: "Tuna & Shirasu", img: ["patecat2.jpg"], price: "$28", iddm: 3 },
  { id: 3, name: "Royal Canin", img: ["patecat3.jpg"], price: "$30.1", iddm: 3 },
  { id: 4, name: "Whiskat", img: ["patecat4.jpg"], price: "$29.4", iddm: 3 },
  { id: 5, name: "Monge", img: ["patedog2.jpg"], price: "$26.8", iddm: 3 },
  { id: 6, name: "Royal Canin", img: ["patedog3.jpg"], price: "$27.7", iddm: 3 },
  { id: 7, name: "SmartHeart", img: ["patedog6.jpg"], price: "$27.8", iddm: 3 },
  { id: 8, name: "Royal Canin", img: ["patedog5.jpg"], price: "$29.8", iddm: 3 }
];

function showspPate() {
  let str = ``;
  for (let i = 0; i < arrPate.length; i++) {
    const ele = arrPate[i];
    str += htmlpro(ele);
  }
  document.getElementById("pate").innerHTML = str;
}

let arrHat = [
  { id: 1, name: "Whiskat", img: ["hatcat1.png"], price: "$40.6", iddm: 3 },
  { id: 2, name: "Royal Canin", img: ["hatcat2.png"], price: "$28", iddm: 3 },
  { id: 3, name: "Magnus", img: ["hatcat3.png"], price: "$30.1", iddm: 3 },
  { id: 4, name: "Kit Cat", img: ["hatcat5.png"], price: "$29.4", iddm: 3 },
  { id: 5, name: "Pedigree", img: ["hatdog1.png"], price: "$26.8", iddm: 3 },
  { id: 6, name: "Autrak", img: ["hatdog2.png"], price: "$27.7", iddm: 3 },
  { id: 7, name: "Gusto", img: ["hatdog3.png"], price: "$27.8", iddm: 3 },
  { id: 8, name: "Royal Canin", img: ["hatdog4.png"], price: "$29.8", iddm: 3 }
];


function showspHat() {
  let str = ``;
  for (let i = 0; i < arrHat.length; i++) {
    const ele = arrHat[i];
    str += htmlpro(ele);
  }
  document.getElementById("hat").innerHTML = str;
}
