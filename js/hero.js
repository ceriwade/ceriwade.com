/* Hero background: the foliage sways slowly, the light breathes in and out, and every so often
   a shimmer passes across it, like light catching the surface of a photograph.
   Decorative only. The plain image stays in place without WebGL or when reduced motion is on,
   and the animation stops while the hero is off screen. */
(()=>{
  const SWAY=1, SHIMMER=.45, SPEED=1; // 1 is full strength, 0 turns it off
  const hero=document.getElementById('hero'),cv=document.getElementById('mist'),calm=matchMedia('(prefers-reduced-motion:reduce)');
  const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs=`precision highp float;
    uniform sampler2D img;uniform vec2 res,size;uniform float t,sway,shimmer;
    float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
    float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+17.;a*=.5;}return v;}
    void main(){
      vec2 uv=gl_FragCoord.xy/res;
      float ra=res.x/res.y,ia=size.x/size.y;
      vec2 k=ra>ia?vec2(1.,ia/ra):vec2(ra/ia,1.);
      vec2 q=(uv-.5)*k*.96+.5;
      vec2 w=vec2(q.x*ia,q.y);
      vec2 d=vec2(noise(w*2.2+vec2(t*.22,t*.1)),noise(w*2.2+vec2(9.-t*.15,4.+t*.18)))-.5;
      vec3 c=texture2D(img,q+d*.045*sway).rgb;
      float breath=pow(.5+.5*sin(t*.8-1.2),2.)*shimmer;
      float haze=fbm(w*1.6+vec2(t*.09,-t*.03)+1.4*fbm(w*1.3-t*.05));
      float luma=dot(c,vec3(.3,.6,.1));
      // same colour and strength as the #experience background in the CSS
      float down=1.-uv.y;
      c=mix(c,mix(vec3(13.,23.,11.),vec3(12.,20.,10.),down)/255.,mix(.84,.89,down));
      c*=mix(.88,1.12,smoothstep(.3,.75,haze))*(1.+.3*breath);
      float sweep=mod(t+1.,11.)/5.*2.4-.5;
      float across=uv.x*.8+uv.y*.35+(haze-.5)*.55;
      float band=exp(-pow((across-sweep)/.17,2.))*shimmer;
      float grain=.45+.55*noise(w*vec2(90.,70.)+t*.6);
      c+=vec3(.28,.39,.21)*band*grain*(.14+.42*smoothstep(.45,.8,luma));
      gl_FragColor=vec4(c,1.);
    }`;
  let gl,u={},frame=0,last=0,time=0,seen=true,ready=false;
  const size=()=>{
    const d=Math.min(devicePixelRatio||1,1.5),w=Math.round(hero.clientWidth*d),h=Math.round(hero.clientHeight*d);
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h);}
  };
  const draw=now=>{
    frame=requestAnimationFrame(draw);
    if(now-last<32)return;
    time+=Math.min(now-last,100)/1000*SPEED;last=now;
    size();
    gl.uniform2f(u.res,cv.width,cv.height);gl.uniform1f(u.t,time);
    gl.drawArrays(gl.TRIANGLES,0,3);
    cv.classList.add('on');
  };
  const update=()=>{
    cancelAnimationFrame(frame);
    if(calm.matches)cv.classList.remove('on');
    else if(ready&&seen)frame=requestAnimationFrame(draw);
  };
  const start=image=>{
    gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});
    if(!gl)return;
    const prog=gl.createProgram();
    for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
      const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);gl.attachShader(prog,sh);
    }
    gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const a=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,image);
    for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    for(const k of ['res','size','t','sway','shimmer'])u[k]=gl.getUniformLocation(prog,k);
    gl.uniform2f(u.size,image.naturalWidth,image.naturalHeight);
    gl.uniform1f(u.sway,SWAY);gl.uniform1f(u.shimmer,SHIMMER);
    ready=true;update();
  };
  cv.addEventListener('webglcontextlost',()=>{ready=false;update();cv.classList.remove('on');});
  calm.addEventListener('change',update);
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;update();}).observe(hero);
  const image=new Image();
  image.onload=()=>{try{start(image);}catch(err){}};
  image.src='images/hero-foliage.jpg';
})();
