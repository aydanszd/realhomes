
var form = document.getElementById("addCardform");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        var formData = new FormData(this);
        var newCard = {
            title: formData.get("title"),
            img: formData.get("img"),
            location: formData.get("location"),
            size: formData.get("size"),
            price: formData.get("price"),
            hasbtn: formData.get("hasbtn") ? true : false,
            date: new Date().toLocaleDateString()
        };

        var cards = localStorage.getItem("cards");
        if (cards) {
            cards = JSON.parse(cards);
        } else {
            cards = [];
        }

        cards.push(newCard);
        localStorage.setItem("cards", JSON.stringify(cards));

        alert("Product added");
        this.reset();
        renderCards();
    });
}

function renderCards() {
    var cards = localStorage.getItem("cards");
    cards = cards ? JSON.parse(cards) : [];

    var container = document.getElementById("cardsContainer");
    var agentsContainer = document.querySelector("#agentsContainer .flex.flex-wrap");

    if (container) container.innerHTML = "";
    if (agentsContainer) agentsContainer.innerHTML = "";

    for (var i = 0; i < cards.length; i++) {
        var card = cards[i];

        if (card.hasbtn && container) {
            container.innerHTML +=
                '<article class="rounded-xl overflow-hidden bg-white shadow max-w-[400px] h-[550px] relative group">' +
                '<div class="overflow-hidden">' +
                '<img src="' + card.img + '" alt="' + card.title + '" class="w-full h-[300px] object-cover transition-transform duration-500 ease-in-out hover:scale-110">' +
                '</div>' +
                '<div class="p-5 space-y-3 mt-[-22px] ml-[-20px]">' +
                '<h1 class="text-[20px] font-bold">' + card.title + '</h1>' +
                '<p class="text-gray-500 text-[14px] flex items-center gap-1 font-roboto">' +
                '<i class="ri-map-pin-line text-[#793CFB] text-[16px] mt-[-20px]"></i> ' +
                card.location + '<br>Added: ' + card.date +
                '</p>' +
                '<div class="flex items-center gap-6 text-black">' +
                '<span class="flex items-center gap-1 text-[14px] font-medium">' +
                '<i class="ri-ruler-2-line text-[#793CFB] text-[18px]"></i> ' + card.size +
                '</span>' +
                '</div>' +
                '<div class="badge-group">' +
                '<span class="badge badge-star"><i class="ri-star-fill"></i></span>' +
                '<span class="badge badge-fire"><i class="ri-fire-fill"></i></span>' +
                '</div>' +
                '<div class="flex items-center justify-between mt-3">' +
                '<div class="flex items-center gap-2">' +
                `<div class="flex items-center gap-2">
                        <img src="https://randomuser.me/api/portraits/women/44.jpg" class="w-7 h-7 rounded-full"
                            alt="Agent">
                        <span class="text-[14px] font-bold text-black">Melissa William</span></div>` +
                '</div>' +
                '<span class="text-[#793CFB] text-xl font-bold">$' + card.price + '</span>' +
                '</div>' +
                '</div>' +
                '<div class="border border-gray-300 flex text-sm overflow-hidden mt-[-22px]">' +
                '<button onclick="addToWishlist(' + i + ')" class="fav-btn flex-1 flex items-center justify-center gap-1 px-2 py-2 text-black border-r border-gray-300 min-w-[80px] hover:text-[#793CFB] transition-colors">' +
                '<i class="ri-heart-line text-purple-600"></i> Favourite' +
                '</button>' +
                '<button class="flex-1 flex items-center justify-center gap-1 px-2 py-2 text-black border-r border-gray-300 min-w-[80px]">' +
                '<i class="ri-shuffle-line text-purple-600"></i> Compare' +
                '</button>' +
                '<button class="flex-1 flex items-center justify-center gap-1 px-2 py-2 text-black border-r border-gray-300 min-w-[80px]">' +
                '<i class="ri-image-line text-purple-600"></i> Images' +
                '</button>' +
                '<button class="flex-1 flex items-center justify-center gap-1 px-2 py-2 text-black min-w-[80px]">' +
                '<i class="ri-play-circle-line text-purple-600"></i> Videos' +
                '</button>' +
                '</div>' +
                '</article>';
        } else if (!card.hasbtn && agentsContainer) {
            agentsContainer.innerHTML +=
                '<div class="p-4 rounded-lg transition w-[310px] relative group" data-card>' +
                '<div class="overflow-hidden rounded-lg h-[380px]">' +
                '<img src="' + card.img + '" alt="' + card.title + '" class="rounded-lg w-full h-full transform transition duration-500 hover:scale-110">' +
                '</div>' +
                '<button onclick="addStaticToWishlist(this)" class="absolute top-5 right-5 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md text-gray-500 hover:text-pink-500 transition-colors z-10">' +
                '<i class="ri-heart-line text-[18px]"></i>' +
                '</button>' +
                '<h4 class="mt-3 font-medium flex items-center justify-start gap-2 text-[20px]">' +
                card.title + ' <i class="ri-check-fill text-blue-500 text-2xl"></i>' +
                '</h4>' +
                '<p class="text-[#793CFB] text-[18px] font-bold mt-1">$' + card.price + '</p>' +
                '</div>';
        }
    }
}

