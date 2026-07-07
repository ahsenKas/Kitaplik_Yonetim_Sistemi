let kitaplar = [
  {
    kitap_adi: "Çalıkuşu",
    kitap_yazari: "Reşat Nuri Güntekin",
    mevcut_durum: "evet",
  },

  {
    kitap_adi: "Kumarbaz",
    kitap_yazari: "Fyodor Dostoyevski",
    mevcut_durum: "hayır",
  },

  {
    kitap_adi: "Sefiller",
    kitap_yazari: "Victor Hugo",
    mevcut_durum: "evet",
  },

  {
    kitap_adi: "Suç ve Ceza",
    kitap_yazari: "Fyodor Dostoyevski",
    mevcut_durum: "evet",
  },

  {
    kitap_adi: "Kürk Mantolu Madonna",
    kitap_yazari: "Sabahattin Ali",
    mevcut_durum: "hayır",
  },
];
for (let i = 0; i < kitaplar.length; i++) {
  console.log(kitaplar[i]);
}

const ekle_buton = document.querySelector("#ekleme");
ekle_buton.addEventListener("click", ekle);
function ekle() {
  let kitap_adi = document.querySelector("#eklenicek_kitap_adi").value;
  let kitap_yazari = document.querySelector("#kitap_yazari").value;
  let mevcut_durum = document.querySelector("#mevcut_durum").value;

  let kitap = {
    kitap_adi: kitap_adi,
    kitap_yazari: kitap_yazari,
    mevcut_durum: mevcut_durum,
  };

  kitaplar.push(kitap);

  kitaplari_listele();

  console.log(kitaplar);
}

const cikar_buton = document.querySelector("#cikar");
cikar_buton.addEventListener("click", cikarma);

function cikarma() {
  let silinecek_kitap_adi = document.querySelector(
    "#cikarilacak_kitap_adi",
  ).value;

  for (let i = 0; i < kitaplar.length; i++) {
    if (kitaplar[i].kitap_adi === silinecek_kitap_adi) {
      kitaplar.splice(i, 1);

      kitaplari_listele();

      console.log(kitaplar);

      return;
    }
  }

  alert("Böyle bir kitap bulunmamaktadır.");
}

const mevcut_kitaplar_buton = document.querySelector("#mevcut_kitaplar");
mevcut_kitaplar_buton.addEventListener("click", listele);
function listele() {
  let mevcut_kitaplar = kitaplar.filter(
    (kitap) => kitap.mevcut_durum === "evet",
  );

  let kitapListesi = document.querySelector("#kitap_listesi");
  kitapListesi.innerHTML = "";
  document.querySelector("#olmayan_kitaplar").innerHTML = "";
  document.querySelector("#yazarlara_gore_listele").innerHTML = "";

  for (let i = 0; i < mevcut_kitaplar.length; i++) {
    let yeni_kitap = mevcut_kitaplar[i];

    let li = document.createElement("li");
    li.innerText =
      yeni_kitap.kitap_adi +
      " - " +
      yeni_kitap.kitap_yazari +
      " - " +
      yeni_kitap.mevcut_durum;

    kitapListesi.appendChild(li);
  }
}

const olmayan_kitaplar_buton = document.querySelector(
  "#mevcut_olmayan_listele",
);
olmayan_kitaplar_buton.addEventListener("click", olmayan_kitaplar);
function olmayan_kitaplar() {
  let mevcutOlmayanKitaplar = kitaplar.filter(
    (kitap) => kitap.mevcut_durum === "hayır",
  );

  let liste = document.querySelector("#olmayan_kitaplar");

  liste.innerHTML = "";
  document.querySelector("#kitap_listesi").innerHTML = "";
  document.querySelector("#yazarlara_gore_listele").innerHTML = "";

  for (let i = 0; i < mevcutOlmayanKitaplar.length; i++) {
    let kitap = mevcutOlmayanKitaplar[i];

    let li = document.createElement("li");

    li.innerText =
      kitap.kitap_adi + " - " + kitap.kitap_yazari + " - " + kitap.mevcut_durum;

    liste.appendChild(li);
  }
}

const kitap_ara_buton = document.querySelector("#kitap_arama");
kitap_ara_buton.addEventListener("click", kitap_ara);
function kitap_ara() {
  let aranan_kitap_adi = document.querySelector("#kitap_adi").value;

  let kitapListesi = document.querySelector("#kitap_listesi");

  document.querySelector("#kitap_listesi").innerHTML = "";
  document.querySelector("#olmayan_kitaplar").innerHTML = "";
  document.querySelector("#yazarlara_gore_listele").innerHTML = "";

  for (let i = 0; i < kitaplar.length; i++) {
    let yeni_kitap = kitaplar[i];

    if (yeni_kitap.kitap_adi == aranan_kitap_adi) {
      let li = document.createElement("li");

      li.innerText =
        yeni_kitap.kitap_adi +
        " - " +
        yeni_kitap.kitap_yazari +
        " - " +
        yeni_kitap.mevcut_durum;

      kitapListesi.appendChild(li);
      return;
    }
  }
  alert("Böyle bir kitap bulunmamaktadır.");
}

const alfabetik_sirala_buton = document.querySelector("#alfabetik_sirala");
alfabetik_sirala_buton.addEventListener("click", alfabetik_sirala);
function alfabetik_sirala() {
  kitaplar.sort((a, b) => a.kitap_adi.localeCompare(b.kitap_adi));
  kitaplari_listele();
}

const yazarlara_gore_sirala_buton = document.querySelector(
  "#yazarlara_gore_sirala",
);

yazarlara_gore_sirala_buton.addEventListener("click", yazarlara_gore_sirala);

function yazarlara_gore_sirala() {
  kitaplar.sort((a, b) => a.kitap_yazari.localeCompare(b.kitap_yazari));

  let liste = document.querySelector("#yazarlara_gore_listele");

  liste.innerHTML = "";
  document.querySelector("#kitap_listesi").innerHTML = "";
  document.querySelector("#olmayan_kitaplar").innerHTML = "";

  for (let i = 0; i < kitaplar.length; i++) {
    let kitap = kitaplar[i];

    let li = document.createElement("li");
    li.innerText =
      kitap.kitap_yazari + " - " + kitap.kitap_adi + " - " + kitap.mevcut_durum;

    liste.appendChild(li);
  }
}
function kitaplari_listele() {
  let kitap_listesi = document.querySelector("#kitap_listesi");
  kitap_listesi.innerHTML = "";
  for (let i = 0; i < kitaplar.length; i++) {
    let kitap = kitaplar[i];

    let li = document.createElement("li");
    li.innerText =
      kitap.kitap_adi + " - " + kitap.kitap_yazari + " - " + kitap.mevcut_durum;

    kitap_listesi.appendChild(li);
  }
}
