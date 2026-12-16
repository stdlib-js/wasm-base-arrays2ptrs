"use strict";var p=function(i,t){return function(){try{return t||i((t={exports:{}}).exports,t),t.exports}catch(a){throw (t=0, a)}};};var o=p(function(T,f){
var y=require('@stdlib/object-assign/dist'),l=require('@stdlib/ndarray-base-bytes-per-element/dist'),u=require('@stdlib/strided-base-write-dataview/dist').ndarray;function v(i,t){var a,E,r,e,n,s;for(E=[],n=0,s=0;s<t.length;s++)e=t[s],r=y({},e),r.BYTES_PER_ELEMENT=l(e.wdtype),e.length<=0?r.nbytes=0:e.stride===0?r.nbytes=r.BYTES_PER_ELEMENT:r.nbytes=e.length*r.BYTES_PER_ELEMENT,i.isView(e.data)?(r.ptr=e.data.byteOffset,r.copy=!1):(r.ptr=-1,r.copy=!0,n+=r.nbytes),E.push(r);for(n>0&&i.realloc(n),a=0,s=0;s<E.length;s++)e=E[s],e.copy&&(e.length>0&&u(e.stride===0?1:e.length,e.data,e.stride,e.offset,i.view,e.BYTES_PER_ELEMENT,a,!0),e.ptr=a,e.stride=e.stride===0?0:1,e.offset=0,a+=e.nbytes);return E}f.exports=v
});var d=o();module.exports=d;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
