/* lu-cas.org · interactive dot background for subpages (same world as the homepage: star shell, two orbits, horizon) */
(function(){
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cv=document.createElement("canvas");cv.id="bgdots";cv.setAttribute("aria-hidden","true");
  cv.style.cssText="position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;display:block";
  document.body.insertBefore(cv,document.body.firstChild);
  var ctx=cv.getContext("2d"),W=0,H=0,DPR=1,TAU=Math.PI*2;
  var seed=11;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
  var P=[];/* x,y,z,alpha,size,kind */
  for(var k=0;k<1100;k++){var u=rnd()*2-1,th=rnd()*TAU,cu=Math.sqrt(1-u*u),r=20+rnd()*10;P.push([r*cu*Math.cos(th),r*u*.75,r*cu*Math.sin(th),.2+rnd()*.35,.6+rnd()*1.2,0]);}
  [[0.9,0.35],[3.6,-0.2],[5.3,0.15]].forEach(function(c){for(var j=0;j<420;j++){var g1=(rnd()+rnd()+rnd()-1.5)*.55,g2=(rnd()+rnd()+rnd()-1.5)*.3,r=19+(rnd()-.5)*4,a=c[0]+g1,el=c[1]+g2;P.push([r*Math.cos(el)*Math.sin(a),r*Math.sin(el),r*Math.cos(el)*Math.cos(a),.22+rnd()*.14,.8+rnd()*.7,0]);}});
  var ORN=300;
  function resize(){DPR=Math.min(window.devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);ctx.setTransform(DPR,0,0,DPR,0,0);}
  resize();addEventListener("resize",resize);
  var mx=0,my=0,smx=0,smy=0,px=-9999,py=-9999,rip=[];
  addEventListener("pointermove",function(e){px=e.clientX;py=e.clientY;mx=e.clientX/W*2-1;my=e.clientY/H*2-1;},{passive:true});
  addEventListener("pointerdown",function(e){if(reduce)return;rip.push({x:e.clientX,y:e.clientY,t:performance.now()});if(rip.length>4)rip.shift();},{passive:true});
  addEventListener("pointerleave",function(){px=py=-9999;});
  var NB=12,bx=[],by=[],bs=[],bc=new Int32Array(NB);for(var b=0;b<NB;b++){bx.push(new Float32Array(4000));by.push(new Float32Array(4000));bs.push(new Float32Array(4000));}
  function add(al,x,y,s){if(al<.03)return;var i=Math.min(NB-1,Math.floor(al*NB)),j=bc[i]++;if(j>=4000){bc[i]--;return;}bx[i][j]=x;by[i][j]=y;bs[i][j]=s;}
  var t0=performance.now(),run=true;
  function frame(now){if(!run)return;requestAnimationFrame(frame);
    var t=(now-t0)/1000*(reduce?.15:1);smx+=(mx-smx)*.04;smy+=(my-smy)*.04;
    var sc=(window.scrollY||0)/Math.max(1,(document.documentElement.scrollHeight-H));
    var yaw=t*.012+smx*.35,pit=.12+smy*.12-sc*.18,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
    var F=Math.min(W,H*1.4)*.62,CX=W/2,CY=H*.55,CAMZ=15;
    ctx.clearRect(0,0,W,H);for(var q=0;q<NB;q++)bc[q]=0;
    function proj(x,y,z,al,s,push){var x1=x*cy-z*sy,z1=x*sy+z*cy,y1=y*cp-z1*sp,z2=y*sp+z1*cp+CAMZ;if(z2<.5)return;
      var X=CX+x1*F/z2,Y=CY-y1*F/z2;if(X<-10||X>W+10||Y<-10||Y>H+10)return;
      if(push){var dx=X-px,dy=Y-py,d=Math.sqrt(dx*dx+dy*dy)+.001;if(d<120){var f=1-d/120;f=f*f*26;X+=dx/d*f;Y+=dy/d*f;al*=1+(1-d/120)*.8;}}
      add(al,X,Y,s*(.5+9/z2));}
    for(var i=0;i<P.length;i++){var p=P[i];proj(p[0],p[1],p[2],p[3]+.08*Math.sin(t*.3+i*1.7),p[4]*.55,false);}
    for(var o=0;o<2;o++){var rad=o?9.5:7.4,tl=o?-.32:.22,ct=Math.cos(tl),st=Math.sin(tl),spn=(o?-1:1)*t*.02,y0=o?.8:-.3;
      for(var n=0;n<ORN;n++){var a=n/ORN*TAU+spn,x=rad*Math.sin(a),z=rad*Math.cos(a);proj(x,y0*ct-z*st,y0*st+z*ct,(n%16<2)?.75:.42,.95,true);}}
    for(var h=0;h<240;h++){if(h%6>=3)continue;var a2=h/240*TAU;proj(15*Math.sin(a2),-1.3,15*Math.cos(a2),.3,.8,true);}
    for(var r=rip.length-1;r>=0;r--){var R=rip[r],k2=(now-R.t)/1400;if(k2>1){rip.splice(r,1);continue;}var rr=12+k2*220,al2=(1-k2)*.8;
      for(var m=0;m<56;m++){var a3=m/56*TAU;add(al2,R.x+rr*Math.cos(a3),R.y+rr*Math.sin(a3),1.6);}}
    for(var b2=0;b2<NB;b2++){var c=bc[b2];if(!c)continue;ctx.fillStyle="rgba(242,242,242,"+((b2+.6)/NB).toFixed(3)+")";ctx.beginPath();var X2=bx[b2],Y2=by[b2],S2=bs[b2];for(var z=0;z<c;z++){var s2=S2[z];ctx.rect(X2[z]-s2/2,Y2[z]-s2/2,s2,s2);}ctx.fill();}
  }
  document.addEventListener("visibilitychange",function(){if(document.hidden)run=false;else if(!run){run=true;requestAnimationFrame(frame);}});
  requestAnimationFrame(frame);
})();
