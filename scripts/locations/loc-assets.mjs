// Shared styles and scripts for the location landing pages (/locations/trivandrum/, /locations/karunagappalli/).
// Class names start with tv- (first built for Trivandrum). pageJs takes the clinic's opening hours, in minutes after midnight IST.
export const pageCss = `<style>
/* hero: desktop full-bleed photo (as before), phones photo under the H1 */
.tv-hero{position:relative}
.tv-hero-bg{display:none}
.tv-hero-in{position:relative;z-index:1;padding:2.5rem 1.5rem}
@media(min-width:640px){.tv-hero-in{padding:3.5rem 2.5rem}}
@media(min-width:1024px){
 .tv-hero{min-height:640px;display:flex;align-items:center}
 .tv-hero-bg{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:72% center}
 .tv-hero:before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(250,244,234,.97) 0,rgba(250,244,234,.9) 38%,rgba(250,244,234,.35) 58%,rgba(250,244,234,0) 72%)}
 .tv-hero-in{z-index:2;max-width:41rem;padding:4rem 3.5rem}
 .tv-hero-m{display:none}
}
/* buttons */
.tv-btn{display:inline-flex;align-items:center;justify-content:center;gap:.4rem;min-height:2.9rem;padding:.6rem 1.1rem;border-radius:999px;background:#3a4d39;border:1px solid #3a4d39;color:#fdf7ef;font-size:.85rem;font-weight:500;text-align:center;line-height:1.15;transition:opacity .15s}
.tv-btn:hover{opacity:.88}.tv-btn svg{width:1.05rem;height:1.05rem;flex:none}
.tv-btn--wa{background:#167a43;border-color:#167a43}.tv-btn--o{background:#fff;color:#2d3c2d;border-color:rgba(58,77,57,.25)}
.tv-small{margin-top:1rem;font-size:.82rem;color:#5c574f}.tv-small a{text-decoration:underline;text-underline-offset:3px;color:#2d3c2d}
.tv-stars{display:inline-flex;gap:2px;color:#d99a2b}.tv-stars svg{width:.85rem;height:.85rem}
/* treatments: search + groups */
.tv-tx{margin-top:1.5rem;display:grid;gap:.75rem}
.tv-search{display:flex;align-items:center;gap:.6rem;padding:.2rem 1rem;border-radius:999px;border:1px solid rgba(58,77,57,.2);background:#fff}
.tv-search svg{width:1.15rem;height:1.15rem;color:#986a3e;flex:none}
.tv-search input{flex:1;min-width:0;border:0;background:transparent;padding:.75rem 0;font-size:16px;color:#1c1a17;outline:none}
.tv-search:focus-within{border-color:#3a4d39;box-shadow:0 0 0 3px rgba(58,77,57,.12)}
.tv-qchips{display:flex;gap:.4rem;overflow-x:auto;scrollbar-width:none;margin-bottom:.25rem}.tv-qchips::-webkit-scrollbar{display:none}
.tv-qchips button{flex:none;padding:.4rem .8rem;border-radius:999px;background:rgba(152,106,62,.1);color:#986a3e;font-size:.78rem;font-weight:500;cursor:pointer}
.tv-qchips button[aria-pressed=true]{background:#986a3e;color:#fff}
.tv-tx-none{padding:.9rem 1rem;border-radius:1rem;background:#fff;font-size:.9rem;color:#4a463f}.tv-tx-none a{text-decoration:underline;font-weight:500}
.tv-grp{border:1px solid rgba(28,26,23,.09);border-radius:1.3rem;background:rgba(255,255,255,.55);overflow:hidden}
.tv-grp[hidden]{display:none}
.tv-grp>summary{list-style:none;display:flex;align-items:center;gap:.85rem;padding:1rem 1.1rem;cursor:pointer}
.tv-grp>summary::-webkit-details-marker,.tv-tr summary::-webkit-details-marker{display:none}
.tv-grp-ic{flex:none;display:flex;align-items:center;justify-content:center;width:2.6rem;height:2.6rem;border-radius:.9rem;background:#3a4d39;color:#f3d9bd}.tv-grp-ic svg{width:1.3rem;height:1.3rem}
.tv-grp-t{flex:1;min-width:0}.tv-grp-t b{display:block;font-size:1.15rem;line-height:1.25;font-weight:400;color:#2d3c2d}.tv-grp-t small{display:block;margin-top:.15rem;font-size:.8rem;color:#6b655c}
.tv-grp-n{flex:none;min-width:1.9rem;padding:.2rem .5rem;border-radius:999px;background:rgba(152,106,62,.12);color:#986a3e;font-size:.75rem;font-weight:600;text-align:center}
.tv-grp-p,.tv-tr-p{flex:none;display:flex;color:#986a3e}.tv-grp-p svg,.tv-tr-p svg{width:1.15rem;height:1.15rem;transition:transform .2s}
.tv-grp[open]>summary .tv-grp-p svg,.tv-tr details[open] .tv-tr-p svg{transform:rotate(45deg)}
.tv-grp[open]>summary{border-bottom:1px solid rgba(28,26,23,.07)}
.tv-grp-list{display:grid;padding:.35rem .6rem .7rem}
@media(min-width:900px){.tv-grp-list{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:1.25rem;padding:.5rem 1.1rem 1rem}}
.tv-tr{border-bottom:1px solid rgba(28,26,23,.07);min-width:0}.tv-tr[hidden]{display:none}
.tv-tr summary{list-style:none;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:.75rem;align-items:center;padding:.8rem .5rem;cursor:pointer}
.tv-tr summary h3{grid-column:1;font-size:1.05rem;line-height:1.3;color:#2d3c2d}
.tv-tr summary small{grid-column:1;font-size:.76rem;color:#986a3e;margin-top:.1rem}
.tv-tr-p{grid-column:2;grid-row:1/span 2}
.tv-tr-b{padding:0 .5rem 1rem}
.tv-tr-b>p{font-size:.9rem;line-height:1.6;color:#4a463f}
.tv-tr-b dl{display:grid;gap:.4rem;margin:.75rem 0 0}
.tv-tr-b dl>div{display:grid;grid-template-columns:6.5rem minmax(0,1fr);gap:.6rem;padding:.5rem .7rem;border-radius:.75rem;background:#f6f1e8}
.tv-tr-b dt{font-size:.68rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#986a3e;padding-top:.15rem}
.tv-tr-b dd{margin:0;font-size:.86rem;line-height:1.5;color:#2d3c2d}
.tv-tr-a{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.6rem;margin-top:.85rem}
.tv-tr-more{display:inline-flex;align-items:center;gap:.3rem;font-size:.84rem;font-weight:500;color:#2d3c2d;text-decoration:underline;text-underline-offset:3px}.tv-tr-more svg{width:.8rem;height:.8rem}
.tv-tr-book{padding:.6rem 1.2rem;border-radius:999px;background:#3a4d39;color:#fdf7ef;font-size:.84rem;font-weight:500}
/* finder */
.tv-contain{object-fit:contain!important;background:#f6f1e8;padding:1rem}
.tv-flink{margin-top:.75rem}
/* machines spotlight */
@media(max-width:767px){.cp-finder .cp-fchips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding-bottom:.2rem}.cp-finder .cp-fchips::-webkit-scrollbar{display:none}.cp-finder .cp-fchips button{flex:none}.cp-finder .cp-fcard .cp-img{max-height:170px}.tv-doc .tv-doc-ph img{max-height:260px}.tv-mx .tv-mx-vis{height:260px}}
.tv-mx{margin-top:1.5rem}
.tv-mx-rail{position:relative;display:flex;gap:.45rem;overflow-x:auto;scrollbar-width:none;padding-bottom:.35rem;scroll-behavior:smooth}.tv-mx-rail::-webkit-scrollbar{display:none}
.tv-mx-rail button{flex:none;display:inline-flex;align-items:center;gap:.5rem;padding:.3rem .9rem .3rem .3rem;border-radius:999px;border:1px solid rgba(58,77,57,.18);background:rgba(255,255,255,.6);color:#2d3c2d;font-size:.8rem;font-weight:500;cursor:pointer;white-space:nowrap}
.tv-mx-rail button[aria-selected=true]{background:#3a4d39;border-color:#3a4d39;color:#fdf7ef}
.tv-mx-th{display:flex;align-items:center;justify-content:center;width:2.1rem;height:2.1rem;border-radius:999px;background:#fff;overflow:hidden}
.tv-mx-th img{height:1.9rem;width:auto;object-fit:contain;mix-blend-mode:multiply}.tv-mx-th svg{width:1.1rem;height:1.1rem;color:#986a3e}
.tv-mx-track{position:relative;display:flex;gap:1rem;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-top:.9rem;scroll-behavior:smooth;-webkit-overflow-scrolling:touch}.tv-mx-track::-webkit-scrollbar{display:none}
.tv-mx-track:focus-visible{outline:2px solid #3a4d39;outline-offset:4px;border-radius:1.6rem}
.tv-mx-slide{flex:0 0 100%;min-width:0;scroll-snap-align:start;display:grid;border-radius:1.6rem;overflow:hidden;border:1px solid rgba(28,26,23,.08);background:#fffdf9}
@media(min-width:900px){.tv-mx-slide{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr)}}
.tv-mx-vis{position:relative;display:flex;align-items:center;justify-content:center;height:300px;padding:2.75rem 1rem 1.25rem;background:radial-gradient(120% 90% at 50% 70%,#fffaf2 0,#f3e8d6 55%,#e7d6bd 100%)}
.tv-mx-vis:after{content:"";position:absolute;left:22%;right:22%;bottom:1.1rem;height:1.4rem;border-radius:50%;background:radial-gradient(closest-side,rgba(58,47,30,.22),transparent);pointer-events:none}
@media(min-width:900px){.tv-mx-vis{height:auto;min-height:460px;padding:3.5rem 2rem 2rem}}
.tv-mx-vis img{position:relative;z-index:1;max-height:100%;max-width:80%;width:auto;height:auto;object-fit:contain;mix-blend-mode:multiply}
@media(min-width:900px){.tv-mx-vis img{max-height:390px}}
.tv-mx-ico{display:flex;align-items:center;justify-content:center;width:8rem;height:8rem;border-radius:2rem;background:rgba(255,255,255,.7);color:#986a3e}.tv-mx-ico svg{width:4rem;height:4rem}
.tv-mx-badge{position:absolute;z-index:2;left:1rem;top:1rem;display:inline-flex;align-items:center;gap:.35rem;padding:.35rem .75rem;border-radius:999px;background:#3a4d39;color:#fdf7ef;font-size:.72rem;font-weight:600;letter-spacing:.04em}.tv-mx-badge svg{width:.95rem;height:.95rem}
.tv-mx-n{position:absolute;z-index:2;right:1rem;top:1.05rem;font-size:.75rem;font-weight:600;letter-spacing:.1em;color:#986a3e}
.tv-mx-info{padding:1.3rem 1.2rem 1.4rem;display:flex;flex-direction:column}
@media(min-width:900px){.tv-mx-info{padding:2.5rem 2.5rem 2.25rem;justify-content:center}}
.tv-mx-info h3{margin-top:.35rem;font-size:1.75rem;line-height:1.15;color:#2d3c2d}@media(min-width:900px){.tv-mx-info h3{font-size:2.2rem}}
.tv-mx-txt{margin-top:.7rem;font-size:.92rem;line-height:1.65;color:#4a463f}
.tv-mx-l{margin-top:1rem;font-size:.68rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#986a3e}
.tv-mx-best{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.45rem}.tv-mx-best span{padding:.35rem .7rem;border-radius:999px;background:#eef3ea;color:#2d3c2d;font-size:.78rem;font-weight:500}
.tv-mx-sess{display:flex;align-items:center;gap:.45rem;margin-top:.9rem;font-size:.85rem;color:#2d3c2d}.tv-mx-sess svg{width:1.05rem;height:1.05rem;color:#986a3e;flex:none}
.tv-mx-acts{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1.15rem}
@media(max-width:479px){.tv-mx-acts .tv-btn{flex:1}}
.tv-mx-nav,.tv-slnav{display:flex;align-items:center;justify-content:center;gap:.75rem;margin-top:.9rem}
.tv-slnav{margin-top:0;justify-content:flex-end;flex:none}
.tv-mx-nav span{min-width:4rem;text-align:center;font-size:.82rem;font-weight:600;color:#2d3c2d}
.tv-mx-nav button,.tv-slnav button{display:flex;align-items:center;justify-content:center;width:2.6rem;height:2.6rem;border-radius:999px;border:1px solid rgba(58,77,57,.22);background:#fff;color:#2d3c2d;cursor:pointer;transition:background .15s,opacity .15s}
.tv-mx-nav button:hover,.tv-slnav button:hover{background:#3a4d39;color:#fdf7ef}
.tv-mx-nav button:disabled,.tv-slnav button:disabled{opacity:.35;pointer-events:none}
.tv-mx-nav svg,.tv-slnav svg{width:1.1rem;height:1.1rem}
/* doctor */
.tv-doc{display:grid;gap:1.5rem;align-items:center}@media(min-width:900px){.tv-doc{grid-template-columns:minmax(0,.75fr) minmax(0,1.25fr);gap:3rem}}
.tv-doc>*{min-width:0}
.tv-doc-ph{position:relative}.tv-doc-ph img{width:100%;max-height:480px;object-fit:cover;object-position:50% 15%;border-radius:1.4rem}
@media(max-width:899px){.tv-doc-ph img{max-height:320px}}
.tv-doc-tag{position:absolute;left:.8rem;bottom:.8rem;display:flex;flex-direction:column;padding:.55rem .85rem;border-radius:.9rem;background:rgba(253,247,239,.94);font-size:.75rem;color:#5c574f}.tv-doc-tag b{font-size:.95rem;color:#2d3c2d}
.tv-trust{display:grid;gap:.75rem;margin-top:1.25rem}@media(min-width:1100px){.tv-trust{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:stretch}}
.tv-trust .cp-rev{margin-top:0;max-width:none}
.tv-trust-g{display:flex;align-items:center;gap:.9rem;padding:.85rem 1rem;border-radius:1.1rem;background:#3a4d39;color:#fdf7ef}
.tv-trust-g>b{font-size:2.3rem;line-height:1}.tv-trust-g>div{display:flex;flex-direction:column;gap:.15rem;font-size:.8rem;color:rgba(253,247,239,.85)}
.tv-trust-g .tv-stars{color:#e8b75c}.tv-trust-g a{display:inline-flex;align-items:center;gap:.3rem;color:#fdf7ef;font-weight:500;text-decoration:underline;text-underline-offset:3px}.tv-trust-g a svg{width:.8rem;height:.8rem}
.tv-dq{display:flex;gap:.75rem;margin-top:1.5rem;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.tv-dq::-webkit-scrollbar{display:none}
.tv-dq figure{flex:0 0 82%;scroll-snap-align:start;margin:0;padding:1rem 1.1rem;border-radius:1.2rem;background:#fff;border:1px solid rgba(28,26,23,.07);display:flex;flex-direction:column;justify-content:space-between;gap:.7rem}
@media(min-width:768px){.tv-dq figure{flex:1 1 0}}
.tv-dq blockquote{margin:0;font-size:.9rem;line-height:1.6;color:#4a463f}
.tv-dq figcaption{display:flex;align-items:center;gap:.5rem;font-size:.8rem;font-weight:600;color:#2d3c2d}
/* local care */
.tv-season .cp-p{margin-top:.25rem}.tv-season-two{margin-top:1rem!important}
@media(min-width:768px){.tv-season-two{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
.tv-season .cp-list a{text-decoration:underline;text-underline-offset:3px;color:#2d3c2d;font-weight:500}
/* reviews + reels sliders */
.tv-rating{display:flex;flex-wrap:wrap;align-items:center;gap:.6rem 1rem;margin-top:1.25rem;padding:1rem 1.15rem;border-radius:1.2rem;background:#3a4d39;color:#fdf7ef}
.tv-rating>b{font-size:2.6rem;line-height:1}.tv-rating>div{display:flex;flex-direction:column;gap:.25rem;font-size:.85rem;color:rgba(253,247,239,.85)}
.tv-rating .tv-stars{color:#e8b75c}.tv-rating-link{margin-left:auto;display:inline-flex;align-items:center;gap:.35rem;padding:.5rem .9rem;border-radius:999px;background:#fdf7ef;color:#2d3c2d;font-size:.82rem;font-weight:500}.tv-rating-link svg{width:.8rem;height:.8rem}
@media(max-width:479px){.tv-rating-link{margin-left:0;width:100%;justify-content:center}}
.tv-slhead{display:flex;align-items:flex-end;justify-content:space-between;gap:1rem;margin-top:1.1rem}
.tv-slhead>*:first-child{min-width:0}
.tv-rfilter{margin-top:0!important}
@media(max-width:639px){.tv-slhead .tv-slnav{display:none}}
.tv-sl{position:relative;margin-top:1rem}
.tv-rv,.tv-reels{display:flex;gap:1rem;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;padding:0 0 .25rem;margin:0;list-style:none}
.tv-rv::-webkit-scrollbar,.tv-reels::-webkit-scrollbar{display:none}
.tv-rv:focus-visible,.tv-reels:focus-visible{outline:2px solid #3a4d39;outline-offset:4px;border-radius:1rem}
.tv-rcard{flex:0 0 86%;scroll-snap-align:start;margin:0;display:flex;flex-direction:column;gap:.65rem;align-items:flex-start;padding:1.15rem;border:1px solid rgba(28,26,23,.09);border-radius:1.3rem;background:rgba(255,255,255,.7)}
@media(min-width:640px){.tv-rcard{flex-basis:calc(50% - .5rem)}}@media(min-width:1024px){.tv-rcard{flex-basis:calc(33.333% - .67rem)}}
.tv-rcard[hidden]{display:none}
.tv-rtop{display:flex;align-items:center;gap:.7rem}.tv-av{display:flex;align-items:center;justify-content:center;width:2.5rem;height:2.5rem;border-radius:99px;background:#e9e1d2;color:#3a4d39;font-weight:600}
.tv-rcard figcaption{font-size:.9rem;font-weight:600;color:#2d3c2d}
.tv-rcard .cp-tag{margin-top:0}
.tv-rcard blockquote{margin:0;font-size:.9rem;line-height:1.6;color:#4a463f}
.tv-clamp{display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden}.tv-rcard.is-open .tv-clamp{display:block}
.tv-rmore{font-size:.82rem;font-weight:500;color:#2d3c2d;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.tv-ig{margin-top:2rem;padding-top:1.75rem;border-top:1px solid rgba(28,26,23,.08)}
.tv-slhead--ig{margin-top:0}
.tv-ig-t{margin-top:.3rem;font-size:1.45rem;line-height:1.2;color:#2d3c2d}@media(min-width:640px){.tv-ig-t{font-size:1.75rem}}
.tv-ig-follow{display:inline-flex;align-items:center;gap:.4rem;margin-top:.6rem;font-size:.85rem;font-weight:500;color:#2d3c2d;text-decoration:underline;text-underline-offset:3px}.tv-ig-follow svg{width:1.05rem;height:1.05rem;color:#c1356b}
.tv-reels li{flex:0 0 58%;scroll-snap-align:start}
@media(min-width:640px){.tv-reels li{flex-basis:calc(33.333% - .67rem)}}@media(min-width:1024px){.tv-reels li{flex-basis:calc(20% - .8rem)}}
.tv-reel{position:relative;display:block;aspect-ratio:9/16;border-radius:1.2rem;overflow:hidden;background:#e9e2d7}
.tv-reel img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s}.tv-reel:hover img{transform:scale(1.04)}
.tv-reel:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.78),rgba(0,0,0,0) 55%)}
.tv-play{position:absolute;z-index:1;right:.6rem;top:.6rem;display:flex;align-items:center;justify-content:center;width:2rem;height:2rem;border-radius:999px;background:rgba(28,26,23,.55);color:#fff;backdrop-filter:blur(4px)}.tv-play svg{width:.95rem;height:.95rem;margin-left:1px}
.tv-reel-t{position:absolute;z-index:1;left:.8rem;right:.8rem;bottom:.8rem;font-size:.88rem;font-weight:500;line-height:1.3;color:#fff}.tv-reel-t small{display:block;margin-bottom:.2rem;font-size:.7rem;font-weight:500;color:rgba(255,255,255,.8)}
/* visit info (bottom) */
.tv-info{display:grid;gap:1.5rem}@media(min-width:1024px){.tv-info{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:3rem;align-items:stretch}}
.tv-info>*{min-width:0}
.tv-open{display:inline-flex;align-items:center;gap:.55rem;margin-top:1rem;padding:.45rem .9rem;border-radius:999px;background:#eef3ea;color:#2d3c2d;font-size:.85rem;font-weight:500}
.tv-open i{width:.55rem;height:.55rem;border-radius:99px;background:#3a8a4f;box-shadow:0 0 0 4px rgba(58,138,79,.18)}
.tv-open.is-closed{background:#f6ece2}.tv-open.is-closed i{background:#b5652e;box-shadow:0 0 0 4px rgba(181,101,46,.16)}
.tv-dl{display:grid;gap:.6rem;margin:1.1rem 0 0}
.tv-dl>div{display:grid;grid-template-columns:7rem minmax(0,1fr);gap:.75rem;padding:.7rem .85rem;border-radius:1rem;background:rgba(255,255,255,.6);border:1px solid rgba(28,26,23,.07)}
.tv-dl dt{display:flex;align-items:flex-start;gap:.4rem;font-size:.72rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#986a3e;padding-top:.15rem}
.tv-dl dt svg{width:1rem;height:1rem;flex:none}
.tv-dl dd{margin:0;font-size:.92rem;line-height:1.5;color:#2d3c2d}.tv-dl dd a{font-weight:600;text-decoration:underline;text-underline-offset:3px}
@media(max-width:479px){.tv-dl>div{grid-template-columns:1fr;gap:.2rem}}
.tv-acts,.tv-dacts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.5rem;margin-top:1.1rem}
.tv-acts .tv-btn,.tv-dacts .tv-btn{padding:.6rem .5rem}
.tv-dacts{grid-template-columns:repeat(2,minmax(0,1fr))}
@media(max-width:479px){.tv-acts .tv-btn span{font-size:.78rem}.tv-acts>.tv-btn:first-child span{white-space:nowrap}.tv-acts{grid-template-columns:1fr 1fr}.tv-acts>.tv-btn:first-child{grid-column:1/-1}}
.tv-map{position:relative;min-height:280px;border-radius:1.25rem;overflow:hidden;background:#efe9de;border:1px solid rgba(28,26,23,.08)}
@media(min-width:1024px){.tv-map{min-height:100%}}
.tv-map iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.tv-map-btn{position:absolute;left:.75rem;bottom:.75rem;display:inline-flex;align-items:center;gap:.4rem;padding:.55rem .9rem;border-radius:999px;background:#fdf7ef;color:#2d3c2d;font-size:.8rem;font-weight:500;box-shadow:0 8px 20px -10px rgba(0,0,0,.4)}
.tv-map-btn svg{width:.95rem;height:.95rem}
/* route planner (getting here) */
.tv-route{display:grid;gap:1.1rem;margin-top:1.25rem}@media(min-width:900px){.tv-route{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:2rem;align-items:start}}
.tv-route>*{min-width:0}
.tv-rpick{display:grid;gap:.9rem}
.tv-rzone p{display:flex;align-items:center;gap:.45rem;margin-bottom:.45rem;font-size:.68rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#986a3e}
.tv-rzone p i{width:.5rem;height:.5rem;border-radius:999px;background:hsl(calc(140 - var(--z)*50) 35% 45%);box-shadow:0 0 0 3px hsl(calc(140 - var(--z)*50) 35% 45% / .18)}
.tv-dchips{display:flex;flex-wrap:wrap;gap:.45rem}
@media(max-width:639px){.tv-dchips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:-.3rem -1.25rem -.6rem;padding:.3rem 1.25rem .9rem;scroll-padding:0 1.25rem;scroll-snap-type:x proximity}.tv-dchips::-webkit-scrollbar{display:none}.tv-dchips button{scroll-snap-align:start}}
.tv-dchips button{flex:none;padding:.55rem .95rem;border-radius:999px;border:1px solid rgba(58,77,57,.2);background:rgba(255,255,255,.6);color:#2d3c2d;font-size:.84rem;cursor:pointer;white-space:nowrap;transition:background .2s,color .2s,box-shadow .2s,transform .15s}
.tv-dchips button:active{transform:scale(.96)}
.tv-dchips button[aria-pressed=true]{background:#1f2b20;border-color:#1f2b20;color:#f3e3c7;box-shadow:0 6px 18px -8px rgba(31,43,32,.7),inset 0 0 0 1px rgba(217,185,138,.35)}
.tv-gocard{position:relative;overflow:hidden;padding:1.25rem;border-radius:1.6rem;color:#f4ede2;background:radial-gradient(120% 80% at 100% 0%,rgba(201,163,106,.22),transparent 55%),linear-gradient(160deg,#243225,#151d16);box-shadow:0 30px 60px -30px rgba(21,29,22,.8),inset 0 0 0 1px rgba(255,255,255,.06)}
@media(min-width:640px){.tv-gocard{padding:1.6rem}}
.tv-gocard:before{content:"";position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:22px 22px;-webkit-mask-image:linear-gradient(180deg,#000,transparent 75%);mask-image:linear-gradient(180deg,#000,transparent 75%)}
.tv-gocard>*{position:relative}
.tv-rviz svg{display:block;width:100%;height:84px;overflow:visible}
.tv-rpath-bg{fill:none;stroke:rgba(255,255,255,.12);stroke-width:2;stroke-dasharray:3 6;vector-effect:non-scaling-stroke}
.tv-rpath{fill:none;stroke:#d9b98a;stroke-width:2.5;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0;vector-effect:non-scaling-stroke;filter:drop-shadow(0 0 6px rgba(217,185,138,.6))}
.tv-gocard.is-go .tv-rpath{animation:tvDraw 1.4s cubic-bezier(.4,0,.2,1) both}@keyframes tvDraw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.tv-rstart{fill:#151d16;stroke:#f4ede2;stroke-width:2}
.tv-rend{fill:#d9b98a}.tv-rping{fill:none;stroke:#d9b98a;stroke-width:1.5;transform-box:fill-box;transform-origin:center;animation:tvPing 2s ease-out infinite}
@keyframes tvPing{from{transform:scale(1);opacity:.9}to{transform:scale(3.2);opacity:0}}
.tv-rcar{fill:#fff;filter:drop-shadow(0 0 5px #fff)}
.tv-rends{display:flex;justify-content:space-between;gap:1rem;margin-top:.35rem;font-size:.72rem;letter-spacing:.06em;color:rgba(244,237,226,.65)}.tv-rends span:last-child{color:#d9b98a;text-align:right}
.tv-route .tv-dres{margin-top:1rem}
.tv-route .tv-dres small{font-size:.68rem;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#d9b98a}
.tv-rstats{display:grid;grid-template-columns:1fr 1fr;gap:.6rem;margin-top:.55rem}
.tv-rstats>div{padding:.8rem .9rem;border-radius:1rem;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.tv-rstats b{display:block;font-family:var(--font-serif,Georgia),serif;font-weight:400;font-size:clamp(1.7rem,7vw,2.3rem);line-height:1.05;color:#fff}
.tv-rstats span{font-size:.76rem;color:rgba(244,237,226,.7)}
.tv-rmeter{position:relative;height:6px;margin-top:1rem;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden}
.tv-rmeter i{position:absolute;inset:0 auto 0 0;border-radius:inherit;background:linear-gradient(90deg,#7fb08a,#d9b98a,#e08a5f);transform-origin:left;animation:tvGrow .9s cubic-bezier(.4,0,.2,1) both}@keyframes tvGrow{from{transform:scaleX(0)}to{transform:none}}
.tv-rscale{display:flex;justify-content:space-between;margin-top:.35rem;font-size:.66rem;letter-spacing:.04em;color:rgba(244,237,226,.5)}
.tv-route .tv-dres p{margin-top:.8rem;font-size:.9rem;line-height:1.55;color:rgba(244,237,226,.85)}
.tv-route .tv-dres{animation:tvIn .3s ease}
.tv-btn--glow{margin-top:1rem;width:100%;background:#d9b98a;color:#1f2b20;box-shadow:0 10px 30px -10px rgba(217,185,138,.8)}.tv-btn--glow:hover{background:#e6c99d}
.tv-btn--glow span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tv-btn--ghost{margin-top:.55rem;width:100%;background:transparent;color:#f4ede2;border:1px solid rgba(255,255,255,.22)}.tv-btn--ghost:hover{background:rgba(255,255,255,.06)}
.tv-rtips{display:grid;grid-template-columns:1fr 1fr;gap:.5rem;margin-top:1.2rem}@media(max-width:639px){.tv-rtips li{flex-direction:column;gap:.4rem;padding:.75rem;font-size:.8rem}}@media(min-width:1024px){.tv-rtips{grid-template-columns:repeat(4,1fr)}}
.tv-rtips li{display:flex;gap:.65rem;align-items:flex-start;padding:.85rem .95rem;border-radius:1rem;background:rgba(255,255,255,.6);border:1px solid rgba(28,26,23,.07);font-size:.86rem;line-height:1.45;color:#4a463f}
.tv-rtips svg{flex:none;width:1.1rem;height:1.1rem;margin-top:.1rem;color:#986a3e}
@media(prefers-reduced-motion:reduce){.tv-rping,.tv-rmeter i,.tv-rcard.is-go .tv-rpath{animation:none}}
.tv-dres{animation:tvIn .25s ease}@keyframes tvIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.tv-dres{animation:none}.tv-mx-track,.tv-rv,.tv-reels,.tv-mx-rail{scroll-behavior:auto}}
</style>`;

