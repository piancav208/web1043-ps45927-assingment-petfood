//local storage: arrCart[{"sp": obj, "qty":1}]
let arrCart = localStorage.getItem("arrCart") == null ? [] : JSON.parse(localStorage.getItem("arrCart"));
document.getElementById("sl").innerText = arrCart.length;

function addCart(ctrl, obj) {
    //ctrl: add nhấn vào
    //obj: sản phẩm nhấn vào
    let sl = parseInt(ctrl.previousElementSibling.value);
    var flag = false;//Kiểm tra sản phẩm thêm có tong giỏ hàng chưa: false: chưa có
    for (let i = 0; i < arrCart.length; i++) {
        const ele = arrCart[i];
        if (ele.sp.id == obj.id) {
            //Sản phẩm đã có: tăng số lượng lên
            flag = true;
            ele.qty += sl;
            break;
        }
    }

    if (flag == false) {
        let cartitem = { "sp": obj, "qty": sl }
        arrCart.push(cartitem);
    }

    document.getElementById('sl').innerText = arrCart.length;
    localStorage.setItem("arrCart", JSON.stringify(arrCart));
}

function ShowCart() {
    let str =
        `<div class="cart-grid">
        <div class="cart-table-wrap">
          <table aria-describedby="cart-description">
            <caption class="sr-only">Danh sách sản phẩm trong giỏ</caption>
            <colgroup>
              <col style="width:6%;">
              <col style="width:52%;">
              <col style="width:8%;">
              <col style="width:12%;">
              <col style="width:14%;">
              <col style="width:8%;">
            </colgroup>
            <thead>
              <tr>
                <th>Sản phẩm</th>
                <th>Tên sản phẩm</th>
                <th>Số lượng</th>
                <th>Đơn giá</th>
                <th>Thành tiền</th>
                <th>Xóa</th>
              </tr>
            </thead>
            <tbody>
        `;

    let tong = 0;
    for (let i = 0; i < arrCart.length; i++) {
        const ele = arrCart[i];
        // Tách chuỗi ảnh ra mảng
        str += `<tr>
                  <td><img src="asset/img/${ele.sp.img[0]}" alt="${ele.sp.name}"></td>
                  <td>${ele.sp.name}</td>
                  <td class="center">${ele.qty}</td>
                  <td class="price">${Intl.NumberFormat("en-US").format(ele.sp.price)} $</td>
                  <td class="price">${Intl.NumberFormat("en-US").format(ele.qty * ele.sp.price)} $</td>
                 <td><a href=""><button class="btn-del" onclick="delCart(${ele.sp.id})">x</button></a></td>
                </tr>`;
        tong += ele.qty * ele.sp.price;
    }
    let tt = tong + 51000;
    str +=
        `</tbody>
                </table>
                </div>
            </div>
           <aside class="total-section" aria-label="Tóm tắt đơn hàng">
    <div class="total-item">
        <span class="label">Tạm tính:</span>
        <span class="value">${Intl.NumberFormat("en-US").format(tong)} ₫</span>
    </div>
    <div class="total-item">
        <span class="label">Giao hàng:</span>
        <span class="value">51.000 ₫</span>
    </div>
    <div class="total-item total">
        <span class="label">Tổng:</span>
        <span class="value">${Intl.NumberFormat("en-US").format(tt)} ₫</span>
    </div>
    <button class="btn">Thanh toán</button>
</aside>

            `;
    document.getElementById("cart").innerHTML = str;
}

function delCart(id) {
    let vt;
    for (let i = 0; i < arrCart.length; i++) {
        const ele = arrCart[i];
        if (ele.sp.id == id) {
            vt = i;
            break;
        }
    }
    arrCart.splice(vt, 1);
    localStorage.setItem("arrCart", JSON.stringify(arrCart));
    ShowCart();
}

function dellAllCart() {
    arrCart.splice(0, arrCart.length);
    localStorage.setItem("arrCart", JSON.stringify(arrCart));
     ShowCart();
}


