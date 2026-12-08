document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#site-menu");
  if (!toggle || !menu) return;

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    menu.hidden = true;
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    menu.hidden = isOpen;
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (!toggle.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      toggle.focus();
    }
  });
});

// Kategori Video dan Buku
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const videoEdu = document.querySelector("#education-videos");
  const videoFun = document.querySelector("#entertainment-videos");
  if (videoEdu && videoFun) {
    const age = params.get("age") || "paud";
    const validAge = /^(paud|[1-6])$/.test(age) ? age : "paud";
    const title = validAge === "paud" ? "Usia Anak 3–5 Tahun" : "SD Kelas " + validAge;
    const titleNode = document.querySelector("#category-title");
    if (titleNode) titleNode.textContent = title;
    document.title = title + " — Video Lupi Studio";
    const makeUnavailableCard = (container, icon, label) => {
      container.innerHTML = `
        <article class="media-placeholder" role="status">
          <span class="media-icon" aria-hidden="true">${icon}</span>
          <strong>${label}</strong>
          <small>SEGERA HADIR</small>
        </article>`;
    };
    makeUnavailableCard(videoEdu, "📚", "Video edukasi belum tersedia");
    makeUnavailableCard(videoFun, "🎈", "Video hiburan belum tersedia");
  }

  const bookRoot = document.querySelector("#book-categories");
  if (bookRoot) {
    const grade = params.get("grade") || "paud";
    const data = {
      paud:{title:"Usia Anak 3–5 Tahun",free:["Ayo Mengenal Kata","Ayo Berhitung","Ayo Mengenal Alam","Tubuhku Sehat","Aku dan Teman-Teman","Ayo Berkarya dan Bergerak"],premium:["Ayo Bermain Peran","Ayo Bereksperimen","Ayo Membangun","Ayo Pecahkan Teka-Teki","Ayo Berpetualang"]},
      1:{title:"SD Kelas 1",free:["Pendidikan Pancasila","Bahasa Indonesia","Matematika","Seni Musik","Seni Rupa","Seni Tari","Seni Teater","Muatan Lokal","Budi Pekerti"],premium:["Bahasa Inggris","Ayo Berpikir","Aku Bisa Mandiri","Jelajah Alam dan Sains","Mengenal Dunia Digital","Aku Sehat dan Aman","Mengenal Budaya dan Dunia"]},
      2:{title:"SD Kelas 2",free:["Budi Pekerti","Pendidikan Pancasila","Bahasa Indonesia","Matematika","Gerak dan Olahraga","Kesehatan dan Keselamatan","Seni","Budaya"],premium:["Petualangan Bahasa","Penjelajah Alam dan Sains","Teka-Teki dan Asah Otak","Petualangan Dunia Digital","Aku Bisa Mandiri","Bengkel Kreasi","Petualangan Harta Karun"]},
      3:{title:"SD Kelas 3",free:["Budi Pekerti","Pendidikan Pancasila","Bahasa Indonesia","Matematika","Ilmu Pengetahuan Alam (IPA)","Ilmu Pengetahuan Sosial (IPS)","Pendidikan Jasmani","Kesehatan","Seni","Budaya"],premium:["Petualangan Bahasa Inggris","Detektif Cilik dan Logika","Misi Pintar Mengelola Uang","Penjelajah Dunia Digital","Aku Bisa dan Bertanggung Jawab","Bengkel Kreasi dan Rekayasa","Jelajah Dunia Bersama Lupi"]},
      4:{title:"SD Kelas 4",free:["Budi Pekerti","Pendidikan Pancasila","Bahasa Indonesia","Matematika","Ilmu Pengetahuan Alam (IPA)","Ilmu Pengetahuan Sosial (IPS)","Pendidikan Jasmani","Kesehatan","Seni","Budaya"],premium:["Petualangan Bahasa Inggris","Detektif Cilik dan Logika","Misi Pintar Mengelola Uang","Penjelajah Dunia Digital","Aku Bisa dan Bertanggung Jawab","Bengkel Kreasi dan Rekayasa","Jelajah Dunia Bersama Lupi","Komunikasi dan Public Speaking"]},
      5:{title:"SD Kelas 5",free:["Budi Pekerti","Pendidikan Pancasila","Bahasa Indonesia","Bahasa Inggris","Matematika","Ilmu Pengetahuan Alam (IPA)","Ilmu Pengetahuan Sosial (IPS)","Pendidikan Jasmani","Kesehatan","Seni","Budaya"],premium:["Petualangan Bahasa Inggris","Detektif Cilik dan Logika","Misi Pintar Mengelola Uang","Penjelajah Dunia Digital","Aku Bisa dan Bertanggung Jawab","Bengkel Kreasi dan Rekayasa","Jelajah Dunia Bersama Lupi","Komunikasi dan Public Speaking"]},
      6:{title:"SD Kelas 6",free:["Budi Pekerti","Pendidikan Pancasila","Bahasa Indonesia","Bahasa Inggris","Matematika","Ilmu Pengetahuan Alam (IPA)","Ilmu Pengetahuan Sosial (IPS)","Pendidikan Jasmani","Kesehatan","Seni","Budaya"],premium:["Petualangan Bahasa Inggris","Detektif Cilik dan Logika","Misi Pintar Mengelola Uang","Penjelajah Dunia Digital","Aku Bisa dan Bertanggung Jawab","Bengkel Kreasi dan Rekayasa","Jelajah Dunia Bersama Lupi","Komunikasi dan Public Speaking"]}
    };
    const selected = data[grade] || data.paud;
    const titleNode = document.querySelector("#category-title");
    if (titleNode) titleNode.textContent = selected.title;
    document.title = selected.title + " — Buku Lupi Studio";
    const icons = {"Pendidikan Pancasila":"🇮🇩","Bahasa Indonesia":"🔤","Bahasa Inggris":"🌐","Matematika":"🔢","Budi Pekerti":"🌱","Seni Musik":"🎵","Seni Rupa":"🎨","Seni Tari":"💃","Seni Teater":"🎭","Muatan Lokal":"🗺️","Ilmu Pengetahuan Alam (IPA)":"🔬","Ilmu Pengetahuan Sosial (IPS)":"🗺️","Pendidikan Jasmani":"⚽","Kesehatan":"❤️","Gerak dan Olahraga":"⚽","Kesehatan dan Keselamatan":"❤️"};
    const renderLevel = (heading, subtitle, subjects, premium) => `
      <section class="book-level ${premium ? "premium" : ""}">
        <div class="book-level-heading"><h2>${heading}</h2><p>${subtitle}</p></div>
        ${subjects.map(name => `<article class="subject-block"><div class="subject-heading"><span aria-hidden="true">${icons[name] || "📚"}</span><h3>${name}</h3></div><div class="book-rail" aria-label="Koleksi buku ${name}"><div class="book-cover" role="status"><span aria-hidden="true">📖</span><strong>Buku belum tersedia</strong><small>SEGERA HADIR</small></div></div></article>`).join("")}
      </section>`;
    bookRoot.innerHTML = renderLevel("📗 Buku Dasar","Materi inti • Gratis",selected.free,false) + renderLevel("⭐ Buku Premium","Pelajaran ekstra • Khusus Premium",selected.premium,true);
  }
});