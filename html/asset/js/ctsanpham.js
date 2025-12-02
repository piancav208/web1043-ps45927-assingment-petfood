  let url = window.location.search;
        let paras = new URLSearchParams(url);
        let id = paras.get("id");

        function timSP(id) {
            for (let i = 0; i < arrPro.length; i++) {
                const ele = arrPro[i];
                if (ele.id == id) {
                    return ele;
                }
            }
        }

        let pro = timSP(id);

        if (pro) {
            document.getElementById("hinh").innerHTML = `<img src="../html/asset/img/${pro.img}" alt="${pro.name}">`;
            document.getElementById("ten").innerText = pro.name;
            document.getElementById("thuonghieu").innerText = "Thương hiệu: " + pro.brand;
            document.getElementById("gia").innerText = "$"+ pro.price ;
            document.getElementById("mota").innerText = pro.desc;
        } else {
            document.getElementById("ten").innerText = "Không tìm thấy sản phẩm.";
        }

        