// Page shell. Slide content is rendered by public/site.js.
export const markup = String.raw`<header class="top">
  <div class="wrap">
    <a class="brand" href="#pl"><span class="vmark"><img src="/vercel-logo.svg" alt="Vercel"/><b class="vtxt">▲ Vercel</b></span><span class="bsep"></span>FY2027 operating plan <span>· Bouchra Alioua</span></a>
    <nav class="snav" id="snav"><span class="hl"></span><span class="act"></span>
      <a href="#pl" data-s="pl"><b>01</b><span>FY2027 P&amp;L</span></a>
      <a href="#product" data-s="product"><b>02</b><span>New product</span></a>
      <a href="#leverage" data-s="leverage"><b>03</b><span>Operating leverage</span></a>
      <a href="#next" data-s="next"><b>04</b><span>Open questions</span></a>
    </nav>
    <div class="tools"><span class="mono">Illustrative case · $M</span><button class="tg kb" id="kbtn" aria-label="Search assumptions">⌘K</button><button class="tg" id="theme" aria-label="Toggle theme">◐</button></div>
  </div>
</header>

<main class="wrap">
  <section class="slide" id="s-pl" data-s="pl"></section>
  <section class="slide" id="s-product" data-s="product"></section>
  <section class="slide" id="s-leverage" data-s="leverage"></section>
  <section class="slide" id="s-next" data-s="next"></section>
</main>

<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-hidden="true">
  <div class="dh"><div><span class="dk">My reasoning</span><b id="dtitle">How I got there</b></div><button id="dclose" aria-label="Close">×</button></div>
  <div class="dgrid"><nav class="didx" id="didx"></nav><div class="db" id="dbody"></div></div>
</aside>`;
