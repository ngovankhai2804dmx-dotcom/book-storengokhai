let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartUI(){
  document.getElementById("cart-count").innerText = cart.length;
}


const upcomingBooks = [
  {name:"Hạt Giống Tâm Hồn Và Ý Nghĩa Cuộc Sống",price:120000,img:"images/new1.jpg"},
  {name:"Bài Giảng Cuối Cùng",price:150000,img:"images/new2.jpg"},
  {name:"Tuổi Trẻ Đáng Giá Bao Nhiêu",price:130000,img:"images/new3.jpg"},
  {name:"Thức Tỉnh Mục Đích Sống",price:140000,img:"images/new4.jpg"},
  {name:"Tâm Hồn Cao Cả",price:110000,img:"images/new5.jpg"}
];

const featuredBooks = [
  {name:"Đắc Nhân Tâm",price:150000,img:"images/sach1.jpg"},
  {name:"Nhật Kí Trong Tù",price:140000,img:"images/sach20.jpg"},
  {name:"Đời Ngắn Đừng Ngủ Dài",price:160000,img:"images/sach3.jpg"},
  {name:"Lịch Sử Kinh Tế Học",price:180000,img:"images/sach4.jpg"},
  {name:"Bài Giảng Cuối Cùng",price:130000,img:"images/new2.jpg"}
];

const books = [
  {name:"Đắc Nhân Tâm",price:120000,img:"images/sach1.jpg",category:"doisong"},
  {name:"Chí Phèo",price:150000,img:"images/sach2.jpg",category:"vanhoc"},
  {name:"Đời Ngắn Đừng Ngủ Dài",price:135000,img:"images/sach3.jpg",category:"kynang"},
  {name:"Lịch Sử Kinh Tế Học",price:160000,img:"images/sach4.jpg",category:"kinhte"},
  {name:"Khéo Ăn Khéo Nói",price:140000,img:"images/sach5.jpg",category:"kynang"},
  {name:"Kỹ Năng Giao Tiếp",price:125000,img:"images/sach6.jpg",category:"kynang"},
  {name:"Đừng Để Kẻ Xấu Biết Bạn Thế Nào",price:115000,img:"images/sach7.jpg",category:"kynang"},
  {name:"Gã Nghiện Giày",price:145000,img:"images/sach8.jpg",category:"kinhte"},
  {name:"Conan Bộ Đặc Biệt",price:120000,img:"images/sach9.jpg",category:"truyentranh"},
  {name:"Doremon",price:125000,img:"images/sach10.jpg",category:"truyentranh"},
  {name:"Doremon Truyện Màu",price:110000,img:"images/sach11.jpg",category:"truyentranh"},
  {name:"Onepiece",price:110000,img:"images/sach12.jpg",category:"truyentranh"},
  {name:"Onepiece 2",price:110000,img:"images/sach13.jpg",category:"truyentranh"},
  {name:"Stop Over Thinking",price:150000,img:"images/sach14.jpg",category:"doisong"},
  {name:"Tuổi Trẻ Đáng Giá Bao Nhiêu",price:100000,img:"images/sach15.jpg",category:"doisong"},
  {name:"Đọc Sách Thay Đổi Cuộc Đời",price:133000,img:"images/sach16.jpg",category:"doisong"},
  {name:"Đời Bạn Bạn Sống",price:128000,img:"images/sach17.jpg",category:"doisong"},
  {name:"Thơ Tố Hữu",price:170000,img:"images/sach18.jpg",category:"vanhoc"},
  {name:"Tắt Đèn Ngô Tất Tố",price:160000,img:"images/sach19.jpg",category:"vanhoc"},
  {name:"Nhật Kí Trong Tù",price:170000,img:"images/sach20.jpg",category:"vanhoc"},
  {name:"Tuyển Tập Nam Cao",price:170000,img:"images/sach21.jpg",category:"vanhoc"},
  {name:"Tấm Cám",price:170000,img:"images/sach22.jpg",category:"vanhoc"},
  {name:"Vợ Nhặt",price:170000,img:"images/sach23.jpg",category:"vanhoc"},
  {name:"Cách nền Kinh Tế Vạn Hành",price:145000,img:"images/sach24.jpg",category:"kinhte"},
  {name:"Khác Biệt hay Là Chết",price:145000,img:"images/sach25.jpg",category:"kinhte"},
  {name:"Kinh Tế Phát Triển",price:145000,img:"images/sach26.jpg",category:"kinhte"},
  {name:"Cậu Bé Bút Chì",price:120000,img:"images/sach27.jpg",category:"truyentranh"},
  {name:"Oggy",price:120000,img:"images/sach28.jpg",category:"truyentranh"}
];

const slides = [
  "images/banner1.jpg",
  "images/banner2.jpg",
  "images/banner3.jpg"
];

let i = 0;
setInterval(()=>{
  i = (i+1) % slides.length;
  document.getElementById("slide-img").src = slides[i];
},2000);

let currentList = books;

function renderBooks(list){
  currentList = list;
  let html = "";

  list.forEach((b, i)=>{
    html += `
    <div class="card" onclick="openDetail(${i})">
      <img src="${b.img}">
      <h4>${b.name}</h4>
      <p class="price">${b.price.toLocaleString()}đ</p>
      <button onclick="event.stopPropagation(); addToCart(${i})">Mua</button>
    </div>`;
  });

  document.getElementById("products").innerHTML = html;
}

