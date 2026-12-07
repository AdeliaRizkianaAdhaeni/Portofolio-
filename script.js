const ICONS={
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  github:'<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
  linkedin:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/>',
  instagram:'<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4zM17.5 6.5h.01"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  chat:'<path d="M21 12a8 8 0 0 1-11.7 7L3 21l2-6.2A8 8 0 1 1 21 12z"/>',
  pin:'<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
  down:'<path d="m6 9 6 6 6-6"/>', up:'<path d="m18 15-6-6-6 6"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
  sheet:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
  pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
  code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  layout:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>'
};

function app(){
  return {
    menu:false, en:false, cur:'beranda', open:null, hard:false, toast:'', typed:'',
    showDown:true, showUp:false, rvObs:null, photo:'images/foto-1.jpg',photo2:'images/foto-2.jpg',
    f:{n:'',e:'',m:''}, err:{},
    links:[{id:'beranda',l:'Beranda|Home'},{id:'tentang',l:'Tentang|About'},{id:'kemampuan',l:'Kemampuan|Skills'},{id:'proyek',l:'Proyek|Projects'},{id:'kontak',l:'Kontak|Contact'}],
    // Ganti "#" dengan link media sosialmu
    socials:[{i:'github',u:'https://github.com/'},{i:'linkedin',u:'https://www.linkedin.com/'},{i:'instagram',u:'https://www.instagram.com/'},{i:'mail',u:'mailto:adelia@email.com'}],
    stats:[{v:0,p:'',t:6,l:'PROYEK & KARYA|PROJECTS & WORKS'},{v:0,p:'+',t:7,l:'SUMBER PER ESAI|SOURCES PER ESSAY'},{v:0,p:'',t:12,l:'KEMAMPUAN|SKILLS'}],
    skills:[
      {n:'Audit SI',s:'AUDIT TI|IT AUDIT',i:'shield'},{n:'COBIT',s:'TATA KELOLA|GOVERNANCE',i:'chart'},
      {n:'Analisis Bisnis',s:'PROSES|PROCESS',i:'spark'},{n:'Proposal',s:'DOKUMEN|DOCUMENT',i:'doc'},
      {n:'Esai Ilmiah',s:'ANALISIS|ANALYSIS',i:'pen'},{n:'Administrasi',s:'SURAT & ARSIP|LETTERS & FILES',i:'layout'},
      {n:'Word',s:'PENGOLAH KATA|WORD PROCESSOR',i:'doc'},{n:'Excel',s:'SPREADSHEET|SPREADSHEET',i:'sheet'},
      {n:'HTML',s:'STRUKTUR|STRUCTURE',i:'code'},{n:'CSS',s:'TAMPILAN|STYLING',i:'layout'},
      {n:'JavaScript',s:'INTERAKSI|INTERACTION',i:'code'},{n:'Tailwind & Alpine',s:'FRAMEWORK|FRAMEWORK',i:'spark'}],
    projects:[
      // Proyek konsep/latihan sesuai bidang Sistem Informasi. Ganti dengan proyekmu sendiri jika ada.
      // Untuk memakai foto: tambahkan img:'images/nama-foto.jpg' di proyek yang diinginkan.
      {t:'Toko Online UMKM',m:'shop',g:['#a78bfa','#7c3aed'],gc:'span 2',gr:'span 2',tg:['Web|Web','UI/UX|UI/UX'],
       d:'Konsep toko online dengan katalog, keranjang, dan pembayaran.|Online store concept with catalog, cart, and checkout.',
       x:'Proyek konsep toko online untuk UMKM: halaman katalog produk, keranjang belanja, dan alur pembayaran yang sederhana.|A concept online store for small businesses: product catalog, shopping cart, and a simple checkout flow.'},
      {t:'Dashboard Penjualan',m:'dash',g:['#c084fc','#6366f1'],gc:'span 1',gr:'span 1',tg:['Data|Data','Dashboard|Dashboard'],
       d:'Ringkasan penjualan dalam grafik.|Sales summary in charts.',
       x:'Proyek konsep dashboard yang merangkum penjualan harian dan bulanan dengan kartu angka dan grafik.|A concept dashboard summarizing daily and monthly sales with number cards and charts.'},
      {t:'SI Perpustakaan',m:'lib',g:['#d8b4fe','#9333ea'],gc:'span 1',gr:'span 2',tg:['Sistem Informasi|Information Systems','Database|Database'],
       d:'Pencarian dan peminjaman buku kampus.|Campus book search and borrowing.',
       x:'Proyek konsep sistem informasi perpustakaan: pencarian katalog, data anggota, dan pencatatan peminjaman.|A concept library information system: catalog search, member data, and borrowing records.'},
      {t:'Aplikasi Kasir',m:'pos',g:['#e879f9','#8b5cf6'],gc:'span 1',gr:'span 1',tg:['Web|Web','JavaScript|JavaScript'],
       d:'Kasir sederhana dengan struk otomatis.|Simple cashier with automatic receipt.',
       x:'Proyek konsep aplikasi kasir: pilih produk, hitung total otomatis, dan tampilkan struk pembelian.|A concept cashier app: pick products, calculate totals automatically, and show the purchase receipt.'},
      {t:'Sistem Absensi Mahasiswa',m:'absen',g:['#c4b5fd','#a855f7'],gc:'span 2',gr:'span 1',tg:['Sistem Informasi|Information Systems','Form|Forms'],
       d:'Rekap kehadiran per kelas.|Attendance recap per class.',
       x:'Proyek konsep sistem absensi: daftar mahasiswa, status hadir atau tidak, dan rekap kehadiran per pertemuan.|A concept attendance system: student list, present or absent status, and attendance recap per session.'},
      {t:'Website Portofolio',m:'web',g:['#f0abfc','#7e22ce'],gc:'span 2',gr:'span 1',tg:['Web|Web','Tailwind|Tailwind'],
       d:'Website yang sedang Anda lihat ini.|The website you are looking at right now.',
       x:'Dibangun dengan HTML, CSS, JavaScript, Tailwind CSS, dan Alpine.js. Responsif dan dwibahasa.|Built with HTML, CSS, JavaScript, Tailwind CSS, and Alpine.js. Responsive and bilingual.'}
    ],

    mock(t,g){
      // pratinjau antarmuka bergambar vektor sesuai jenis proyek
      const c=g[0], d='#2b2f3a', l='#d3d8e0', s='#eef1f6', w='#ffffff';
      const R=(x,y,wd,h,f,r=1.5)=>'<rect x="'+x+'" y="'+y+'" width="'+wd+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>';
      const lines=(x,y,n,wd)=>Array.from({length:n},(_,i)=>R(x,y+i*7,i===n-1?wd*.6:wd,3,l)).join('');
      const each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
      const bar=R(0,0,160,14,'#e6e9ef',0)+'<circle cx="8" cy="7" r="2.2" fill="#ff6b6b"/><circle cx="15" cy="7" r="2.2" fill="#ffc933"/><circle cx="22" cy="7" r="2.2" fill="#3ddc97"/>';
      const hs=[20,32,26,40,34,46];
      const body={
        shop:bar+R(10,20,36,5,d)+R(104,21,12,3,l)+R(120,21,12,3,l)+R(136,21,12,3,l)+R(10,30,140,26,c,4)+R(18,38,50,5,w)+R(18,47,34,3,'#ffffffb3')+each(4,i=>R(10+i*36,62,32,38,l,4)+R(12+i*36,64,28,20,i%2?c:'#b9c0cc',3)+R(13+i*36,88,18,3,d)+R(13+i*36,94,12,3,s)),
        dash:bar+R(0,14,26,106,s,0)+R(5,22,16,4,c,2)+lines(5,32,5,16)+each(3,i=>R(32+i*40,22,36,18,l,3)+R(36+i*40,26,18,5,d)+R(36+i*40,33,12,3,w))+R(32,46,76,52,s,3)+each(6,i=>R(38+i*11,92-hs[i],7,hs[i],c,1.5))+'<circle cx="132" cy="62" r="14" fill="none" stroke="'+l+'" stroke-width="7"/><circle cx="132" cy="62" r="14" fill="none" stroke="'+c+'" stroke-width="7" stroke-dasharray="55 88" transform="rotate(-90 132 62)"/>'+lines(114,84,4,36),
        lib:R(10,12,100,10,l,5)+each(4,i=>R(12+(i%2)*50,30+Math.floor(i/2)*46,46,42,i%3===0?c:'#b9c0cc',4)+R(17+(i%2)*50,56+Math.floor(i/2)*46,30,3,w)+R(17+(i%2)*50,62+Math.floor(i/2)*46,20,3,'#ffffffb3'))+lines(12,126,3,96),
        pos:bar+each(6,i=>R(8+(i%3)*30,22+Math.floor(i/3)*32,26,28,l,4)+R(11+(i%3)*30,25+Math.floor(i/3)*32,20,14,i%2?c:'#b9c0cc',3)+R(11+(i%3)*30,44+Math.floor(i/3)*32,16,3,d))+R(100,20,52,94,s,4)+R(106,26,30,4,d)+lines(106,36,5,40)+R(106,98,40,10,c,3),
        absen:bar+R(10,22,140,8,'#e6e9ef',2)+each(5,i=>R(14,36+i*12,30,3,d)+R(62,36+i*12,40,3,l)+R(118,34+i*12,26,7,i===3?'#ff9b9b':c,3)),
        web:bar+R(14,26,66,7,d)+R(14,38,48,4,l)+R(14,46,56,4,l)+R(14,58,28,9,c,4)+R(92,24,54,44,c,5)+R(14,80,40,28,l,4)+R(60,80,40,28,l,4)+R(106,80,40,28,l,4)
      }[t];
      const land=['shop','dash','pos','absen','web'].includes(t);
      return '<svg class="mk'+(land?' land':'')+'" viewBox="0 0 '+(land?160:120)+' '+(land?120:160)+'" aria-hidden="true">'+R(0,0,land?160:120,land?120:160,w,0)+body+'</svg>';
    },
    // tampilkan foto proyek jika ada (img), kalau tidak pakai pratinjau gambar vektor
    cover(p){ return p.img ? '<img class="ph" src="'+p.img+'" alt="'+p.t+'" loading="lazy">' : this.mock(p.m,p.g); },
    T(s){ const a=s.split('|'); return this.en ? (a[1]??a[0]) : a[0]; },
    ico(n){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+ICONS[n]+'</svg>'; },

    init(){
      try{ const t=localStorage.getItem('theme'); if(t) document.documentElement.dataset.theme=t; }catch(e){}
      this.typeDesc();
      // progress bar, tombol gulir
      addEventListener('scroll',()=>{
        const h=document.documentElement, max=h.scrollHeight-innerHeight;
        document.getElementById('bar').style.width=(scrollY/max*100)+'%';
        this.showUp=scrollY>500; this.showDown=scrollY<max-innerHeight;
      },{passive:true});
      // menu aktif
      const spy=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) this.cur=e.target.id; }),{rootMargin:'-45% 0px -50% 0px'});
      this.links.forEach(l=>spy.observe(document.getElementById(l.id)));
      // muncul saat discroll
      this.rvObs=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); this.rvObs.unobserve(e.target); } }),{threshold:.12});
      document.querySelectorAll('[data-rv]').forEach(el=>this.rvObs.observe(el));
      // angka statistik menghitung naik
      const so=new IntersectionObserver(es=>{ if(es[0].isIntersecting){ this.countUp(); so.disconnect(); } },{threshold:.4});
      so.observe(document.querySelector('.about'));
      // efek klik di mana saja
      addEventListener('pointerdown',e=>{
        const r=document.createElement('span'); r.className='tap';
        r.style.left=e.clientX+'px'; r.style.top=e.clientY+'px';
        document.body.appendChild(r); setTimeout(()=>r.remove(),650);
      });
      // sorotan kursor pada kartu & foto miring 3D
      addEventListener('pointermove',e=>{
        const rs=document.documentElement.style; rs.setProperty('--cx',e.clientX+'px'); rs.setProperty('--cy',e.clientY+'px');
        const s=e.target.closest&&e.target.closest('.spot');
        if(s){ const b=s.getBoundingClientRect(); s.style.setProperty('--x',e.clientX-b.left+'px'); s.style.setProperty('--y',e.clientY-b.top+'px'); }
      });
      const t=document.getElementById('tilt');
      t.addEventListener('pointermove',e=>{ const b=t.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5; t.style.transform='perspective(700px) rotateY('+x*10+'deg) rotateX('+(-y*10)+'deg)'; });
      t.addEventListener('pointerleave',()=>t.style.transform='');
    },
    // teks deskripsi hero diketik
    typeDesc(){
      const full=this.T('Saya menyusun analisis, proposal, dan dokumen yang rapi, serta belajar membangun website yang indah dan berfungsi.|I write analyses, proposals, and tidy documents, and I am learning to build websites that look good and work well.');
      clearTimeout(this._ty); this.typed='';
      if(matchMedia('(prefers-reduced-motion: reduce)').matches){ this.typed=full; return; }
      let i=0; const step=()=>{ this.typed=full.slice(0,++i); if(i<full.length) this._ty=setTimeout(step,22); }; step();
    },
    countUp(){
      const t0=performance.now();
      const tick=now=>{ const k=Math.min((now-t0)/1200,1), e=1-Math.pow(1-k,3);
        this.stats.forEach(s=>s.v=Math.round(s.t*e)); if(k<1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    },
    toggleLang(){ this.en=!this.en; document.documentElement.lang=this.en?'en':'id'; this.typeDesc(); },
    toggleTheme(){
      const r=document.documentElement; r.dataset.theme=r.dataset.theme==='light'?'dark':'light';
      try{ localStorage.setItem('theme',r.dataset.theme); }catch(e){}
    },
    say(m){ this.toast=m; clearTimeout(this._t); this._t=setTimeout(()=>this.toast='',2200); },
    copy(t){ try{ navigator.clipboard.writeText(t); }catch(e){} this.say(this.T('Disalin ke clipboard|Copied to clipboard')); },
    send(){
      this.err={n:!this.f.n.trim(),e:!/^\S+@\S+\.\S+$/.test(this.f.e),m:this.f.m.trim().length<10};
      if(this.err.n||this.err.e||this.err.m){ this.say(this.T('Periksa isian yang merah|Check the fields in red')); return; }
      const body=encodeURIComponent(this.f.m+'\n\n'+this.f.n+' ('+this.f.e+')');
      location.href='mailto:adelia@email.com?subject='+encodeURIComponent('Pesan dari portofolio: '+this.f.n)+'&body='+body;
      this.f={n:'',e:'',m:''}; this.say(this.T('Membuka aplikasi email Anda…|Opening your email app…'));
    }
  };
}