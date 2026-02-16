async function renderPage() {
    const response = await fetch('data.json')
    const data = await response.json()
    let quantity = 0
    let cart = []
    function renderHomePage() { let html = ` <section class="first-page">

  <header class="header">
    <img src="assets/shared/desktop/logo.svg" alt="Audiophile logo">

    <nav>
      <ul>
        <li>Home</li>
        <li class="headphones">Headphones</li>
        <li class="speakers">Speakers</li>
        <li class="earphones">Earphones</li>
      </ul>
    </nav>

    <div class="cart-box">
      <img src="assets/shared/desktop/icon-cart.svg" class="cart-icon" alt="">
      <div class="cart-badge">${quantity}</div>
    </div>
  </header>

  <section class="hero">
    <div class="hero-content">
      <p class="overline">NEW PRODUCT</p>
      <h1>XX99 MARK II<br>HEADPHONES</h1>
      <p class="desc">
        Experience natural, lifelike audio and exceptional build
        quality made for the passionate music enthusiast.
      </p>
    <button class="see-product js-see-button headphones">SEE PRODUCT</button>
    </div>

    <img src="../image.png" class="hero-img" alt="XX99 Mark II Headphones">
  </section>

</section>
<section class="category-container">
  <div class="category-card">
    <img src="assets/shared/desktop/image-category-thumbnail-headphones.png" alt="Headphones" class="product-img">
    <h3>HEADPHONES</h3>
    <p class="headphones">SHOP <span class="arrow">></span></p>
  </div>

  <div class="category-card">
    <img src="assets/shared/desktop/image-category-thumbnail-speakers.png" alt="Speakers" class="product-img">
    <h3>SPEAKERS</h3>
    <p class="speakers">SHOP <span class="arrow">></span></p>
  </div>

  <div class="category-card">
    <img src="assets/shared/desktop/image-category-thumbnail-earphones.png" alt="Earphones" class="product-img">
    <h3>EARPHONES</h3>
    <p class="earphones">SHOP <span class="arrow">></span></p>
  </div>
</section>
<br>
<section class="zx-9">
<img class="zx-9img" width="400px" src="assets/home/desktop/image-speaker-zx9.png" alt="">
<div style="color: white; font-family: sans-serif;">
  <p style="font-size: 3rem; font-weight: bold; text-transform: uppercase;">ZX9 Speaker</p>
  <p style="font-size: larger; width: 40rem;">Upgrade to premium speakers that are phenomenally built to deliver truly remarkable sound.</p>
  <button class="see-product-black" data-product-id="${data[5].id}">See-product</button>
</div>
</section>
<br>
<section class="zx-7">
  <div style="padding: 4rem;">
    <p style="font-size: 50px; font-size: bold;  font-family: sans-serif; ">zx-7 speaker</p>
    <button class="see-product-tr" data-product-id="${data[4].id}">See product</button>
  </div>
</section>
<section class="split-section">
        <div class="split-image-container">
            <img src="assets/home/desktop/image-earphones-yx1.jpg" alt="YX1 Earphones" class="split-img">
        </div>
        <div class="split-content-container">
            <h2>YX1 EARPHONES</h2>
            <button class="btn-outline" data-product-id="${data[0].id}">SEE PRODUCT</button>
        </div>
    </section>

    <section class="feature-container">
        <div class="feature-text">
            <h2>BRINGING YOU THE <span>BEST</span> AUDIO GEAR</h2>
            <p>Located at the heart of New York City, Audiophile is the premier store for high end headphones, earphones, speakers, and audio accessories. We have a large showroom and luxury demonstration rooms available for you to browse and experience a wide range of our products. Stop by our store to meet some of the fantastic people who make Audiophile the best place to buy your portable audio equipment.</p>
        </div>
        <div class="feature-image">
            <img src="assets/shared/desktop/image-best-gear.jpg" alt="Best Audio Gear">
        </div>
    </section>

    <footer class="main-footer">
        <div class="footer-top">
            <div class="logo">audiophile</div>
            <nav class="footer-nav">
                <a href="#">HOME</a>
                <a href="#">HEADPHONES</a>
                <a href="#">SPEAKERS</a>
                <a href="#">EARPHONES</a>
            </nav>
        </div>
        
        <div class="footer-mid">
            <p class="footer-desc">Audiophile is an all in one stop to fulfill your audio needs. We're a small team of music lovers and sound specialists who are devoted to helping you get the most out of personal audio. Come and visit our demo facility - we’re open 7 days a week.</p>
            <div class="social-icons">
                <span>f</span>
                <span>t</span>
                <span>i</span>
            </div>
        </div>
        
        <div class="footer-bottom">
            <p>Copyright 2021. All Rights Reserved</p>
        </div>
    </footer>
  `
  document.querySelector('body').innerHTML = html
  attachEvents();
    }
    function renderCategory(catName) {
      const items = data.filter(item => item.category === catName).reverse()
      let html = ''
      html = `<header class="global-header">
        <div class="container nav-wrapper">
            <div class="logo">audiophile</div>
            <nav>
                <ul class="nav-links">
                    <li class="active home">HOME</li>
                    <li class="headphones">HEADPHONES</li>
                    <li class="speakers">SPEAKERS</li>
                    <li class="earphones">EARPHONES</li>
                </ul>
            </nav>
           <div class="cart-box">
      <img src="assets/shared/desktop/icon-cart.svg" class="cart-icon" alt="">
      <div class="cart-badge">${quantity}</div>
    </div>
        </div>
    </header>

    <section class="category-header">
        <h1>${catName.toUpperCase()}</h1>
    </section>

    <main class="container">
    ${items[0] ? `
            <article class="product-preview">
                <div class="product-img-box"><img src="${items[0].categoryImage.desktop}"></div>
                <div class="product-content">
                    ${items[0].new ? `<p class="overline">NEW PRODUCT</p>` : ``}
                    <h2>${items[0].name}</h2>
                    <p class="description">${items[0].description}</p>
                    <button class="btn-orange" data-product-id="${items[0].id}">SEE PRODUCT</button>
                </div>
            </article>` : ``}

            ${items[1] ? `
            <article class="product-preview reversed">
                <div class="product-img-box"><img src="${items[1].categoryImage.desktop}"></div>
                <div class="product-content">
                    ${items[1].new ? `<p class="overline">NEW PRODUCT</p>` : ``}
                    <h2>${items[1].name}</h2>
                    <p class="description">${items[1].description}</p>
                    <button class="btn-orange" data-product-id="${items[1].id}">SEE PRODUCT</button>
                </div>
            </article>` : ``}

            ${items[2] ? `
            <article class="product-preview">
                <div class="product-img-box"><img src="${items[2].categoryImage.desktop}"></div>
                <div class="product-content">
                    ${items[2].new ? `<p class="overline">NEW PRODUCT</p>` : ``}
                    <h2>${items[2].name}</h2>
                    <p class="description">${items[2].description}</p>
                    <button class="btn-orange"data-product-id="${items[2].id}">SEE PRODUCT</button>
                </div>
            </article>` : ``}
    </main>
    <section class="feature-container">
       <div class="feature-text">
           <h2>BRINGING YOU THE <span>BEST</span> AUDIO GEAR</h2>
           <p>Located at the heart of New York City, Audiophile is the premier store for high end headphones, earphones, speakers, and audio accessories. We have a large showroom and luxury demonstration rooms available for you to browse and experience a wide range of our products. Stop by our store to meet some of the fantastic people who make Audiophile the best place to buy your portable audio equipment.</p>
       </div>
       <div class="feature-image">
           <img src="assets/shared/desktop/image-best-gear.jpg" alt="Best Audio Gear">
       </div>
   </section>

   
  <footer class="main-footer">
      <div class="footer-top">
          <div class="logo">audiophile</div>
          <nav class="footer-nav">
              <a href="#">HOME</a>
              <a href="#">HEADPHONES</a>
              <a href="#">SPEAKERS</a>
              <a href="#">EARPHONES</a>
          </nav>
      </div>
      
      <div class="footer-mid">
          <p class="footer-desc">Audiophile is an all in one stop to fulfill your audio needs. We're a small team of music lovers and sound specialists who are devoted to helping you get the most out of personal audio. Come and visit our demo facility - we’re open 7 days a week.</p>
          <div class="social-icons">
              <span>f</span>
              <span>t</span>
              <span>i</span>
          </div>
      </div>
      
      <div class="footer-bottom">
          <p>Copyright 2021. All Rights Reserved</p>
      </div>
  </footer>
    `
    document.querySelector('body').innerHTML = html
    attachEvents()
  }
  function attachEvents() {
       document.addEventListener('click', (e) => {
            const target = e.target;

            // 1. Check for Navigation clicks
            if (target.closest('.home')) return renderHomePage();
            if (target.closest('.headphones')) return renderCategory('headphones');
            if (target.closest('.speakers')) return renderCategory('speakers');
            if (target.closest('.earphones')) return renderCategory('earphones');
            if (target.closest('.go-back')) return renderHomePage();

            // 2. Check for "See Product" button clicks
            const productBtn = target.closest('.btn-orange, .orange-btn, .see-product, .see-product-black, .see-product-tr, .btn-outline');
            if (productBtn) {
                const id = productBtn.dataset.productId || productBtn.dataset.productSlug;
                if (id) renderProductInfo(id);
            }
            if (target.classList.contains('go-back')) {
                renderHomePage(); // Or keep track of history
            }
        });
      }
    function renderProductInfo(identifier) {
      const product = data.find(p => p.id == identifier || p.slug === identifier);
      if(!product) {return}
      let html = ` <header class="navbar">
        <div class="container flex-nav">
            <h1 class="logo">audiophile</h1>
            <nav>
                <ul class="nav-links">
                    <li class="home">HOME</li>
                    <li class="headphones">HEADPHONES</li>
                    <li class="speakers">SPEAKERS</li>
                    <li class="earphones">EARPHONES</li>
                </ul>
            </nav>
            <div class="cart-box">
      <img src="assets/shared/desktop/icon-cart.svg" class="cart-icon" alt="">
      <div class="cart-badge">${quantity}</div>
    </div>
        </div>
    </header>

    <main class="container">
        <p class="go-back">Go Back</p>

        <section class="product-hero">
            <div class="product-image-bg">
                <img width="400px" src="${product.image.desktop}" alt="XX99 Mark II">
            </div>
            <div class="product-info">
                <p class="new-product">NEW PRODUCT</p>
                <h2>${product.name}</h2>
                <p class="description">${product.description}</p>
                <p class="price">${(product.price / 100).toFixed(2)}$</p>
                <div class="cart-controls">
                    <div class="quantity-selector">
                        <span class="qunatity-del">-</span>
                        <p class="act-quanity">${1}</p>
                        <span class="quanity-add">+</span>
                    </div>
                    <button class="btn-primary add-to-card">ADD TO CART</button>
                </div>
            </div>
        </section>

        <section class="details-grid">
            <div class="features">
                <h3>FEATURES</h3>
                <p>${product.features}</p>
                <p>The advanced Active Noise Cancellation with built-in equalizer allows you to experience your audio world on your terms...</p>
            </div>
            <div class="in-the-box">
                <h3>IN THE BOX</h3>
                <ul>
                   ${product.includes.map(i => `
                        <li><span>${i.quantity}x</span> ${i.item}</li>
                    `).join('')}
                </ul>
            </div>
        </section>

        <section class="gallery">
            <div class="gallery-left">
                <div class="gallery-img-1"><img src="${product.gallery.first.desktop}"></div>
                <div class="gallery-img-2"><img src="${product.gallery.second.desktop}"></div>
            </div>
            <div class="gallery-main"><img src="${product.gallery.third.desktop}"></div>
        </section>

        <section class="recommendations">
            <h3 class="section-title">YOU MAY ALSO LIKE</h3>
            ${product.others.map(other => `
                    <div class="rec-card">
                        <div class="rec-img">
                            <img src="${other.image.desktop}" alt="">
                        </div>
                        <h4>${other.name}</h4>
                        <button class="btn-primary orange-btn" data-product-slug="${other.slug}">
                            SEE PRODUCT
                        </button>
                    </div>
                `).join('')}
        </section>

    </main>

     <section class="feature-container">
        <div class="feature-text">
            <h2>BRINGING YOU THE <span>BEST</span> AUDIO GEAR</h2>
            <p>Located at the heart of New York City, Audiophile is the premier store for high end headphones, earphones, speakers, and audio accessories. We have a large showroom and luxury demonstration rooms available for you to browse and experience a wide range of our products. Stop by our store to meet some of the fantastic people who make Audiophile the best place to buy your portable audio equipment.</p>
        </div>
        <div class="feature-image">
            <img src="assets/shared/desktop/image-best-gear.jpg" alt="Best Audio Gear">
        </div>
    </section>

    <footer class="main-footer">
        <div class="footer-top">
            <div class="logo">audiophile</div>
            <nav class="footer-nav">
                <a href="#">HOME</a>
                <a href="#">HEADPHONES</a>
                <a href="#">SPEAKERS</a>
                <a href="#">EARPHONES</a>
            </nav>
        </div>
        
        <div class="footer-mid">
            <p class="footer-desc">Audiophile is an all in one stop to fulfill your audio needs. We're a small team of music lovers and sound specialists who are devoted to helping you get the most out of personal audio. Come and visit our demo facility - we’re open 7 days a week.</p>
            <div class="social-icons">
                <span>f</span>
                <span>t</span>
                <span>i</span>
            </div>
        </div>
        
        <div class="footer-bottom">
            <p>Copyright 2021. All Rights Reserved</p>
        </div>
    </footer>
    `
    document.body.innerHTML = html
    attachEvents();
  }
  renderHomePage();
}
    
renderPage()