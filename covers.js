/* Mind-Set — couvertures de livres (SVG générées, une par livre) */
(function () {
  var PAL = [["#0b1f44","#1b4f8a"],["#0b2a4a","#127a9c"],["#13204f","#5b3f9e"],["#0b1f44","#0f7f86"],["#1a1f4d","#2f5fb3"],["#0e2a47","#2d7d9a"],["#1b1b4b","#6a4bb3"],["#0b2545","#13a08f"]];
  var GOLD = "#e9c46a", n = 0;
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function hash(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)}
  function wrap(t,max){var w=String(t).split(/\s+/),l=[],c="";w.forEach(function(x){if((c+" "+x).trim().length>max&&c){l.push(c);c=x}else c=(c+" "+x).trim()});if(c)l.push(c);return l.slice(0,5)}
  var E = [
    function(){return '<circle cx="100" cy="112" r="36" fill="none" stroke="'+GOLD+'" stroke-width="2.5"/><path d="M100 76 L109 112 L100 148 L91 112Z" fill="'+GOLD+'"/><path d="M64 112 L100 103 L136 112 L100 121Z" fill="#fff" fill-opacity=".85"/>'},
    function(){return '<path d="M100 146 C70 124 62 100 80 90 C90 85 98 90 100 98 C102 90 110 85 120 90 C138 100 130 124 100 146Z" fill="'+GOLD+'"/><path d="M60 162 q20 -14 40 0 t40 0" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="3" stroke-linecap="round"/>'},
    function(){return '<circle cx="100" cy="112" r="38" fill="none" stroke="'+GOLD+'" stroke-width="2.5"/><circle cx="100" cy="112" r="25" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.5"/><circle cx="100" cy="112" r="12" fill="none" stroke="'+GOLD+'" stroke-width="2.5"/><circle cx="100" cy="112" r="4" fill="#fff"/>'},
    function(){return '<path d="M58 148 L90 100 L108 126 L124 106 L144 148Z" fill="#fff" fill-opacity=".9"/><path d="M128 74 l4 11 11 4 -11 4 -4 11 -4 -11 -11 -4 11 -4z" fill="'+GOLD+'"/>'},
    function(){return '<rect x="58" y="84" width="66" height="42" rx="14" fill="'+GOLD+'"/><rect x="82" y="112" width="66" height="42" rx="14" fill="#fff" fill-opacity=".9"/><circle cx="80" cy="105" r="3.5" fill="#0b1f44"/><circle cx="91" cy="105" r="3.5" fill="#0b1f44"/><circle cx="102" cy="105" r="3.5" fill="#0b1f44"/>'},
    function(){return '<path d="M100 78 C68 78 60 118 86 130 C68 144 90 162 106 152 C134 162 146 128 126 118 C144 98 122 76 100 78Z" fill="none" stroke="'+GOLD+'" stroke-width="3" stroke-linejoin="round"/><path d="M100 80 V152" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>'},
    function(){return '<path d="M56 96 q22 -16 44 0 t44 0" fill="none" stroke="'+GOLD+'" stroke-width="4" stroke-linecap="round"/><path d="M56 116 q22 -16 44 0 t44 0" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="4" stroke-linecap="round"/><path d="M56 136 q22 -16 44 0 t44 0" fill="none" stroke="'+GOLD+'" stroke-width="4" stroke-linecap="round"/>'},
    function(){return '<path d="M100 152 V112" stroke="#fff" stroke-width="4" stroke-linecap="round"/><ellipse cx="82" cy="108" rx="18" ry="9" transform="rotate(-30 82 108)" fill="'+GOLD+'"/><ellipse cx="118" cy="96" rx="18" ry="9" transform="rotate(30 118 96)" fill="'+GOLD+'"/><path d="M70 152 H130" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>'}
  ];
  window.MS_cover = function (b) {
    if (b.coverUrl && /^https:\/\//.test(b.coverUrl)) return '<img src="'+esc(b.coverUrl)+'" alt="Couverture : '+esc(b.title)+'" loading="lazy">';
    var m = /^b(\d)$/.exec(b.id), i = m ? (+m[1]-1)%8 : hash(String(b.id))%8, p = PAL[i], g = "mc"+(++n);
    var lines = wrap(b.title, 13), fs = lines.length>3?19:23, y0 = 196, t = "";
    lines.forEach(function(l,k){t += '<text x="100" y="'+(y0+k*(fs+5))+'" text-anchor="middle" font-family="Georgia,\'Times New Roman\',serif" font-weight="700" font-size="'+fs+'" fill="#fff">'+esc(l)+'</text>'});
    return '<svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Couverture : '+esc(b.title)+'">'
      + '<defs><linearGradient id="'+g+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+p[0]+'"/><stop offset="1" stop-color="'+p[1]+'"/></linearGradient>'
      + '<radialGradient id="'+g+'h" cx=".3" cy=".15" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'
      + '<rect width="200" height="300" fill="url(#'+g+')"/><rect width="200" height="300" fill="url(#'+g+'h)"/>'
      + '<rect x="9" y="9" width="182" height="282" rx="14" fill="none" stroke="'+GOLD+'" stroke-opacity=".6" stroke-width="1.5"/>'
      + '<text x="100" y="38" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="10" letter-spacing="3.5" fill="'+GOLD+'">MIND-SET</text>'
      + E[i]() + t
      + '<path d="M80 270 H120" stroke="'+GOLD+'" stroke-width="2" stroke-linecap="round"/>'
      + '<text x="100" y="286" text-anchor="middle" font-family="Arial,sans-serif" font-size="8.5" letter-spacing="1.5" fill="#fff" fill-opacity=".75">'+esc(String(b.category||"").toUpperCase())+'</text></svg>';
  };
  window.MS_coverPage = function (b, chapters, minutes) {
    var st = '';
    if (chapters) st += '<span><b>'+chapters+'</b> chapitres</span>';
    if (minutes) st += '<span><b>≈ '+minutes+'</b> min</span>';
    st += '<span><b>'+esc(b.category||"")+'</b></span>';
    return '<div class="cover-page"><div class="cover-big">'+window.MS_cover(b)+'</div><h2 class="cover-title">'+esc(b.title)+'</h2><p class="cover-author">par <strong>'+esc(b.author||"Mind-Set")+'</strong></p><div class="cover-stats">'+st+'</div><p class="cover-desc">'+esc(b.desc||"")+'</p></div>';
  };
})();
