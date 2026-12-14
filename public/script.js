// Base URL: https://http-api-1.zavhorodnii.org
// Docs:     https://http-api-1.zavhorodnii.org/doc

const API_URL = "https://http-api-1.zavhorodnii.org";
const LIMIT = 11;
const productsListEl = document.getElementById('products');
const [prevBtn, nextBtn] = document.querySelectorAll('#pagination .btn')
const pageInfoEl = document.querySelector('.page-info');
const statusEl = document.getElementById('status');
const loginFormEl = document.getElementById('login-form');
const loginInputEl = document.getElementById('login');
const passwordInputEl = document.getElementById('password');
const loginErrorEl = document.getElementById('login-error');

let currentPage = 1;

async function getProducts(pageNumber = 1, pageLimit = LIMIT) {
  const url = `${API_URL}/api/products?page=${pageNumber}&limit=${pageLimit}`;

  const response = await fetch(url);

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

  infoEl.appendChild(titleEl);
  infoEl.appendChild(descEl);

  //product side
  const sideEl = document.createElement('div');
  sideEl.className = 'product-side';

  //product price
  const priceEl = document.createElement('p');
  priceEl.innerText = `$${product.sale_price ?? product.price}`;
  priceEl.className = 'price';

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
  } catch (error) {
    loginErrorEl.innerText = error.message;
  }
}

function init() {
  prevBtn.addEventListener('click', onPrevButtonClick)
  nextBtn.addEventListener('click', onNextButtonClick)
  loginFormEl.addEventListener('submit', onLoginSubmit)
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
  loadProducts();
}

main();
