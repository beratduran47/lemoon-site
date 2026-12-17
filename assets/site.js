{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const EMAIL='info@lemoontr.com';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(pointer:fine)').matches;
const L='<svg aria-hidden="true" viewBox="0 0 182.5 223.0"><use href="#lm"/></svg>';
const LP=new Path2D('M91.1 222.8C76.2 222.0 63.7 218.7 50.7 212.2C32.8 203.2 16.8 185.4 8.7 165.4C5.4 157.3 2.8 148.2 1.7 140.5C0.2 130.9 0.1 129.6 0.1 108.2C0.1 87.0 0.2 85.2 1.8 76.5C4.0 64.2 9.4 49.3 15.6 38.5C22.7 26.1 31.2 16.1 40.6 8.9C44.6 5.9 53.2 0.4 54.5 0.1C55.5 -0.2 56.7 2.0 56.2 3.2C56.1 3.6 54.1 5.8 51.8 8.1C46.7 13.3 45.3 15.1 40.7 22.2C36.2 29.3 30.8 39.8 28.3 46.5C26.7 51.0 24.5 57.6 23.8 60.8C23.3 62.5 22.9 64.3 22.8 64.8C19.6 76.5 18.8 94.4 20.8 108.1C21.4 112.9 22.7 119.0 23.6 122.4C23.8 123.1 24.5 125.4 25.1 127.6C28.0 138.0 33.7 149.7 41.0 160.5C45.5 167.1 55.5 177.2 62.2 182.1C87.1 199.8 117.8 206.6 147.0 200.9C153.8 199.6 163.5 196.2 169.8 193.0C171.1 192.3 174.2 190.5 176.6 189.0C181.4 186.1 182.3 185.8 182.4 187.0C182.5 187.6 182.1 188.1 179.9 190.1C172.9 196.6 165.0 202.4 158.5 206.0C151.5 209.8 150.1 210.5 141.5 214.1C125.6 220.7 108.4 223.6 91.1 222.8ZM132.1 189.5C128.5 188.8 124.6 185.8 122.9 182.1C121.1 178.3 120.8 176.1 121.2 167.9C121.4 164.7 121.7 158.3 121.9 153.6C122.1 148.9 122.3 144.4 122.4 143.5C122.5 142.0 123.0 132.2 123.5 122.5C123.8 115.7 123.4 115.5 131.7 126.5C133.4 128.8 136.2 132.5 137.9 134.8C139.7 137.0 142.4 140.5 143.9 142.5C145.4 144.5 147.6 147.3 148.8 148.7C150.1 150.2 151.9 152.5 153.0 154.0C155.6 157.6 158.9 161.6 163.6 166.9C170.6 174.9 170.9 175.3 170.6 176.2C169.8 178.7 157.3 185.4 149.4 187.7C144.1 189.2 135.4 190.1 132.1 189.5ZM85.6 181.2C78.4 179.2 67.4 172.0 63.3 166.4C61.0 163.3 60.3 161.2 60.3 157.6C60.2 151.0 62.2 148.0 70.4 142.6C72.9 140.9 76.3 138.5 78.1 137.2C79.9 135.9 83.3 133.5 85.6 131.9C87.9 130.3 90.8 128.2 92.1 127.2C95.6 124.4 103.1 119.0 109.8 114.5C110.6 113.9 112.1 112.9 112.9 112.3C114.9 111.0 115.5 111.0 116.7 112.1C117.7 113.2 117.7 113.1 116.5 119.1C114.8 128.0 114.5 129.2 112.1 138.9C110.8 144.1 109.2 150.3 108.6 152.8C106.1 163.3 104.5 169.5 104.0 171.0C102.9 174.2 100.5 177.6 97.9 179.4C94.6 181.6 89.9 182.3 85.6 181.2ZM49.1 136.3C45.0 135.5 42.3 133.7 40.2 130.6C35.8 124.1 32.3 106.7 34.0 99.2C35.1 94.0 36.6 91.7 40.5 89.4C45.2 86.7 47.4 86.6 57.4 89.1C61.2 90.0 66.3 91.2 68.8 91.8C71.3 92.4 77.0 93.9 81.4 95.0C92.2 97.8 98.5 99.3 102.1 100.1C108.7 101.6 110.2 102.4 110.2 104.4C110.2 105.6 109.5 106.3 106.4 108.1C105.0 108.8 101.3 110.9 98.2 112.6C95.2 114.4 90.5 116.9 88.0 118.3C85.5 119.7 80.8 122.3 77.6 124.1C74.5 125.9 69.5 128.6 66.6 130.1C63.7 131.6 60.8 133.2 60.1 133.7C56.4 136.0 52.3 137.0 49.1 136.3ZM104.0 93.1C97.1 90.4 95.2 89.6 92.1 88.1C90.2 87.2 87.0 85.8 85.0 85.0C83.1 84.1 79.5 82.6 77.2 81.5C74.8 80.4 71.1 78.7 68.9 77.7C66.7 76.8 63.3 75.2 61.4 74.3C59.5 73.4 56.6 72.1 55.1 71.5C50.2 69.3 48.3 68.2 46.9 67.0C41.0 61.7 40.2 51.6 44.8 42.0C49.3 32.5 53.9 26.9 60.2 23.3C62.9 21.7 62.8 21.6 65.4 26.9C66.5 29.3 68.5 33.0 69.7 35.1C70.9 37.2 72.9 40.6 74.0 42.6C76.1 46.3 77.8 49.0 85.7 61.1C91.5 70.0 98.4 80.2 103.6 87.6C106.8 92.2 107.3 93.1 107.1 93.5C106.9 93.9 105.7 93.7 104.0 93.1Z'),LW=182.5,LH=223.0;
const WP=new Path2D('M153.2 248.8C139.2 248.4 124.5 244.6 112.8 238.4C103.3 233.3 95.1 227.1 89.5 220.9C81.1 211.4 75.0 201.6 71.7 192.4C67.3 180.3 65.6 169.3 65.8 156.5C66.1 145.6 67.1 139.6 70.6 129.1C72.8 122.6 75.0 118.1 79.7 110.4C84.1 103.2 93.1 93.1 99.8 88.0C110.4 79.7 122.7 74.1 137.0 70.9C148.1 68.4 163.4 68.4 174.9 70.9C177.8 71.5 182.5 72.8 183.6 73.2C183.9 73.4 185.2 73.9 186.6 74.4C191.1 76.0 196.7 78.5 199.5 80.2C210.5 86.4 220.8 96.0 227.7 106.2C236.2 118.9 241.5 133.8 242.6 148.3C243.3 156.2 243.2 160.2 242.6 162.6C241.2 167.4 238.4 170.3 233.8 171.7C232.5 172.1 228.1 172.1 167.8 172.2C121.4 172.2 103.1 172.3 102.8 172.5C102.4 172.9 102.4 173.6 103.1 176.5C104.3 181.4 107.2 188.1 109.9 192.3C116.4 202.4 127.6 211.0 138.4 214.2C151.4 218.1 163.2 218.1 176.4 214.4C186.1 211.6 192.4 207.8 202.4 198.6C207.2 194.3 212.2 192.9 218.3 194.2C221.5 194.9 223.2 195.9 226.0 198.7C231.9 204.6 233.0 211.9 229.1 218.4C227.3 221.2 220.8 227.5 216.0 230.9C203.4 239.8 187.9 245.7 171.4 248.0C168.3 248.4 157.1 249.1 155.8 248.9C155.5 248.9 154.4 248.9 153.2 248.8ZM617.4 248.7C606.7 248.1 595.3 245.3 585.9 240.9C573.9 235.2 567.4 230.7 558.5 221.8C553.1 216.4 549.1 211.1 543.9 202.4C541.0 197.7 536.2 184.8 534.6 177.8C532.5 167.8 532.1 156.4 533.8 144.9C534.4 140.5 534.8 138.6 536.5 133.2C543.5 110.7 557.7 92.7 577.6 81.0C586.0 76.1 599.7 71.4 610.4 69.7C615.8 68.9 627.8 68.8 633.6 69.5C642.1 70.6 649.6 72.4 656.1 75.1C668.4 80.1 675.6 84.6 685.0 93.4C691.9 99.8 696.3 105.3 701.2 113.5C705.8 121.2 710.2 132.2 711.2 138.6C711.4 139.6 711.6 140.7 711.8 141.1C711.9 141.5 712.3 144.1 712.6 146.9C713.9 156.6 713.5 167.2 711.5 177.4C709.9 185.5 704.8 198.4 700.3 206.1C696.0 213.3 686.7 223.8 679.9 229.2C675.7 232.6 666.1 238.4 661.9 240.2C651.1 244.8 645.1 246.6 636.1 247.9C632.2 248.4 624.2 249.1 621.9 249.0C621.5 248.9 619.4 248.8 617.4 248.7ZM805.0 248.6C792.0 247.6 782.1 244.6 769.0 238.0C757.0 231.8 745.1 221.2 737.3 209.5C734.5 205.3 729.9 196.6 727.9 191.8C723.1 180.5 720.9 163.6 722.3 149.2C724.1 129.5 733.1 110.6 747.5 95.9C752.3 91.0 754.0 89.5 759.2 85.9C767.5 80.1 771.6 78.0 780.6 74.6C788.2 71.8 792.6 70.7 800.0 69.6C804.7 68.8 821.3 68.9 826.2 69.7C839.6 71.8 852.4 76.7 862.5 83.7C878.4 94.7 889.8 108.7 896.8 126.0C899.4 132.4 900.8 137.4 902.0 145.0C902.8 149.7 902.8 150.2 902.9 157.4C902.9 170.6 901.5 178.4 896.9 190.6C894.5 196.9 893.2 199.7 889.8 205.4C886.0 211.8 882.6 216.1 876.0 222.8C870.6 228.4 868.8 229.8 859.8 235.6C849.4 242.3 834.2 247.2 820.1 248.5C817.6 248.7 807.6 248.8 805.0 248.6ZM35.3 246.4C29.6 245.4 21.3 241.3 15.9 236.6C13.9 234.8 10.8 231.2 8.9 228.4C3.9 220.8 1.3 213.0 0.4 202.6C-0.2 196.5 -0.2 16.0 0.4 13.1C1.2 8.7 4.6 3.9 8.1 2.1C11.6 0.3 12.3 0.2 18.1 0.1C23.0 0.1 23.5 0.2 25.1 0.7C30.4 2.5 33.7 5.9 35.6 11.6L36.3 13.6L36.3 104.3L36.4 195.1L37.2 198.4C39.1 205.8 41.7 209.1 48.4 212.7C52.7 214.9 54.7 216.8 56.3 220.2C57.8 223.2 58.2 225.2 58.2 228.3C58.2 231.1 58.0 232.7 57.0 235.2C54.9 240.5 50.3 244.8 45.2 246.1C43.2 246.7 38.1 246.8 35.3 246.4ZM276.9 246.6C273.2 246.3 270.8 245.4 268.2 243.4C265.2 241.2 263.8 239.0 262.6 235.0L261.9 232.6L261.9 185.5L261.9 138.4L262.7 133.1C264.0 124.7 265.1 120.6 267.8 114.1C270.0 108.7 273.7 102.0 276.2 98.7C280.6 92.8 284.3 89.0 289.5 84.8C295.5 80.0 298.3 78.3 305.9 75.1C313.1 72.0 316.7 70.9 323.0 69.8C326.8 69.2 339.9 69.2 344.0 69.8C351.9 71.1 358.8 73.5 366.5 77.5C373.5 81.3 381.5 88.0 386.2 94.2C387.6 96.1 388.6 97.2 388.9 97.2C389.5 97.3 389.5 97.3 392.6 93.1C400.8 82.0 416.3 72.8 431.4 70.1C451.2 66.6 471.6 71.9 487.4 84.6C493.8 89.8 499.5 96.4 503.7 103.7C509.9 114.2 511.7 119.8 514.0 134.9L514.6 138.6L514.6 185.6L514.6 232.6L514.0 234.7C512.0 240.7 509.3 243.6 503.8 245.6C502.1 246.2 501.5 246.3 498.0 246.4C492.9 246.6 491.1 246.3 488.2 244.8C484.1 242.7 481.3 239.5 479.8 235.1L479.1 233.1L479.0 186.0C478.9 144.6 478.8 138.7 478.5 137.2C478.2 136.4 477.9 134.8 477.6 133.8C476.0 126.4 473.1 120.5 468.9 116.1C462.9 109.7 455.9 105.9 448.5 104.7C445.6 104.3 437.7 104.6 434.9 105.2C426.8 107.1 419.9 111.3 415.4 117.1C411.0 122.7 409.0 127.3 407.3 135.1L406.6 138.4L406.5 185.2L406.4 232.1L405.7 234.6C404.9 237.4 404.1 238.9 402.6 240.7C400.4 243.2 396.2 245.7 393.4 246.2C391.2 246.6 385.5 246.6 383.4 246.1C378.0 245.0 373.6 241.0 371.6 235.4L370.9 233.4L370.8 186.6L370.6 139.9L370.1 136.9C369.3 132.8 368.2 129.0 367.1 126.3C361.2 112.8 348.7 104.4 334.4 104.4C323.6 104.4 314.4 108.5 307.4 116.4C302.9 121.6 300.4 126.6 298.7 134.5C297.5 139.7 297.5 140.2 297.5 187.1C297.5 231.1 297.5 231.7 297.0 233.6C295.5 239.4 291.8 243.5 286.1 245.6C284.7 246.2 279.4 246.9 278.1 246.7C278.0 246.7 277.4 246.6 276.9 246.6ZM1134.4 246.4C1124.8 245.0 1115.2 236.6 1112.4 227.2C1111.1 222.9 1110.8 218.5 1111.4 214.4C1112.9 204.8 1118.0 197.4 1125.7 193.5C1134.3 189.2 1143.2 188.9 1151.5 192.8C1161.6 197.5 1168.2 208.3 1167.7 219.2C1167.2 227.0 1164.6 232.9 1159.3 238.2C1152.4 245.1 1144.1 247.8 1134.4 246.4ZM935.5 246.2C932.8 245.7 927.9 242.6 926.0 240.2C924.8 238.6 923.6 236.1 923.1 233.9C922.6 232.0 922.6 230.0 922.6 187.6C922.7 143.7 922.7 143.3 923.2 138.6C924.6 126.6 927.6 117.3 933.7 106.3C936.9 100.4 943.9 92.0 949.0 87.7C957.6 80.5 965.8 75.8 975.9 72.2C992.8 66.3 1013.5 66.0 1030.9 71.4C1043.7 75.4 1053.7 81.2 1062.6 90.1C1075.7 103.1 1082.2 115.7 1085.4 134.0C1086.4 139.9 1086.4 143.0 1086.4 189.4C1086.3 228.5 1086.3 232.3 1085.9 233.7C1084.3 239.7 1080.7 243.6 1074.6 245.6C1071.8 246.6 1064.9 246.8 1061.7 246.0C1059.0 245.3 1056.6 243.9 1054.1 241.4C1052.0 239.2 1051.1 237.9 1050.0 235.1L1049.4 233.4L1049.2 188.6L1049.1 143.9L1048.4 140.4C1045.9 127.2 1039.3 117.4 1028.0 109.8C1021.5 105.5 1011.7 102.9 1003.0 103.3C990.7 103.9 980.2 108.4 972.3 116.6C965.9 123.3 962.0 131.2 960.2 141.2C959.7 144.1 959.7 145.3 959.5 188.6L959.4 233.1L958.8 234.8C956.7 240.5 953.2 244.1 947.9 245.8C946.4 246.2 945.5 246.3 941.4 246.4C938.8 246.4 936.1 246.4 935.5 246.2ZM816.9 214.0C825.7 213.3 832.6 211.1 840.2 206.2C846.0 202.6 849.3 199.8 853.8 194.5C865.7 180.7 869.9 161.2 864.9 143.3C863.7 139.1 861.8 134.9 858.4 129.2C852.2 118.9 840.3 109.5 828.8 105.9C819.5 102.9 808.7 102.4 800.6 104.5C787.6 107.9 778.1 114.0 770.0 124.1C766.7 128.3 765.3 130.4 763.4 134.4C755.2 151.2 755.9 170.1 765.4 186.9C773.6 201.7 789.4 212.3 805.6 214.0C808.5 214.3 812.9 214.3 816.9 214.0ZM634.4 213.1C648.5 210.1 661.4 201.0 669.4 188.4C674.0 181.0 677.1 171.7 677.8 162.9C678.5 153.6 676.2 142.1 672.1 134.4C666.2 123.0 659.0 115.5 648.4 109.7C639.4 104.7 627.8 102.4 617.3 103.5C603.6 105.0 590.0 112.4 581.4 123.1C572.8 133.8 568.7 145.4 568.7 159.2C568.7 168.1 570.3 175.4 574.1 183.1C577.2 189.3 579.9 193.2 584.6 197.9C590.6 203.9 596.0 207.6 603.2 210.6C610.3 213.4 613.6 214.0 623.9 213.9C630.8 213.8 631.3 213.8 634.4 213.1ZM205.3 144.5C207.0 144.0 207.1 143.0 205.7 137.8C203.4 128.5 197.7 119.7 189.9 113.2C184.8 108.8 181.9 107.0 177.2 105.1C163.0 99.1 147.3 99.3 132.9 105.7C121.8 110.6 111.4 121.0 106.5 132.1C104.6 136.2 104.0 137.8 103.2 140.4C102.4 143.5 102.3 143.6 103.0 144.2C103.5 144.8 103.8 144.8 153.9 144.8C188.0 144.8 204.7 144.7 205.3 144.5Z'),WW=1167.8,WH=249.0;
const doc=document.documentElement;

/* preloader */
const pl=$('#pl'),pc=$('#pc');
let fin=false;const T=[];const at=(ms,f)=>T.push(setTimeout(f,ms));
const big=$('#big'),wds=$$('#wd span');
const fly=()=>{const n=$('nav .logo').getBoundingClientRect(),r=big.getBoundingClientRect();pl.classList.add('s4');
 big.style.transform=`translate(${n.left}px,${n.top}px) scale(${n.width/r.width})`;big.style.left='0';big.style.top='0';};
const finish=e=>{if(fin)return;/* e: skipped by click, so leave time for the logo to appear */const hold=e?700:300;pl.style.background='#E9D85C';pl.style.color='#0A0A0A';fin=true;T.forEach(clearTimeout);pc.textContent='100%';
 wds.forEach(w=>w.classList.remove('on'));pl.classList.add('s2','s3');
 setTimeout(()=>{const r=big.getBoundingClientRect();big.style.transition='none';big.style.left=r.left+'px';big.style.top=r.top+'px';big.style.transform='none';big.style.width=r.width+'px';void big.offsetWidth;big.style.transition='';requestAnimationFrame(()=>{const n=$('nav .logo').getBoundingClientRect();pl.classList.add('s4');big.style.transform=`translate(${n.left-r.left}px,${n.top-r.top}px) scale(${n.width/r.width})`})},hold);
 setTimeout(()=>{doc.classList.add('ready');dispatchEvent(new Event('lm-ready'))},hold+600);
 setTimeout(()=>{doc.classList.add('hand');pl.classList.add('end')},hold+1040);
 setTimeout(()=>pl.remove(),hold+1600)};
if(RM){pl.remove();doc.classList.add('ready','hand')}else{
 scrollTo(0,0);
 wds.forEach((w,i)=>at(120+i*280,()=>{wds.forEach(x=>x.classList.remove('on'));w.classList.add('on');const z=i%2===1;pl.style.background=z?'#E9D85C':'#0A0A0A';pl.style.color=w.style.color=z?'#0A0A0A':'#E9D85C'}));
 at(120+4*280,()=>{wds.forEach(x=>x.classList.remove('on'));pl.style.background='#E9D85C';pl.classList.add('s2')});
 const t0=performance.now();const tick=t=>{if(fin)return;const k=Math.min(1,(t-t0)/2200);pc.textContent=Math.round((1-(1-k)**2)*100)+'%';if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);
 at(2250,()=>finish());pl.addEventListener('click',finish);pl.addEventListener('wheel',e=>e.preventDefault(),{passive:false})}
/* in-page links: short hops scroll natively, long ones go behind the curtain */
const ct0=$('#ct0');let going=false;
const go=async t=>{const y=()=>t?Math.max(0,t.getBoundingClientRect().top+scrollY-70):0,d=Math.abs(y()-scrollY);
 if(RM||!ct0.animate){scrollTo(0,y());return}
 if(d<innerHeight*1.6){scrollTo({top:y(),behavior:'smooth'});return}
 if(going)return;going=true;const from=y()<scrollY?-100:100,o={duration:380,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'};
 ct0.style.visibility='visible';
 try{await ct0.animate([{transform:`translateY(${from}%)`},{transform:'translateY(0)'}],o).finished;
  scrollTo({top:y(),behavior:'instant'});await new Promise(f=>requestAnimationFrame(()=>requestAnimationFrame(f)));
  await ct0.animate([{transform:'translateY(0)'},{transform:`translateY(${-from}%)`}],{...o,duration:460}).finished}
 finally{ct0.style.visibility='';ct0.getAnimations().forEach(a=>a.cancel());going=false}};
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const h=a.getAttribute('href'),t=h==='#top'?null:document.querySelector(h);if(h==='#top'||t){e.preventDefault();go(t)}}));
/* reveal */
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv').forEach(el=>ro.observe(el));
/* marquee with scroll velocity */
const SV=['Marka kimliği','Sosyal medya','Reklam yönetimi','Web tasarım'];
const row=[...SV,'Strateji','Kreatif fikir'].map(s=>`<span>${s}${L}</span>`).join('');
$('#m1').innerHTML=row.repeat(3);$('#m2').innerHTML=row.repeat(3);
let mx1=0,vel=0,lastY=scrollY;

