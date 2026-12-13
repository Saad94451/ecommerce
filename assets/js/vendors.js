(function () {
  var wrap = document.getElementById('vendorsGrid');
  if (!wrap || !window.ECOM_VENDORS) return;

  function stars(rating) {
    var full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }

  function card(v) {
    var el = document.createElement('article');
    el.className = 'vendor-card';

    var thumbs = v.products.slice(0, 3).map(function (p) {
      return '<a href="vendor.html?vendor=' + v.id + '" title="' + p.name + '">' +
        '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy"></a>';
    }).join('');
    var moreCount = v.products.length - 3;
    if (moreCount > 0) {
      thumbs += '<a class="vendor-thumbs-more" href="vendor.html?vendor=' + v.id + '">+' + moreCount + '</a>';
    }

    el.innerHTML =
      '<div class="vendor-card-top">' +
        '<div class="vendor-logo"><img src="' + v.logo + '" alt="' + v.name + ' logo"></div>' +
        '<div class="vendor-id-block">' +
          '<div class="vendor-name-row">' +
            '<h3 class="vendor-name">' + v.name + '</h3>' +
            '<i class="fa-solid fa-circle-check vendor-verified" title="Verified Vendor"></i>' +
          '</div>' +
          '<span class="vendor-cat-chip">' + v.category + '</span>' +
          '<div class="vendor-stars"><span class="stars">' + stars(v.rating) + '</span> <strong>' + v.rating.toFixed(1) + '</strong> <span>(' + v.reviews.toLocaleString() + ' reviews)</span></div>' +
          '<div class="vendor-meta">' +
            '<span><i class="fa-solid fa-location-dot"></i>' + v.location + '</span>' +
            '<span><i class="fa-solid fa-calendar"></i>Member since ' + v.since + '</span>' +
            '<span><i class="fa-solid fa-clock"></i>' + v.response + '</span>' +
          '</div>' +
          '<p class="vendor-tagline">' + v.tagline + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="vendor-thumbs">' + thumbs + '</div>' +
      '<div class="vendor-card-foot">' +
        '<div class="vendor-stats">' +
          '<div><strong>' + v.products.length + '</strong>Products</div>' +
          '<div><strong>' + v.orders + '</strong>Orders Delivered</div>' +
          '<div><strong>' + v.rating.toFixed(1) + '</strong>Rating</div>' +
        '</div>' +
        '<a class="vendor-visit" href="vendor.html?vendor=' + v.id + '">Visit Store <i class="fa-solid fa-arrow-right"></i></a>' +
      '</div>';
    return el;
  }

  window.ECOM_VENDORS.forEach(function (v) {
    wrap.appendChild(card(v));
  });
})();
