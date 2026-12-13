(function () {
  if (!window.ECOM_VENDORS) return;
  var id = new URLSearchParams(location.search).get('vendor');
  var v = window.ECOM_VENDORS.find(function (x) { return x.id === id; }) || window.ECOM_VENDORS[0];

  function stars(rating) {
    var full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }

  document.title = v.name + ' - Ecom';

  var t = function (sel) { return document.querySelector(sel); };
  var set = function (sel, text) { var n = t(sel); if (n) n.textContent = text; };

  set('#vdCrumbs', v.name);
  set('#vdTitle', v.name);
  set('#vdChipOrders', v.orders + ' orders delivered');
  set('#vpName', v.name);
  set('#vpCategory', v.category);
  set('#vpRating', v.rating.toFixed(1));
  set('#vpReviews', v.reviews.toLocaleString() + ' reviews');
  set('#vpLocation', v.location);
  set('#vpSince', 'Member since ' + v.since);
  set('#vpResponse', v.response);
  set('#vpTagline', v.tagline);
  set('#vsProducts', v.products.length);
  set('#vsRating', v.rating.toFixed(1));
  set('#vsOrders', v.orders);
  set('#vsReviews', v.reviews.toLocaleString());
  set('#vphCount', '(' + v.products.length + ')');

  var starEl = t('#vpStars');
  if (starEl) starEl.textContent = stars(v.rating);
  var logo = t('#vpLogo');
  if (logo) { logo.src = v.logo; logo.alt = v.name + ' logo'; }

  var grid = t('#vendorProducts');
  if (grid) {
    v.products.forEach(function (p) {
      var el = document.createElement('article');
      el.className = 'product-card-v';
      var full = Math.round(p.rating);
      el.innerHTML =
        '<div class="pv-img">' +
          (p.badge ? '<span class="pv-badge">' + p.badge + '</span>' : '') +
          '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy">' +
        '</div>' +
        '<div class="pv-body">' +
          '<h3 class="pv-name">' + p.name + '</h3>' +
          '<div class="pv-stars"><span class="stars">' + '★'.repeat(full) + '☆'.repeat(5 - full) + '</span><span>' + p.rating.toFixed(1) + '</span></div>' +
          '<div class="pv-price"><b>$' + p.price + '</b>' + (p.old ? ' <del>$' + p.old + '</del>' : '') + '</div>' +
          '<a class="pv-add" href="check-out.html"><i class="fa-solid fa-cart-plus"></i> Add to Cart</a>' +
        '</div>';
      grid.appendChild(el);
    });
  }

  var desc = t('#vsDesc');
  if (desc) {
    desc.innerHTML = v.desc.map(function (p) { return '<p>' + p + '</p>'; }).join('');
  }

  var more = t('#moreVendors');
  if (more) {
    window.ECOM_VENDORS.filter(function (x) { return x.id !== v.id; }).forEach(function (o) {
      var a = document.createElement('a');
      a.className = 'mv-card';
      a.href = 'vendor.html?vendor=' + o.id;
      a.innerHTML =
        '<span class="mv-logo"><img src="' + o.logo + '" alt="' + o.name + ' logo"></span>' +
        '<span class="mv-info"><b>' + o.name + ' <i class="fa-solid fa-circle-check"></i></b><span>' + o.category + '</span></span>';
      more.appendChild(a);
    });
  }
})();
