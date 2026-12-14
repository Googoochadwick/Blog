import{n as e,t}from"./Parallax.astro_astro_type_script_index_0_lang.CZ6G3y34.js";var n=`
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`,r=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D colour;
uniform sampler2D nearness;
uniform vec2 resolution, fitScale, fitOffset, shift;
uniform float zoom, focus;
uniform bool depthView;
void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  uv.y = 1.0 - uv.y;
  vec2 image = uv * fitScale + fitOffset;
  if (any(lessThan(image, vec2(0.0))) || any(greaterThan(image, vec2(1.0)))) {
    gl_FragColor = vec4(0.0);
    return;
  }
  vec2 centre = (image - 0.5) * zoom + 0.5;
  vec2 source = centre;
  if (any(notEqual(shift, vec2(0.0)))) {
    vec2 previous = centre - shift * (1.0 - focus);
    float previousGap = texture2D(nearness, previous).r - 1.0;
    for (int i = 1; i <= 12; i++) {
      float layer = 1.0 - float(i) / 12.0;
      vec2 candidate = centre - shift * (layer - focus);
      float gap = texture2D(nearness, candidate).r - layer;
      if (gap >= 0.0) {
        float fraction = -previousGap / max(gap - previousGap, 0.00001);
        source = mix(previous, candidate, fraction);
        break;
      }
      previous = candidate;
      previousGap = gap;
    }
  }
  gl_FragColor = depthView ? vec4(vec3(texture2D(nearness, source).r), 1.0) : texture2D(colour, source);
}`;function i(i){let a=i.getContext(`webgl`,{alpha:!0,antialias:!1,depth:!1,premultipliedAlpha:!1});if(!a)throw Error(`No WebGL context is available.`);let o=a.createProgram(),s=a.createBuffer(),c=a.createTexture(),l=a.createTexture(),u=()=>{a.isContextLost()||(a.useProgram(null),a.deleteProgram(o),a.deleteBuffer(s),a.deleteTexture(c),a.deleteTexture(l),a.getExtension(`WEBGL_lose_context`)?.loseContext())};try{if(!o||!s||!c||!l)throw Error(`Could not allocate WebGL resources.`);for(let[e,t]of[[a.VERTEX_SHADER,n],[a.FRAGMENT_SHADER,r]]){let n=a.createShader(e);if(!n)throw Error(`Could not allocate a WebGL shader.`);a.shaderSource(n,t),a.compileShader(n),a.attachShader(o,n),a.deleteShader(n)}if(a.linkProgram(o),!a.getProgramParameter(o,a.LINK_STATUS))throw Error(a.getProgramInfoLog(o)||`Could not link the WebGL parallax program.`);a.useProgram(o),a.bindBuffer(a.ARRAY_BUFFER,s),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);let d=a.getAttribLocation(o,`position`);a.enableVertexAttribArray(d),a.vertexAttribPointer(d,2,a.FLOAT,!1,0,0),a.pixelStorei(a.UNPACK_ALIGNMENT,1);for(let[e,t,n]of[[0,`colour`,c],[1,`nearness`,l]])a.activeTexture(a.TEXTURE0+e),a.bindTexture(a.TEXTURE_2D,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.uniform1i(a.getUniformLocation(o,t),e);let f=e=>a.getUniformLocation(o,e),p=f(`resolution`),m=f(`fitScale`),h=f(`fitOffset`),g=f(`shift`),_=f(`zoom`),v=f(`focus`),y=f(`depthView`),b=1;return{setDepth(t){let[n,r]=t.colourSize,i=e(t.nearness,...t.depthSize);if(a.activeTexture(a.TEXTURE0),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,n,r,0,a.RGBA,a.UNSIGNED_BYTE,t.rgba),a.activeTexture(a.TEXTURE1),a.texImage2D(a.TEXTURE_2D,0,a.LUMINANCE,i.width,i.height,0,a.LUMINANCE,a.UNSIGNED_BYTE,i.data),a.getError()!==a.NO_ERROR||a.isContextLost())throw Error(`Could not upload the photo and depth map to WebGL.`);b=n/r},resize([e,t]){let n=Math.min(2,Math.max(1,window.devicePixelRatio)),r=Math.max(1,Math.round(e*n)),o=Math.max(1,Math.round(t*n));i.width!==r&&(i.width=r),i.height!==o&&(i.height=o),a.viewport(0,0,a.drawingBufferWidth,a.drawingBufferHeight),a.uniform2f(p,a.drawingBufferWidth,a.drawingBufferHeight)},draw(e){if(a.isContextLost())throw Error(`The WebGL context was lost.`);let{fit:n,pointer:[r,i],strength:o}=e;a.uniform2f(m,...n.scale),a.uniform2f(h,...n.offset),a.uniform2f(g,-r*o/b,-i*o),a.uniform1f(_,t(e.zoom??`auto`,e.pointer,o,e.focus,b)),a.uniform1f(v,e.focus),a.uniform1i(y,Number(e.depthView)),a.drawArrays(a.TRIANGLES,0,3)},dispose:u}}catch(e){throw u(),e}}export{i as createWebGLRenderer};