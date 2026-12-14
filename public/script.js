const LIMIT = 11;
const productsListEl = document.getElementById('products');
const [prevBtn, nextBtn] = document.querySelectorAll('#pagination .btn')
const pageInfoEl = document.querySelector('.page-info');
const statusEl = document.getElementById('status');
const loginFormEl = document.getElementById('login-form');
const loginInputEl = document.getElementById('login');
const passwordInputEl = document.getElementById('password');
const loginErrorEl = document.getElementById('login-error');
const logoutBtnEl = document.getElementById('logout-btn');
const usernameEl = document.getElementById('user-name');
const userInfoEl = document.getElementById('user-info');
const loginSectionEl = document.getElementById('login-section');
const catalogSectionEl = document.getElementById('catalog-section');


let currentPage = 1;

async function getProducts(pageNumber = 1, pageLimit = LIMIT) {
  const token = localStorage.getItem('token');
  const url = `/api/products?page=${pageNumber}&limit=${pageLimit}`;

  const response = await fetch(url, {
    headers: {Authorization: `Bearer ${token}`}
  });

  if (response.status === 401) {
    localStorage.removeItem('token');
    showLogin();
    throw new Error('Unauthorized');
  }

  if (!response.ok) {
    throw new Error('Failed to fetch the products')
  }

  const { data, pagination } = await response.json();
  return {data, pagination};
}

function createProductsEl(product) {
  // li
  const productEl = document.createElement('li');
  productEl.className = 'product';

  //feature
  if (product.is_featured) {
    productEl.classList.add('featured');
  }

  //product thumb
  const thumbEl = document.createElement('div');
  thumbEl.className = 'product-thumb';

  //product info
  const infoEl = document.createElement('div');
  infoEl.className = 'product-info';

  //product title
  const titleEl = document.createElement('h2');
  titleEl.innerText = product.name;
  titleEl.className = 'product-title';

  //product desc
  const descEl = document.createElement('p');
  descEl.innerText = product.description;
  descEl.className = 'product-desc';

  //top (for featured)
  const topEl = document.createElement('div');
  topEl.className = 'product-top';
  topEl.appendChild(titleEl);

  //featured (button)
  if (product.is_featured) {
    const featureEl = document.createElement('span');
    featureEl.className = 'label label-featured';
    featureEl.innerText = 'Featured';
    topEl.appendChild(featureEl);
  }

  infoEl.appendChild(topEl);
  infoEl.appendChild(descEl);

  //discount logic
  if (product.sale_price !== null) {
    const discount = Math.round((1 - product.sale_price/product.price) * 100);

    const discountEl = document.createElement('span');
    discountEl.innerText = `-${discount}%`;
    discountEl.className = 'label label-sale';
    topEl.appendChild(discountEl);
  }

  //product side
  const sideEl = document.createElement('div');
  sideEl.className = 'product-side';

  //product price
  const priceEl = document.createElement('p');
  priceEl.className = 'price';

  if (product.sale_price !== null) {
    const saleEl = document.createElement('span');
    saleEl.innerText = `${product.sale_price}$`;
    saleEl.className = 'sale';

    const oldPriceEl = document.createElement('span');
    oldPriceEl.innerText = `${product.price}$`;
    oldPriceEl.className = 'old-price';
    priceEl.appendChild(saleEl);
    priceEl.appendChild(oldPriceEl);
  } else {
    priceEl.innerText = `${product.price}$`;
  }

  //stock in-stock
  const stockEl = document.createElement('p');
  stockEl.innerText = `In stock · ${product.stock_quantity} pcs`;
  stockEl.className = 'stock in-stock';

  //btn btn-primary
  const buttonEl = document.createElement('button');
  buttonEl.type = 'button';
  buttonEl.innerText = 'Add to wishlist';
  buttonEl.className = 'btn btn-primary';

  sideEl.appendChild(priceEl);
  sideEl.appendChild(stockEl);
  sideEl.appendChild(buttonEl);

  productEl.appendChild(thumbEl);
  productEl.appendChild(infoEl);
  productEl.appendChild(sideEl);

  return productEl;
}

async function onPrevButtonClick() {
  if (currentPage <= 1){
    return ;
  }

  currentPage -= 1;
  await loadProducts();
}

async function onNextButtonClick() {
  currentPage += 1;
  await loadProducts();
}

async function loginUser(login, password) {
  const response = await fetch('/auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({login, password})
  });

  if (!response.ok) {
    throw new Error('wrong login or password!');
  }

  const { token } = await response.json();
  return token;
}

async function onLoginSubmit(event) {
  event.preventDefault();

  try {
    const token = await loginUser(loginInputEl.value, passwordInputEl.value);
    localStorage.setItem('token', token);
    loginErrorEl.innerText = '';
    showCatalog(token);
    loadProducts();
  } catch (error) {
    loginErrorEl.innerText = error.message;
  }
}

function getUsername(token){
  const parts = token.split('.');
  const payloadText = atob(parts[1]);
  const payload = JSON.parse(payloadText);
  return payload.login;
}

function showLogin(){
  loginSectionEl.classList.remove('hidden');
  catalogSectionEl.classList.add('hidden');
  userInfoEl.classList.add('hidden');
}

function showCatalog(token){
  usernameEl.innerText = getUsername(token);
  loginSectionEl.classList.add('hidden');
  catalogSectionEl.classList.remove('hidden');
  userInfoEl.classList.remove('hidden');
}

function onLogoutClick() {
  localStorage.removeItem('token');
  showLogin();
}

function init() {
  prevBtn.addEventListener('click', onPrevButtonClick)
  nextBtn.addEventListener('click', onNextButtonClick)
  loginFormEl.addEventListener('submit', onLoginSubmit)
  logoutBtnEl.addEventListener('click', onLogoutClick)
}


async function loadProducts() {
  const {data: products, pagination} = await getProducts(currentPage);

  const fragment = new DocumentFragment();

  for (const product of products){
    const productEl = createProductsEl(product);
    fragment.appendChild(productEl);
  }

  productsListEl.replaceChildren(fragment);

  statusEl.innerText = `Showing ${products.length} of ${pagination.total} products`;
  pageInfoEl.innerText = `${pagination.page} / ${pagination.totalPages}`;

  prevBtn.disabled = !pagination.hasPrev;
  nextBtn.disabled = !pagination.hasNext;
}

async function main() {
  init();

  const token = localStorage.getItem('token');
  if (token) {
    showCatalog(token);
    loadProducts();
  } else{
    showLogin();
  }
}

main();
