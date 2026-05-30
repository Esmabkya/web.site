// -------------------------
// SEPET SİSTEMİ
// -------------------------

// LocalStorage'dan sepeti çek
let sepet = JSON.parse(localStorage.getItem("sepet")) || [];

// Sepete ürün ekleme
function sepeteEkle(ad, fiyat) {
    sepet.push({ ad: ad, fiyat: fiyat });
    localStorage.setItem("sepet", JSON.stringify(sepet));
    alert(ad + " sepete eklendi!");
}

// Ürünler sayfasındaki butonları aktif et
document.addEventListener("DOMContentLoaded", function () {
    const butonlar = document.querySelectorAll(".addCartBtn");

    butonlar.forEach(btn => {
        btn.addEventListener("click", function () {
            let ad = this.getAttribute("data-name");
            let fiyat = this.getAttribute("data-price");
            sepeteEkle(ad, fiyat);
        });
    });

    // Sepet sayfasında ürünleri listele
    const sepetListe = document.getElementById("sepetListe");
    const toplamFiyat = document.getElementById("toplamFiyat");

    if (sepetListe) {
        let toplam = 0;

        sepet.forEach(urun => {
            let li = document.createElement("li");
            li.textContent = urun.ad + " - " + urun.fiyat + " TL";
            sepetListe.appendChild(li);
            toplam += Number(urun.fiyat);
        });

        toplamFiyat.textContent = "Toplam: " + toplam + " TL";
    }

    // Sepeti temizleme
    const temizleBtn = document.getElementById("temizleBtn");
    if (temizleBtn) {
        temizleBtn.addEventListener("click", function () {
            localStorage.removeItem("sepet");
            location.reload();
        });
    }
});

// -------------------------
// ÇANTA SEÇİM OYUNU
// -------------------------

document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("oyunBtn");
    const secim = document.getElementById("renkSec");
    const sonuc = document.getElementById("oyunSonuc");

    if (btn) {
        btn.addEventListener("click", function () {
            const renk = secim.value;

            if (!renk) {
                sonuc.textContent = "Lütfen bir renk seç!";
                return;
            }

            if (renk === "kırmızı") {
                sonuc.textContent = "Enerjik tarzına uygun kırmızı çantalar seni bekliyor!";
            } else if (renk === "siyah") {
                sonuc.textContent = "Klasik ve zarif siyah çantalar tam sana göre!";
            } else if (renk === "mavi") {
                sonuc.textContent = "Sportif ruhuna uygun mavi çantalar burada!";
            }
        });
    }
});