function renderUpcoming(){
  let html = "";
  upcomingBooks.forEach((b)=>{
    html += `
    <div class="card">
      <img src="${b.img}">
      <h4>${b.name}</h4>
      <p class="price">${b.price.toLocaleString()}đ</p>
    </div>`;
  });

  document.getElementById("upcoming").innerHTML = html;
}

function renderFeatured(){
  let html = "";
  featuredBooks.forEach((b)=>{
    html += `
    <div class="card">
      <img src="${b.img}">
      <h4>${b.name}</h4>
      <p class="price">${b.price.toLocaleString()}đ</p>
    </div>`;
  });

  document.getElementById("featured").innerHTML = html;
}

function filterCategory(category){
  if(category === "all"){
    renderBooks(books);
  } else {
    let filtered = books.filter(b => b.category === category);
    renderBooks(filtered);
  }
}

function addToCart(index){
  cart.push(currentList[index]);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
}

document.addEventListener("click", function(e){
  if(e.target.innerText === "Mua"){
    let card = e.target.closest(".card");
    let img = card.querySelector("img");

    let fly = img.cloneNode();
    fly.classList.add("fly-img");

    let rect = img.getBoundingClientRect();
    fly.style.left = rect.left + "px";
    fly.style.top = rect.top + "px";

    document.body.appendChild(fly);

    let cartIcon = document.querySelector(".cart");
    let cartRect = cartIcon.getBoundingClientRect();

    setTimeout(()=>{
      fly.style.left = cartRect.left + "px";
      fly.style.top = cartRect.top + "px";
      fly.style.width = "20px";
      fly.style.height = "20px";
    },10);

    setTimeout(()=>fly.remove(),800);
  }
});

function openCart(){
  document.getElementById("cartModal").style.display="block";
  renderCart();
}

function closeCart(){
  document.getElementById("cartModal").style.display="none";
}

function renderCart(){
  let html="";
  let total=0;

  cart.forEach(i=>{
    total+=i.price;
    html+=`<p>${i.name}</p>`;
  });

  document.getElementById("cart-items").innerHTML=html;
  document.getElementById("cart-total").innerText="Tổng: "+total;
}
function openIntro(){
  document.getElementById("introModal").style.display = "block";
}

function closeIntro(){
  document.getElementById("introModal").style.display = "none";
}

/* click ngoài để đóng */
window.onclick = function(e){
  let modal = document.getElementById("introModal");
  if(e.target === modal){
    modal.style.display = "none";
  }
}

function closeAllModal(){
  document.querySelectorAll(".modal").forEach(m=>{
    m.style.display = "none";
  });
}

let sodu = 0;

function openNap(){
  closeAllModal();
  document.getElementById("napModal").style.display = "block";
}

function closeNap(){
  document.getElementById("napModal").style.display = "none";
}

function napTien(){
  let tien = parseInt(document.getElementById("nap-money").value);
  if(!isNaN(tien)){
    sodu += tien;
    document.getElementById("so-du").innerText =
      "Số dư: " + sodu.toLocaleString() + "đ";
  }
}

function openContact(){
  closeAllModal();
  document.getElementById("contactModal").style.display = "block";
}

function closeContact(){
  document.getElementById("contactModal").style.display = "none";
}

function sendContact(){
  alert("Đã gửi liên hệ thành công!");
}

function openCart(){
  closeAllModal();
  document.getElementById("cartModal").style.display = "block";
  renderCart();
}

function closeCart(){
  document.getElementById("cartModal").style.display = "none";
}

function clearCart(){
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
  renderCart();
}
function openDetail(index){
  let b = currentList[index];

  document.getElementById("modal-img").src = b.img;
  document.getElementById("modal-title").innerText = b.name;
  document.getElementById("modal-price").innerText =
    b.price.toLocaleString() + "đ";

  closeAllModal();
  document.getElementById("modal").style.display = "block";
}

function closeModal(){
  document.getElementById("modal").style.display = "none";
}

window.onload = function(){
  renderBooks(books);
  renderUpcoming();
  renderFeatured();
  updateCartUI();
}

let user = localStorage.getItem("user") || null;

function openLogin(){
  closeAllModal();
  document.getElementById("loginModal").style.display = "block";
}

function closeLogin(){
  document.getElementById("loginModal").style.display = "none";
}

function register(){
  let u = document.getElementById("login-user").value;
  let p = document.getElementById("login-pass").value;

  if(u === "" || p === ""){
    document.getElementById("login-msg").innerText = "Nhập đầy đủ!";
    return;
  }

  localStorage.setItem("account", JSON.stringify({user:u, pass:p}));
  document.getElementById("login-msg").innerText = "Đăng ký thành công!";
}

function login(){
  let u = document.getElementById("login-user").value;
  let p = document.getElementById("login-pass").value;

  let acc = JSON.parse(localStorage.getItem("account"));

  if(acc && acc.user === u && acc.pass === p){
    user = u;
    localStorage.setItem("user", user);

    updateUserUI();
    closeLogin();
  }else{
    document.getElementById("login-msg").innerText = "Sai tài khoản!";
  }
}

function logout(){
  user = null;
  localStorage.removeItem("user");
  updateUserUI();
}

function updateUserUI(){
  let el = document.getElementById("user-info");

  if(user){
    el.innerHTML = "👤 " + user + ' <span onclick="logout()" style="cursor:pointer;">(Thoát)</span>';
  }else{
    el.innerText = "";
  }
}

updateUserUI();