export const pageJs = (h = { open: 570, close: 1110, openT: "9:30 am", closeT: "6:30 pm" }) => `<script>(function(){
var d=document;
function idxOf(track){var k=track.children,b=0,best=1e9;for(var i=0;i<k.length;i++){if(k[i].hidden)continue;var x=Math.abs(k[i].offsetLeft-k[0].offsetLeft-track.scrollLeft);if(x<best){best=x;b=i}}return b}
/* opening hours badge (IST) */
var o=d.querySelector('[data-tv-open]');if(o){var n=new Date(),t=new Date(n.getTime()+(n.getTimezoneOffset()+330)*60000),m=t.getHours()*60+t.getMinutes(),s=o.querySelector('span');
if(m>=${h.open}&&m<${h.close}){s.textContent='Open now · closes at ${h.closeT}'}else{o.classList.add('is-closed');s.textContent=m<${h.open}?'Closed now · opens today at ${h.openT}':'Closed now · opens tomorrow at ${h.openT}'}}
/* treatments: search + groups */
var tx=d.querySelector('[data-tx]');if(tx){var f0=tx.querySelector('[data-first]');if(f0&&matchMedia('(min-width:768px)').matches){f0.open=true;f0.setAttribute('data-open','')}
var q=tx.querySelector('[data-tx-q]'),none=tx.querySelector('[data-tx-none]'),gs=[].slice.call(tx.querySelectorAll('[data-grp]')),chips=[].slice.call(tx.querySelectorAll('[data-tx-chip]'));
function run(){var v=q.value.trim().toLowerCase(),w=v.split(/\\s+/).filter(Boolean),tot=0;
gs.forEach(function(g){var c=0;g.querySelectorAll('[data-s]').forEach(function(r){var ok=w.every(function(x){return r.getAttribute('data-s').indexOf(x)>=0});r.hidden=!ok;if(ok)c++});
g.querySelector('[data-grp-n]').textContent=c;g.hidden=!!v&&!c;g.open=v?c>0:g.hasAttribute('data-open');tot+=c});
none.hidden=!v||tot>0;chips.forEach(function(b){b.setAttribute('aria-pressed',b.textContent.toLowerCase()===v)})}
q.addEventListener('input',run);
chips.forEach(function(b){b.addEventListener('click',function(){q.value=q.value.toLowerCase()===b.textContent.toLowerCase()?'':b.textContent;run()})});
}
/* machines spotlight */
var mx=d.querySelector('[data-mx]');if(mx){var tr=mx.querySelector('[data-mx-track]'),sl=[].slice.call(tr.children),rail=mx.querySelector('.tv-mx-rail'),bs=[].slice.call(rail.querySelectorAll('[data-mx-b]')),cnt=mx.querySelector('[data-mx-count]'),pv=mx.querySelector('[data-mx-prev]'),nx=mx.querySelector('[data-mx-next]'),cur=0;
function go(i){i=Math.max(0,Math.min(sl.length-1,i));tr.scrollTo({left:sl[i].offsetLeft-sl[0].offsetLeft})}
function mark(i){if(i===cur&&bs[i].getAttribute('aria-selected')==='true')return;cur=i;bs.forEach(function(b,k){b.setAttribute('aria-selected',k===i)});cnt.textContent=(i+1)+' / '+sl.length;pv.disabled=i===0;nx.disabled=i===sl.length-1;
var b=bs[i];rail.scrollTo({left:b.offsetLeft-rail.clientWidth/2+b.clientWidth/2})}
var rq;tr.addEventListener('scroll',function(){cancelAnimationFrame(rq);rq=requestAnimationFrame(function(){mark(idxOf(tr))})},{passive:true});
bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});pv.addEventListener('click',function(){go(cur-1)});nx.addEventListener('click',function(){go(cur+1)});
tr.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}});
cur=-1;mark(0)}
/* generic sliders (reviews, reels): arrows live in the nearest preceding .tv-slhead */
d.querySelectorAll('[data-sl]').forEach(function(w){var tr=w.querySelector('[data-sl-track]'),h=w.previousElementSibling;while(h&&!h.classList.contains('tv-slhead'))h=h.previousElementSibling;if(!h)return;
var pv=h.querySelector('[data-sl-prev]'),nx=h.querySelector('[data-sl-next]');if(!pv)return;
function st(){pv.disabled=tr.scrollLeft<4;nx.disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4}
pv.addEventListener('click',function(){tr.scrollBy({left:-tr.clientWidth*.9})});nx.addEventListener('click',function(){tr.scrollBy({left:tr.clientWidth*.9})});
tr.addEventListener('scroll',function(){requestAnimationFrame(st)},{passive:true});window.addEventListener('resize',st);st();w._st=st});
/* review filter + read more */
var rv=d.querySelector('[data-rv]'),rf=d.querySelector('.tv-rfilter');if(rv&&rf){rf.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var v=b.getAttribute('data-rf');
rf.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});rv.querySelectorAll('[data-rc]').forEach(function(c){c.hidden=v!=='all'&&c.getAttribute('data-rc')!==v});rv.scrollLeft=0;var w=rv.closest('[data-sl]');if(w&&w._st)w._st()});
rv.addEventListener('click',function(e){var b=e.target.closest('.tv-rmore');if(!b)return;var c=b.closest('.tv-rcard'),op=c.classList.toggle('is-open');b.textContent=op?'Show less':'Read full review';b.setAttribute('aria-expanded',op)})}
/* distance picker */
var dw=d.querySelector('[data-tvd]');if(dw){var rc=dw.querySelector('.tv-gocard'),car=dw.querySelector('animateMotion'),fr=dw.querySelector('[data-tvd-from]'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function play(){if(rm)return;rc.classList.remove('is-go');void rc.offsetWidth;rc.classList.add('is-go');try{car.beginElement()}catch(e){}}
dw.addEventListener('click',function(e){var b=e.target.closest('[data-tvd-b]');if(!b)return;var i=b.getAttribute('data-tvd-b');
dw.querySelectorAll('[data-tvd-b]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});dw.querySelectorAll('[data-tvd-r]').forEach(function(r){r.hidden=r.getAttribute('data-tvd-r')!==i});fr.textContent=b.textContent;play();
if(matchMedia('(max-width:899px)').matches){var t=rc.getBoundingClientRect().top;if(t>innerHeight*.55)rc.scrollIntoView({behavior:rm?'auto':'smooth',block:'center'})}});
if('IntersectionObserver'in window){var io=new IntersectionObserver(function(en){if(en[0].isIntersecting){play();io.disconnect()}},{threshold:.4});io.observe(rc)}}
})();</script>`;