function addStaticToWishlist(btn) {
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        window.location.href = 'signin.html';
        return;
    }

    var article = btn.closest('article') || btn.closest('[data-card]');
    var titleEl = article.querySelector('h1') || article.querySelector('h4');
    var title = titleEl ? titleEl.textContent.replace(/[\u2713\u2714]|✓/g,'').trim() : '';
    var img = article.querySelector('img') ? article.querySelector('img').src : '';
    var price = '';
    article.querySelectorAll('span').forEach(function(el) {
        if (el.textContent.trim().startsWith('$')) price = el.textContent.replace('$', '').trim();
    });
    var locationEl = article.querySelector('p');
    var location = locationEl ? locationEl.textContent.replace(/Added:.*/s, '').replace(/\s+/g,' ').trim() : '';
    var size = '';
    article.querySelectorAll('i').forEach(function(el) {
        if (el.className.includes('ruler')) size = el.parentElement.textContent.trim();
    });

    var card = { title: title, img: img, price: price, location: location, size: size };

    var wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    var alreadyAdded = wishlist.some(function(w) { return w.title === card.title && w.img === card.img; });

    if (alreadyAdded) {
        showToast('Already in your Wishlist!', false);
        return;
    }

    wishlist.push(card);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
    showToast('Added to Wishlist!', true);
}

function addToWishlist(index) {
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        window.location.href = 'signin.html';
        return;
    }

    var cards = JSON.parse(localStorage.getItem('cards') || '[]');
    var card = cards[index];
    if (!card) return;

    var wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    var alreadyAdded = wishlist.some(function(w) { return w.title === card.title && w.img === card.img; });

    if (alreadyAdded) {
        showToast('Already in your Wishlist!', false);
        return;
    }

    wishlist.push(card);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
    showToast('Added to Wishlist!', true);
}

function updateWishlistBadge() {
    var badge = document.getElementById('wishlistBadge');
    if (!badge) return;
    var wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    if (wishlist.length > 0) {
        badge.textContent = wishlist.length;
        badge.classList.remove('hidden');
        badge.classList.add('flex');
    } else {
        badge.classList.add('hidden');
        badge.classList.remove('flex');
    }
}

function showToast(msg, success) {
    var existing = document.getElementById('wl-toast');
    if (existing) existing.remove();

    var toast = document.createElement('div');
    toast.id = 'wl-toast';
    toast.className = 'fixed bottom-6 right-6 z-[9999] flex items-center gap-2 px-5 py-3 rounded-xl shadow-xl text-white text-[15px] font-medium transition-all';
    toast.style.background = success ? '#793CFB' : '#ef4444';
    toast.innerHTML = (success ? '<i class="ri-heart-fill text-[18px]"></i>' : '<i class="ri-error-warning-line text-[18px]"></i>') + msg;
    document.body.appendChild(toast);

    setTimeout(function() { toast.style.opacity = '0'; }, 2200);
    setTimeout(function() { toast.remove(); }, 2600);
}

function clearAllCards() {
    localStorage.removeItem("cards");
    renderCards();
}

document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("cardsContainer") || document.getElementById("agentsContainer")) {//elementleri varsa loader gorunsun
        var loader = document.createElement("div");
        loader.id = "loader";
        loader.className = "fixed inset-0 flex items-center justify-center bg-white z-50";
        loader.innerHTML = '<div class="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>';
        document.body.appendChild(loader);//load sehifeye add
        setTimeout(function () {
            loader.style.display = "none";
            renderCards();
            updateWishlistBadge();
        }, 2000);
    }
});
