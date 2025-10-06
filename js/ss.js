window.addEventListener("scroll", function () {
      const header = document.querySelector(".main-header");
      if (window.scrollY > 50) { header.classList.add("scrolled"); }
      else { header.classList.remove("scrolled"); }
    });

    const PRODUCTS = [
  {id:1,name:'Trà Ô Long Hương Mật',price:120000,rating:4.6,type:'oolong',caffeine:'Trung bình',aroma:'Mật ong, hoa nhài',benefits:['Tăng tỉnh táo','Giảm stress'],image:'../img/traolonghuongmat.jpg'},
  {id:2,name:'Trà Xanh Nhật Bản',price:95000,rating:4.7,type:'green',caffeine:'Thấp',aroma:'Cỏ non, Umami',benefits:['Chống oxi hóa','Tốt cho da'],image:'../img/traxanhnhatban.jpg'},
  {id:3,name:'Trà Đen Ceylon',price:88000,rating:4.3,type:'black',caffeine:'Cao',aroma:'Hương gỗ, mật',benefits:['Tăng năng lượng','Hương đậm'],image:'../img/tra-den.jpeg'},
  {id:4,name:'Trà Thảo Mộc Hoa Hồng',price:75000,rating:4.2,type:'herbal',caffeine:'Không',aroma:'Hoa hồng',benefits:['Thư giãn','Ngủ ngon'],image:'../img/trathaomochoahong.png'},
  {id:5,name:'Trà Earl Grey',price:90000,rating:4.5,type:'black',caffeine:'Cao',aroma:'Hương cam bergamot',benefits:['Tăng tỉnh táo','Hương thơm độc đáo'],image:'../img/anhtraearlgrey.png'},
  {id:6,name:'Trà Oolong Hoa Nhài',price:125000,rating:4.7,type:'oolong',caffeine:'Trung bình',aroma:'Hoa nhài tươi',benefits:['Thư giãn','Giảm mệt mỏi'],image:'../img/traolonghoanhai.jpg'},
  {id:7,name:'Trà Thảo Mộc Bạc Hà',price:80000,rating:4.4,type:'herbal',caffeine:'Không',aroma:'Bạc hà tươi mát',benefits:['Hỗ trợ tiêu hóa','Thư giãn'],image:'../img/trathaomocbacha.jpg'},
  {id:8,name:'Trà Xanh Matcha Latte',price:130000,rating:4.9,type:'green',caffeine:'Thấp',aroma:'Vị matcha đậm',benefits:['Chống oxi hóa','Tăng năng lượng'],image:'../img/anhmatchalatte.jpg'},
  {id:9,name:'Trà Hoa Cúc',price:70000,rating:4.3,type:'herbal',caffeine:'Không',aroma:'Hoa cúc vàng',benefits:['Giảm căng thẳng','Hỗ trợ ngủ ngon'],image:'../img/trahoacuc.png'},
  {id:10,name:'Trà Sen Tây Hồ',price:135000,rating:4.8,type:'green',caffeine:'Thấp',aroma:'Hương sen dịu nhẹ',benefits:['Thư giãn','Giảm căng thẳng'],image:'../img/trasentayho.png'}
];


    const state={products:PRODUCTS.slice(),compare:[]};
    function formatVND(n){return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,".")+" ₫";}
    function findProduct(id){return state.products.find(p=>p.id===id);}
    function renderProducts(){
      const grid=document.getElementById('productGrid'); grid.innerHTML='';
      state.products.forEach(p=>{
        const col=document.createElement('div'); col.className='col-md-6';
        col.innerHTML=`
        <div class="card h-100">
          <div class="product-thumb" style="background-image:url(${p.image})"></div>
          <div class="product-body">
            <div class="product-title">${p.name}</div>
            <div class="product-sub">${p.aroma}</div>
            <div class="price mb-2">${formatVND(p.price)}</div>
            <div class="d-flex gap-2">
              <button class="btn-square" onclick="viewQuick(${p.id})"><i class="fa fa-eye me-1"></i>Xem</button>
              <button class="btn-square primary" onclick="toggleCompare(${p.id})"><i class="fa fa-scale-balanced me-1"></i>Thêm</button>
            </div>
          </div>
        </div>`;
        grid.appendChild(col);
      });
      document.getElementById('productCount').innerText=state.products.length;
    }

    function toggleCompare(id){
      const idx=state.compare.indexOf(id);
      if(idx>-1)state.compare.splice(idx,1);
      else{
        if(state.compare.length>=3){ alert('Chỉ được chọn tối đa 3 sản phẩm.'); return; }
        state.compare.push(id);
      }
      renderCompareChips();renderComparisonTable();
    }

    function renderCompareChips(){
      const list=document.getElementById('compareList'); list.innerHTML='';
      state.compare.forEach(id=>{
        const p=findProduct(id);
        const chip=document.createElement('div');
        chip.className='chip';
        chip.innerHTML=`<img src="${p.image}"><div style="font-size:.88rem"><strong>${p.name}</strong><div style="color:#7a7a7a">${formatVND(p.price)}</div></div><button class="btn btn-link text-danger p-0 ms-2" onclick="toggleCompare(${p.id})"><i class="fa fa-times"></i></button>`;
        list.appendChild(chip);
      });
      document.getElementById('openCompare').disabled=state.compare.length<2;
    }

    function renderComparisonTable(){
      const table=document.getElementById('comparisonTable');
      if(!state.compare.length){ table.innerHTML = '<tr><td class="text-muted">Chưa có sản phẩm để so sánh</td></tr>'; return; }
      const selected = state.compare.map(id => findProduct(id));
      let html = '<thead><tr><th>Thuộc tính</th>';
      selected.forEach(p => { html += `<th>${p.name}<div class="text-muted small">${formatVND(p.price)}</div></th>`; });
      html += '</tr></thead><tbody>';
      html += '<tr><td class="attr">Hình ảnh</td>' + selected.map(p => `<td><img src="${p.image}" style="width:160px;height:100px;object-fit:cover;border-radius:8px"></td>`).join('') + '</tr>';
      html += '<tr><td class="attr">Đánh giá</td>' + selected.map(p => `<td>${p.rating} / 5</td>`).join('') + '</tr>';
      html += '<tr><td class="attr">Caffeine</td>' + selected.map(p => `<td>${p.caffeine}</td>`).join('') + '</tr>';
      html += '<tr><td class="attr">Hương vị</td>' + selected.map(p => `<td>${p.aroma}</td>`).join('') + '</tr>';
      html += '<tr><td class="attr">Lợi ích</td>' + selected.map(p => `<td style="text-align:left"><ul>${p.benefits.map(b => `<li>${b}</li>`).join('')}</ul></td>`).join('') + '</tr>';
      html += '<tr><td></td>' + selected.map(p => `<td><button class="btn-square primary" onclick="addToCart(${p.id})"><i class="fa fa-cart-plus me-1"></i> Thêm vào giỏ</button> <button class="btn-square" onclick="toggleCompare(${p.id})"><i class="fa fa-trash me-1"></i> Bỏ</button></td>`).join('') + '</tr>';
      html += '</tbody>';
      table.innerHTML = html;
    }

    function addToCart(id){ const p=findProduct(id); alert(`Đã thêm "${p.name}" vào giỏ (demo).`); }
    function viewQuick(id){ const p=findProduct(id); alert(`${p.name}\nGiá: ${formatVND(p.price)}\nHương: ${p.aroma}`); }

    document.getElementById('clearCompare').addEventListener('click',()=>{ state.compare=[]; renderCompareChips(); renderComparisonTable(); });
    document.getElementById('openCompare').addEventListener('click',()=>document.getElementById('compareCard').scrollIntoView({behavior:'smooth'}));

    renderProducts(); renderCompareChips(); renderComparisonTable();