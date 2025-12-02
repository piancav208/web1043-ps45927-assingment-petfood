let Name = localStorage.getItem('Name');
let str1 = '';

if (!Name) {
  str1 = `<li><a href="#">Tài Khoản<span class="arrow">▼</span></a>
        <ul class="sub-menu"">
          <li><a href="dangky.html">Đăng Ký</a></li>
          <li id='dangnhap'><a href="dangnhap.html">Đăng Nhập</a></li>
        </ul></li>`;
} else {
  str1 = `<li><a href="#">${Name}<span class="arrow">▼</span></a>
        <ul class="sub-menu"">
          <li><a href="dangxuat.html">Đăng Xuất</a></li>
        </ul></li>`;
}
let str = `
      <ul class="nav-menu">
       <li><a href="indez.html"><i class="fas fa-home"></i> Trang Chủ</a></li>
        <li><a href="tatca.html"><i class="fas fa-shopping-basket"></i> Sản Phẩm</a>
          <ul class="sub-menu">
            <li><a href="hat.html">Thức ăn hạt</a></li>
            <li><a href="pate.html">Thức ăn ướt</a></li>
          </ul>
        </li>
        <li><a href="#tag"><i class="fas fa-info-circle"></i> Về Chúng Tôi</a></li>
        <li><a href="lienhe.html"><i class="fas fa-phone"></i> Liên Hệ</a></li>
        ${str1}
      </ul>
      `

  ;

document.getElementById('menu').innerHTML = str;