/* physics hero */
const cv=$('#phy'),hero=$('#top');let eng,bodies=[],W0=0,H0=0,heroOn=true;
const initPhy=()=>{
 if(!window.Matter){return}
 const {Engine,Bodies,Composite,Mouse,MouseConstraint,Events,Body}=Matter;
 const dpr=Math.min(2,devicePixelRatio||1),ctx=cv.getContext('2d');
 eng=Engine.create({enableSleeping:true});eng.gravity.y=1.1;
 const LID=2,IN=0xFFFFFFFF;let walls=[],txR=0,lidY=0,tilt=false;const hw=$('.hero .w'),hh=$('.hero h1'),hp=$('.hero p'),hc=$('.hero .cta'),hb=hc.lastElementChild;
 const size=()=>{W0=hero.clientWidth;H0=hero.clientHeight;cv.width=W0*dpr;cv.height=H0*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  Composite.remove(eng.world,walls);const t=400;
  walls=[Bodies.rectangle(W0/2,H0+t/2,W0*3,t,{isStatic:true}),Bodies.rectangle(-t/2,H0/2,t,H0*4,{isStatic:true}),Bodies.rectangle(W0+t/2,H0/2,t,H0*4,{isStatic:true})];
  /* wide screens: invisible block over the text column, so pieces never rest on the copy or buttons */
  const hr=document.createRange();hr.selectNodeContents(hh);const hR=Math.max(...[...hr.getClientRects()].filter(r=>r.width<hh.offsetWidth-1).map(r=>r.right),0);
  txR=W0>=900?Math.max(hR,hw.offsetLeft+Math.max(hp.offsetLeft+hp.offsetWidth,hb.offsetLeft+hb.offsetWidth))+16:0;
  if(txR){const b=hc.offsetTop+hc.offsetHeight+12;walls.push(Bodies.rectangle(txR/2,b/2-500,txR,b+1000,{isStatic:true}))}
  /* once the device can be tilted, a lid keeps the pieces off the copy and the menu; new ones still fall in through it (see IN) */
  lidY=txR?84:hc.offsetTop+hc.offsetHeight+10;
  if(tilt)walls.push(Bodies.rectangle(W0/2,lidY-t/2,W0*3,t,{isStatic:true,collisionFilter:{category:LID}}),Bodies.rectangle(W0/2,-900,W0*3,t,{isStatic:true}));
  Composite.add(eng.world,walls)};
 const slick=b=>{b.friction=.02;b.frictionStatic=.15}; /* tilted pieces should slide, not stick */
 let wake=()=>{};const stir=b=>{Matter.Sleeping.set(b,false);wake()};
 size();
 const u0=Math.max(24,Math.min(W0,1400)/32),top=txR?hh.offsetTop+hh.offsetHeight:hc.offsetTop+hc.offsetHeight;
 /* 88 / 131: approximate pile area in u², for the small and full piece sets */
 const u=u0*Math.max(.65,Math.min(1,Math.sqrt((W0-txR)*(H0-top)*.7/((W0<600?84:126)*u0*u0))));
 /* collision outline of the slice, so pieces rest on the rind and the cut edge */
 const HULL=[[55,0],[182,187],[142,214],[91,223],[51,212],[9,165],[0,108],[16,38]],HC=Matter.Vertices.centre(HULL.map(([x,y])=>({x,y})));
 const mk=(kind,x,y,o={})=>{let b;
  if(kind==='lemon'){const r=u*(o.s||1);const s=r*2.25/LH;b=Bodies.fromVertices(x,y,[HULL.map(([a,c])=>({x:a*s,y:c*s}))],{restitution:.3,friction:.25,density:.002});b.r=r}
  else if(kind==='moon'){const r=u*(o.s||1);b=Bodies.circle(x,y,r,{restitution:.5,friction:.05});b.r=r}
  else{ctx.font=`600 ${Math.round(u*.62)}px "DM Sans",sans-serif`;const tw=o.word?u*3.6:ctx.measureText(o.t).width+u*1.3,th=u*1.35;b=Bodies.rectangle(x,y,tw,th,{chamfer:{radius:th/2},restitution:.35,friction:.1});b.tw=tw;b.th=th;b.t=o.t;b.word=o.word}
  b.kind=kind;b.v=o.v||0;b.collisionFilter.mask=IN&~LID;if(tilt)slick(b);Body.setAngle(b,(Math.random()-.5)*1.2);Composite.add(eng.world,b);bodies.push(b);wake();return b};
 /* short phones get fewer slices, so the pile still has room to slide */
 const nW=W0<600?(H0-top<230?.37:.55):1;
 const items=[];
 SV.forEach(t=>items.push(['chip',{t}]));items.push(['chip',{word:1}]);
 for(let i=0;i<Math.round(11*nW);i++)items.push(['lemon',{s:.9+Math.random()*.9,v:i%4}]);
 for(let i=0;i<Math.round(4*nW);i++)items.push(['moon',{s:.5+Math.random()*.7,v:i%2}]);
 const drop=()=>[...items.sort(()=>Math.random()-.5),['lemon',{s:W0<600?1.9:2.9,v:0}]].forEach(([k,o],i)=>setTimeout(()=>mk(k,(x=>x+Math.random()*(W0*.95-x))(Math.max(W0*.35,txR+u*2)),-80-Math.random()*200,o),RM?0:200+i*90));
 doc.classList.contains('ready')?drop():addEventListener('lm-ready',drop,{once:true});
 if(FINE){const m=Mouse.create(cv);m.pixelRatio=1;const mc=MouseConstraint.create(eng,{mouse:m,constraint:{stiffness:.2,render:{visible:false}}});
  m.element.removeEventListener('mousewheel',m.mousewheel);m.element.removeEventListener('DOMMouseScroll',m.mousewheel);m.element.removeEventListener('wheel',m.mousewheel);Composite.add(eng.world,mc);
  cv.addEventListener('mousemove',e=>{const r=cv.getBoundingClientRect(),p={x:e.clientX-r.left,y:e.clientY-r.top};bodies.forEach(b=>{const dx=b.position.x-p.x,dy=b.position.y-p.y,d=Math.hypot(dx,dy);if(d<u*2.2&&d>1&&!mc.body){stir(b);Body.applyForce(b,b.position,{x:dx/d*.0025*b.mass,y:dy/d*.0025*b.mass})}})})}
 if(FINE){const cu=$('#cur'),cb=$('#clb');cv.addEventListener('mousemove',e=>{const r=cv.getBoundingClientRect(),o=e.buttons||Matter.Query.point(bodies,{x:e.clientX-r.left,y:e.clientY-r.top}).length>0;cv.style.cursor=o?(e.buttons?'grabbing':'grab'):'';cu.classList.toggle('h',!!o);cb.textContent=o?'Sürükle':''})}
 let down=null;cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();Matter.Query.point(bodies,{x:e.clientX-r.left,y:e.clientY-r.top}).forEach(stir)});cv.addEventListener('pointerdown',e=>down={x:e.clientX,y:e.clientY,t:Date.now()});
 cv.addEventListener('pointerup',e=>{if(!down)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(Math.hypot(e.clientX-down.x,e.clientY-down.y)<6&&Date.now()-down.t<400&&!Matter.Query.point(bodies,{x,y}).length){
   if(bodies.length>60){const o=bodies.shift();Composite.remove(eng.world,o)}
   mk(Math.random()<.75?'lemon':'moon',x,y,{s:.8+Math.random(),v:Math.floor(Math.random()*4)});
   bodies.forEach(b=>{const dx=b.position.x-x,dy=b.position.y-y,d=Math.hypot(dx,dy);if(d<u*5&&d>1){stir(b);Body.applyForce(b,b.position,{x:dx/d*.02*b.mass,y:dy/d*.03*b.mass-.01*b.mass})}})}down=null});
 const draw=()=>{ctx.clearRect(0,0,W0,H0);
  for(const b of bodies){const {x,y}=b.position;ctx.save();ctx.translate(x,y);ctx.rotate(b.angle);
   if(b.kind==='lemon'){const s=b.r*2.25/LH;ctx.scale(s,s);ctx.translate(-HC.x,-HC.y);ctx.fillStyle=b.v===3?'#F6F2EA':'#0A0A0A';ctx.fill(LP)}
   else if(b.kind==='moon'){ctx.beginPath();ctx.arc(0,0,b.r,0,7);if(b.v){ctx.lineWidth=2.5;ctx.strokeStyle='#0A0A0A';ctx.stroke()}else{ctx.fillStyle='#0A0A0A';ctx.fill()}}
   else{const w=b.tw,h=b.th;ctx.beginPath();ctx.roundRect(-w/2,-h/2,w,h,h/2);ctx.fillStyle=b.word?'#F6F2EA':'#0A0A0A';ctx.fill();
    if(b.word){const ww=w*.72,s=ww/WW;ctx.save();ctx.translate(-ww/2,-WH*s/2);ctx.scale(s,s);ctx.fillStyle='#0A0A0A';ctx.fill(WP);ctx.restore()}
    else{ctx.fillStyle='#E9D85C';ctx.font=`600 ${Math.round(u*.62)}px "DM Sans",sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(b.t,0,2)}}
   ctx.restore()}};
 /* the loop stops when the hero is off screen or every piece has come to rest, and wake() starts it again */
 const back=b=>{const a=Math.max(txR,0)+u*2;b.collisionFilter.mask=IN&~LID;Body.setPosition(b,{x:a+Math.random()*Math.max(1,W0-a-u*2),y:-u*3});Body.setVelocity(b,{x:0,y:0});stir(b)};
 const keep=()=>{for(const b of bodies){const p=b.position;if(b.collisionFilter.mask!==IN&&b.bounds.min.y>lidY)b.collisionFilter.mask=IN;if(p.x<-60||p.x>W0+60||p.y>H0+60)back(b)}};
 /* gravity eases towards the measured direction step by step, so sensor noise never shows */
 const g={x:0,y:1},ap={x:0,y:1},turn=()=>{eng.gravity.x+=(g.x*1.2-eng.gravity.x)*.18;eng.gravity.y+=(g.y*1.2-eng.gravity.y)*.18};
 const STEP=1000/60;let pT=0,acc=0,live=false;
 const loop=t=>{if(!heroOn||!bodies.some(b=>!b.isSleeping)){live=false;draw();return}
  acc+=Math.max(0,Math.min(50,t-pT));pT=t;let n=0;while(acc>=STEP-1){if(tilt)turn();Engine.update(eng,STEP);acc-=STEP;n++}if(n){if(tilt)keep();draw()}requestAnimationFrame(loop)};
 wake=()=>{if(!live&&heroOn){live=true;pT=performance.now();acc=0;requestAnimationFrame(loop)}};
 new IntersectionObserver(es=>{heroOn=es.at(-1).isIntersecting;wake()}).observe(hero);
 let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(hero.clientWidth===W0&&hero.clientHeight===H0)return;size();bodies.forEach(b=>{stir(b);const p=b.position;if(p.x>W0-10||p.y>H0-10||(txR&&p.x<txR+u&&p.y<lidTx()))back(b);else b.collisionFilter.mask=IN&~LID})},150)});
 const lidTx=()=>hc.offsetTop+hc.offsetHeight+12+u;
 /* tilt: gravity follows the real one. Device axes are fixed to the hardware, so they are turned by the current screen rotation */
 const onTilt=e=>{if(e.beta===null||e.gamma===null||!heroOn)return;
  if(!tilt){tilt=true;size();bodies.forEach(slick)}
  const D=Math.PI/180,B=e.beta*D,C=e.gamma*D,dx=Math.cos(B)*Math.sin(C),dy=-Math.sin(B),A=(typeof orientation==='number'?orientation:screen.orientation?.angle||0)*D,
   sx=dx*Math.cos(A)-dy*Math.sin(A),sy=-(dx*Math.sin(A)+dy*Math.cos(A)),m=Math.hypot(sx,sy);
  if(m<.12)return; /* lying flat: no direction, keep the last one */
  const p=Math.min(1,.45+m*.8)/m;g.x=sx*p;g.y=sy*p;
  /* a hand is never still: only a real change of direction wakes resting pieces */
  if(Math.hypot(g.x-ap.x,g.y-ap.y)>.05){ap.x=g.x;ap.y=g.y;bodies.forEach(stir)}};
 const DO=window.DeviceOrientationEvent,tb=$('#tilt'),listen=()=>addEventListener('deviceorientation',onTilt,{passive:true});
 if(DO&&typeof DO.requestPermission==='function'){
  /* iPhone and iPad ask for permission, and only after a tap; an earlier yes is reused silently */
  const ask=()=>{tb.hidden=true;cv.removeEventListener('click',ask);DO.requestPermission().then(r=>r==='granted'&&listen()).catch(()=>{})};
  DO.requestPermission().then(r=>r==='granted'&&listen()).catch(()=>{if(matchMedia('(any-pointer:coarse)').matches){tb.hidden=false;tb.addEventListener('click',ask);cv.addEventListener('click',ask)}})}
 else if(DO&&!RM)listen();
};
document.fonts?.ready.then(initPhy)||initPhy();

/* moon story */
const st=$('#st'),sh=$('#sh'),lg=$('#lg'),mg=$('#mg'),segs=[...lg.children],txs=$$('#tx p'),bar=$('#bar'),ring=$('#ring');
/* horizontal services */
const hz=$('#hizmetler'),tr=$('#tr');
const setHz=()=>{if(innerWidth<=820){hz.style.removeProperty('--hh');tr.style.transform='';return}const ex=tr.scrollWidth-innerWidth;hz.style.setProperty('--hh',(innerHeight+ex)+'px')};
setHz();addEventListener('resize',setHz);
$('#v2').innerHTML=Array.from({length:9},(_,i)=>`<i style="background:${i%2?'#0A0A0A':'#E9D85C'}"></i>`).join('');
const sStep=d=>{const c=tr.children[0].offsetWidth+20;tr.scrollBy({left:d*c,behavior:RM?'auto':'smooth'})};
$('#pv').addEventListener('click',()=>sStep(-1));$('#nx').addEventListener('click',()=>sStep(1));

/* process tabs */
const P=[
{t:'Keşif',d:'İşini, müşterini ve rakiplerini tanıyoruz. Neyin iyi çalıştığını, neyin değişmesi gerektiğini ve projenin hedefini seninle birlikte netleştiriyoruz.',x:['Tanışma görüşmesi','Marka ve rakip analizi','Hedef ve kapsam']},
{t:'Strateji',d:'Markanın kime, neyi, nasıl söyleyeceğini belirliyoruz. Yön, öncelikler ve takvim onaylandıktan sonra üretime geçiyoruz.',x:['Konumlandırma ve ana mesaj','Ses tonu','Takvim ve yol haritası']},
{t:'Tasarım',d:'Onayladığın strateji; kimliğe, içeriğe, reklama ve web sitesine dönüşüyor. Çalışmaları üretim sürerken görüyor, geri bildirimini zamanında veriyorsun.',x:['Kimlik ve tasarım sistemi','İçerik ve reklam görselleri','Web arayüzü']},
{t:'Yayın',d:'İşi yayına alıyor, sonuçları ölçüyor ve sana raporluyoruz. Neyi sürdüreceğimize, neyi geliştireceğimize bu sonuçlara bakarak karar veriyoruz.',x:['Yayın ve kampanya kurulumu','Ölçüm ve raporlama','Düzenli iyileştirme']}];
let pi=0,pt,fp=0;
$('#tabs').innerHTML=P.map((p,i)=>`<button role="tab" id="t${i}" aria-selected="${!i}" aria-controls="pn">${p.t}</button>`).join('');
const show=(i,user)=>{pi=i;fp=0;$$('#tabs button').forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.style.setProperty('--f',j<i?'100%':'0%')});const p=P[i],pn=$('#pn');pn.innerHTML=`<div><h3>${p.t}</h3><p>${p.d}</p></div><ul>${p.x.map(x=>`<li>${L}${x}</li>`).join('')}</ul>`;pn.classList.remove('fade');void pn.offsetWidth;pn.classList.add('fade');if(user)clearInterval(pt)};
$$('#tabs button').forEach((b,i)=>{b.addEventListener('click',()=>show(i,true));b.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=(i+(e.key==='ArrowRight'?1:3))%4;show(n,true);$('#t'+n).focus()}})});
show(0);
let prOn=false;new IntersectionObserver(es=>prOn=es.at(-1).isIntersecting).observe($('#surec'));
if(!RM){pt=setInterval(()=>{if(!prOn)return;fp+=2;$('#t'+pi).style.setProperty('--f',Math.min(fp,100)+'%');if(fp>=100)show((pi+1)%4)},90)}

/* manifesto */
const mf=$('#mf');const ws=mf.textContent.trim().split(/\s+/);
mf.innerHTML=ws.map(w=>`<span${/^(neden|dikkat|etsin\?|fikri|tasarlar,)$/i.test(w)?' data-y':''}>${w}</span>`).join(' ');
const sp=[...mf.children];

/* case */
const C=[['#E9D85C',42,'Lemon Zest'],['#0A0A0A',42,'Midnight Ink'],['#F6F2EA',10,'Moon Cream'],['#D9C84A',4,'Peel'],['#5C5528',2,'Pith']];
$('#sw').innerHTML=C.map(c=>`<span style="background:${c[0]};--w:${c[1]}" title="${c[2]} ${c[0]}"></span>`).join('');

/* form */
const TM=['Hemen','1 ay içinde','1–3 ay içinde','Esnek'];
$('#svc').innerHTML=[...SV,'Henüz emin değilim'].map((s,i)=>`<label><input type="checkbox" name="svc" value="${s}" id="s${i}"><span>${s}</span></label>`).join('');
$('#tm').innerHTML=TM.map((s,i)=>`<label><input type="radio" name="tm" value="${s}" id="m${i}"${i===3?' checked':''}><span>${s}</span></label>`).join('');
const fm=$('#fm');
const upd=()=>{const v=$$('#svc input:checked').map(x=>x.value);$('#o1').textContent=v.length?v.join(', '):'Henüz seçilmedi';$('#o2').textContent=(fm.querySelector('[name=tm]:checked')||{}).value||'Esnek';$('#o3').textContent=$('#br').value.trim()||'Belirtilmedi';$('#o4').textContent=$('#bg').value.trim()||'Belirtilmedi'};
fm.addEventListener('input',upd);fm.addEventListener('change',upd);
/* validation: messages appear on submit, then clear as each field is fixed */
const CK={svc:()=>$('#svc input:checked')?'':'En az bir hizmet seç. Karar veremediysen “Henüz emin değilim” seçeneğini işaretle.',nm:()=>$('#nm').value.trim()?'':'Adını yaz.',em:()=>{const m=$('#em');return!m.value.trim()?'Sana dönebilmemiz için e-posta adresini yaz.':/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.trim())?'':'E-posta adresi eksik ya da hatalı. Örnek: sen@markan.com'}};
const mark=k=>{const m=CK[k]();$('#e-'+k).textContent=m;if(k!=='svc')$('#'+k).setAttribute('aria-invalid',!!m);return!m};
const recheck=()=>Object.keys(CK).forEach(k=>{if($('#e-'+k).textContent)mark(k)});
fm.addEventListener('input',recheck);
fm.addEventListener('submit',e=>{e.preventDefault();upd();
 const bad=Object.keys(CK).filter(k=>!mark(k));
 if(bad.length){$('#ok').classList.remove('v');(bad[0]==='svc'?$('#svc input'):$('#'+bad[0])).focus();return}
 const body=`Merhaba Lemoon,\n\nHizmetler: ${$('#o1').textContent}\nBaşlangıç: ${$('#o2').textContent}\nMarka: ${$('#o3').textContent}\nBütçe: ${$('#o4').textContent}\n\n${$('#ms').value.trim()}\n\n${$('#nm').value.trim()}\n${$('#em').value.trim()}`;
 const href=`mailto:${EMAIL}?subject=${encodeURIComponent('Teklif talebi: '+($('#br').value.trim()||$('#nm').value.trim()))}&body=${encodeURIComponent(body)}`;
 const ok=$('#ok');ok.textContent='';
 const p=document.createElement('p');p.textContent='Mesajın hazır. Bize ulaşması için e-posta uygulamanda “Gönder”e bas. Uygulama açılmadıysa metni kopyalayıp '+EMAIL+' adresine gönderebilirsin.';
 const a=document.createElement('a');a.href=href;a.textContent='E-postada aç →';a.style.display='inline-block';a.style.marginTop='8px';
 const b=document.createElement('button');b.type='button';b.textContent='Metni kopyala';b.style.marginLeft='12px';
 b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(body);b.textContent='Kopyalandı'}catch(_){b.textContent='Kopyalanamadı'}});
 ok.append(p,a,b);ok.classList.add('v');try{location.href=href}catch(_){}});
try{const d=JSON.parse(localStorage.getItem('lm-form')||'{}');['nm','em','br','bg','ms'].forEach(k=>{if(d[k])$('#'+k).value=d[k]});upd()}catch(_){}
fm.addEventListener('input',()=>{try{localStorage.setItem('lm-form',JSON.stringify({nm:$('#nm').value,em:$('#em').value,br:$('#br').value,bg:$('#bg').value,ms:$('#ms').value}))}catch(_){}});

/* scroll loop */
const nav=$('#nav'),dks=$$('.dk,.mq'),upb=$('#up'),upc=$('#upc'),upl=$('#up .l');
upb.addEventListener('click',()=>go(null));let tk=false;
/* menu: mark the section in view; blocks without their own link count towards the one before */
const NL=$$('#mn a').map(a=>[a,$(a.getAttribute('href'))]),mn=$('#mn'),ind=$('.ind');let navC=null;
/* one highlight slides between the links: to the hovered one, then back to the current section */
const pill=a=>{for(const [x] of NL)x.classList.toggle('hi',x===a);const was=mn.classList.contains('on');mn.classList.toggle('on',!!a);if(!a)return;if(!was)ind.style.transition='opacity .25s';ind.style.width=a.offsetWidth+'px';ind.style.transform=`translateX(${a.parentNode.offsetLeft}px)`;if(!was){void ind.offsetWidth;ind.style.transition=''}};
NL.forEach(([a])=>{if(FINE)a.addEventListener('mouseenter',()=>pill(a));a.addEventListener('focus',()=>a.matches(':focus-visible')&&pill(a))});
mn.addEventListener('mouseleave',()=>pill(navC));mn.addEventListener('focusout',()=>pill(navC));addEventListener('resize',()=>pill(navC));document.fonts?.ready.then(()=>pill(navC));
/* footer: open the matching service, copy the address */
$$('footer [data-k]').forEach(a=>a.addEventListener('click',()=>{$$('#kapsam details')[a.dataset.k].open=true}));
{const b=$('#cpm'),t=b.querySelector('i'),o=t.textContent;let ct;b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(EMAIL);t.textContent='Kopyalandı'}catch(_){t.textContent=EMAIL}clearTimeout(ct);ct=setTimeout(()=>t.textContent=o,2400)})}
const cl=(a,b,v)=>Math.max(a,Math.min(b,v));
/* positions are measured once per layout change; scrolling itself only reads scrollY and writes what changed */
const box=e=>{const r=e.getBoundingClientRect();return{t:r.top+scrollY,h:r.height}};let G;
const measure=()=>{G={vh:innerHeight,max:Math.max(1,doc.scrollHeight-innerHeight),dk:dks.map(box),nl:NL.map(([a,t])=>[a,box(t).t]),st:box(st),hz:box(hz),ex:innerWidth>820?tr.scrollWidth-innerWidth:0,mf:box(mf)}};
const ease=x=>x*x*(3-2*x),was={},ch=(k,v)=>was[k]!==v&&(was[k]=v,true);
const onS=()=>{tk=false;const y=scrollY,vh=G.vh;vel=going?0:vel+(y-lastY);lastY=y;
 if(ch('s',y>20))nav.classList.toggle('s',y>20);
 const dk=G.dk.some(d=>d.t-y<=40&&d.t+d.h-y>40);if(ch('dk',dk))nav.classList.toggle('on-dk',dk);
 {let c=null;for(const [a,t] of G.nl)if(t-y<=vh*.45)c=a;if(c!==navC){navC=c;for(const [a] of NL)a===c?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current');pill(c)}}
 const k=cl(0,1,(y-G.st.t)/(G.st.h-vh));
 if(ch('k',k)){
  /* moon -> crescent -> rind: the final offset (45) and angle (-37deg) are those of the two arcs in the logo icon */
  const off=400-354.7*ease(cl(0,1,k/.52)),rot=ease(cl(0,1,(k-.3)/.32));
  sh.setAttribute('cx',200+off*.7955);sh.setAttribute('cy',200-off*.606);mg.setAttribute('transform',`rotate(${37.3*(1-rot)} 200 200)`);
  /* segments open one after another from the middle of the slice */
  segs.forEach((g,i)=>{const q=cl(0,1,(k-.56-i*.06)/.16),o=1-(1-q)**3;if(ch('g'+i,o))g.setAttribute('transform',`translate(116 106) rotate(${-50*(1-o)}) scale(${o}) translate(-116 -106)`)});
  ring.setAttribute('transform',`rotate(${k*180} 200 200)`);bar.style.transform=`scaleX(${k})`;
  const ti=k<.33?0:k<.72?1:2;if(ch('ti',ti))txs.forEach((p,i)=>p.classList.toggle('on',i===ti))}
 if(G.ex){const x=-cl(0,1,(y-G.hz.t)/(G.hz.h-vh))*G.ex;if(ch('x',x))tr.style.transform=`translateX(${x}px)`}
 const n=Math.round(cl(0,1,(vh*.85-G.mf.t+y)/(G.mf.h+vh*.35))*sp.length);
 if(ch('n',n))sp.forEach((s,i)=>s.classList.toggle(s.dataset.y!==undefined?'y':'l',i<n));
 const up=y>vh*.8;if(ch('up',up))upb.classList.toggle('v',up);
 if(up){const pk=y/G.max;upc.setAttribute('stroke-dashoffset',157*(1-pk));upl.style.transform=`rotate(${pk*720}deg)`}};
const ask=()=>{if(!tk){tk=true;requestAnimationFrame(onS)}},remeasure=()=>{was.x=was.k=null;measure();ask()};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',remeasure);new ResizeObserver(remeasure).observe(document.body);measure();onS();

/* marquee runs only while it is on screen */
const m1=$('#m1'),m2=$('#m2');let mw=0,mT=0,mOn=false;addEventListener('resize',()=>mw=0);
const mloop=t=>{if(!mOn)return;const f=Math.max(0,Math.min(3,(t-mT)*.06));mT=t;vel*=.9**f;const sp2=1+Math.min(14,Math.abs(vel)*.12);mx1-=sp2*f;mw=mw||m1.scrollWidth/3;if(-mx1>mw)mx1+=mw;
 m1.style.transform=`translateX(${mx1}px) skewX(${cl(-12,12,-vel*.08)}deg)`;m2.style.transform=`translateX(${-mw-mx1}px) skewX(${cl(-12,12,vel*.08)}deg)`;requestAnimationFrame(mloop)};
if(!RM)new IntersectionObserver(es=>{const on=es.at(-1).isIntersecting;if(on&&!mOn){mOn=true;vel=0;mT=performance.now();requestAnimationFrame(mloop)}else mOn=on},{rootMargin:'-2px 0px'}).observe(m1.parentNode);

/* mobile menu */
const mb=$('#mb'),menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Menüyü kapat':'Menüyü aç')};
mb.addEventListener('click',()=>{const o=!nav.classList.contains('open');menu(o);if(o)$('#mn a').focus({preventScroll:true})});
nav.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('click',e=>{if(!nav.contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);mb.focus()}});
matchMedia('(max-width:820px)').addEventListener('change',()=>menu(false));

/* cursor, magnet, footer tilt */
if(!RM&&FINE){
 const cur=$('#cur'),clb=$('#clb');let cx=0,cy=0,tx=0,ty=0,cT=performance.now();
 let cOn=false;addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;if(!cOn){cOn=true;cT=performance.now();requestAnimationFrame(loop)}},{passive:true});
 const loop=t=>{const q=1-.8**Math.max(0,Math.min(3,(t-cT)*.06));cT=t;cx+=(tx-cx)*q;cy+=(ty-cy)*q;cur.style.transform=`translate(${cx}px,${cy}px)`;if(Math.abs(tx-cx)+Math.abs(ty-cy)>.2)requestAnimationFrame(loop);else cOn=false};
 document.addEventListener('mouseover',e=>{const t=e.target;let l='';cur.style.opacity=t.closest('nav')?0:1;
  if(t.closest('#phy'))return;if(t.closest('.sc'))l='Kaydır';else if(t.closest('a,button,label')&&!t.closest('nav'))l=(t.closest('[data-c]')||{}).dataset?.c||'Tıkla';
  cur.classList.toggle('h',!!l);clb.textContent=l});
 $$('.mag').forEach(m=>{m.addEventListener('mousemove',e=>{const r=m.getBoundingClientRect();m.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.3}px,${(e.clientY-r.top-r.height/2)*.4}px)`});m.addEventListener('mouseleave',()=>m.style.transform='')});
 const gp=$('#gp'),gw=gp.firstElementChild;
 $('#ft').addEventListener('mousemove',e=>{const r=gp.getBoundingClientRect();gw.style.setProperty('--ry',((e.clientX-(r.left+r.width/2))/r.width*18)+'deg');gw.style.setProperty('--rx',(-(e.clientY-(r.top+r.height/2))/r.height*14)+'deg')});
 $('#ft').addEventListener('mouseleave',()=>{gw.style.setProperty('--rx','0deg');gw.style.setProperty('--ry','0deg')});
}
}
