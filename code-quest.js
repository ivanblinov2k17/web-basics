/*! CodeMirror 5.65.21 — Copyright (C) 2017 Marijn Haverbeke and others — MIT License — https://codemirror.net/ */
/**
 * Minified by jsDelivr using Terser v5.39.0.
 * Original file: /npm/codemirror@5.65.21/lib/codemirror.js
 *
 * Do NOT use SRI with dynamically generated files! More information: https://www.jsdelivr.com/using-sri-with-dynamic-files
 */
!function(e,t){"object"==typeof exports&&"undefined"!=typeof module?module.exports=t():"function"==typeof define&&define.amd?define(t):(e=e||self).CodeMirror=t()}(this,(function(){"use strict";var e=navigator.userAgent,t=navigator.platform,r=/gecko\/\d/i.test(e),n=/MSIE \d/.test(e),i=/Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(e),o=/Edge\/(\d+)/.exec(e),l=n||i||o,s=l&&(n?document.documentMode||6:+(o||i)[1]),a=!o&&/WebKit\//.test(e),u=a&&/Qt\/\d+\.\d+/.test(e),c=!o&&/Chrome\/(\d+)/.exec(e),h=c&&+c[1],f=/Opera\//.test(e),d=/Apple Computer/.test(navigator.vendor),p=/Mac OS X 1\d\D([8-9]|\d\d)\D/.test(e),g=/PhantomJS/.test(e),v=d&&(/Mobile\/\w+/.test(e)||navigator.maxTouchPoints>2),m=/Android/.test(e),y=v||m||/webOS|BlackBerry|Opera Mini|Opera Mobi|IEMobile/i.test(e),b=v||/Mac/.test(t),w=/\bCrOS\b/.test(e),x=/win/i.test(t),C=f&&e.match(/Version\/(\d*\.\d*)/);C&&(C=Number(C[1])),C&&C>=15&&(f=!1,a=!0);var S=b&&(u||f&&(null==C||C<12.11)),L=r||l&&s>=9;function k(e){return new RegExp("(^|\\s)"+e+"(?:$|\\s)\\s*")}var T,M=function(e,t){var r=e.className,n=k(t).exec(r);if(n){var i=r.slice(n.index+n[0].length);e.className=r.slice(0,n.index)+(i?n[1]+i:"")}};function N(e){for(var t=e.childNodes.length;t>0;--t)e.removeChild(e.firstChild);return e}function O(e,t){return N(e).appendChild(t)}function A(e,t,r,n){var i=document.createElement(e);if(r&&(i.className=r),n&&(i.style.cssText=n),"string"==typeof t)i.appendChild(document.createTextNode(t));else if(t)for(var o=0;o<t.length;++o)i.appendChild(t[o]);return i}function D(e,t,r,n){var i=A(e,t,r,n);return i.setAttribute("role","presentation"),i}function W(e,t){if(3==t.nodeType&&(t=t.parentNode),e.contains)return e.contains(t);do{if(11==t.nodeType&&(t=t.host),t==e)return!0}while(t=t.parentNode)}function H(e){var t,r=e.ownerDocument||e;try{t=e.activeElement}catch(e){t=r.body||null}for(;t&&t.shadowRoot&&t.shadowRoot.activeElement;)t=t.shadowRoot.activeElement;return t}function F(e,t){var r=e.className;k(t).test(r)||(e.className+=(r?" ":"")+t)}function P(e,t){for(var r=e.split(" "),n=0;n<r.length;n++)r[n]&&!k(r[n]).test(t)&&(t+=" "+r[n]);return t}T=document.createRange?function(e,t,r,n){var i=document.createRange();return i.setEnd(n||e,r),i.setStart(e,t),i}:function(e,t,r){var n=document.body.createTextRange();try{n.moveToElementText(e.parentNode)}catch(e){return n}return n.collapse(!0),n.moveEnd("character",r),n.moveStart("character",t),n};var E=function(e){e.select()};function R(e){return e.display.wrapper.ownerDocument}function z(e){return I(e.display.wrapper)}function I(e){return e.getRootNode?e.getRootNode():e.ownerDocument}function B(e){return R(e).defaultView}function G(e){var t=Array.prototype.slice.call(arguments,1);return function(){return e.apply(null,t)}}function U(e,t,r){for(var n in t||(t={}),e)!Object.prototype.hasOwnProperty.call(e,n)||!1===r&&Object.prototype.hasOwnProperty.call(t,n)||(t[n]=e[n]);return t}function V(e,t,r,n,i){null==t&&-1==(t=e.search(/[^\s\u00a0]/))&&(t=e.length);for(var o=n||0,l=i||0;;){var s=e.indexOf("\t",o);if(s<0||s>=t)return l+(t-o);l+=s-o,l+=r-l%r,o=s+1}}v?E=function(e){e.selectionStart=0,e.selectionEnd=e.value.length}:l&&(E=function(e){try{e.select()}catch(e){}});var K=function(){this.id=null,this.f=null,this.time=0,this.handler=G(this.onTimeout,this)};function j(e,t){for(var r=0;r<e.length;++r)if(e[r]==t)return r;return-1}K.prototype.onTimeout=function(e){e.id=0,e.time<=+new Date?e.f():setTimeout(e.handler,e.time-+new Date)},K.prototype.set=function(e,t){this.f=t;var r=+new Date+e;(!this.id||r<this.time)&&(clearTimeout(this.id),this.id=setTimeout(this.handler,e),this.time=r)};var X={toString:function(){return"CodeMirror.Pass"}},Y={scroll:!1},$={origin:"*mouse"},_={origin:"+move"};function q(e,t,r){for(var n=0,i=0;;){var o=e.indexOf("\t",n);-1==o&&(o=e.length);var l=o-n;if(o==e.length||i+l>=t)return n+Math.min(l,t-i);if(i+=o-n,n=o+1,(i+=r-i%r)>=t)return n}}var Z=[""];function Q(e){for(;Z.length<=e;)Z.push(J(Z)+" ");return Z[e]}function J(e){return e[e.length-1]}function ee(e,t){for(var r=[],n=0;n<e.length;n++)r[n]=t(e[n],n);return r}function te(){}function re(e,t){var r;return Object.create?r=Object.create(e):(te.prototype=e,r=new te),t&&U(t,r),r}var ne=/[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;function ie(e){return/\w/.test(e)||e>""&&(e.toUpperCase()!=e.toLowerCase()||ne.test(e))}function oe(e,t){return t?!!(t.source.indexOf("\\w")>-1&&ie(e))||t.test(e):ie(e)}function le(e){for(var t in e)if(e.hasOwnProperty(t)&&e[t])return!1;return!0}var se=/[\u0300-\u036f\u0483-\u0489\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7\u0610-\u061a\u064b-\u065e\u0670\u06d6-\u06dc\u06de-\u06e4\u06e7\u06e8\u06ea-\u06ed\u0711\u0730-\u074a\u07a6-\u07b0\u07eb-\u07f3\u0816-\u0819\u081b-\u0823\u0825-\u0827\u0829-\u082d\u0900-\u0902\u093c\u0941-\u0948\u094d\u0951-\u0955\u0962\u0963\u0981\u09bc\u09be\u09c1-\u09c4\u09cd\u09d7\u09e2\u09e3\u0a01\u0a02\u0a3c\u0a41\u0a42\u0a47\u0a48\u0a4b-\u0a4d\u0a51\u0a70\u0a71\u0a75\u0a81\u0a82\u0abc\u0ac1-\u0ac5\u0ac7\u0ac8\u0acd\u0ae2\u0ae3\u0b01\u0b3c\u0b3e\u0b3f\u0b41-\u0b44\u0b4d\u0b56\u0b57\u0b62\u0b63\u0b82\u0bbe\u0bc0\u0bcd\u0bd7\u0c3e-\u0c40\u0c46-\u0c48\u0c4a-\u0c4d\u0c55\u0c56\u0c62\u0c63\u0cbc\u0cbf\u0cc2\u0cc6\u0ccc\u0ccd\u0cd5\u0cd6\u0ce2\u0ce3\u0d3e\u0d41-\u0d44\u0d4d\u0d57\u0d62\u0d63\u0dca\u0dcf\u0dd2-\u0dd4\u0dd6\u0ddf\u0e31\u0e34-\u0e3a\u0e47-\u0e4e\u0eb1\u0eb4-\u0eb9\u0ebb\u0ebc\u0ec8-\u0ecd\u0f18\u0f19\u0f35\u0f37\u0f39\u0f71-\u0f7e\u0f80-\u0f84\u0f86\u0f87\u0f90-\u0f97\u0f99-\u0fbc\u0fc6\u102d-\u1030\u1032-\u1037\u1039\u103a\u103d\u103e\u1058\u1059\u105e-\u1060\u1071-\u1074\u1082\u1085\u1086\u108d\u109d\u135f\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17b7-\u17bd\u17c6\u17c9-\u17d3\u17dd\u180b-\u180d\u18a9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193b\u1a17\u1a18\u1a56\u1a58-\u1a5e\u1a60\u1a62\u1a65-\u1a6c\u1a73-\u1a7c\u1a7f\u1b00-\u1b03\u1b34\u1b36-\u1b3a\u1b3c\u1b42\u1b6b-\u1b73\u1b80\u1b81\u1ba2-\u1ba5\u1ba8\u1ba9\u1c2c-\u1c33\u1c36\u1c37\u1cd0-\u1cd2\u1cd4-\u1ce0\u1ce2-\u1ce8\u1ced\u1dc0-\u1de6\u1dfd-\u1dff\u200c\u200d\u20d0-\u20f0\u2cef-\u2cf1\u2de0-\u2dff\u302a-\u302f\u3099\u309a\ua66f-\ua672\ua67c\ua67d\ua6f0\ua6f1\ua802\ua806\ua80b\ua825\ua826\ua8c4\ua8e0-\ua8f1\ua926-\ua92d\ua947-\ua951\ua980-\ua982\ua9b3\ua9b6-\ua9b9\ua9bc\uaa29-\uaa2e\uaa31\uaa32\uaa35\uaa36\uaa43\uaa4c\uaab0\uaab2-\uaab4\uaab7\uaab8\uaabe\uaabf\uaac1\uabe5\uabe8\uabed\udc00-\udfff\ufb1e\ufe00-\ufe0f\ufe20-\ufe26\uff9e\uff9f]/;function ae(e){return e.charCodeAt(0)>=768&&se.test(e)}function ue(e,t,r){for(;(r<0?t>0:t<e.length)&&ae(e.charAt(t));)t+=r;return t}function ce(e,t,r){for(var n=t>r?-1:1;;){if(t==r)return t;var i=(t+r)/2,o=n<0?Math.ceil(i):Math.floor(i);if(o==t)return e(o)?t:r;e(o)?r=o:t=o+n}}var he=null;function fe(e,t,r){var n;he=null;for(var i=0;i<e.length;++i){var o=e[i];if(o.from<t&&o.to>t)return i;o.to==t&&(o.from!=o.to&&"before"==r?n=i:he=i),o.from==t&&(o.from!=o.to&&"before"!=r?n=i:he=i)}return null!=n?n:he}var de=function(){var e=/[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/,t=/[stwN]/,r=/[LRr]/,n=/[Lb1n]/,i=/[1n]/;function o(e,t,r){this.level=e,this.from=t,this.to=r}return function(l,s){var a="ltr"==s?"L":"R";if(0==l.length||"ltr"==s&&!e.test(l))return!1;for(var u,c=l.length,h=[],f=0;f<c;++f)h.push((u=l.charCodeAt(f))<=247?"bbbbbbbbbtstwsbbbbbbbbbbbbbbssstwNN%%%NNNNNN,N,N1111111111NNNNNNNLLLLLLLLLLLLLLLLLLLLLLLLLLNNNNNNLLLLLLLLLLLLLLLLLLLLLLLLLLNNNNbbbbbbsbbbbbbbbbbbbbbbbbbbbbbbbbb,N%%%%NNNNLNNNNN%%11NLNNN1LNNNNNLLLLLLLLLLLLLLLLLLLLLLLNLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLN".charAt(u):1424<=u&&u<=1524?"R":1536<=u&&u<=1785?"nnnnnnNNr%%r,rNNmmmmmmmmmmmrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrmmmmmmmmmmmmmmmmmmmmmnnnnnnnnnn%nnrrrmrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrmmmmmmmnNmmmmmmrrmmNmmmmrr1111111111".charAt(u-1536):1774<=u&&u<=2220?"r":8192<=u&&u<=8203?"w":8204==u?"b":"L");for(var d=0,p=a;d<c;++d){var g=h[d];"m"==g?h[d]=p:p=g}for(var v=0,m=a;v<c;++v){var y=h[v];"1"==y&&"r"==m?h[v]="n":r.test(y)&&(m=y,"r"==y&&(h[v]="R"))}for(var b=1,w=h[0];b<c-1;++b){var x=h[b];"+"==x&&"1"==w&&"1"==h[b+1]?h[b]="1":","!=x||w!=h[b+1]||"1"!=w&&"n"!=w||(h[b]=w),w=x}for(var C=0;C<c;++C){var S=h[C];if(","==S)h[C]="N";else if("%"==S){var L=void 0;for(L=C+1;L<c&&"%"==h[L];++L);for(var k=C&&"!"==h[C-1]||L<c&&"1"==h[L]?"1":"N",T=C;T<L;++T)h[T]=k;C=L-1}}for(var M=0,N=a;M<c;++M){var O=h[M];"L"==N&&"1"==O?h[M]="L":r.test(O)&&(N=O)}for(var A=0;A<c;++A)if(t.test(h[A])){var D=void 0;for(D=A+1;D<c&&t.test(h[D]);++D);for(var W="L"==(A?h[A-1]:a),H=W==("L"==(D<c?h[D]:a))?W?"L":"R":a,F=A;F<D;++F)h[F]=H;A=D-1}for(var P,E=[],R=0;R<c;)if(n.test(h[R])){var z=R;for(++R;R<c&&n.test(h[R]);++R);E.push(new o(0,z,R))}else{var I=R,B=E.length,G="rtl"==s?1:0;for(++R;R<c&&"L"!=h[R];++R);for(var U=I;U<R;)if(i.test(h[U])){I<U&&(E.splice(B,0,new o(1,I,U)),B+=G);var V=U;for(++U;U<R&&i.test(h[U]);++U);E.splice(B,0,new o(2,V,U)),B+=G,I=U}else++U;I<R&&E.splice(B,0,new o(1,I,R))}return"ltr"==s&&(1==E[0].level&&(P=l.match(/^\s+/))&&(E[0].from=P[0].length,E.unshift(new o(0,0,P[0].length))),1==J(E).level&&(P=l.match(/\s+$/))&&(J(E).to-=P[0].length,E.push(new o(0,c-P[0].length,c)))),"rtl"==s?E.reverse():E}}();function pe(e,t){var r=e.order;return null==r&&(r=e.order=de(e.text,t)),r}var ge=[],ve=function(e,t,r){if(e.addEventListener)e.addEventListener(t,r,!1);else if(e.attachEvent)e.attachEvent("on"+t,r);else{var n=e._handlers||(e._handlers={});n[t]=(n[t]||ge).concat(r)}};function me(e,t){return e._handlers&&e._handlers[t]||ge}function ye(e,t,r){if(e.removeEventListener)e.removeEventListener(t,r,!1);else if(e.detachEvent)e.detachEvent("on"+t,r);else{var n=e._handlers,i=n&&n[t];if(i){var o=j(i,r);o>-1&&(n[t]=i.slice(0,o).concat(i.slice(o+1)))}}}function be(e,t){var r=me(e,t);if(r.length)for(var n=Array.prototype.slice.call(arguments,2),i=0;i<r.length;++i)r[i].apply(null,n)}function we(e,t,r){return"string"==typeof t&&(t={type:t,preventDefault:function(){this.defaultPrevented=!0}}),be(e,r||t.type,e,t),Te(t)||t.codemirrorIgnore}function xe(e){var t=e._handlers&&e._handlers.cursorActivity;if(t)for(var r=e.curOp.cursorActivityHandlers||(e.curOp.cursorActivityHandlers=[]),n=0;n<t.length;++n)-1==j(r,t[n])&&r.push(t[n])}function Ce(e,t){return me(e,t).length>0}function Se(e){e.prototype.on=function(e,t){ve(this,e,t)},e.prototype.off=function(e,t){ye(this,e,t)}}function Le(e){e.preventDefault?e.preventDefault():e.returnValue=!1}function ke(e){e.stopPropagation?e.stopPropagation():e.cancelBubble=!0}function Te(e){return null!=e.defaultPrevented?e.defaultPrevented:0==e.returnValue}function Me(e){Le(e),ke(e)}function Ne(e){return e.target||e.srcElement}function Oe(e){var t=e.which;return null==t&&(1&e.button?t=1:2&e.button?t=3:4&e.button&&(t=2)),b&&e.ctrlKey&&1==t&&(t=3),t}var Ae,De,We=function(){if(l&&s<9)return!1;var e=A("div");return"draggable"in e||"dragDrop"in e}();function He(e){if(null==Ae){var t=A("span","​");O(e,A("span",[t,document.createTextNode("x")])),0!=e.firstChild.offsetHeight&&(Ae=t.offsetWidth<=1&&t.offsetHeight>2&&!(l&&s<8))}var r=Ae?A("span","​"):A("span"," ",null,"display: inline-block; width: 1px; margin-right: -1px");return r.setAttribute("cm-text",""),r}function Fe(e){if(null!=De)return De;var t=O(e,document.createTextNode("AخA")),r=T(t,0,1).getBoundingClientRect(),n=T(t,1,2).getBoundingClientRect();return N(e),!(!r||r.left==r.right)&&(De=n.right-r.right<3)}var Pe,Ee=3!="\n\nb".split(/\n/).length?function(e){for(var t=0,r=[],n=e.length;t<=n;){var i=e.indexOf("\n",t);-1==i&&(i=e.length);var o=e.slice(t,"\r"==e.charAt(i-1)?i-1:i),l=o.indexOf("\r");-1!=l?(r.push(o.slice(0,l)),t+=l+1):(r.push(o),t=i+1)}return r}:function(e){return e.split(/\r\n?|\n/)},Re=window.getSelection?function(e){try{return e.selectionStart!=e.selectionEnd}catch(e){return!1}}:function(e){var t;try{t=e.ownerDocument.selection.createRange()}catch(e){}return!(!t||t.parentElement()!=e)&&0!=t.compareEndPoints("StartToEnd",t)},ze="oncopy"in(Pe=A("div"))||(Pe.setAttribute("oncopy","return;"),"function"==typeof Pe.oncopy),Ie=null;var Be={},Ge={};function Ue(e,t){arguments.length>2&&(t.dependencies=Array.prototype.slice.call(arguments,2)),Be[e]=t}function Ve(e){if("string"==typeof e&&Ge.hasOwnProperty(e))e=Ge[e];else if(e&&"string"==typeof e.name&&Ge.hasOwnProperty(e.name)){var t=Ge[e.name];"string"==typeof t&&(t={name:t}),(e=re(t,e)).name=t.name}else{if("string"==typeof e&&/^[\w\-]+\/[\w\-]+\+xml$/.test(e))return Ve("application/xml");if("string"==typeof e&&/^[\w\-]+\/[\w\-]+\+json$/.test(e))return Ve("application/json")}return"string"==typeof e?{name:e}:e||{name:"null"}}function Ke(e,t){t=Ve(t);var r=Be[t.name];if(!r)return Ke(e,"text/plain");var n=r(e,t);if(je.hasOwnProperty(t.name)){var i=je[t.name];for(var o in i)i.hasOwnProperty(o)&&(n.hasOwnProperty(o)&&(n["_"+o]=n[o]),n[o]=i[o])}if(n.name=t.name,t.helperType&&(n.helperType=t.helperType),t.modeProps)for(var l in t.modeProps)n[l]=t.modeProps[l];return n}var je={};function Xe(e,t){U(t,je.hasOwnProperty(e)?je[e]:je[e]={})}function Ye(e,t){if(!0===t)return t;if(e.copyState)return e.copyState(t);var r={};for(var n in t){var i=t[n];i instanceof Array&&(i=i.concat([])),r[n]=i}return r}function $e(e,t){for(var r;e.innerMode&&(r=e.innerMode(t))&&r.mode!=e;)t=r.state,e=r.mode;return r||{mode:e,state:t}}function _e(e,t,r){return!e.startState||e.startState(t,r)}var qe=function(e,t,r){this.pos=this.start=0,this.string=e,this.tabSize=t||8,this.lastColumnPos=this.lastColumnValue=0,this.lineStart=0,this.lineOracle=r};function Ze(e,t){if((t-=e.first)<0||t>=e.size)throw new Error("There is no line "+(t+e.first)+" in the document.");for(var r=e;!r.lines;)for(var n=0;;++n){var i=r.children[n],o=i.chunkSize();if(t<o){r=i;break}t-=o}return r.lines[t]}function Qe(e,t,r){var n=[],i=t.line;return e.iter(t.line,r.line+1,(function(e){var o=e.text;i==r.line&&(o=o.slice(0,r.ch)),i==t.line&&(o=o.slice(t.ch)),n.push(o),++i})),n}function Je(e,t,r){var n=[];return e.iter(t,r,(function(e){n.push(e.text)})),n}function et(e,t){var r=t-e.height;if(r)for(var n=e;n;n=n.parent)n.height+=r}function tt(e){if(null==e.parent)return null;for(var t=e.parent,r=j(t.lines,e),n=t.parent;n;t=n,n=n.parent)for(var i=0;n.children[i]!=t;++i)r+=n.children[i].chunkSize();return r+t.first}function rt(e,t){var r=e.first;e:do{for(var n=0;n<e.children.length;++n){var i=e.children[n],o=i.height;if(t<o){e=i;continue e}t-=o,r+=i.chunkSize()}return r}while(!e.lines);for(var l=0;l<e.lines.length;++l){var s=e.lines[l].height;if(t<s)break;t-=s}return r+l}function nt(e,t){return t>=e.first&&t<e.first+e.size}function it(e,t){return String(e.lineNumberFormatter(t+e.firstLineNumber))}function ot(e,t,r){if(void 0===r&&(r=null),!(this instanceof ot))return new ot(e,t,r);this.line=e,this.ch=t,this.sticky=r}function lt(e,t){return e.line-t.line||e.ch-t.ch}function st(e,t){return e.sticky==t.sticky&&0==lt(e,t)}function at(e){return ot(e.line,e.ch)}function ut(e,t){return lt(e,t)<0?t:e}function ct(e,t){return lt(e,t)<0?e:t}function ht(e,t){return Math.max(e.first,Math.min(t,e.first+e.size-1))}function ft(e,t){if(t.line<e.first)return ot(e.first,0);var r=e.first+e.size-1;return t.line>r?ot(r,Ze(e,r).text.length):function(e,t){var r=e.ch;return null==r||r>t?ot(e.line,t):r<0?ot(e.line,0):e}(t,Ze(e,t.line).text.length)}function dt(e,t){for(var r=[],n=0;n<t.length;n++)r[n]=ft(e,t[n]);return r}qe.prototype.eol=function(){return this.pos>=this.string.length},qe.prototype.sol=function(){return this.pos==this.lineStart},qe.prototype.peek=function(){return this.string.charAt(this.pos)||void 0},qe.prototype.next=function(){if(this.pos<this.string.length)return this.string.charAt(this.pos++)},qe.prototype.eat=function(e){var t=this.string.charAt(this.pos);if("string"==typeof e?t==e:t&&(e.test?e.test(t):e(t)))return++this.pos,t},qe.prototype.eatWhile=function(e){for(var t=this.pos;this.eat(e););return this.pos>t},qe.prototype.eatSpace=function(){for(var e=this.pos;/[\s\u00a0]/.test(this.string.charAt(this.pos));)++this.pos;return this.pos>e},qe.prototype.skipToEnd=function(){this.pos=this.string.length},qe.prototype.skipTo=function(e){var t=this.string.indexOf(e,this.pos);if(t>-1)return this.pos=t,!0},qe.prototype.backUp=function(e){this.pos-=e},qe.prototype.column=function(){return this.lastColumnPos<this.start&&(this.lastColumnValue=V(this.string,this.start,this.tabSize,this.lastColumnPos,this.lastColumnValue),this.lastColumnPos=this.start),this.lastColumnValue-(this.lineStart?V(this.string,this.lineStart,this.tabSize):0)},qe.prototype.indentation=function(){return V(this.string,null,this.tabSize)-(this.lineStart?V(this.string,this.lineStart,this.tabSize):0)},qe.prototype.match=function(e,t,r){if("string"!=typeof e){var n=this.string.slice(this.pos).match(e);return n&&n.index>0?null:(n&&!1!==t&&(this.pos+=n[0].length),n)}var i=function(e){return r?e.toLowerCase():e};if(i(this.string.substr(this.pos,e.length))==i(e))return!1!==t&&(this.pos+=e.length),!0},qe.prototype.current=function(){return this.string.slice(this.start,this.pos)},qe.prototype.hideFirstChars=function(e,t){this.lineStart+=e;try{return t()}finally{this.lineStart-=e}},qe.prototype.lookAhead=function(e){var t=this.lineOracle;return t&&t.lookAhead(e)},qe.prototype.baseToken=function(){var e=this.lineOracle;return e&&e.baseToken(this.pos)};var pt=function(e,t){this.state=e,this.lookAhead=t},gt=function(e,t,r,n){this.state=t,this.doc=e,this.line=r,this.maxLookAhead=n||0,this.baseTokens=null,this.baseTokenPos=1};function vt(e,t,r,n){var i=[e.state.modeGen],o={};kt(e,t.text,e.doc.mode,r,(function(e,t){return i.push(e,t)}),o,n);for(var l=r.state,s=function(n){r.baseTokens=i;var s=e.state.overlays[n],a=1,u=0;r.state=!0,kt(e,t.text,s.mode,r,(function(e,t){for(var r=a;u<e;){var n=i[a];n>e&&i.splice(a,1,e,i[a+1],n),a+=2,u=Math.min(e,n)}if(t)if(s.opaque)i.splice(r,a-r,e,"overlay "+t),a=r+2;else for(;r<a;r+=2){var o=i[r+1];i[r+1]=(o?o+" ":"")+"overlay "+t}}),o),r.state=l,r.baseTokens=null,r.baseTokenPos=1},a=0;a<e.state.overlays.length;++a)s(a);return{styles:i,classes:o.bgClass||o.textClass?o:null}}function mt(e,t,r){if(!t.styles||t.styles[0]!=e.state.modeGen){var n=yt(e,tt(t)),i=t.text.length>e.options.maxHighlightLength&&Ye(e.doc.mode,n.state),o=vt(e,t,n);i&&(n.state=i),t.stateAfter=n.save(!i),t.styles=o.styles,o.classes?t.styleClasses=o.classes:t.styleClasses&&(t.styleClasses=null),r===e.doc.highlightFrontier&&(e.doc.modeFrontier=Math.max(e.doc.modeFrontier,++e.doc.highlightFrontier))}return t.styles}function yt(e,t,r){var n=e.doc,i=e.display;if(!n.mode.startState)return new gt(n,!0,t);var o=function(e,t,r){for(var n,i,o=e.doc,l=r?-1:t-(e.doc.mode.innerMode?1e3:100),s=t;s>l;--s){if(s<=o.first)return o.first;var a=Ze(o,s-1),u=a.stateAfter;if(u&&(!r||s+(u instanceof pt?u.lookAhead:0)<=o.modeFrontier))return s;var c=V(a.text,null,e.options.tabSize);(null==i||n>c)&&(i=s-1,n=c)}return i}(e,t,r),l=o>n.first&&Ze(n,o-1).stateAfter,s=l?gt.fromSaved(n,l,o):new gt(n,_e(n.mode),o);return n.iter(o,t,(function(r){bt(e,r.text,s);var n=s.line;r.stateAfter=n==t-1||n%5==0||n>=i.viewFrom&&n<i.viewTo?s.save():null,s.nextLine()})),r&&(n.modeFrontier=s.line),s}function bt(e,t,r,n){var i=e.doc.mode,o=new qe(t,e.options.tabSize,r);for(o.start=o.pos=n||0,""==t&&wt(i,r.state);!o.eol();)xt(i,o,r.state),o.start=o.pos}function wt(e,t){if(e.blankLine)return e.blankLine(t);if(e.innerMode){var r=$e(e,t);return r.mode.blankLine?r.mode.blankLine(r.state):void 0}}function xt(e,t,r,n){for(var i=0;i<10;i++){n&&(n[0]=$e(e,r).mode);var o=e.token(t,r);if(t.pos>t.start)return o}throw new Error("Mode "+e.name+" failed to advance stream.")}gt.prototype.lookAhead=function(e){var t=this.doc.getLine(this.line+e);return null!=t&&e>this.maxLookAhead&&(this.maxLookAhead=e),t},gt.prototype.baseToken=function(e){if(!this.baseTokens)return null;for(;this.baseTokens[this.baseTokenPos]<=e;)this.baseTokenPos+=2;var t=this.baseTokens[this.baseTokenPos+1];return{type:t&&t.replace(/( |^)overlay .*/,""),size:this.baseTokens[this.baseTokenPos]-e}},gt.prototype.nextLine=function(){this.line++,this.maxLookAhead>0&&this.maxLookAhead--},gt.fromSaved=function(e,t,r){return t instanceof pt?new gt(e,Ye(e.mode,t.state),r,t.lookAhead):new gt(e,Ye(e.mode,t),r)},gt.prototype.save=function(e){var t=!1!==e?Ye(this.doc.mode,this.state):this.state;return this.maxLookAhead>0?new pt(t,this.maxLookAhead):t};var Ct=function(e,t,r){this.start=e.start,this.end=e.pos,this.string=e.current(),this.type=t||null,this.state=r};function St(e,t,r,n){var i,o,l=e.doc,s=l.mode,a=Ze(l,(t=ft(l,t)).line),u=yt(e,t.line,r),c=new qe(a.text,e.options.tabSize,u);for(n&&(o=[]);(n||c.pos<t.ch)&&!c.eol();)c.start=c.pos,i=xt(s,c,u.state),n&&o.push(new Ct(c,i,Ye(l.mode,u.state)));return n?o:new Ct(c,i,u.state)}function Lt(e,t){if(e)for(;;){var r=e.match(/(?:^|\s+)line-(background-)?(\S+)/);if(!r)break;e=e.slice(0,r.index)+e.slice(r.index+r[0].length);var n=r[1]?"bgClass":"textClass";null==t[n]?t[n]=r[2]:new RegExp("(?:^|\\s)"+r[2]+"(?:$|\\s)").test(t[n])||(t[n]+=" "+r[2])}return e}function kt(e,t,r,n,i,o,l){var s=r.flattenSpans;null==s&&(s=e.options.flattenSpans);var a,u=0,c=null,h=new qe(t,e.options.tabSize,n),f=e.options.addModeClass&&[null];for(""==t&&Lt(wt(r,n.state),o);!h.eol();){if(h.pos>e.options.maxHighlightLength?(s=!1,l&&bt(e,t,n,h.pos),h.pos=t.length,a=null):a=Lt(xt(r,h,n.state,f),o),f){var d=f[0].name;d&&(a="m-"+(a?d+" "+a:d))}if(!s||c!=a){for(;u<h.start;)i(u=Math.min(h.start,u+5e3),c);c=a}h.start=h.pos}for(;u<h.pos;){var p=Math.min(h.pos,u+5e3);i(p,c),u=p}}var Tt=!1,Mt=!1;function Nt(e,t,r){this.marker=e,this.from=t,this.to=r}function Ot(e,t){if(e)for(var r=0;r<e.length;++r){var n=e[r];if(n.marker==t)return n}}function At(e,t){for(var r,n=0;n<e.length;++n)e[n]!=t&&(r||(r=[])).push(e[n]);return r}function Dt(e,t){if(t.full)return null;var r=nt(e,t.from.line)&&Ze(e,t.from.line).markedSpans,n=nt(e,t.to.line)&&Ze(e,t.to.line).markedSpans;if(!r&&!n)return null;var i=t.from.ch,o=t.to.ch,l=0==lt(t.from,t.to),s=function(e,t,r){var n;if(e)for(var i=0;i<e.length;++i){var o=e[i],l=o.marker;if(null==o.from||(l.inclusiveLeft?o.from<=t:o.from<t)||o.from==t&&"bookmark"==l.type&&(!r||!o.marker.insertLeft)){var s=null==o.to||(l.inclusiveRight?o.to>=t:o.to>t);(n||(n=[])).push(new Nt(l,o.from,s?null:o.to))}}return n}(r,i,l),a=function(e,t,r){var n;if(e)for(var i=0;i<e.length;++i){var o=e[i],l=o.marker;if(null==o.to||(l.inclusiveRight?o.to>=t:o.to>t)||o.from==t&&"bookmark"==l.type&&(!r||o.marker.insertLeft)){var s=null==o.from||(l.inclusiveLeft?o.from<=t:o.from<t);(n||(n=[])).push(new Nt(l,s?null:o.from-t,null==o.to?null:o.to-t))}}return n}(n,o,l),u=1==t.text.length,c=J(t.text).length+(u?i:0);if(s)for(var h=0;h<s.length;++h){var f=s[h];if(null==f.to){var d=Ot(a,f.marker);d?u&&(f.to=null==d.to?null:d.to+c):f.to=i}}if(a)for(var p=0;p<a.length;++p){var g=a[p];if(null!=g.to&&(g.to+=c),null==g.from)Ot(s,g.marker)||(g.from=c,u&&(s||(s=[])).push(g));else g.from+=c,u&&(s||(s=[])).push(g)}s&&(s=Wt(s)),a&&a!=s&&(a=Wt(a));var v=[s];if(!u){var m,y=t.text.length-2;if(y>0&&s)for(var b=0;b<s.length;++b)null==s[b].to&&(m||(m=[])).push(new Nt(s[b].marker,null,null));for(var w=0;w<y;++w)v.push(m);v.push(a)}return v}function Wt(e){for(var t=0;t<e.length;++t){var r=e[t];null!=r.from&&r.from==r.to&&!1!==r.marker.clearWhenEmpty&&e.splice(t--,1)}return e.length?e:null}function Ht(e){var t=e.markedSpans;if(t){for(var r=0;r<t.length;++r)t[r].marker.detachLine(e);e.markedSpans=null}}function Ft(e,t){if(t){for(var r=0;r<t.length;++r)t[r].marker.attachLine(e);e.markedSpans=t}}function Pt(e){return e.inclusiveLeft?-1:0}function Et(e){return e.inclusiveRight?1:0}function Rt(e,t){var r=e.lines.length-t.lines.length;if(0!=r)return r;var n=e.find(),i=t.find(),o=lt(n.from,i.from)||Pt(e)-Pt(t);if(o)return-o;var l=lt(n.to,i.to)||Et(e)-Et(t);return l||t.id-e.id}function zt(e,t){var r,n=Mt&&e.markedSpans;if(n)for(var i=void 0,o=0;o<n.length;++o)(i=n[o]).marker.collapsed&&null==(t?i.from:i.to)&&(!r||Rt(r,i.marker)<0)&&(r=i.marker);return r}function It(e){return zt(e,!0)}function Bt(e){return zt(e,!1)}function Gt(e,t){var r,n=Mt&&e.markedSpans;if(n)for(var i=0;i<n.length;++i){var o=n[i];o.marker.collapsed&&(null==o.from||o.from<t)&&(null==o.to||o.to>t)&&(!r||Rt(r,o.marker)<0)&&(r=o.marker)}return r}function Ut(e,t,r,n,i){var o=Ze(e,t),l=Mt&&o.markedSpans;if(l)for(var s=0;s<l.length;++s){var a=l[s];if(a.marker.collapsed){var u=a.marker.find(0),c=lt(u.from,r)||Pt(a.marker)-Pt(i),h=lt(u.to,n)||Et(a.marker)-Et(i);if(!(c>=0&&h<=0||c<=0&&h>=0)&&(c<=0&&(a.marker.inclusiveRight&&i.inclusiveLeft?lt(u.to,r)>=0:lt(u.to,r)>0)||c>=0&&(a.marker.inclusiveRight&&i.inclusiveLeft?lt(u.from,n)<=0:lt(u.from,n)<0)))return!0}}}function Vt(e){for(var t;t=It(e);)e=t.find(-1,!0).line;return e}function Kt(e,t){var r=Ze(e,t),n=Vt(r);return r==n?t:tt(n)}function jt(e,t){if(t>e.lastLine())return t;var r,n=Ze(e,t);if(!Xt(e,n))return t;for(;r=Bt(n);)n=r.find(1,!0).line;return tt(n)+1}function Xt(e,t){var r=Mt&&t.markedSpans;if(r)for(var n=void 0,i=0;i<r.length;++i)if((n=r[i]).marker.collapsed){if(null==n.from)return!0;if(!n.marker.widgetNode&&0==n.from&&n.marker.inclusiveLeft&&Yt(e,t,n))return!0}}function Yt(e,t,r){if(null==r.to){var n=r.marker.find(1,!0);return Yt(e,n.line,Ot(n.line.markedSpans,r.marker))}if(r.marker.inclusiveRight&&r.to==t.text.length)return!0;for(var i=void 0,o=0;o<t.markedSpans.length;++o)if((i=t.markedSpans[o]).marker.collapsed&&!i.marker.widgetNode&&i.from==r.to&&(null==i.to||i.to!=r.from)&&(i.marker.inclusiveLeft||r.marker.inclusiveRight)&&Yt(e,t,i))return!0}function $t(e){for(var t=0,r=(e=Vt(e)).parent,n=0;n<r.lines.length;++n){var i=r.lines[n];if(i==e)break;t+=i.height}for(var o=r.parent;o;o=(r=o).parent)for(var l=0;l<o.children.length;++l){var s=o.children[l];if(s==r)break;t+=s.height}return t}function _t(e){if(0==e.height)return 0;for(var t,r=e.text.length,n=e;t=It(n);){var i=t.find(0,!0);n=i.from.line,r+=i.from.ch-i.to.ch}for(n=e;t=Bt(n);){var o=t.find(0,!0);r-=n.text.length-o.from.ch,r+=(n=o.to.line).text.length-o.to.ch}return r}function qt(e){var t=e.display,r=e.doc;t.maxLine=Ze(r,r.first),t.maxLineLength=_t(t.maxLine),t.maxLineChanged=!0,r.iter((function(e){var r=_t(e);r>t.maxLineLength&&(t.maxLineLength=r,t.maxLine=e)}))}var Zt=function(e,t,r){this.text=e,Ft(this,t),this.height=r?r(this):1};function Qt(e){e.parent=null,Ht(e)}Zt.prototype.lineNo=function(){return tt(this)},Se(Zt);var Jt={},er={};function tr(e,t){if(!e||/^\s*$/.test(e))return null;var r=t.addModeClass?er:Jt;return r[e]||(r[e]=e.replace(/\S+/g,"cm-$&"))}function rr(e,t){var r=D("span",null,null,a?"padding-right: .1px":null),n={pre:D("pre",[r],"CodeMirror-line"),content:r,col:0,pos:0,cm:e,trailingSpace:!1,splitSpaces:e.getOption("lineWrapping")};t.measure={};for(var i=0;i<=(t.rest?t.rest.length:0);i++){var o=i?t.rest[i-1]:t.line,l=void 0;n.pos=0,n.addToken=ir,Fe(e.display.measure)&&(l=pe(o,e.doc.direction))&&(n.addToken=or(n.addToken,l)),n.map=[],sr(o,n,mt(e,o,t!=e.display.externalMeasured&&tt(o))),o.styleClasses&&(o.styleClasses.bgClass&&(n.bgClass=P(o.styleClasses.bgClass,n.bgClass||"")),o.styleClasses.textClass&&(n.textClass=P(o.styleClasses.textClass,n.textClass||""))),0==n.map.length&&n.map.push(0,0,n.content.appendChild(He(e.display.measure))),0==i?(t.measure.map=n.map,t.measure.cache={}):((t.measure.maps||(t.measure.maps=[])).push(n.map),(t.measure.caches||(t.measure.caches=[])).push({}))}if(a){var s=n.content.lastChild;(/\bcm-tab\b/.test(s.className)||s.querySelector&&s.querySelector(".cm-tab"))&&(n.content.className="cm-tab-wrap-hack")}return be(e,"renderLine",e,t.line,n.pre),n.pre.className&&(n.textClass=P(n.pre.className,n.textClass||"")),n}function nr(e){var t=A("span","•","cm-invalidchar");return t.title="\\u"+e.charCodeAt(0).toString(16),t.setAttribute("aria-label",t.title),t}function ir(e,t,r,n,i,o,a){if(t){var u,c=e.splitSpaces?function(e,t){if(e.length>1&&!/  /.test(e))return e;for(var r=t,n="",i=0;i<e.length;i++){var o=e.charAt(i);" "!=o||!r||i!=e.length-1&&32!=e.charCodeAt(i+1)||(o=" "),n+=o,r=" "==o}return n}(t,e.trailingSpace):t,h=e.cm.state.specialChars,f=!1;if(h.test(t)){u=document.createDocumentFragment();for(var d=0;;){h.lastIndex=d;var p=h.exec(t),g=p?p.index-d:t.length-d;if(g){var v=document.createTextNode(c.slice(d,d+g));l&&s<9?u.appendChild(A("span",[v])):u.appendChild(v),e.map.push(e.pos,e.pos+g,v),e.col+=g,e.pos+=g}if(!p)break;d+=g+1;var m=void 0;if("\t"==p[0]){var y=e.cm.options.tabSize,b=y-e.col%y;(m=u.appendChild(A("span",Q(b),"cm-tab"))).setAttribute("role","presentation"),m.setAttribute("cm-text","\t"),e.col+=b}else"\r"==p[0]||"\n"==p[0]?((m=u.appendChild(A("span","\r"==p[0]?"␍":"␤","cm-invalidchar"))).setAttribute("cm-text",p[0]),e.col+=1):((m=e.cm.options.specialCharPlaceholder(p[0])).setAttribute("cm-text",p[0]),l&&s<9?u.appendChild(A("span",[m])):u.appendChild(m),e.col+=1);e.map.push(e.pos,e.pos+1,m),e.pos++}}else e.col+=t.length,u=document.createTextNode(c),e.map.push(e.pos,e.pos+t.length,u),l&&s<9&&(f=!0),e.pos+=t.length;if(e.trailingSpace=32==c.charCodeAt(t.length-1),r||n||i||f||o||a){var w=r||"";n&&(w+=n),i&&(w+=i);var x=A("span",[u],w,o);if(a)for(var C in a)a.hasOwnProperty(C)&&"style"!=C&&"class"!=C&&x.setAttribute(C,a[C]);return e.content.appendChild(x)}e.content.appendChild(u)}}function or(e,t){return function(r,n,i,o,l,s,a){i=i?i+" cm-force-border":"cm-force-border";for(var u=r.pos,c=u+n.length;;){for(var h=void 0,f=0;f<t.length&&!((h=t[f]).to>u&&h.from<=u);f++);if(h.to>=c)return e(r,n,i,o,l,s,a);e(r,n.slice(0,h.to-u),i,o,null,s,a),o=null,n=n.slice(h.to-u),u=h.to}}}function lr(e,t,r,n){var i=!n&&r.widgetNode;i&&e.map.push(e.pos,e.pos+t,i),!n&&e.cm.display.input.needsContentAttribute&&(i||(i=e.content.appendChild(document.createElement("span"))),i.setAttribute("cm-marker",r.id)),i&&(e.cm.display.input.setUneditable(i),e.content.appendChild(i)),e.pos+=t,e.trailingSpace=!1}function sr(e,t,r){var n=e.markedSpans,i=e.text,o=0;if(n)for(var l,s,a,u,c,h,f,d=i.length,p=0,g=1,v="",m=0;;){if(m==p){a=u=c=s="",f=null,h=null,m=1/0;for(var y=[],b=void 0,w=0;w<n.length;++w){var x=n[w],C=x.marker;if("bookmark"==C.type&&x.from==p&&C.widgetNode)y.push(C);else if(x.from<=p&&(null==x.to||x.to>p||C.collapsed&&x.to==p&&x.from==p)){if(null!=x.to&&x.to!=p&&m>x.to&&(m=x.to,u=""),C.className&&(a+=" "+C.className),C.css&&(s=(s?s+";":"")+C.css),C.startStyle&&x.from==p&&(c+=" "+C.startStyle),C.endStyle&&x.to==m&&(b||(b=[])).push(C.endStyle,x.to),C.title&&((f||(f={})).title=C.title),C.attributes)for(var S in C.attributes)(f||(f={}))[S]=C.attributes[S];C.collapsed&&(!h||Rt(h.marker,C)<0)&&(h=x)}else x.from>p&&m>x.from&&(m=x.from)}if(b)for(var L=0;L<b.length;L+=2)b[L+1]==m&&(u+=" "+b[L]);if(!h||h.from==p)for(var k=0;k<y.length;++k)lr(t,0,y[k]);if(h&&(h.from||0)==p){if(lr(t,(null==h.to?d+1:h.to)-p,h.marker,null==h.from),null==h.to)return;h.to==p&&(h=!1)}}if(p>=d)break;for(var T=Math.min(d,m);;){if(v){var M=p+v.length;if(!h){var N=M>T?v.slice(0,T-p):v;t.addToken(t,N,l?l+a:a,c,p+N.length==m?u:"",s,f)}if(M>=T){v=v.slice(T-p),p=T;break}p=M,c=""}v=i.slice(o,o=r[g++]),l=tr(r[g++],t.cm.options)}}else for(var O=1;O<r.length;O+=2)t.addToken(t,i.slice(o,o=r[O]),tr(r[O+1],t.cm.options))}function ar(e,t,r){this.line=t,this.rest=function(e){for(var t,r;t=Bt(e);)e=t.find(1,!0).line,(r||(r=[])).push(e);return r}(t),this.size=this.rest?tt(J(this.rest))-r+1:1,this.node=this.text=null,this.hidden=Xt(e,t)}function ur(e,t,r){for(var n,i=[],o=t;o<r;o=n){var l=new ar(e.doc,Ze(e.doc,o),o);n=o+l.size,i.push(l)}return i}var cr=null;var hr=null;function fr(e,t){var r=me(e,t);if(r.length){var n,i=Array.prototype.slice.call(arguments,2);cr?n=cr.delayedCallbacks:hr?n=hr:(n=hr=[],setTimeout(dr,0));for(var o=function(e){n.push((function(){return r[e].apply(null,i)}))},l=0;l<r.length;++l)o(l)}}function dr(){var e=hr;hr=null;for(var t=0;t<e.length;++t)e[t]()}function pr(e,t,r,n){for(var i=0;i<t.changes.length;i++){var o=t.changes[i];"text"==o?mr(e,t):"gutter"==o?br(e,t,r,n):"class"==o?yr(e,t):"widget"==o&&wr(e,t,n)}t.changes=null}function gr(e){return e.node==e.text&&(e.node=A("div",null,null,"position: relative"),e.text.parentNode&&e.text.parentNode.replaceChild(e.node,e.text),e.node.appendChild(e.text),l&&s<8&&(e.node.style.zIndex=2)),e.node}function vr(e,t){var r=e.display.externalMeasured;return r&&r.line==t.line?(e.display.externalMeasured=null,t.measure=r.measure,r.built):rr(e,t)}function mr(e,t){var r=t.text.className,n=vr(e,t);t.text==t.node&&(t.node=n.pre),t.text.parentNode.replaceChild(n.pre,t.text),t.text=n.pre,n.bgClass!=t.bgClass||n.textClass!=t.textClass?(t.bgClass=n.bgClass,t.textClass=n.textClass,yr(e,t)):r&&(t.text.className=r)}function yr(e,t){!function(e,t){var r=t.bgClass?t.bgClass+" "+(t.line.bgClass||""):t.line.bgClass;if(r&&(r+=" CodeMirror-linebackground"),t.background)r?t.background.className=r:(t.background.parentNode.removeChild(t.background),t.background=null);else if(r){var n=gr(t);t.background=n.insertBefore(A("div",null,r),n.firstChild),e.display.input.setUneditable(t.background)}}(e,t),t.line.wrapClass?gr(t).className=t.line.wrapClass:t.node!=t.text&&(t.node.className="");var r=t.textClass?t.textClass+" "+(t.line.textClass||""):t.line.textClass;t.text.className=r||""}function br(e,t,r,n){if(t.gutter&&(t.node.removeChild(t.gutter),t.gutter=null),t.gutterBackground&&(t.node.removeChild(t.gutterBackground),t.gutterBackground=null),t.line.gutterClass){var i=gr(t);t.gutterBackground=A("div",null,"CodeMirror-gutter-background "+t.line.gutterClass,"left: "+(e.options.fixedGutter?n.fixedPos:-n.gutterTotalWidth)+"px; width: "+n.gutterTotalWidth+"px"),e.display.input.setUneditable(t.gutterBackground),i.insertBefore(t.gutterBackground,t.text)}var o=t.line.gutterMarkers;if(e.options.lineNumbers||o){var l=gr(t),s=t.gutter=A("div",null,"CodeMirror-gutter-wrapper","left: "+(e.options.fixedGutter?n.fixedPos:-n.gutterTotalWidth)+"px");if(s.setAttribute("aria-hidden","true"),e.display.input.setUneditable(s),l.insertBefore(s,t.text),t.line.gutterClass&&(s.className+=" "+t.line.gutterClass),!e.options.lineNumbers||o&&o["CodeMirror-linenumbers"]||(t.lineNumber=s.appendChild(A("div",it(e.options,r),"CodeMirror-linenumber CodeMirror-gutter-elt","left: "+n.gutterLeft["CodeMirror-linenumbers"]+"px; width: "+e.display.lineNumInnerWidth+"px"))),o)for(var a=0;a<e.display.gutterSpecs.length;++a){var u=e.display.gutterSpecs[a].className,c=o.hasOwnProperty(u)&&o[u];c&&s.appendChild(A("div",[c],"CodeMirror-gutter-elt","left: "+n.gutterLeft[u]+"px; width: "+n.gutterWidth[u]+"px"))}}}function wr(e,t,r){t.alignable&&(t.alignable=null);for(var n=k("CodeMirror-linewidget"),i=t.node.firstChild,o=void 0;i;i=o)o=i.nextSibling,n.test(i.className)&&t.node.removeChild(i);Cr(e,t,r)}function xr(e,t,r,n){var i=vr(e,t);return t.text=t.node=i.pre,i.bgClass&&(t.bgClass=i.bgClass),i.textClass&&(t.textClass=i.textClass),yr(e,t),br(e,t,r,n),Cr(e,t,n),t.node}function Cr(e,t,r){if(Sr(e,t.line,t,r,!0),t.rest)for(var n=0;n<t.rest.length;n++)Sr(e,t.rest[n],t,r,!1)}function Sr(e,t,r,n,i){if(t.widgets)for(var o=gr(r),l=0,s=t.widgets;l<s.length;++l){var a=s[l],u=A("div",[a.node],"CodeMirror-linewidget"+(a.className?" "+a.className:""));a.handleMouseEvents||u.setAttribute("cm-ignore-events","true"),Lr(a,u,r,n),e.display.input.setUneditable(u),i&&a.above?o.insertBefore(u,r.gutter||r.text):o.appendChild(u),fr(a,"redraw")}}function Lr(e,t,r,n){if(e.noHScroll){(r.alignable||(r.alignable=[])).push(t);var i=n.wrapperWidth;t.style.left=n.fixedPos+"px",e.coverGutter||(i-=n.gutterTotalWidth,t.style.paddingLeft=n.gutterTotalWidth+"px"),t.style.width=i+"px"}e.coverGutter&&(t.style.zIndex=5,t.style.position="relative",e.noHScroll||(t.style.marginLeft=-n.gutterTotalWidth+"px"))}function kr(e){if(null!=e.height)return e.height;var t=e.doc.cm;if(!t)return 0;if(!W(document.body,e.node)){var r="position: relative;";e.coverGutter&&(r+="margin-left: -"+t.display.gutters.offsetWidth+"px;"),e.noHScroll&&(r+="width: "+t.display.wrapper.clientWidth+"px;"),O(t.display.measure,A("div",[e.node],null,r))}return e.height=e.node.parentNode.offsetHeight}function Tr(e,t){for(var r=Ne(t);r!=e.wrapper;r=r.parentNode)if(!r||1==r.nodeType&&"true"==r.getAttribute("cm-ignore-events")||r.parentNode==e.sizer&&r!=e.mover)return!0}function Mr(e){return e.lineSpace.offsetTop}function Nr(e){return e.mover.offsetHeight-e.lineSpace.offsetHeight}function Or(e){if(e.cachedPaddingH)return e.cachedPaddingH;var t=O(e.measure,A("pre","x","CodeMirror-line-like")),r=window.getComputedStyle?window.getComputedStyle(t):t.currentStyle,n={left:parseInt(r.paddingLeft),right:parseInt(r.paddingRight)};return isNaN(n.left)||isNaN(n.right)||(e.cachedPaddingH=n),n}function Ar(e){return 50-e.display.nativeBarWidth}function Dr(e){return e.display.scroller.clientWidth-Ar(e)-e.display.barWidth}function Wr(e){return e.display.scroller.clientHeight-Ar(e)-e.display.barHeight}function Hr(e,t,r){if(e.line==t)return{map:e.measure.map,cache:e.measure.cache};if(e.rest){for(var n=0;n<e.rest.length;n++)if(e.rest[n]==t)return{map:e.measure.maps[n],cache:e.measure.caches[n]};for(var i=0;i<e.rest.length;i++)if(tt(e.rest[i])>r)return{map:e.measure.maps[i],cache:e.measure.caches[i],before:!0}}}function Fr(e,t,r,n){return Rr(e,Er(e,t),r,n)}function Pr(e,t){if(t>=e.display.viewFrom&&t<e.display.viewTo)return e.display.view[gn(e,t)];var r=e.display.externalMeasured;return r&&t>=r.lineN&&t<r.lineN+r.size?r:void 0}function Er(e,t){var r=tt(t),n=Pr(e,r);n&&!n.text?n=null:n&&n.changes&&(pr(e,n,r,cn(e)),e.curOp.forceUpdate=!0),n||(n=function(e,t){var r=tt(t=Vt(t)),n=e.display.externalMeasured=new ar(e.doc,t,r);n.lineN=r;var i=n.built=rr(e,n);return n.text=i.pre,O(e.display.lineMeasure,i.pre),n}(e,t));var i=Hr(n,t,r);return{line:t,view:n,rect:null,map:i.map,cache:i.cache,before:i.before,hasHeights:!1}}function Rr(e,t,r,n,i){t.before&&(r=-1);var o,a=r+(n||"");return t.cache.hasOwnProperty(a)?o=t.cache[a]:(t.rect||(t.rect=t.view.text.getBoundingClientRect()),t.hasHeights||(!function(e,t,r){var n=e.options.lineWrapping,i=n&&Dr(e);if(!t.measure.heights||n&&t.measure.width!=i){var o=t.measure.heights=[];if(n){t.measure.width=i;for(var l=t.text.firstChild.getClientRects(),s=0;s<l.length-1;s++){var a=l[s],u=l[s+1];Math.abs(a.bottom-u.bottom)>2&&o.push((a.bottom+u.top)/2-r.top)}}o.push(r.bottom-r.top)}}(e,t.view,t.rect),t.hasHeights=!0),o=function(e,t,r,n){var i,o=Br(t.map,r,n),a=o.node,u=o.start,c=o.end,h=o.collapse;if(3==a.nodeType){for(var f=0;f<4;f++){for(;u&&ae(t.line.text.charAt(o.coverStart+u));)--u;for(;o.coverStart+c<o.coverEnd&&ae(t.line.text.charAt(o.coverStart+c));)++c;if((i=l&&s<9&&0==u&&c==o.coverEnd-o.coverStart?a.parentNode.getBoundingClientRect():Gr(T(a,u,c).getClientRects(),n)).left||i.right||0==u)break;c=u,u-=1,h="right"}l&&s<11&&(i=function(e,t){if(!window.screen||null==screen.logicalXDPI||screen.logicalXDPI==screen.deviceXDPI||!function(e){if(null!=Ie)return Ie;var t=O(e,A("span","x")),r=t.getBoundingClientRect(),n=T(t,0,1).getBoundingClientRect();return Ie=Math.abs(r.left-n.left)>1}(e))return t;var r=screen.logicalXDPI/screen.deviceXDPI,n=screen.logicalYDPI/screen.deviceYDPI;return{left:t.left*r,right:t.right*r,top:t.top*n,bottom:t.bottom*n}}(e.display.measure,i))}else{var d;u>0&&(h=n="right"),i=e.options.lineWrapping&&(d=a.getClientRects()).length>1?d["right"==n?d.length-1:0]:a.getBoundingClientRect()}if(l&&s<9&&!u&&(!i||!i.left&&!i.right)){var p=a.parentNode.getClientRects()[0];i=p?{left:p.left,right:p.left+un(e.display),top:p.top,bottom:p.bottom}:Ir}for(var g=i.top-t.rect.top,v=i.bottom-t.rect.top,m=(g+v)/2,y=t.view.measure.heights,b=0;b<y.length-1&&!(m<y[b]);b++);var w=b?y[b-1]:0,x=y[b],C={left:("right"==h?i.right:i.left)-t.rect.left,right:("left"==h?i.left:i.right)-t.rect.left,top:w,bottom:x};i.left||i.right||(C.bogus=!0);e.options.singleCursorHeightPerLine||(C.rtop=g,C.rbottom=v);return C}(e,t,r,n),o.bogus||(t.cache[a]=o)),{left:o.left,right:o.right,top:i?o.rtop:o.top,bottom:i?o.rbottom:o.bottom}}var zr,Ir={left:0,right:0,top:0,bottom:0};function Br(e,t,r){for(var n,i,o,l,s,a,u=0;u<e.length;u+=3)if(s=e[u],a=e[u+1],t<s?(i=0,o=1,l="left"):t<a?o=(i=t-s)+1:(u==e.length-3||t==a&&e[u+3]>t)&&(i=(o=a-s)-1,t>=a&&(l="right")),null!=i){if(n=e[u+2],s==a&&r==(n.insertLeft?"left":"right")&&(l=r),"left"==r&&0==i)for(;u&&e[u-2]==e[u-3]&&e[u-1].insertLeft;)n=e[2+(u-=3)],l="left";if("right"==r&&i==a-s)for(;u<e.length-3&&e[u+3]==e[u+4]&&!e[u+5].insertLeft;)n=e[(u+=3)+2],l="right";break}return{node:n,start:i,end:o,collapse:l,coverStart:s,coverEnd:a}}function Gr(e,t){var r=Ir;if("left"==t)for(var n=0;n<e.length&&(r=e[n]).left==r.right;n++);else for(var i=e.length-1;i>=0&&(r=e[i]).left==r.right;i--);return r}function Ur(e){if(e.measure&&(e.measure.cache={},e.measure.heights=null,e.rest))for(var t=0;t<e.rest.length;t++)e.measure.caches[t]={}}function Vr(e){e.display.externalMeasure=null,N(e.display.lineMeasure);for(var t=0;t<e.display.view.length;t++)Ur(e.display.view[t])}function Kr(e){Vr(e),e.display.cachedCharWidth=e.display.cachedTextHeight=e.display.cachedPaddingH=null,e.options.lineWrapping||(e.display.maxLineChanged=!0),e.display.lineNumChars=null}function jr(e){return c&&m?-(e.body.getBoundingClientRect().left-parseInt(getComputedStyle(e.body).marginLeft)):e.defaultView.pageXOffset||(e.documentElement||e.body).scrollLeft}function Xr(e){return c&&m?-(e.body.getBoundingClientRect().top-parseInt(getComputedStyle(e.body).marginTop)):e.defaultView.pageYOffset||(e.documentElement||e.body).scrollTop}function Yr(e){var t=Vt(e).widgets,r=0;if(t)for(var n=0;n<t.length;++n)t[n].above&&(r+=kr(t[n]));return r}function $r(e,t,r,n,i){if(!i){var o=Yr(t);r.top+=o,r.bottom+=o}if("line"==n)return r;n||(n="local");var l=$t(t);if("local"==n?l+=Mr(e.display):l-=e.display.viewOffset,"page"==n||"window"==n){var s=e.display.lineSpace.getBoundingClientRect();l+=s.top+("window"==n?0:Xr(R(e)));var a=s.left+("window"==n?0:jr(R(e)));r.left+=a,r.right+=a}return r.top+=l,r.bottom+=l,r}function _r(e,t,r){if("div"==r)return t;var n=t.left,i=t.top;if("page"==r)n-=jr(R(e)),i-=Xr(R(e));else if("local"==r||!r){var o=e.display.sizer.getBoundingClientRect();n+=o.left,i+=o.top}var l=e.display.lineSpace.getBoundingClientRect();return{left:n-l.left,top:i-l.top}}function qr(e,t,r,n,i){return n||(n=Ze(e.doc,t.line)),$r(e,n,Fr(e,n,t.ch,i),r)}function Zr(e,t,r,n,i,o){function l(t,l){var s=Rr(e,i,t,l?"right":"left",o);return l?s.left=s.right:s.right=s.left,$r(e,n,s,r)}n=n||Ze(e.doc,t.line),i||(i=Er(e,n));var s=pe(n,e.doc.direction),a=t.ch,u=t.sticky;if(a>=n.text.length?(a=n.text.length,u="before"):a<=0&&(a=0,u="after"),!s)return l("before"==u?a-1:a,"before"==u);function c(e,t,r){return l(r?e-1:e,1==s[t].level!=r)}var h=fe(s,a,u),f=he,d=c(a,h,"before"==u);return null!=f&&(d.other=c(a,f,"before"!=u)),d}function Qr(e,t){var r=0;t=ft(e.doc,t),e.options.lineWrapping||(r=un(e.display)*t.ch);var n=Ze(e.doc,t.line),i=$t(n)+Mr(e.display);return{left:r,right:r,top:i,bottom:i+n.height}}function Jr(e,t,r,n,i){var o=ot(e,t,r);return o.xRel=i,n&&(o.outside=n),o}function en(e,t,r){var n=e.doc;if((r+=e.display.viewOffset)<0)return Jr(n.first,0,null,-1,-1);var i=rt(n,r),o=n.first+n.size-1;if(i>o)return Jr(n.first+n.size-1,Ze(n,o).text.length,null,1,1);t<0&&(t=0);for(var l=Ze(n,i);;){var s=on(e,l,i,t,r),a=Gt(l,s.ch+(s.xRel>0||s.outside>0?1:0));if(!a)return s;var u=a.find(1);if(u.line==i)return u;l=Ze(n,i=u.line)}}function tn(e,t,r,n){n-=Yr(t);var i=t.text.length,o=ce((function(t){return Rr(e,r,t-1).bottom<=n}),i,0);return{begin:o,end:i=ce((function(t){return Rr(e,r,t).top>n}),o,i)}}function rn(e,t,r,n){return r||(r=Er(e,t)),tn(e,t,r,$r(e,t,Rr(e,r,n),"line").top)}function nn(e,t,r,n){return!(e.bottom<=r)&&(e.top>r||(n?e.left:e.right)>t)}function on(e,t,r,n,i){i-=$t(t);var o=Er(e,t),l=Yr(t),s=0,a=t.text.length,u=!0,c=pe(t,e.doc.direction);if(c){var h=(e.options.lineWrapping?sn:ln)(e,t,r,o,c,n,i);s=(u=1!=h.level)?h.from:h.to-1,a=u?h.to:h.from-1}var f,d,p=null,g=null,v=ce((function(t){var r=Rr(e,o,t);return r.top+=l,r.bottom+=l,!!nn(r,n,i,!1)&&(r.top<=i&&r.left<=n&&(p=t,g=r),!0)}),s,a),m=!1;if(g){var y=n-g.left<g.right-n,b=y==u;v=p+(b?0:1),d=b?"after":"before",f=y?g.left:g.right}else{u||v!=a&&v!=s||v++,d=0==v?"after":v==t.text.length?"before":Rr(e,o,v-(u?1:0)).bottom+l<=i==u?"after":"before";var w=Zr(e,ot(r,v,d),"line",t,o);f=w.left,m=i<w.top?-1:i>=w.bottom?1:0}return Jr(r,v=ue(t.text,v,1),d,m,n-f)}function ln(e,t,r,n,i,o,l){var s=ce((function(s){var a=i[s],u=1!=a.level;return nn(Zr(e,ot(r,u?a.to:a.from,u?"before":"after"),"line",t,n),o,l,!0)}),0,i.length-1),a=i[s];if(s>0){var u=1!=a.level,c=Zr(e,ot(r,u?a.from:a.to,u?"after":"before"),"line",t,n);nn(c,o,l,!0)&&c.top>l&&(a=i[s-1])}return a}function sn(e,t,r,n,i,o,l){var s=tn(e,t,n,l),a=s.begin,u=s.end;/\s/.test(t.text.charAt(u-1))&&u--;for(var c=null,h=null,f=0;f<i.length;f++){var d=i[f];if(!(d.from>=u||d.to<=a)){var p=Rr(e,n,1!=d.level?Math.min(u,d.to)-1:Math.max(a,d.from)).right,g=p<o?o-p+1e9:p-o;(!c||h>g)&&(c=d,h=g)}}return c||(c=i[i.length-1]),c.from<a&&(c={from:a,to:c.to,level:c.level}),c.to>u&&(c={from:c.from,to:u,level:c.level}),c}function an(e){if(null!=e.cachedTextHeight)return e.cachedTextHeight;if(null==zr){zr=A("pre",null,"CodeMirror-line-like");for(var t=0;t<49;++t)zr.appendChild(document.createTextNode("x")),zr.appendChild(A("br"));zr.appendChild(document.createTextNode("x"))}O(e.measure,zr);var r=zr.offsetHeight/50;return r>3&&(e.cachedTextHeight=r),N(e.measure),r||1}function un(e){if(null!=e.cachedCharWidth)return e.cachedCharWidth;var t=A("span","xxxxxxxxxx"),r=A("pre",[t],"CodeMirror-line-like");O(e.measure,r);var n=t.getBoundingClientRect(),i=(n.right-n.left)/10;return i>2&&(e.cachedCharWidth=i),i||10}function cn(e){for(var t=e.display,r={},n={},i=t.gutters.clientLeft,o=t.gutters.firstChild,l=0;o;o=o.nextSibling,++l){var s=e.display.gutterSpecs[l].className;r[s]=o.offsetLeft+o.clientLeft+i,n[s]=o.clientWidth}return{fixedPos:hn(t),gutterTotalWidth:t.gutters.offsetWidth,gutterLeft:r,gutterWidth:n,wrapperWidth:t.wrapper.clientWidth}}function hn(e){return e.scroller.getBoundingClientRect().left-e.sizer.getBoundingClientRect().left}function fn(e){var t=an(e.display),r=e.options.lineWrapping,n=r&&Math.max(5,e.display.scroller.clientWidth/un(e.display)-3);return function(i){if(Xt(e.doc,i))return 0;var o=0;if(i.widgets)for(var l=0;l<i.widgets.length;l++)i.widgets[l].height&&(o+=i.widgets[l].height);return r?o+(Math.ceil(i.text.length/n)||1)*t:o+t}}function dn(e){var t=e.doc,r=fn(e);t.iter((function(e){var t=r(e);t!=e.height&&et(e,t)}))}function pn(e,t,r,n){var i=e.display;if(!r&&"true"==Ne(t).getAttribute("cm-not-content"))return null;var o,l,s=i.lineSpace.getBoundingClientRect();try{o=t.clientX-s.left,l=t.clientY-s.top}catch(e){return null}var a,u=en(e,o,l);if(n&&u.xRel>0&&(a=Ze(e.doc,u.line).text).length==u.ch){var c=V(a,a.length,e.options.tabSize)-a.length;u=ot(u.line,Math.max(0,Math.round((o-Or(e.display).left)/un(e.display))-c))}return u}function gn(e,t){if(t>=e.display.viewTo)return null;if((t-=e.display.viewFrom)<0)return null;for(var r=e.display.view,n=0;n<r.length;n++)if((t-=r[n].size)<0)return n}function vn(e,t,r,n){null==t&&(t=e.doc.first),null==r&&(r=e.doc.first+e.doc.size),n||(n=0);var i=e.display;if(n&&r<i.viewTo&&(null==i.updateLineNumbers||i.updateLineNumbers>t)&&(i.updateLineNumbers=t),e.curOp.viewChanged=!0,t>=i.viewTo)Mt&&Kt(e.doc,t)<i.viewTo&&yn(e);else if(r<=i.viewFrom)Mt&&jt(e.doc,r+n)>i.viewFrom?yn(e):(i.viewFrom+=n,i.viewTo+=n);else if(t<=i.viewFrom&&r>=i.viewTo)yn(e);else if(t<=i.viewFrom){var o=bn(e,r,r+n,1);o?(i.view=i.view.slice(o.index),i.viewFrom=o.lineN,i.viewTo+=n):yn(e)}else if(r>=i.viewTo){var l=bn(e,t,t,-1);l?(i.view=i.view.slice(0,l.index),i.viewTo=l.lineN):yn(e)}else{var s=bn(e,t,t,-1),a=bn(e,r,r+n,1);s&&a?(i.view=i.view.slice(0,s.index).concat(ur(e,s.lineN,a.lineN)).concat(i.view.slice(a.index)),i.viewTo+=n):yn(e)}var u=i.externalMeasured;u&&(r<u.lineN?u.lineN+=n:t<u.lineN+u.size&&(i.externalMeasured=null))}function mn(e,t,r){e.curOp.viewChanged=!0;var n=e.display,i=e.display.externalMeasured;if(i&&t>=i.lineN&&t<i.lineN+i.size&&(n.externalMeasured=null),!(t<n.viewFrom||t>=n.viewTo)){var o=n.view[gn(e,t)];if(null!=o.node){var l=o.changes||(o.changes=[]);-1==j(l,r)&&l.push(r)}}}function yn(e){e.display.viewFrom=e.display.viewTo=e.doc.first,e.display.view=[],e.display.viewOffset=0}function bn(e,t,r,n){var i,o=gn(e,t),l=e.display.view;if(!Mt||r==e.doc.first+e.doc.size)return{index:o,lineN:r};for(var s=e.display.viewFrom,a=0;a<o;a++)s+=l[a].size;if(s!=t){if(n>0){if(o==l.length-1)return null;i=s+l[o].size-t,o++}else i=s-t;t+=i,r+=i}for(;Kt(e.doc,r)!=r;){if(o==(n<0?0:l.length-1))return null;r+=n*l[o-(n<0?1:0)].size,o+=n}return{index:o,lineN:r}}function wn(e){for(var t=e.display.view,r=0,n=0;n<t.length;n++){var i=t[n];i.hidden||i.node&&!i.changes||++r}return r}function xn(e){e.display.input.showSelection(e.display.input.prepareSelection())}function Cn(e,t){void 0===t&&(t=!0);var r=e.doc,n={},i=n.cursors=document.createDocumentFragment(),o=n.selection=document.createDocumentFragment(),l=e.options.$customCursor;l&&(t=!0);for(var s=0;s<r.sel.ranges.length;s++)if(t||s!=r.sel.primIndex){var a=r.sel.ranges[s];if(!(a.from().line>=e.display.viewTo||a.to().line<e.display.viewFrom)){var u=a.empty();if(l){var c=l(e,a);c&&Sn(e,c,i)}else(u||e.options.showCursorWhenSelecting)&&Sn(e,a.head,i);u||kn(e,a,o)}}return n}function Sn(e,t,r){var n=Zr(e,t,"div",null,null,!e.options.singleCursorHeightPerLine),i=r.appendChild(A("div"," ","CodeMirror-cursor"));if(i.style.left=n.left+"px",i.style.top=n.top+"px",i.style.height=Math.max(0,n.bottom-n.top)*e.options.cursorHeight+"px",/\bcm-fat-cursor\b/.test(e.getWrapperElement().className)){var o=qr(e,t,"div",null,null),l=o.right-o.left;i.style.width=(l>0?l:e.defaultCharWidth())+"px"}if(n.other){var s=r.appendChild(A("div"," ","CodeMirror-cursor CodeMirror-secondarycursor"));s.style.display="",s.style.left=n.other.left+"px",s.style.top=n.other.top+"px",s.style.height=.85*(n.other.bottom-n.other.top)+"px"}}function Ln(e,t){return e.top-t.top||e.left-t.left}function kn(e,t,r){var n=e.display,i=e.doc,o=document.createDocumentFragment(),l=Or(e.display),s=l.left,a=Math.max(n.sizerWidth,Dr(e)-n.sizer.offsetLeft)-l.right,u="ltr"==i.direction;function c(e,t,r,n){t<0&&(t=0),t=Math.round(t),n=Math.round(n),o.appendChild(A("div",null,"CodeMirror-selected","position: absolute; left: "+e+"px;\n                             top: "+t+"px; width: "+(null==r?a-e:r)+"px;\n                             height: "+(n-t)+"px"))}function h(t,r,n){var o,l,h=Ze(i,t),f=h.text.length;function d(r,n){return qr(e,ot(t,r),"div",h,n)}function p(t,r,n){var i=rn(e,h,null,t),o="ltr"==r==("after"==n)?"left":"right";return d("after"==n?i.begin:i.end-(/\s/.test(h.text.charAt(i.end-1))?2:1),o)[o]}var g=pe(h,i.direction);return function(e,t,r,n){if(!e)return n(t,r,"ltr",0);for(var i=!1,o=0;o<e.length;++o){var l=e[o];(l.from<r&&l.to>t||t==r&&l.to==t)&&(n(Math.max(l.from,t),Math.min(l.to,r),1==l.level?"rtl":"ltr",o),i=!0)}i||n(t,r,"ltr")}(g,r||0,null==n?f:n,(function(e,t,i,h){var v="ltr"==i,m=d(e,v?"left":"right"),y=d(t-1,v?"right":"left"),b=null==r&&0==e,w=null==n&&t==f,x=0==h,C=!g||h==g.length-1;if(y.top-m.top<=3){var S=(u?w:b)&&C,L=(u?b:w)&&x?s:(v?m:y).left,k=S?a:(v?y:m).right;c(L,m.top,k-L,m.bottom)}else{var T,M,N,O;v?(T=u&&b&&x?s:m.left,M=u?a:p(e,i,"before"),N=u?s:p(t,i,"after"),O=u&&w&&C?a:y.right):(T=u?p(e,i,"before"):s,M=!u&&b&&x?a:m.right,N=!u&&w&&C?s:y.left,O=u?p(t,i,"after"):a),c(T,m.top,M-T,m.bottom),m.bottom<y.top&&c(s,m.bottom,null,y.top),c(N,y.top,O-N,y.bottom)}(!o||Ln(m,o)<0)&&(o=m),Ln(y,o)<0&&(o=y),(!l||Ln(m,l)<0)&&(l=m),Ln(y,l)<0&&(l=y)})),{start:o,end:l}}var f=t.from(),d=t.to();if(f.line==d.line)h(f.line,f.ch,d.ch);else{var p=Ze(i,f.line),g=Ze(i,d.line),v=Vt(p)==Vt(g),m=h(f.line,f.ch,v?p.text.length+1:null).end,y=h(d.line,v?0:null,d.ch).start;v&&(m.top<y.top-2?(c(m.right,m.top,null,m.bottom),c(s,y.top,y.left,y.bottom)):c(m.right,m.top,y.left-m.right,m.bottom)),m.bottom<y.top&&c(s,m.bottom,null,y.top)}r.appendChild(o)}function Tn(e){if(e.state.focused){var t=e.display;clearInterval(t.blinker);var r=!0;t.cursorDiv.style.visibility="",e.options.cursorBlinkRate>0?t.blinker=setInterval((function(){e.hasFocus()||An(e),t.cursorDiv.style.visibility=(r=!r)?"":"hidden"}),e.options.cursorBlinkRate):e.options.cursorBlinkRate<0&&(t.cursorDiv.style.visibility="hidden")}}function Mn(e){e.hasFocus()||(e.display.input.focus(),e.state.focused||On(e))}function Nn(e){e.state.delayingBlurEvent=!0,setTimeout((function(){e.state.delayingBlurEvent&&(e.state.delayingBlurEvent=!1,e.state.focused&&An(e))}),100)}function On(e,t){e.state.delayingBlurEvent&&!e.state.draggingText&&(e.state.delayingBlurEvent=!1),"nocursor"!=e.options.readOnly&&(e.state.focused||(be(e,"focus",e,t),e.state.focused=!0,F(e.display.wrapper,"CodeMirror-focused"),e.curOp||e.display.selForContextMenu==e.doc.sel||(e.display.input.reset(),a&&setTimeout((function(){return e.display.input.reset(!0)}),20)),e.display.input.receivedFocus()),Tn(e))}function An(e,t){e.state.delayingBlurEvent||(e.state.focused&&(be(e,"blur",e,t),e.state.focused=!1,M(e.display.wrapper,"CodeMirror-focused")),clearInterval(e.display.blinker),setTimeout((function(){e.state.focused||(e.display.shift=!1)}),150))}function Dn(e){for(var t=e.display,r=t.lineDiv.offsetTop,n=Math.max(0,t.scroller.getBoundingClientRect().top),i=t.lineDiv.getBoundingClientRect().top,o=0,a=0;a<t.view.length;a++){var u=t.view[a],c=e.options.lineWrapping,h=void 0,f=0;if(!u.hidden){if(i+=u.line.height,l&&s<8){var d=u.node.offsetTop+u.node.offsetHeight;h=d-r,r=d}else{var p=u.node.getBoundingClientRect();h=p.bottom-p.top,!c&&u.text.firstChild&&(f=u.text.firstChild.getBoundingClientRect().right-p.left-1)}var g=u.line.height-h;if((g>.005||g<-.005)&&(i<n&&(o-=g),et(u.line,h),Wn(u.line),u.rest))for(var v=0;v<u.rest.length;v++)Wn(u.rest[v]);if(f>e.display.sizerWidth){var m=Math.ceil(f/un(e.display));m>e.display.maxLineLength&&(e.display.maxLineLength=m,e.display.maxLine=u.line,e.display.maxLineChanged=!0)}}}Math.abs(o)>2&&(t.scroller.scrollTop+=o)}function Wn(e){if(e.widgets)for(var t=0;t<e.widgets.length;++t){var r=e.widgets[t],n=r.node.parentNode;n&&(r.height=n.offsetHeight)}}function Hn(e,t,r){var n=r&&null!=r.top?Math.max(0,r.top):e.scroller.scrollTop;n=Math.floor(n-Mr(e));var i=r&&null!=r.bottom?r.bottom:n+e.wrapper.clientHeight,o=rt(t,n),l=rt(t,i);if(r&&r.ensure){var s=r.ensure.from.line,a=r.ensure.to.line;s<o?(o=s,l=rt(t,$t(Ze(t,s))+e.wrapper.clientHeight)):Math.min(a,t.lastLine())>=l&&(o=rt(t,$t(Ze(t,a))-e.wrapper.clientHeight),l=a)}return{from:o,to:Math.max(l,o+1)}}function Fn(e,t){var r=e.display,n=an(e.display);t.top<0&&(t.top=0);var i=e.curOp&&null!=e.curOp.scrollTop?e.curOp.scrollTop:r.scroller.scrollTop,o=Wr(e),l={};t.bottom-t.top>o&&(t.bottom=t.top+o);var s=e.doc.height+Nr(r),a=t.top<n,u=t.bottom>s-n;if(t.top<i)l.scrollTop=a?0:t.top;else if(t.bottom>i+o){var c=Math.min(t.top,(u?s:t.bottom)-o);c!=i&&(l.scrollTop=c)}var h=e.options.fixedGutter?0:r.gutters.offsetWidth,f=e.curOp&&null!=e.curOp.scrollLeft?e.curOp.scrollLeft:r.scroller.scrollLeft-h,d=Dr(e)-r.gutters.offsetWidth,p=t.right-t.left>d;return p&&(t.right=t.left+d),t.left<10?l.scrollLeft=0:t.left<f?l.scrollLeft=Math.max(0,t.left+h-(p?0:10)):t.right>d+f-3&&(l.scrollLeft=t.right+(p?0:10)-d),l}function Pn(e,t){null!=t&&(zn(e),e.curOp.scrollTop=(null==e.curOp.scrollTop?e.doc.scrollTop:e.curOp.scrollTop)+t)}function En(e){zn(e);var t=e.getCursor();e.curOp.scrollToPos={from:t,to:t,margin:e.options.cursorScrollMargin}}function Rn(e,t,r){null==t&&null==r||zn(e),null!=t&&(e.curOp.scrollLeft=t),null!=r&&(e.curOp.scrollTop=r)}function zn(e){var t=e.curOp.scrollToPos;t&&(e.curOp.scrollToPos=null,In(e,Qr(e,t.from),Qr(e,t.to),t.margin))}function In(e,t,r,n){var i=Fn(e,{left:Math.min(t.left,r.left),top:Math.min(t.top,r.top)-n,right:Math.max(t.right,r.right),bottom:Math.max(t.bottom,r.bottom)+n});Rn(e,i.scrollLeft,i.scrollTop)}function Bn(e,t){Math.abs(e.doc.scrollTop-t)<2||(r||di(e,{top:t}),Gn(e,t,!0),r&&di(e),ai(e,100))}function Gn(e,t,r){t=Math.max(0,Math.min(e.display.scroller.scrollHeight-e.display.scroller.clientHeight,t)),(e.display.scroller.scrollTop!=t||r)&&(e.doc.scrollTop=t,e.display.scrollbars.setScrollTop(t),e.display.scroller.scrollTop!=t&&(e.display.scroller.scrollTop=t))}function Un(e,t,r,n){t=Math.max(0,Math.min(t,e.display.scroller.scrollWidth-e.display.scroller.clientWidth)),(r?t==e.doc.scrollLeft:Math.abs(e.doc.scrollLeft-t)<2)&&!n||(e.doc.scrollLeft=t,vi(e),e.display.scroller.scrollLeft!=t&&(e.display.scroller.scrollLeft=t),e.display.scrollbars.setScrollLeft(t))}function Vn(e){var t=e.display,r=t.gutters.offsetWidth,n=Math.round(e.doc.height+Nr(e.display));return{clientHeight:t.scroller.clientHeight,viewHeight:t.wrapper.clientHeight,scrollWidth:t.scroller.scrollWidth,clientWidth:t.scroller.clientWidth,viewWidth:t.wrapper.clientWidth,barLeft:e.options.fixedGutter?r:0,docHeight:n,scrollHeight:n+Ar(e)+t.barHeight,nativeBarWidth:t.nativeBarWidth,gutterWidth:r}}var Kn=function(e,t,r){this.cm=r;var n=this.vert=A("div",[A("div",null,null,"min-width: 1px")],"CodeMirror-vscrollbar"),i=this.horiz=A("div",[A("div",null,null,"height: 100%; min-height: 1px")],"CodeMirror-hscrollbar");n.tabIndex=i.tabIndex=-1,e(n),e(i),ve(n,"scroll",(function(){n.clientHeight&&t(n.scrollTop,"vertical")})),ve(i,"scroll",(function(){i.clientWidth&&t(i.scrollLeft,"horizontal")})),this.checkedZeroWidth=!1,l&&s<8&&(this.horiz.style.minHeight=this.vert.style.minWidth="18px")};Kn.prototype.update=function(e){var t=e.scrollWidth>e.clientWidth+1,r=e.scrollHeight>e.clientHeight+1,n=e.nativeBarWidth;if(r){this.vert.style.display="block",this.vert.style.bottom=t?n+"px":"0";var i=e.viewHeight-(t?n:0);this.vert.firstChild.style.height=Math.max(0,e.scrollHeight-e.clientHeight+i)+"px"}else this.vert.scrollTop=0,this.vert.style.display="",this.vert.firstChild.style.height="0";if(t){this.horiz.style.display="block",this.horiz.style.right=r?n+"px":"0",this.horiz.style.left=e.barLeft+"px";var o=e.viewWidth-e.barLeft-(r?n:0);this.horiz.firstChild.style.width=Math.max(0,e.scrollWidth-e.clientWidth+o)+"px"}else this.horiz.style.display="",this.horiz.firstChild.style.width="0";return!this.checkedZeroWidth&&e.clientHeight>0&&(0==n&&this.zeroWidthHack(),this.checkedZeroWidth=!0),{right:r?n:0,bottom:t?n:0}},Kn.prototype.setScrollLeft=function(e){this.horiz.scrollLeft!=e&&(this.horiz.scrollLeft=e),this.disableHoriz&&this.enableZeroWidthBar(this.horiz,this.disableHoriz,"horiz")},Kn.prototype.setScrollTop=function(e){this.vert.scrollTop!=e&&(this.vert.scrollTop=e),this.disableVert&&this.enableZeroWidthBar(this.vert,this.disableVert,"vert")},Kn.prototype.zeroWidthHack=function(){var e=b&&!p?"12px":"18px";this.horiz.style.height=this.vert.style.width=e,this.horiz.style.visibility=this.vert.style.visibility="hidden",this.disableHoriz=new K,this.disableVert=new K},Kn.prototype.enableZeroWidthBar=function(e,t,r){e.style.visibility="",t.set(1e3,(function n(){var i=e.getBoundingClientRect();("vert"==r?document.elementFromPoint(i.right-1,(i.top+i.bottom)/2):document.elementFromPoint((i.right+i.left)/2,i.bottom-1))!=e?e.style.visibility="hidden":t.set(1e3,n)}))},Kn.prototype.clear=function(){var e=this.horiz.parentNode;e.removeChild(this.horiz),e.removeChild(this.vert)};var jn=function(){};function Xn(e,t){t||(t=Vn(e));var r=e.display.barWidth,n=e.display.barHeight;Yn(e,t);for(var i=0;i<4&&r!=e.display.barWidth||n!=e.display.barHeight;i++)r!=e.display.barWidth&&e.options.lineWrapping&&Dn(e),Yn(e,Vn(e)),r=e.display.barWidth,n=e.display.barHeight}function Yn(e,t){var r=e.display,n=r.scrollbars.update(t);r.sizer.style.paddingRight=(r.barWidth=n.right)+"px",r.sizer.style.paddingBottom=(r.barHeight=n.bottom)+"px",r.heightForcer.style.borderBottom=n.bottom+"px solid transparent",n.right&&n.bottom?(r.scrollbarFiller.style.display="block",r.scrollbarFiller.style.height=n.bottom+"px",r.scrollbarFiller.style.width=n.right+"px"):r.scrollbarFiller.style.display="",n.bottom&&e.options.coverGutterNextToScrollbar&&e.options.fixedGutter?(r.gutterFiller.style.display="block",r.gutterFiller.style.height=n.bottom+"px",r.gutterFiller.style.width=t.gutterWidth+"px"):r.gutterFiller.style.display=""}jn.prototype.update=function(){return{bottom:0,right:0}},jn.prototype.setScrollLeft=function(){},jn.prototype.setScrollTop=function(){},jn.prototype.clear=function(){};var $n={native:Kn,null:jn};function _n(e){e.display.scrollbars&&(e.display.scrollbars.clear(),e.display.scrollbars.addClass&&M(e.display.wrapper,e.display.scrollbars.addClass)),e.display.scrollbars=new $n[e.options.scrollbarStyle]((function(t){e.display.wrapper.insertBefore(t,e.display.scrollbarFiller),ve(t,"mousedown",(function(){e.state.focused&&setTimeout((function(){return e.display.input.focus()}),0)})),t.setAttribute("cm-not-content","true")}),(function(t,r){"horizontal"==r?Un(e,t):Bn(e,t)}),e),e.display.scrollbars.addClass&&F(e.display.wrapper,e.display.scrollbars.addClass)}var qn=0;function Zn(e){var t;e.curOp={cm:e,viewChanged:!1,startHeight:e.doc.height,forceUpdate:!1,updateInput:0,typing:!1,changeObjs:null,cursorActivityHandlers:null,cursorActivityCalled:0,selectionChanged:!1,updateMaxLine:!1,scrollLeft:null,scrollTop:null,scrollToPos:null,focus:!1,id:++qn,markArrays:null},t=e.curOp,cr?cr.ops.push(t):t.ownsGroup=cr={ops:[t],delayedCallbacks:[]}}function Qn(e){var t=e.curOp;t&&function(e,t){var r=e.ownsGroup;if(r)try{!function(e){var t=e.delayedCallbacks,r=0;do{for(;r<t.length;r++)t[r].call(null);for(var n=0;n<e.ops.length;n++){var i=e.ops[n];if(i.cursorActivityHandlers)for(;i.cursorActivityCalled<i.cursorActivityHandlers.length;)i.cursorActivityHandlers[i.cursorActivityCalled++].call(null,i.cm)}}while(r<t.length)}(r)}finally{cr=null,t(r)}}(t,(function(e){for(var t=0;t<e.ops.length;t++)e.ops[t].cm.curOp=null;!function(e){for(var t=e.ops,r=0;r<t.length;r++)Jn(t[r]);for(var n=0;n<t.length;n++)ei(t[n]);for(var i=0;i<t.length;i++)ti(t[i]);for(var o=0;o<t.length;o++)ri(t[o]);for(var l=0;l<t.length;l++)ni(t[l])}(e)}))}function Jn(e){var t=e.cm,r=t.display;!function(e){var t=e.display;!t.scrollbarsClipped&&t.scroller.offsetWidth&&(t.nativeBarWidth=t.scroller.offsetWidth-t.scroller.clientWidth,t.heightForcer.style.height=Ar(e)+"px",t.sizer.style.marginBottom=-t.nativeBarWidth+"px",t.sizer.style.borderRightWidth=Ar(e)+"px",t.scrollbarsClipped=!0)}(t),e.updateMaxLine&&qt(t),e.mustUpdate=e.viewChanged||e.forceUpdate||null!=e.scrollTop||e.scrollToPos&&(e.scrollToPos.from.line<r.viewFrom||e.scrollToPos.to.line>=r.viewTo)||r.maxLineChanged&&t.options.lineWrapping,e.update=e.mustUpdate&&new ci(t,e.mustUpdate&&{top:e.scrollTop,ensure:e.scrollToPos},e.forceUpdate)}function ei(e){e.updatedDisplay=e.mustUpdate&&hi(e.cm,e.update)}function ti(e){var t=e.cm,r=t.display;e.updatedDisplay&&Dn(t),e.barMeasure=Vn(t),r.maxLineChanged&&!t.options.lineWrapping&&(e.adjustWidthTo=Fr(t,r.maxLine,r.maxLine.text.length).left+3,t.display.sizerWidth=e.adjustWidthTo,e.barMeasure.scrollWidth=Math.max(r.scroller.clientWidth,r.sizer.offsetLeft+e.adjustWidthTo+Ar(t)+t.display.barWidth),e.maxScrollLeft=Math.max(0,r.sizer.offsetLeft+e.adjustWidthTo-Dr(t))),(e.updatedDisplay||e.selectionChanged)&&(e.preparedSelection=r.input.prepareSelection())}function ri(e){var t=e.cm;null!=e.adjustWidthTo&&(t.display.sizer.style.minWidth=e.adjustWidthTo+"px",e.maxScrollLeft<t.doc.scrollLeft&&Un(t,Math.min(t.display.scroller.scrollLeft,e.maxScrollLeft),!0),t.display.maxLineChanged=!1);var r=e.focus&&e.focus==H(z(t));e.preparedSelection&&t.display.input.showSelection(e.preparedSelection,r),(e.updatedDisplay||e.startHeight!=t.doc.height)&&Xn(t,e.barMeasure),e.updatedDisplay&&gi(t,e.barMeasure),e.selectionChanged&&Tn(t),t.state.focused&&e.updateInput&&t.display.input.reset(e.typing),r&&Mn(e.cm)}function ni(e){var t=e.cm,r=t.display,n=t.doc;if(e.updatedDisplay&&fi(t,e.update),null==r.wheelStartX||null==e.scrollTop&&null==e.scrollLeft&&!e.scrollToPos||(r.wheelStartX=r.wheelStartY=null),null!=e.scrollTop&&Gn(t,e.scrollTop,e.forceScroll),null!=e.scrollLeft&&Un(t,e.scrollLeft,!0,!0),e.scrollToPos){var i=function(e,t,r,n){var i;null==n&&(n=0),e.options.lineWrapping||t!=r||(r="before"==t.sticky?ot(t.line,t.ch+1,"before"):t,t=t.ch?ot(t.line,"before"==t.sticky?t.ch-1:t.ch,"after"):t);for(var o=0;o<5;o++){var l=!1,s=Zr(e,t),a=r&&r!=t?Zr(e,r):s,u=Fn(e,i={left:Math.min(s.left,a.left),top:Math.min(s.top,a.top)-n,right:Math.max(s.left,a.left),bottom:Math.max(s.bottom,a.bottom)+n}),c=e.doc.scrollTop,h=e.doc.scrollLeft;if(null!=u.scrollTop&&(Bn(e,u.scrollTop),Math.abs(e.doc.scrollTop-c)>1&&(l=!0)),null!=u.scrollLeft&&(Un(e,u.scrollLeft),Math.abs(e.doc.scrollLeft-h)>1&&(l=!0)),!l)break}return i}(t,ft(n,e.scrollToPos.from),ft(n,e.scrollToPos.to),e.scrollToPos.margin);!function(e,t){if(!we(e,"scrollCursorIntoView")){var r=e.display,n=r.sizer.getBoundingClientRect(),i=null,o=r.wrapper.ownerDocument;if(t.top+n.top<0?i=!0:t.bottom+n.top>(o.defaultView.innerHeight||o.documentElement.clientHeight)&&(i=!1),null!=i&&!g){var l=A("div","​",null,"position: absolute;\n                         top: "+(t.top-r.viewOffset-Mr(e.display))+"px;\n                         height: "+(t.bottom-t.top+Ar(e)+r.barHeight)+"px;\n                         left: "+t.left+"px; width: "+Math.max(2,t.right-t.left)+"px;");e.display.lineSpace.appendChild(l),l.scrollIntoView(i),e.display.lineSpace.removeChild(l)}}}(t,i)}var o=e.maybeHiddenMarkers,l=e.maybeUnhiddenMarkers;if(o)for(var s=0;s<o.length;++s)o[s].lines.length||be(o[s],"hide");if(l)for(var a=0;a<l.length;++a)l[a].lines.length&&be(l[a],"unhide");r.wrapper.offsetHeight&&(n.scrollTop=t.display.scroller.scrollTop),e.changeObjs&&be(t,"changes",t,e.changeObjs),e.update&&e.update.finish()}function ii(e,t){if(e.curOp)return t();Zn(e);try{return t()}finally{Qn(e)}}function oi(e,t){return function(){if(e.curOp)return t.apply(e,arguments);Zn(e);try{return t.apply(e,arguments)}finally{Qn(e)}}}function li(e){return function(){if(this.curOp)return e.apply(this,arguments);Zn(this);try{return e.apply(this,arguments)}finally{Qn(this)}}}function si(e){return function(){var t=this.cm;if(!t||t.curOp)return e.apply(this,arguments);Zn(t);try{return e.apply(this,arguments)}finally{Qn(t)}}}function ai(e,t){e.doc.highlightFrontier<e.display.viewTo&&e.state.highlight.set(t,G(ui,e))}function ui(e){var t=e.doc;if(!(t.highlightFrontier>=e.display.viewTo)){var r=+new Date+e.options.workTime,n=yt(e,t.highlightFrontier),i=[];t.iter(n.line,Math.min(t.first+t.size,e.display.viewTo+500),(function(o){if(n.line>=e.display.viewFrom){var l=o.styles,s=o.text.length>e.options.maxHighlightLength?Ye(t.mode,n.state):null,a=vt(e,o,n,!0);s&&(n.state=s),o.styles=a.styles;var u=o.styleClasses,c=a.classes;c?o.styleClasses=c:u&&(o.styleClasses=null);for(var h=!l||l.length!=o.styles.length||u!=c&&(!u||!c||u.bgClass!=c.bgClass||u.textClass!=c.textClass),f=0;!h&&f<l.length;++f)h=l[f]!=o.styles[f];h&&i.push(n.line),o.stateAfter=n.save(),n.nextLine()}else o.text.length<=e.options.maxHighlightLength&&bt(e,o.text,n),o.stateAfter=n.line%5==0?n.save():null,n.nextLine();if(+new Date>r)return ai(e,e.options.workDelay),!0})),t.highlightFrontier=n.line,t.modeFrontier=Math.max(t.modeFrontier,n.line),i.length&&ii(e,(function(){for(var t=0;t<i.length;t++)mn(e,i[t],"text")}))}}var ci=function(e,t,r){var n=e.display;this.viewport=t,this.visible=Hn(n,e.doc,t),this.editorIsHidden=!n.wrapper.offsetWidth,this.wrapperHeight=n.wrapper.clientHeight,this.wrapperWidth=n.wrapper.clientWidth,this.oldDisplayWidth=Dr(e),this.force=r,this.dims=cn(e),this.events=[]};function hi(e,t){var r=e.display,n=e.doc;if(t.editorIsHidden)return yn(e),!1;if(!t.force&&t.visible.from>=r.viewFrom&&t.visible.to<=r.viewTo&&(null==r.updateLineNumbers||r.updateLineNumbers>=r.viewTo)&&r.renderedView==r.view&&0==wn(e))return!1;mi(e)&&(yn(e),t.dims=cn(e));var i=n.first+n.size,o=Math.max(t.visible.from-e.options.viewportMargin,n.first),l=Math.min(i,t.visible.to+e.options.viewportMargin);r.viewFrom<o&&o-r.viewFrom<20&&(o=Math.max(n.first,r.viewFrom)),r.viewTo>l&&r.viewTo-l<20&&(l=Math.min(i,r.viewTo)),Mt&&(o=Kt(e.doc,o),l=jt(e.doc,l));var s=o!=r.viewFrom||l!=r.viewTo||r.lastWrapHeight!=t.wrapperHeight||r.lastWrapWidth!=t.wrapperWidth;!function(e,t,r){var n=e.display;0==n.view.length||t>=n.viewTo||r<=n.viewFrom?(n.view=ur(e,t,r),n.viewFrom=t):(n.viewFrom>t?n.view=ur(e,t,n.viewFrom).concat(n.view):n.viewFrom<t&&(n.view=n.view.slice(gn(e,t))),n.viewFrom=t,n.viewTo<r?n.view=n.view.concat(ur(e,n.viewTo,r)):n.viewTo>r&&(n.view=n.view.slice(0,gn(e,r)))),n.viewTo=r}(e,o,l),r.viewOffset=$t(Ze(e.doc,r.viewFrom)),e.display.mover.style.top=r.viewOffset+"px";var u=wn(e);if(!s&&0==u&&!t.force&&r.renderedView==r.view&&(null==r.updateLineNumbers||r.updateLineNumbers>=r.viewTo))return!1;var c=function(e){if(e.hasFocus())return null;var t=H(z(e));if(!t||!W(e.display.lineDiv,t))return null;var r={activeElt:t};if(window.getSelection){var n=B(e).getSelection();n.anchorNode&&n.extend&&W(e.display.lineDiv,n.anchorNode)&&(r.anchorNode=n.anchorNode,r.anchorOffset=n.anchorOffset,r.focusNode=n.focusNode,r.focusOffset=n.focusOffset)}return r}(e);return u>4&&(r.lineDiv.style.display="none"),function(e,t,r){var n=e.display,i=e.options.lineNumbers,o=n.lineDiv,l=o.firstChild;function s(t){var r=t.nextSibling;return a&&b&&e.display.currentWheelTarget==t?t.style.display="none":t.parentNode.removeChild(t),r}for(var u=n.view,c=n.viewFrom,h=0;h<u.length;h++){var f=u[h];if(f.hidden);else if(f.node&&f.node.parentNode==o){for(;l!=f.node;)l=s(l);var d=i&&null!=t&&t<=c&&f.lineNumber;f.changes&&(j(f.changes,"gutter")>-1&&(d=!1),pr(e,f,c,r)),d&&(N(f.lineNumber),f.lineNumber.appendChild(document.createTextNode(it(e.options,c)))),l=f.node.nextSibling}else{var p=xr(e,f,c,r);o.insertBefore(p,l)}c+=f.size}for(;l;)l=s(l)}(e,r.updateLineNumbers,t.dims),u>4&&(r.lineDiv.style.display=""),r.renderedView=r.view,function(e){if(e&&e.activeElt&&e.activeElt!=H(I(e.activeElt))&&(e.activeElt.focus(),!/^(INPUT|TEXTAREA)$/.test(e.activeElt.nodeName)&&e.anchorNode&&W(document.body,e.anchorNode)&&W(document.body,e.focusNode))){var t=e.activeElt.ownerDocument,r=t.defaultView.getSelection(),n=t.createRange();n.setEnd(e.anchorNode,e.anchorOffset),n.collapse(!1),r.removeAllRanges(),r.addRange(n),r.extend(e.focusNode,e.focusOffset)}}(c),N(r.cursorDiv),N(r.selectionDiv),r.gutters.style.height=r.sizer.style.minHeight=0,s&&(r.lastWrapHeight=t.wrapperHeight,r.lastWrapWidth=t.wrapperWidth,ai(e,400)),r.updateLineNumbers=null,!0}function fi(e,t){for(var r=t.viewport,n=!0;;n=!1){if(n&&e.options.lineWrapping&&t.oldDisplayWidth!=Dr(e))n&&(t.visible=Hn(e.display,e.doc,r));else if(r&&null!=r.top&&(r={top:Math.min(e.doc.height+Nr(e.display)-Wr(e),r.top)}),t.visible=Hn(e.display,e.doc,r),t.visible.from>=e.display.viewFrom&&t.visible.to<=e.display.viewTo)break;if(!hi(e,t))break;Dn(e);var i=Vn(e);xn(e),Xn(e,i),gi(e,i),t.force=!1}t.signal(e,"update",e),e.display.viewFrom==e.display.reportedViewFrom&&e.display.viewTo==e.display.reportedViewTo||(t.signal(e,"viewportChange",e,e.display.viewFrom,e.display.viewTo),e.display.reportedViewFrom=e.display.viewFrom,e.display.reportedViewTo=e.display.viewTo)}function di(e,t){var r=new ci(e,t);if(hi(e,r)){Dn(e),fi(e,r);var n=Vn(e);xn(e),Xn(e,n),gi(e,n),r.finish()}}function pi(e){var t=e.gutters.offsetWidth;e.sizer.style.marginLeft=t+"px",fr(e,"gutterChanged",e)}function gi(e,t){e.display.sizer.style.minHeight=t.docHeight+"px",e.display.heightForcer.style.top=t.docHeight+"px",e.display.gutters.style.height=t.docHeight+e.display.barHeight+Ar(e)+"px"}function vi(e){var t=e.display,r=t.view;if(t.alignWidgets||t.gutters.firstChild&&e.options.fixedGutter){for(var n=hn(t)-t.scroller.scrollLeft+e.doc.scrollLeft,i=t.gutters.offsetWidth,o=n+"px",l=0;l<r.length;l++)if(!r[l].hidden){e.options.fixedGutter&&(r[l].gutter&&(r[l].gutter.style.left=o),r[l].gutterBackground&&(r[l].gutterBackground.style.left=o));var s=r[l].alignable;if(s)for(var a=0;a<s.length;a++)s[a].style.left=o}e.options.fixedGutter&&(t.gutters.style.left=n+i+"px")}}function mi(e){if(!e.options.lineNumbers)return!1;var t=e.doc,r=it(e.options,t.first+t.size-1),n=e.display;if(r.length!=n.lineNumChars){var i=n.measure.appendChild(A("div",[A("div",r)],"CodeMirror-linenumber CodeMirror-gutter-elt")),o=i.firstChild.offsetWidth,l=i.offsetWidth-o;return n.lineGutter.style.width="",n.lineNumInnerWidth=Math.max(o,n.lineGutter.offsetWidth-l)+1,n.lineNumWidth=n.lineNumInnerWidth+l,n.lineNumChars=n.lineNumInnerWidth?r.length:-1,n.lineGutter.style.width=n.lineNumWidth+"px",pi(e.display),!0}return!1}function yi(e,t){for(var r=[],n=!1,i=0;i<e.length;i++){var o=e[i],l=null;if("string"!=typeof o&&(l=o.style,o=o.className),"CodeMirror-linenumbers"==o){if(!t)continue;n=!0}r.push({className:o,style:l})}return t&&!n&&r.push({className:"CodeMirror-linenumbers",style:null}),r}function bi(e){var t=e.gutters,r=e.gutterSpecs;N(t),e.lineGutter=null;for(var n=0;n<r.length;++n){var i=r[n],o=i.className,l=i.style,s=t.appendChild(A("div",null,"CodeMirror-gutter "+o));l&&(s.style.cssText=l),"CodeMirror-linenumbers"==o&&(e.lineGutter=s,s.style.width=(e.lineNumWidth||1)+"px")}t.style.display=r.length?"":"none",pi(e)}function wi(e){bi(e.display),vn(e),vi(e)}function xi(e,t,n,i){var o=this;this.input=n,o.scrollbarFiller=A("div",null,"CodeMirror-scrollbar-filler"),o.scrollbarFiller.setAttribute("cm-not-content","true"),o.gutterFiller=A("div",null,"CodeMirror-gutter-filler"),o.gutterFiller.setAttribute("cm-not-content","true"),o.lineDiv=D("div",null,"CodeMirror-code"),o.selectionDiv=A("div",null,null,"position: relative; z-index: 1"),o.cursorDiv=A("div",null,"CodeMirror-cursors"),o.measure=A("div",null,"CodeMirror-measure"),o.lineMeasure=A("div",null,"CodeMirror-measure"),o.lineSpace=D("div",[o.measure,o.lineMeasure,o.selectionDiv,o.cursorDiv,o.lineDiv],null,"position: relative; outline: none");var u=D("div",[o.lineSpace],"CodeMirror-lines");o.mover=A("div",[u],null,"position: relative"),o.sizer=A("div",[o.mover],"CodeMirror-sizer"),o.sizerWidth=null,o.heightForcer=A("div",null,null,"position: absolute; height: 50px; width: 1px;"),o.gutters=A("div",null,"CodeMirror-gutters"),o.lineGutter=null,o.scroller=A("div",[o.sizer,o.heightForcer,o.gutters],"CodeMirror-scroll"),o.scroller.setAttribute("tabIndex","-1"),o.wrapper=A("div",[o.scrollbarFiller,o.gutterFiller,o.scroller],"CodeMirror"),c&&105===h&&(o.wrapper.style.clipPath="inset(0px)"),o.wrapper.setAttribute("translate","no"),l&&s<8&&(o.gutters.style.zIndex=-1,o.scroller.style.paddingRight=0),a||r&&y||(o.scroller.draggable=!0),e&&(e.appendChild?e.appendChild(o.wrapper):e(o.wrapper)),o.viewFrom=o.viewTo=t.first,o.reportedViewFrom=o.reportedViewTo=t.first,o.view=[],o.renderedView=null,o.externalMeasured=null,o.viewOffset=0,o.lastWrapHeight=o.lastWrapWidth=0,o.updateLineNumbers=null,o.nativeBarWidth=o.barHeight=o.barWidth=0,o.scrollbarsClipped=!1,o.lineNumWidth=o.lineNumInnerWidth=o.lineNumChars=null,o.alignWidgets=!1,o.cachedCharWidth=o.cachedTextHeight=o.cachedPaddingH=null,o.maxLine=null,o.maxLineLength=0,o.maxLineChanged=!1,o.wheelDX=o.wheelDY=o.wheelStartX=o.wheelStartY=null,o.shift=!1,o.selForContextMenu=null,o.activeTouch=null,o.gutterSpecs=yi(i.gutters,i.lineNumbers),bi(o),n.init(o)}ci.prototype.signal=function(e,t){Ce(e,t)&&this.events.push(arguments)},ci.prototype.finish=function(){for(var e=0;e<this.events.length;e++)be.apply(null,this.events[e])};var Ci=0,Si=null;function Li(e){var t=e.wheelDeltaX,r=e.wheelDeltaY;return null==t&&e.detail&&e.axis==e.HORIZONTAL_AXIS&&(t=e.detail),null==r&&e.detail&&e.axis==e.VERTICAL_AXIS?r=e.detail:null==r&&(r=e.wheelDelta),{x:t,y:r}}function ki(e){var t=Li(e);return t.x*=Si,t.y*=Si,t}function Ti(e,t){c&&102==h&&(null==e.display.chromeScrollHack?e.display.sizer.style.pointerEvents="none":clearTimeout(e.display.chromeScrollHack),e.display.chromeScrollHack=setTimeout((function(){e.display.chromeScrollHack=null,e.display.sizer.style.pointerEvents=""}),100));var n=Li(t),i=n.x,o=n.y,l=Si;0===t.deltaMode&&(i=t.deltaX,o=t.deltaY,l=1);var s=e.display,u=s.scroller,d=u.scrollWidth>u.clientWidth,p=u.scrollHeight>u.clientHeight;if(i&&d||o&&p){if(o&&b&&a)e:for(var g=t.target,v=s.view;g!=u;g=g.parentNode)for(var m=0;m<v.length;m++)if(v[m].node==g){e.display.currentWheelTarget=g;break e}if(i&&!r&&!f&&null!=l)return o&&p&&Bn(e,Math.max(0,u.scrollTop+o*l)),Un(e,Math.max(0,u.scrollLeft+i*l)),(!o||o&&p)&&Le(t),void(s.wheelStartX=null);if(o&&null!=l){var y=o*l,w=e.doc.scrollTop,x=w+s.wrapper.clientHeight;y<0?w=Math.max(0,w+y-50):x=Math.min(e.doc.height,x+y+50),di(e,{top:w,bottom:x})}Ci<20&&0!==t.deltaMode&&(null==s.wheelStartX?(s.wheelStartX=u.scrollLeft,s.wheelStartY=u.scrollTop,s.wheelDX=i,s.wheelDY=o,setTimeout((function(){if(null!=s.wheelStartX){var e=u.scrollLeft-s.wheelStartX,t=u.scrollTop-s.wheelStartY,r=t&&s.wheelDY&&t/s.wheelDY||e&&s.wheelDX&&e/s.wheelDX;s.wheelStartX=s.wheelStartY=null,r&&(Si=(Si*Ci+r)/(Ci+1),++Ci)}}),200)):(s.wheelDX+=i,s.wheelDY+=o))}}l?Si=-.53:r?Si=15:c?Si=-.7:d&&(Si=-1/3);var Mi=function(e,t){this.ranges=e,this.primIndex=t};Mi.prototype.primary=function(){return this.ranges[this.primIndex]},Mi.prototype.equals=function(e){if(e==this)return!0;if(e.primIndex!=this.primIndex||e.ranges.length!=this.ranges.length)return!1;for(var t=0;t<this.ranges.length;t++){var r=this.ranges[t],n=e.ranges[t];if(!st(r.anchor,n.anchor)||!st(r.head,n.head))return!1}return!0},Mi.prototype.deepCopy=function(){for(var e=[],t=0;t<this.ranges.length;t++)e[t]=new Ni(at(this.ranges[t].anchor),at(this.ranges[t].head));return new Mi(e,this.primIndex)},Mi.prototype.somethingSelected=function(){for(var e=0;e<this.ranges.length;e++)if(!this.ranges[e].empty())return!0;return!1},Mi.prototype.contains=function(e,t){t||(t=e);for(var r=0;r<this.ranges.length;r++){var n=this.ranges[r];if(lt(t,n.from())>=0&&lt(e,n.to())<=0)return r}return-1};var Ni=function(e,t){this.anchor=e,this.head=t};function Oi(e,t,r){var n=e&&e.options.selectionsMayTouch,i=t[r];t.sort((function(e,t){return lt(e.from(),t.from())})),r=j(t,i);for(var o=1;o<t.length;o++){var l=t[o],s=t[o-1],a=lt(s.to(),l.from());if(n&&!l.empty()?a>0:a>=0){var u=ct(s.from(),l.from()),c=ut(s.to(),l.to()),h=s.empty()?l.from()==l.head:s.from()==s.head;o<=r&&--r,t.splice(--o,2,new Ni(h?c:u,h?u:c))}}return new Mi(t,r)}function Ai(e,t){return new Mi([new Ni(e,t||e)],0)}function Di(e){return e.text?ot(e.from.line+e.text.length-1,J(e.text).length+(1==e.text.length?e.from.ch:0)):e.to}function Wi(e,t){if(lt(e,t.from)<0)return e;if(lt(e,t.to)<=0)return Di(t);var r=e.line+t.text.length-(t.to.line-t.from.line)-1,n=e.ch;return e.line==t.to.line&&(n+=Di(t).ch-t.to.ch),ot(r,n)}function Hi(e,t){for(var r=[],n=0;n<e.sel.ranges.length;n++){var i=e.sel.ranges[n];r.push(new Ni(Wi(i.anchor,t),Wi(i.head,t)))}return Oi(e.cm,r,e.sel.primIndex)}function Fi(e,t,r){return e.line==t.line?ot(r.line,e.ch-t.ch+r.ch):ot(r.line+(e.line-t.line),e.ch)}function Pi(e){e.doc.mode=Ke(e.options,e.doc.modeOption),Ei(e)}function Ei(e){e.doc.iter((function(e){e.stateAfter&&(e.stateAfter=null),e.styles&&(e.styles=null)})),e.doc.modeFrontier=e.doc.highlightFrontier=e.doc.first,ai(e,100),e.state.modeGen++,e.curOp&&vn(e)}function Ri(e,t){return 0==t.from.ch&&0==t.to.ch&&""==J(t.text)&&(!e.cm||e.cm.options.wholeLineUpdateBefore)}function zi(e,t,r,n){function i(e){return r?r[e]:null}function o(e,r,i){!function(e,t,r,n){e.text=t,e.stateAfter&&(e.stateAfter=null),e.styles&&(e.styles=null),null!=e.order&&(e.order=null),Ht(e),Ft(e,r);var i=n?n(e):1;i!=e.height&&et(e,i)}(e,r,i,n),fr(e,"change",e,t)}function l(e,t){for(var r=[],o=e;o<t;++o)r.push(new Zt(u[o],i(o),n));return r}var s=t.from,a=t.to,u=t.text,c=Ze(e,s.line),h=Ze(e,a.line),f=J(u),d=i(u.length-1),p=a.line-s.line;if(t.full)e.insert(0,l(0,u.length)),e.remove(u.length,e.size-u.length);else if(Ri(e,t)){var g=l(0,u.length-1);o(h,h.text,d),p&&e.remove(s.line,p),g.length&&e.insert(s.line,g)}else if(c==h)if(1==u.length)o(c,c.text.slice(0,s.ch)+f+c.text.slice(a.ch),d);else{var v=l(1,u.length-1);v.push(new Zt(f+c.text.slice(a.ch),d,n)),o(c,c.text.slice(0,s.ch)+u[0],i(0)),e.insert(s.line+1,v)}else if(1==u.length)o(c,c.text.slice(0,s.ch)+u[0]+h.text.slice(a.ch),i(0)),e.remove(s.line+1,p);else{o(c,c.text.slice(0,s.ch)+u[0],i(0)),o(h,f+h.text.slice(a.ch),d);var m=l(1,u.length-1);p>1&&e.remove(s.line+1,p-1),e.insert(s.line+1,m)}fr(e,"change",e,t)}function Ii(e,t,r){!function e(n,i,o){if(n.linked)for(var l=0;l<n.linked.length;++l){var s=n.linked[l];if(s.doc!=i){var a=o&&s.sharedHist;r&&!a||(t(s.doc,a),e(s.doc,n,a))}}}(e,null,!0)}function Bi(e,t){if(t.cm)throw new Error("This document is already in use.");e.doc=t,t.cm=e,dn(e),Pi(e),Gi(e),e.options.direction=t.direction,e.options.lineWrapping||qt(e),e.options.mode=t.modeOption,vn(e)}function Gi(e){("rtl"==e.doc.direction?F:M)(e.display.lineDiv,"CodeMirror-rtl")}function Ui(e){this.done=[],this.undone=[],this.undoDepth=e?e.undoDepth:1/0,this.lastModTime=this.lastSelTime=0,this.lastOp=this.lastSelOp=null,this.lastOrigin=this.lastSelOrigin=null,this.generation=this.maxGeneration=e?e.maxGeneration:1}function Vi(e,t){var r={from:at(t.from),to:Di(t),text:Qe(e,t.from,t.to)};return $i(e,r,t.from.line,t.to.line+1),Ii(e,(function(e){return $i(e,r,t.from.line,t.to.line+1)}),!0),r}function Ki(e){for(;e.length;){if(!J(e).ranges)break;e.pop()}}function ji(e,t,r,n){var i=e.history;i.undone.length=0;var o,l,s=+new Date;if((i.lastOp==n||i.lastOrigin==t.origin&&t.origin&&("+"==t.origin.charAt(0)&&i.lastModTime>s-(e.cm?e.cm.options.historyEventDelay:500)||"*"==t.origin.charAt(0)))&&(o=function(e,t){return t?(Ki(e.done),J(e.done)):e.done.length&&!J(e.done).ranges?J(e.done):e.done.length>1&&!e.done[e.done.length-2].ranges?(e.done.pop(),J(e.done)):void 0}(i,i.lastOp==n)))l=J(o.changes),0==lt(t.from,t.to)&&0==lt(t.from,l.to)?l.to=Di(t):o.changes.push(Vi(e,t));else{var a=J(i.done);for(a&&a.ranges||Yi(e.sel,i.done),o={changes:[Vi(e,t)],generation:i.generation},i.done.push(o);i.done.length>i.undoDepth;)i.done.shift(),i.done[0].ranges||i.done.shift()}i.done.push(r),i.generation=++i.maxGeneration,i.lastModTime=i.lastSelTime=s,i.lastOp=i.lastSelOp=n,i.lastOrigin=i.lastSelOrigin=t.origin,l||be(e,"historyAdded")}function Xi(e,t,r,n){var i=e.history,o=n&&n.origin;r==i.lastSelOp||o&&i.lastSelOrigin==o&&(i.lastModTime==i.lastSelTime&&i.lastOrigin==o||function(e,t,r,n){var i=t.charAt(0);return"*"==i||"+"==i&&r.ranges.length==n.ranges.length&&r.somethingSelected()==n.somethingSelected()&&new Date-e.history.lastSelTime<=(e.cm?e.cm.options.historyEventDelay:500)}(e,o,J(i.done),t))?i.done[i.done.length-1]=t:Yi(t,i.done),i.lastSelTime=+new Date,i.lastSelOrigin=o,i.lastSelOp=r,n&&!1!==n.clearRedo&&Ki(i.undone)}function Yi(e,t){var r=J(t);r&&r.ranges&&r.equals(e)||t.push(e)}function $i(e,t,r,n){var i=t["spans_"+e.id],o=0;e.iter(Math.max(e.first,r),Math.min(e.first+e.size,n),(function(r){r.markedSpans&&((i||(i=t["spans_"+e.id]={}))[o]=r.markedSpans),++o}))}function _i(e){if(!e)return null;for(var t,r=0;r<e.length;++r)e[r].marker.explicitlyCleared?t||(t=e.slice(0,r)):t&&t.push(e[r]);return t?t.length?t:null:e}function qi(e,t){var r=function(e,t){var r=t["spans_"+e.id];if(!r)return null;for(var n=[],i=0;i<t.text.length;++i)n.push(_i(r[i]));return n}(e,t),n=Dt(e,t);if(!r)return n;if(!n)return r;for(var i=0;i<r.length;++i){var o=r[i],l=n[i];if(o&&l)e:for(var s=0;s<l.length;++s){for(var a=l[s],u=0;u<o.length;++u)if(o[u].marker==a.marker)continue e;o.push(a)}else l&&(r[i]=l)}return r}function Zi(e,t,r){for(var n=[],i=0;i<e.length;++i){var o=e[i];if(o.ranges)n.push(r?Mi.prototype.deepCopy.call(o):o);else{var l=o.changes,s=[];n.push({changes:s});for(var a=0;a<l.length;++a){var u=l[a],c=void 0;if(s.push({from:u.from,to:u.to,text:u.text}),t)for(var h in u)(c=h.match(/^spans_(\d+)$/))&&j(t,Number(c[1]))>-1&&(J(s)[h]=u[h],delete u[h])}}}return n}function Qi(e,t,r,n){if(n){var i=e.anchor;if(r){var o=lt(t,i)<0;o!=lt(r,i)<0?(i=t,t=r):o!=lt(t,r)<0&&(t=r)}return new Ni(i,t)}return new Ni(r||t,t)}function Ji(e,t,r,n,i){null==i&&(i=e.cm&&(e.cm.display.shift||e.extend)),io(e,new Mi([Qi(e.sel.primary(),t,r,i)],0),n)}function eo(e,t,r){for(var n=[],i=e.cm&&(e.cm.display.shift||e.extend),o=0;o<e.sel.ranges.length;o++)n[o]=Qi(e.sel.ranges[o],t[o],null,i);io(e,Oi(e.cm,n,e.sel.primIndex),r)}function to(e,t,r,n){var i=e.sel.ranges.slice(0);i[t]=r,io(e,Oi(e.cm,i,e.sel.primIndex),n)}function ro(e,t,r,n){io(e,Ai(t,r),n)}function no(e,t,r){var n=e.history.done,i=J(n);i&&i.ranges?(n[n.length-1]=t,oo(e,t,r)):io(e,t,r)}function io(e,t,r){oo(e,t,r),Xi(e,e.sel,e.cm?e.cm.curOp.id:NaN,r)}function oo(e,t,r){(Ce(e,"beforeSelectionChange")||e.cm&&Ce(e.cm,"beforeSelectionChange"))&&(t=function(e,t,r){var n={ranges:t.ranges,update:function(t){this.ranges=[];for(var r=0;r<t.length;r++)this.ranges[r]=new Ni(ft(e,t[r].anchor),ft(e,t[r].head))},origin:r&&r.origin};return be(e,"beforeSelectionChange",e,n),e.cm&&be(e.cm,"beforeSelectionChange",e.cm,n),n.ranges!=t.ranges?Oi(e.cm,n.ranges,n.ranges.length-1):t}(e,t,r));var n=r&&r.bias||(lt(t.primary().head,e.sel.primary().head)<0?-1:1);lo(e,ao(e,t,n,!0)),r&&!1===r.scroll||!e.cm||"nocursor"==e.cm.getOption("readOnly")||En(e.cm)}function lo(e,t){t.equals(e.sel)||(e.sel=t,e.cm&&(e.cm.curOp.updateInput=1,e.cm.curOp.selectionChanged=!0,xe(e.cm)),fr(e,"cursorActivity",e))}function so(e){lo(e,ao(e,e.sel,null,!1))}function ao(e,t,r,n){for(var i,o=0;o<t.ranges.length;o++){var l=t.ranges[o],s=t.ranges.length==e.sel.ranges.length&&e.sel.ranges[o],a=co(e,l.anchor,s&&s.anchor,r,n),u=l.head==l.anchor?a:co(e,l.head,s&&s.head,r,n);(i||a!=l.anchor||u!=l.head)&&(i||(i=t.ranges.slice(0,o)),i[o]=new Ni(a,u))}return i?Oi(e.cm,i,t.primIndex):t}function uo(e,t,r,n,i){var o=Ze(e,t.line);if(o.markedSpans)for(var l=0;l<o.markedSpans.length;++l){var s=o.markedSpans[l],a=s.marker,u="selectLeft"in a?!a.selectLeft:a.inclusiveLeft,c="selectRight"in a?!a.selectRight:a.inclusiveRight;if((null==s.from||(u?s.from<=t.ch:s.from<t.ch))&&(null==s.to||(c?s.to>=t.ch:s.to>t.ch))){if(i&&(be(a,"beforeCursorEnter"),a.explicitlyCleared)){if(o.markedSpans){--l;continue}break}if(!a.atomic)continue;if(r){var h=a.find(n<0?1:-1),f=void 0;if((n<0?c:u)&&(h=ho(e,h,-n,h&&h.line==t.line?o:null)),h&&h.line==t.line&&(f=lt(h,r))&&(n<0?f<0:f>0))return uo(e,h,t,n,i)}var d=a.find(n<0?-1:1);return(n<0?u:c)&&(d=ho(e,d,n,d.line==t.line?o:null)),d?uo(e,d,t,n,i):null}}return t}function co(e,t,r,n,i){var o=n||1,l=uo(e,t,r,o,i)||!i&&uo(e,t,r,o,!0)||uo(e,t,r,-o,i)||!i&&uo(e,t,r,-o,!0);return l||(e.cantEdit=!0,ot(e.first,0))}function ho(e,t,r,n){return r<0&&0==t.ch?t.line>e.first?ft(e,ot(t.line-1)):null:r>0&&t.ch==(n||Ze(e,t.line)).text.length?t.line<e.first+e.size-1?ot(t.line+1,0):null:new ot(t.line,t.ch+r)}function fo(e){e.setSelection(ot(e.firstLine(),0),ot(e.lastLine()),Y)}function po(e,t,r){var n={canceled:!1,from:t.from,to:t.to,text:t.text,origin:t.origin,cancel:function(){return n.canceled=!0}};return r&&(n.update=function(t,r,i,o){t&&(n.from=ft(e,t)),r&&(n.to=ft(e,r)),i&&(n.text=i),void 0!==o&&(n.origin=o)}),be(e,"beforeChange",e,n),e.cm&&be(e.cm,"beforeChange",e.cm,n),n.canceled?(e.cm&&(e.cm.curOp.updateInput=2),null):{from:n.from,to:n.to,text:n.text,origin:n.origin}}function go(e,t,r){if(e.cm){if(!e.cm.curOp)return oi(e.cm,go)(e,t,r);if(e.cm.state.suppressEdits)return}if(!(Ce(e,"beforeChange")||e.cm&&Ce(e.cm,"beforeChange"))||(t=po(e,t,!0))){var n=Tt&&!r&&function(e,t,r){var n=null;if(e.iter(t.line,r.line+1,(function(e){if(e.markedSpans)for(var t=0;t<e.markedSpans.length;++t){var r=e.markedSpans[t].marker;!r.readOnly||n&&-1!=j(n,r)||(n||(n=[])).push(r)}})),!n)return null;for(var i=[{from:t,to:r}],o=0;o<n.length;++o)for(var l=n[o],s=l.find(0),a=0;a<i.length;++a){var u=i[a];if(!(lt(u.to,s.from)<0||lt(u.from,s.to)>0)){var c=[a,1],h=lt(u.from,s.from),f=lt(u.to,s.to);(h<0||!l.inclusiveLeft&&!h)&&c.push({from:u.from,to:s.from}),(f>0||!l.inclusiveRight&&!f)&&c.push({from:s.to,to:u.to}),i.splice.apply(i,c),a+=c.length-3}}return i}(e,t.from,t.to);if(n)for(var i=n.length-1;i>=0;--i)vo(e,{from:n[i].from,to:n[i].to,text:i?[""]:t.text,origin:t.origin});else vo(e,t)}}function vo(e,t){if(1!=t.text.length||""!=t.text[0]||0!=lt(t.from,t.to)){var r=Hi(e,t);ji(e,t,r,e.cm?e.cm.curOp.id:NaN),bo(e,t,r,Dt(e,t));var n=[];Ii(e,(function(e,r){r||-1!=j(n,e.history)||(So(e.history,t),n.push(e.history)),bo(e,t,null,Dt(e,t))}))}}function mo(e,t,r){var n=e.cm&&e.cm.state.suppressEdits;if(!n||r){for(var i,o=e.history,l=e.sel,s="undo"==t?o.done:o.undone,a="undo"==t?o.undone:o.done,u=0;u<s.length&&(i=s[u],r?!i.ranges||i.equals(e.sel):i.ranges);u++);if(u!=s.length){for(o.lastOrigin=o.lastSelOrigin=null;;){if(!(i=s.pop()).ranges){if(n)return void s.push(i);break}if(Yi(i,a),r&&!i.equals(e.sel))return void io(e,i,{clearRedo:!1});l=i}var c=[];Yi(l,a),a.push({changes:c,generation:o.generation}),o.generation=i.generation||++o.maxGeneration;for(var h=Ce(e,"beforeChange")||e.cm&&Ce(e.cm,"beforeChange"),f=function(r){var n=i.changes[r];if(n.origin=t,h&&!po(e,n,!1))return s.length=0,{};c.push(Vi(e,n));var o=r?Hi(e,n):J(s);bo(e,n,o,qi(e,n)),!r&&e.cm&&e.cm.scrollIntoView({from:n.from,to:Di(n)});var l=[];Ii(e,(function(e,t){t||-1!=j(l,e.history)||(So(e.history,n),l.push(e.history)),bo(e,n,null,qi(e,n))}))},d=i.changes.length-1;d>=0;--d){var p=f(d);if(p)return p.v}}}}function yo(e,t){if(0!=t&&(e.first+=t,e.sel=new Mi(ee(e.sel.ranges,(function(e){return new Ni(ot(e.anchor.line+t,e.anchor.ch),ot(e.head.line+t,e.head.ch))})),e.sel.primIndex),e.cm)){vn(e.cm,e.first,e.first-t,t);for(var r=e.cm.display,n=r.viewFrom;n<r.viewTo;n++)mn(e.cm,n,"gutter")}}function bo(e,t,r,n){if(e.cm&&!e.cm.curOp)return oi(e.cm,bo)(e,t,r,n);if(t.to.line<e.first)yo(e,t.text.length-1-(t.to.line-t.from.line));else if(!(t.from.line>e.lastLine())){if(t.from.line<e.first){var i=t.text.length-1-(e.first-t.from.line);yo(e,i),t={from:ot(e.first,0),to:ot(t.to.line+i,t.to.ch),text:[J(t.text)],origin:t.origin}}var o=e.lastLine();t.to.line>o&&(t={from:t.from,to:ot(o,Ze(e,o).text.length),text:[t.text[0]],origin:t.origin}),t.removed=Qe(e,t.from,t.to),r||(r=Hi(e,t)),e.cm?function(e,t,r){var n=e.doc,i=e.display,o=t.from,l=t.to,s=!1,a=o.line;e.options.lineWrapping||(a=tt(Vt(Ze(n,o.line))),n.iter(a,l.line+1,(function(e){if(e==i.maxLine)return s=!0,!0})));n.sel.contains(t.from,t.to)>-1&&xe(e);zi(n,t,r,fn(e)),e.options.lineWrapping||(n.iter(a,o.line+t.text.length,(function(e){var t=_t(e);t>i.maxLineLength&&(i.maxLine=e,i.maxLineLength=t,i.maxLineChanged=!0,s=!1)})),s&&(e.curOp.updateMaxLine=!0));(function(e,t){if(e.modeFrontier=Math.min(e.modeFrontier,t),!(e.highlightFrontier<t-10)){for(var r=e.first,n=t-1;n>r;n--){var i=Ze(e,n).stateAfter;if(i&&(!(i instanceof pt)||n+i.lookAhead<t)){r=n+1;break}}e.highlightFrontier=Math.min(e.highlightFrontier,r)}})(n,o.line),ai(e,400);var u=t.text.length-(l.line-o.line)-1;t.full?vn(e):o.line!=l.line||1!=t.text.length||Ri(e.doc,t)?vn(e,o.line,l.line+1,u):mn(e,o.line,"text");var c=Ce(e,"changes"),h=Ce(e,"change");if(h||c){var f={from:o,to:l,text:t.text,removed:t.removed,origin:t.origin};h&&fr(e,"change",e,f),c&&(e.curOp.changeObjs||(e.curOp.changeObjs=[])).push(f)}e.display.selForContextMenu=null}(e.cm,t,n):zi(e,t,n),oo(e,r,Y),e.cantEdit&&co(e,ot(e.firstLine(),0))&&(e.cantEdit=!1)}}function wo(e,t,r,n,i){var o;n||(n=r),lt(n,r)<0&&(r=(o=[n,r])[0],n=o[1]),"string"==typeof t&&(t=e.splitLines(t)),go(e,{from:r,to:n,text:t,origin:i})}function xo(e,t,r,n){r<e.line?e.line+=n:t<e.line&&(e.line=t,e.ch=0)}function Co(e,t,r,n){for(var i=0;i<e.length;++i){var o=e[i],l=!0;if(o.ranges){o.copied||((o=e[i]=o.deepCopy()).copied=!0);for(var s=0;s<o.ranges.length;s++)xo(o.ranges[s].anchor,t,r,n),xo(o.ranges[s].head,t,r,n)}else{for(var a=0;a<o.changes.length;++a){var u=o.changes[a];if(r<u.from.line)u.from=ot(u.from.line+n,u.from.ch),u.to=ot(u.to.line+n,u.to.ch);else if(t<=u.to.line){l=!1;break}}l||(e.splice(0,i+1),i=0)}}}function So(e,t){var r=t.from.line,n=t.to.line,i=t.text.length-(n-r)-1;Co(e.done,r,n,i),Co(e.undone,r,n,i)}function Lo(e,t,r,n){var i=t,o=t;return"number"==typeof t?o=Ze(e,ht(e,t)):i=tt(t),null==i?null:(n(o,i)&&e.cm&&mn(e.cm,i,r),o)}function ko(e){this.lines=e,this.parent=null;for(var t=0,r=0;r<e.length;++r)e[r].parent=this,t+=e[r].height;this.height=t}function To(e){this.children=e;for(var t=0,r=0,n=0;n<e.length;++n){var i=e[n];t+=i.chunkSize(),r+=i.height,i.parent=this}this.size=t,this.height=r,this.parent=null}Ni.prototype.from=function(){return ct(this.anchor,this.head)},Ni.prototype.to=function(){return ut(this.anchor,this.head)},Ni.prototype.empty=function(){return this.head.line==this.anchor.line&&this.head.ch==this.anchor.ch},ko.prototype={chunkSize:function(){return this.lines.length},removeInner:function(e,t){for(var r=e,n=e+t;r<n;++r){var i=this.lines[r];this.height-=i.height,Qt(i),fr(i,"delete")}this.lines.splice(e,t)},collapse:function(e){e.push.apply(e,this.lines)},insertInner:function(e,t,r){this.height+=r,this.lines=this.lines.slice(0,e).concat(t).concat(this.lines.slice(e));for(var n=0;n<t.length;++n)t[n].parent=this},iterN:function(e,t,r){for(var n=e+t;e<n;++e)if(r(this.lines[e]))return!0}},To.prototype={chunkSize:function(){return this.size},removeInner:function(e,t){this.size-=t;for(var r=0;r<this.children.length;++r){var n=this.children[r],i=n.chunkSize();if(e<i){var o=Math.min(t,i-e),l=n.height;if(n.removeInner(e,o),this.height-=l-n.height,i==o&&(this.children.splice(r--,1),n.parent=null),0==(t-=o))break;e=0}else e-=i}if(this.size-t<25&&(this.children.length>1||!(this.children[0]instanceof ko))){var s=[];this.collapse(s),this.children=[new ko(s)],this.children[0].parent=this}},collapse:function(e){for(var t=0;t<this.children.length;++t)this.children[t].collapse(e)},insertInner:function(e,t,r){this.size+=t.length,this.height+=r;for(var n=0;n<this.children.length;++n){var i=this.children[n],o=i.chunkSize();if(e<=o){if(i.insertInner(e,t,r),i.lines&&i.lines.length>50){for(var l=i.lines.length%25+25,s=l;s<i.lines.length;){var a=new ko(i.lines.slice(s,s+=25));i.height-=a.height,this.children.splice(++n,0,a),a.parent=this}i.lines=i.lines.slice(0,l),this.maybeSpill()}break}e-=o}},maybeSpill:function(){if(!(this.children.length<=10)){var e=this;do{var t=new To(e.children.splice(e.children.length-5,5));if(e.parent){e.size-=t.size,e.height-=t.height;var r=j(e.parent.children,e);e.parent.children.splice(r+1,0,t)}else{var n=new To(e.children);n.parent=e,e.children=[n,t],e=n}t.parent=e.parent}while(e.children.length>10);e.parent.maybeSpill()}},iterN:function(e,t,r){for(var n=0;n<this.children.length;++n){var i=this.children[n],o=i.chunkSize();if(e<o){var l=Math.min(t,o-e);if(i.iterN(e,l,r))return!0;if(0==(t-=l))break;e=0}else e-=o}}};var Mo=function(e,t,r){if(r)for(var n in r)r.hasOwnProperty(n)&&(this[n]=r[n]);this.doc=e,this.node=t};function No(e,t,r){$t(t)<(e.curOp&&e.curOp.scrollTop||e.doc.scrollTop)&&Pn(e,r)}Mo.prototype.clear=function(){var e=this.doc.cm,t=this.line.widgets,r=this.line,n=tt(r);if(null!=n&&t){for(var i=0;i<t.length;++i)t[i]==this&&t.splice(i--,1);t.length||(r.widgets=null);var o=kr(this);et(r,Math.max(0,r.height-o)),e&&(ii(e,(function(){No(e,r,-o),mn(e,n,"widget")})),fr(e,"lineWidgetCleared",e,this,n))}},Mo.prototype.changed=function(){var e=this,t=this.height,r=this.doc.cm,n=this.line;this.height=null;var i=kr(this)-t;i&&(Xt(this.doc,n)||et(n,n.height+i),r&&ii(r,(function(){r.curOp.forceUpdate=!0,No(r,n,i),fr(r,"lineWidgetChanged",r,e,tt(n))})))},Se(Mo);var Oo=0,Ao=function(e,t){this.lines=[],this.type=t,this.doc=e,this.id=++Oo};function Do(e,t,r,n,i){if(n&&n.shared)return function(e,t,r,n,i){n=U(n),n.shared=!1;var o=[Do(e,t,r,n,i)],l=o[0],s=n.widgetNode;return Ii(e,(function(e){s&&(n.widgetNode=s.cloneNode(!0)),o.push(Do(e,ft(e,t),ft(e,r),n,i));for(var a=0;a<e.linked.length;++a)if(e.linked[a].isParent)return;l=J(o)})),new Wo(o,l)}(e,t,r,n,i);if(e.cm&&!e.cm.curOp)return oi(e.cm,Do)(e,t,r,n,i);var o=new Ao(e,i),l=lt(t,r);if(n&&U(n,o,!1),l>0||0==l&&!1!==o.clearWhenEmpty)return o;if(o.replacedWith&&(o.collapsed=!0,o.widgetNode=D("span",[o.replacedWith],"CodeMirror-widget"),n.handleMouseEvents||o.widgetNode.setAttribute("cm-ignore-events","true"),n.insertLeft&&(o.widgetNode.insertLeft=!0)),o.collapsed){if(Ut(e,t.line,t,r,o)||t.line!=r.line&&Ut(e,r.line,t,r,o))throw new Error("Inserting collapsed marker partially overlapping an existing one");Mt=!0}o.addToHistory&&ji(e,{from:t,to:r,origin:"markText"},e.sel,NaN);var s,a=t.line,u=e.cm;if(e.iter(a,r.line+1,(function(n){u&&o.collapsed&&!u.options.lineWrapping&&Vt(n)==u.display.maxLine&&(s=!0),o.collapsed&&a!=t.line&&et(n,0),function(e,t,r){var n=r&&window.WeakSet&&(r.markedSpans||(r.markedSpans=new WeakSet));n&&e.markedSpans&&n.has(e.markedSpans)?e.markedSpans.push(t):(e.markedSpans=e.markedSpans?e.markedSpans.concat([t]):[t],n&&n.add(e.markedSpans)),t.marker.attachLine(e)}(n,new Nt(o,a==t.line?t.ch:null,a==r.line?r.ch:null),e.cm&&e.cm.curOp),++a})),o.collapsed&&e.iter(t.line,r.line+1,(function(t){Xt(e,t)&&et(t,0)})),o.clearOnEnter&&ve(o,"beforeCursorEnter",(function(){return o.clear()})),o.readOnly&&(Tt=!0,(e.history.done.length||e.history.undone.length)&&e.clearHistory()),o.collapsed&&(o.id=++Oo,o.atomic=!0),u){if(s&&(u.curOp.updateMaxLine=!0),o.collapsed)vn(u,t.line,r.line+1);else if(o.className||o.startStyle||o.endStyle||o.css||o.attributes||o.title)for(var c=t.line;c<=r.line;c++)mn(u,c,"text");o.atomic&&so(u.doc),fr(u,"markerAdded",u,o)}return o}Ao.prototype.clear=function(){if(!this.explicitlyCleared){var e=this.doc.cm,t=e&&!e.curOp;if(t&&Zn(e),Ce(this,"clear")){var r=this.find();r&&fr(this,"clear",r.from,r.to)}for(var n=null,i=null,o=0;o<this.lines.length;++o){var l=this.lines[o],s=Ot(l.markedSpans,this);e&&!this.collapsed?mn(e,tt(l),"text"):e&&(null!=s.to&&(i=tt(l)),null!=s.from&&(n=tt(l))),l.markedSpans=At(l.markedSpans,s),null==s.from&&this.collapsed&&!Xt(this.doc,l)&&e&&et(l,an(e.display))}if(e&&this.collapsed&&!e.options.lineWrapping)for(var a=0;a<this.lines.length;++a){var u=Vt(this.lines[a]),c=_t(u);c>e.display.maxLineLength&&(e.display.maxLine=u,e.display.maxLineLength=c,e.display.maxLineChanged=!0)}null!=n&&e&&this.collapsed&&vn(e,n,i+1),this.lines.length=0,this.explicitlyCleared=!0,this.atomic&&this.doc.cantEdit&&(this.doc.cantEdit=!1,e&&so(e.doc)),e&&fr(e,"markerCleared",e,this,n,i),t&&Qn(e),this.parent&&this.parent.clear()}},Ao.prototype.find=function(e,t){var r,n;null==e&&"bookmark"==this.type&&(e=1);for(var i=0;i<this.lines.length;++i){var o=this.lines[i],l=Ot(o.markedSpans,this);if(null!=l.from&&(r=ot(t?o:tt(o),l.from),-1==e))return r;if(null!=l.to&&(n=ot(t?o:tt(o),l.to),1==e))return n}return r&&{from:r,to:n}},Ao.prototype.changed=function(){var e=this,t=this.find(-1,!0),r=this,n=this.doc.cm;t&&n&&ii(n,(function(){var i=t.line,o=tt(t.line),l=Pr(n,o);if(l&&(Ur(l),n.curOp.selectionChanged=n.curOp.forceUpdate=!0),n.curOp.updateMaxLine=!0,!Xt(r.doc,i)&&null!=r.height){var s=r.height;r.height=null;var a=kr(r)-s;a&&et(i,i.height+a)}fr(n,"markerChanged",n,e)}))},Ao.prototype.attachLine=function(e){if(!this.lines.length&&this.doc.cm){var t=this.doc.cm.curOp;t.maybeHiddenMarkers&&-1!=j(t.maybeHiddenMarkers,this)||(t.maybeUnhiddenMarkers||(t.maybeUnhiddenMarkers=[])).push(this)}this.lines.push(e)},Ao.prototype.detachLine=function(e){if(this.lines.splice(j(this.lines,e),1),!this.lines.length&&this.doc.cm){var t=this.doc.cm.curOp;(t.maybeHiddenMarkers||(t.maybeHiddenMarkers=[])).push(this)}},Se(Ao);var Wo=function(e,t){this.markers=e,this.primary=t;for(var r=0;r<e.length;++r)e[r].parent=this};function Ho(e){return e.findMarks(ot(e.first,0),e.clipPos(ot(e.lastLine())),(function(e){return e.parent}))}function Fo(e){for(var t=function(t){var r=e[t],n=[r.primary.doc];Ii(r.primary.doc,(function(e){return n.push(e)}));for(var i=0;i<r.markers.length;i++){var o=r.markers[i];-1==j(n,o.doc)&&(o.parent=null,r.markers.splice(i--,1))}},r=0;r<e.length;r++)t(r)}Wo.prototype.clear=function(){if(!this.explicitlyCleared){this.explicitlyCleared=!0;for(var e=0;e<this.markers.length;++e)this.markers[e].clear();fr(this,"clear")}},Wo.prototype.find=function(e,t){return this.primary.find(e,t)},Se(Wo);var Po=0,Eo=function(e,t,r,n,i){if(!(this instanceof Eo))return new Eo(e,t,r,n,i);null==r&&(r=0),To.call(this,[new ko([new Zt("",null)])]),this.first=r,this.scrollTop=this.scrollLeft=0,this.cantEdit=!1,this.cleanGeneration=1,this.modeFrontier=this.highlightFrontier=r;var o=ot(r,0);this.sel=Ai(o),this.history=new Ui(null),this.id=++Po,this.modeOption=t,this.lineSep=n,this.direction="rtl"==i?"rtl":"ltr",this.extend=!1,"string"==typeof e&&(e=this.splitLines(e)),zi(this,{from:o,to:o,text:e}),io(this,Ai(o),Y)};Eo.prototype=re(To.prototype,{constructor:Eo,iter:function(e,t,r){r?this.iterN(e-this.first,t-e,r):this.iterN(this.first,this.first+this.size,e)},insert:function(e,t){for(var r=0,n=0;n<t.length;++n)r+=t[n].height;this.insertInner(e-this.first,t,r)},remove:function(e,t){this.removeInner(e-this.first,t)},getValue:function(e){var t=Je(this,this.first,this.first+this.size);return!1===e?t:t.join(e||this.lineSeparator())},setValue:si((function(e){var t=ot(this.first,0),r=this.first+this.size-1;go(this,{from:t,to:ot(r,Ze(this,r).text.length),text:this.splitLines(e),origin:"setValue",full:!0},!0),this.cm&&Rn(this.cm,0,0),io(this,Ai(t),Y)})),replaceRange:function(e,t,r,n){wo(this,e,t=ft(this,t),r=r?ft(this,r):t,n)},getRange:function(e,t,r){var n=Qe(this,ft(this,e),ft(this,t));return!1===r?n:""===r?n.join(""):n.join(r||this.lineSeparator())},getLine:function(e){var t=this.getLineHandle(e);return t&&t.text},getLineHandle:function(e){if(nt(this,e))return Ze(this,e)},getLineNumber:function(e){return tt(e)},getLineHandleVisualStart:function(e){return"number"==typeof e&&(e=Ze(this,e)),Vt(e)},lineCount:function(){return this.size},firstLine:function(){return this.first},lastLine:function(){return this.first+this.size-1},clipPos:function(e){return ft(this,e)},getCursor:function(e){var t=this.sel.primary();return null==e||"head"==e?t.head:"anchor"==e?t.anchor:"end"==e||"to"==e||!1===e?t.to():t.from()},listSelections:function(){return this.sel.ranges},somethingSelected:function(){return this.sel.somethingSelected()},setCursor:si((function(e,t,r){ro(this,ft(this,"number"==typeof e?ot(e,t||0):e),null,r)})),setSelection:si((function(e,t,r){ro(this,ft(this,e),ft(this,t||e),r)})),extendSelection:si((function(e,t,r){Ji(this,ft(this,e),t&&ft(this,t),r)})),extendSelections:si((function(e,t){eo(this,dt(this,e),t)})),extendSelectionsBy:si((function(e,t){eo(this,dt(this,ee(this.sel.ranges,e)),t)})),setSelections:si((function(e,t,r){if(e.length){for(var n=[],i=0;i<e.length;i++)n[i]=new Ni(ft(this,e[i].anchor),ft(this,e[i].head||e[i].anchor));null==t&&(t=Math.min(e.length-1,this.sel.primIndex)),io(this,Oi(this.cm,n,t),r)}})),addSelection:si((function(e,t,r){var n=this.sel.ranges.slice(0);n.push(new Ni(ft(this,e),ft(this,t||e))),io(this,Oi(this.cm,n,n.length-1),r)})),getSelection:function(e){for(var t,r=this.sel.ranges,n=0;n<r.length;n++){var i=Qe(this,r[n].from(),r[n].to());t=t?t.concat(i):i}return!1===e?t:t.join(e||this.lineSeparator())},getSelections:function(e){for(var t=[],r=this.sel.ranges,n=0;n<r.length;n++){var i=Qe(this,r[n].from(),r[n].to());!1!==e&&(i=i.join(e||this.lineSeparator())),t[n]=i}return t},replaceSelection:function(e,t,r){for(var n=[],i=0;i<this.sel.ranges.length;i++)n[i]=e;this.replaceSelections(n,t,r||"+input")},replaceSelections:si((function(e,t,r){for(var n=[],i=this.sel,o=0;o<i.ranges.length;o++){var l=i.ranges[o];n[o]={from:l.from(),to:l.to(),text:this.splitLines(e[o]),origin:r}}for(var s=t&&"end"!=t&&function(e,t,r){for(var n=[],i=ot(e.first,0),o=i,l=0;l<t.length;l++){var s=t[l],a=Fi(s.from,i,o),u=Fi(Di(s),i,o);if(i=s.to,o=u,"around"==r){var c=e.sel.ranges[l],h=lt(c.head,c.anchor)<0;n[l]=new Ni(h?u:a,h?a:u)}else n[l]=new Ni(a,a)}return new Mi(n,e.sel.primIndex)}(this,n,t),a=n.length-1;a>=0;a--)go(this,n[a]);s?no(this,s):this.cm&&En(this.cm)})),undo:si((function(){mo(this,"undo")})),redo:si((function(){mo(this,"redo")})),undoSelection:si((function(){mo(this,"undo",!0)})),redoSelection:si((function(){mo(this,"redo",!0)})),setExtending:function(e){this.extend=e},getExtending:function(){return this.extend},historySize:function(){for(var e=this.history,t=0,r=0,n=0;n<e.done.length;n++)e.done[n].ranges||++t;for(var i=0;i<e.undone.length;i++)e.undone[i].ranges||++r;return{undo:t,redo:r}},clearHistory:function(){var e=this;this.history=new Ui(this.history),Ii(this,(function(t){return t.history=e.history}),!0)},markClean:function(){this.cleanGeneration=this.changeGeneration(!0)},changeGeneration:function(e){return e&&(this.history.lastOp=this.history.lastSelOp=this.history.lastOrigin=null),this.history.generation},isClean:function(e){return this.history.generation==(e||this.cleanGeneration)},getHistory:function(){return{done:Zi(this.history.done),undone:Zi(this.history.undone)}},setHistory:function(e){var t=this.history=new Ui(this.history);t.done=Zi(e.done.slice(0),null,!0),t.undone=Zi(e.undone.slice(0),null,!0)},setGutterMarker:si((function(e,t,r){return Lo(this,e,"gutter",(function(e){var n=e.gutterMarkers||(e.gutterMarkers={});return n[t]=r,!r&&le(n)&&(e.gutterMarkers=null),!0}))})),clearGutter:si((function(e){var t=this;this.iter((function(r){r.gutterMarkers&&r.gutterMarkers[e]&&Lo(t,r,"gutter",(function(){return r.gutterMarkers[e]=null,le(r.gutterMarkers)&&(r.gutterMarkers=null),!0}))}))})),lineInfo:function(e){var t;if("number"==typeof e){if(!nt(this,e))return null;if(t=e,!(e=Ze(this,e)))return null}else if(null==(t=tt(e)))return null;return{line:t,handle:e,text:e.text,gutterMarkers:e.gutterMarkers,textClass:e.textClass,bgClass:e.bgClass,wrapClass:e.wrapClass,widgets:e.widgets}},addLineClass:si((function(e,t,r){return Lo(this,e,"gutter"==t?"gutter":"class",(function(e){var n="text"==t?"textClass":"background"==t?"bgClass":"gutter"==t?"gutterClass":"wrapClass";if(e[n]){if(k(r).test(e[n]))return!1;e[n]+=" "+r}else e[n]=r;return!0}))})),removeLineClass:si((function(e,t,r){return Lo(this,e,"gutter"==t?"gutter":"class",(function(e){var n="text"==t?"textClass":"background"==t?"bgClass":"gutter"==t?"gutterClass":"wrapClass",i=e[n];if(!i)return!1;if(null==r)e[n]=null;else{var o=i.match(k(r));if(!o)return!1;var l=o.index+o[0].length;e[n]=i.slice(0,o.index)+(o.index&&l!=i.length?" ":"")+i.slice(l)||null}return!0}))})),addLineWidget:si((function(e,t,r){return function(e,t,r,n){var i=new Mo(e,r,n),o=e.cm;return o&&i.noHScroll&&(o.display.alignWidgets=!0),Lo(e,t,"widget",(function(t){var r=t.widgets||(t.widgets=[]);if(null==i.insertAt?r.push(i):r.splice(Math.min(r.length,Math.max(0,i.insertAt)),0,i),i.line=t,o&&!Xt(e,t)){var n=$t(t)<e.scrollTop;et(t,t.height+kr(i)),n&&Pn(o,i.height),o.curOp.forceUpdate=!0}return!0})),o&&fr(o,"lineWidgetAdded",o,i,"number"==typeof t?t:tt(t)),i}(this,e,t,r)})),removeLineWidget:function(e){e.clear()},markText:function(e,t,r){return Do(this,ft(this,e),ft(this,t),r,r&&r.type||"range")},setBookmark:function(e,t){var r={replacedWith:t&&(null==t.nodeType?t.widget:t),insertLeft:t&&t.insertLeft,clearWhenEmpty:!1,shared:t&&t.shared,handleMouseEvents:t&&t.handleMouseEvents};return Do(this,e=ft(this,e),e,r,"bookmark")},findMarksAt:function(e){var t=[],r=Ze(this,(e=ft(this,e)).line).markedSpans;if(r)for(var n=0;n<r.length;++n){var i=r[n];(null==i.from||i.from<=e.ch)&&(null==i.to||i.to>=e.ch)&&t.push(i.marker.parent||i.marker)}return t},findMarks:function(e,t,r){e=ft(this,e),t=ft(this,t);var n=[],i=e.line;return this.iter(e.line,t.line+1,(function(o){var l=o.markedSpans;if(l)for(var s=0;s<l.length;s++){var a=l[s];null!=a.to&&i==e.line&&e.ch>=a.to||null==a.from&&i!=e.line||null!=a.from&&i==t.line&&a.from>=t.ch||r&&!r(a.marker)||n.push(a.marker.parent||a.marker)}++i})),n},getAllMarks:function(){var e=[];return this.iter((function(t){var r=t.markedSpans;if(r)for(var n=0;n<r.length;++n)null!=r[n].from&&e.push(r[n].marker)})),e},posFromIndex:function(e){var t,r=this.first,n=this.lineSeparator().length;return this.iter((function(i){var o=i.text.length+n;if(o>e)return t=e,!0;e-=o,++r})),ft(this,ot(r,t))},indexFromPos:function(e){var t=(e=ft(this,e)).ch;if(e.line<this.first||e.ch<0)return 0;var r=this.lineSeparator().length;return this.iter(this.first,e.line,(function(e){t+=e.text.length+r})),t},copy:function(e){var t=new Eo(Je(this,this.first,this.first+this.size),this.modeOption,this.first,this.lineSep,this.direction);return t.scrollTop=this.scrollTop,t.scrollLeft=this.scrollLeft,t.sel=this.sel,t.extend=!1,e&&(t.history.undoDepth=this.history.undoDepth,t.setHistory(this.getHistory())),t},linkedDoc:function(e){e||(e={});var t=this.first,r=this.first+this.size;null!=e.from&&e.from>t&&(t=e.from),null!=e.to&&e.to<r&&(r=e.to);var n=new Eo(Je(this,t,r),e.mode||this.modeOption,t,this.lineSep,this.direction);return e.sharedHist&&(n.history=this.history),(this.linked||(this.linked=[])).push({doc:n,sharedHist:e.sharedHist}),n.linked=[{doc:this,isParent:!0,sharedHist:e.sharedHist}],function(e,t){for(var r=0;r<t.length;r++){var n=t[r],i=n.find(),o=e.clipPos(i.from),l=e.clipPos(i.to);if(lt(o,l)){var s=Do(e,o,l,n.primary,n.primary.type);n.markers.push(s),s.parent=n}}}(n,Ho(this)),n},unlinkDoc:function(e){if(e instanceof Wl&&(e=e.doc),this.linked)for(var t=0;t<this.linked.length;++t){if(this.linked[t].doc==e){this.linked.splice(t,1),e.unlinkDoc(this),Fo(Ho(this));break}}if(e.history==this.history){var r=[e.id];Ii(e,(function(e){return r.push(e.id)}),!0),e.history=new Ui(null),e.history.done=Zi(this.history.done,r),e.history.undone=Zi(this.history.undone,r)}},iterLinkedDocs:function(e){Ii(this,e)},getMode:function(){return this.mode},getEditor:function(){return this.cm},splitLines:function(e){return this.lineSep?e.split(this.lineSep):Ee(e)},lineSeparator:function(){return this.lineSep||"\n"},setDirection:si((function(e){var t;("rtl"!=e&&(e="ltr"),e!=this.direction)&&(this.direction=e,this.iter((function(e){return e.order=null})),this.cm&&ii(t=this.cm,(function(){Gi(t),vn(t)})))}))}),Eo.prototype.eachLine=Eo.prototype.iter;var Ro=0;function zo(e){var t=this;if(Io(t),!we(t,e)&&!Tr(t.display,e)){Le(e),l&&(Ro=+new Date);var r=pn(t,e,!0),n=e.dataTransfer.files;if(r&&!t.isReadOnly())if(n&&n.length&&window.FileReader&&window.File)for(var i=n.length,o=Array(i),s=0,a=function(){++s==i&&oi(t,(function(){var e={from:r=ft(t.doc,r),to:r,text:t.doc.splitLines(o.filter((function(e){return null!=e})).join(t.doc.lineSeparator())),origin:"paste"};go(t.doc,e),no(t.doc,Ai(ft(t.doc,r),ft(t.doc,Di(e))))}))()},u=function(e,r){if(t.options.allowDropFileTypes&&-1==j(t.options.allowDropFileTypes,e.type))a();else{var n=new FileReader;n.onerror=function(){return a()},n.onload=function(){var e=n.result;/[\x00-\x08\x0e-\x1f]{2}/.test(e)||(o[r]=e),a()},n.readAsText(e)}},c=0;c<n.length;c++)u(n[c],c);else{if(t.state.draggingText&&t.doc.sel.contains(r)>-1)return t.state.draggingText(e),void setTimeout((function(){return t.display.input.focus()}),20);try{var h=e.dataTransfer.getData("Text");if(h){var f;if(t.state.draggingText&&!t.state.draggingText.copy&&(f=t.listSelections()),oo(t.doc,Ai(r,r)),f)for(var d=0;d<f.length;++d)wo(t.doc,"",f[d].anchor,f[d].head,"drag");t.replaceSelection(h,"around","paste"),t.display.input.focus()}}catch(e){}}}}function Io(e){e.display.dragCursor&&(e.display.lineSpace.removeChild(e.display.dragCursor),e.display.dragCursor=null)}function Bo(e){if(document.getElementsByClassName){for(var t=document.getElementsByClassName("CodeMirror"),r=[],n=0;n<t.length;n++){var i=t[n].CodeMirror;i&&r.push(i)}r.length&&r[0].operation((function(){for(var t=0;t<r.length;t++)e(r[t])}))}}var Go=!1;function Uo(){var e;Go||(ve(window,"resize",(function(){null==e&&(e=setTimeout((function(){e=null,Bo(Vo)}),100))})),ve(window,"blur",(function(){return Bo(An)})),Go=!0)}function Vo(e){var t=e.display;t.cachedCharWidth=t.cachedTextHeight=t.cachedPaddingH=null,t.scrollbarsClipped=!1,e.setSize()}for(var Ko={3:"Pause",8:"Backspace",9:"Tab",13:"Enter",16:"Shift",17:"Ctrl",18:"Alt",19:"Pause",20:"CapsLock",27:"Esc",32:"Space",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"Left",38:"Up",39:"Right",40:"Down",44:"PrintScrn",45:"Insert",46:"Delete",59:";",61:"=",91:"Mod",92:"Mod",93:"Mod",106:"*",107:"=",109:"-",110:".",111:"/",145:"ScrollLock",173:"-",186:";",187:"=",188:",",189:"-",190:".",191:"/",192:"`",219:"[",220:"\\",221:"]",222:"'",224:"Mod",63232:"Up",63233:"Down",63234:"Left",63235:"Right",63272:"Delete",63273:"Home",63275:"End",63276:"PageUp",63277:"PageDown",63302:"Insert"},jo=0;jo<10;jo++)Ko[jo+48]=Ko[jo+96]=String(jo);for(var Xo=65;Xo<=90;Xo++)Ko[Xo]=String.fromCharCode(Xo);for(var Yo=1;Yo<=12;Yo++)Ko[Yo+111]=Ko[Yo+63235]="F"+Yo;var $o={};function _o(e){var t,r,n,i,o=e.split(/-(?!$)/);e=o[o.length-1];for(var l=0;l<o.length-1;l++){var s=o[l];if(/^(cmd|meta|m)$/i.test(s))i=!0;else if(/^a(lt)?$/i.test(s))t=!0;else if(/^(c|ctrl|control)$/i.test(s))r=!0;else{if(!/^s(hift)?$/i.test(s))throw new Error("Unrecognized modifier name: "+s);n=!0}}return t&&(e="Alt-"+e),r&&(e="Ctrl-"+e),i&&(e="Cmd-"+e),n&&(e="Shift-"+e),e}function qo(e){var t={};for(var r in e)if(e.hasOwnProperty(r)){var n=e[r];if(/^(name|fallthrough|(de|at)tach)$/.test(r))continue;if("..."==n){delete e[r];continue}for(var i=ee(r.split(" "),_o),o=0;o<i.length;o++){var l=void 0,s=void 0;o==i.length-1?(s=i.join(" "),l=n):(s=i.slice(0,o+1).join(" "),l="...");var a=t[s];if(a){if(a!=l)throw new Error("Inconsistent bindings for "+s)}else t[s]=l}delete e[r]}for(var u in t)e[u]=t[u];return e}function Zo(e,t,r,n){var i=(t=tl(t)).call?t.call(e,n):t[e];if(!1===i)return"nothing";if("..."===i)return"multi";if(null!=i&&r(i))return"handled";if(t.fallthrough){if("[object Array]"!=Object.prototype.toString.call(t.fallthrough))return Zo(e,t.fallthrough,r,n);for(var o=0;o<t.fallthrough.length;o++){var l=Zo(e,t.fallthrough[o],r,n);if(l)return l}}}function Qo(e){var t="string"==typeof e?e:Ko[e.keyCode];return"Ctrl"==t||"Alt"==t||"Shift"==t||"Mod"==t}function Jo(e,t,r){var n=e;return t.altKey&&"Alt"!=n&&(e="Alt-"+e),(S?t.metaKey:t.ctrlKey)&&"Ctrl"!=n&&(e="Ctrl-"+e),(S?t.ctrlKey:t.metaKey)&&"Mod"!=n&&(e="Cmd-"+e),!r&&t.shiftKey&&"Shift"!=n&&(e="Shift-"+e),e}function el(e,t){if(f&&34==e.keyCode&&e.char)return!1;var r=Ko[e.keyCode];return null!=r&&!e.altGraphKey&&(3==e.keyCode&&e.code&&(r=e.code),Jo(r,e,t))}function tl(e){return"string"==typeof e?$o[e]:e}function rl(e,t){for(var r=e.doc.sel.ranges,n=[],i=0;i<r.length;i++){for(var o=t(r[i]);n.length&&lt(o.from,J(n).to)<=0;){var l=n.pop();if(lt(l.from,o.from)<0){o.from=l.from;break}}n.push(o)}ii(e,(function(){for(var t=n.length-1;t>=0;t--)wo(e.doc,"",n[t].from,n[t].to,"+delete");En(e)}))}function nl(e,t,r){var n=ue(e.text,t+r,r);return n<0||n>e.text.length?null:n}function il(e,t,r){var n=nl(e,t.ch,r);return null==n?null:new ot(t.line,n,r<0?"after":"before")}function ol(e,t,r,n,i){if(e){"rtl"==t.doc.direction&&(i=-i);var o=pe(r,t.doc.direction);if(o){var l,s=i<0?J(o):o[0],a=i<0==(1==s.level)?"after":"before";if(s.level>0||"rtl"==t.doc.direction){var u=Er(t,r);l=i<0?r.text.length-1:0;var c=Rr(t,u,l).top;l=ce((function(e){return Rr(t,u,e).top==c}),i<0==(1==s.level)?s.from:s.to-1,l),"before"==a&&(l=nl(r,l,1))}else l=i<0?s.to:s.from;return new ot(n,l,a)}}return new ot(n,i<0?r.text.length:0,i<0?"before":"after")}$o.basic={Left:"goCharLeft",Right:"goCharRight",Up:"goLineUp",Down:"goLineDown",End:"goLineEnd",Home:"goLineStartSmart",PageUp:"goPageUp",PageDown:"goPageDown",Delete:"delCharAfter",Backspace:"delCharBefore","Shift-Backspace":"delCharBefore",Tab:"defaultTab","Shift-Tab":"indentAuto",Enter:"newlineAndIndent",Insert:"toggleOverwrite",Esc:"singleSelection"},$o.pcDefault={"Ctrl-A":"selectAll","Ctrl-D":"deleteLine","Ctrl-Z":"undo","Shift-Ctrl-Z":"redo","Ctrl-Y":"redo","Ctrl-Home":"goDocStart","Ctrl-End":"goDocEnd","Ctrl-Up":"goLineUp","Ctrl-Down":"goLineDown","Ctrl-Left":"goGroupLeft","Ctrl-Right":"goGroupRight","Alt-Left":"goLineStart","Alt-Right":"goLineEnd","Ctrl-Backspace":"delGroupBefore","Ctrl-Delete":"delGroupAfter","Ctrl-S":"save","Ctrl-F":"find","Ctrl-G":"findNext","Shift-Ctrl-G":"findPrev","Shift-Ctrl-F":"replace","Shift-Ctrl-R":"replaceAll","Ctrl-[":"indentLess","Ctrl-]":"indentMore","Ctrl-U":"undoSelection","Shift-Ctrl-U":"redoSelection","Alt-U":"redoSelection",fallthrough:"basic"},$o.emacsy={"Ctrl-F":"goCharRight","Ctrl-B":"goCharLeft","Ctrl-P":"goLineUp","Ctrl-N":"goLineDown","Ctrl-A":"goLineStart","Ctrl-E":"goLineEnd","Ctrl-V":"goPageDown","Shift-Ctrl-V":"goPageUp","Ctrl-D":"delCharAfter","Ctrl-H":"delCharBefore","Alt-Backspace":"delWordBefore","Ctrl-K":"killLine","Ctrl-T":"transposeChars","Ctrl-O":"openLine"},$o.macDefault={"Cmd-A":"selectAll","Cmd-D":"deleteLine","Cmd-Z":"undo","Shift-Cmd-Z":"redo","Cmd-Y":"redo","Cmd-Home":"goDocStart","Cmd-Up":"goDocStart","Cmd-End":"goDocEnd","Cmd-Down":"goDocEnd","Alt-Left":"goGroupLeft","Alt-Right":"goGroupRight","Cmd-Left":"goLineLeft","Cmd-Right":"goLineRight","Alt-Backspace":"delGroupBefore","Ctrl-Alt-Backspace":"delGroupAfter","Alt-Delete":"delGroupAfter","Cmd-S":"save","Cmd-F":"find","Cmd-G":"findNext","Shift-Cmd-G":"findPrev","Cmd-Alt-F":"replace","Shift-Cmd-Alt-F":"replaceAll","Cmd-[":"indentLess","Cmd-]":"indentMore","Cmd-Backspace":"delWrappedLineLeft","Cmd-Delete":"delWrappedLineRight","Cmd-U":"undoSelection","Shift-Cmd-U":"redoSelection","Ctrl-Up":"goDocStart","Ctrl-Down":"goDocEnd",fallthrough:["basic","emacsy"]},$o.default=b?$o.macDefault:$o.pcDefault;var ll={selectAll:fo,singleSelection:function(e){return e.setSelection(e.getCursor("anchor"),e.getCursor("head"),Y)},killLine:function(e){return rl(e,(function(t){if(t.empty()){var r=Ze(e.doc,t.head.line).text.length;return t.head.ch==r&&t.head.line<e.lastLine()?{from:t.head,to:ot(t.head.line+1,0)}:{from:t.head,to:ot(t.head.line,r)}}return{from:t.from(),to:t.to()}}))},deleteLine:function(e){return rl(e,(function(t){return{from:ot(t.from().line,0),to:ft(e.doc,ot(t.to().line+1,0))}}))},delLineLeft:function(e){return rl(e,(function(e){return{from:ot(e.from().line,0),to:e.from()}}))},delWrappedLineLeft:function(e){return rl(e,(function(t){var r=e.charCoords(t.head,"div").top+5;return{from:e.coordsChar({left:0,top:r},"div"),to:t.from()}}))},delWrappedLineRight:function(e){return rl(e,(function(t){var r=e.charCoords(t.head,"div").top+5,n=e.coordsChar({left:e.display.lineDiv.offsetWidth+100,top:r},"div");return{from:t.from(),to:n}}))},undo:function(e){return e.undo()},redo:function(e){return e.redo()},undoSelection:function(e){return e.undoSelection()},redoSelection:function(e){return e.redoSelection()},goDocStart:function(e){return e.extendSelection(ot(e.firstLine(),0))},goDocEnd:function(e){return e.extendSelection(ot(e.lastLine()))},goLineStart:function(e){return e.extendSelectionsBy((function(t){return sl(e,t.head.line)}),{origin:"+move",bias:1})},goLineStartSmart:function(e){return e.extendSelectionsBy((function(t){return al(e,t.head)}),{origin:"+move",bias:1})},goLineEnd:function(e){return e.extendSelectionsBy((function(t){return function(e,t){var r=Ze(e.doc,t),n=function(e){for(var t;t=Bt(e);)e=t.find(1,!0).line;return e}(r);n!=r&&(t=tt(n));return ol(!0,e,r,t,-1)}(e,t.head.line)}),{origin:"+move",bias:-1})},goLineRight:function(e){return e.extendSelectionsBy((function(t){var r=e.cursorCoords(t.head,"div").top+5;return e.coordsChar({left:e.display.lineDiv.offsetWidth+100,top:r},"div")}),_)},goLineLeft:function(e){return e.extendSelectionsBy((function(t){var r=e.cursorCoords(t.head,"div").top+5;return e.coordsChar({left:0,top:r},"div")}),_)},goLineLeftSmart:function(e){return e.extendSelectionsBy((function(t){var r=e.cursorCoords(t.head,"div").top+5,n=e.coordsChar({left:0,top:r},"div");return n.ch<e.getLine(n.line).search(/\S/)?al(e,t.head):n}),_)},goLineUp:function(e){return e.moveV(-1,"line")},goLineDown:function(e){return e.moveV(1,"line")},goPageUp:function(e){return e.moveV(-1,"page")},goPageDown:function(e){return e.moveV(1,"page")},goCharLeft:function(e){return e.moveH(-1,"char")},goCharRight:function(e){return e.moveH(1,"char")},goColumnLeft:function(e){return e.moveH(-1,"column")},goColumnRight:function(e){return e.moveH(1,"column")},goWordLeft:function(e){return e.moveH(-1,"word")},goGroupRight:function(e){return e.moveH(1,"group")},goGroupLeft:function(e){return e.moveH(-1,"group")},goWordRight:function(e){return e.moveH(1,"word")},delCharBefore:function(e){return e.deleteH(-1,"codepoint")},delCharAfter:function(e){return e.deleteH(1,"char")},delWordBefore:function(e){return e.deleteH(-1,"word")},delWordAfter:function(e){return e.deleteH(1,"word")},delGroupBefore:function(e){return e.deleteH(-1,"group")},delGroupAfter:function(e){return e.deleteH(1,"group")},indentAuto:function(e){return e.indentSelection("smart")},indentMore:function(e){return e.indentSelection("add")},indentLess:function(e){return e.indentSelection("subtract")},insertTab:function(e){return e.replaceSelection("\t")},insertSoftTab:function(e){for(var t=[],r=e.listSelections(),n=e.options.tabSize,i=0;i<r.length;i++){var o=r[i].from(),l=V(e.getLine(o.line),o.ch,n);t.push(Q(n-l%n))}e.replaceSelections(t)},defaultTab:function(e){e.somethingSelected()?e.indentSelection("add"):e.execCommand("insertTab")},transposeChars:function(e){return ii(e,(function(){for(var t=e.listSelections(),r=[],n=0;n<t.length;n++)if(t[n].empty()){var i=t[n].head,o=Ze(e.doc,i.line).text;if(o)if(i.ch==o.length&&(i=new ot(i.line,i.ch-1)),i.ch>0)i=new ot(i.line,i.ch+1),e.replaceRange(o.charAt(i.ch-1)+o.charAt(i.ch-2),ot(i.line,i.ch-2),i,"+transpose");else if(i.line>e.doc.first){var l=Ze(e.doc,i.line-1).text;l&&(i=new ot(i.line,1),e.replaceRange(o.charAt(0)+e.doc.lineSeparator()+l.charAt(l.length-1),ot(i.line-1,l.length-1),i,"+transpose"))}r.push(new Ni(i,i))}e.setSelections(r)}))},newlineAndIndent:function(e){return ii(e,(function(){for(var t=e.listSelections(),r=t.length-1;r>=0;r--)e.replaceRange(e.doc.lineSeparator(),t[r].anchor,t[r].head,"+input");t=e.listSelections();for(var n=0;n<t.length;n++)e.indentLine(t[n].from().line,null,!0);En(e)}))},openLine:function(e){return e.replaceSelection("\n","start")},toggleOverwrite:function(e){return e.toggleOverwrite()}};function sl(e,t){var r=Ze(e.doc,t),n=Vt(r);return n!=r&&(t=tt(n)),ol(!0,e,n,t,1)}function al(e,t){var r=sl(e,t.line),n=Ze(e.doc,r.line),i=pe(n,e.doc.direction);if(!i||0==i[0].level){var o=Math.max(r.ch,n.text.search(/\S/)),l=t.line==r.line&&t.ch<=o&&t.ch;return ot(r.line,l?0:o,r.sticky)}return r}function ul(e,t,r){if("string"==typeof t&&!(t=ll[t]))return!1;e.display.input.ensurePolled();var n=e.display.shift,i=!1;try{e.isReadOnly()&&(e.state.suppressEdits=!0),r&&(e.display.shift=!1),i=t(e)!=X}finally{e.display.shift=n,e.state.suppressEdits=!1}return i}var cl=new K;function hl(e,t,r,n){var i=e.state.keySeq;if(i){if(Qo(t))return"handled";if(/\'$/.test(t)?e.state.keySeq=null:cl.set(50,(function(){e.state.keySeq==i&&(e.state.keySeq=null,e.display.input.reset())})),fl(e,i+" "+t,r,n))return!0}return fl(e,t,r,n)}function fl(e,t,r,n){var i=function(e,t,r){for(var n=0;n<e.state.keyMaps.length;n++){var i=Zo(t,e.state.keyMaps[n],r,e);if(i)return i}return e.options.extraKeys&&Zo(t,e.options.extraKeys,r,e)||Zo(t,e.options.keyMap,r,e)}(e,t,n);return"multi"==i&&(e.state.keySeq=t),"handled"==i&&fr(e,"keyHandled",e,t,r),"handled"!=i&&"multi"!=i||(Le(r),Tn(e)),!!i}function dl(e,t){var r=el(t,!0);return!!r&&(t.shiftKey&&!e.state.keySeq?hl(e,"Shift-"+r,t,(function(t){return ul(e,t,!0)}))||hl(e,r,t,(function(t){if("string"==typeof t?/^go[A-Z]/.test(t):t.motion)return ul(e,t)})):hl(e,r,t,(function(t){return ul(e,t)})))}var pl=null;function gl(e){var t=this;if(!(e.target&&e.target!=t.display.input.getField()||(t.curOp.focus=H(z(t)),we(t,e)))){l&&s<11&&27==e.keyCode&&(e.returnValue=!1);var n=e.keyCode;t.display.shift=16==n||e.shiftKey;var i=dl(t,e);f&&(pl=i?n:null,i||88!=n||ze||!(b?e.metaKey:e.ctrlKey)||t.replaceSelection("",null,"cut")),r&&!b&&!i&&46==n&&e.shiftKey&&!e.ctrlKey&&document.execCommand&&document.execCommand("cut"),18!=n||/\bCodeMirror-crosshair\b/.test(t.display.lineDiv.className)||function(e){var t=e.display.lineDiv;function r(e){18!=e.keyCode&&e.altKey||(M(t,"CodeMirror-crosshair"),ye(document,"keyup",r),ye(document,"mouseover",r))}F(t,"CodeMirror-crosshair"),ve(document,"keyup",r),ve(document,"mouseover",r)}(t)}}function vl(e){16==e.keyCode&&(this.doc.sel.shift=!1),we(this,e)}function ml(e){var t=this;if(!(e.target&&e.target!=t.display.input.getField()||Tr(t.display,e)||we(t,e)||e.ctrlKey&&!e.altKey||b&&e.metaKey)){var r=e.keyCode,n=e.charCode;if(f&&r==pl)return pl=null,void Le(e);if(!f||e.which&&!(e.which<10)||!dl(t,e)){var i=String.fromCharCode(null==n?r:n);"\b"!=i&&(function(e,t,r){return hl(e,"'"+r+"'",t,(function(t){return ul(e,t,!0)}))}(t,e,i)||t.display.input.onKeyPress(e))}}}var yl,bl,wl=function(e,t,r){this.time=e,this.pos=t,this.button=r};function xl(e){var t=this,r=t.display;if(!(we(t,e)||r.activeTouch&&r.input.supportsTouch()))if(r.input.ensurePolled(),r.shift=e.shiftKey,Tr(r,e))a||(r.scroller.draggable=!1,setTimeout((function(){return r.scroller.draggable=!0}),100));else if(!Ll(t,e)){var n=pn(t,e),i=Oe(e),o=n?function(e,t){var r=+new Date;return bl&&bl.compare(r,e,t)?(yl=bl=null,"triple"):yl&&yl.compare(r,e,t)?(bl=new wl(r,e,t),yl=null,"double"):(yl=new wl(r,e,t),bl=null,"single")}(n,i):"single";B(t).focus(),1==i&&t.state.selectingText&&t.state.selectingText(e),n&&function(e,t,r,n,i){var o="Click";"double"==n?o="Double"+o:"triple"==n&&(o="Triple"+o);return o=(1==t?"Left":2==t?"Middle":"Right")+o,hl(e,Jo(o,i),i,(function(t){if("string"==typeof t&&(t=ll[t]),!t)return!1;var n=!1;try{e.isReadOnly()&&(e.state.suppressEdits=!0),n=t(e,r)!=X}finally{e.state.suppressEdits=!1}return n}))}(t,i,n,o,e)||(1==i?n?function(e,t,r,n){l?setTimeout(G(Mn,e),0):e.curOp.focus=H(z(e));var i,o=function(e,t,r){var n=e.getOption("configureMouse"),i=n?n(e,t,r):{};if(null==i.unit){var o=w?r.shiftKey&&r.metaKey:r.altKey;i.unit=o?"rectangle":"single"==t?"char":"double"==t?"word":"line"}(null==i.extend||e.doc.extend)&&(i.extend=e.doc.extend||r.shiftKey);null==i.addNew&&(i.addNew=b?r.metaKey:r.ctrlKey);null==i.moveOnDrag&&(i.moveOnDrag=!(b?r.altKey:r.ctrlKey));return i}(e,r,n),u=e.doc.sel;e.options.dragDrop&&We&&!e.isReadOnly()&&"single"==r&&(i=u.contains(t))>-1&&(lt((i=u.ranges[i]).from(),t)<0||t.xRel>0)&&(lt(i.to(),t)>0||t.xRel<0)?function(e,t,r,n){var i=e.display,o=!1,u=oi(e,(function(t){a&&(i.scroller.draggable=!1),e.state.draggingText=!1,e.state.delayingBlurEvent&&(e.hasFocus()?e.state.delayingBlurEvent=!1:Nn(e)),ye(i.wrapper.ownerDocument,"mouseup",u),ye(i.wrapper.ownerDocument,"mousemove",c),ye(i.scroller,"dragstart",h),ye(i.scroller,"drop",u),o||(Le(t),n.addNew||Ji(e.doc,r,null,null,n.extend),a&&!d||l&&9==s?setTimeout((function(){i.wrapper.ownerDocument.body.focus({preventScroll:!0}),i.input.focus()}),20):i.input.focus())})),c=function(e){o=o||Math.abs(t.clientX-e.clientX)+Math.abs(t.clientY-e.clientY)>=10},h=function(){return o=!0};a&&(i.scroller.draggable=!0);e.state.draggingText=u,u.copy=!n.moveOnDrag,ve(i.wrapper.ownerDocument,"mouseup",u),ve(i.wrapper.ownerDocument,"mousemove",c),ve(i.scroller,"dragstart",h),ve(i.scroller,"drop",u),e.state.delayingBlurEvent=!0,setTimeout((function(){return i.input.focus()}),20),i.scroller.dragDrop&&i.scroller.dragDrop()}(e,n,t,o):function(e,t,r,n){l&&Nn(e);var i=e.display,o=e.doc;Le(t);var s,a,u=o.sel,c=u.ranges;n.addNew&&!n.extend?(a=o.sel.contains(r),s=a>-1?c[a]:new Ni(r,r)):(s=o.sel.primary(),a=o.sel.primIndex);if("rectangle"==n.unit)n.addNew||(s=new Ni(r,r)),r=pn(e,t,!0,!0),a=-1;else{var h=Cl(e,r,n.unit);s=n.extend?Qi(s,h.anchor,h.head,n.extend):h}n.addNew?-1==a?(a=c.length,io(o,Oi(e,c.concat([s]),a),{scroll:!1,origin:"*mouse"})):c.length>1&&c[a].empty()&&"char"==n.unit&&!n.extend?(io(o,Oi(e,c.slice(0,a).concat(c.slice(a+1)),0),{scroll:!1,origin:"*mouse"}),u=o.sel):to(o,a,s,$):(a=0,io(o,new Mi([s],0),$),u=o.sel);var f=r;function d(t){if(0!=lt(f,t))if(f=t,"rectangle"==n.unit){for(var i=[],l=e.options.tabSize,c=V(Ze(o,r.line).text,r.ch,l),h=V(Ze(o,t.line).text,t.ch,l),d=Math.min(c,h),p=Math.max(c,h),g=Math.min(r.line,t.line),v=Math.min(e.lastLine(),Math.max(r.line,t.line));g<=v;g++){var m=Ze(o,g).text,y=q(m,d,l);d==p?i.push(new Ni(ot(g,y),ot(g,y))):m.length>y&&i.push(new Ni(ot(g,y),ot(g,q(m,p,l))))}i.length||i.push(new Ni(r,r)),io(o,Oi(e,u.ranges.slice(0,a).concat(i),a),{origin:"*mouse",scroll:!1}),e.scrollIntoView(t)}else{var b,w=s,x=Cl(e,t,n.unit),C=w.anchor;lt(x.anchor,C)>0?(b=x.head,C=ct(w.from(),x.anchor)):(b=x.anchor,C=ut(w.to(),x.head));var S=u.ranges.slice(0);S[a]=function(e,t){var r=t.anchor,n=t.head,i=Ze(e.doc,r.line);if(0==lt(r,n)&&r.sticky==n.sticky)return t;var o=pe(i);if(!o)return t;var l=fe(o,r.ch,r.sticky),s=o[l];if(s.from!=r.ch&&s.to!=r.ch)return t;var a,u=l+(s.from==r.ch==(1!=s.level)?0:1);if(0==u||u==o.length)return t;if(n.line!=r.line)a=(n.line-r.line)*("ltr"==e.doc.direction?1:-1)>0;else{var c=fe(o,n.ch,n.sticky),h=c-l||(n.ch-r.ch)*(1==s.level?-1:1);a=c==u-1||c==u?h<0:h>0}var f=o[u+(a?-1:0)],d=a==(1==f.level),p=d?f.from:f.to,g=d?"after":"before";return r.ch==p&&r.sticky==g?t:new Ni(new ot(r.line,p,g),n)}(e,new Ni(ft(o,C),b)),io(o,Oi(e,S,a),$)}}var p=i.wrapper.getBoundingClientRect(),g=0;function v(t){var r=++g,l=pn(e,t,!0,"rectangle"==n.unit);if(l)if(0!=lt(l,f)){e.curOp.focus=H(z(e)),d(l);var s=Hn(i,o);(l.line>=s.to||l.line<s.from)&&setTimeout(oi(e,(function(){g==r&&v(t)})),150)}else{var a=t.clientY<p.top?-20:t.clientY>p.bottom?20:0;a&&setTimeout(oi(e,(function(){g==r&&(i.scroller.scrollTop+=a,v(t))})),50)}}function m(t){e.state.selectingText=!1,g=1/0,t&&(Le(t),i.input.focus()),ye(i.wrapper.ownerDocument,"mousemove",y),ye(i.wrapper.ownerDocument,"mouseup",b),o.history.lastSelOrigin=null}var y=oi(e,(function(e){0!==e.buttons&&Oe(e)?v(e):m(e)})),b=oi(e,m);e.state.selectingText=b,ve(i.wrapper.ownerDocument,"mousemove",y),ve(i.wrapper.ownerDocument,"mouseup",b)}(e,n,t,o)}(t,n,o,e):Ne(e)==r.scroller&&Le(e):2==i?(n&&Ji(t.doc,n),setTimeout((function(){return r.input.focus()}),20)):3==i&&(L?t.display.input.onContextMenu(e):Nn(t)))}}function Cl(e,t,r){if("char"==r)return new Ni(t,t);if("word"==r)return e.findWordAt(t);if("line"==r)return new Ni(ot(t.line,0),ft(e.doc,ot(t.line+1,0)));var n=r(e,t);return new Ni(n.from,n.to)}function Sl(e,t,r,n){var i,o;if(t.touches)i=t.touches[0].clientX,o=t.touches[0].clientY;else try{i=t.clientX,o=t.clientY}catch(e){return!1}if(i>=Math.floor(e.display.gutters.getBoundingClientRect().right))return!1;n&&Le(t);var l=e.display,s=l.lineDiv.getBoundingClientRect();if(o>s.bottom||!Ce(e,r))return Te(t);o-=s.top-l.viewOffset;for(var a=0;a<e.display.gutterSpecs.length;++a){var u=l.gutters.childNodes[a];if(u&&u.getBoundingClientRect().right>=i)return be(e,r,e,rt(e.doc,o),e.display.gutterSpecs[a].className,t),Te(t)}}function Ll(e,t){return Sl(e,t,"gutterClick",!0)}function kl(e,t){Tr(e.display,t)||function(e,t){if(!Ce(e,"gutterContextMenu"))return!1;return Sl(e,t,"gutterContextMenu",!1)}(e,t)||we(e,t,"contextmenu")||L||e.display.input.onContextMenu(t)}function Tl(e){e.display.wrapper.className=e.display.wrapper.className.replace(/\s*cm-s-\S+/g,"")+e.options.theme.replace(/(^|\s)\s*/g," cm-s-"),Kr(e)}wl.prototype.compare=function(e,t,r){return this.time+400>e&&0==lt(t,this.pos)&&r==this.button};var Ml={toString:function(){return"CodeMirror.Init"}},Nl={},Ol={};function Al(e,t,r){if(!t!=!(r&&r!=Ml)){var n=e.display.dragFunctions,i=t?ve:ye;i(e.display.scroller,"dragstart",n.start),i(e.display.scroller,"dragenter",n.enter),i(e.display.scroller,"dragover",n.over),i(e.display.scroller,"dragleave",n.leave),i(e.display.scroller,"drop",n.drop)}}function Dl(e){e.options.lineWrapping?(F(e.display.wrapper,"CodeMirror-wrap"),e.display.sizer.style.minWidth="",e.display.sizerWidth=null):(M(e.display.wrapper,"CodeMirror-wrap"),qt(e)),dn(e),vn(e),Kr(e),setTimeout((function(){return Xn(e)}),100)}function Wl(e,t){var r=this;if(!(this instanceof Wl))return new Wl(e,t);this.options=t=t?U(t):{},U(Nl,t,!1);var n=t.value;"string"==typeof n?n=new Eo(n,t.mode,null,t.lineSeparator,t.direction):t.mode&&(n.modeOption=t.mode),this.doc=n;var i=new Wl.inputStyles[t.inputStyle](this),o=this.display=new xi(e,n,i,t);for(var u in o.wrapper.CodeMirror=this,Tl(this),t.lineWrapping&&(this.display.wrapper.className+=" CodeMirror-wrap"),_n(this),this.state={keyMaps:[],overlays:[],modeGen:0,overwrite:!1,delayingBlurEvent:!1,focused:!1,suppressEdits:!1,pasteIncoming:-1,cutIncoming:-1,selectingText:!1,draggingText:!1,highlight:new K,keySeq:null,specialChars:null},t.autofocus&&!y&&o.input.focus(),l&&s<11&&setTimeout((function(){return r.display.input.reset(!0)}),20),function(e){var t=e.display;ve(t.scroller,"mousedown",oi(e,xl)),ve(t.scroller,"dblclick",l&&s<11?oi(e,(function(t){if(!we(e,t)){var r=pn(e,t);if(r&&!Ll(e,t)&&!Tr(e.display,t)){Le(t);var n=e.findWordAt(r);Ji(e.doc,n.anchor,n.head)}}})):function(t){return we(e,t)||Le(t)});ve(t.scroller,"contextmenu",(function(t){return kl(e,t)})),ve(t.input.getField(),"contextmenu",(function(r){t.scroller.contains(r.target)||kl(e,r)}));var r,n={end:0};function i(){t.activeTouch&&(r=setTimeout((function(){return t.activeTouch=null}),1e3),(n=t.activeTouch).end=+new Date)}function o(e){if(1!=e.touches.length)return!1;var t=e.touches[0];return t.radiusX<=1&&t.radiusY<=1}function a(e,t){if(null==t.left)return!0;var r=t.left-e.left,n=t.top-e.top;return r*r+n*n>400}ve(t.scroller,"touchstart",(function(i){if(!we(e,i)&&!o(i)&&!Ll(e,i)){t.input.ensurePolled(),clearTimeout(r);var l=+new Date;t.activeTouch={start:l,moved:!1,prev:l-n.end<=300?n:null},1==i.touches.length&&(t.activeTouch.left=i.touches[0].pageX,t.activeTouch.top=i.touches[0].pageY)}})),ve(t.scroller,"touchmove",(function(){t.activeTouch&&(t.activeTouch.moved=!0)})),ve(t.scroller,"touchend",(function(r){var n=t.activeTouch;if(n&&!Tr(t,r)&&null!=n.left&&!n.moved&&new Date-n.start<300){var o,l=e.coordsChar(t.activeTouch,"page");o=!n.prev||a(n,n.prev)?new Ni(l,l):!n.prev.prev||a(n,n.prev.prev)?e.findWordAt(l):new Ni(ot(l.line,0),ft(e.doc,ot(l.line+1,0))),e.setSelection(o.anchor,o.head),e.focus(),Le(r)}i()})),ve(t.scroller,"touchcancel",i),ve(t.scroller,"scroll",(function(){t.scroller.clientHeight&&(Bn(e,t.scroller.scrollTop),Un(e,t.scroller.scrollLeft,!0),be(e,"scroll",e))})),ve(t.scroller,"mousewheel",(function(t){return Ti(e,t)})),ve(t.scroller,"DOMMouseScroll",(function(t){return Ti(e,t)})),ve(t.wrapper,"scroll",(function(){return t.wrapper.scrollTop=t.wrapper.scrollLeft=0})),t.dragFunctions={enter:function(t){we(e,t)||Me(t)},over:function(t){we(e,t)||(!function(e,t){var r=pn(e,t);if(r){var n=document.createDocumentFragment();Sn(e,r,n),e.display.dragCursor||(e.display.dragCursor=A("div",null,"CodeMirror-cursors CodeMirror-dragcursors"),e.display.lineSpace.insertBefore(e.display.dragCursor,e.display.cursorDiv)),O(e.display.dragCursor,n)}}(e,t),Me(t))},start:function(t){return function(e,t){if(l&&(!e.state.draggingText||+new Date-Ro<100))Me(t);else if(!we(e,t)&&!Tr(e.display,t)&&(t.dataTransfer.setData("Text",e.getSelection()),t.dataTransfer.effectAllowed="copyMove",t.dataTransfer.setDragImage&&!d)){var r=A("img",null,null,"position: fixed; left: 0; top: 0;");r.src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==",f&&(r.width=r.height=1,e.display.wrapper.appendChild(r),r._top=r.offsetTop),t.dataTransfer.setDragImage(r,0,0),f&&r.parentNode.removeChild(r)}}(e,t)},drop:oi(e,zo),leave:function(t){we(e,t)||Io(e)}};var u=t.input.getField();ve(u,"keyup",(function(t){return vl.call(e,t)})),ve(u,"keydown",oi(e,gl)),ve(u,"keypress",oi(e,ml)),ve(u,"focus",(function(t){return On(e,t)})),ve(u,"blur",(function(t){return An(e,t)}))}(this),Uo(),Zn(this),this.curOp.forceUpdate=!0,Bi(this,n),t.autofocus&&!y||this.hasFocus()?setTimeout((function(){r.hasFocus()&&!r.state.focused&&On(r)}),20):An(this),Ol)Ol.hasOwnProperty(u)&&Ol[u](this,t[u],Ml);mi(this),t.finishInit&&t.finishInit(this);for(var c=0;c<Hl.length;++c)Hl[c](this);Qn(this),a&&t.lineWrapping&&"optimizelegibility"==getComputedStyle(o.lineDiv).textRendering&&(o.lineDiv.style.textRendering="auto")}Wl.defaults=Nl,Wl.optionHandlers=Ol;var Hl=[];function Fl(e,t,r,n){var i,o=e.doc;null==r&&(r="add"),"smart"==r&&(o.mode.indent?i=yt(e,t).state:r="prev");var l=e.options.tabSize,s=Ze(o,t),a=V(s.text,null,l);s.stateAfter&&(s.stateAfter=null);var u,c=s.text.match(/^\s*/)[0];if(n||/\S/.test(s.text)){if("smart"==r&&((u=o.mode.indent(i,s.text.slice(c.length),s.text))==X||u>150)){if(!n)return;r="prev"}}else u=0,r="not";"prev"==r?u=t>o.first?V(Ze(o,t-1).text,null,l):0:"add"==r?u=a+e.options.indentUnit:"subtract"==r?u=a-e.options.indentUnit:"number"==typeof r&&(u=a+r),u=Math.max(0,u);var h="",f=0;if(e.options.indentWithTabs)for(var d=Math.floor(u/l);d;--d)f+=l,h+="\t";if(f<u&&(h+=Q(u-f)),h!=c)return wo(o,h,ot(t,0),ot(t,c.length),"+input"),s.stateAfter=null,!0;for(var p=0;p<o.sel.ranges.length;p++){var g=o.sel.ranges[p];if(g.head.line==t&&g.head.ch<c.length){var v=ot(t,c.length);to(o,p,new Ni(v,v));break}}}Wl.defineInitHook=function(e){return Hl.push(e)};var Pl=null;function El(e){Pl=e}function Rl(e,t,r,n,i){var o=e.doc;e.display.shift=!1,n||(n=o.sel);var l=+new Date-200,s="paste"==i||e.state.pasteIncoming>l,a=Ee(t),u=null;if(s&&n.ranges.length>1)if(Pl&&Pl.text.join("\n")==t){if(n.ranges.length%Pl.text.length==0){u=[];for(var c=0;c<Pl.text.length;c++)u.push(o.splitLines(Pl.text[c]))}}else a.length==n.ranges.length&&e.options.pasteLinesPerSelection&&(u=ee(a,(function(e){return[e]})));for(var h=e.curOp.updateInput,f=n.ranges.length-1;f>=0;f--){var d=n.ranges[f],p=d.from(),g=d.to();d.empty()&&(r&&r>0?p=ot(p.line,p.ch-r):e.state.overwrite&&!s?g=ot(g.line,Math.min(Ze(o,g.line).text.length,g.ch+J(a).length)):s&&Pl&&Pl.lineWise&&Pl.text.join("\n")==a.join("\n")&&(p=g=ot(p.line,0)));var v={from:p,to:g,text:u?u[f%u.length]:a,origin:i||(s?"paste":e.state.cutIncoming>l?"cut":"+input")};go(e.doc,v),fr(e,"inputRead",e,v)}t&&!s&&Il(e,t),En(e),e.curOp.updateInput<2&&(e.curOp.updateInput=h),e.curOp.typing=!0,e.state.pasteIncoming=e.state.cutIncoming=-1}function zl(e,t){var r=e.clipboardData&&e.clipboardData.getData("Text");if(r)return e.preventDefault(),t.isReadOnly()||t.options.disableInput||!t.hasFocus()||ii(t,(function(){return Rl(t,r,0,null,"paste")})),!0}function Il(e,t){if(e.options.electricChars&&e.options.smartIndent)for(var r=e.doc.sel,n=r.ranges.length-1;n>=0;n--){var i=r.ranges[n];if(!(i.head.ch>100||n&&r.ranges[n-1].head.line==i.head.line)){var o=e.getModeAt(i.head),l=!1;if(o.electricChars){for(var s=0;s<o.electricChars.length;s++)if(t.indexOf(o.electricChars.charAt(s))>-1){l=Fl(e,i.head.line,"smart");break}}else o.electricInput&&o.electricInput.test(Ze(e.doc,i.head.line).text.slice(0,i.head.ch))&&(l=Fl(e,i.head.line,"smart"));l&&fr(e,"electricInput",e,i.head.line)}}}function Bl(e){for(var t=[],r=[],n=0;n<e.doc.sel.ranges.length;n++){var i=e.doc.sel.ranges[n].head.line,o={anchor:ot(i,0),head:ot(i+1,0)};r.push(o),t.push(e.getRange(o.anchor,o.head))}return{text:t,ranges:r}}function Gl(e,t,r,n){e.setAttribute("autocorrect",r?"on":"off"),e.setAttribute("autocapitalize",n?"on":"off"),e.setAttribute("spellcheck",!!t)}function Ul(){var e=A("textarea",null,null,"position: absolute; bottom: -1em; padding: 0; width: 1px; height: 1em; min-height: 1em; outline: none"),t=A("div",[e],null,"overflow: hidden; position: relative; width: 3px; height: 0px;");return a?e.style.width="1000px":e.setAttribute("wrap","off"),v&&(e.style.border="1px solid black"),t}function Vl(e,t,r,n,i){var o=t,l=r,s=Ze(e,t.line),a=i&&"rtl"==e.direction?-r:r;function u(o){var l,u;if("codepoint"==n){var c=s.text.charCodeAt(t.ch+(r>0?0:-1));if(isNaN(c))l=null;else{var h=r>0?c>=55296&&c<56320:c>=56320&&c<57343;l=new ot(t.line,Math.max(0,Math.min(s.text.length,t.ch+r*(h?2:1))),-r)}}else l=i?function(e,t,r,n){var i=pe(t,e.doc.direction);if(!i)return il(t,r,n);r.ch>=t.text.length?(r.ch=t.text.length,r.sticky="before"):r.ch<=0&&(r.ch=0,r.sticky="after");var o=fe(i,r.ch,r.sticky),l=i[o];if("ltr"==e.doc.direction&&l.level%2==0&&(n>0?l.to>r.ch:l.from<r.ch))return il(t,r,n);var s,a=function(e,r){return nl(t,e instanceof ot?e.ch:e,r)},u=function(r){return e.options.lineWrapping?(s=s||Er(e,t),rn(e,t,s,r)):{begin:0,end:t.text.length}},c=u("before"==r.sticky?a(r,-1):r.ch);if("rtl"==e.doc.direction||1==l.level){var h=1==l.level==n<0,f=a(r,h?1:-1);if(null!=f&&(h?f<=l.to&&f<=c.end:f>=l.from&&f>=c.begin)){var d=h?"before":"after";return new ot(r.line,f,d)}}var p=function(e,t,n){for(var o=function(e,t){return t?new ot(r.line,a(e,1),"before"):new ot(r.line,e,"after")};e>=0&&e<i.length;e+=t){var l=i[e],s=t>0==(1!=l.level),u=s?n.begin:a(n.end,-1);if(l.from<=u&&u<l.to)return o(u,s);if(u=s?l.from:a(l.to,-1),n.begin<=u&&u<n.end)return o(u,s)}},g=p(o+n,n,c);if(g)return g;var v=n>0?c.end:a(c.begin,-1);return null==v||n>0&&v==t.text.length||!(g=p(n>0?0:i.length-1,n,u(v)))?null:g}(e.cm,s,t,r):il(s,t,r);if(null==l){if(o||(u=t.line+a)<e.first||u>=e.first+e.size||(t=new ot(u,t.ch,t.sticky),!(s=Ze(e,u))))return!1;t=ol(i,e.cm,s,t.line,a)}else t=l;return!0}if("char"==n||"codepoint"==n)u();else if("column"==n)u(!0);else if("word"==n||"group"==n)for(var c=null,h="group"==n,f=e.cm&&e.cm.getHelper(t,"wordChars"),d=!0;!(r<0)||u(!d);d=!1){var p=s.text.charAt(t.ch)||"\n",g=oe(p,f)?"w":h&&"\n"==p?"n":!h||/\s/.test(p)?null:"p";if(!h||d||g||(g="s"),c&&c!=g){r<0&&(r=1,u(),t.sticky="after");break}if(g&&(c=g),r>0&&!u(!d))break}var v=co(e,t,o,l,!0);return st(o,v)&&(v.hitSide=!0),v}function Kl(e,t,r,n){var i,o,l=e.doc,s=t.left;if("page"==n){var a=Math.min(e.display.wrapper.clientHeight,B(e).innerHeight||l(e).documentElement.clientHeight),u=Math.max(a-.5*an(e.display),3);i=(r>0?t.bottom:t.top)+r*u}else"line"==n&&(i=r>0?t.bottom+3:t.top-3);for(;(o=en(e,s,i)).outside;){if(r<0?i<=0:i>=l.height){o.hitSide=!0;break}i+=5*r}return o}var jl=function(e){this.cm=e,this.lastAnchorNode=this.lastAnchorOffset=this.lastFocusNode=this.lastFocusOffset=null,this.polling=new K,this.composing=null,this.gracePeriod=!1,this.readDOMTimeout=null};function Xl(e,t){var r=Pr(e,t.line);if(!r||r.hidden)return null;var n=Ze(e.doc,t.line),i=Hr(r,n,t.line),o=pe(n,e.doc.direction),l="left";o&&(l=fe(o,t.ch)%2?"right":"left");var s=Br(i.map,t.ch,l);return s.offset="right"==s.collapse?s.end:s.start,s}function Yl(e,t){return t&&(e.bad=!0),e}function $l(e,t,r){var n;if(t==e.display.lineDiv){if(!(n=e.display.lineDiv.childNodes[r]))return Yl(e.clipPos(ot(e.display.viewTo-1)),!0);t=null,r=0}else for(n=t;;n=n.parentNode){if(!n||n==e.display.lineDiv)return null;if(n.parentNode&&n.parentNode==e.display.lineDiv)break}for(var i=0;i<e.display.view.length;i++){var o=e.display.view[i];if(o.node==n)return _l(o,t,r)}}function _l(e,t,r){var n=e.text.firstChild,i=!1;if(!t||!W(n,t))return Yl(ot(tt(e.line),0),!0);if(t==n&&(i=!0,t=n.childNodes[r],r=0,!t)){var o=e.rest?J(e.rest):e.line;return Yl(ot(tt(o),o.text.length),i)}var l=3==t.nodeType?t:null,s=t;for(l||1!=t.childNodes.length||3!=t.firstChild.nodeType||(l=t.firstChild,r&&(r=l.nodeValue.length));s.parentNode!=n;)s=s.parentNode;var a=e.measure,u=a.maps;function c(t,r,n){for(var i=-1;i<(u?u.length:0);i++)for(var o=i<0?a.map:u[i],l=0;l<o.length;l+=3){var s=o[l+2];if(s==t||s==r){var c=tt(i<0?e.line:e.rest[i]),h=o[l]+n;return(n<0||s!=t)&&(h=o[l+(n?1:0)]),ot(c,h)}}}var h=c(l,s,r);if(h)return Yl(h,i);for(var f=s.nextSibling,d=l?l.nodeValue.length-r:0;f;f=f.nextSibling){if(h=c(f,f.firstChild,0))return Yl(ot(h.line,h.ch-d),i);d+=f.textContent.length}for(var p=s.previousSibling,g=r;p;p=p.previousSibling){if(h=c(p,p.firstChild,-1))return Yl(ot(h.line,h.ch+g),i);g+=p.textContent.length}}jl.prototype.init=function(e){var t=this,r=this,n=r.cm,i=r.div=e.lineDiv;function o(e){for(var t=e.target;t;t=t.parentNode){if(t==i)return!0;if(/\bCodeMirror-(?:line)?widget\b/.test(t.className))break}return!1}function l(e){if(o(e)&&!we(n,e)){if(n.somethingSelected())El({lineWise:!1,text:n.getSelections()}),"cut"==e.type&&n.replaceSelection("",null,"cut");else{if(!n.options.lineWiseCopyCut)return;var t=Bl(n);El({lineWise:!0,text:t.text}),"cut"==e.type&&n.operation((function(){n.setSelections(t.ranges,0,Y),n.replaceSelection("",null,"cut")}))}if(e.clipboardData){e.clipboardData.clearData();var l=Pl.text.join("\n");if(e.clipboardData.setData("Text",l),e.clipboardData.getData("Text")==l)return void e.preventDefault()}var s=Ul(),a=s.firstChild;Gl(a),n.display.lineSpace.insertBefore(s,n.display.lineSpace.firstChild),a.value=Pl.text.join("\n");var u=H(I(i));E(a),setTimeout((function(){n.display.lineSpace.removeChild(s),u.focus(),u==i&&r.showPrimarySelection()}),50)}}i.contentEditable=!0,Gl(i,n.options.spellcheck,n.options.autocorrect,n.options.autocapitalize),ve(i,"paste",(function(e){!o(e)||we(n,e)||zl(e,n)||s<=11&&setTimeout(oi(n,(function(){return t.updateFromDOM()})),20)})),ve(i,"compositionstart",(function(e){t.composing={data:e.data,done:!1}})),ve(i,"compositionupdate",(function(e){t.composing||(t.composing={data:e.data,done:!1})})),ve(i,"compositionend",(function(e){t.composing&&(e.data!=t.composing.data&&t.readFromDOMSoon(),t.composing.done=!0)})),ve(i,"touchstart",(function(){return r.forceCompositionEnd()})),ve(i,"input",(function(){t.composing||t.readFromDOMSoon()})),ve(i,"copy",l),ve(i,"cut",l)},jl.prototype.screenReaderLabelChanged=function(e){e?this.div.setAttribute("aria-label",e):this.div.removeAttribute("aria-label")},jl.prototype.prepareSelection=function(){var e=Cn(this.cm,!1);return e.focus=H(I(this.div))==this.div,e},jl.prototype.showSelection=function(e,t){e&&this.cm.display.view.length&&((e.focus||t)&&this.showPrimarySelection(),this.showMultipleSelections(e))},jl.prototype.getSelection=function(){return this.cm.display.wrapper.ownerDocument.getSelection()},jl.prototype.showPrimarySelection=function(){var e=this.getSelection(),t=this.cm,n=t.doc.sel.primary(),i=n.from(),o=n.to();if(t.display.viewTo==t.display.viewFrom||i.line>=t.display.viewTo||o.line<t.display.viewFrom)e.removeAllRanges();else{var l=$l(t,e.anchorNode,e.anchorOffset),s=$l(t,e.focusNode,e.focusOffset);if(!l||l.bad||!s||s.bad||0!=lt(ct(l,s),i)||0!=lt(ut(l,s),o)){var a=t.display.view,u=i.line>=t.display.viewFrom&&Xl(t,i)||{node:a[0].measure.map[2],offset:0},c=o.line<t.display.viewTo&&Xl(t,o);if(!c){var h=a[a.length-1].measure,f=h.maps?h.maps[h.maps.length-1]:h.map;c={node:f[f.length-1],offset:f[f.length-2]-f[f.length-3]}}if(u&&c){var d,p=e.rangeCount&&e.getRangeAt(0);try{d=T(u.node,u.offset,c.offset,c.node)}catch(e){}d&&(!r&&t.state.focused?(e.collapse(u.node,u.offset),d.collapsed||(e.removeAllRanges(),e.addRange(d))):(e.removeAllRanges(),e.addRange(d)),p&&null==e.anchorNode?e.addRange(p):r&&this.startGracePeriod()),this.rememberSelection()}else e.removeAllRanges()}}},jl.prototype.startGracePeriod=function(){var e=this;clearTimeout(this.gracePeriod),this.gracePeriod=setTimeout((function(){e.gracePeriod=!1,e.selectionChanged()&&e.cm.operation((function(){return e.cm.curOp.selectionChanged=!0}))}),20)},jl.prototype.showMultipleSelections=function(e){O(this.cm.display.cursorDiv,e.cursors),O(this.cm.display.selectionDiv,e.selection)},jl.prototype.rememberSelection=function(){var e=this.getSelection();this.lastAnchorNode=e.anchorNode,this.lastAnchorOffset=e.anchorOffset,this.lastFocusNode=e.focusNode,this.lastFocusOffset=e.focusOffset},jl.prototype.selectionInEditor=function(){var e=this.getSelection();if(!e.rangeCount)return!1;var t=e.getRangeAt(0).commonAncestorContainer;return W(this.div,t)},jl.prototype.focus=function(){"nocursor"!=this.cm.options.readOnly&&(this.selectionInEditor()&&H(I(this.div))==this.div||this.showSelection(this.prepareSelection(),!0),this.div.focus())},jl.prototype.blur=function(){this.div.blur()},jl.prototype.getField=function(){return this.div},jl.prototype.supportsTouch=function(){return!0},jl.prototype.receivedFocus=function(){var e=this,t=this;this.selectionInEditor()?setTimeout((function(){return e.pollSelection()}),20):ii(this.cm,(function(){return t.cm.curOp.selectionChanged=!0})),this.polling.set(this.cm.options.pollInterval,(function e(){t.cm.state.focused&&(t.pollSelection(),t.polling.set(t.cm.options.pollInterval,e))}))},jl.prototype.selectionChanged=function(){var e=this.getSelection();return e.anchorNode!=this.lastAnchorNode||e.anchorOffset!=this.lastAnchorOffset||e.focusNode!=this.lastFocusNode||e.focusOffset!=this.lastFocusOffset},jl.prototype.pollSelection=function(){if(null==this.readDOMTimeout&&!this.gracePeriod&&this.selectionChanged()){var e=this.getSelection(),t=this.cm;if(m&&c&&this.cm.display.gutterSpecs.length&&function(e){for(var t=e;t;t=t.parentNode)if(/CodeMirror-gutter-wrapper/.test(t.className))return!0;return!1}(e.anchorNode))return this.cm.triggerOnKeyDown({type:"keydown",keyCode:8,preventDefault:Math.abs}),this.blur(),void this.focus();if(!this.composing){this.rememberSelection();var r=$l(t,e.anchorNode,e.anchorOffset),n=$l(t,e.focusNode,e.focusOffset);r&&n&&ii(t,(function(){io(t.doc,Ai(r,n),Y),(r.bad||n.bad)&&(t.curOp.selectionChanged=!0)}))}}},jl.prototype.pollContent=function(){null!=this.readDOMTimeout&&(clearTimeout(this.readDOMTimeout),this.readDOMTimeout=null);var e,t,r,n=this.cm,i=n.display,o=n.doc.sel.primary(),l=o.from(),s=o.to();if(0==l.ch&&l.line>n.firstLine()&&(l=ot(l.line-1,Ze(n.doc,l.line-1).length)),s.ch==Ze(n.doc,s.line).text.length&&s.line<n.lastLine()&&(s=ot(s.line+1,0)),l.line<i.viewFrom||s.line>i.viewTo-1)return!1;l.line==i.viewFrom||0==(e=gn(n,l.line))?(t=tt(i.view[0].line),r=i.view[0].node):(t=tt(i.view[e].line),r=i.view[e-1].node.nextSibling);var a,u,c=gn(n,s.line);if(c==i.view.length-1?(a=i.viewTo-1,u=i.lineDiv.lastChild):(a=tt(i.view[c+1].line)-1,u=i.view[c+1].node.previousSibling),!r)return!1;for(var h=n.doc.splitLines(function(e,t,r,n,i){var o="",l=!1,s=e.doc.lineSeparator(),a=!1;function u(e){return function(t){return t.id==e}}function c(){l&&(o+=s,a&&(o+=s),l=a=!1)}function h(e){e&&(c(),o+=e)}function f(t){if(1==t.nodeType){var r=t.getAttribute("cm-text");if(r)return void h(r);var o,d=t.getAttribute("cm-marker");if(d){var p=e.findMarks(ot(n,0),ot(i+1,0),u(+d));return void(p.length&&(o=p[0].find(0))&&h(Qe(e.doc,o.from,o.to).join(s)))}if("false"==t.getAttribute("contenteditable"))return;var g=/^(pre|div|p|li|table|br)$/i.test(t.nodeName);if(!/^br$/i.test(t.nodeName)&&0==t.textContent.length)return;g&&c();for(var v=0;v<t.childNodes.length;v++)f(t.childNodes[v]);/^(pre|p)$/i.test(t.nodeName)&&(a=!0),g&&(l=!0)}else 3==t.nodeType&&h(t.nodeValue.replace(/\u200b/g,"").replace(/\u00a0/g," "))}for(;f(t),t!=r;)t=t.nextSibling,a=!1;return o}(n,r,u,t,a)),f=Qe(n.doc,ot(t,0),ot(a,Ze(n.doc,a).text.length));h.length>1&&f.length>1;)if(J(h)==J(f))h.pop(),f.pop(),a--;else{if(h[0]!=f[0])break;h.shift(),f.shift(),t++}for(var d=0,p=0,g=h[0],v=f[0],m=Math.min(g.length,v.length);d<m&&g.charCodeAt(d)==v.charCodeAt(d);)++d;for(var y=J(h),b=J(f),w=Math.min(y.length-(1==h.length?d:0),b.length-(1==f.length?d:0));p<w&&y.charCodeAt(y.length-p-1)==b.charCodeAt(b.length-p-1);)++p;if(1==h.length&&1==f.length&&t==l.line)for(;d&&d>l.ch&&y.charCodeAt(y.length-p-1)==b.charCodeAt(b.length-p-1);)d--,p++;h[h.length-1]=y.slice(0,y.length-p).replace(/^\u200b+/,""),h[0]=h[0].slice(d).replace(/\u200b+$/,"");var x=ot(t,d),C=ot(a,f.length?J(f).length-p:0);return h.length>1||h[0]||lt(x,C)?(wo(n.doc,h,x,C,"+input"),!0):void 0},jl.prototype.ensurePolled=function(){this.forceCompositionEnd()},jl.prototype.reset=function(){this.forceCompositionEnd()},jl.prototype.forceCompositionEnd=function(){this.composing&&(clearTimeout(this.readDOMTimeout),this.composing=null,this.updateFromDOM(),this.div.blur(),this.div.focus())},jl.prototype.readFromDOMSoon=function(){var e=this;null==this.readDOMTimeout&&(this.readDOMTimeout=setTimeout((function(){if(e.readDOMTimeout=null,e.composing){if(!e.composing.done)return;e.composing=null}e.updateFromDOM()}),80))},jl.prototype.updateFromDOM=function(){var e=this;!this.cm.isReadOnly()&&this.pollContent()||ii(this.cm,(function(){return vn(e.cm)}))},jl.prototype.setUneditable=function(e){e.contentEditable="false"},jl.prototype.onKeyPress=function(e){0==e.charCode||this.composing||(e.preventDefault(),this.cm.isReadOnly()||oi(this.cm,Rl)(this.cm,String.fromCharCode(null==e.charCode?e.keyCode:e.charCode),0))},jl.prototype.readOnlyChanged=function(e){this.div.contentEditable=String("nocursor"!=e)},jl.prototype.onContextMenu=function(){},jl.prototype.resetPosition=function(){},jl.prototype.needsContentAttribute=!0;var ql=function(e){this.cm=e,this.prevInput="",this.pollingFast=!1,this.polling=new K,this.hasSelection=!1,this.composing=null,this.resetting=!1};ql.prototype.init=function(e){var t=this,r=this,n=this.cm;this.createField(e);var i=this.textarea;function o(e){if(!we(n,e)){if(n.somethingSelected())El({lineWise:!1,text:n.getSelections()});else{if(!n.options.lineWiseCopyCut)return;var t=Bl(n);El({lineWise:!0,text:t.text}),"cut"==e.type?n.setSelections(t.ranges,null,Y):(r.prevInput="",i.value=t.text.join("\n"),E(i))}"cut"==e.type&&(n.state.cutIncoming=+new Date)}}e.wrapper.insertBefore(this.wrapper,e.wrapper.firstChild),v&&(i.style.width="0px"),ve(i,"input",(function(){l&&s>=9&&t.hasSelection&&(t.hasSelection=null),r.poll()})),ve(i,"paste",(function(e){we(n,e)||zl(e,n)||(n.state.pasteIncoming=+new Date,r.fastPoll())})),ve(i,"cut",o),ve(i,"copy",o),ve(e.scroller,"paste",(function(t){if(!Tr(e,t)&&!we(n,t)){if(!i.dispatchEvent)return n.state.pasteIncoming=+new Date,void r.focus();var o=new Event("paste");o.clipboardData=t.clipboardData,i.dispatchEvent(o)}})),ve(e.lineSpace,"selectstart",(function(t){Tr(e,t)||Le(t)})),ve(i,"compositionstart",(function(){var e=n.getCursor("from");r.composing&&r.composing.range.clear(),r.composing={start:e,range:n.markText(e,n.getCursor("to"),{className:"CodeMirror-composing"})}})),ve(i,"compositionend",(function(){r.composing&&(r.poll(),r.composing.range.clear(),r.composing=null)}))},ql.prototype.createField=function(e){this.wrapper=Ul(),this.textarea=this.wrapper.firstChild;var t=this.cm.options;Gl(this.textarea,t.spellcheck,t.autocorrect,t.autocapitalize)},ql.prototype.screenReaderLabelChanged=function(e){e?this.textarea.setAttribute("aria-label",e):this.textarea.removeAttribute("aria-label")},ql.prototype.prepareSelection=function(){var e=this.cm,t=e.display,r=e.doc,n=Cn(e);if(e.options.moveInputWithCursor){var i=Zr(e,r.sel.primary().head,"div"),o=t.wrapper.getBoundingClientRect(),l=t.lineDiv.getBoundingClientRect();n.teTop=Math.max(0,Math.min(t.wrapper.clientHeight-10,i.top+l.top-o.top)),n.teLeft=Math.max(0,Math.min(t.wrapper.clientWidth-10,i.left+l.left-o.left))}return n},ql.prototype.showSelection=function(e){var t=this.cm.display;O(t.cursorDiv,e.cursors),O(t.selectionDiv,e.selection),null!=e.teTop&&(this.wrapper.style.top=e.teTop+"px",this.wrapper.style.left=e.teLeft+"px")},ql.prototype.reset=function(e){if(!(this.contextMenuPending||this.composing&&e)){var t=this.cm;if(this.resetting=!0,t.somethingSelected()){this.prevInput="";var r=t.getSelection();this.textarea.value=r,t.state.focused&&E(this.textarea),l&&s>=9&&(this.hasSelection=r)}else e||(this.prevInput=this.textarea.value="",l&&s>=9&&(this.hasSelection=null));this.resetting=!1}},ql.prototype.getField=function(){return this.textarea},ql.prototype.supportsTouch=function(){return!1},ql.prototype.focus=function(){if("nocursor"!=this.cm.options.readOnly&&(!y||H(I(this.textarea))!=this.textarea))try{this.textarea.focus()}catch(e){}},ql.prototype.blur=function(){this.textarea.blur()},ql.prototype.resetPosition=function(){this.wrapper.style.top=this.wrapper.style.left=0},ql.prototype.receivedFocus=function(){this.slowPoll()},ql.prototype.slowPoll=function(){var e=this;this.pollingFast||this.polling.set(this.cm.options.pollInterval,(function(){e.poll(),e.cm.state.focused&&e.slowPoll()}))},ql.prototype.fastPoll=function(){var e=!1,t=this;t.pollingFast=!0,t.polling.set(20,(function r(){t.poll()||e?(t.pollingFast=!1,t.slowPoll()):(e=!0,t.polling.set(60,r))}))},ql.prototype.poll=function(){var e=this,t=this.cm,r=this.textarea,n=this.prevInput;if(this.contextMenuPending||this.resetting||!t.state.focused||Re(r)&&!n&&!this.composing||t.isReadOnly()||t.options.disableInput||t.state.keySeq)return!1;var i=r.value;if(i==n&&!t.somethingSelected())return!1;if(l&&s>=9&&this.hasSelection===i||b&&/[\uf700-\uf7ff]/.test(i))return t.display.input.reset(),!1;if(t.doc.sel==t.display.selForContextMenu){var o=i.charCodeAt(0);if(8203!=o||n||(n="​"),8666==o)return this.reset(),this.cm.execCommand("undo")}for(var a=0,u=Math.min(n.length,i.length);a<u&&n.charCodeAt(a)==i.charCodeAt(a);)++a;return ii(t,(function(){Rl(t,i.slice(a),n.length-a,null,e.composing?"*compose":null),i.length>1e3||i.indexOf("\n")>-1?r.value=e.prevInput="":e.prevInput=i,e.composing&&(e.composing.range.clear(),e.composing.range=t.markText(e.composing.start,t.getCursor("to"),{className:"CodeMirror-composing"}))})),!0},ql.prototype.ensurePolled=function(){this.pollingFast&&this.poll()&&(this.pollingFast=!1)},ql.prototype.onKeyPress=function(){l&&s>=9&&(this.hasSelection=null),this.fastPoll()},ql.prototype.onContextMenu=function(e){var t=this,r=t.cm,n=r.display,i=t.textarea;t.contextMenuPending&&t.contextMenuPending();var o=pn(r,e),u=n.scroller.scrollTop;if(o&&!f){r.options.resetSelectionOnContextMenu&&-1==r.doc.sel.contains(o)&&oi(r,io)(r.doc,Ai(o),Y);var c,h=i.style.cssText,d=t.wrapper.style.cssText,p=t.wrapper.offsetParent.getBoundingClientRect();if(t.wrapper.style.cssText="position: static",i.style.cssText="position: absolute; width: 30px; height: 30px;\n      top: "+(e.clientY-p.top-5)+"px; left: "+(e.clientX-p.left-5)+"px;\n      z-index: 1000; background: "+(l?"rgba(255, 255, 255, .05)":"transparent")+";\n      outline: none; border-width: 0; outline: none; overflow: hidden; opacity: .05; filter: alpha(opacity=5);",a&&(c=i.ownerDocument.defaultView.scrollY),n.input.focus(),a&&i.ownerDocument.defaultView.scrollTo(null,c),n.input.reset(),r.somethingSelected()||(i.value=t.prevInput=" "),t.contextMenuPending=m,n.selForContextMenu=r.doc.sel,clearTimeout(n.detectingSelectAll),l&&s>=9&&v(),L){Me(e);var g=function(){ye(window,"mouseup",g),setTimeout(m,20)};ve(window,"mouseup",g)}else setTimeout(m,50)}function v(){if(null!=i.selectionStart){var e=r.somethingSelected(),o="​"+(e?i.value:"");i.value="⇚",i.value=o,t.prevInput=e?"":"​",i.selectionStart=1,i.selectionEnd=o.length,n.selForContextMenu=r.doc.sel}}function m(){if(t.contextMenuPending==m&&(t.contextMenuPending=!1,t.wrapper.style.cssText=d,i.style.cssText=h,l&&s<9&&n.scrollbars.setScrollTop(n.scroller.scrollTop=u),null!=i.selectionStart)){(!l||l&&s<9)&&v();var e=0,o=function(){n.selForContextMenu==r.doc.sel&&0==i.selectionStart&&i.selectionEnd>0&&"​"==t.prevInput?oi(r,fo)(r):e++<10?n.detectingSelectAll=setTimeout(o,500):(n.selForContextMenu=null,n.input.reset())};n.detectingSelectAll=setTimeout(o,200)}}},ql.prototype.readOnlyChanged=function(e){e||this.reset(),this.textarea.disabled="nocursor"==e,this.textarea.readOnly=!!e},ql.prototype.setUneditable=function(){},ql.prototype.needsContentAttribute=!1,function(e){var t=e.optionHandlers;function r(r,n,i,o){e.defaults[r]=n,i&&(t[r]=o?function(e,t,r){r!=Ml&&i(e,t,r)}:i)}e.defineOption=r,e.Init=Ml,r("value","",(function(e,t){return e.setValue(t)}),!0),r("mode",null,(function(e,t){e.doc.modeOption=t,Pi(e)}),!0),r("indentUnit",2,Pi,!0),r("indentWithTabs",!1),r("smartIndent",!0),r("tabSize",4,(function(e){Ei(e),Kr(e),vn(e)}),!0),r("lineSeparator",null,(function(e,t){if(e.doc.lineSep=t,t){var r=[],n=e.doc.first;e.doc.iter((function(e){for(var i=0;;){var o=e.text.indexOf(t,i);if(-1==o)break;i=o+t.length,r.push(ot(n,o))}n++}));for(var i=r.length-1;i>=0;i--)wo(e.doc,t,r[i],ot(r[i].line,r[i].ch+t.length))}})),r("specialChars",/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]/g,(function(e,t,r){e.state.specialChars=new RegExp(t.source+(t.test("\t")?"":"|\t"),"g"),r!=Ml&&e.refresh()})),r("specialCharPlaceholder",nr,(function(e){return e.refresh()}),!0),r("electricChars",!0),r("inputStyle",y?"contenteditable":"textarea",(function(){throw new Error("inputStyle can not (yet) be changed in a running editor")}),!0),r("spellcheck",!1,(function(e,t){return e.getInputField().spellcheck=t}),!0),r("autocorrect",!1,(function(e,t){return e.getInputField().autocorrect=t}),!0),r("autocapitalize",!1,(function(e,t){return e.getInputField().autocapitalize=t}),!0),r("rtlMoveVisually",!x),r("wholeLineUpdateBefore",!0),r("theme","default",(function(e){Tl(e),wi(e)}),!0),r("keyMap","default",(function(e,t,r){var n=tl(t),i=r!=Ml&&tl(r);i&&i.detach&&i.detach(e,n),n.attach&&n.attach(e,i||null)})),r("extraKeys",null),r("configureMouse",null),r("lineWrapping",!1,Dl,!0),r("gutters",[],(function(e,t){e.display.gutterSpecs=yi(t,e.options.lineNumbers),wi(e)}),!0),r("fixedGutter",!0,(function(e,t){e.display.gutters.style.left=t?hn(e.display)+"px":"0",e.refresh()}),!0),r("coverGutterNextToScrollbar",!1,(function(e){return Xn(e)}),!0),r("scrollbarStyle","native",(function(e){_n(e),Xn(e),e.display.scrollbars.setScrollTop(e.doc.scrollTop),e.display.scrollbars.setScrollLeft(e.doc.scrollLeft)}),!0),r("lineNumbers",!1,(function(e,t){e.display.gutterSpecs=yi(e.options.gutters,t),wi(e)}),!0),r("firstLineNumber",1,wi,!0),r("lineNumberFormatter",(function(e){return e}),wi,!0),r("showCursorWhenSelecting",!1,xn,!0),r("resetSelectionOnContextMenu",!0),r("lineWiseCopyCut",!0),r("pasteLinesPerSelection",!0),r("selectionsMayTouch",!1),r("readOnly",!1,(function(e,t){"nocursor"==t&&(An(e),e.display.input.blur()),e.display.input.readOnlyChanged(t)})),r("screenReaderLabel",null,(function(e,t){t=""===t?null:t,e.display.input.screenReaderLabelChanged(t)})),r("disableInput",!1,(function(e,t){t||e.display.input.reset()}),!0),r("dragDrop",!0,Al),r("allowDropFileTypes",null),r("cursorBlinkRate",530),r("cursorScrollMargin",0),r("cursorHeight",1,xn,!0),r("singleCursorHeightPerLine",!0,xn,!0),r("workTime",100),r("workDelay",100),r("flattenSpans",!0,Ei,!0),r("addModeClass",!1,Ei,!0),r("pollInterval",100),r("undoDepth",200,(function(e,t){return e.doc.history.undoDepth=t})),r("historyEventDelay",1250),r("viewportMargin",10,(function(e){return e.refresh()}),!0),r("maxHighlightLength",1e4,Ei,!0),r("moveInputWithCursor",!0,(function(e,t){t||e.display.input.resetPosition()})),r("tabindex",null,(function(e,t){return e.display.input.getField().tabIndex=t||""})),r("autofocus",null),r("direction","ltr",(function(e,t){return e.doc.setDirection(t)}),!0),r("phrases",null)}(Wl),function(e){var t=e.optionHandlers,r=e.helpers={};e.prototype={constructor:e,focus:function(){B(this).focus(),this.display.input.focus()},setOption:function(e,r){var n=this.options,i=n[e];n[e]==r&&"mode"!=e||(n[e]=r,t.hasOwnProperty(e)&&oi(this,t[e])(this,r,i),be(this,"optionChange",this,e))},getOption:function(e){return this.options[e]},getDoc:function(){return this.doc},addKeyMap:function(e,t){this.state.keyMaps[t?"push":"unshift"](tl(e))},removeKeyMap:function(e){for(var t=this.state.keyMaps,r=0;r<t.length;++r)if(t[r]==e||t[r].name==e)return t.splice(r,1),!0},addOverlay:li((function(t,r){var n=t.token?t:e.getMode(this.options,t);if(n.startState)throw new Error("Overlays may not be stateful.");!function(e,t,r){for(var n=0,i=r(t);n<e.length&&r(e[n])<=i;)n++;e.splice(n,0,t)}(this.state.overlays,{mode:n,modeSpec:t,opaque:r&&r.opaque,priority:r&&r.priority||0},(function(e){return e.priority})),this.state.modeGen++,vn(this)})),removeOverlay:li((function(e){for(var t=this.state.overlays,r=0;r<t.length;++r){var n=t[r].modeSpec;if(n==e||"string"==typeof e&&n.name==e)return t.splice(r,1),this.state.modeGen++,void vn(this)}})),indentLine:li((function(e,t,r){"string"!=typeof t&&"number"!=typeof t&&(t=null==t?this.options.smartIndent?"smart":"prev":t?"add":"subtract"),nt(this.doc,e)&&Fl(this,e,t,r)})),indentSelection:li((function(e){for(var t=this.doc.sel.ranges,r=-1,n=0;n<t.length;n++){var i=t[n];if(i.empty())i.head.line>r&&(Fl(this,i.head.line,e,!0),r=i.head.line,n==this.doc.sel.primIndex&&En(this));else{var o=i.from(),l=i.to(),s=Math.max(r,o.line);r=Math.min(this.lastLine(),l.line-(l.ch?0:1))+1;for(var a=s;a<r;++a)Fl(this,a,e);var u=this.doc.sel.ranges;0==o.ch&&t.length==u.length&&u[n].from().ch>0&&to(this.doc,n,new Ni(o,u[n].to()),Y)}}})),getTokenAt:function(e,t){return St(this,e,t)},getLineTokens:function(e,t){return St(this,ot(e),t,!0)},getTokenTypeAt:function(e){e=ft(this.doc,e);var t,r=mt(this,Ze(this.doc,e.line)),n=0,i=(r.length-1)/2,o=e.ch;if(0==o)t=r[2];else for(;;){var l=n+i>>1;if((l?r[2*l-1]:0)>=o)i=l;else{if(!(r[2*l+1]<o)){t=r[2*l+2];break}n=l+1}}var s=t?t.indexOf("overlay "):-1;return s<0?t:0==s?null:t.slice(0,s-1)},getModeAt:function(t){var r=this.doc.mode;return r.innerMode?e.innerMode(r,this.getTokenAt(t).state).mode:r},getHelper:function(e,t){return this.getHelpers(e,t)[0]},getHelpers:function(e,t){var n=[];if(!r.hasOwnProperty(t))return n;var i=r[t],o=this.getModeAt(e);if("string"==typeof o[t])i[o[t]]&&n.push(i[o[t]]);else if(o[t])for(var l=0;l<o[t].length;l++){var s=i[o[t][l]];s&&n.push(s)}else o.helperType&&i[o.helperType]?n.push(i[o.helperType]):i[o.name]&&n.push(i[o.name]);for(var a=0;a<i._global.length;a++){var u=i._global[a];u.pred(o,this)&&-1==j(n,u.val)&&n.push(u.val)}return n},getStateAfter:function(e,t){var r=this.doc;return yt(this,(e=ht(r,null==e?r.first+r.size-1:e))+1,t).state},cursorCoords:function(e,t){var r=this.doc.sel.primary();return Zr(this,null==e?r.head:"object"==typeof e?ft(this.doc,e):e?r.from():r.to(),t||"page")},charCoords:function(e,t){return qr(this,ft(this.doc,e),t||"page")},coordsChar:function(e,t){return en(this,(e=_r(this,e,t||"page")).left,e.top)},lineAtHeight:function(e,t){return e=_r(this,{top:e,left:0},t||"page").top,rt(this.doc,e+this.display.viewOffset)},heightAtLine:function(e,t,r){var n,i=!1;if("number"==typeof e){var o=this.doc.first+this.doc.size-1;e<this.doc.first?e=this.doc.first:e>o&&(e=o,i=!0),n=Ze(this.doc,e)}else n=e;return $r(this,n,{top:0,left:0},t||"page",r||i).top+(i?this.doc.height-$t(n):0)},defaultTextHeight:function(){return an(this.display)},defaultCharWidth:function(){return un(this.display)},getViewport:function(){return{from:this.display.viewFrom,to:this.display.viewTo}},addWidget:function(e,t,r,n,i){var o,l,s,a=this.display,u=(e=Zr(this,ft(this.doc,e))).bottom,c=e.left;if(t.style.position="absolute",t.setAttribute("cm-ignore-events","true"),this.display.input.setUneditable(t),a.sizer.appendChild(t),"over"==n)u=e.top;else if("above"==n||"near"==n){var h=Math.max(a.wrapper.clientHeight,this.doc.height),f=Math.max(a.sizer.clientWidth,a.lineSpace.clientWidth);("above"==n||e.bottom+t.offsetHeight>h)&&e.top>t.offsetHeight?u=e.top-t.offsetHeight:e.bottom+t.offsetHeight<=h&&(u=e.bottom),c+t.offsetWidth>f&&(c=f-t.offsetWidth)}t.style.top=u+"px",t.style.left=t.style.right="","right"==i?(c=a.sizer.clientWidth-t.offsetWidth,t.style.right="0px"):("left"==i?c=0:"middle"==i&&(c=(a.sizer.clientWidth-t.offsetWidth)/2),t.style.left=c+"px"),r&&(o=this,l={left:c,top:u,right:c+t.offsetWidth,bottom:u+t.offsetHeight},null!=(s=Fn(o,l)).scrollTop&&Bn(o,s.scrollTop),null!=s.scrollLeft&&Un(o,s.scrollLeft))},triggerOnKeyDown:li(gl),triggerOnKeyPress:li(ml),triggerOnKeyUp:vl,triggerOnMouseDown:li(xl),execCommand:function(e){if(ll.hasOwnProperty(e))return ll[e].call(null,this)},triggerElectric:li((function(e){Il(this,e)})),findPosH:function(e,t,r,n){var i=1;t<0&&(i=-1,t=-t);for(var o=ft(this.doc,e),l=0;l<t&&!(o=Vl(this.doc,o,i,r,n)).hitSide;++l);return o},moveH:li((function(e,t){var r=this;this.extendSelectionsBy((function(n){return r.display.shift||r.doc.extend||n.empty()?Vl(r.doc,n.head,e,t,r.options.rtlMoveVisually):e<0?n.from():n.to()}),_)})),deleteH:li((function(e,t){var r=this.doc.sel,n=this.doc;r.somethingSelected()?n.replaceSelection("",null,"+delete"):rl(this,(function(r){var i=Vl(n,r.head,e,t,!1);return e<0?{from:i,to:r.head}:{from:r.head,to:i}}))})),findPosV:function(e,t,r,n){var i=1,o=n;t<0&&(i=-1,t=-t);for(var l=ft(this.doc,e),s=0;s<t;++s){var a=Zr(this,l,"div");if(null==o?o=a.left:a.left=o,(l=Kl(this,a,i,r)).hitSide)break}return l},moveV:li((function(e,t){var r=this,n=this.doc,i=[],o=!this.display.shift&&!n.extend&&n.sel.somethingSelected();if(n.extendSelectionsBy((function(l){if(o)return e<0?l.from():l.to();var s=Zr(r,l.head,"div");null!=l.goalColumn&&(s.left=l.goalColumn),i.push(s.left);var a=Kl(r,s,e,t);return"page"==t&&l==n.sel.primary()&&Pn(r,qr(r,a,"div").top-s.top),a}),_),i.length)for(var l=0;l<n.sel.ranges.length;l++)n.sel.ranges[l].goalColumn=i[l]})),findWordAt:function(e){var t=Ze(this.doc,e.line).text,r=e.ch,n=e.ch;if(t){var i=this.getHelper(e,"wordChars");"before"!=e.sticky&&n!=t.length||!r?++n:--r;for(var o=t.charAt(r),l=oe(o,i)?function(e){return oe(e,i)}:/\s/.test(o)?function(e){return/\s/.test(e)}:function(e){return!/\s/.test(e)&&!oe(e)};r>0&&l(t.charAt(r-1));)--r;for(;n<t.length&&l(t.charAt(n));)++n}return new Ni(ot(e.line,r),ot(e.line,n))},toggleOverwrite:function(e){null!=e&&e==this.state.overwrite||((this.state.overwrite=!this.state.overwrite)?F(this.display.cursorDiv,"CodeMirror-overwrite"):M(this.display.cursorDiv,"CodeMirror-overwrite"),be(this,"overwriteToggle",this,this.state.overwrite))},hasFocus:function(){return this.display.input.getField()==H(z(this))},isReadOnly:function(){return!(!this.options.readOnly&&!this.doc.cantEdit)},scrollTo:li((function(e,t){Rn(this,e,t)})),getScrollInfo:function(){var e=this.display.scroller;return{left:e.scrollLeft,top:e.scrollTop,height:e.scrollHeight-Ar(this)-this.display.barHeight,width:e.scrollWidth-Ar(this)-this.display.barWidth,clientHeight:Wr(this),clientWidth:Dr(this)}},scrollIntoView:li((function(e,t){null==e?(e={from:this.doc.sel.primary().head,to:null},null==t&&(t=this.options.cursorScrollMargin)):"number"==typeof e?e={from:ot(e,0),to:null}:null==e.from&&(e={from:e,to:null}),e.to||(e.to=e.from),e.margin=t||0,null!=e.from.line?function(e,t){zn(e),e.curOp.scrollToPos=t}(this,e):In(this,e.from,e.to,e.margin)})),setSize:li((function(e,t){var r=this,n=function(e){return"number"==typeof e||/^\d+$/.test(String(e))?e+"px":e};null!=e&&(this.display.wrapper.style.width=n(e)),null!=t&&(this.display.wrapper.style.height=n(t)),this.options.lineWrapping&&Vr(this);var i=this.display.viewFrom;this.doc.iter(i,this.display.viewTo,(function(e){if(e.widgets)for(var t=0;t<e.widgets.length;t++)if(e.widgets[t].noHScroll){mn(r,i,"widget");break}++i})),this.curOp.forceUpdate=!0,be(this,"refresh",this)})),operation:function(e){return ii(this,e)},startOperation:function(){return Zn(this)},endOperation:function(){return Qn(this)},refresh:li((function(){var e=this.display.cachedTextHeight;vn(this),this.curOp.forceUpdate=!0,Kr(this),Rn(this,this.doc.scrollLeft,this.doc.scrollTop),pi(this.display),(null==e||Math.abs(e-an(this.display))>.5||this.options.lineWrapping)&&dn(this),be(this,"refresh",this)})),swapDoc:li((function(e){var t=this.doc;return t.cm=null,this.state.selectingText&&this.state.selectingText(),Bi(this,e),Kr(this),this.display.input.reset(),Rn(this,e.scrollLeft,e.scrollTop),this.curOp.forceScroll=!0,fr(this,"swapDoc",this,t),t})),phrase:function(e){var t=this.options.phrases;return t&&Object.prototype.hasOwnProperty.call(t,e)?t[e]:e},getInputField:function(){return this.display.input.getField()},getWrapperElement:function(){return this.display.wrapper},getScrollerElement:function(){return this.display.scroller},getGutterElement:function(){return this.display.gutters}},Se(e),e.registerHelper=function(t,n,i){r.hasOwnProperty(t)||(r[t]=e[t]={_global:[]}),r[t][n]=i},e.registerGlobalHelper=function(t,n,i,o){e.registerHelper(t,n,o),r[t]._global.push({pred:i,val:o})}}(Wl);var Zl="iter insert remove copy getEditor constructor".split(" ");for(var Ql in Eo.prototype)Eo.prototype.hasOwnProperty(Ql)&&j(Zl,Ql)<0&&(Wl.prototype[Ql]=function(e){return function(){return e.apply(this.doc,arguments)}}(Eo.prototype[Ql]));return Se(Eo),Wl.inputStyles={textarea:ql,contenteditable:jl},Wl.defineMode=function(e){Wl.defaults.mode||"null"==e||(Wl.defaults.mode=e),Ue.apply(this,arguments)},Wl.defineMIME=function(e,t){Ge[e]=t},Wl.defineMode("null",(function(){return{token:function(e){return e.skipToEnd()}}})),Wl.defineMIME("text/plain","null"),Wl.defineExtension=function(e,t){Wl.prototype[e]=t},Wl.defineDocExtension=function(e,t){Eo.prototype[e]=t},Wl.fromTextArea=function(e,t){if((t=t?U(t):{}).value=e.value,!t.tabindex&&e.tabIndex&&(t.tabindex=e.tabIndex),!t.placeholder&&e.placeholder&&(t.placeholder=e.placeholder),null==t.autofocus){var r=H(I(e));t.autofocus=r==e||null!=e.getAttribute("autofocus")&&r==document.body}function n(){e.value=s.getValue()}var i;if(e.form&&(ve(e.form,"submit",n),!t.leaveSubmitMethodAlone)){var o=e.form;i=o.submit;try{var l=o.submit=function(){n(),o.submit=i,o.submit(),o.submit=l}}catch(e){}}t.finishInit=function(r){r.save=n,r.getTextArea=function(){return e},r.toTextArea=function(){r.toTextArea=isNaN,n(),e.parentNode.removeChild(r.getWrapperElement()),e.style.display="",e.form&&(ye(e.form,"submit",n),t.leaveSubmitMethodAlone||"function"!=typeof e.form.submit||(e.form.submit=i))}},e.style.display="none";var s=Wl((function(t){return e.parentNode.insertBefore(t,e.nextSibling)}),t);return s},function(e){e.off=ye,e.on=ve,e.wheelEventPixels=ki,e.Doc=Eo,e.splitLines=Ee,e.countColumn=V,e.findColumn=q,e.isWordChar=ie,e.Pass=X,e.signal=be,e.Line=Zt,e.changeEnd=Di,e.scrollbarModel=$n,e.Pos=ot,e.cmpPos=lt,e.modes=Be,e.mimeModes=Ge,e.resolveMode=Ve,e.getMode=Ke,e.modeExtensions=je,e.extendMode=Xe,e.copyState=Ye,e.startState=_e,e.innerMode=$e,e.commands=ll,e.keyMap=$o,e.keyName=el,e.isModifierKey=Qo,e.lookupKey=Zo,e.normalizeKeyMap=qo,e.StringStream=qe,e.SharedTextMarker=Wo,e.TextMarker=Ao,e.LineWidget=Mo,e.e_preventDefault=Le,e.e_stopPropagation=ke,e.e_stop=Me,e.addClass=F,e.contains=W,e.rmClass=M,e.keyNames=Ko}(Wl),Wl.version="5.65.21",Wl}));
/**
 * Minified by jsDelivr using Terser v5.39.0.
 * Original file: /npm/codemirror@5.65.21/mode/xml/xml.js
 *
 * Do NOT use SRI with dynamically generated files! More information: https://www.jsdelivr.com/using-sri-with-dynamic-files
 */
!function(t){"object"==typeof exports&&"object"==typeof module?t(require("../../lib/codemirror")):"function"==typeof define&&define.amd?define(["../../lib/codemirror"],t):t(CodeMirror)}((function(t){"use strict";var e={autoSelfClosers:{area:!0,base:!0,br:!0,col:!0,command:!0,embed:!0,frame:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0,menuitem:!0},implicitlyClosed:{dd:!0,li:!0,optgroup:!0,option:!0,p:!0,rp:!0,rt:!0,tbody:!0,td:!0,tfoot:!0,th:!0,tr:!0},contextGrabbers:{dd:{dd:!0,dt:!0},dt:{dd:!0,dt:!0},li:{li:!0},option:{option:!0,optgroup:!0},optgroup:{optgroup:!0},p:{address:!0,article:!0,aside:!0,blockquote:!0,dir:!0,div:!0,dl:!0,fieldset:!0,footer:!0,form:!0,h1:!0,h2:!0,h3:!0,h4:!0,h5:!0,h6:!0,header:!0,hgroup:!0,hr:!0,menu:!0,nav:!0,ol:!0,p:!0,pre:!0,section:!0,table:!0,ul:!0},rp:{rp:!0,rt:!0},rt:{rp:!0,rt:!0},tbody:{tbody:!0,tfoot:!0},td:{td:!0,th:!0},tfoot:{tbody:!0},th:{td:!0,th:!0},thead:{tbody:!0,tfoot:!0},tr:{tr:!0}},doNotIndent:{pre:!0},allowUnquoted:!0,allowMissing:!0,caseFold:!0},n={autoSelfClosers:{},implicitlyClosed:{},contextGrabbers:{},doNotIndent:{},allowUnquoted:!1,allowMissing:!1,allowMissingTagName:!1,caseFold:!1};t.defineMode("xml",(function(r,o){var a,i,l=r.indentUnit,u={},c=o.htmlMode?e:n;for(var d in c)u[d]=c[d];for(var d in o)u[d]=o[d];function s(t,e){function n(n){return e.tokenize=n,n(t,e)}var r=t.next();return"<"==r?t.eat("!")?t.eat("[")?t.match("CDATA[")?n(m("atom","]]>")):null:t.match("--")?n(m("comment","--\x3e")):t.match("DOCTYPE",!0,!0)?(t.eatWhile(/[\w\._\-]/),n(g(1))):null:t.eat("?")?(t.eatWhile(/[\w\._\-]/),e.tokenize=m("meta","?>"),"meta"):(a=t.eat("/")?"closeTag":"openTag",e.tokenize=f,"tag bracket"):"&"==r?(t.eat("#")?t.eat("x")?t.eatWhile(/[a-fA-F\d]/)&&t.eat(";"):t.eatWhile(/[\d]/)&&t.eat(";"):t.eatWhile(/[\w\.\-:]/)&&t.eat(";"))?"atom":"error":(t.eatWhile(/[^&<]/),null)}function f(t,e){var n,r,o=t.next();if(">"==o||"/"==o&&t.eat(">"))return e.tokenize=s,a=">"==o?"endTag":"selfcloseTag","tag bracket";if("="==o)return a="equals",null;if("<"==o){e.tokenize=s,e.state=k,e.tagName=e.tagStart=null;var i=e.tokenize(t,e);return i?i+" tag error":"tag error"}return/[\'\"]/.test(o)?(e.tokenize=(n=o,r=function(t,e){for(;!t.eol();)if(t.next()==n){e.tokenize=f;break}return"string"},r.isInAttribute=!0,r),e.stringStartCol=t.column(),e.tokenize(t,e)):(t.match(/^[^\s\u00a0=<>\"\']*[^\s\u00a0=<>\"\'\/]/),"word")}function m(t,e){return function(n,r){for(;!n.eol();){if(n.match(e)){r.tokenize=s;break}n.next()}return t}}function g(t){return function(e,n){for(var r;null!=(r=e.next());){if("<"==r)return n.tokenize=g(t+1),n.tokenize(e,n);if(">"==r){if(1==t){n.tokenize=s;break}return n.tokenize=g(t-1),n.tokenize(e,n)}}return"meta"}}function p(t){return t&&t.toLowerCase()}function h(t,e,n){this.prev=t.context,this.tagName=e||"",this.indent=t.indented,this.startOfLine=n,(u.doNotIndent.hasOwnProperty(e)||t.context&&t.context.noIndent)&&(this.noIndent=!0)}function x(t){t.context&&(t.context=t.context.prev)}function b(t,e){for(var n;;){if(!t.context)return;if(n=t.context.tagName,!u.contextGrabbers.hasOwnProperty(p(n))||!u.contextGrabbers[p(n)].hasOwnProperty(p(e)))return;x(t)}}function k(t,e,n){return"openTag"==t?(n.tagStart=e.column(),w):"closeTag"==t?v:k}function w(t,e,n){return"word"==t?(n.tagName=e.current(),i="tag",y):u.allowMissingTagName&&"endTag"==t?(i="tag bracket",y(t,e,n)):(i="error",w)}function v(t,e,n){if("word"==t){var r=e.current();return n.context&&n.context.tagName!=r&&u.implicitlyClosed.hasOwnProperty(p(n.context.tagName))&&x(n),n.context&&n.context.tagName==r||!1===u.matchClosing?(i="tag",T):(i="tag error",N)}return u.allowMissingTagName&&"endTag"==t?(i="tag bracket",T(t,e,n)):(i="error",N)}function T(t,e,n){return"endTag"!=t?(i="error",T):(x(n),k)}function N(t,e,n){return i="error",T(t,0,n)}function y(t,e,n){if("word"==t)return i="attribute",C;if("endTag"==t||"selfcloseTag"==t){var r=n.tagName,o=n.tagStart;return n.tagName=n.tagStart=null,"selfcloseTag"==t||u.autoSelfClosers.hasOwnProperty(p(r))?b(n,r):(b(n,r),n.context=new h(n,r,o==n.indented)),k}return i="error",y}function C(t,e,n){return"equals"==t?z:(u.allowMissing||(i="error"),y(t,0,n))}function z(t,e,n){return"string"==t?M:"word"==t&&u.allowUnquoted?(i="string",y):(i="error",y(t,0,n))}function M(t,e,n){return"string"==t?M:y(t,0,n)}return s.isInText=!0,{startState:function(t){var e={tokenize:s,state:k,indented:t||0,tagName:null,tagStart:null,context:null};return null!=t&&(e.baseIndent=t),e},token:function(t,e){if(!e.tagName&&t.sol()&&(e.indented=t.indentation()),t.eatSpace())return null;a=null;var n=e.tokenize(t,e);return(n||a)&&"comment"!=n&&(i=null,e.state=e.state(a||n,t,e),i&&(n="error"==i?n+" error":i)),n},indent:function(e,n,r){var o=e.context;if(e.tokenize.isInAttribute)return e.tagStart==e.indented?e.stringStartCol+1:e.indented+l;if(o&&o.noIndent)return t.Pass;if(e.tokenize!=f&&e.tokenize!=s)return r?r.match(/^(\s*)/)[0].length:0;if(e.tagName)return!1!==u.multilineTagIndentPastTag?e.tagStart+e.tagName.length+2:e.tagStart+l*(u.multilineTagIndentFactor||1);if(u.alignCDATA&&/<!\[CDATA\[/.test(n))return 0;var a=n&&/^<(\/)?([\w_:\.-]*)/.exec(n);if(a&&a[1])for(;o;){if(o.tagName==a[2]){o=o.prev;break}if(!u.implicitlyClosed.hasOwnProperty(p(o.tagName)))break;o=o.prev}else if(a)for(;o;){var i=u.contextGrabbers[p(o.tagName)];if(!i||!i.hasOwnProperty(p(a[2])))break;o=o.prev}for(;o&&o.prev&&!o.startOfLine;)o=o.prev;return o?o.indent+l:e.baseIndent||0},electricInput:/<\/[\s\w:]+>$/,blockCommentStart:"\x3c!--",blockCommentEnd:"--\x3e",configuration:u.htmlMode?"html":"xml",helperType:u.htmlMode?"html":"xml",skipAttribute:function(t){t.state==z&&(t.state=y)},xmlCurrentTag:function(t){return t.tagName?{name:t.tagName,close:"closeTag"==t.type}:null},xmlCurrentContext:function(t){for(var e=[],n=t.context;n;n=n.prev)e.push(n.tagName);return e.reverse()}}})),t.defineMIME("text/xml","xml"),t.defineMIME("application/xml","xml"),t.mimeModes.hasOwnProperty("text/html")||t.defineMIME("text/html",{name:"xml",htmlMode:!0})}));
/**
 * Minified by jsDelivr using Terser v5.39.0.
 * Original file: /npm/codemirror@5.65.21/mode/javascript/javascript.js
 *
 * Do NOT use SRI with dynamically generated files! More information: https://www.jsdelivr.com/using-sri-with-dynamic-files
 */
!function(e){"object"==typeof exports&&"object"==typeof module?e(require("../../lib/codemirror")):"function"==typeof define&&define.amd?define(["../../lib/codemirror"],e):e(CodeMirror)}((function(e){"use strict";e.defineMode("javascript",(function(t,r){var n,a,i=t.indentUnit,o=r.statementIndent,c=r.jsonld,s=r.json||c,u=!1!==r.trackScope,f=r.typescript,l=r.wordCharacters||/[\w$\xa1-\uffff]/,d=function(){function e(e){return{type:e,style:"keyword"}}var t=e("keyword a"),r=e("keyword b"),n=e("keyword c"),a=e("keyword d"),i=e("operator"),o={type:"atom",style:"atom"};return{if:e("if"),while:t,with:t,else:r,do:r,try:r,finally:r,return:a,break:a,continue:a,new:e("new"),delete:n,void:n,throw:n,debugger:e("debugger"),var:e("var"),const:e("var"),let:e("var"),function:e("function"),catch:e("catch"),for:e("for"),switch:e("switch"),case:e("case"),default:e("default"),in:i,typeof:i,instanceof:i,true:o,false:o,null:o,undefined:o,NaN:o,Infinity:o,this:e("this"),class:e("class"),super:e("atom"),yield:n,export:e("export"),import:e("import"),extends:n,await:n}}(),p=/[+\-*&%=<>!?|~^@]/,m=/^@(context|id|value|language|type|container|list|set|reverse|index|base|vocab|graph)"/;function v(e,t,r){return n=e,a=r,t}function k(e,t){var r,n=e.next();if('"'==n||"'"==n)return t.tokenize=(r=n,function(e,t){var n,a=!1;if(c&&"@"==e.peek()&&e.match(m))return t.tokenize=k,v("jsonld-keyword","meta");for(;null!=(n=e.next())&&(n!=r||a);)a=!a&&"\\"==n;return a||(t.tokenize=k),v("string","string")}),t.tokenize(e,t);if("."==n&&e.match(/^\d[\d_]*(?:[eE][+\-]?[\d_]+)?/))return v("number","number");if("."==n&&e.match(".."))return v("spread","meta");if(/[\[\]{}\(\),;\:\.]/.test(n))return v(n);if("="==n&&e.eat(">"))return v("=>","operator");if("0"==n&&e.match(/^(?:x[\dA-Fa-f_]+|o[0-7_]+|b[01_]+)n?/))return v("number","number");if(/\d/.test(n))return e.match(/^[\d_]*(?:n|(?:\.[\d_]*)?(?:[eE][+\-]?[\d_]+)?)?/),v("number","number");if("/"==n)return e.eat("*")?(t.tokenize=y,y(e,t)):e.eat("/")?(e.skipToEnd(),v("comment","comment")):Ze(e,t,1)?(function(e){for(var t,r=!1,n=!1;null!=(t=e.next());){if(!r){if("/"==t&&!n)return;"["==t?n=!0:n&&"]"==t&&(n=!1)}r=!r&&"\\"==t}}(e),e.match(/^\b(([gimyus])(?![gimyus]*\2))+\b/),v("regexp","string-2")):(e.eat("="),v("operator","operator",e.current()));if("`"==n)return t.tokenize=w,w(e,t);if("#"==n&&"!"==e.peek())return e.skipToEnd(),v("meta","meta");if("#"==n&&e.eatWhile(l))return v("variable","property");if("<"==n&&e.match("!--")||"-"==n&&e.match("->")&&!/\S/.test(e.string.slice(0,e.start)))return e.skipToEnd(),v("comment","comment");if(p.test(n))return">"==n&&t.lexical&&">"==t.lexical.type||(e.eat("=")?"!"!=n&&"="!=n||e.eat("="):/[<>*+\-|&?]/.test(n)&&(e.eat(n),">"==n&&e.eat(n))),"?"==n&&e.eat(".")?v("."):v("operator","operator",e.current());if(l.test(n)){e.eatWhile(l);var a=e.current();if("."!=t.lastType){if(d.propertyIsEnumerable(a)){var i=d[a];return v(i.type,i.style,a)}if("async"==a&&e.match(/^(\s|\/\*([^*]|\*(?!\/))*?\*\/)*[\[\(\w]/,!1))return v("async","keyword",a)}return v("variable","variable",a)}}function y(e,t){for(var r,n=!1;r=e.next();){if("/"==r&&n){t.tokenize=k;break}n="*"==r}return v("comment","comment")}function w(e,t){for(var r,n=!1;null!=(r=e.next());){if(!n&&("`"==r||"$"==r&&e.eat("{"))){t.tokenize=k;break}n=!n&&"\\"==r}return v("quasi","string-2",e.current())}function b(e,t){t.fatArrowAt&&(t.fatArrowAt=null);var r=e.string.indexOf("=>",e.start);if(!(r<0)){if(f){var n=/:\s*(?:\w+(?:<[^>]*>|\[\])?|\{[^}]*\})\s*$/.exec(e.string.slice(e.start,r));n&&(r=n.index)}for(var a=0,i=!1,o=r-1;o>=0;--o){var c=e.string.charAt(o),s="([{}])".indexOf(c);if(s>=0&&s<3){if(!a){++o;break}if(0==--a){"("==c&&(i=!0);break}}else if(s>=3&&s<6)++a;else if(l.test(c))i=!0;else if(/["'\/`]/.test(c))for(;;--o){if(0==o)return;if(e.string.charAt(o-1)==c&&"\\"!=e.string.charAt(o-2)){o--;break}}else if(i&&!a){++o;break}}i&&!a&&(t.fatArrowAt=o)}}var x={atom:!0,number:!0,variable:!0,string:!0,regexp:!0,this:!0,import:!0,"jsonld-keyword":!0};function h(e,t,r,n,a,i){this.indented=e,this.column=t,this.type=r,this.prev=a,this.info=i,null!=n&&(this.align=n)}function g(e,t){if(!u)return!1;for(var r=e.localVars;r;r=r.next)if(r.name==t)return!0;for(var n=e.context;n;n=n.prev)for(r=n.vars;r;r=r.next)if(r.name==t)return!0}function j(e,t,r,n,a){var i=e.cc;for(M.state=e,M.stream=a,M.marked=null,M.cc=i,M.style=t,e.lexical.hasOwnProperty("align")||(e.lexical.align=!0);;){if((i.length?i.pop():s?F:W)(r,n)){for(;i.length&&i[i.length-1].lex;)i.pop()();return M.marked?M.marked:"variable"==r&&g(e,n)?"variable-2":t}}}var M={state:null,column:null,marked:null,cc:null};function A(){for(var e=arguments.length-1;e>=0;e--)M.cc.push(arguments[e])}function V(){return A.apply(null,arguments),!0}function E(e,t){for(var r=t;r;r=r.next)if(r.name==e)return!0;return!1}function z(e){var t=M.state;if(M.marked="def",u){if(t.context)if("var"==t.lexical.info&&t.context&&t.context.block){var n=I(e,t.context);if(null!=n)return void(t.context=n)}else if(!E(e,t.localVars))return void(t.localVars=new q(e,t.localVars));r.globalVars&&!E(e,t.globalVars)&&(t.globalVars=new q(e,t.globalVars))}}function I(e,t){if(t){if(t.block){var r=I(e,t.prev);return r?r==t.prev?t:new $(r,t.vars,!0):null}return E(e,t.vars)?t:new $(t.prev,new q(e,t.vars),!1)}return null}function T(e){return"public"==e||"private"==e||"protected"==e||"abstract"==e||"readonly"==e}function $(e,t,r){this.prev=e,this.vars=t,this.block=r}function q(e,t){this.name=e,this.next=t}var C=new q("this",new q("arguments",null));function S(){M.state.context=new $(M.state.context,M.state.localVars,!1),M.state.localVars=C}function _(){M.state.context=new $(M.state.context,M.state.localVars,!0),M.state.localVars=null}function O(){M.state.localVars=M.state.context.vars,M.state.context=M.state.context.prev}function P(e,t){var r=function(){var r=M.state,n=r.indented;if("stat"==r.lexical.type)n=r.lexical.indented;else for(var a=r.lexical;a&&")"==a.type&&a.align;a=a.prev)n=a.indented;r.lexical=new h(n,M.stream.column(),e,null,r.lexical,t)};return r.lex=!0,r}function N(){var e=M.state;e.lexical.prev&&(")"==e.lexical.type&&(e.indented=e.lexical.indented),e.lexical=e.lexical.prev)}function U(e){return function t(r){return r==e?V():";"==e||"}"==r||")"==r||"]"==r?A():V(t)}}function W(e,t){return"var"==e?V(P("vardef",t),Me,U(";"),N):"keyword a"==e?V(P("form"),D,W,N):"keyword b"==e?V(P("form"),W,N):"keyword d"==e?M.stream.match(/^\s*$/,!1)?V():V(P("stat"),J,U(";"),N):"debugger"==e?V(U(";")):"{"==e?V(P("}"),_,se,N,O):";"==e?V():"if"==e?("else"==M.state.lexical.info&&M.state.cc[M.state.cc.length-1]==N&&M.state.cc.pop()(),V(P("form"),D,W,N,Te)):"function"==e?V(Se):"for"==e?V(P("form"),_,$e,W,O,N):"class"==e||f&&"interface"==t?(M.marked="keyword",V(P("form","class"==e?e:t),Ue,N)):"variable"==e?f&&"declare"==t?(M.marked="keyword",V(W)):f&&("module"==t||"enum"==t||"type"==t)&&M.stream.match(/^\s*\w/,!1)?(M.marked="keyword","enum"==t?V(Xe):"type"==t?V(Oe,U("operator"),pe,U(";")):V(P("form"),Ae,U("{"),P("}"),se,N,N)):f&&"namespace"==t?(M.marked="keyword",V(P("form"),F,W,N)):f&&"abstract"==t?(M.marked="keyword",V(W)):V(P("stat"),te):"switch"==e?V(P("form"),D,U("{"),P("}","switch"),_,se,N,N,O):"case"==e?V(F,U(":")):"default"==e?V(U(":")):"catch"==e?V(P("form"),S,B,W,N,O):"export"==e?V(P("stat"),He,N):"import"==e?V(P("stat"),Ge,N):"async"==e?V(W):"@"==t?V(F,W):A(P("stat"),F,U(";"),N)}function B(e){if("("==e)return V(Pe,U(")"))}function F(e,t){return G(e,t,!1)}function H(e,t){return G(e,t,!0)}function D(e){return"("!=e?A():V(P(")"),J,U(")"),N)}function G(e,t,r){if(M.state.fatArrowAt==M.stream.start){var n=r?Y:X;if("("==e)return V(S,P(")"),oe(Pe,")"),N,U("=>"),n,O);if("variable"==e)return A(S,Ae,U("=>"),n,O)}var a=r?L:K;return x.hasOwnProperty(e)?V(a):"function"==e?V(Se,a):"class"==e||f&&"interface"==t?(M.marked="keyword",V(P("form"),Ne,N)):"keyword c"==e||"async"==e?V(r?H:F):"("==e?V(P(")"),J,U(")"),N,a):"operator"==e||"spread"==e?V(r?H:F):"["==e?V(P("]"),Re,N,a):"{"==e?ce(ne,"}",null,a):"quasi"==e?A(Q,a):"new"==e?V(function(e){return function(t){return"."==t?V(e?ee:Z):"variable"==t&&f?V(he,e?L:K):A(e?H:F)}}(r)):V()}function J(e){return e.match(/[;\}\)\],]/)?A():A(F)}function K(e,t){return","==e?V(J):L(e,t,!1)}function L(e,t,r){var n=0==r?K:L,a=0==r?F:H;return"=>"==e?V(S,r?Y:X,O):"operator"==e?/\+\+|--/.test(t)||f&&"!"==t?V(n):f&&"<"==t&&M.stream.match(/^([^<>]|<[^<>]*>)*>\s*\(/,!1)?V(P(">"),oe(pe,">"),N,n):"?"==t?V(F,U(":"),a):V(a):"quasi"==e?A(Q,n):";"!=e?"("==e?ce(H,")","call",n):"."==e?V(re,n):"["==e?V(P("]"),J,U("]"),N,n):f&&"as"==t?(M.marked="keyword",V(pe,n)):"regexp"==e?(M.state.lastType=M.marked="operator",M.stream.backUp(M.stream.pos-M.stream.start-1),V(a)):void 0:void 0}function Q(e,t){return"quasi"!=e?A():"${"!=t.slice(t.length-2)?V(Q):V(J,R)}function R(e){if("}"==e)return M.marked="string-2",M.state.tokenize=w,V(Q)}function X(e){return b(M.stream,M.state),A("{"==e?W:F)}function Y(e){return b(M.stream,M.state),A("{"==e?W:H)}function Z(e,t){if("target"==t)return M.marked="keyword",V(K)}function ee(e,t){if("target"==t)return M.marked="keyword",V(L)}function te(e){return":"==e?V(N,W):A(K,U(";"),N)}function re(e){if("variable"==e)return M.marked="property",V()}function ne(e,t){return"async"==e?(M.marked="property",V(ne)):"variable"==e||"keyword"==M.style?(M.marked="property","get"==t||"set"==t?V(ae):(f&&M.state.fatArrowAt==M.stream.start&&(r=M.stream.match(/^\s*:\s*/,!1))&&(M.state.fatArrowAt=M.stream.pos+r[0].length),V(ie))):"number"==e||"string"==e?(M.marked=c?"property":M.style+" property",V(ie)):"jsonld-keyword"==e?V(ie):f&&T(t)?(M.marked="keyword",V(ne)):"["==e?V(F,ue,U("]"),ie):"spread"==e?V(H,ie):"*"==t?(M.marked="keyword",V(ne)):":"==e?A(ie):void 0;var r}function ae(e){return"variable"!=e?A(ie):(M.marked="property",V(Se))}function ie(e){return":"==e?V(H):"("==e?A(Se):void 0}function oe(e,t,r){function n(a,i){if(r?r.indexOf(a)>-1:","==a){var o=M.state.lexical;return"call"==o.info&&(o.pos=(o.pos||0)+1),V((function(r,n){return r==t||n==t?A():A(e)}),n)}return a==t||i==t?V():r&&r.indexOf(";")>-1?A(e):V(U(t))}return function(r,a){return r==t||a==t?V():A(e,n)}}function ce(e,t,r){for(var n=3;n<arguments.length;n++)M.cc.push(arguments[n]);return V(P(t,r),oe(e,t),N)}function se(e){return"}"==e?V():A(W,se)}function ue(e,t){if(f){if(":"==e)return V(pe);if("?"==t)return V(ue)}}function fe(e,t){if(f&&(":"==e||"in"==t))return V(pe)}function le(e){if(f&&":"==e)return M.stream.match(/^\s*\w+\s+is\b/,!1)?V(F,de,pe):V(pe)}function de(e,t){if("is"==t)return M.marked="keyword",V()}function pe(e,t){return"keyof"==t||"typeof"==t||"infer"==t||"readonly"==t?(M.marked="keyword",V("typeof"==t?H:pe)):"variable"==e||"void"==t?(M.marked="type",V(xe)):"|"==t||"&"==t?V(pe):"string"==e||"number"==e||"atom"==e?V(xe):"["==e?V(P("]"),oe(pe,"]",","),N,xe):"{"==e?V(P("}"),ve,N,xe):"("==e?V(oe(be,")"),me,xe):"<"==e?V(oe(pe,">"),pe):"quasi"==e?A(ye,xe):void 0}function me(e){if("=>"==e)return V(pe)}function ve(e){return e.match(/[\}\)\]]/)?V():","==e||";"==e?V(ve):A(ke,ve)}function ke(e,t){return"variable"==e||"keyword"==M.style?(M.marked="property",V(ke)):"?"==t||"number"==e||"string"==e?V(ke):":"==e?V(pe):"["==e?V(U("variable"),fe,U("]"),ke):"("==e?A(_e,ke):e.match(/[;\}\)\],]/)?void 0:V()}function ye(e,t){return"quasi"!=e?A():"${"!=t.slice(t.length-2)?V(ye):V(pe,we)}function we(e){if("}"==e)return M.marked="string-2",M.state.tokenize=w,V(ye)}function be(e,t){return"variable"==e&&M.stream.match(/^\s*[?:]/,!1)||"?"==t?V(be):":"==e?V(pe):"spread"==e?V(be):A(pe)}function xe(e,t){return"<"==t?V(P(">"),oe(pe,">"),N,xe):"|"==t||"."==e||"&"==t?V(pe):"["==e?V(pe,U("]"),xe):"extends"==t||"implements"==t?(M.marked="keyword",V(pe)):"?"==t?V(pe,U(":"),pe):void 0}function he(e,t){if("<"==t)return V(P(">"),oe(pe,">"),N,xe)}function ge(){return A(pe,je)}function je(e,t){if("="==t)return V(pe)}function Me(e,t){return"enum"==t?(M.marked="keyword",V(Xe)):A(Ae,ue,ze,Ie)}function Ae(e,t){return f&&T(t)?(M.marked="keyword",V(Ae)):"variable"==e?(z(t),V()):"spread"==e?V(Ae):"["==e?ce(Ee,"]"):"{"==e?ce(Ve,"}"):void 0}function Ve(e,t){return"variable"!=e||M.stream.match(/^\s*:/,!1)?("variable"==e&&(M.marked="property"),"spread"==e?V(Ae):"}"==e?A():"["==e?V(F,U("]"),U(":"),Ve):V(U(":"),Ae,ze)):(z(t),V(ze))}function Ee(){return A(Ae,ze)}function ze(e,t){if("="==t)return V(H)}function Ie(e){if(","==e)return V(Me)}function Te(e,t){if("keyword b"==e&&"else"==t)return V(P("form","else"),W,N)}function $e(e,t){return"await"==t?V($e):"("==e?V(P(")"),qe,N):void 0}function qe(e){return"var"==e?V(Me,Ce):"variable"==e?V(Ce):A(Ce)}function Ce(e,t){return")"==e?V():";"==e?V(Ce):"in"==t||"of"==t?(M.marked="keyword",V(F,Ce)):A(F,Ce)}function Se(e,t){return"*"==t?(M.marked="keyword",V(Se)):"variable"==e?(z(t),V(Se)):"("==e?V(S,P(")"),oe(Pe,")"),N,le,W,O):f&&"<"==t?V(P(">"),oe(ge,">"),N,Se):void 0}function _e(e,t){return"*"==t?(M.marked="keyword",V(_e)):"variable"==e?(z(t),V(_e)):"("==e?V(S,P(")"),oe(Pe,")"),N,le,O):f&&"<"==t?V(P(">"),oe(ge,">"),N,_e):void 0}function Oe(e,t){return"keyword"==e||"variable"==e?(M.marked="type",V(Oe)):"<"==t?V(P(">"),oe(ge,">"),N):void 0}function Pe(e,t){return"@"==t&&V(F,Pe),"spread"==e?V(Pe):f&&T(t)?(M.marked="keyword",V(Pe)):f&&"this"==e?V(ue,ze):A(Ae,ue,ze)}function Ne(e,t){return"variable"==e?Ue(e,t):We(e,t)}function Ue(e,t){if("variable"==e)return z(t),V(We)}function We(e,t){return"<"==t?V(P(">"),oe(ge,">"),N,We):"extends"==t||"implements"==t||f&&","==e?("implements"==t&&(M.marked="keyword"),V(f?pe:F,We)):"{"==e?V(P("}"),Be,N):void 0}function Be(e,t){return"async"==e||"variable"==e&&("static"==t||"get"==t||"set"==t||f&&T(t))&&M.stream.match(/^\s+#?[\w$\xa1-\uffff]/,!1)?(M.marked="keyword",V(Be)):"variable"==e||"keyword"==M.style?(M.marked="property",V(Fe,Be)):"number"==e||"string"==e?V(Fe,Be):"["==e?V(F,ue,U("]"),Fe,Be):"*"==t?(M.marked="keyword",V(Be)):f&&"("==e?A(_e,Be):";"==e||","==e?V(Be):"}"==e?V():"@"==t?V(F,Be):void 0}function Fe(e,t){if("!"==t)return V(Fe);if("?"==t)return V(Fe);if(":"==e)return V(pe,ze);if("="==t)return V(H);var r=M.state.lexical.prev;return A(r&&"interface"==r.info?_e:Se)}function He(e,t){return"*"==t?(M.marked="keyword",V(Qe,U(";"))):"default"==t?(M.marked="keyword",V(F,U(";"))):"{"==e?V(oe(De,"}"),Qe,U(";")):A(W)}function De(e,t){return"as"==t?(M.marked="keyword",V(U("variable"))):"variable"==e?A(H,De):void 0}function Ge(e){return"string"==e?V():"("==e?A(F):"."==e?A(K):A(Je,Ke,Qe)}function Je(e,t){return"{"==e?ce(Je,"}"):("variable"==e&&z(t),"*"==t&&(M.marked="keyword"),V(Le))}function Ke(e){if(","==e)return V(Je,Ke)}function Le(e,t){if("as"==t)return M.marked="keyword",V(Je)}function Qe(e,t){if("from"==t)return M.marked="keyword",V(F)}function Re(e){return"]"==e?V():A(oe(H,"]"))}function Xe(){return A(P("form"),Ae,U("{"),P("}"),oe(Ye,"}"),N,N)}function Ye(){return A(Ae,ze)}function Ze(e,t,r){return t.tokenize==k&&/^(?:operator|sof|keyword [bcd]|case|new|export|default|spread|[\[{}\(,;:]|=>)$/.test(t.lastType)||"quasi"==t.lastType&&/\{\s*$/.test(e.string.slice(0,e.pos-(r||0)))}return S.lex=_.lex=!0,O.lex=!0,N.lex=!0,{startState:function(e){var t={tokenize:k,lastType:"sof",cc:[],lexical:new h((e||0)-i,0,"block",!1),localVars:r.localVars,context:r.localVars&&new $(null,null,!1),indented:e||0};return r.globalVars&&"object"==typeof r.globalVars&&(t.globalVars=r.globalVars),t},token:function(e,t){if(e.sol()&&(t.lexical.hasOwnProperty("align")||(t.lexical.align=!1),t.indented=e.indentation(),b(e,t)),t.tokenize!=y&&e.eatSpace())return null;var r=t.tokenize(e,t);return"comment"==n?r:(t.lastType="operator"!=n||"++"!=a&&"--"!=a?n:"incdec",j(t,r,n,a,e))},indent:function(t,n){if(t.tokenize==y||t.tokenize==w)return e.Pass;if(t.tokenize!=k)return 0;var a,c=n&&n.charAt(0),s=t.lexical;if(!/^\s*else\b/.test(n))for(var u=t.cc.length-1;u>=0;--u){var f=t.cc[u];if(f==N)s=s.prev;else if(f!=Te&&f!=O)break}for(;("stat"==s.type||"form"==s.type)&&("}"==c||(a=t.cc[t.cc.length-1])&&(a==K||a==L)&&!/^[,\.=+\-*:?[\(]/.test(n));)s=s.prev;o&&")"==s.type&&"stat"==s.prev.type&&(s=s.prev);var l=s.type,d=c==l;return"vardef"==l?s.indented+("operator"==t.lastType||","==t.lastType?s.info.length+1:0):"form"==l&&"{"==c?s.indented:"form"==l?s.indented+i:"stat"==l?s.indented+(function(e,t){return"operator"==e.lastType||","==e.lastType||p.test(t.charAt(0))||/[,.]/.test(t.charAt(0))}(t,n)?o||i:0):"switch"!=s.info||d||0==r.doubleIndentSwitch?s.align?s.column+(d?0:1):s.indented+(d?0:i):s.indented+(/^(?:case|default)\b/.test(n)?i:2*i)},electricInput:/^\s*(?:case .*?:|default:|\{|\})$/,blockCommentStart:s?null:"/*",blockCommentEnd:s?null:"*/",blockCommentContinue:s?null:" * ",lineComment:s?null:"//",fold:"brace",closeBrackets:"()[]{}''\"\"``",helperType:s?"json":"javascript",jsonldMode:c,jsonMode:s,expressionAllowed:Ze,skipExpression:function(t){j(t,"atom","atom","true",new e.StringStream("",2,null))}}})),e.registerHelper("wordChars","javascript",/[\w$]/),e.defineMIME("text/javascript","javascript"),e.defineMIME("text/ecmascript","javascript"),e.defineMIME("application/javascript","javascript"),e.defineMIME("application/x-javascript","javascript"),e.defineMIME("application/ecmascript","javascript"),e.defineMIME("application/json",{name:"javascript",json:!0}),e.defineMIME("application/x-json",{name:"javascript",json:!0}),e.defineMIME("application/manifest+json",{name:"javascript",json:!0}),e.defineMIME("application/ld+json",{name:"javascript",jsonld:!0}),e.defineMIME("text/typescript",{name:"javascript",typescript:!0}),e.defineMIME("application/typescript",{name:"javascript",typescript:!0})}));
/**
 * Minified by jsDelivr using Terser v5.39.0.
 * Original file: /npm/codemirror@5.65.21/mode/css/css.js
 *
 * Do NOT use SRI with dynamically generated files! More information: https://www.jsdelivr.com/using-sri-with-dynamic-files
 */
!function(e){"object"==typeof exports&&"object"==typeof module?e(require("../../lib/codemirror")):"function"==typeof define&&define.amd?define(["../../lib/codemirror"],e):e(CodeMirror)}((function(e){"use strict";function t(e){for(var t={},r=0;r<e.length;++r)t[e[r].toLowerCase()]=!0;return t}e.defineMode("css",(function(t,r){var o=r.inline;r.propertyKeywords||(r=e.resolveMode("text/css"));var i,a,n=t.indentUnit,l=r.tokenHooks,s=r.documentTypes||{},c=r.mediaTypes||{},d=r.mediaFeatures||{},p=r.mediaValueKeywords||{},u=r.propertyKeywords||{},m=r.nonStandardPropertyKeywords||{},g=r.fontProperties||{},b=r.counterDescriptors||{},h=r.colorKeywords||{},f=r.valueKeywords||{},k=r.allowNested,y=r.lineComment,w=!0===r.supportsAtComponent,v=!1!==t.highlightNonStandardPropertyKeywords;function x(e,t){return i=t,e}function z(e,t){var r=e.next();if(l[r]){var o=l[r](e,t);if(!1!==o)return o}return"@"==r?(e.eatWhile(/[\w\\\-]/),x("def",e.current())):"="==r||("~"==r||"|"==r)&&e.eat("=")?x(null,"compare"):'"'==r||"'"==r?(t.tokenize=j(r),t.tokenize(e,t)):"#"==r?(e.eatWhile(/[\w\\\-]/),x("atom","hash")):"!"==r?(e.match(/^\s*\w*/),x("keyword","important")):/\d/.test(r)||"."==r&&e.eat(/\d/)?(e.eatWhile(/[\w.%]/),x("number","unit")):"-"!==r?/[,+>*\/]/.test(r)?x(null,"select-op"):"."==r&&e.match(/^-?[_a-z][_a-z0-9-]*/i)?x("qualifier","qualifier"):/[:;{}\[\]\(\)]/.test(r)?x(null,r):e.match(/^[\w-.]+(?=\()/)?(/^(url(-prefix)?|domain|regexp)$/i.test(e.current())&&(t.tokenize=P),x("variable callee","variable")):/[\w\\\-]/.test(r)?(e.eatWhile(/[\w\\\-]/),x("property","word")):x(null,null):/[\d.]/.test(e.peek())?(e.eatWhile(/[\w.%]/),x("number","unit")):e.match(/^-[\w\\\-]*/)?(e.eatWhile(/[\w\\\-]/),e.match(/^\s*:/,!1)?x("variable-2","variable-definition"):x("variable-2","variable")):e.match(/^\w+-/)?x("meta","meta"):void 0}function j(e){return function(t,r){for(var o,i=!1;null!=(o=t.next());){if(o==e&&!i){")"==e&&t.backUp(1);break}i=!i&&"\\"==o}return(o==e||!i&&")"!=e)&&(r.tokenize=null),x("string","string")}}function P(e,t){return e.next(),e.match(/^\s*[\"\')]/,!1)?t.tokenize=null:t.tokenize=j(")"),x(null,"(")}function q(e,t,r){this.type=e,this.indent=t,this.prev=r}function K(e,t,r,o){return e.context=new q(r,t.indentation()+(!1===o?0:n),e.context),r}function C(e){return e.context.prev&&(e.context=e.context.prev),e.context.type}function B(e,t,r){return O[r.context.type](e,t,r)}function _(e,t,r,o){for(var i=o||1;i>0;i--)r.context=r.context.prev;return B(e,t,r)}function T(e){var t=e.current().toLowerCase();a=f.hasOwnProperty(t)?"atom":h.hasOwnProperty(t)?"keyword":"variable"}var O={top:function(e,t,r){if("{"==e)return K(r,t,"block");if("}"==e&&r.context.prev)return C(r);if(w&&/@component/i.test(e))return K(r,t,"atComponentBlock");if(/^@(-moz-)?document$/i.test(e))return K(r,t,"documentTypes");if(/^@(media|supports|(-moz-)?document|import)$/i.test(e))return K(r,t,"atBlock");if(/^@(font-face|counter-style)/i.test(e))return r.stateArg=e,"restricted_atBlock_before";if(/^@(-(moz|ms|o|webkit)-)?keyframes$/i.test(e))return"keyframes";if(e&&"@"==e.charAt(0))return K(r,t,"at");if("hash"==e)a="builtin";else if("word"==e)a="tag";else{if("variable-definition"==e)return"maybeprop";if("interpolation"==e)return K(r,t,"interpolation");if(":"==e)return"pseudo";if(k&&"("==e)return K(r,t,"parens")}return r.context.type},block:function(e,t,r){if("word"==e){var o=t.current().toLowerCase();return u.hasOwnProperty(o)?(a="property","maybeprop"):m.hasOwnProperty(o)?(a=v?"string-2":"property","maybeprop"):k?(a=t.match(/^\s*:(?:\s|$)/,!1)?"property":"tag","block"):(a+=" error","maybeprop")}return"meta"==e?"block":k||"hash"!=e&&"qualifier"!=e?O.top(e,t,r):(a="error","block")},maybeprop:function(e,t,r){return":"==e?K(r,t,"prop"):B(e,t,r)},prop:function(e,t,r){if(";"==e)return C(r);if("{"==e&&k)return K(r,t,"propBlock");if("}"==e||"{"==e)return _(e,t,r);if("("==e)return K(r,t,"parens");if("hash"!=e||/^#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(t.current())){if("word"==e)T(t);else if("interpolation"==e)return K(r,t,"interpolation")}else a+=" error";return"prop"},propBlock:function(e,t,r){return"}"==e?C(r):"word"==e?(a="property","maybeprop"):r.context.type},parens:function(e,t,r){return"{"==e||"}"==e?_(e,t,r):")"==e?C(r):"("==e?K(r,t,"parens"):"interpolation"==e?K(r,t,"interpolation"):("word"==e&&T(t),"parens")},pseudo:function(e,t,r){return"meta"==e?"pseudo":"word"==e?(a="variable-3",r.context.type):B(e,t,r)},documentTypes:function(e,t,r){return"word"==e&&s.hasOwnProperty(t.current())?(a="tag",r.context.type):O.atBlock(e,t,r)},atBlock:function(e,t,r){if("("==e)return K(r,t,"atBlock_parens");if("}"==e||";"==e)return _(e,t,r);if("{"==e)return C(r)&&K(r,t,k?"block":"top");if("interpolation"==e)return K(r,t,"interpolation");if("word"==e){var o=t.current().toLowerCase();a="only"==o||"not"==o||"and"==o||"or"==o?"keyword":c.hasOwnProperty(o)?"attribute":d.hasOwnProperty(o)?"property":p.hasOwnProperty(o)?"keyword":u.hasOwnProperty(o)?"property":m.hasOwnProperty(o)?v?"string-2":"property":f.hasOwnProperty(o)?"atom":h.hasOwnProperty(o)?"keyword":"error"}return r.context.type},atComponentBlock:function(e,t,r){return"}"==e?_(e,t,r):"{"==e?C(r)&&K(r,t,k?"block":"top",!1):("word"==e&&(a="error"),r.context.type)},atBlock_parens:function(e,t,r){return")"==e?C(r):"{"==e||"}"==e?_(e,t,r,2):O.atBlock(e,t,r)},restricted_atBlock_before:function(e,t,r){return"{"==e?K(r,t,"restricted_atBlock"):"word"==e&&"@counter-style"==r.stateArg?(a="variable","restricted_atBlock_before"):B(e,t,r)},restricted_atBlock:function(e,t,r){return"}"==e?(r.stateArg=null,C(r)):"word"==e?(a="@font-face"==r.stateArg&&!g.hasOwnProperty(t.current().toLowerCase())||"@counter-style"==r.stateArg&&!b.hasOwnProperty(t.current().toLowerCase())?"error":"property","maybeprop"):"restricted_atBlock"},keyframes:function(e,t,r){return"word"==e?(a="variable","keyframes"):"{"==e?K(r,t,"top"):B(e,t,r)},at:function(e,t,r){return";"==e?C(r):"{"==e||"}"==e?_(e,t,r):("word"==e?a="tag":"hash"==e&&(a="builtin"),"at")},interpolation:function(e,t,r){return"}"==e?C(r):"{"==e||";"==e?_(e,t,r):("word"==e?a="variable":"variable"!=e&&"("!=e&&")"!=e&&(a="error"),"interpolation")}};return{startState:function(e){return{tokenize:null,state:o?"block":"top",stateArg:null,context:new q(o?"block":"top",e||0,null)}},token:function(e,t){if(!t.tokenize&&e.eatSpace())return null;var r=(t.tokenize||z)(e,t);return r&&"object"==typeof r&&(i=r[1],r=r[0]),a=r,"comment"!=i&&(t.state=O[t.state](i,e,t)),a},indent:function(e,t){var r=e.context,o=t&&t.charAt(0),i=r.indent;return"prop"!=r.type||"}"!=o&&")"!=o||(r=r.prev),r.prev&&("}"!=o||"block"!=r.type&&"top"!=r.type&&"interpolation"!=r.type&&"restricted_atBlock"!=r.type?(")"!=o||"parens"!=r.type&&"atBlock_parens"!=r.type)&&("{"!=o||"at"!=r.type&&"atBlock"!=r.type)||(i=Math.max(0,r.indent-n)):i=(r=r.prev).indent),i},electricChars:"}",blockCommentStart:"/*",blockCommentEnd:"*/",blockCommentContinue:" * ",lineComment:y,fold:"brace"}}));var r=["domain","regexp","url","url-prefix"],o=t(r),i=["all","aural","braille","handheld","print","projection","screen","tty","tv","embossed"],a=t(i),n=["width","min-width","max-width","height","min-height","max-height","device-width","min-device-width","max-device-width","device-height","min-device-height","max-device-height","aspect-ratio","min-aspect-ratio","max-aspect-ratio","device-aspect-ratio","min-device-aspect-ratio","max-device-aspect-ratio","color","min-color","max-color","color-index","min-color-index","max-color-index","monochrome","min-monochrome","max-monochrome","resolution","min-resolution","max-resolution","scan","grid","orientation","device-pixel-ratio","min-device-pixel-ratio","max-device-pixel-ratio","pointer","any-pointer","hover","any-hover","prefers-color-scheme","dynamic-range","video-dynamic-range"],l=t(n),s=["landscape","portrait","none","coarse","fine","on-demand","hover","interlace","progressive","dark","light","standard","high"],c=t(s),d=["align-content","align-items","align-self","alignment-adjust","alignment-baseline","all","anchor-point","animation","animation-delay","animation-direction","animation-duration","animation-fill-mode","animation-iteration-count","animation-name","animation-play-state","animation-timing-function","appearance","azimuth","backdrop-filter","backface-visibility","background","background-attachment","background-blend-mode","background-clip","background-color","background-image","background-origin","background-position","background-position-x","background-position-y","background-repeat","background-size","baseline-shift","binding","bleed","block-size","bookmark-label","bookmark-level","bookmark-state","bookmark-target","border","border-bottom","border-bottom-color","border-bottom-left-radius","border-bottom-right-radius","border-bottom-style","border-bottom-width","border-collapse","border-color","border-image","border-image-outset","border-image-repeat","border-image-slice","border-image-source","border-image-width","border-left","border-left-color","border-left-style","border-left-width","border-radius","border-right","border-right-color","border-right-style","border-right-width","border-spacing","border-style","border-top","border-top-color","border-top-left-radius","border-top-right-radius","border-top-style","border-top-width","border-width","bottom","box-decoration-break","box-shadow","box-sizing","break-after","break-before","break-inside","caption-side","caret-color","clear","clip","color","color-profile","column-count","column-fill","column-gap","column-rule","column-rule-color","column-rule-style","column-rule-width","column-span","column-width","columns","contain","content","counter-increment","counter-reset","crop","cue","cue-after","cue-before","cursor","direction","display","dominant-baseline","drop-initial-after-adjust","drop-initial-after-align","drop-initial-before-adjust","drop-initial-before-align","drop-initial-size","drop-initial-value","elevation","empty-cells","fit","fit-content","fit-position","flex","flex-basis","flex-direction","flex-flow","flex-grow","flex-shrink","flex-wrap","float","float-offset","flow-from","flow-into","font","font-family","font-feature-settings","font-kerning","font-language-override","font-optical-sizing","font-size","font-size-adjust","font-stretch","font-style","font-synthesis","font-variant","font-variant-alternates","font-variant-caps","font-variant-east-asian","font-variant-ligatures","font-variant-numeric","font-variant-position","font-variation-settings","font-weight","gap","grid","grid-area","grid-auto-columns","grid-auto-flow","grid-auto-rows","grid-column","grid-column-end","grid-column-gap","grid-column-start","grid-gap","grid-row","grid-row-end","grid-row-gap","grid-row-start","grid-template","grid-template-areas","grid-template-columns","grid-template-rows","hanging-punctuation","height","hyphens","icon","image-orientation","image-rendering","image-resolution","inline-box-align","inset","inset-block","inset-block-end","inset-block-start","inset-inline","inset-inline-end","inset-inline-start","isolation","justify-content","justify-items","justify-self","left","letter-spacing","line-break","line-height","line-height-step","line-stacking","line-stacking-ruby","line-stacking-shift","line-stacking-strategy","list-style","list-style-image","list-style-position","list-style-type","margin","margin-bottom","margin-left","margin-right","margin-top","marks","marquee-direction","marquee-loop","marquee-play-count","marquee-speed","marquee-style","mask-clip","mask-composite","mask-image","mask-mode","mask-origin","mask-position","mask-repeat","mask-size","mask-type","max-block-size","max-height","max-inline-size","max-width","min-block-size","min-height","min-inline-size","min-width","mix-blend-mode","move-to","nav-down","nav-index","nav-left","nav-right","nav-up","object-fit","object-position","offset","offset-anchor","offset-distance","offset-path","offset-position","offset-rotate","opacity","order","orphans","outline","outline-color","outline-offset","outline-style","outline-width","overflow","overflow-style","overflow-wrap","overflow-x","overflow-y","padding","padding-bottom","padding-left","padding-right","padding-top","page","page-break-after","page-break-before","page-break-inside","page-policy","pause","pause-after","pause-before","perspective","perspective-origin","pitch","pitch-range","place-content","place-items","place-self","play-during","position","presentation-level","punctuation-trim","quotes","region-break-after","region-break-before","region-break-inside","region-fragment","rendering-intent","resize","rest","rest-after","rest-before","richness","right","rotate","rotation","rotation-point","row-gap","ruby-align","ruby-overhang","ruby-position","ruby-span","scale","scroll-behavior","scroll-margin","scroll-margin-block","scroll-margin-block-end","scroll-margin-block-start","scroll-margin-bottom","scroll-margin-inline","scroll-margin-inline-end","scroll-margin-inline-start","scroll-margin-left","scroll-margin-right","scroll-margin-top","scroll-padding","scroll-padding-block","scroll-padding-block-end","scroll-padding-block-start","scroll-padding-bottom","scroll-padding-inline","scroll-padding-inline-end","scroll-padding-inline-start","scroll-padding-left","scroll-padding-right","scroll-padding-top","scroll-snap-align","scroll-snap-type","shape-image-threshold","shape-inside","shape-margin","shape-outside","size","speak","speak-as","speak-header","speak-numeral","speak-punctuation","speech-rate","stress","string-set","tab-size","table-layout","target","target-name","target-new","target-position","text-align","text-align-last","text-combine-upright","text-decoration","text-decoration-color","text-decoration-line","text-decoration-skip","text-decoration-skip-ink","text-decoration-style","text-emphasis","text-emphasis-color","text-emphasis-position","text-emphasis-style","text-height","text-indent","text-justify","text-orientation","text-outline","text-overflow","text-rendering","text-shadow","text-size-adjust","text-space-collapse","text-transform","text-underline-position","text-wrap","top","touch-action","transform","transform-origin","transform-style","transition","transition-delay","transition-duration","transition-property","transition-timing-function","translate","unicode-bidi","user-select","vertical-align","visibility","voice-balance","voice-duration","voice-family","voice-pitch","voice-range","voice-rate","voice-stress","voice-volume","volume","white-space","widows","width","will-change","word-break","word-spacing","word-wrap","writing-mode","z-index","clip-path","clip-rule","mask","enable-background","filter","flood-color","flood-opacity","lighting-color","stop-color","stop-opacity","pointer-events","color-interpolation","color-interpolation-filters","color-rendering","fill","fill-opacity","fill-rule","image-rendering","marker","marker-end","marker-mid","marker-start","paint-order","shape-rendering","stroke","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke-width","text-rendering","baseline-shift","dominant-baseline","glyph-orientation-horizontal","glyph-orientation-vertical","text-anchor","writing-mode"],p=t(d),u=["accent-color","aspect-ratio","border-block","border-block-color","border-block-end","border-block-end-color","border-block-end-style","border-block-end-width","border-block-start","border-block-start-color","border-block-start-style","border-block-start-width","border-block-style","border-block-width","border-inline","border-inline-color","border-inline-end","border-inline-end-color","border-inline-end-style","border-inline-end-width","border-inline-start","border-inline-start-color","border-inline-start-style","border-inline-start-width","border-inline-style","border-inline-width","content-visibility","margin-block","margin-block-end","margin-block-start","margin-inline","margin-inline-end","margin-inline-start","overflow-anchor","overscroll-behavior","padding-block","padding-block-end","padding-block-start","padding-inline","padding-inline-end","padding-inline-start","scroll-snap-stop","scrollbar-3d-light-color","scrollbar-arrow-color","scrollbar-base-color","scrollbar-dark-shadow-color","scrollbar-face-color","scrollbar-highlight-color","scrollbar-shadow-color","scrollbar-track-color","searchfield-cancel-button","searchfield-decoration","searchfield-results-button","searchfield-results-decoration","shape-inside","zoom"],m=t(u),g=t(["font-display","font-family","src","unicode-range","font-variant","font-feature-settings","font-stretch","font-weight","font-style"]),b=t(["additive-symbols","fallback","negative","pad","prefix","range","speak-as","suffix","symbols","system"]),h=["aliceblue","antiquewhite","aqua","aquamarine","azure","beige","bisque","black","blanchedalmond","blue","blueviolet","brown","burlywood","cadetblue","chartreuse","chocolate","coral","cornflowerblue","cornsilk","crimson","cyan","darkblue","darkcyan","darkgoldenrod","darkgray","darkgreen","darkgrey","darkkhaki","darkmagenta","darkolivegreen","darkorange","darkorchid","darkred","darksalmon","darkseagreen","darkslateblue","darkslategray","darkslategrey","darkturquoise","darkviolet","deeppink","deepskyblue","dimgray","dimgrey","dodgerblue","firebrick","floralwhite","forestgreen","fuchsia","gainsboro","ghostwhite","gold","goldenrod","gray","grey","green","greenyellow","honeydew","hotpink","indianred","indigo","ivory","khaki","lavender","lavenderblush","lawngreen","lemonchiffon","lightblue","lightcoral","lightcyan","lightgoldenrodyellow","lightgray","lightgreen","lightgrey","lightpink","lightsalmon","lightseagreen","lightskyblue","lightslategray","lightslategrey","lightsteelblue","lightyellow","lime","limegreen","linen","magenta","maroon","mediumaquamarine","mediumblue","mediumorchid","mediumpurple","mediumseagreen","mediumslateblue","mediumspringgreen","mediumturquoise","mediumvioletred","midnightblue","mintcream","mistyrose","moccasin","navajowhite","navy","oldlace","olive","olivedrab","orange","orangered","orchid","palegoldenrod","palegreen","paleturquoise","palevioletred","papayawhip","peachpuff","peru","pink","plum","powderblue","purple","rebeccapurple","red","rosybrown","royalblue","saddlebrown","salmon","sandybrown","seagreen","seashell","sienna","silver","skyblue","slateblue","slategray","slategrey","snow","springgreen","steelblue","tan","teal","thistle","tomato","turquoise","violet","wheat","white","whitesmoke","yellow","yellowgreen"],f=t(h),k=["above","absolute","activeborder","additive","activecaption","afar","after-white-space","ahead","alias","all","all-scroll","alphabetic","alternate","always","amharic","amharic-abegede","antialiased","appworkspace","arabic-indic","armenian","asterisks","attr","auto","auto-flow","avoid","avoid-column","avoid-page","avoid-region","axis-pan","background","backwards","baseline","below","bidi-override","binary","bengali","blink","block","block-axis","blur","bold","bolder","border","border-box","both","bottom","break","break-all","break-word","brightness","bullets","button","buttonface","buttonhighlight","buttonshadow","buttontext","calc","cambodian","capitalize","caps-lock-indicator","caption","captiontext","caret","cell","center","checkbox","circle","cjk-decimal","cjk-earthly-branch","cjk-heavenly-stem","cjk-ideographic","clear","clip","close-quote","col-resize","collapse","color","color-burn","color-dodge","column","column-reverse","compact","condensed","conic-gradient","contain","content","contents","content-box","context-menu","continuous","contrast","copy","counter","counters","cover","crop","cross","crosshair","cubic-bezier","currentcolor","cursive","cyclic","darken","dashed","decimal","decimal-leading-zero","default","default-button","dense","destination-atop","destination-in","destination-out","destination-over","devanagari","difference","disc","discard","disclosure-closed","disclosure-open","document","dot-dash","dot-dot-dash","dotted","double","down","drop-shadow","e-resize","ease","ease-in","ease-in-out","ease-out","element","ellipse","ellipsis","embed","end","ethiopic","ethiopic-abegede","ethiopic-abegede-am-et","ethiopic-abegede-gez","ethiopic-abegede-ti-er","ethiopic-abegede-ti-et","ethiopic-halehame-aa-er","ethiopic-halehame-aa-et","ethiopic-halehame-am-et","ethiopic-halehame-gez","ethiopic-halehame-om-et","ethiopic-halehame-sid-et","ethiopic-halehame-so-et","ethiopic-halehame-ti-er","ethiopic-halehame-ti-et","ethiopic-halehame-tig","ethiopic-numeric","ew-resize","exclusion","expanded","extends","extra-condensed","extra-expanded","fantasy","fast","fill","fill-box","fixed","flat","flex","flex-end","flex-start","footnotes","forwards","from","geometricPrecision","georgian","grayscale","graytext","grid","groove","gujarati","gurmukhi","hand","hangul","hangul-consonant","hard-light","hebrew","help","hidden","hide","higher","highlight","highlighttext","hiragana","hiragana-iroha","horizontal","hsl","hsla","hue","hue-rotate","icon","ignore","inactiveborder","inactivecaption","inactivecaptiontext","infinite","infobackground","infotext","inherit","initial","inline","inline-axis","inline-block","inline-flex","inline-grid","inline-table","inset","inside","intrinsic","invert","italic","japanese-formal","japanese-informal","justify","kannada","katakana","katakana-iroha","keep-all","khmer","korean-hangul-formal","korean-hanja-formal","korean-hanja-informal","landscape","lao","large","larger","left","level","lighter","lighten","line-through","linear","linear-gradient","lines","list-item","listbox","listitem","local","logical","loud","lower","lower-alpha","lower-armenian","lower-greek","lower-hexadecimal","lower-latin","lower-norwegian","lower-roman","lowercase","ltr","luminosity","malayalam","manipulation","match","matrix","matrix3d","media-play-button","media-slider","media-sliderthumb","media-volume-slider","media-volume-sliderthumb","medium","menu","menulist","menulist-button","menutext","message-box","middle","min-intrinsic","mix","mongolian","monospace","move","multiple","multiple_mask_images","multiply","myanmar","n-resize","narrower","ne-resize","nesw-resize","no-close-quote","no-drop","no-open-quote","no-repeat","none","normal","not-allowed","nowrap","ns-resize","numbers","numeric","nw-resize","nwse-resize","oblique","octal","opacity","open-quote","optimizeLegibility","optimizeSpeed","oriya","oromo","outset","outside","outside-shape","overlay","overline","padding","padding-box","painted","page","paused","persian","perspective","pinch-zoom","plus-darker","plus-lighter","pointer","polygon","portrait","pre","pre-line","pre-wrap","preserve-3d","progress","push-button","radial-gradient","radio","read-only","read-write","read-write-plaintext-only","rectangle","region","relative","repeat","repeating-linear-gradient","repeating-radial-gradient","repeating-conic-gradient","repeat-x","repeat-y","reset","reverse","rgb","rgba","ridge","right","rotate","rotate3d","rotateX","rotateY","rotateZ","round","row","row-resize","row-reverse","rtl","run-in","running","s-resize","sans-serif","saturate","saturation","scale","scale3d","scaleX","scaleY","scaleZ","screen","scroll","scrollbar","scroll-position","se-resize","searchfield","searchfield-cancel-button","searchfield-decoration","searchfield-results-button","searchfield-results-decoration","self-start","self-end","semi-condensed","semi-expanded","separate","sepia","serif","show","sidama","simp-chinese-formal","simp-chinese-informal","single","skew","skewX","skewY","skip-white-space","slide","slider-horizontal","slider-vertical","sliderthumb-horizontal","sliderthumb-vertical","slow","small","small-caps","small-caption","smaller","soft-light","solid","somali","source-atop","source-in","source-out","source-over","space","space-around","space-between","space-evenly","spell-out","square","square-button","start","static","status-bar","stretch","stroke","stroke-box","sub","subpixel-antialiased","svg_masks","super","sw-resize","symbolic","symbols","system-ui","table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row","table-row-group","tamil","telugu","text","text-bottom","text-top","textarea","textfield","thai","thick","thin","threeddarkshadow","threedface","threedhighlight","threedlightshadow","threedshadow","tibetan","tigre","tigrinya-er","tigrinya-er-abegede","tigrinya-et","tigrinya-et-abegede","to","top","trad-chinese-formal","trad-chinese-informal","transform","translate","translate3d","translateX","translateY","translateZ","transparent","ultra-condensed","ultra-expanded","underline","unidirectional-pan","unset","up","upper-alpha","upper-armenian","upper-greek","upper-hexadecimal","upper-latin","upper-norwegian","upper-roman","uppercase","urdu","url","var","vertical","vertical-text","view-box","visible","visibleFill","visiblePainted","visibleStroke","visual","w-resize","wait","wave","wider","window","windowframe","windowtext","words","wrap","wrap-reverse","x-large","x-small","xor","xx-large","xx-small"],y=t(k),w=r.concat(i).concat(n).concat(s).concat(d).concat(u).concat(h).concat(k);function v(e,t){for(var r,o=!1;null!=(r=e.next());){if(o&&"/"==r){t.tokenize=null;break}o="*"==r}return["comment","comment"]}e.registerHelper("hintWords","css",w),e.defineMIME("text/css",{documentTypes:o,mediaTypes:a,mediaFeatures:l,mediaValueKeywords:c,propertyKeywords:p,nonStandardPropertyKeywords:m,fontProperties:g,counterDescriptors:b,colorKeywords:f,valueKeywords:y,tokenHooks:{"/":function(e,t){return!!e.eat("*")&&(t.tokenize=v,v(e,t))}},name:"css"}),e.defineMIME("text/x-scss",{mediaTypes:a,mediaFeatures:l,mediaValueKeywords:c,propertyKeywords:p,nonStandardPropertyKeywords:m,colorKeywords:f,valueKeywords:y,fontProperties:g,allowNested:!0,lineComment:"//",tokenHooks:{"/":function(e,t){return e.eat("/")?(e.skipToEnd(),["comment","comment"]):e.eat("*")?(t.tokenize=v,v(e,t)):["operator","operator"]},":":function(e){return!!e.match(/^\s*\{/,!1)&&[null,null]},$:function(e){return e.match(/^[\w-]+/),e.match(/^\s*:/,!1)?["variable-2","variable-definition"]:["variable-2","variable"]},"#":function(e){return!!e.eat("{")&&[null,"interpolation"]}},name:"css",helperType:"scss"}),e.defineMIME("text/x-less",{mediaTypes:a,mediaFeatures:l,mediaValueKeywords:c,propertyKeywords:p,nonStandardPropertyKeywords:m,colorKeywords:f,valueKeywords:y,fontProperties:g,allowNested:!0,lineComment:"//",tokenHooks:{"/":function(e,t){return e.eat("/")?(e.skipToEnd(),["comment","comment"]):e.eat("*")?(t.tokenize=v,v(e,t)):["operator","operator"]},"@":function(e){return e.eat("{")?[null,"interpolation"]:!e.match(/^(charset|document|font-face|import|(-(moz|ms|o|webkit)-)?keyframes|media|namespace|page|supports)\b/i,!1)&&(e.eatWhile(/[\w\\\-]/),e.match(/^\s*:/,!1)?["variable-2","variable-definition"]:["variable-2","variable"])},"&":function(){return["atom","atom"]}},name:"css",helperType:"less"}),e.defineMIME("text/x-gss",{documentTypes:o,mediaTypes:a,mediaFeatures:l,propertyKeywords:p,nonStandardPropertyKeywords:m,fontProperties:g,counterDescriptors:b,colorKeywords:f,valueKeywords:y,supportsAtComponent:!0,tokenHooks:{"/":function(e,t){return!!e.eat("*")&&(t.tokenize=v,v(e,t))}},name:"css",helperType:"gss"})}));
/**
 * Minified by jsDelivr using Terser v5.39.0.
 * Original file: /npm/codemirror@5.65.21/mode/htmlmixed/htmlmixed.js
 *
 * Do NOT use SRI with dynamically generated files! More information: https://www.jsdelivr.com/using-sri-with-dynamic-files
 */
!function(t){"object"==typeof exports&&"object"==typeof module?t(require("../../lib/codemirror"),require("../xml/xml"),require("../javascript/javascript"),require("../css/css")):"function"==typeof define&&define.amd?define(["../../lib/codemirror","../xml/xml","../javascript/javascript","../css/css"],t):t(CodeMirror)}((function(t){"use strict";var e={script:[["lang",/(javascript|babel)/i,"javascript"],["type",/^(?:text|application)\/(?:x-)?(?:java|ecma)script$|^module$|^$/i,"javascript"],["type",/./,"text/plain"],[null,null,"javascript"]],style:[["lang",/^css$/i,"css"],["type",/^(text\/)?(x-)?(stylesheet|css)$/i,"css"],["type",/./,"text/plain"],[null,null,"css"]]};var a={};function n(t,e){var n=t.match(function(t){var e=a[t];return e||(a[t]=new RegExp("\\s+"+t+"\\s*=\\s*('|\")?([^'\"]+)('|\")?\\s*"))}(e));return n?/^\s*(.*?)\s*$/.exec(n[2])[1]:""}function l(t,e){return new RegExp((e?"^":"")+"</\\s*"+t+"\\s*>","i")}function r(t,e){for(var a in t)for(var n=e[a]||(e[a]=[]),l=t[a],r=l.length-1;r>=0;r--)n.unshift(l[r])}t.defineMode("htmlmixed",(function(a,o){var i=t.getMode(a,{name:"xml",htmlMode:!0,multilineTagIndentFactor:o.multilineTagIndentFactor,multilineTagIndentPastTag:o.multilineTagIndentPastTag,allowMissingTagName:o.allowMissingTagName}),c={},s=o&&o.tags,u=o&&o.scriptTypes;if(r(e,c),s&&r(s,c),u)for(var m=u.length-1;m>=0;m--)c.script.unshift(["type",u[m].matches,u[m].mode]);function d(e,r){var o,s=i.token(e,r.htmlState),u=/\btag\b/.test(s);if(u&&!/[<>\s\/]/.test(e.current())&&(o=r.htmlState.tagName&&r.htmlState.tagName.toLowerCase())&&c.hasOwnProperty(o))r.inTag=o+" ";else if(r.inTag&&u&&/>$/.test(e.current())){var m=/^([\S]+) (.*)/.exec(r.inTag);r.inTag=null;var f=">"==e.current()&&function(t,e){for(var a=0;a<t.length;a++){var l=t[a];if(!l[0]||l[1].test(n(e,l[0])))return l[2]}}(c[m[1]],m[2]),g=t.getMode(a,f),p=l(m[1],!0),h=l(m[1],!1);r.token=function(t,e){return t.match(p,!1)?(e.token=d,e.localState=e.localMode=null,null):function(t,e,a){var n=t.current(),l=n.search(e);return l>-1?t.backUp(n.length-l):n.match(/<\/?$/)&&(t.backUp(n.length),t.match(e,!1)||t.match(n)),a}(t,h,e.localMode.token(t,e.localState))},r.localMode=g,r.localState=t.startState(g,i.indent(r.htmlState,"",""))}else r.inTag&&(r.inTag+=e.current(),e.eol()&&(r.inTag+=" "));return s}return{startState:function(){return{token:d,inTag:null,localMode:null,localState:null,htmlState:t.startState(i)}},copyState:function(e){var a;return e.localState&&(a=t.copyState(e.localMode,e.localState)),{token:e.token,inTag:e.inTag,localMode:e.localMode,localState:a,htmlState:t.copyState(i,e.htmlState)}},token:function(t,e){return e.token(t,e)},indent:function(e,a,n){return!e.localMode||/^\s*<\//.test(a)?i.indent(e.htmlState,a,n):e.localMode.indent?e.localMode.indent(e.localState,a,n):t.Pass},innerMode:function(t){return{state:t.localState||t.htmlState,mode:t.localMode||i}}}}),"xml","javascript","css"),t.defineMIME("text/html","htmlmixed")}));

(function () {
'use strict';

function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
  });
}

function inlineCode(text) {
  return '<code>' + esc(text) + '</code>';
}

function snippet(text) {
  return '<pre class="snippet">' + esc(text) + '</pre>';
}

const HTML_BLOCK = {
  id: 'html',
  name: 'База HTML',
  short: 'HTML',
  icon: '<>',
  fileName: 'index.html',
  langTag: 'HTML',
  summary: [
    'Строишь структуру страницы с помощью семантических тегов',
    'Используешь заголовки, абзацы, списки, ссылки и кнопки',
    'Создаёшь таблицы, формы и подписанные изображения',
    'Следишь за доступностью: alt, label, aria-атрибуты',
    'Собираешь мини-страницу «Мой кружок»'
  ],
  finalText: 'HTML: семантика, таблицы, формы, изображения, доступность и мини-страница.',
  tasks: [
    {
      title: 'Первый заголовок',
      desc: `HTML — это скелет страницы. Он состоит из элементов, а элементы записывают тегами. Самый главный заголовок страницы создают тегом ${inlineCode('<h1>')}.`,
      goals: [`Добавь заголовок ${inlineCode('<h1>')} с текстом «Моя первая страница»`],
      theory: `<p>Тег — это команда в угловых скобках. У большинства элементов есть открывающий тег, содержимое и закрывающий тег с косой чертой.</p><p>Заголовок ${inlineCode('<h1>')} — самый главный на странице. Обычно он один и рассказывает, о чём страница.</p>${snippet('<h1>Текст заголовка</h1>')}`,
      starter: '<!-- Добавь заголовок h1 -->\n',
      test: async () => {
        const h1 = document.querySelector('h1');
        if (!h1) {
          return { ok: false, message: 'Заголовка пока нет. Добавь элемент <code>&lt;h1&gt;Моя первая страница&lt;/h1&gt;</code>.' };
        }
        const text = __cq.norm(h1.textContent);
        if (text.toLowerCase() !== 'моя первая страница') {
          return { ok: false, message: `Заголовок есть, но текст другой. Сейчас: «${__cq.esc(text || 'пусто')}». Нужно: «Моя первая страница».` };
        }
        return { ok: true, message: 'Готово! Заголовок <code>h1</code> появился на странице.' };
      }
    },
    {
      title: 'Абзац текста',
      desc: `Абзац обычного текста записывают тегом ${inlineCode('<p>')}. Он помогает разбить текст на смысловые части.`,
      goals: [`Добавь абзац ${inlineCode('<p>')} с любым текстом о себе`],
      theory: `<p>${inlineCode('<p>')} — блочный элемент: он начинается с новой строки, а браузер сам добавляет небольшие отступы сверху и снизу.</p><p>Внутри абзаца может быть обычный текст и другие элементы, например ${inlineCode('<strong>')} или ${inlineCode('<a>')}.</p>${snippet('<p>Текст обычного абзаца.</p>')}`,
      starter: '<h1>Моя первая страница</h1>\n<!-- Добавь абзац p -->',
      test: async () => {
        const p = document.querySelector('p');
        if (!p) {
          return { ok: false, message: 'Абзаца пока нет. Добавь элемент <code>&lt;p&gt;...&lt;/p&gt;</code> с текстом.' };
        }
        const text = __cq.norm(p.textContent);
        if (text.length < 3) {
          return { ok: false, message: 'Абзац есть, но он почти пустой. Напиши в нём хотя бы пару слов о себе.' };
        }
        return { ok: true, message: 'Абзац добавлен! Страница стала информативнее.' };
      }
    },
    {
      title: 'Заголовки поменьше',
      desc: `Заголовки бывают разных уровней: ${inlineCode('<h2>')} — раздел, ${inlineCode('<h3>')} — подраздел. Так странице проще читать.`,
      goals: [`Добавь ${inlineCode('<h2>')} с текстом «Мои увлечения»`, `Добавь ${inlineCode('<h3>')} с текстом «Любимое занятие»`],
      theory: `<p>Всего есть шесть уровней заголовков: от ${inlineCode('<h1>')} до ${inlineCode('<h6>')}. Чем меньше номер, тем важнее заголовок.</p><p>Заголовки строят иерархию: ${inlineCode('<h1>')} — тема страницы, ${inlineCode('<h2>')} — крупный раздел, ${inlineCode('<h3>')} — подраздел внутри него.</p>${snippet('<h2>Название раздела</h2>\n<h3>Название подраздела</h3>')}`,
      starter: '<h1>Моя первая страница</h1>\n<!-- Добавь h2 и h3 -->',
      test: async () => {
        const issues = [];
        const h2 = document.querySelector('h2');
        const h3 = document.querySelector('h3');
        if (!h2) {
          issues.push('Не хватает заголовка <code>&lt;h2&gt;Мои увлечения&lt;/h2&gt;</code>.');
        } else if (__cq.norm(h2.textContent).toLowerCase() !== 'мои увлечения') {
          issues.push(`У <code>h2</code> другой текст: «${__cq.esc(__cq.norm(h2.textContent) || 'пусто')}». Нужно «Мои увлечения».`);
        }
        if (!h3) {
          issues.push('Не хватает заголовка <code>&lt;h3&gt;Любимое занятие&lt;/h3&gt;</code>.');
        } else if (__cq.norm(h3.textContent).toLowerCase() !== 'любимое занятие') {
          issues.push(`У <code>h3</code> другой текст: «${__cq.esc(__cq.norm(h3.textContent) || 'пусто')}». Нужно «Любимое занятие».`);
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Отлично! Иерархия заголовков выстроена.' };
      }
    },
    {
      title: 'Маркированный список',
      desc: `Список с точками создают с помощью тега ${inlineCode('<ul>')}. Каждый пункт внутри — тег ${inlineCode('<li>')}.`,
      goals: [`Создай маркированный список ${inlineCode('<ul>')} из трёх любимых предметов или занятий`],
      theory: `<p>${inlineCode('<ul>')} — контейнер маркированного списка, а ${inlineCode('<li>')} — один пункт списка (list item). Маркеры браузер рисует сам.</p><p>Внутри ${inlineCode('<ul>')} могут быть только пункты ${inlineCode('<li>')}, но внутрь каждого пункта можно вкладывать текст и другие теги.</p>${snippet('<ul>\n  <li>Первый пункт</li>\n  <li>Второй пункт</li>\n</ul>')}`,
      starter: '<h1>Что я люблю</h1>\n<!-- Создай список ul с тремя пунктами li -->',
      test: async () => {
        const ul = document.querySelector('ul');
        if (!ul) {
          return { ok: false, message: 'Маркированного списка пока нет. Создай <code>&lt;ul&gt;</code> с тремя пунктами <code>&lt;li&gt;</code>.' };
        }
        const items = Array.from(ul.querySelectorAll('li')).filter((li) => __cq.norm(li.textContent));
        if (items.length < 3) {
          const word = items.length === 1 ? 'пункт' : (items.length >= 2 && items.length <= 4 ? 'пункта' : 'пунктов');
          return { ok: false, message: `В списке пока ${items.length} ${word}. Нужно минимум три непустых пункта <code>&lt;li&gt;</code>.` };
        }
        return { ok: true, message: 'Список готов! В нём три пункта.' };
      }
    },
    {
      title: 'Нумерованный список',
      desc: `Список с числами создают с помощью тега ${inlineCode('<ol>')}. Пункты внутри — всё те же ${inlineCode('<li>')}.`,
      goals: [`Создай нумерованный список ${inlineCode('<ol>')} из трёх шагов`],
      theory: `<p>${inlineCode('<ol>')} — упорядоченный список (ordered list). Браузер сам нумерует пункты по порядку.</p><p>Внутри ${inlineCode('<ol>')} так же используются ${inlineCode('<li>')}. Выбирай ${inlineCode('<ol>')}, когда важен порядок: план, инструкция, шаги рецепта.</p>${snippet('<ol>\n  <li>Первый шаг</li>\n  <li>Второй шаг</li>\n</ol>')}`,
      starter: '<h1>План на день</h1>\n<!-- Создай нумерованный список ol из трёх шагов -->',
      test: async () => {
        const ol = document.querySelector('ol');
        if (!ol) {
          return { ok: false, message: 'Нумерованного списка пока нет. Создай <code>&lt;ol&gt;</code> с тремя пунктами <code>&lt;li&gt;</code>.' };
        }
        const items = Array.from(ol.querySelectorAll('li')).filter((li) => __cq.norm(li.textContent));
        if (items.length < 3) {
          const word = items.length === 1 ? 'пункт' : (items.length >= 2 && items.length <= 4 ? 'пункта' : 'пунктов');
          return { ok: false, message: `В списке пока ${items.length} ${word}. Нужно минимум три непустых пункта <code>&lt;li&gt;</code>.` };
        }
        return { ok: true, message: 'Нумерованный список готов!' };
      }
    },
    {
      title: 'Ссылка на сайт',
      desc: `Ссылка создаётся тегом ${inlineCode('<a>')}. Адрес сайта указывают в атрибуте ${inlineCode('href')}, а текст ссылки — между тегами.`,
      goals: [`Добавь ссылку на любимый сайт: ${inlineCode('<a href="https://...">Название сайта</a>')}`],
      theory: `<p>Тег ${inlineCode('<a>')} (anchor) превращает текст в ссылку. Атрибут ${inlineCode('href')} хранит адрес, куда ведёт ссылка.</p><p>Адрес лучше указывать полностью, вместе с ${inlineCode('https://')}. Текст между открывающим и закрывающим тегом — то, что увидит и нажмёт пользователь.</p>${snippet('<a href="https://example.org">Текст ссылки</a>')}`,
      starter: '<h1>Полезные ссылки</h1>\n<!-- Добавь ссылку на любимый сайт -->',
      test: async () => {
        const link = document.querySelector('a');
        if (!link) {
          return { ok: false, message: 'Ссылки пока нет. Добавь элемент <code>&lt;a href="https://..."&gt;Название сайта&lt;/a&gt;</code>.' };
        }
        const href = String(link.getAttribute('href') || '').trim();
        const text = __cq.norm(link.textContent);
        const issues = [];
        if (!/^https?:\/\//i.test(href)) {
          issues.push('У ссылки нет полного адреса в <code>href</code>. Адрес должен начинаться с <code>https://</code>.');
        }
        if (!text) {
          issues.push('Внутри ссылки нет текста. Напиши, куда она ведёт, например «Сайт с примерами».');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Ссылка готова! У неё есть адрес и текст.' };
      }
    },
    {
      title: 'Выделение текста',
      desc: `Тег ${inlineCode('<strong>')} делает текст важным и жирным, а ${inlineCode('<em>')} — интонационно выделенным и курсивным.`,
      goals: [`Оберни слово «программировать» в ${inlineCode('<strong>')}`, `Оберни слово «рисовать» в ${inlineCode('<em>')}`],
      theory: `<p>${inlineCode('<strong>')} означает «важно»: браузер по умолчанию показывает такой текст жирным. ${inlineCode('<em>')} означает «смысловое ударение»: браузер показывает его курсивом.</p><p>Важно не просто сделать текст жирным, а обернуть в теги само слово внутри абзаца.</p>${snippet('<p>Я люблю <strong>читать</strong> и <em>гулять</em>.</p>')}`,
      starter: '<h1>Обо мне</h1>\n<p>Я люблю программировать и рисовать.</p>',
      test: async () => {
        const p = document.querySelector('p');
        if (!p) {
          return { ok: false, message: 'Абзац с текстом не найден. Верни абзац <code>&lt;p&gt;...&lt;/p&gt;</code> из заготовки.' };
        }
        const issues = [];
        const strong = p.querySelector('strong');
        const em = p.querySelector('em');
        if (!strong) {
          issues.push('Слово «программировать» пока не обёрнуто в <code>&lt;strong&gt;</code>.');
        } else if (!__cq.norm(strong.textContent).toLowerCase().includes('программировать')) {
          issues.push('В <code>&lt;strong&gt;</code> должно быть слово «программировать».');
        }
        if (!em) {
          issues.push('Слово «рисовать» пока не обёрнуто в <code>&lt;em&gt;</code>.');
        } else if (!__cq.norm(em.textContent).toLowerCase().includes('рисовать')) {
          issues.push('В <code>&lt;em&gt;</code> должно быть слово «рисовать».');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Здорово! Теперь важные слова выделены разметкой.' };
      }
    },
    {
      title: 'Кнопка',
      desc: `Кнопку создаёт тег ${inlineCode('<button>')}. Пока кнопка просто есть на странице — оживлять её мы будем в блоке JavaScript.`,
      goals: [`Добавь кнопку ${inlineCode('<button>')} с текстом «Нажми на меня»`],
      theory: `<p>${inlineCode('<button>')} — интерактивный элемент. Пользователь может нажать на него мышью, пальцем или клавиатурой.</p><p>Это не ссылка: кнопка сама по себе никуда не ведёт. Её поведение задаёт JavaScript, который ты подключишь в следующем блоке.</p>${snippet('<button type="button">Текст кнопки</button>')}`,
      starter: '<h1>Кнопка</h1>\n<!-- Добавь кнопку button -->',
      test: async () => {
        const button = document.querySelector('button');
        if (!button) {
          return { ok: false, message: 'Кнопки пока нет. Добавь <code>&lt;button&gt;Нажми на меня&lt;/button&gt;</code>.' };
        }
        const text = __cq.norm(button.textContent).toLowerCase();
        if (text !== 'нажми на меня') {
          return { ok: false, message: `Текст кнопки другой: «${__cq.esc(__cq.norm(button.textContent) || 'пусто')}». Нужно: «Нажми на меня».` };
        }
        return { ok: true, message: 'Кнопка на месте! В блоке JavaScript мы научим её реагировать на клик.' };
      }
    },
    {
      title: 'Атрибуты id и class',
      desc: `Атрибуты добавляют элементу дополнительные свойства. ${inlineCode('id')} — уникальное имя элемента, ${inlineCode('class')} — имя группы для стилей и скриптов.`,
      goals: [`Добавь заголовку ${inlineCode('<h1>')} атрибут ${inlineCode('id="profile-title"')}`, `Добавь абзацу ${inlineCode('<p>')} атрибут ${inlineCode('class="note"')}`],
      theory: `<p>Атрибут записывают внутри открывающего тега парой «имя=значение», значение — в кавычках.</p><p>${inlineCode('id')} должен быть уникальным на странице, а один и тот же ${inlineCode('class')} можно назначать многим элементам. По этим именам элементы находят CSS и JavaScript.</p>${snippet('<h1 id="main-title">Заголовок</h1>\n<p class="text">Абзац</p>')}`,
      starter: '<h1>Мой профиль</h1>\n<p>Я учусь в 7 классе и люблю программирование.</p>',
      extraCss: '#profile-title { color: #ffd166; }\n.note { color: #b8f3dd; }',
      test: async () => {
        const h1 = document.querySelector('h1');
        const p = document.querySelector('p');
        const issues = [];
        if (!h1) {
          issues.push('Заголовок <code>h1</code> не найден.');
        } else if (h1.id !== 'profile-title') {
          issues.push('У заголовка пока нет атрибута <code>id="profile-title"</code>.');
        }
        if (!p) {
          issues.push('Абзац <code>p</code> не найден.');
        } else if (!p.classList.contains('note')) {
          issues.push('У абзаца пока нет атрибута <code>class="note"</code>.');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Отлично! Теперь к этим элементам можно обращаться из CSS и JavaScript по имени.' };
      }
    },
    {
      title: 'Мини-страница «Мои любимые книги»',
      desc: 'Собери небольшую страницу из уже знакомых элементов. В ней должны быть заголовок, абзац, маркированный список книг и ссылка на сайт с книгами.',
      goals: [
        'Заголовок <code>h1</code> с названием страницы',
        'Абзац <code>p</code> с парой слов о книгах',
        'Маркированный список <code>ul</code> минимум из двух книг',
        'Ссылка <code>a</code> с адресом <code>https://...</code> и текстом'
      ],
      theory: `<p>Страница собирается из элементов, как конструктор. Сначала ставят главный заголовок, затем поясняющий абзац, списки и ссылки.</p><p>Проверь, что каждый тег закрыт, список находится внутри ${inlineCode('<ul>')}, а у ссылки есть ${inlineCode('href')}.</p>${snippet('<h1>Название страницы</h1>\n<p>Описание страницы.</p>\n<ul>\n  <li>Первый пункт</li>\n</ul>\n<a href="https://example.org">Текст ссылки</a>')}`,
      starter: '<!-- Собери мини-страницу:\nзаголовок h1, абзац p, список ul из двух книг и ссылку a -->\n',
      test: async () => {
        const issues = [];
        const h1 = document.querySelector('h1');
        const p = document.querySelector('p');
        const ul = document.querySelector('ul');
        const link = document.querySelector('a');
        if (!h1 || !__cq.norm(h1.textContent)) {
          issues.push('Добавь непустой заголовок <code>&lt;h1&gt;</code>.');
        }
        if (!p || __cq.norm(p.textContent).length < 3) {
          issues.push('Добавь абзац <code>&lt;p&gt;</code> хотя бы с парой слов.');
        }
        if (!ul) {
          issues.push('Добавь маркированный список <code>&lt;ul&gt;</code>.');
        } else {
          const items = Array.from(ul.querySelectorAll('li')).filter((li) => __cq.norm(li.textContent));
          if (items.length < 2) {
            issues.push('В списке <code>ul</code> нужно минимум два непустых пункта <code>li</code>.');
          }
        }
        if (!link) {
          issues.push('Добавь ссылку <code>&lt;a href="https://..."&gt;...&lt;/a&gt;</code>.');
        } else {
          const href = String(link.getAttribute('href') || '').trim();
          if (!/^https?:\/\//i.test(href)) issues.push('У ссылки должен быть полный адрес, начинающийся с <code>https://</code>.');
          if (!__cq.norm(link.textContent)) issues.push('У ссылки должен быть видимый текст.');
        }
        if (issues.length) return { ok: false, message: '<b>Страница ещё не готова:</b><br>' + issues.join('<br>') };
        return { ok: true, message: 'Готово! Мини-страница собрана: заголовок, абзац, список и ссылка на месте.' };
      }
    }
  ]
};

const JS_BLOCK = {
  id: 'js',
  name: 'База JS',
  short: 'JS',
  icon: '{ }',
  fileName: 'script.js',
  langTag: 'JS',
  summary: [
    'Меняешь текст, стили и значения полей через JavaScript',
    'Используешь условия, функции и массивы объектов',
    'Обрабатываешь клики, ввод и несколько элементов сразу',
    'Создаёшь и удаляешь DOM-элементы',
    'Собираешь мини-проект «Космическая викторина»'
  ],
  finalText: 'JS: DOM, события, массивы, функции, создание элементов и мини-проекты.',
  tasks: [
    {
      title: 'Меняем текст',
      desc: `JavaScript может менять содержимое страницы. Сначала находят элемент по ${inlineCode('id')} с помощью ${inlineCode("document.getElementById('hello')")}, а потом меняют его свойство ${inlineCode('textContent')}.`,
      goals: [`Замени текст у элемента с ${inlineCode('id="hello"')} на «Привет, JavaScript!»`],
      theory: `<p>Браузер строит из HTML дерево элементов — DOM. JavaScript обращается к этому дереву и может менять текст, стили и атрибуты.</p><p>Метод ${inlineCode("document.getElementById('message')")} находит элемент по его ${inlineCode('id')}, а свойство ${inlineCode('textContent')} читает или заменяет текст внутри элемента.</p><p>В этом блоке твой код уже подключён как ${inlineCode('<script>')} в конце страницы, поэтому элементы уже существуют.</p>${snippet("const message = document.getElementById('message');\nmessage.textContent = 'Новый текст';")}`,
      starter: "const title = document.getElementById('hello');\n// Задай title.textContent нужный текст\n",
      html: '<h1 id="hello">Привет!</h1>\n<p>JavaScript может менять текст на странице.</p>',
      test: async () => {
        const hello = document.getElementById('hello');
        if (!hello) {
          return { ok: false, message: 'Элемент с <code>id="hello"</code> не найден. Верни разметку из заготовки.' };
        }
        const text = __cq.norm(hello.textContent);
        if (text.toLowerCase() !== 'привет, javascript!') {
          return { ok: false, message: `Сейчас в заголовке: «${__cq.esc(text || 'пусто')}». Нужно: «Привет, JavaScript!».` };
        }
        return { ok: true, message: 'Готово! JavaScript изменил текст на странице.' };
      }
    },
    {
      title: 'Переменная',
      desc: `Переменная — это имя, под которым хранится значение. Создают её словами ${inlineCode('let')} или ${inlineCode('const')}. Подставь значение переменной в строку с помощью ${inlineCode('+')}.`,
      goals: ['Создай переменную <code>name</code> с любым именем и выведи в <code>#out</code> фразу «Привет, {name}!»'],
      theory: `<p>${inlineCode('const')} создаёт переменную, значение которой не будет меняться, а ${inlineCode('let')} — переменную, которую можно менять.</p><p>Текст (строку) записывают в кавычках. Знак ${inlineCode('+')} склеивает строки: ${inlineCode("'Я люблю ' + fruit")}.</p>${snippet("const fruit = 'яблоко';\nconst phrase = 'Я люблю ' + fruit;")}`,
      starter: "const out = document.getElementById('out');\n// Создай переменную name и выведи приветствие\n",
      html: '<h1>Знакомство</h1>\n<p id="out">Здесь появится приветствие</p>',
      extraCss: '#out { color: #ffd166; font-weight: 700; }',
      test: async () => {
        const out = document.getElementById('out');
        if (!out) return { ok: false, message: 'Элемент <code>#out</code> не найден. Верни разметку из заготовки.' };
        const text = __cq.norm(out.textContent);
        const issues = [];
        if (!/^привет,\s*.+!$/i.test(text)) {
          issues.push(`Нужно вывести фразу вида «Привет, Алиса!». Сейчас: «${__cq.esc(text || 'пусто')}».`);
        }
        if (!/\b(?:let|const|var)\s+name\b/.test(window.__cqSource || '')) {
          issues.push('Создай переменную <code>name</code> через <code>let</code> или <code>const</code> и используй её в приветствии.');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Отлично! Ты создал переменную name и подставил её в строку.' };
      }
    },
    {
      title: 'Числа и сумма',
      desc: `Числа можно хранить в переменных и складывать с помощью оператора ${inlineCode('+')}. Результат вычисления тоже можно вывести на страницу.`,
      goals: ['Создай переменные <code>a</code> и <code>b</code> со значениями 7 и 5 и выведи в <code>#out</code> их сумму'],
      theory: `<p>Числа записывают без кавычек: ${inlineCode('1')}, ${inlineCode('-2')}, ${inlineCode('3.14')}. В кавычках это уже строка, и ${inlineCode('+')} будет склеивать её, а не складывать.</p><p>Когда число попадает в ${inlineCode('textContent')}, браузер сам превращает его в текст для показа на странице.</p>${snippet("const first = 3;\nconst second = 4;\nresult.textContent = first + second;")}`,
      starter: "const out = document.getElementById('out');\n// Создай переменные a и b\n// Выведи в out их сумму\n",
      html: '<h1>Считаем</h1>\n<p id="out">Здесь появится результат</p>',
      extraCss: '#out { color: #ffd166; font-weight: 700; font-size: 22px; }',
      test: async () => {
        const out = document.getElementById('out');
        if (!out) return { ok: false, message: 'Элемент <code>#out</code> не найден. Верни разметку из заготовки.' };
        const text = __cq.norm(out.textContent);
        const src = window.__cqSource || '';
        const issues = [];
        if (text !== '12') {
          issues.push(`В <code>#out</code> должно быть число 12. Сейчас: «${__cq.esc(text || 'пусто')}».`);
        }
        if (!(/\b7\b/.test(src) && /\b5\b/.test(src) && src.includes('+'))) {
          issues.push('Нужно сложить 7 и 5 с помощью оператора <code>+</code>, а не писать готовое число.');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Верно! 7 + 5 = 12.' };
      }
    },
    {
      title: 'Первый клик',
      desc: `Событие ${inlineCode('click')} происходит, когда пользователь нажимает на кнопку. Обработчик события — это функция, которая запускается в ответ на клик.`,
      goals: ['Сделай так, чтобы по клику текст кнопки менялся на «Готово! ✨»'],
      theory: `<p>Событие — это действие пользователя: клик, нажатие клавиши, ввод текста. Обработчик события — функция, которую нужно заранее подключить.</p><p>Один из способов — свойство ${inlineCode('onclick')}. Ты присваиваешь ему функцию, и браузер вызовет её позже, когда пользователь кликнет.</p>${snippet("button.onclick = function () {\n  button.textContent = 'Новый текст';\n};")}`,
      starter: "const magic = document.getElementById('magic');\n// Добавь обработчик клика, который изменит текст кнопки\n",
      html: '<h1>Первая кнопка</h1>\n<button id="magic" type="button">Нажми на меня</button>',
      test: async () => {
        const magic = document.getElementById('magic');
        if (!magic) return { ok: false, message: 'Кнопка <code>#magic</code> не найдена. Верни разметку из заготовки.' };
        const before = __cq.norm(magic.textContent);
        magic.click();
        await __cq.wait(40);
        const after = __cq.norm(magic.textContent);
        if (after === before) {
          return { ok: false, message: 'Текст кнопки не изменился после клика. Проверь, что обработчик подключён к кнопке.' };
        }
        if (!after.toLowerCase().includes('готово')) {
          return { ok: false, message: `Текст изменился на «${__cq.esc(after)}», но нужно «Готово! ✨».` };
        }
        return { ok: true, message: 'Кнопка ожила! Обработчик сработал по клику.' };
      }
    },
    {
      title: 'Цвет по клику',
      desc: `JavaScript может менять не только текст, но и стиль. Например, свойство ${inlineCode('style.background')} задаёт цвет фона элемента.`,
      goals: [`Сделай так, чтобы по клику фон кнопки стал зелёным: ${inlineCode('#34d399')}`],
      theory: `<p>У каждого элемента есть объект ${inlineCode('style')}. Через него можно менять CSS-свойства прямо из JavaScript.</p><p>Свойства записывают в camelCase: ${inlineCode('background')}, ${inlineCode('backgroundColor')}, ${inlineCode('fontSize')}. Цвет удобно задавать в формате ${inlineCode('#RRGGBB')}.</p>${snippet("element.onclick = function () {\n  element.style.background = 'tomato';\n};")}`,
      starter: "const paint = document.getElementById('paint');\n// По клику задай paint.style.background = '#34d399'\n",
      html: '<h1>Цветная кнопка</h1>\n<button id="paint" type="button">Покрась меня</button>',
      test: async () => {
        const paint = document.getElementById('paint');
        if (!paint) return { ok: false, message: 'Кнопка <code>#paint</code> не найдена. Верни разметку из заготовки.' };
        const before = getComputedStyle(paint).backgroundColor;
        if (__cq.rgb(before, 52, 211, 153)) {
          return { ok: false, message: 'Фон кнопки уже зелёный до клика. Нужно менять его именно по событию click.' };
        }
        paint.click();
        await __cq.wait(40);
        const after = getComputedStyle(paint).backgroundColor;
        if (!__cq.rgb(after, 52, 211, 153)) {
          return { ok: false, message: 'После клика фон кнопки должен стать зелёным <code>#34d399</code>.' };
        }
        return { ok: true, message: 'Готово! По клику кнопка стала зелёной.' };
      }
    },
    {
      title: 'Счётчик нажатий',
      desc: 'Переменные помогают хранить состояние. Например, счётчик нажатий. При каждом клике увеличивай число на 1 и выводи его на страницу.',
      goals: ['Сделай так, чтобы каждый клик увеличивал число в <code>#count</code> на 1'],
      theory: `<p>Чтобы значение менялось, переменную объявляют через ${inlineCode('let')}. Запись ${inlineCode('clicks = clicks + 1')} берёт старое значение, прибавляет 1 и сохраняет результат обратно.</p><p>Обработчик вызывается при каждом клике заново, поэтому значение растёт.</p>${snippet("let clicks = 0;\nclicks = clicks + 1;")}`,
      starter: "let count = 0;\nconst out = document.getElementById('count');\nconst plus = document.getElementById('plus');\n// По клику увеличивай count и выводи его в out\n",
      html: '<h1>Счётчик</h1>\n<p class="counter-line">Нажатий: <span id="count">0</span></p>\n<button id="plus" type="button">+1</button>',
      extraCss: '.counter-line { font-size: 20px; }\n#count { color: #ffd166; font-weight: 800; font-size: 24px; }',
      test: async () => {
        const out = document.getElementById('count');
        const plus = document.getElementById('plus');
        if (!out || !plus) {
          return { ok: false, message: 'Элементы <code>#count</code> или <code>#plus</code> не найдены. Верни разметку из заготовки.' };
        }
        for (let click = 1; click <= 3; click += 1) {
          plus.click();
          await __cq.wait(25);
          const text = __cq.norm(out.textContent);
          if (text !== String(click)) {
            return { ok: false, message: `После ${click}-го клика в <code>#count</code> должно быть ${click}, а сейчас «${__cq.esc(text || 'пусто')}».` };
          }
        }
        return { ok: true, message: 'Счётчик работает: три клика — и на странице число 3.' };
      }
    },
    {
      title: 'Условие if / else',
      desc: `Условие ${inlineCode('if')} выполняет один код, если выражение истинно, и другой код после ${inlineCode('else')} — если ложно.`,
      goals: ['По клику на кнопку проверь число из поля <code>#age</code>: если меньше 18 — выведи «Доступ запрещён», иначе — «Добро пожаловать»'],
      theory: `<p>Сравнения возвращают истину или ложь: ${inlineCode('score >= 60')}, ${inlineCode('score === 100')}.</p><p>Свойство ${inlineCode('.value')} у поля ввода возвращает строку. Чтобы сравнивать как число, используют ${inlineCode('Number(input.value)')} или ${inlineCode('parseInt(input.value)')}.</p><p>Код после ${inlineCode('if (условие)')} выполняется, когда условие истинно; код после ${inlineCode('else')} — когда ложно.</p>${snippet("if (score >= 60) {\n  result.textContent = 'Сдано';\n} else {\n  result.textContent = 'Не сдано';\n}")}`,
      starter: "const age = document.getElementById('age');\nconst result = document.getElementById('result');\nconst check = document.getElementById('check');\n// По клику проверь age.value и выведи результат в result\n",
      html: '<h1>Проверка возраста</h1>\n<label for="age">Сколько тебе лет?</label>\n<input id="age" type="number" min="0" placeholder="Введи число">\n<button id="check" type="button">Проверить</button>\n<p id="result">Здесь появится результат</p>',
      extraCss: '#result { color: #ffd166; font-weight: 700; }',
      test: async () => {
        const age = document.getElementById('age');
        const result = document.getElementById('result');
        const check = document.getElementById('check');
        if (!age || !result || !check) {
          return { ok: false, message: 'Поля или кнопка не найдены. Верни разметку из заготовки.' };
        }
        const issues = [];
        age.value = '12';
        check.click();
        await __cq.wait(40);
        let text = __cq.norm(result.textContent).toLowerCase().replace(/ё/g, 'е');
        if (!text.includes('доступ запрещен')) {
          issues.push(`Для 12 лет ожидается «Доступ запрещён», а сейчас: «${__cq.esc(__cq.norm(result.textContent) || 'пусто')}».`);
        }
        age.value = '25';
        check.click();
        await __cq.wait(40);
        text = __cq.norm(result.textContent).toLowerCase().replace(/ё/g, 'е');
        if (!text.includes('добро пожаловать')) {
          issues.push(`Для 25 лет ожидается «Добро пожаловать», а сейчас: «${__cq.esc(__cq.norm(result.textContent) || 'пусто')}».`);
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Условие работает: 12 лет — доступ запрещён, 25 лет — добро пожаловать.' };
      }
    },
    {
      title: 'Функция',
      desc: `Функция — это блок кода, который можно вызывать по имени. Она может принимать аргументы и возвращать результат с помощью ${inlineCode('return')}.`,
      goals: ['Создай функцию <code>double(number)</code>, которая возвращает число, умноженное на 2', 'Выведи в <code>#out</code> результат <code>double(21)</code>'],
      theory: `<p>Функцию объявляют словом ${inlineCode('function')}, затем пишут имя, параметры в круглых скобках и тело в фигурных.</p><p>${inlineCode('return')} возвращает результат наружу и сразу завершает функцию. Вызов ${inlineCode('triple(7)')} заменяется на то, что функция вернула.</p><p>Функцию можно вызывать много раз с разными аргументами: ${inlineCode('triple(5)')}, ${inlineCode('triple(7)')}.</p>${snippet("function triple(number) {\n  return number * 3;\n}\n\nresult.textContent = triple(7);")}`,
      starter: "const out = document.getElementById('out');\n// Создай функцию double\n// Выведи в out результат double(21)\n",
      html: '<h1>Удвоитель</h1>\n<p>Функция должна возвращать число, умноженное на 2.</p>\n<p id="out">Здесь появится результат</p>',
      extraCss: '#out { color: #ffd166; font-weight: 700; }',
      test: async () => {
        const out = document.getElementById('out');
        if (!out) return { ok: false, message: 'Элемент <code>#out</code> не найден. Верни разметку из заготовки.' };
        if (typeof double !== 'function') {
          return { ok: false, message: 'Функция с именем <code>double</code> не найдена. Создай её через <code>function double(number) { ... }</code>.' };
        }
        const issues = [];
        try {
          const checks = [
            { arg: 5, expected: 10 },
            { arg: 0, expected: 0 },
            { arg: -3, expected: -6 }
          ];
          checks.forEach((item) => {
            const actual = double(item.arg);
            if (actual !== item.expected) {
              issues.push(`<code>double(${item.arg})</code> вернула ${__cq.esc(String(actual))}, а должна вернуть ${item.expected}.`);
            }
          });
        } catch (error) {
          issues.push('Вызов функции <code>double</code> завершился ошибкой: <code>' + __cq.esc(error && error.message ? error.message : String(error)) + '</code>.');
        }
        const outText = __cq.norm(out.textContent);
        if (outText !== '42') {
          issues.push(`В <code>#out</code> должен появиться результат <code>double(21)</code>, то есть 42. Сейчас: «${__cq.esc(outText || 'пусто')}».`);
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Функция double работает: double(5) = 10, а в #out вывелось 42.' };
      }
    },
    {
      title: 'addEventListener',
      desc: `Событие можно обработать современным способом — методом ${inlineCode('addEventListener')}. Он принимает название события ${inlineCode("'click'")} и функцию, которая выполнится при клике.`,
      goals: ['Подключи обработчик через <code>addEventListener</code>, чтобы по клику в <code>#out</code> появилось «Привет, мир!»'],
      theory: `<p>Метод ${inlineCode("addEventListener('click', функция)")} подключает обработчик к элементу. Первый аргумент — название события, второй — функция-обработчик.</p><p>В отличие от свойства ${inlineCode('onclick')}, так можно подключить несколько обработчиков к одному событию. Это современный и более гибкий способ.</p>${snippet("button.addEventListener('click', function () {\n  output.textContent = 'Клик!';\n});")}`,
      starter: "const btn = document.getElementById('hello');\nconst out = document.getElementById('out');\n// Подключи обработчик через btn.addEventListener('click', ...)\n",
      html: '<h1>Слушаем событие</h1>\n<p id="out">Нажми на кнопку…</p>\n<button id="hello" type="button">Поздороваться</button>',
      extraCss: '#out { color: #ffd166; font-weight: 700; }',
      test: async () => {
        const btn = document.getElementById('hello');
        const out = document.getElementById('out');
        if (!btn || !out) {
          return { ok: false, message: 'Кнопка или элемент <code>#out</code> не найдены. Верни разметку из заготовки.' };
        }
        const issues = [];
        if (!/addEventListener\s*\(/.test(window.__cqSource || '')) {
          issues.push('Нужно подключить обработчик именно через <code>addEventListener</code>.');
        }
        const before = __cq.norm(out.textContent);
        btn.click();
        await __cq.wait(40);
        const after = __cq.norm(out.textContent);
        if (after === before) {
          issues.push('После клика текст в <code>#out</code> не изменился. Подключи обработчик к кнопке.');
        } else if (!after.toLowerCase().includes('привет, мир')) {
          issues.push(`После клика должно появиться «Привет, мир!». Сейчас: «${__cq.esc(after)}».`);
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'addEventListener подключён, и по клику появляется приветствие.' };
      }
    },
    {
      title: 'Мини-проект: лампочка',
      desc: 'Собери всё вместе: переменную-флаг, условие и событие. Пусть кнопка включает и выключает лампочку.',
      goals: ['По клику переключай лампу: выключена — <code>#2a3160</code>, включена — <code>#ffd166</code>'],
      theory: `<p>Флаг — это переменная-переключатель со значениями ${inlineCode('true')} и ${inlineCode('false')}. Восклицательный знак ${inlineCode('!')} меняет значение на противоположное: ${inlineCode('isActive = !isActive')}.</p><p>После переключения флага условие решает, что сделать: включённое состояние — одно действие, выключенное — другое. Можно менять ${inlineCode('element.style.background')} или переключать класс через ${inlineCode('classList.toggle')}.</p>${snippet("let isActive = false;\nbutton.addEventListener('click', function () {\n  isActive = !isActive;\n  if (isActive) {\n    // включённое состояние\n  } else {\n    // выключенное состояние\n  }\n});")}`,
      starter: "let isOn = false;\nconst lamp = document.getElementById('lamp');\nconst switchBtn = document.getElementById('switch');\n// По клику переключай isOn и меняй цвет лампы\n",
      html: '<h1>Лампочка</h1>\n<div class="lamp-wrap"><div id="lamp" class="lamp"></div></div>\n<button id="switch" type="button">Переключить свет</button>',
      test: async () => {
        const lamp = document.getElementById('lamp');
        const switchBtn = document.getElementById('switch');
        if (!lamp || !switchBtn) {
          return { ok: false, message: 'Лампа или кнопка не найдены. Верни разметку из заготовки.' };
        }
        const issues = [];
        const initial = getComputedStyle(lamp).backgroundColor;
        if (!__cq.rgb(initial, 42, 49, 96)) {
          issues.push('Сначала лампа должна быть выключена: фон <code>#2a3160</code>.');
        }
        switchBtn.click();
        await __cq.wait(300);
        const on = getComputedStyle(lamp).backgroundColor;
        if (!__cq.rgb(on, 255, 209, 102)) {
          issues.push('После первого клика лампа не зажглась. Нужен фон <code>#ffd166</code>.');
        }
        switchBtn.click();
        await __cq.wait(300);
        const off = getComputedStyle(lamp).backgroundColor;
        if (!__cq.rgb(off, 42, 49, 96)) {
          issues.push('После второго клика лампа не выключилась. Нужен фон <code>#2a3160</code>.');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Лампочка работает: первый клик зажигает свет, второй — выключает.' };
      }
    }
  ]
};

const CSS_BLOCK = {
  id: 'css',
  name: 'База CSS',
  short: 'CSS',
  icon: '#',
  fileName: 'style.css',
  langTag: 'CSS',
  summary: [
    'Выбираешь элементы селекторами и задаёшь им свойства',
    'Используешь псевдоклассы, transition и CSS-переменные',
    'Строишь Flexbox, Grid, sticky-элементы и адаптивные сетки',
    'Оформляешь градиенты, тени и hover-эффекты',
    'Собираешь карточку профиля как мини-проект'
  ],
  finalText: 'CSS: селекторы, псевдоклассы, transition, переменные, Grid, позиционирование и адаптивность.',
  tasks: [
    {
      title: 'Цвет текста',
      desc: `CSS отвечает за внешний вид страницы. Правило состоит из селектора и свойств в фигурных скобках. Селектор ${inlineCode('h1')} выбирает заголовки, а свойство ${inlineCode('color')} задаёт цвет текста.`,
      goals: [`Покрась заголовок ${inlineCode('h1')} в жёлтый цвет ${inlineCode('#ffd166')}`],
      theory: `<p>CSS-правило выглядит так: ${inlineCode('селектор { свойство: значение; }')}. Селектор говорит, к каким элементам применить стиль, а свойство — что именно изменить.</p><p>Например, селектор ${inlineCode('h2')} выбирает все заголовки h2. Цвета записывают по-разному: ${inlineCode('#ff9f1c')}, ${inlineCode('rgb(255, 159, 28)')} или названием. В фигурных скобках свойство отделяют от значения двоеточием, а правило — точкой с запятой.</p>${snippet("h2 {\n  color: #ff9f1c;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>CSS меняет мир</h1>\n<p class="lead">Стиль задаётся отдельными правилами.</p>',
      test: async () => {
        const h1 = document.querySelector('h1');
        if (!h1) return { ok: false, message: 'Заголовок <code>h1</code> не найден. Верни разметку из заготовки.' };
        const color = getComputedStyle(h1).color;
        if (!__cq.rgb(color, 255, 209, 102)) {
          return { ok: false, message: 'Заголовок пока не жёлтый. Добавь для селектора <code>h1</code> свойство <code>color: #ffd166;</code>.' };
        }
        return { ok: true, message: 'Цвет применился! Заголовок стал жёлтым.' };
      }
    },
    {
      title: 'Фон карточки',
      desc: `Свойство ${inlineCode('background')} задаёт цвет фона. Селектор ${inlineCode('.card')} выбирает элемент с классом ${inlineCode('card')} — нашу карточку.`,
      goals: [`Сделай фон карточки ${inlineCode('.card')} тёмно-фиолетовым ${inlineCode('#2a1f5c')}`],
      theory: `<p>Класс в CSS выбирают через точку: ${inlineCode('.card')} означает «элементы с классом card».</p><p>${inlineCode('background')} — это сокращённая запись для фона. Для цвета можно использовать и ${inlineCode('background-color')}: результат будет тем же.</p><p>Если правил несколько, применяется то, что написано ниже, при одинаковой важности. CSS-файл подключается после базовых стилей, поэтому твоё правило переопределит базовый цвет.</p>${snippet(".panel {\n  background: #203a6b;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>Тёмная карточка</h1>\n<p class="lead">Фон этой карточки можно изменить через CSS.</p>',
      test: async () => {
        const card = document.querySelector('.card');
        if (!card) return { ok: false, message: 'Карточка с классом <code>card</code> не найдена.' };
        const background = getComputedStyle(card).backgroundColor;
        if (!__cq.rgb(background, 42, 31, 92)) {
          return { ok: false, message: 'Фон карточки пока не такой. Для селектора <code>.card</code> задай <code>background: #2a1f5c;</code>.' };
        }
        return { ok: true, message: 'Фон карточки изменился!' };
      }
    },
    {
      title: 'Размер шрифта',
      desc: `Свойство ${inlineCode('font-size')} задаёт размер текста. Размеры записывают в пикселях, например ${inlineCode('40px')}.`,
      goals: [`Установи заголовку ${inlineCode('h1')} размер шрифта ${inlineCode('40px')}`],
      theory: `<p>${inlineCode('font-size')} задаёт высоту букв. Для экрана чаще всего используют пиксели: ${inlineCode('18px')}, ${inlineCode('16px')}.</p><p>Размер шрифта наследуется дочерними элементами, если у них не задан свой. Правило для конкретного селектора изменит только выбранные элементы.</p>${snippet("p {\n  font-size: 18px;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>Большой заголовок</h1>\n<p class="lead">Размер этого заголовка задаётся в CSS.</p>',
      test: async () => {
        const h1 = document.querySelector('h1');
        if (!h1) return { ok: false, message: 'Заголовок <code>h1</code> не найден. Верни разметку из заготовки.' };
        const size = getComputedStyle(h1).fontSize;
        if (size !== '40px') {
          return { ok: false, message: `Сейчас размер шрифта заголовка — ${__cq.esc(size)}. Нужно <code>40px</code>: для <code>h1</code> задай <code>font-size: 40px;</code>.` };
        }
        return { ok: true, message: 'Заголовок стал крупнее! Свойство font-size работает.' };
      }
    },
    {
      title: 'Выравнивание текста',
      desc: `Свойство ${inlineCode('text-align')} выравнивает текст: ${inlineCode('left')} — по левому краю, ${inlineCode('center')} — по центру, ${inlineCode('right')} — по правому краю.`,
      goals: ['Выровняй абзац с классом <code>.lead</code> по центру'],
      theory: `<p>${inlineCode('text-align')} выравнивает строки текста внутри блочного элемента. У абзаца по умолчанию выравнивание по левому краю.</p><p>Класс ${inlineCode('.lead')} есть только у нужного абзаца, поэтому правило для него не затронет остальные элементы.</p>${snippet(".caption {\n  text-align: right;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>По центру</h1>\n<p class="lead">Этот абзац нужно выровнять по центру страницы.</p>',
      test: async () => {
        const lead = document.querySelector('.lead');
        const h1 = document.querySelector('h1');
        if (!lead) return { ok: false, message: 'Абзац с классом <code>lead</code> не найден. Верни разметку из заготовки.' };
        const issues = [];
        if (getComputedStyle(lead).textAlign !== 'center') {
          issues.push('Абзац <code>.lead</code> пока не выровнен по центру.');
        }
        if (h1 && getComputedStyle(h1).textAlign === 'center') {
          issues.push('Заголовок тоже оказался по центру. Выровнять нужно только абзац <code>.lead</code>.');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Абзац выровнен по центру, а заголовок остался слева.' };
      }
    },
    {
      title: 'Рамка и скругление',
      desc: `Свойство ${inlineCode('border')} рисует рамку вокруг элемента, а ${inlineCode('border-radius')} скругляет его углы.`,
      goals: [`Добавь карточке ${inlineCode('.card')} рамку ${inlineCode('3px solid #8b7bff')}`, `Скругли углы карточки до ${inlineCode('24px')}`],
      theory: `<p>Короткая запись ${inlineCode('border: 2px dashed #ff9f1c;')} задаёт сразу толщину, стиль и цвет рамки. ${inlineCode('solid')} — сплошная линия, ${inlineCode('dashed')} — пунктир.</p><p>${inlineCode('border-radius')} скругляет углы. Значение ${inlineCode('12px')} — радиус скругления; если указать ${inlineCode('50%')}, круг получится из квадрата.</p><p>Пример ниже — учебный: в этом задании правило должно применяться к элементу с классом <code>card</code> и использовать значения из блока «Цель».</p>${snippet(".frame {\n  border: 2px dashed #ff9f1c;\n  border-radius: 12px;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>Карточка в рамке</h1>\n<p class="lead">Добавь карточке заметную рамку и скругление.</p>',
      test: async () => {
        const card = document.querySelector('.card');
        if (!card) return { ok: false, message: 'Карточка с классом <code>card</code> не найдена.' };
        const cs = getComputedStyle(card);
        const issues = [];
        if (cs.borderTopWidth !== '3px' || cs.borderTopStyle !== 'solid') {
          issues.push('Рамка пока не такая. Нужна сплошная рамка толщиной <code>3px</code>: <code>border: 3px solid #8b7bff;</code>.');
        } else if (!__cq.rgb(cs.borderTopColor, 139, 123, 255)) {
          issues.push('Цвет рамки пока другой. Нужен <code>#8b7bff</code>.');
        }
        if (cs.borderTopLeftRadius !== '24px') {
          issues.push('Углы карточки скруглены не на <code>24px</code>. Добавь <code>border-radius: 24px;</code>.');
        }
        if (!issues.length) return { ok: true, message: 'Карточка получила рамку и скруглённые углы!' };
        let parsedBorder = false;
        let parsedRadius = false;
        try {
          for (const sheet of Array.from(document.styleSheets)) {
            let rules;
            try {
              rules = Array.from(sheet.cssRules || []);
            } catch (error) {
              continue;
            }
            for (const rule of rules) {
              if (!rule.style || !rule.selectorText) continue;
              const selectors = rule.selectorText.split(',').map((item) => item.trim());
              if (!selectors.includes('.card')) continue;
              if (rule.style.borderTopWidth === '3px' && rule.style.borderTopStyle === 'solid' && __cq.rgb(rule.style.borderTopColor, 139, 123, 255)) {
                parsedBorder = true;
              }
              if (rule.style.borderTopLeftRadius === '24px') {
                parsedRadius = true;
              }
            }
          }
        } catch (error) {
          parsedBorder = false;
          parsedRadius = false;
        }
        if (parsedBorder && parsedRadius) {
          return { ok: true, message: 'Правило написано верно: рамка и скругление заданы для карточки.' };
        }
        return { ok: false, message: issues.join('<br>') };
      }
    },
    {
      title: 'Внутренний отступ',
      desc: `${inlineCode('padding')} — внутренний отступ: расстояние между содержимым элемента и его рамкой. Он делает блок просторнее.`,
      goals: [`Добавь блоку ${inlineCode('.box')} внутренний отступ ${inlineCode('20px')} со всех сторон`],
      theory: `<p>Блочная модель элемента состоит из содержимого, внутренних отступов (${inlineCode('padding')}), рамки (${inlineCode('border')}) и внешних отступов (${inlineCode('margin')}).</p><p>Запись ${inlineCode('padding: 16px;')} задаёт одинаковый внутренний отступ со всех четырёх сторон. Если нужно по-разному, значения перечисляют по часовой стрелке: сверху, справа, снизу, слева.</p>${snippet(".panel {\n  padding: 16px;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<div class="box">Этот блок станет просторнее, если добавить внутренний отступ.</div>',
      test: async () => {
        const box = document.querySelector('.box');
        if (!box) return { ok: false, message: 'Блок с классом <code>box</code> не найден. Верни разметку из заготовки.' };
        const cs = getComputedStyle(box);
        const sides = ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'];
        const ok = sides.every((side) => cs[side] === '20px');
        if (!ok) {
          return { ok: false, message: 'Внутренний отступ должен быть <code>20px</code> со всех сторон: <code>padding: 20px;</code>.' };
        }
        return { ok: true, message: 'Блок стал просторнее! Внутренний отступ работает.' };
      }
    },
    {
      title: 'Внешний отступ',
      desc: `${inlineCode('margin')} — внешний отступ: расстояние от элемента до соседних элементов и краёв родителя.`,
      goals: [`Добавь блоку ${inlineCode('.box')} внешний отступ ${inlineCode('32px')} со всех сторон`],
      theory: `<p>${inlineCode('padding')} добавляет пространство внутри рамки, а ${inlineCode('margin')} — снаружи. Внешний отступ отодвигает элемент от других блоков.</p><p>Запись ${inlineCode('margin: 24px;')} задаёт одинаковый внешний отступ со всех сторон. Внешние отступы соседних блоков иногда «схлопываются» — это нормальное поведение CSS.</p>${snippet(".panel {\n  margin: 24px;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<div class="box">У этого блока появится внешний отступ.</div>',
      test: async () => {
        const box = document.querySelector('.box');
        if (!box) return { ok: false, message: 'Блок с классом <code>box</code> не найден. Верни разметку из заготовки.' };
        const cs = getComputedStyle(box);
        const sides = ['marginTop', 'marginRight', 'marginBottom', 'marginLeft'];
        const ok = sides.every((side) => cs[side] === '32px');
        if (!ok) {
          return { ok: false, message: 'Внешний отступ должен быть <code>32px</code> со всех сторон: <code>margin: 32px;</code>.' };
        }
        return { ok: true, message: 'Внешний отступ работает: блок отодвинулся от соседних элементов.' };
      }
    },
    {
      title: 'Класс для нескольких элементов',
      desc: `Один класс можно использовать на нескольких элементах. Селектор ${inlineCode('.done')} применит правило ко всем элементам с этим классом.`,
      goals: [`Сделай все элементы с классом ${inlineCode('.done')} зелёными ${inlineCode('#34d399')} и зачёркнутыми`],
      theory: `<p>Класс — это ярлык, который можно повесить на многие элементы. Селектор ${inlineCode('.done')} сработает сразу для всех выполненных дел.</p><p>${inlineCode('text-decoration: line-through')} рисует линию через текст, а ${inlineCode('text-decoration: underline')} — подчёркивает. Правила можно объединять в одном блоке.</p>${snippet(".old {\n  color: #ff9f1c;\n  text-decoration: underline;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>Список дел</h1>\n<ul class="todo">\n  <li class="done">Сделать зарядку</li>\n  <li>Прочитать книгу</li>\n  <li class="done">Полить цветы</li>\n</ul>',
      test: async () => {
        const doneItems = Array.from(document.querySelectorAll('.done'));
        if (!doneItems.length) return { ok: false, message: 'Элементы с классом <code>done</code> не найдены. Верни разметку из заготовки.' };
        const issues = [];
        doneItems.forEach((item) => {
          const cs = getComputedStyle(item);
          if (!__cq.rgb(cs.color, 52, 211, 153)) issues.push('Не все элементы <code>.done</code> стали зелёными <code>#34d399</code>.');
          if (!cs.textDecorationLine.includes('line-through')) issues.push('Не все элементы <code>.done</code> зачёркнуты. Добавь <code>text-decoration: line-through;</code>.');
        });
        const other = document.querySelector('.todo li:not(.done)');
        if (other) {
          const otherStyle = getComputedStyle(other);
          if (__cq.rgb(otherStyle.color, 52, 211, 153) || otherStyle.textDecorationLine.includes('line-through')) {
            issues.push('Стиль должен применяться только к элементам с классом <code>.done</code>, а не ко всем пунктам списка.');
          }
        }
        if (issues.length) return { ok: false, message: Array.from(new Set(issues)).join('<br>') };
        return { ok: true, message: 'Класс .done применился ко всем выполненным делам.' };
      }
    },
    {
      title: 'Flexbox',
      desc: `${inlineCode('display: flex')} превращает блок в флекс-контейнер и располагает элементы в ряд. ${inlineCode('justify-content')} выравнивает их по горизонтали, а ${inlineCode('gap')} задаёт расстояние между ними.`,
      goals: [
        `Сделай ${inlineCode('.row')} флекс-контейнером: ${inlineCode('display: flex')}`,
        `Расположи участников по центру: ${inlineCode('justify-content: center')}`,
        `Добавь промежуток между ними ${inlineCode('12px')}: ${inlineCode('gap: 12px')}`
      ],
      theory: `<p>Флекс-контейнер — родитель, у которого задано ${inlineCode('display: flex')}. Его прямые дети становятся флекс-элементами и выстраиваются в ряд по главной оси.</p><p>${inlineCode('justify-content')} выравнивает элементы по главной оси (например, <code>center</code> или <code>space-between</code>), а ${inlineCode('gap')} добавляет равные промежутки между ними.</p>${snippet(".menu {\n  display: flex;\n  justify-content: space-between;\n  gap: 16px;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>Наша команда</h1>\n<div class="row">\n  <div class="member">Аня</div>\n  <div class="member">Боря</div>\n  <div class="member">Вера</div>\n</div>',
      test: async () => {
        const row = document.querySelector('.row');
        if (!row) return { ok: false, message: 'Блок с классом <code>row</code> не найден. Верни разметку из заготовки.' };
        const cs = getComputedStyle(row);
        const issues = [];
        if (cs.display !== 'flex') issues.push('Блок <code>.row</code> пока не флекс-контейнер. Добавь <code>display: flex;</code>.');
        if (cs.flexDirection !== 'row') issues.push('Участники должны идти в ряд: <code>flex-direction: row;</code> (это значение по умолчанию).');
        if (cs.justifyContent !== 'center') issues.push('Участники пока не по центру. Добавь <code>justify-content: center;</code>.');
        if (cs.columnGap !== '12px') issues.push('Между участниками пока нет промежутка <code>12px</code>. Добавь <code>gap: 12px;</code>.');
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Flexbox работает: участники стоят в ряд по центру с промежутком 12px.' };
      }
    },
    {
      title: 'Мини-проект: карточка товара',
      desc: 'Собери всё вместе и оформи карточку товара. Нужно несколько правил: для <code>.product</code> и для <code>.price</code>.',
      goals: [
        'Для <code>.product</code>: фон <code>#1f2550</code>, рамка <code>2px solid #8b7bff</code>, скругление <code>20px</code>, внутренний отступ <code>24px</code>, текст по центру',
        'Для <code>.price</code>: цвет <code>#ffd166</code>, размер <code>24px</code>, жирность <code>700</code>'
      ],
      theory: `<p>В одном CSS-файле может быть много правил. Каждое правило начинается с селектора и содержит свойства в фигурных скобках.</p><p>Свойство ${inlineCode('font-weight')} задаёт жирность текста: ${inlineCode('700')} — жирный, ${inlineCode('400')} — обычный. ${inlineCode('text-align')} выравнивает содержимое блока.</p>${snippet(".banner {\n  background: #203040;\n  border: 1px solid #ff9f1c;\n  border-radius: 12px;\n  padding: 16px;\n  text-align: right;\n}\n\n.note {\n  color: #abcdef;\n  font-size: 18px;\n  font-weight: 400;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<div class="product">\n  <h1>Рюкзак для учёбы</h1>\n  <p class="price">2 490 ₽</p>\n  <button type="button">Купить</button>\n</div>',
      test: async () => {
        const product = document.querySelector('.product');
        const price = document.querySelector('.price');
        if (!product || !price) return { ok: false, message: 'Блок <code>.product</code> или цена <code>.price</code> не найдены. Верни разметку из заготовки.' };
        const pcs = getComputedStyle(product);
        const issues = [];
        if (!__cq.rgb(pcs.backgroundColor, 31, 37, 80)) issues.push('У <code>.product</code> пока не тот фон. Нужен <code>#1f2550</code>.');
        if (pcs.borderTopWidth !== '2px' || pcs.borderTopStyle !== 'solid') issues.push('У <code>.product</code> нужна рамка <code>2px solid #8b7bff</code>.');
        else if (!__cq.rgb(pcs.borderTopColor, 139, 123, 255)) issues.push('Цвет рамки <code>.product</code> должен быть <code>#8b7bff</code>.');
        if (pcs.borderTopLeftRadius !== '20px') issues.push('Скругление <code>.product</code> должно быть <code>20px</code>.');
        if (pcs.paddingTop !== '24px' || pcs.paddingRight !== '24px' || pcs.paddingBottom !== '24px' || pcs.paddingLeft !== '24px') issues.push('Внутренний отступ <code>.product</code> должен быть <code>24px</code> со всех сторон.');
        if (pcs.textAlign !== 'center') issues.push('Текст внутри <code>.product</code> нужно выровнять по центру.');
        if (!__cq.rgb(getComputedStyle(price).color, 255, 209, 102)) issues.push('Цвет <code>.price</code> должен быть <code>#ffd166</code>.');
        if (getComputedStyle(price).fontSize !== '24px') issues.push('Размер шрифта <code>.price</code> должен быть <code>24px</code>.');
        if (getComputedStyle(price).fontWeight !== '700') issues.push('Жирность <code>.price</code> должна быть <code>700</code>.');
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Карточка товара оформлена! Ты применил сразу несколько CSS-свойств.' };
      }
    }
  ]
};

const PRO_BLOCK = {
  id: 'pro',
  name: 'Продвинутая практика',
  short: 'Практика',
  tabPrefix: '',
  icon: 'PRO',
  summary: [
    'Собираешь таблицы и формы',
    'Используешь сложные селекторы, Grid и позиционирование',
    'Пишешь циклы, функции и работаешь с DOM',
    'Делаешь мини-игры: кликер, викторину, крестики-нолики',
    'Создаёшь полезные приложения: пароли, команды, мемы и квест'
  ],
  finalText: 'Практика: HTML, CSS и JS в мини-играх, полезных приложениях и проектах.',
  tasks: [
    {
      kind: 'html',
      title: 'Таблица расписания',
      desc: `Таблицы состоят из строк ${inlineCode('<tr>')} и ячеек. Для заголовков столбцов используют ${inlineCode('<th>')}, для данных — ${inlineCode('<td>')}.`,
      goals: [
        `Создай таблицу ${inlineCode('<table>')} с тремя строками ${inlineCode('<tr>')}`,
        'В первой строке сделай минимум две непустые ячейки-заголовка <code>th</code>',
        'В двух следующих строках заполни минимум по две непустые ячейки <code>td</code>'
      ],
      theory: `<p>Таблица состоит из строк <code>tr</code>. Внутри строки находятся ячейки: <code>th</code> — заголовок, <code>td</code> — данные.</p><p>Обычно первая строка содержит заголовки столбцов, а следующие строки — значения.</p>${snippet('<table>\n  <tr>\n    <th>Заголовок 1</th>\n    <th>Заголовок 2</th>\n  </tr>\n  <tr>\n    <td>Значение 1</td>\n    <td>Значение 2</td>\n  </tr>\n</table>')}`,
      starter: '<!-- Собери таблицу из трёх строк -->\n',
      test: async () => {
        const table = document.querySelector('table');
        if (!table) return { ok: false, message: 'Таблицы пока нет. Создай <code>&lt;table&gt;</code> с тремя строками <code>&lt;tr&gt;</code>.' };
        const rows = Array.from(table.querySelectorAll('tr'));
        if (rows.length < 3) {
          const word = rows.length === 1 ? 'строка' : (rows.length >= 2 && rows.length <= 4 ? 'строки' : 'строк');
          return { ok: false, message: `В таблице пока ${rows.length} ${word}. Нужно минимум три строки.` };
        }
        const headers = Array.from(rows[0].querySelectorAll('th')).filter((cell) => __cq.norm(cell.textContent));
        if (headers.length < 2) {
          return { ok: false, message: 'В первой строке нужно минимум две непустые ячейки-заголовка <code>&lt;th&gt;</code>.' };
        }
        const dataRows = rows.slice(1).filter((row) => Array.from(row.querySelectorAll('td')).filter((cell) => __cq.norm(cell.textContent)).length >= 2);
        if (dataRows.length < 2) {
          return { ok: false, message: 'Нужно минимум две строки с данными: в каждой по две непустые ячейки <code>&lt;td&gt;</code>.' };
        }
        return { ok: true, message: 'Таблица готова: заголовки и данные на месте.' };
      }
    },
    {
      kind: 'html',
      title: 'Форма знакомства',
      desc: `Форма объединяет поля ввода. ${inlineCode('<label>')} подписывает поле, а совпадение ${inlineCode('for')} у подписи и ${inlineCode('id')} у поля связывает их.`,
      goals: [
        `Создай форму ${inlineCode('<form>')}`,
        `Добавь подпись «Твоё имя» с ${inlineCode('for="username"')} и поле ${inlineCode('<input id="username" type="text">')}`,
        `Добавь кнопку с ${inlineCode('type="button"')} и текстом «Поздороваться»`
      ],
      theory: `<p>Форма объединяет поля ввода. Подпись <code>label</code> связывают с полем через одинаковые значения <code>for</code> и <code>id</code>: так нажатие на подпись тоже активирует поле.</p><p>Атрибут <code>type</code> задаёт вид поля и кнопки. Для обычной кнопки, которая не отправляет форму, указывают <code>type="button"</code>.</p>${snippet('<form>\n  <label for="nickname">Никнейм</label>\n  <input id="nickname" type="text">\n  <button type="button">Отправить</button>\n</form>')}`,
      starter: '<!-- Собери форму из подписи, поля и кнопки -->\n',
      test: async () => {
        const form = document.querySelector('form');
        if (!form) return { ok: false, message: 'Формы пока нет. Создай элемент <code>&lt;form&gt;</code>.' };
        const issues = [];
        const label = form.querySelector('label[for="username"]');
        const input = form.querySelector('#username');
        const button = form.querySelector('button');
        if (!label) {
          issues.push('Нет подписи <code>&lt;label for="username"&gt;</code> внутри формы.');
        } else if (!__cq.norm(label.textContent).toLowerCase().replace(/ё/g, 'е').includes('твое имя')) {
          issues.push('Текст подписи должен быть «Твоё имя».');
        }
        if (!input) {
          issues.push('Нет поля <code>&lt;input id="username"&gt;</code> внутри формы.');
        } else if (String(input.getAttribute('type') || '').toLowerCase() !== 'text') {
          issues.push('У поля должен быть атрибут <code>type="text"</code>.');
        }
        if (!button) {
          issues.push('В форме нет кнопки <code>&lt;button&gt;</code>.');
        } else {
          if (String(button.getAttribute('type') || '').toLowerCase() !== 'button') {
            issues.push('Кнопке нужен атрибут <code>type="button"</code>.');
          }
          if (__cq.norm(button.textContent).toLowerCase() !== 'поздороваться') {
            issues.push('Текст кнопки должен быть «Поздороваться».');
          }
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Форма собрана! Подпись связана с полем, кнопка на месте.' };
      }
    },
    {
      kind: 'css',
      title: 'Зебра для списка',
      desc: `Псевдокласс ${inlineCode(':nth-child(even)')} выбирает каждый чётный элемент внутри родителя. Так делают «зебру» — чередование фона строк.`,
      goals: [`Сделай фон каждого чётного пункта списка ${inlineCode('.zebra')} цветом ${inlineCode('#1b2148')}`],
      theory: `<p>Псевдоклассы выбирают элементы по их состоянию или положению. <code>:nth-child(even)</code> срабатывает для 2-го, 4-го, 6-го… ребёнка, <code>:nth-child(odd)</code> — для 1-го, 3-го, 5-го…</p><p>Правило применяют к конкретному списку или таблице, чтобы не задеть остальные элементы.</p>${snippet('.list li:nth-child(even) {\n  background: #eef2ff;\n}')}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>Расписание на неделю</h1>\n<ul class="zebra">\n  <li>Понедельник</li>\n  <li>Вторник</li>\n  <li>Среда</li>\n  <li>Четверг</li>\n</ul>',
      extraCss: '.zebra { margin-top: 8px; }\n.zebra li { padding: 7px 10px; border-bottom: 1px solid rgba(255, 255, 255, .08); }',
      test: async () => {
        const items = Array.from(document.querySelectorAll('.zebra li'));
        if (items.length < 4) return { ok: false, message: 'В списке <code>.zebra</code> не хватает пунктов. Верни разметку из заготовки.' };
        const issues = [];
        items.forEach((item, index) => {
          const background = getComputedStyle(item).backgroundColor;
          if (index % 2 === 1) {
            if (!__cq.rgb(background, 27, 33, 72)) issues.push('Чётные пункты списка пока не окрашены в <code>#1b2148</code>.');
          } else if (__cq.rgb(background, 27, 33, 72)) {
            issues.push('Фон должен быть только у чётных пунктов. Проверь селектор <code>.zebra li:nth-child(even)</code>.');
          }
        });
        if (issues.length) return { ok: false, message: Array.from(new Set(issues)).join('<br>') };
        return { ok: true, message: 'Зебра работает: чётные пункты выделены цветом.' };
      }
    },
    {
      kind: 'css',
      title: 'Сетка карточек',
      desc: `CSS Grid раскладывает элементы по строкам и колонкам. ${inlineCode('display: grid')} включает сетку, ${inlineCode('grid-template-columns')} задаёт колонки, а ${inlineCode('gap')} — промежутки.`,
      goals: [
        `Сделай ${inlineCode('.grid')} сеткой: ${inlineCode('display: grid')}`,
        'Задай две колонки одинаковой ширины',
        `Добавь промежуток между карточками ${inlineCode('12px')}`
      ],
      theory: `<p>CSS Grid — это раскладка по строкам и колонкам. У сетки есть контейнер с ${inlineCode('display: grid')} и его прямые дети-ячейки.</p><p>${inlineCode('grid-template-columns')} задаёт колонки, ${inlineCode('gap')} — расстояние между ячейками и строками.</p>${snippet('.layout {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 16px;\n}')}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>Наши проекты</h1>\n<div class="grid">\n  <div class="tile">Игра</div>\n  <div class="tile">Сайт</div>\n  <div class="tile">Рисунок</div>\n  <div class="tile">Анимация</div>\n</div>',
      extraCss: '.tile { padding: 18px 12px; border-radius: 12px; background: #1b2148; border: 1px solid rgba(255, 255, 255, .1); color: #e7e6ff; text-align: center; font-weight: 700; }',
      test: async () => {
        const grid = document.querySelector('.grid');
        if (!grid) return { ok: false, message: 'Блок с классом <code>grid</code> не найден. Верни разметку из заготовки.' };
        const cs = getComputedStyle(grid);
        const issues = [];
        if (cs.display !== 'grid') issues.push('Блок <code>.grid</code> пока не сетка. Добавь <code>display: grid;</code>.');
        const columns = cs.gridTemplateColumns.split(/\s+/).filter(Boolean);
        if (columns.length !== 2) issues.push('Нужно ровно две колонки. Например, <code>grid-template-columns: 1fr 1fr;</code>.');
        if (cs.rowGap !== '12px' || cs.columnGap !== '12px') issues.push('Между карточками должен быть промежуток <code>12px</code> по вертикали и горизонтали.');
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Сетка работает: две колонки и промежуток 12px.' };
      }
    },
    {
      kind: 'css',
      title: 'Бейдж на карточке',
      desc: `${inlineCode('position: relative')} задаёт точку отсчёта для абсолютно позиционированных детей. ${inlineCode('position: absolute')} вынимает элемент из потока и размещает его по координатам ${inlineCode('top')}, ${inlineCode('right')}, ${inlineCode('bottom')}, ${inlineCode('left')}.`,
      goals: [
        `Сделай ${inlineCode('.product')} относительно позиционированным: ${inlineCode('position: relative')}`,
        `Поставь ${inlineCode('.badge')} в правый верхний угол карточки: ${inlineCode('position: absolute; top: 12px; right: 12px;')}`
      ],
      theory: `<p>Обычный поток элементов не позволяет свободно накладывать бейджи и подписи. Для этого используют позиционирование.</p><p>Родитель с <code>position: relative</code> становится системой координат. Ребёнок с <code>position: absolute</code> привязывается к ней через <code>top</code>, <code>right</code>, <code>bottom</code> и <code>left</code>.</p>${snippet('.wrapper {\n  position: relative;\n}\n\n.pin {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n}')}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<div class="product">\n  <span class="badge">Новинка</span>\n  <h1>Рюкзак для учёбы</h1>\n  <p>Удобный рюкзак для школы.</p>\n</div>',
      extraCss: '.product { padding: 24px; border: 1px solid rgba(255, 255, 255, .12); border-radius: 18px; background: #1b2148; }\n.badge { display: inline-block; padding: 4px 10px; border-radius: 999px; background: #ffd166; color: #14122b; font-size: 12px; font-weight: 800; }',
      test: async () => {
        const product = document.querySelector('.product');
        const badge = document.querySelector('.badge');
        if (!product || !badge) return { ok: false, message: 'Карточка <code>.product</code> или бейдж <code>.badge</code> не найдены. Верни разметку из заготовки.' };
        const productStyle = getComputedStyle(product);
        const badgeStyle = getComputedStyle(badge);
        const issues = [];
        if (productStyle.position !== 'relative') issues.push('Карточка <code>.product</code> должна быть <code>position: relative</code>.');
        if (badgeStyle.position !== 'absolute') issues.push('Бейдж <code>.badge</code> должен быть <code>position: absolute</code>.');
        if (badgeStyle.top !== '12px') issues.push('Бейдж должен отступать от верхнего края на <code>12px</code>: <code>top: 12px;</code>.');
        if (badgeStyle.right !== '12px') issues.push('Бейдж должен отступать от правого края на <code>12px</code>: <code>right: 12px;</code>.');
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Бейдж закреплён в правом верхнем углу карточки!' };
      }
    },
    {
      kind: 'js',
      title: 'Список из массива',
      desc: `Массив хранит значения по порядку. Перебрать его можно циклом или методом ${inlineCode('forEach')}, а новые элементы создать через ${inlineCode('document.createElement')} и добавить через ${inlineCode('appendChild')}.`,
      goals: [`Выведи каждый элемент массива ${inlineCode('games')} в список ${inlineCode('#games')} как отдельный ${inlineCode('<li>')}`],
      theory: `<p>Массив записывают в квадратных скобках: элементы идут по порядку и доступны по индексу. Метод <code>forEach</code> вызывает функцию для каждого элемента.</p><p><code>document.createElement('li')</code> создаёт новый элемент, <code>textContent</code> задаёт его текст, а <code>appendChild</code> добавляет его внутрь списка.</p>${snippet("const fruits = ['Яблоко', 'Груша'];\nfruits.forEach(function (fruit) {\n  const item = document.createElement('li');\n  item.textContent = fruit;\n  list.appendChild(item);\n});")}`,
      starter: "const games = ['Minecraft', 'Roblox', 'Terraria'];\nconst list = document.getElementById('games');\n// Перебери массив games и добавь каждый элемент в список как <li>\n",
      html: '<h1>Мои любимые игры</h1>\n<ul id="games"></ul>',
      test: async () => {
        const list = document.getElementById('games');
        if (!list) return { ok: false, message: 'Список <code>#games</code> не найден. Верни разметку из заготовки.' };
        const expected = ['Minecraft', 'Roblox', 'Terraria'];
        const items = Array.from(list.querySelectorAll('li')).map((item) => __cq.norm(item.textContent));
        const issues = [];
        if (items.length !== expected.length || expected.some((value, index) => items[index] !== value)) {
          issues.push('В списке должны быть элементы массива <code>games</code>: Minecraft, Roblox, Terraria — по одному <code>li</code> на каждый.');
        }
        if (!/\.forEach\s*\(|\bfor\s*\(|\bmap\s*\(/.test(window.__cqSource || '')) {
          issues.push('Нужно перебрать массив циклом или <code>forEach</code>, а не вставлять готовые пункты вручную.');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Массив перебран, все игры попали в список!' };
      }
    },
    {
      kind: 'js',
      title: 'Переключатель темы',
      desc: `Метод ${inlineCode('classList.toggle')} добавляет класс, если его нет, и удаляет, если он уже есть. Класс включает заранее подготовленные CSS-стили.`,
      goals: [`По клику на кнопку ${inlineCode('#toggle')} переключай у блока ${inlineCode('#panel')} класс ${inlineCode('active')}`],
      theory: `<p>У каждого элемента есть <code>classList</code> — список его классов. Методы <code>add</code>, <code>remove</code>, <code>toggle</code> и <code>contains</code> помогают менять классы из JavaScript.</p><p>В CSS заранее описывают состояние через класс, например <code>.panel.active</code>. Когда класс появляется, элемент получает особый стиль.</p>${snippet("button.addEventListener('click', function () {\n  box.classList.toggle('is-open');\n});")}`,
      starter: "const panel = document.getElementById('panel');\nconst toggle = document.getElementById('toggle');\n// По клику переключай у panel класс active\n",
      html: '<h1>Переключатель темы</h1>\n<div id="panel" class="panel">Нажми на кнопку, чтобы изменить тему блока.</div>\n<button id="toggle" type="button">Переключить тему</button>',
      extraCss: '.panel { padding: 22px; border-radius: 16px; background: #1b2148; color: #e7e6ff; border: 1px solid rgba(255, 255, 255, .12); transition: background .2s ease, color .2s ease, border-color .2s ease; }\n.panel.active { background: #8b7bff; color: #10122a; border-color: #b39dff; }',
      test: async () => {
        const panel = document.getElementById('panel');
        const toggle = document.getElementById('toggle');
        if (!panel || !toggle) return { ok: false, message: 'Блок <code>#panel</code> или кнопка <code>#toggle</code> не найдены. Верни разметку из заготовки.' };
        const issues = [];
        if (panel.classList.contains('active')) issues.push('Сначала у блока <code>#panel</code> не должно быть класса <code>active</code>.');
        toggle.click();
        await __cq.wait(260);
        if (!panel.classList.contains('active')) issues.push('После первого клика у <code>#panel</code> должен появиться класс <code>active</code>.');
        if (!__cq.rgb(getComputedStyle(panel).backgroundColor, 139, 123, 255)) issues.push('После включения фон блока должен стать <code>#8b7bff</code>.');
        toggle.click();
        await __cq.wait(260);
        if (panel.classList.contains('active')) issues.push('После второго клика класс <code>active</code> должен исчезнуть.');
        if (!__cq.rgb(getComputedStyle(panel).backgroundColor, 27, 33, 72)) issues.push('После выключения фон блока должен вернуться к <code>#1b2148</code>.');
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Переключатель работает: класс active добавляется и убирается.' };
      }
    },
    {
      kind: 'js',
      title: 'Калькулятор скидки',
      desc: 'Функция может принимать несколько параметров и возвращать результат. Условие внутри функции помогает обработать нулевую скидку.',
      goals: [
        `Создай функцию ${inlineCode('getFinalPrice(price, discount)')}`,
        'Она должна возвращать цену с учётом скидки в процентах',
        `Выведи в ${inlineCode('#out')} результат ${inlineCode('getFinalPrice(1000, 15)')}`
      ],
      theory: `<p>Функция может принимать несколько параметров. Внутри доступны все переданные значения, а <code>return</code> возвращает результат наружу.</p><p>Условие <code>if</code> внутри функции помогает обработать особый случай, например нулевую скидку.</p>${snippet("function addFee(amount, fee) {\n  if (fee === 0) {\n    return amount;\n  }\n  return amount + amount * fee / 100;\n}")}`,
      starter: "const out = document.getElementById('out');\n// Создай функцию getFinalPrice(price, discount)\n// Выведи в out результат getFinalPrice(1000, 15)\n",
      html: '<h1>Калькулятор скидки</h1>\n<p>Функция считает цену со скидкой.</p>\n<p id="out">Здесь появится результат</p>',
      extraCss: '#out { color: #ffd166; font-weight: 700; font-size: 22px; }',
      test: async () => {
        const out = document.getElementById('out');
        if (!out) return { ok: false, message: 'Элемент <code>#out</code> не найден. Верни разметку из заготовки.' };
        if (typeof getFinalPrice !== 'function') {
          return { ok: false, message: 'Функция с именем <code>getFinalPrice</code> не найдена. Создай её через <code>function getFinalPrice(price, discount) { ... }</code>.' };
        }
        const issues = [];
        try {
          const checks = [
            { price: 1000, discount: 15, expected: 850 },
            { price: 500, discount: 10, expected: 450 },
            { price: 200, discount: 0, expected: 200 }
          ];
          checks.forEach((item) => {
            const actual = Number(getFinalPrice(item.price, item.discount));
            if (actual !== item.expected) {
              issues.push(`<code>getFinalPrice(${item.price}, ${item.discount})</code> вернула ${__cq.esc(String(actual))}, а должна вернуть ${item.expected}.`);
            }
          });
        } catch (error) {
          issues.push('Вызов функции <code>getFinalPrice</code> завершился ошибкой: <code>' + __cq.esc(error && error.message ? error.message : String(error)) + '</code>.');
        }
        const outValue = Number(__cq.norm(out.textContent).replace(',', '.'));
        if (outValue !== 850) {
          issues.push(`В <code>#out</code> должно быть число 850. Сейчас: «${__cq.esc(__cq.norm(out.textContent) || 'пусто')}».`);
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Функция работает: 1000 со скидкой 15% дают 850.' };
      }
    },
    {
      kind: 'js',
      title: 'Список покупок',
      desc: 'Соедини несколько приёмов: прочитай значение поля, проверь его, создай новый элемент, добавь в список и очисти поле.',
      goals: [
        `По клику на ${inlineCode('#add')} добавляй текст из ${inlineCode('#item')} в список ${inlineCode('#list')} как новый ${inlineCode('<li>')}`,
        'Пустые строки и одни пробелы не добавляй, а после добавления очищай поле'
      ],
      theory: `<p>Значение поля ввода хранится в свойстве <code>value</code>. Метод <code>trim()</code> убирает пробелы в начале и конце строки — это помогает проверить, что поле не пустое.</p><p>Новый элемент создают через <code>document.createElement</code>, задают текст через <code>textContent</code> и добавляют внутрь контейнера через <code>appendChild</code>. После добавления поле очищают, присвоив <code>value</code> пустую строку.</p>${snippet("const value = input.value.trim();\nif (value !== '') {\n  const tag = document.createElement('span');\n  tag.textContent = value;\n  container.appendChild(tag);\n  input.value = '';\n}")}`,
      starter: "const input = document.getElementById('item');\nconst addBtn = document.getElementById('add');\nconst list = document.getElementById('list');\n// По клику добавляй текст из поля как новый li\n// Пустой ввод и пробелы не добавляй, после добавления очищай поле\n",
      html: '<h1>Список покупок</h1>\n<label for="item">Что купить?</label>\n<input id="item" type="text" placeholder="Например, хлеб">\n<button id="add" type="button">Добавить</button>\n<ul id="list" class="shopping"></ul>',
      extraCss: '#list { margin-top: 16px; }',
      test: async () => {
        const input = document.getElementById('item');
        const addBtn = document.getElementById('add');
        const list = document.getElementById('list');
        if (!input || !addBtn || !list) return { ok: false, message: 'Поле, кнопка или список не найдены. Верни разметку из заготовки.' };
        const issues = [];
        const count = () => list.querySelectorAll('li').length;
        const texts = () => Array.from(list.querySelectorAll('li')).map((li) => __cq.norm(li.textContent));
        addBtn.click();
        await __cq.wait(30);
        if (count() !== 0) issues.push('Пустой ввод не должен добавлять пункт.');
        input.value = '   ';
        addBtn.click();
        await __cq.wait(30);
        if (count() !== 0) issues.push('Одни пробелы не должны добавлять пункт.');
        input.value = 'Молоко';
        addBtn.click();
        await __cq.wait(30);
        if (count() !== 1 || texts()[0] !== 'Молоко') issues.push('После ввода «Молоко» в списке должен появиться один пункт «Молоко».');
        if (input.value !== '') issues.push('После добавления поле ввода нужно очистить.');
        input.value = 'Хлеб';
        addBtn.click();
        await __cq.wait(30);
        const lastTexts = texts();
        if (count() !== 2 || lastTexts[0] !== 'Молоко' || lastTexts[1] !== 'Хлеб') issues.push('В списке должны быть два пункта: «Молоко» и «Хлеб».');
        if (input.value !== '') issues.push('После второго добавления поле тоже нужно очистить.');
        if (issues.length) return { ok: false, message: Array.from(new Set(issues)).join('<br>') };
        return { ok: true, message: 'Список покупок работает: пустой ввод игнорируется, новые пункты добавляются.' };
      }
    },
    {
      kind: 'js',
      title: 'Мини-проект: викторина',
      desc: `Атрибуты ${inlineCode('data-*')} хранят дополнительные данные прямо в HTML. В JavaScript они доступны через ${inlineCode('dataset')}: например, ${inlineCode('data-correct')} превращается в ${inlineCode('dataset.correct')}.`,
      goals: [
        'Подключи обработчик клика к каждой кнопке <code>.answer</code>',
        `Если у нажатой кнопки ${inlineCode('data-correct="true"')} — выведи в ${inlineCode('#result')} «Верно!», иначе — «Неверно»`
      ],
      theory: `<p>Атрибуты <code>data-*</code> позволяют привязать к элементу собственные данные. Значение из <code>data-correct</code> в JavaScript читается как <code>element.dataset.correct</code> — это строка.</p><p>Метод <code>querySelectorAll</code> возвращает все подходящие элементы, а у <code>NodeList</code> есть <code>forEach</code>, чтобы каждому добавить обработчик события.</p>${snippet("buttons.forEach(function (button) {\n  button.addEventListener('click', function () {\n    // button.dataset... — данные конкретной кнопки\n  });\n});")}`,
      starter: "const buttons = document.querySelectorAll('.answer');\nconst result = document.getElementById('result');\n// Для каждой кнопки добавь обработчик клика\n// Проверь dataset.correct и выведи ответ в result\n",
      html: '<h1>Викторина</h1>\n<p>Столица Франции?</p>\n<div class="answers">\n  <button class="answer" type="button" data-correct="false">Берлин</button>\n  <button class="answer" type="button" data-correct="true">Париж</button>\n  <button class="answer" type="button" data-correct="false">Мадрид</button>\n</div>\n<p id="result">Выбери ответ</p>',
      extraCss: '.answers { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin: 14px 0; }\n.answers .answer { margin: 0; padding: 8px 14px; font-size: 14px; }\n#result { font-weight: 700; color: #ffd166; }',
      test: async () => {
        const buttons = Array.from(document.querySelectorAll('.answer'));
        const result = document.getElementById('result');
        if (buttons.length !== 3 || !result) return { ok: false, message: 'Кнопки викторины или строка результата не найдены. Верни разметку из заготовки.' };
        const issues = [];
        const word = () => __cq.norm(result.textContent).toLowerCase().replace(/[.!]+$/g, '').trim();
        buttons[0].click();
        await __cq.wait(30);
        if (word() !== 'неверно') issues.push('После нажатия «Берлин» должно появиться «Неверно».');
        buttons[1].click();
        await __cq.wait(30);
        if (word() !== 'верно') issues.push('После нажатия «Париж» должно появиться «Верно!».');
        buttons[2].click();
        await __cq.wait(30);
        if (word() !== 'неверно') issues.push('После нажатия «Мадрид» должно снова появиться «Неверно».');
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Викторина работает: правильные и неправильные ответы различаются.' };
      }
    }
  ]
};

const HTML_STEP2_TASKS = [
  {
    title: 'Семантическая страница',
    desc: `На старших страницах важно не только расположить блоки, но и объяснить браузеру их роль. Для этого используют семантические теги: ${inlineCode('<header>')}, ${inlineCode('<nav>')}, ${inlineCode('<main>')}, ${inlineCode('<section>')} и ${inlineCode('<footer>')}.`,
    goals: [
      `Создай ${inlineCode('<header>')} с заголовком ${inlineCode('<h1>Мой сайт</h1>')}`,
      `Добавь ${inlineCode('<nav>')} с двумя ссылками на ${inlineCode('#about')} и ${inlineCode('#contacts')}`,
      `В ${inlineCode('<main>')} размести два ${inlineCode('<section>')} с id ${inlineCode('about')} и ${inlineCode('contacts')}`,
      `Добавь ${inlineCode('<footer>')} с текстом «© 2026»`
    ],
    theory: `<p>Семантические теги — это те же контейнеры, но с понятным именем. Они подсказывают браузеру, поисковику и программам чтения с экрана, что находится в блоке.</p><p>${inlineCode('<header>')} — шапка страницы или раздела, ${inlineCode('<nav>')} — навигация, ${inlineCode('<main>')} — главное содержимое, ${inlineCode('<section>')} — смысловой раздел, ${inlineCode('<footer>')} — подвал.</p><p>Ссылки внутри страницы ведут на ${inlineCode('id')} элементов: ${inlineCode('href="#about"')} ищет элемент с ${inlineCode('id="about"')}.</p>${snippet('<header>\n  <h2>Название</h2>\n</header>\n<nav>\n  <a href="#info">О проекте</a>\n</nav>\n<main>\n  <section id="info">...</section>\n</main>\n<footer>Подпись</footer>')}`,
    starter: '<!-- Собери семантическую страницу: header, nav, main с двумя section и footer -->\n',
    test: async () => {
      const header = document.querySelector('header');
      const h1 = header ? header.querySelector('h1') : null;
      if (!header || !h1) return { ok: false, message: 'Нужна шапка <code>&lt;header&gt;</code> с заголовком <code>&lt;h1&gt;Мой сайт&lt;/h1&gt;</code>.' };
      if (__cq.norm(h1.textContent).toLowerCase() !== 'мой сайт') {
        return { ok: false, message: `Заголовок в шапке пока другой: «${__cq.esc(__cq.norm(h1.textContent) || 'пусто')}». Нужно: «Мой сайт».` };
      }
      const nav = document.querySelector('nav');
      const navLinks = nav ? Array.from(nav.querySelectorAll('a')) : [];
      const hrefs = navLinks.map((link) => link.getAttribute('href'));
      if (!nav || !hrefs.includes('#about') || !hrefs.includes('#contacts')) {
        return { ok: false, message: 'В <code>&lt;nav&gt;</code> нужны две ссылки с адресами <code>#about</code> и <code>#contacts</code>.' };
      }
      if (navLinks.some((link) => !__cq.norm(link.textContent))) {
        return { ok: false, message: 'У каждой ссылки в навигации должен быть видимый текст.' };
      }
      const main = document.querySelector('main');
      const about = main ? main.querySelector('section#about') : null;
      const contacts = main ? main.querySelector('section#contacts') : null;
      if (!main || !about || !contacts) {
        return { ok: false, message: 'В <code>&lt;main&gt;</code> должны быть два раздела: <code>#about</code> и <code>#contacts</code>.' };
      }
      const aboutText = __cq.norm(about.textContent);
      const contactsText = __cq.norm(contacts.textContent);
      if (!aboutText || !contactsText) {
        return { ok: false, message: 'Наполни оба раздела текстом: комментариев для проверки недостаточно.' };
      }
      const footer = document.querySelector('footer');
      if (!footer || !__cq.norm(footer.textContent).includes('2026')) {
        return { ok: false, message: 'Добавь <code>&lt;footer&gt;</code> с подписью, в которой есть «2026».' };
      }
      return { ok: true, message: 'Семантическая структура страницы готова!' };
    }
  },
  {
    title: 'Статья и цитата',
    desc: `Статья — самостоятельный материал. Внутри неё удобно выделять шапку с датой, цитату и источник. Для этого есть ${inlineCode('<article>')}, ${inlineCode('<time>')}, ${inlineCode('<blockquote>')} и ${inlineCode('<cite>')}.`,
    goals: [
      `Создай ${inlineCode('<article>')} с ${inlineCode('<header>')}, заголовком ${inlineCode('<h2>')} и датой ${inlineCode('<time datetime="2026-05-15">15 мая</time>')}`,
      `Добавь ${inlineCode('<blockquote cite="https://example.com/book">')} с текстом цитаты`,
      `В ${inlineCode('<footer>')} статьи добавь ${inlineCode('<cite>')} с названием источника`,
      `Добавь в статью хотя бы один абзац ${inlineCode('<p>')}`
    ],
    theory: `<p>${inlineCode('<article>')} — это цельный материал: новость, рассказ или карточка. Его можно отделить от остальной страницы, и он останется понятным.</p><p>Тег ${inlineCode('<time>')} хранит дату в машиночитаемом виде: человек видит «15 мая», а атрибут ${inlineCode('datetime="2026-05-15"')} сообщает точную дату.</p><p>${inlineCode('<blockquote>')} выделяет цитату, а ${inlineCode('<cite>')} — источник. Текст цитаты можно взять любой; важно показать структуру.</p>${snippet('<article>\n  <header>\n    <h2>Название статьи</h2>\n    <time datetime="2026-01-01">1 января</time>\n  </header>\n  <p>Текст статьи.</p>\n</article>')}`,
    starter: '<!-- Собери статью с датой, цитатой и источником -->\n',
    test: async () => {
      const article = document.querySelector('article');
      if (!article) return { ok: false, message: 'Нужна статья <code>&lt;article&gt;</code>.' };
      const header = article.querySelector('header');
      const title = header ? header.querySelector('h2') : null;
      if (!header || !title || !__cq.norm(title.textContent)) {
        return { ok: false, message: 'В статье должна быть шапка <code>&lt;header&gt;</code> с непустым заголовком <code>h2</code>.' };
      }
      const time = header.querySelector('time[datetime="2026-05-15"]');
      if (!time || !__cq.norm(time.textContent)) {
        return { ok: false, message: 'В шапке статьи нужна дата <code>&lt;time datetime="2026-05-15"&gt;15 мая&lt;/time&gt;</code>.' };
      }
      const quote = article.querySelector('blockquote[cite="https://example.com/book"]');
      if (!quote || !__cq.norm(quote.textContent)) {
        return { ok: false, message: 'Добавь цитату <code>&lt;blockquote cite="https://example.com/book"&gt;</code> с текстом.' };
      }
      const articleFooter = article.querySelector('footer');
      const source = articleFooter ? articleFooter.querySelector('cite') : null;
      if (!source || !__cq.norm(source.textContent)) {
        return { ok: false, message: 'В подвале статьи <code>&lt;footer&gt;</code> нужен источник <code>&lt;cite&gt;</code>.' };
      }
      if (!article.querySelector('p') || !__cq.norm(article.querySelector('p').textContent)) {
        return { ok: false, message: 'Добавь в статью хотя бы один абзац <code>&lt;p&gt;</code> с текстом.' };
      }
      return { ok: true, message: 'Статья с датой и цитатой собрана!' };
    }
  },
  {
    title: 'Оглавление и якоря',
    desc: `Когда страница длинная, вверху делают оглавление. Ссылки в нём ведут к разделам по ${inlineCode('id')}: ${inlineCode('href="#html"')} открывает элемент с ${inlineCode('id="html"')}.`,
    goals: [
      `Создай ${inlineCode('<nav>')} со списком ${inlineCode('<ul>')} из трёх ссылок: на ${inlineCode('#html')}, ${inlineCode('#css')} и ${inlineCode('#js')} с текстами «HTML», «CSS» и «JavaScript»`,
      `Размести три раздела ${inlineCode('<section>')} с id ${inlineCode('html')}, ${inlineCode('css')} и ${inlineCode('js')}`,
      `В каждом разделе должен быть заголовок ${inlineCode('<h2>')} с названием раздела`
    ],
    theory: `<p>Якорь — это элемент с ${inlineCode('id')}. Ссылка с # ведёт к нему без перезагрузки страницы. Это удобно для оглавлений и больших материалов.</p><p>Внутри ${inlineCode('<nav>')} ссылки обычно оформляют списком. Так оглавление удобнее читать и перебирать с клавиатуры.</p>${snippet('<nav>\n  <ul>\n    <li><a href="#start">Начало</a></li>\n    <li><a href="#end">Конец</a></li>\n  </ul>\n</nav>')}`,
    starter: '<!-- Сделай оглавление и три раздела с id -->\n',
    test: async () => {
      const list = document.querySelector('nav ul');
      const links = list ? Array.from(list.querySelectorAll('a')) : [];
      const hrefs = links.map((link) => link.getAttribute('href'));
      const linkTexts = links.map((link) => __cq.norm(link.textContent).toLowerCase());
      if (!list || !hrefs.includes('#html') || !hrefs.includes('#css') || !hrefs.includes('#js')) {
        return { ok: false, message: 'В <code>&lt;nav&gt;</code> нужен список с тремя ссылками на <code>#html</code>, <code>#css</code> и <code>#js</code>.' };
      }
      if (!['html', 'css', 'javascript'].every((name) => linkTexts.includes(name))) {
        return { ok: false, message: 'Тексты ссылок должны быть «HTML», «CSS» и «JavaScript».' };
      }
      const checks = [['html', 'HTML'], ['css', 'CSS'], ['js', 'JavaScript']];
      for (const [id, expected] of checks) {
        const section = document.querySelector(`section#${id}`);
        const heading = section ? section.querySelector('h2') : null;
        if (!section || !heading) {
          return { ok: false, message: `Нужен раздел <code>section#${id}</code> с заголовком <code>h2</code>.` };
        }
        if (__cq.norm(heading.textContent).toLowerCase() !== expected.toLowerCase()) {
          return { ok: false, message: `В разделе <code>#${id}</code> ожидается заголовок «${expected}».` };
        }
      }
      return { ok: true, message: 'Оглавление связано с разделами, якоря работают!' };
    }
  },
  {
    title: 'Таблица с итогом',
    desc: `У большой таблицы должны быть подпись и смысловые части. ${inlineCode('<thead>')} хранит заголовки, ${inlineCode('<tbody>')} — данные, ${inlineCode('<tfoot>')} — итог. Объединение ячеек делают атрибутом ${inlineCode('colspan')}.`,
    goals: [
      `Добавь к таблице ${inlineCode('<caption>Уроки вторника</caption>')}`,
      `Оформи строку заголовков как ${inlineCode('<thead>')} с тремя ячейками ${inlineCode('<th>')}`,
      `Оформи три строки данных в ${inlineCode('<tbody>')}, в каждой по три ${inlineCode('<td>')}`,
      `Добавь ${inlineCode('<tfoot>')} с одной ячейкой ${inlineCode('<td colspan="3">Всего: 3 урока</td>')}`
    ],
    theory: `<p>${inlineCode('<caption>')} — подпись таблицы, она объясняет, что в ней. ${inlineCode('<thead>')}, ${inlineCode('<tbody>')} и ${inlineCode('<tfoot>')} делят таблицу на смысловые части.</p><p>Атрибут ${inlineCode('colspan="3"')} растягивает одну ячейку на три столбца. Это удобно для итоговой строки.</p><p>Проверь, что все строки находятся внутри своих групп, а не висят прямо в ${inlineCode('<table>')}.</p>${snippet('<table>\n  <caption>Подпись</caption>\n  <thead>\n    <tr><th>Колонка 1</th><th>Колонка 2</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Значение</td><td>Значение</td></tr>\n  </tbody>\n</table>')}`,
    starter: `<table>\n  <tr>\n    <th>Урок</th>\n    <th>Кабинет</th>\n    <th>Учитель</th>\n  </tr>\n  <tr>\n    <td>Математика</td>\n    <td>201</td>\n    <td>Иванова</td>\n  </tr>\n</table>\n`,
    test: async () => {
      const table = document.querySelector('table');
      if (!table) return { ok: false, message: 'Таблица не найдена. Верни <code>&lt;table&gt;</code>.' };
      const caption = table.querySelector('caption');
      if (!caption || __cq.norm(caption.textContent).toLowerCase() !== 'уроки вторника') {
        return { ok: false, message: 'Добавь подпись <code>&lt;caption&gt;Уроки вторника&lt;/caption&gt;</code>.' };
      }
      const thead = table.querySelector('thead');
      const headers = thead ? Array.from(thead.querySelectorAll('th')) : [];
      if (!thead || headers.length < 3 || headers.some((th) => !__cq.norm(th.textContent))) {
        return { ok: false, message: 'В <code>&lt;thead&gt;</code> нужна строка с тремя непустыми <code>&lt;th&gt;</code>.' };
      }
      const tbody = table.querySelector('tbody');
      const rows = tbody ? Array.from(tbody.querySelectorAll('tr')) : [];
      if (!tbody || rows.length < 3) {
        return { ok: false, message: 'В <code>&lt;tbody&gt;</code> нужно минимум три строки данных.' };
      }
      const badRow = rows.find((row) => Array.from(row.querySelectorAll('td')).filter((cell) => __cq.norm(cell.textContent)).length < 3);
      if (badRow) {
        return { ok: false, message: 'В каждой строке <code>tbody</code> должно быть три непустые ячейки <code>td</code>.' };
      }
      const tfoot = table.querySelector('tfoot');
      const total = tfoot ? tfoot.querySelector('td[colspan="3"]') : null;
      if (!tfoot || !total || !__cq.norm(total.textContent).toLowerCase().includes('всего')) {
        return { ok: false, message: 'Добавь <code>&lt;tfoot&gt;</code> с ячейкой <code>td colspan="3"</code> и текстом «Всего: 3 урока».' };
      }
      if (table.children.length && Array.from(table.children).some((child) => child.tagName === 'TR')) {
        return { ok: false, message: 'Строки <code>tr</code> должны находиться внутри <code>thead</code>, <code>tbody</code> или <code>tfoot</code>, а не прямо в <code>table</code>.' };
      }
      return { ok: true, message: 'Таблица с подписью, группами и итогом готова!' };
    }
  },
  {
    title: 'Форма заявки',
    desc: `Форма собирает данные. Чтобы пользователь понимал, что вводить, каждому полю нужна подпись ${inlineCode('<label>')}, связанная с полем через ${inlineCode('for')} и ${inlineCode('id')}.`,
    goals: [
      `Создай ${inlineCode('<form>')} с ${inlineCode('<fieldset>')} и ${inlineCode('<legend>Заявка в клуб</legend>')}`,
      `Добавь ${inlineCode('<label for="name">Имя</label>')} и ${inlineCode('<input id="name" name="name" type="text" required>')}`,
      `Добавь ${inlineCode('<label for="email">Почта</label>')} и ${inlineCode('<input id="email" name="email" type="email" required>')}`,
      `Добавь ${inlineCode('<select id="grade" name="grade">')} с тремя ${inlineCode('<option>')} и кнопку ${inlineCode('<button type="submit">Отправить</button>')}`
    ],
    theory: `<p>${inlineCode('<label for="nick">')} и ${inlineCode('id="nick"')} связывают подпись и поле. Если они совпадают, клик по подписи ставит курсор в поле, а скринридер читает его название.</p><p>Тип поля подсказывает браузеру формат: ${inlineCode('type="email"')} проверит почту, ${inlineCode('type="number"')} — число. Атрибут ${inlineCode('required')} делает поле обязательным.</p><p>${inlineCode('<fieldset>')} и ${inlineCode('<legend>')} группируют связанные поля и дают группе название.</p>${snippet('<form>\n  <fieldset>\n    <legend>Контакты</legend>\n    <label for="nick">Ник</label>\n    <input id="nick" name="nick" type="text">\n    <button type="submit">Отправить</button>\n  </fieldset>\n</form>')}`,
    starter: `<form>\n  <!-- Добавь fieldset, legend, подписи, поля и кнопку -->\n</form>\n`,
    test: async () => {
      const form = document.querySelector('form');
      if (!form) return { ok: false, message: 'Нужна форма <code>&lt;form&gt;</code>.' };
      const fieldset = form.querySelector('fieldset');
      const legend = fieldset ? fieldset.querySelector('legend') : null;
      if (!fieldset || !legend || __cq.norm(legend.textContent).toLowerCase() !== 'заявка в клуб') {
        return { ok: false, message: 'Внутри формы нужен <code>&lt;fieldset&gt;</code> с <code>&lt;legend&gt;Заявка в клуб&lt;/legend&gt;</code>.' };
      }
      const nameLabel = form.querySelector('label[for="name"]');
      const nameInput = form.querySelector('input#name');
      if (!nameLabel || !nameInput || nameInput.getAttribute('type') !== 'text' || !nameInput.hasAttribute('required')) {
        return { ok: false, message: 'Добавь подпись <code>label[for="name"]</code> и обязательное поле <code>input#name</code> с типом text.' };
      }
      const emailLabel = form.querySelector('label[for="email"]');
      const emailInput = form.querySelector('input#email');
      if (!emailLabel || !emailInput || emailInput.getAttribute('type') !== 'email' || !emailInput.hasAttribute('required')) {
        return { ok: false, message: 'Добавь подпись <code>label[for="email"]</code> и обязательное поле <code>input#email</code> с типом email.' };
      }
      if (__cq.norm(nameLabel.textContent) !== 'Имя' || __cq.norm(emailLabel.textContent) !== 'Почта') {
        return { ok: false, message: 'Тексты подписей должны быть «Имя» и «Почта».' };
      }
      const select = form.querySelector('select#grade');
      const options = select ? Array.from(select.querySelectorAll('option')).filter((option) => __cq.norm(option.textContent)) : [];
      if (!select || options.length < 3) {
        return { ok: false, message: 'Добавь <code>&lt;select id="grade" name="grade"&gt;</code> с тремя непустыми вариантами.' };
      }
      const button = form.querySelector('button[type="submit"]');
      if (!button || !__cq.norm(button.textContent)) {
        return { ok: false, message: 'Добавь кнопку <code>&lt;button type="submit"&gt;Отправить&lt;/button&gt;</code>.' };
      }
      return { ok: true, message: 'Форма с подписями, полями и кнопкой собрана!' };
    }
  },
  {
    title: 'Картинка с подписью',
    desc: `Изображение несёт смысл, поэтому ему нужен ${inlineCode('alt')} — текст для тех, кто не видит картинку. Подпись оформляют через ${inlineCode('<figure>')} и ${inlineCode('<figcaption>')}.`,
    goals: [
      `Добавь изображению ${inlineCode('alt="Два круга"')}`,
      `Оберни изображение в ${inlineCode('<figure>')}`,
      `Добавь подпись ${inlineCode('<figcaption>Наша картинка</figcaption>')}`
    ],
    theory: `<p>${inlineCode('alt')} — это не подпись под картинкой, а её краткое описание. Если изображение декоративное, ${inlineCode('alt=""')} оставляют пустым, но для смыслового изображения описание обязательно.</p><p>${inlineCode('<figure>')} объединяет картинку и подпись, а ${inlineCode('<figcaption>')} показывает эту подпись. Это семантическая пара, как ${inlineCode('<table>')} и ${inlineCode('<caption>')}.</p><p>В заготовке картинка уже есть — тебе нужно сделать её доступной и подписанной.</p>${snippet('<figure>\n  <img src="..." alt="Краткое описание">\n  <figcaption>Подпись к картинке</figcaption>\n</figure>')}`,
    starter: `<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='160'%3E%3Crect width='260' height='160' rx='18' fill='%231b2148'/%3E%3Ccircle cx='86' cy='76' r='30' fill='%238b7bff'/%3E%3Ccircle cx='170' cy='76' r='30' fill='%2322d3ee'/%3E%3C/svg%3E">\n`,
    test: async () => {
      const figure = document.querySelector('figure');
      const image = figure ? figure.querySelector('img') : document.querySelector('img');
      if (!figure) return { ok: false, message: 'Оберни изображение в <code>&lt;figure&gt;</code>.' };
      if (!image) return { ok: false, message: 'Внутри <code>&lt;figure&gt;</code> не найдено изображение. Верни его из заготовки.' };
      const alt = __cq.norm(image.getAttribute('alt')).toLowerCase();
      if (alt !== 'два круга') {
        return { ok: false, message: 'У изображения должен быть <code>alt="Два круга"</code>.' };
      }
      const caption = figure.querySelector('figcaption');
      if (!caption || __cq.norm(caption.textContent).toLowerCase() !== 'наша картинка') {
        return { ok: false, message: 'Добавь <code>&lt;figcaption&gt;Наша картинка&lt;/figcaption&gt;</code>.' };
      }
      return { ok: true, message: 'Изображение получило описание и подпись!' };
    }
  },
  {
    title: 'Секреты и подсказки',
    desc: `Раскрывающиеся блоки помогают спрятать ответ до клика. Для них есть ${inlineCode('<details>')} и ${inlineCode('<summary>')}. Атрибут ${inlineCode('open')} открывает блок сразу.`,
    goals: [
      `Создай три блока ${inlineCode('<details>')}`,
      `В каждом блоке сделай ${inlineCode('<summary>')} с вопросом и ${inlineCode('<p>')} с ответом`,
      `Один из блоков должен быть открыт сразу с помощью атрибута ${inlineCode('open')}`
    ],
    theory: `<p>${inlineCode('<details>')} — контейнер, который умеет сворачиваться. ${inlineCode('<summary>')} — видимая строка-заголовок. Всё остальное содержимое скрыто, пока пользователь не нажмёт на заголовок.</p><p>Атрибут ${inlineCode('open')} делает блок раскрытым по умолчанию. Его удобно использовать для первого вопроса или важной подсказки.</p><p>Этот приём часто применяют в FAQ и подсказках: вопрос виден, ответ — по клику.</p>${snippet('<details>\n  <summary>Вопрос?</summary>\n  <p>Ответ.</p>\n</details>')}`,
    starter: '<!-- Добавь три блока details: вопрос в summary, ответ в p -->\n',
    test: async () => {
      const details = Array.from(document.querySelectorAll('details'));
      if (details.length < 3) return { ok: false, message: `Нужно три блока <code>&lt;details&gt;</code>, сейчас ${details.length}.` };
      const bad = details.find((item) => {
        const summary = item.querySelector('summary');
        const answer = item.querySelector('p');
        return !summary || !__cq.norm(summary.textContent) || !answer || !__cq.norm(answer.textContent);
      });
      if (bad) return { ok: false, message: 'В каждом <code>details</code> нужны непустые <code>summary</code> и <code>p</code>.' };
      if (!details.some((item) => item.hasAttribute('open'))) {
        return { ok: false, message: 'Добавь атрибут <code>open</code> хотя бы одному блоку <code>details</code>.' };
      }
      return { ok: true, message: 'FAQ из трёх раскрывающихся блоков готов!' };
    }
  },
  {
    title: 'План на неделю',
    desc: `Списки можно вкладывать друг в друга. Такой план показывает не только дни, но и дела внутри каждого дня.`,
    goals: [
      `Создай нумерованный список ${inlineCode('<ol>')} с тремя пунктами ${inlineCode('<li>')}`,
      `Внутри каждого пункта добавь вложенный маркированный список ${inlineCode('<ul>')} минимум с двумя ${inlineCode('<li>')}`
    ],
    theory: `<p>${inlineCode('<ol>')} нумерует пункты, ${inlineCode('<ul>')} просто ставит маркеры. Вложенный список всегда находится внутри родительского пункта ${inlineCode('<li>')}.</p><p>Вложенность работает как матрёшка: открыли пункт, внутри него открыли список, добавили пункты, закрыли список, закрыли пункт.</p>${snippet('<ol>\n  <li>Первый день\n    <ul>\n      <li>Дело 1</li>\n      <li>Дело 2</li>\n    </ul>\n  </li>\n</ol>')}`,
    starter: '<!-- Составь план на три дня с вложенными списками -->\n',
    test: async () => {
      const outer = document.querySelector('ol');
      const days = outer ? Array.from(outer.children).filter((child) => child.tagName === 'LI') : [];
      if (!outer || days.length !== 3) {
        return { ok: false, message: 'Нужен <code>&lt;ol&gt;</code> ровно с тремя прямыми пунктами <code>li</code>.' };
      }
      for (let i = 0; i < days.length; i += 1) {
        const nested = Array.from(days[i].children).find((child) => child.tagName === 'UL');
        const tasks = nested ? Array.from(nested.children).filter((child) => child.tagName === 'LI' && __cq.norm(child.textContent)) : [];
        if (!nested || tasks.length < 2) {
          return { ok: false, message: `В пункте ${i + 1} нужен вложенный <code>&lt;ul&gt;</code> минимум с двумя делами.` };
        }
      }
      return { ok: true, message: 'План на неделю с вложенными делами готов!' };
    }
  },
  {
    title: 'Доступная кнопка',
    desc: `Иногда кнопка содержит только иконку или символ. Тогда её смысл нужно передать словами через ${inlineCode('aria-label')}. А ссылка-пропуск помогает быстро перейти к содержанию.`,
    goals: [
      `Добавь ссылку ${inlineCode('<a class="skip-link" href="#content">К содержанию</a>')}`,
      `Создай ${inlineCode('<main id="content">')} с ${inlineCode('<section aria-labelledby="section-title">')} и заголовком ${inlineCode('<h2 id="section-title">Мой раздел</h2>')}`,
      `Добавь кнопку ${inlineCode('<button type="button" id="favorite" aria-label="Добавить в избранное">★</button>')}`
    ],
    theory: `<p>Программы чтения с экрана не видят картинку или символ. ${inlineCode('aria-label')} задаёт словесное имя для элемента, у которого нет понятного текста.</p><p>${inlineCode('aria-labelledby')} связывает раздел с другим элементом по ${inlineCode('id')}: название берётся из этого элемента.</p><p>Ссылка-пропуск в самом начале страницы помогает сразу перейти к ${inlineCode('<main>')} и пропустить повторяющуюся навигацию.</p>${snippet('<a href="#main">К содержанию</a>\n<main id="main">\n  <section aria-labelledby="title">\n    <h2 id="title">Раздел</h2>\n  </section>\n</main>')}`,
    starter: '<!-- Добавь ссылку к содержанию, main, section и доступную кнопку -->\n',
    test: async () => {
      const skip = document.querySelector('a.skip-link');
      if (!skip || skip.getAttribute('href') !== '#content' || !__cq.norm(skip.textContent).toLowerCase().includes('содержанию')) {
        return { ok: false, message: 'Добавь ссылку <code>&lt;a class="skip-link" href="#content"&gt;К содержанию&lt;/a&gt;</code>.' };
      }
      const main = document.querySelector('main#content');
      if (!main) return { ok: false, message: 'Нужен <code>&lt;main id="content"&gt;</code>.' };
      const section = main.querySelector('section[aria-labelledby]');
      if (!section) return { ok: false, message: 'Внутри <code>main</code> нужен <code>section</code> с атрибутом <code>aria-labelledby</code>.' };
      const labelId = section.getAttribute('aria-labelledby');
      const heading = document.getElementById(labelId);
      if (!heading || heading.tagName !== 'H2' || !__cq.norm(heading.textContent)) {
        return { ok: false, message: 'Атрибут <code>aria-labelledby</code> должен ссылаться на непустой <code>h2</code>.' };
      }
      const button = document.querySelector('button#favorite');
      if (!button || button.getAttribute('type') !== 'button' || !__cq.norm(button.getAttribute('aria-label')).toLowerCase().includes('избранное')) {
        return { ok: false, message: 'Добавь кнопку <code>button#favorite</code> с <code>aria-label="Добавить в избранное"</code>.' };
      }
      return { ok: true, message: 'Кнопка и ссылка теперь понятны программам чтения с экрана!' };
    }
  },
  {
    title: 'Мини-страница «Мой кружок»',
    desc: `Собери всё вместе: шапку, навигацию, содержание, таблицу и форму заявки. Это мини-проект по HTML.`,
    goals: [
      `В шапке оставь заголовок ${inlineCode('<h1>Мой кружок</h1>')}`,
      `Добавь в навигацию три ссылки на ${inlineCode('#about')}, ${inlineCode('#schedule')} и ${inlineCode('#join')}`,
      `В разделе ${inlineCode('#about')} напиши абзац о кружке`,
      `В ${inlineCode('#schedule')} добавь таблицу минимум с двумя строками, в каждой минимум две ячейки ${inlineCode('<td>')}`,
      `В ${inlineCode('#join')} добавь форму с полем ввода и кнопкой отправки`,
      `В подвале добавь короткую подпись`
    ],
    theory: `<p>Мини-страница — это не набор случайных тегов, а связная структура. Шапка задаёт тему, навигация помогает перейти к разделам, основная часть раскрывает содержание, а подвал завершает страницу.</p><p>В таблице расписания достаточно строк и ячеек; в форме заявки важны подпись, поле и кнопка. Проверь, что ссылки ведут на существующие ${inlineCode('id')}.</p><p>Не бойся добавлять свой текст и детали. Главное — сохранить структуру и смысл.</p>`,
    starter: `<header>\n  <h1>Мой кружок</h1>\n</header>\n<nav>\n  <!-- Добавь три ссылки -->\n</nav>\n<main>\n  <section id="about">\n    <!-- Расскажи о кружке -->\n  </section>\n  <section id="schedule">\n    <!-- Добавь таблицу -->\n  </section>\n  <section id="join">\n    <!-- Добавь форму -->\n  </section>\n</main>\n<footer>\n  <!-- Добавь подпись -->\n</footer>\n`,
    test: async () => {
      const header = document.querySelector('header');
      const h1 = header ? header.querySelector('h1') : null;
      if (!h1 || __cq.norm(h1.textContent).toLowerCase() !== 'мой кружок') {
        return { ok: false, message: 'В шапке нужен заголовок <code>&lt;h1&gt;Мой кружок&lt;/h1&gt;</code>.' };
      }
      const links = Array.from(document.querySelectorAll('nav a'));
      const hrefs = links.map((link) => link.getAttribute('href'));
      if (!['#about', '#schedule', '#join'].every((href) => hrefs.includes(href))) {
        return { ok: false, message: 'В навигации нужны ссылки на <code>#about</code>, <code>#schedule</code> и <code>#join</code>.' };
      }
      const about = document.querySelector('section#about');
      if (!about || !__cq.norm(about.textContent)) {
        return { ok: false, message: 'В разделе <code>#about</code> нужен текст о кружке.' };
      }
      const schedule = document.querySelector('section#schedule');
      const tableRows = schedule ? Array.from(schedule.querySelectorAll('table tr')) : [];
      if (!schedule || tableRows.length < 2) {
        return { ok: false, message: 'В разделе <code>#schedule</code> нужна таблица минимум с двумя строками.' };
      }
      const badRow = tableRows.find((row) => Array.from(row.querySelectorAll('td')).length < 2);
      if (badRow) {
        return { ok: false, message: 'В каждой строке таблицы нужно минимум две ячейки <code>td</code>.' };
      }
      const join = document.querySelector('section#join');
      const form = join ? join.querySelector('form') : null;
      const input = form ? form.querySelector('input') : null;
      const submit = form ? form.querySelector('button[type="submit"]') : null;
      if (!form || !input || !submit) {
        return { ok: false, message: 'В разделе <code>#join</code> нужна форма с полем ввода и кнопкой отправки.' };
      }
      const footer = document.querySelector('footer');
      if (!footer || !__cq.norm(footer.textContent)) {
        return { ok: false, message: 'Добавь в подвал короткую подпись.' };
      }
      return { ok: true, message: 'Мини-страница кружка собрана! Ты использовал семантику, таблицу и форму.' };
    }
  }
];

const JS_STEP2_TASKS = [
  {
    title: 'Приветствие по имени',
    desc: `Поля ввода хранят текст в свойстве ${inlineCode('value')}. Прочитай значение, убери лишние пробелы и покажи персональное приветствие.`,
    goals: [
      `По клику на ${inlineCode('#helloBtn')} читай значение ${inlineCode('#nameInput')}`,
      `Убирай лишние пробелы через ${inlineCode('trim()')}`,
      `Если имя пустое — выведи в ${inlineCode('#greeting')} текст «Введи имя»`,
      `Иначе выведи «Привет, ИМЯ!» — например, «Привет, Аня!»`
    ],
    theory: `<p>${inlineCode('input.value')} — это строка с текстом поля. Она может содержать пробелы в начале и в конце, поэтому перед проверкой полезно вызвать ${inlineCode('.trim()')}.</p><p>Условие ${inlineCode('if (name)')} сработает для непустой строки. Если имя есть, собери приветствие через шаблонную строку: ${inlineCode('`Привет, ${name}!`')}.</p><p>Обработчик клика подключают через ${inlineCode("addEventListener('click', ...)")}. Он должен читать поле в момент нажатия, а не один раз при загрузке.</p>${snippet("const input = document.getElementById('nick');\nconst button = document.getElementById('send');\nbutton.addEventListener('click', () => {\n  const nick = input.value.trim();\n  console.log(nick ? 'Привет, ' + nick : 'Введи имя');\n});")}`,
    starter: `const nameInput = document.getElementById('nameInput');
const helloBtn = document.getElementById('helloBtn');
const greeting = document.getElementById('greeting');

// 1. Прочитай nameInput.value и убери пробелы через trim().
// 2. Если имя пустое — выведи в greeting «Введи имя».
// 3. Иначе выведи «Привет, ИМЯ!».
`,
    html: `<h1>Знакомство</h1>
<label for="nameInput">Как тебя зовут?</label>
<input id="nameInput" type="text" placeholder="Имя">
<button id="helloBtn" type="button">Поздороваться</button>
<p id="greeting">Здесь появится приветствие.</p>`,
    test: async () => {
      const input = document.querySelector('#nameInput');
      const button = document.querySelector('#helloBtn');
      const greeting = document.querySelector('#greeting');
      if (!input || !button || !greeting) return { ok: false, message: 'Не найдены элементы задания. Верни разметку из заготовки.' };
      __cq.setValue('#nameInput', '  Аня  ');
      button.click();
      await __cq.wait(30);
      if (__cq.norm(greeting.textContent) !== 'Привет, Аня!') {
        return { ok: false, message: `После ввода «Аня» ожидается «Привет, Аня!», а сейчас «${__cq.esc(__cq.norm(greeting.textContent) || 'пусто')}».` };
      }
      __cq.setValue('#nameInput', '   ');
      button.click();
      await __cq.wait(30);
      if (__cq.norm(greeting.textContent) !== 'Введи имя') {
        return { ok: false, message: 'При пустом имени нужно вывести «Введи имя».' };
      }
      __cq.setValue('#nameInput', '  Петя ');
      button.click();
      await __cq.wait(30);
      if (__cq.norm(greeting.textContent) !== 'Привет, Петя!') {
        return { ok: false, message: 'Имя должно обрезаться по краям: для «  Петя » нужен текст «Привет, Петя!».' };
      }
      return { ok: true, message: 'Приветствие работает и аккуратно обрабатывает пробелы!' };
    }
  },
  {
    title: 'Звёздный рейтинг',
    desc: `Один и тот же обработчик можно повесить на группу кнопок. Найди все звёзды через ${inlineCode('querySelectorAll')}, перебери их и научи переключать класс ${inlineCode('active')}.`,
    goals: [
      `Каждой кнопке ${inlineCode('.star')} добавь обработчик клика`,
      `Клик переключает класс ${inlineCode('active')} именно у этой звезды`,
      `После каждого клика обновляй ${inlineCode('#starsCount')}: «Активных звёзд: N»`
    ],
    theory: `<p>${inlineCode('querySelectorAll')} возвращает коллекцию элементов. Её можно перебрать через ${inlineCode('forEach')}. Внутри обработчика ${inlineCode('button')} — это конкретная нажатая звезда.</p><p>Метод ${inlineCode('classList.toggle')} добавляет класс, если его нет, и убирает, если он есть. После этого полезно пересчитать активные звёзды: ${inlineCode("document.querySelectorAll('.star.active').length")}.</p>${snippet("const cards = document.querySelectorAll('.demo-card');\ncards.forEach((card) => {\n  card.addEventListener('click', () => {\n    card.classList.toggle('chosen');\n  });\n});")}`,
    extraCss: `.stars { display: flex; gap: 6px; justify-content: center; margin: 12px 0; }
.stars .star { width: 44px; height: 44px; margin: 0; padding: 0; display: grid; place-items: center; background: #171b36; color: #5b6193; border: 1px solid rgba(255,255,255,.12); border-radius: 12px; font-size: 24px; line-height: 1; box-shadow: none; }
.stars .star.active { color: #ffd166; border-color: #ffd166; background: rgba(255,209,102,.12); transform: scale(1.05); }`,
    starter: `const stars = document.querySelectorAll('.star');
const countText = document.getElementById('starsCount');

// Каждой звезде добавь обработчик клика.
// Он переключает класс active и обновляет текст «Активных звёзд: N».
`,
    html: `<h1>Оцени идею</h1>
<div class="stars" id="starBox">
  <button class="star" type="button">★</button>
  <button class="star" type="button">★</button>
  <button class="star" type="button">★</button>
  <button class="star" type="button">★</button>
  <button class="star" type="button">★</button>
</div>
<p id="starsCount">Активных звёзд: 0</p>`,
    test: async () => {
      const stars = Array.from(document.querySelectorAll('.star'));
      const count = document.querySelector('#starsCount');
      if (stars.length < 5 || !count) return { ok: false, message: 'Звёзды или счётчик не найдены. Верни разметку из заготовки.' };
      stars[0].click();
      await __cq.wait(20);
      if (!stars[0].classList.contains('active') || __cq.norm(count.textContent) !== 'Активных звёзд: 1') {
        return { ok: false, message: 'После клика по первой звезде она должна стать активной, а счётчик — «Активных звёзд: 1».' };
      }
      stars[2].click();
      stars[4].click();
      await __cq.wait(20);
      if (__cq.norm(count.textContent) !== 'Активных звёзд: 3') {
        return { ok: false, message: 'После трёх активных звёзд счётчик должен показывать 3.' };
      }
      stars[0].click();
      await __cq.wait(20);
      if (stars[0].classList.contains('active') || __cq.norm(count.textContent) !== 'Активных звёзд: 2') {
        return { ok: false, message: 'Повторный клик должен снимать класс active и уменьшать счётчик.' };
      }
      return { ok: true, message: 'Рейтинг переключает звёзды и считает активные!' };
    }
  },
  {
    title: 'Корзина с суммой',
    desc: `Массив может хранить не только строки, но и объекты. У каждого товара есть название и цена. Выведи товары в список и посчитай общую сумму.`,
    goals: [
      `Для каждого товара из массива ${inlineCode('items')} добавь в ${inlineCode('#cartList')} пункт ${inlineCode('<li>')} формата «Название — цена ₽»`,
      `Посчитай сумму всех цен и выведи в ${inlineCode('#cartTotal')}: «Итого: 95 ₽»`,
      `Для создания элементов используй ${inlineCode('document.createElement')} или безопасную сборку DOM`
    ],
    theory: `<p>Объект описывает один предмет: ${inlineCode("{ name: 'Ручка', price: 30 }")}. Массив объектов — это список таких предметов.</p><p>Чтобы получить сумму, заведи переменную ${inlineCode('let total = 0')} до цикла и прибавляй цену каждого товара. Итог выведи после цикла.</p><p>Если собираешь HTML через ${inlineCode('innerHTML')}, будь осторожен с пользовательским текстом. В этом задании данные уже даны, но привычка создавать элементы через ${inlineCode('createElement')} полезнее.</p>${snippet("const items = [{ name: 'Книга', price: 200 }];\nlet sum = 0;\nitems.forEach((item) => {\n  sum += item.price;\n});\nconsole.log('Сумма:', sum);")}`,
    starter: `const items = [
  { name: 'Тетрадь', price: 45 },
  { name: 'Ручка', price: 30 },
  { name: 'Ластик', price: 20 }
];
const list = document.getElementById('cartList');
const totalText = document.getElementById('cartTotal');

// Выведи каждый товар в li в формате: «Название — 45 ₽».
// Посчитай сумму и запиши: «Итого: 95 ₽».
`,
    html: `<h1>Корзина</h1>
<ul id="cartList"></ul>
<p id="cartTotal">Итого: 0 ₽</p>`,
    test: async () => {
      const list = document.querySelector('#cartList');
      const total = document.querySelector('#cartTotal');
      if (!list || !total) return { ok: false, message: 'Список или итог не найдены. Верни разметку из заготовки.' };
      const rows = Array.from(list.querySelectorAll('li'));
      if (rows.length !== 3) return { ok: false, message: `В списке должно быть 3 товара, сейчас ${rows.length}.` };
      const expected = ['Тетрадь — 45 ₽', 'Ручка — 30 ₽', 'Ластик — 20 ₽'];
      for (let i = 0; i < expected.length; i += 1) {
        if (__cq.norm(rows[i].textContent) !== expected[i]) {
          return { ok: false, message: `В${i + 1}-м пункте ожидается «${expected[i]}», а сейчас «${__cq.esc(__cq.norm(rows[i].textContent) || 'пусто')}».` };
        }
      }
      if (__cq.norm(total.textContent) !== 'Итого: 95 ₽') {
        return { ok: false, message: 'Внизу должна быть сумма: «Итого: 95 ₽».' };
      }
      return { ok: true, message: 'Корзина вывела товары и посчитала сумму!' };
    }
  },
  {
    title: 'Код-замок',
    desc: `Условие может не только показать текст, но и изменить оформление. Сделаем замок, который открывается по секретному коду и меняет класс.`,
    goals: [
      `По клику на ${inlineCode('#openBtn')} проверяй ${inlineCode("codeInput.value.trim()")}`,
      `Если код равен ${inlineCode("'2026'")} — добавь замку ${inlineCode('#lock')} класс ${inlineCode('open')}, замени символ на 🔓 и выведи «Доступ разрешён»`,
      `Иначе убери класс ${inlineCode('open')}, верни 🔒 и выведи «Неверный код»`
    ],
    theory: `<p>Сравнение строк чувствительно к лишним пробелам. ${inlineCode('trim()')} уберёт пробелы по краям, но не изменит цифры внутри.</p><p>${inlineCode('classList.add')} и ${inlineCode('classList.remove')} управляют классом, а ${inlineCode('textContent')} меняет видимый текст и символ замка.</p><p>Условие ${inlineCode("if (code === '2026')")} должно сравнивать строки. Если сравнивать число и строку через ${inlineCode('===')}, результат будет предсказуемее после ${inlineCode('Number')} или прямого сравнения строк.</p>${snippet("if (value === 'secret') {\n  box.classList.add('ok');\n} else {\n  box.classList.remove('ok');\n}")}`,
    extraCss: `.lock { width: 84px; height: 84px; margin: 10px auto; display: grid; place-items: center; font-size: 38px; background: #171b36; border: 1px solid rgba(255,255,255,.12); border-radius: 20px; }
.lock.open { background: rgba(52,211,153,.15); border-color: #34d399; box-shadow: 0 0 24px rgba(52,211,153,.3); }`,
    starter: `const codeInput = document.getElementById('codeInput');
const openBtn = document.getElementById('openBtn');
const lock = document.getElementById('lock');
const message = document.getElementById('lockMessage');

// По клику проверь codeInput.value.trim().
// Если код '2026' — добавь замку класс open, поставь символ 🔓 и текст «Доступ разрешён».
// Иначе убери класс open, верни 🔒 и текст «Неверный код».
`,
    html: `<h1>Секретный замок</h1>
<div id="lock" class="lock">🔒</div>
<label for="codeInput">Код</label>
<input id="codeInput" type="text" placeholder="Введи код">
<button id="openBtn" type="button">Открыть</button>
<p id="lockMessage">Введи код и нажми кнопку.</p>`,
    test: async () => {
      const lock = document.querySelector('#lock');
      const input = document.querySelector('#codeInput');
      const button = document.querySelector('#openBtn');
      const message = document.querySelector('#lockMessage');
      if (!lock || !input || !button || !message) return { ok: false, message: 'Элементы замка не найдены. Верни разметку из заготовки.' };
      __cq.setValue('#codeInput', '1111');
      button.click();
      await __cq.wait(20);
      if (__cq.norm(message.textContent) !== 'Неверный код' || lock.classList.contains('open') || !lock.textContent.includes('🔒')) {
        return { ok: false, message: 'Для неверного кода нужны текст «Неверный код», символ 🔒 и отсутствие класса open.' };
      }
      __cq.setValue('#codeInput', ' 2026 ');
      button.click();
      await __cq.wait(20);
      if (__cq.norm(message.textContent) !== 'Доступ разрешён' || !lock.classList.contains('open') || !lock.textContent.includes('🔓')) {
        return { ok: false, message: 'Для кода 2026 нужны текст «Доступ разрешён», символ 🔓 и класс open.' };
      }
      return { ok: true, message: 'Замок открывается по коду и меняет оформление!' };
    }
  },
  {
    title: 'Поиск по списку',
    desc: `Событие ${inlineCode('input')} срабатывает при каждом изменении поля. С его помощью можно фильтровать список: оставлять только подходящие строки.`,
    goals: [
      `Слушай событие ${inlineCode('input')} у поля ${inlineCode('#searchInput')}`,
      `Скрывай строки ${inlineCode('#bookList li')}, в тексте которых нет запроса. Сравнение — без учёта регистра`,
      `Показывай подходящие строки и обновляй ${inlineCode('#searchResult')}: «Найдено: N»`
    ],
    theory: `<p>${inlineCode("searchInput.addEventListener('input', ...)")} реагирует на ввод. Запрос можно привести к нижнему регистру через ${inlineCode('toLowerCase()')}, а затем искать его в названии книги.</p><p>У элемента есть свойство ${inlineCode('hidden')}: ${inlineCode('true')} скрывает его, ${inlineCode('false')} показывает. Также можно менять ${inlineCode('style.display')}.</p><p>${inlineCode('forEach')} удобно использовать, чтобы пройти по всем пунктам и посчитать видимые.</p>${snippet("input.addEventListener('input', () => {\n  const query = input.value.toLowerCase();\n  items.forEach((item) => {\n    item.hidden = !item.textContent.toLowerCase().includes(query);\n  });\n});")}`,
    starter: `const searchInput = document.getElementById('searchInput');
const books = document.querySelectorAll('#bookList li');
const result = document.getElementById('searchResult');

// При событии input ищи книги, в названии которых есть текст запроса.
// Сравнение не должно зависеть от регистра.
// Лишние книги скрывай, подходящие показывай.
// Обновляй: «Найдено: N».
`,
    html: `<h1>Поиск книг</h1>
<label for="searchInput">Название</label>
<input id="searchInput" type="search" placeholder="Например, принц">
<ul id="bookList">
  <li>Гарри Поттер</li>
  <li>Властелин колец</li>
  <li>Приключения Тома Сойера</li>
  <li>Маленький принц</li>
</ul>
<p id="searchResult">Найдено: 4</p>`,
    test: async () => {
      const list = document.querySelector('#bookList');
      const result = document.querySelector('#searchResult');
      if (!list || !result) return { ok: false, message: 'Список или результат поиска не найдены.' };
      const visibleItems = () => Array.from(list.querySelectorAll('li')).filter((item) => !item.hidden && getComputedStyle(item).display !== 'none');
      __cq.setValue('#searchInput', 'ПРИНЦ');
      await __cq.wait(30);
      if (visibleItems().length !== 1 || __cq.norm(result.textContent) !== 'Найдено: 1') {
        return { ok: false, message: 'По запросу «ПРИНЦ» должна остаться одна книга и текст «Найдено: 1».' };
      }
      __cq.setValue('#searchInput', '');
      await __cq.wait(30);
      if (visibleItems().length !== 4 || __cq.norm(result.textContent) !== 'Найдено: 4') {
        return { ok: false, message: 'При пустом запросе нужно снова показать все четыре книги.' };
      }
      __cq.setValue('#searchInput', 'нет такой книги');
      await __cq.wait(30);
      if (visibleItems().length !== 0 || __cq.norm(result.textContent) !== 'Найдено: 0') {
        return { ok: false, message: 'Если совпадений нет, должен остаться пустой список и «Найдено: 0».' };
      }
      return { ok: true, message: 'Поиск фильтрует книги без учёта регистра!' };
    }
  },
  {
    title: 'Средний балл',
    desc: `Функция может принимать значения и возвращать результат. Напиши небольшую функцию для среднего балла и покажи его с одним знаком после запятой.`,
    goals: [
      `Напиши функцию ${inlineCode('getAverage(a, b, c)')}, которая возвращает среднее арифметическое`,
      `По клику на ${inlineCode('#averageBtn')} читай три поля и переводи значения в числа через ${inlineCode('Number')}`,
      `Выведи в ${inlineCode('#averageResult')} строку «Средний балл: 4.7» — с одним знаком после точки`
    ],
    theory: `<p>Функция принимает аргументы и возвращает значение через ${inlineCode('return')}. Её результат можно сохранить в переменную.</p><p>${inlineCode('Number(value)')} превращает строку из поля в число. ${inlineCode('toFixed(1)')} возвращает строку с одним знаком после точки; для оценки 4 получится «4.0».</p><p>Проверь, что среднее считается по трём значениям, а не только по первым двум.</p>${snippet("function average(a, b) {\n  return (a + b) / 2;\n}\nconst value = Number(field.value);\nresult.textContent = value.toFixed(1);")}`,
    starter: `const averageBtn = document.getElementById('averageBtn');
const result = document.getElementById('averageResult');

// Напиши функцию getAverage(a, b, c).
// По клику прочитай поля mark1, mark2, mark3 и переведи их в числа.
// Выведи «Средний балл: 4.7».
`,
    html: `<h1>Средний балл</h1>
<label for="mark1">Оценка 1</label>
<input id="mark1" type="number" min="1" max="5" value="4">
<label for="mark2">Оценка 2</label>
<input id="mark2" type="number" min="1" max="5" value="5">
<label for="mark3">Оценка 3</label>
<input id="mark3" type="number" min="1" max="5" value="4">
<button id="averageBtn" type="button">Посчитать</button>
<p id="averageResult">Результат появится здесь.</p>`,
    test: async () => {
      const button = document.querySelector('#averageBtn');
      const result = document.querySelector('#averageResult');
      if (!button || !result) return { ok: false, message: 'Кнопка или поле результата не найдены.' };
      __cq.setValue('#mark1', '5');
      __cq.setValue('#mark2', '4');
      __cq.setValue('#mark3', '5');
      button.click();
      await __cq.wait(30);
      if (__cq.norm(result.textContent) !== 'Средний балл: 4.7') {
        return { ok: false, message: `Для 5, 4 и 5 ожидается «Средний балл: 4.7», а сейчас «${__cq.esc(__cq.norm(result.textContent) || 'пусто')}».` };
      }
      __cq.setValue('#mark1', '3');
      __cq.setValue('#mark2', '3');
      __cq.setValue('#mark3', '3');
      button.click();
      await __cq.wait(30);
      if (__cq.norm(result.textContent) !== 'Средний балл: 3.0') {
        return { ok: false, message: 'Для 3, 3 и 3 нужно вывести «Средний балл: 3.0» — важен один знак после точки.' };
      }
      return { ok: true, message: 'Функция считает средний балл и форматирует результат!' };
    }
  },
  {
    title: 'Колесо фортуны',
    desc: `Случайный выбор — частая задача в играх. ${inlineCode('Math.random()')} даёт число от 0 до 1, а ${inlineCode('Math.floor')} помогает получить индекс массива.`,
    goals: [
      `По клику на ${inlineCode('#wheelBtn')} выбери случайный элемент массива ${inlineCode('choices')}`,
      `Покажи выбор в ${inlineCode('#wheelChoice')} в формате «Сегодня: ...»`,
      `Не используй фиксированное значение — выбор должен быть случайным`
    ],
    theory: `<p>${inlineCode('Math.random()')} возвращает число от 0 включительно до 1 не включительно. Умножь его на ${inlineCode('choices.length')}, затем возьми ${inlineCode('Math.floor')} — получится целый индекс.</p><p>Последовательность ${inlineCode("choices[Math.floor(Math.random() * choices.length)]")} выбирает один элемент. Обработчик клика должен делать это заново при каждом нажатии.</p>${snippet("const items = ['a', 'b', 'c'];\nconst index = Math.floor(Math.random() * items.length);\nconsole.log(items[index]);")}`,
    starter: `const choices = ['пицца', 'кино', 'прогулка', 'настолки', 'мороженое'];
const wheelBtn = document.getElementById('wheelBtn');
const choiceText = document.getElementById('wheelChoice');

// По клику выбери случайный элемент массива.
// Покажи: «Сегодня: ...».
`,
    html: `<h1>Колесо фортуны</h1>
<p id="wheelChoice">Нажми кнопку и узнай, чем заняться.</p>
<button id="wheelBtn" type="button">Крутить</button>`,
    test: async () => {
      const button = document.querySelector('#wheelBtn');
      const output = document.querySelector('#wheelChoice');
      const options = ['пицца', 'кино', 'прогулка', 'настолки', 'мороженое'];
      if (!button || !output) return { ok: false, message: 'Кнопка или поле выбора не найдены.' };
      for (let i = 0; i < 4; i += 1) {
        button.click();
        await __cq.wait(15);
        const text = __cq.norm(output.textContent);
        const prefix = 'Сегодня: ';
        if (!text.startsWith(prefix) || !options.includes(text.slice(prefix.length))) {
          return { ok: false, message: 'Нужно вывести «Сегодня: ...» с одним из вариантов: пицца, кино, прогулка, настолки или мороженое.' };
        }
      }
      return { ok: true, message: 'Колесо выбирает случайный вариант при каждом клике!' };
    }
  },
  {
    title: 'Список дел с удалением',
    desc: `Теперь список умеет не только добавлять элементы, но и удалять их. Тебе понадобятся ${inlineCode('createElement')}, обработчики на кнопках и обновление счётчика.`,
    goals: [
      `По клику на ${inlineCode('#addTaskBtn')} добавь дело из ${inlineCode('#taskInput')}, если поле не пустое`,
      `Новый пункт ${inlineCode('<li>')} содержит текст дела и кнопку ${inlineCode('.remove')} с текстом ${inlineCode('×')}`,
      `Очищай поле после добавления и обновляй ${inlineCode('#taskCount')}: «Дел: N»`,
      `Кнопка ${inlineCode('.remove')} удаляет свой пункт и обновляет счётчик`
    ],
    theory: `<p>${inlineCode('document.createElement')} создаёт новый элемент. Его текст задают через ${inlineCode('textContent')}, затем элемент добавляют в список через ${inlineCode('append')}.</p><p>Если кнопка удаления создаётся вместе с пунктом, обработчик можно повесить сразу на неё. Удаление выполняет ${inlineCode('li.remove()')}.</p><p>Счётчик проще всего пересчитывать по фактическому количеству пунктов: ${inlineCode("list.children.length")}. Так он не разойдётся с интерфейсом.</p>${snippet("const item = document.createElement('li');\nitem.textContent = 'Новое дело';\nlist.append(item);")}`,
    starter: `const input = document.getElementById('taskInput');
const addButton = document.getElementById('addTaskBtn');
const list = document.getElementById('taskList');
const count = document.getElementById('taskCount');

// По клику добавь дело, если поле не пустое.
// Создай li с текстом дела и кнопкой class="remove".
// Очисти поле и обнови «Дел: N».
// Кнопка .remove должна удалять свой li и обновлять счётчик.
`,
    html: `<h1>Список дел</h1>
<label for="taskInput">Новое дело</label>
<input id="taskInput" type="text" placeholder="Например, погулять">
<button id="addTaskBtn" type="button">Добавить</button>
<ul id="taskList"></ul>
<p id="taskCount">Дел: 0</p>`,
    test: async () => {
      const input = document.querySelector('#taskInput');
      const addButton = document.querySelector('#addTaskBtn');
      const list = document.querySelector('#taskList');
      const count = document.querySelector('#taskCount');
      if (!input || !addButton || !list || !count) return { ok: false, message: 'Элементы списка не найдены. Верни разметку из заготовки.' };
      __cq.setValue('#taskInput', 'Сделать уроки');
      addButton.click();
      await __cq.wait(20);
      if (list.children.length !== 1 || __cq.norm(count.textContent) !== 'Дел: 1') {
        return { ok: false, message: 'После добавления «Сделать уроки» должен появиться один пункт и текст «Дел: 1».' };
      }
      if (__cq.norm(input.value) !== '') {
        return { ok: false, message: 'После добавления поле ввода нужно очистить.' };
      }
      __cq.setValue('#taskInput', 'Погулять');
      addButton.click();
      await __cq.wait(20);
      if (list.children.length !== 2 || __cq.norm(count.textContent) !== 'Дел: 2') {
        return { ok: false, message: 'Второе дело должно добавить второй пункт и обновить счётчик до 2.' };
      }
      const removeButton = list.querySelector('.remove');
      if (!removeButton || __cq.norm(removeButton.textContent) !== '×') {
        return { ok: false, message: 'В каждом пункте нужна кнопка <code>.remove</code> с текстом «×».' };
      }
      removeButton.click();
      await __cq.wait(20);
      if (list.children.length !== 1 || __cq.norm(count.textContent) !== 'Дел: 1') {
        return { ok: false, message: 'Кнопка × должна удалять пункт и обновлять счётчик до 1.' };
      }
      if (!__cq.norm(list.children[0].textContent).includes('Погулять')) {
        return { ok: false, message: 'Удаляться должен именно выбранный пункт.' };
      }
      __cq.setValue('#taskInput', '   ');
      addButton.click();
      await __cq.wait(20);
      if (list.children.length !== 1) {
        return { ok: false, message: 'Пустое дело добавлять нельзя.' };
      }
      return { ok: true, message: 'Список добавляет и удаляет дела, счётчик обновляется!' };
    }
  },
  {
    title: 'Таблица умножения',
    desc: `Цикл ${inlineCode('for')} повторяет действие нужное число раз. Соберём таблицу умножения для введённого числа.`,
    goals: [
      `По клику на ${inlineCode('#buildBtn')} прочитай число из ${inlineCode('#numberInput')}`,
      `Очисти ${inlineCode('#multList')} и добавь 10 пунктов: «3 × 1 = 3», …, «3 × 10 = 30»`,
      `Используй цикл ${inlineCode('for')} и символ ${inlineCode('×')}`
    ],
    theory: `<p>${inlineCode('for (let i = 1; i <= 10; i += 1)')} повторит тело цикла десять раз. На каждой итерации создавай новый ${inlineCode('<li>')}.</p><p>Перед новым построением список нужно очистить: ${inlineCode("list.innerHTML = ''")} или удалить старые элементы. Иначе строки будут накапливаться.</p><p>Число из поля переведи через ${inlineCode('Number')}, чтобы умножение работало как арифметика, а не как склейка строк.</p>${snippet("for (let i = 1; i <= 3; i += 1) {\n  const item = document.createElement('li');\n  item.textContent = '2 × ' + i + ' = ' + (2 * i);\n  list.append(item);\n}")}`,
    starter: `const numberInput = document.getElementById('numberInput');
const buildBtn = document.getElementById('buildBtn');
const multList = document.getElementById('multList');

// По клику прочитай число через Number(numberInput.value).
// Очисти список и добавь 10 li в формате «3 × 1 = 3».
`,
    html: `<h1>Таблица умножения</h1>
<label for="numberInput">Число от 1 до 9</label>
<input id="numberInput" type="number" min="1" max="9" value="3">
<button id="buildBtn" type="button">Построить</button>
<ul id="multList"></ul>`,
    test: async () => {
      const input = document.querySelector('#numberInput');
      const button = document.querySelector('#buildBtn');
      const list = document.querySelector('#multList');
      if (!input || !button || !list) return { ok: false, message: 'Поля таблицы умножения не найдены. Верни разметку из заготовки.' };
      __cq.setValue('#numberInput', '7');
      button.click();
      await __cq.wait(30);
      let rows = Array.from(list.querySelectorAll('li'));
      if (rows.length !== 10) return { ok: false, message: `Нужно 10 строк таблицы, сейчас ${rows.length}.` };
      if (__cq.norm(rows[0].textContent) !== '7 × 1 = 7' || __cq.norm(rows[9].textContent) !== '7 × 10 = 70') {
        return { ok: false, message: 'Формат строки должен быть «7 × 1 = 7», а последняя — «7 × 10 = 70».' };
      }
      __cq.setValue('#numberInput', '4');
      button.click();
      await __cq.wait(30);
      rows = Array.from(list.querySelectorAll('li'));
      if (rows.length !== 10 || __cq.norm(rows[0].textContent) !== '4 × 1 = 4' || __cq.norm(rows[9].textContent) !== '4 × 10 = 40') {
        return { ok: false, message: 'При повторном построении список нужно очистить и построить таблицу заново.' };
      }
      return { ok: true, message: 'Таблица умножения строится циклом и очищается перед новым запуском!' };
    }
  },
  {
    title: 'Мини-проект: космическая викторина',
    desc: `Собери викторину из двух вопросов. После ответа кнопки вопроса блокируются, выбранный вариант получает класс, а счётчик считает правильные ответы.`,
    goals: [
      `Для каждого вопроса ${inlineCode('.question')} обработай клики по кнопкам ${inlineCode('.answer')}`,
      `После ответа отключи все кнопки этого вопроса и добавь выбранной ${inlineCode('correct')} или ${inlineCode('wrong')}`,
      `Если у кнопки ${inlineCode('data-correct="true"')}, увеличь счёт и обнови ${inlineCode('#quizScore')}`,
      `Когда отвечено на оба вопроса, выведи в ${inlineCode('#quizFinal')}: «Викторина завершена: N из 2»`,
      `Повторный клик по уже отвеченному вопросу не должен менять счёт`
    ],
    theory: `<p>Викторина — это несколько независимых групп кнопок. Для каждой группы нужен свой признак «уже отвечено», чтобы нельзя было выбрать два варианта.</p><p>Атрибут ${inlineCode('data-correct="true"')} доступен через ${inlineCode("button.dataset.correct")}. Классы ${inlineCode('correct')} и ${inlineCode('wrong')} показывают результат, а ${inlineCode('button.disabled = true')} блокирует остальные кнопки группы.</p><p>Общий счёт храни в переменной. После каждого ответа обновляй текст счёта, а когда все группы закрыты — выводи финальный результат.</p>${snippet("const buttons = question.querySelectorAll('.answer');\nbuttons.forEach((button) => {\n  button.addEventListener('click', () => {\n    button.classList.add('chosen');\n  });\n});")}`,
    extraCss: `.question { margin: 12px 0; padding: 12px; border: 1px solid rgba(255,255,255,.1); border-radius: 12px; background: rgba(255,255,255,.025); }
.question p { margin-bottom: 8px; font-weight: 700; }
.question .answer { display: inline-block; margin: 4px 6px 0 0; padding: 8px 14px; background: #222a58; color: #ffffff; border-radius: 10px; box-shadow: none; font-size: 14px; }
.question .answer.correct { background: #34d399; color: #062a1a; }
.question .answer.wrong { background: #fb7185; color: #2b0710; }
.question .answer:disabled { opacity: .8; cursor: default; transform: none; }`,
    starter: `let score = 0;
const scoreText = document.getElementById('quizScore');
const finalText = document.getElementById('quizFinal');
const questions = document.querySelectorAll('.question');

// Для каждого вопроса найди все .answer и добавь обработчик клика.
// После ответа:
//  - если вопрос уже отвечен — ничего не делай;
//  - отключи все кнопки этого вопроса;
//  - выбранной кнопке добавь класс correct или wrong;
//  - если ответ верный (data-correct="true") — увеличь score;
//  - обнови счёт.
// Когда все вопросы отвечены, покажи «Викторина завершена: N из 2».
`,
    html: `<h1>Космическая викторина</h1>
<div class="question" data-question="1">
  <p>1. Какая планета ближе всего к Солнцу?</p>
  <button class="answer" type="button" data-correct="false">Венера</button>
  <button class="answer" type="button" data-correct="true">Меркурий</button>
  <button class="answer" type="button" data-correct="false">Марс</button>
</div>
<div class="question" data-question="2">
  <p>2. Сколько планет в Солнечной системе?</p>
  <button class="answer" type="button" data-correct="false">7</button>
  <button class="answer" type="button" data-correct="true">8</button>
  <button class="answer" type="button" data-correct="false">9</button>
</div>
<p id="quizScore">Правильных ответов: 0</p>
<p id="quizFinal">Ответь на оба вопроса.</p>`,
    test: async () => {
      const score = document.querySelector('#quizScore');
      const final = document.querySelector('#quizFinal');
      const q1 = document.querySelector('.question[data-question="1"]');
      const q2 = document.querySelector('.question[data-question="2"]');
      if (!score || !final || !q1 || !q2) return { ok: false, message: 'Элементы викторины не найдены. Верни разметку из заготовки.' };
      const q1Wrong = q1.querySelector('.answer[data-correct="false"]');
      const q2Correct = q2.querySelector('.answer[data-correct="true"]');
      if (!q1Wrong || !q2Correct) return { ok: false, message: 'Кнопки ответов не найдены.' };
      q1Wrong.click();
      await __cq.wait(30);
      if (!q1Wrong.classList.contains('wrong')) return { ok: false, message: 'Неверный ответ должен получить класс wrong.' };
      if (Array.from(q1.querySelectorAll('.answer')).some((button) => !button.disabled)) {
        return { ok: false, message: 'После ответа все кнопки этого вопроса должны стать disabled.' };
      }
      if (__cq.norm(score.textContent) !== 'Правильных ответов: 0') {
        return { ok: false, message: 'Неверный ответ не должен увеличивать счёт.' };
      }
      q2Correct.click();
      await __cq.wait(30);
      if (!q2Correct.classList.contains('correct')) return { ok: false, message: 'Верный ответ должен получить класс correct.' };
      if (__cq.norm(score.textContent) !== 'Правильных ответов: 1') {
        return { ok: false, message: 'После одного верного ответа счёт должен быть «Правильных ответов: 1».' };
      }
      if (__cq.norm(final.textContent) !== 'Викторина завершена: 1 из 2') {
        return { ok: false, message: 'После ответов на оба вопроса нужен текст «Викторина завершена: 1 из 2».' };
      }
      const q1Correct = q1.querySelector('.answer[data-correct="true"]');
      q1Correct.click();
      await __cq.wait(20);
      if (__cq.norm(score.textContent) !== 'Правильных ответов: 1') {
        return { ok: false, message: 'Повторный клик по уже отвеченному вопросу не должен менять счёт.' };
      }
      return { ok: true, message: 'Викторина блокирует вопросы, считает очки и показывает результат!' };
    }
  }
];

const CSS_STEP2_TASKS = [
  {
    title: 'Зебра таблицы',
    desc: `Псевдоклассы выбирают элементы по позиции в группе. ${inlineCode(':nth-child(even)')} берёт чётные элементы, а ${inlineCode(':last-child')} — последний. Сделаем таблицу удобнее для чтения.`,
    goals: [
      `Чётным строкам ${inlineCode('tbody tr')} задай фон ${inlineCode('#1b2148')} через ${inlineCode(':nth-child(even)')}`,
      `Последней строке ${inlineCode('tbody tr:last-child')} задай цвет текста ${inlineCode('#ffd166')}`
    ],
    theory: `<p>${inlineCode(':nth-child(1)')} — первый элемент среди братьев, ${inlineCode(':nth-child(even)')} — все чётные, ${inlineCode(':nth-child(2n + 1)')} — нечётные. Счёт начинается с единицы.</p><p>Псевдокласс можно комбинировать с селектором: ${inlineCode('tbody tr:nth-child(even)')} выберет только чётные строки внутри ${inlineCode('tbody')}.</p><p>${inlineCode(':last-child')} удобен для последнего пункта списка или строки. Не забывай, что цвет текста наследуется, а фон — нет.</p>${snippet('.menu li:nth-child(even) {\n  background: #203a6b;\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Успеваемость</h1>
<table class="zebra">
  <thead>
    <tr><th>Ученик</th><th>Балл</th></tr>
  </thead>
  <tbody>
    <tr><td>Аня</td><td>5</td></tr>
    <tr><td>Боря</td><td>4</td></tr>
    <tr><td>Вера</td><td>5</td></tr>
    <tr><td>Гоша</td><td>3</td></tr>
    <tr><td>Даша</td><td>4</td></tr>
  </tbody>
</table>`,
    test: async () => {
      const rows = Array.from(document.querySelectorAll('.zebra tbody tr'));
      if (rows.length < 5) return { ok: false, message: 'Строки таблицы не найдены. Верни разметку из заготовки.' };
      const even = rows.filter((_, index) => index % 2 === 1);
      if (!even.every((row) => __cq.rgb(getComputedStyle(row).backgroundColor, 27, 33, 72))) {
        return { ok: false, message: 'Фон чётных строк должен быть <code>#1b2148</code>. Используй <code>tbody tr:nth-child(even)</code>.' };
      }
      if (__cq.rgb(getComputedStyle(rows[0]).backgroundColor, 27, 33, 72)) {
        return { ok: false, message: 'Фон должен быть только у чётных строк, а не у всех подряд.' };
      }
      if (!__cq.rgb(getComputedStyle(rows[rows.length - 1]).color, 255, 209, 102)) {
        return { ok: false, message: 'Последняя строка должна получить цвет текста <code>#ffd166</code> через <code>:last-child</code>.' };
      }
      return { ok: true, message: 'Таблица-зебра готова, последняя строка выделена!' };
    }
  },
  {
    title: 'Hover и transition',
    desc: `Сайт кажется живым, когда реагирует на курсор. За состояние при наведении отвечает ${inlineCode(':hover')}, а плавность даёт ${inlineCode('transition')}.`,
    goals: [
      `Для ${inlineCode('.magic-btn')} задай фон ${inlineCode('#8b7bff')}, цвет текста ${inlineCode('#0b0f22')}, ${inlineCode('padding: 14px 26px')}, ${inlineCode('border-radius: 16px')} и ${inlineCode('transition: transform .25s ease, background-color .25s ease')}`,
      `Для ${inlineCode('.magic-btn:hover')} задай ${inlineCode('transform: translateY(-4px)')} и фон ${inlineCode('#22d3ee')}`
    ],
    theory: `<p>Псевдокласс ${inlineCode(':hover')} работает, пока курсор находится над элементом. Правило ${inlineCode('.magic-btn:hover')} действует только в этом состоянии.</p><p>${inlineCode('transition')} указывает, какие свойства менять плавно, сколько времени длится переход и с какой скоростью. Например, ${inlineCode('transition: transform .25s ease')}.</p><p>${inlineCode('transform')} не меняет место элемента в потоке, но визуально двигает его. ${inlineCode('translateY(-4px)')} поднимает кнопку вверх. Не забудь про ${inlineCode(':focus-visible')} для пользователей клавиатуры.</p>${snippet('.demo-btn {\n  transition: transform .2s ease, background-color .2s ease;\n}\n.demo-btn:hover {\n  transform: translateY(-3px);\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Волшебная кнопка</h1>
<button class="magic-btn" type="button">Нажми меня</button>
<p class="hint-text">Наведи курсор и посмотри на эффект.</p>`,
    test: async () => {
      const button = document.querySelector('.magic-btn');
      if (!button) return { ok: false, message: 'Кнопка не найдена. Верни разметку из заготовки.' };
      const cs = getComputedStyle(button);
      if (!__cq.rgb(cs.backgroundColor, 139, 123, 255)) return { ok: false, message: 'Фон <code>.magic-btn</code> должен быть <code>#8b7bff</code>.' };
      if (!__cq.rgb(cs.color, 11, 15, 34)) return { ok: false, message: 'Цвет текста <code>.magic-btn</code> должен быть <code>#0b0f22</code>.' };
      if (cs.paddingTop !== '14px' || cs.paddingLeft !== '26px') return { ok: false, message: 'Для кнопки нужны отступы <code>padding: 14px 26px</code>.' };
      if (cs.borderTopLeftRadius !== '16px') return { ok: false, message: 'Скругление кнопки должно быть <code>16px</code>.' };
      if (!/transform/.test(cs.transitionProperty) || !/background-color/.test(cs.transitionProperty) || !/0\.25s/.test(cs.transitionDuration)) {
        return { ok: false, message: 'Добавь <code>transition: transform .25s ease, background-color .25s ease</code>.' };
      }
      const rules = __cq.rules();
      const hover = rules.find((rule) => rule.selector === '.magic-btn:hover');
      if (!hover || !/translateY\(-4px\)/.test(hover.style) || !/(?:#22d3ee|rgb\(34,\s*211,\s*238\))/i.test(hover.style)) {
        return { ok: false, message: 'В правиле <code>.magic-btn:hover</code> нужны <code>translateY(-4px)</code> и фон <code>#22d3ee</code>.' };
      }
      return { ok: true, message: 'Кнопка плавно поднимается и меняет цвет при наведении!' };
    }
  },
  {
    title: 'CSS-переменные',
    desc: `CSS-переменные хранят повторяющиеся значения. Объяви их в ${inlineCode(':root')} и используй через ${inlineCode('var(--name)')}, чтобы менять тему в одном месте.`,
    goals: [
      `В ${inlineCode(':root')} объяви ${inlineCode('--accent: #ffd166')} и ${inlineCode('--panel: #20294f')}`,
      `Для ${inlineCode('.theme-card')} задай фон ${inlineCode('var(--panel)')} и рамку ${inlineCode('1px solid var(--accent)')}`,
      `Для ${inlineCode('.price')} задай цвет ${inlineCode('var(--accent)')}`,
      `Для ${inlineCode('.badge')} задай фон ${inlineCode('var(--accent)')}, цвет ${inlineCode('#20294f')} и скругление ${inlineCode('999px')}`
    ],
    theory: `<p>Своя переменная начинается с двух дефисов: ${inlineCode('--accent')}. Значение задают в правиле, чаще всего в ${inlineCode(':root')} — это корень документа.</p><p>Использование выглядит так: ${inlineCode('color: var(--accent);')}. Если завтра понадобится другой акцент, достаточно изменить одну переменную.</p><p>Переменные участвуют в наследовании и каскаде. Их можно переопределить внутри конкретного компонента, не меняя всю страницу.</p>${snippet(':root {\n  --brand: #ff9f1c;\n}\n.panel {\n  border: 1px solid var(--brand);\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Витрина</h1>
<div class="theme-card">
  <span class="badge">Хит</span>
  <h2>Набор художника</h2>
  <p class="price">1 200 ₽</p>
</div>`,
    test: async () => {
      const card = document.querySelector('.theme-card');
      const price = document.querySelector('.price');
      const badge = document.querySelector('.badge');
      if (!card || !price || !badge) return { ok: false, message: 'Элементы карточки не найдены. Верни разметку из заготовки.' };
      const rules = __cq.rules();
      const rootRule = rules.find((rule) => rule.selector === ':root' && /--accent/.test(rule.style) && /--panel/.test(rule.style));
      if (!rootRule) return { ok: false, message: 'Объяви <code>--accent</code> и <code>--panel</code> в правиле <code>:root</code>.' };
      if (!/var\(--panel/i.test(card.getAttribute('style') || '') && !rules.some((rule) => rule.selector === '.theme-card' && /var\(--panel/i.test(rule.style))) {
        return { ok: false, message: 'Фон <code>.theme-card</code> нужно задать через <code>var(--panel)</code>.' };
      }
      if (!__cq.rgb(getComputedStyle(card).backgroundColor, 32, 41, 79)) {
        return { ok: false, message: 'Фон карточки должен получиться <code>#20294f</code> из переменной <code>--panel</code>.' };
      }
      if (!__cq.rgb(getComputedStyle(card).borderTopColor, 255, 209, 102)) {
        return { ok: false, message: 'Рамка карточки должна быть цветом <code>var(--accent)</code>.' };
      }
      const priceRule = rules.find((rule) => rule.selector === '.price');
      if (!priceRule || !/var\(--accent/i.test(priceRule.style)) {
        return { ok: false, message: 'Цвет <code>.price</code> должен задаваться через <code>var(--accent)</code>.' };
      }
      if (!__cq.rgb(getComputedStyle(price).color, 255, 209, 102)) {
        return { ok: false, message: 'Цена должна стать цветом <code>#ffd166</code>.' };
      }
      if (!__cq.rgb(getComputedStyle(badge).backgroundColor, 255, 209, 102) || getComputedStyle(badge).borderTopLeftRadius !== '999px') {
        return { ok: false, message: 'У <code>.badge</code> нужен фон <code>var(--accent)</code> и скругление <code>999px</code>.' };
      }
      return { ok: true, message: 'Цвета темы управляются переменными в :root!' };
    }
  },
  {
    title: 'Псевдоэлементы',
    desc: `Псевдоэлементы ${inlineCode('::before')} и ${inlineCode('::after')} добавляют содержимое до или после элемента без новых тегов в HTML.`,
    goals: [
      `Для ${inlineCode('.award')} задай фон ${inlineCode('#1b2148')}, внутренний отступ ${inlineCode('16px')} и скругление ${inlineCode('14px')}`,
      `Для ${inlineCode('.award::before')} задай ${inlineCode('content: "★ "')} и цвет ${inlineCode('#ffd166')}`,
      `Для ${inlineCode('.award::after')} задай ${inlineCode('content: " ✨"')} и цвет ${inlineCode('#22d3ee')}`
    ],
    theory: `<p>Псевдоэлемент создаёт часть элемента, которой нет в разметке. Обязательное свойство — ${inlineCode('content')}: без него псевдоэлемент не появится.</p><p>${inlineCode('::before')} вставляется в начало элемента, ${inlineCode('::after')} — в конец. Это удобно для декоративных звёзд, стрелок и разделителей.</p><p>Не путай псевдокласс ${inlineCode(':hover')} (состояние) и псевдоэлемент ${inlineCode('::before')} (новая часть элемента).</p>${snippet('.note::before {\n  content: "→ ";\n  color: #ffd166;\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Награда</h1>
<div class="award">Лучший проект недели</div>`,
    test: async () => {
      const award = document.querySelector('.award');
      if (!award) return { ok: false, message: 'Элемент награды не найден. Верни разметку из заготовки.' };
      const cs = getComputedStyle(award);
      if (!__cq.rgb(cs.backgroundColor, 27, 33, 72)) return { ok: false, message: 'Фон <code>.award</code> должен быть <code>#1b2148</code>.' };
      if (cs.paddingTop !== '16px' || cs.borderTopLeftRadius !== '14px') return { ok: false, message: 'У <code>.award</code> нужны отступ <code>16px</code> и скругление <code>14px</code>.' };
      const before = getComputedStyle(award, '::before');
      const after = getComputedStyle(award, '::after');
      if (!String(before.content).includes('★') || !__cq.rgb(before.color, 255, 209, 102)) {
        return { ok: false, message: 'Псевдоэлемент <code>::before</code> должен содержать «★» и иметь цвет <code>#ffd166</code>.' };
      }
      if (!String(after.content).includes('✨') || !__cq.rgb(after.color, 34, 211, 238)) {
        return { ok: false, message: 'Псевдоэлемент <code>::after</code> должен содержать «✨» и иметь цвет <code>#22d3ee</code>.' };
      }
      return { ok: true, message: 'Награда получила звёзды и блеск через псевдоэлементы!' };
    }
  },
  {
    title: 'Flexbox с переносом',
    desc: `Когда элементов много, они должны переноситься на новую строку. За это отвечает ${inlineCode('flex-wrap: wrap')}, а ${inlineCode('justify-content')} распределяет их по строке.`,
    goals: [
      `Для ${inlineCode('.flex-row')} задай ${inlineCode('display: flex')}, ${inlineCode('flex-wrap: wrap')}, ${inlineCode('justify-content: space-between')} и ${inlineCode('gap: 12px')}`,
      `Для ${inlineCode('.tag')} задай фон ${inlineCode('#1b2148')}, рамку ${inlineCode('1px solid #8b7bff')}, скругление ${inlineCode('10px')} и ${inlineCode('padding: 8px 12px')}`
    ],
    theory: `<p>Флекс-контейнер по умолчанию выстраивает детей в одну строку. ${inlineCode('flex-wrap: wrap')} разрешает переносить элементы, если им не хватает места.</p><p>${inlineCode('justify-content')} управляет расположением вдоль главной оси: ${inlineCode('flex-start')}, ${inlineCode('center')}, ${inlineCode('space-between')} и другие.</p><p>${inlineCode('gap')} задаёт расстояние между элементами и не добавляет лишний отступ по краям контейнера.</p>${snippet('.chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Навыки</h1>
<div class="flex-row">
  <span class="tag">HTML</span>
  <span class="tag">CSS</span>
  <span class="tag">JavaScript</span>
  <span class="tag">Flexbox</span>
  <span class="tag">Grid</span>
  <span class="tag">DOM</span>
</div>`,
    test: async () => {
      const row = document.querySelector('.flex-row');
      const tag = document.querySelector('.tag');
      if (!row || !tag) return { ok: false, message: 'Элементы демонстрации не найдены. Верни разметку из заготовки.' };
      const cs = getComputedStyle(row);
      if (cs.display !== 'flex') return { ok: false, message: 'Для <code>.flex-row</code> нужно <code>display: flex</code>.' };
      if (cs.flexWrap !== 'wrap') return { ok: false, message: 'Добавь <code>flex-wrap: wrap</code>, чтобы элементы переносились.' };
      if (cs.justifyContent !== 'space-between') return { ok: false, message: 'Нужно распределение <code>justify-content: space-between</code>.' };
      if (cs.columnGap !== '12px' && cs.gap !== '12px') return { ok: false, message: 'Между элементами нужен промежуток <code>gap: 12px</code>.' };
      const tagStyle = getComputedStyle(tag);
      if (!__cq.rgb(tagStyle.backgroundColor, 27, 33, 72) || !__cq.rgb(tagStyle.borderTopColor, 139, 123, 255) || tagStyle.borderTopLeftRadius !== '10px' || tagStyle.paddingTop !== '8px') {
        return { ok: false, message: 'У <code>.tag</code> проверь фон, рамку, скругление и отступы из цели.' };
      }
      return { ok: true, message: 'Flexbox переносит карточки и распределяет их по строкам!' };
    }
  },
  {
    title: 'CSS Grid 2×2',
    desc: `Grid — это двумерная сетка: она управляет и строками, и столбцами. Сделаем доску из четырёх карточек в два столбца.`,
    goals: [
      `Для ${inlineCode('.grid-board')} задай ${inlineCode('display: grid')}, ${inlineCode('grid-template-columns: repeat(2, 1fr)')} и ${inlineCode('gap: 12px')}`,
      `Для ${inlineCode('.grid-card')} задай фон ${inlineCode('#1b2148')}, рамку ${inlineCode('1px solid #8b7bff')}, скругление ${inlineCode('12px')}, ${inlineCode('padding: 16px')} и выравнивание текста по центру`
    ],
    theory: `<p>${inlineCode('display: grid')} включает сетку. ${inlineCode('grid-template-columns: repeat(2, 1fr)')} создаёт два столбца одинаковой ширины: ${inlineCode('1fr')} — одна доля свободного места.</p><p>${inlineCode('gap')} задаёт расстояние между ячейками по обеим осям. Если нужно разное расстояние, есть ${inlineCode('row-gap')} и ${inlineCode('column-gap')}.</p><p>Grid удобен для карточек, галерей и раскладок. Flex лучше подходит для одной строки или колонки, Grid — когда важны обе оси.</p>${snippet('.layout {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Доска проектов</h1>
<div class="grid-board">
  <div class="grid-card">Робот</div>
  <div class="grid-card">Сайт</div>
  <div class="grid-card">Игра</div>
  <div class="grid-card">Мультфильм</div>
</div>`,
    test: async () => {
      const board = document.querySelector('.grid-board');
      const card = document.querySelector('.grid-card');
      if (!board || !card) return { ok: false, message: 'Элементы доски не найдены. Верни разметку из заготовки.' };
      const cs = getComputedStyle(board);
      if (cs.display !== 'grid') return { ok: false, message: 'Для <code>.grid-board</code> нужно <code>display: grid</code>.' };
      const columns = cs.gridTemplateColumns.split(/\s+/).filter(Boolean);
      if (columns.length !== 2) return { ok: false, message: 'В сетке должно быть два столбца: <code>grid-template-columns: repeat(2, 1fr)</code>.' };
      if (cs.columnGap !== '12px' && cs.gap !== '12px') return { ok: false, message: 'Между карточками нужен <code>gap: 12px</code>.' };
      const cardStyle = getComputedStyle(card);
      if (!__cq.rgb(cardStyle.backgroundColor, 27, 33, 72) || !__cq.rgb(cardStyle.borderTopColor, 139, 123, 255) || cardStyle.borderTopLeftRadius !== '12px' || cardStyle.paddingTop !== '16px') {
        return { ok: false, message: 'Проверь у <code>.grid-card</code> фон, рамку, скругление и отступы из цели.' };
      }
      if (cardStyle.textAlign !== 'center') return { ok: false, message: 'Текст внутри <code>.grid-card</code> должен быть по центру.' };
      return { ok: true, message: 'Сетка 2×2 из карточек собрана!' };
    }
  },
  {
    title: 'Липкий заголовок',
    desc: `${inlineCode('position: sticky')} удерживает элемент в видимой области, пока пользователь прокручивает контейнер. Это удобно для заголовков и оглавлений.`,
    goals: [
      `Для ${inlineCode('.scroll-box')} задай ${inlineCode('max-height: 180px')}, ${inlineCode('overflow-y: auto')}, рамку ${inlineCode('1px solid #8b7bff')} и скругление ${inlineCode('12px')}`,
      `Для ${inlineCode('.sticky-title')} задай ${inlineCode('position: sticky')}, ${inlineCode('top: 0')}, фон ${inlineCode('#171b36')}, ${inlineCode('margin: 0')}, ${inlineCode('padding: 10px 0')} и ${inlineCode('z-index: 1')}`
    ],
    theory: `<p>${inlineCode('position: static')} — обычное положение элемента. ${inlineCode('relative')} сдвигает его относительно себя, ${inlineCode('absolute')} вынимает из потока и позиционирует относительно ближайшего позиционированного предка.</p><p>${inlineCode('position: sticky')} ведёт себя как обычный элемент, пока не достигнет указанной границы (например, ${inlineCode('top: 0')}) внутри прокручиваемого родителя. После этого он «прилипает».</p><p>Для sticky нужен прокручиваемый контейнер: ${inlineCode('overflow-y: auto')} и ограничение высоты. ${inlineCode('z-index')} помогает заголовку перекрывать текст при прокрутке.</p>${snippet('.feed {\n  max-height: 200px;\n  overflow-y: auto;\n}\n.feed-title {\n  position: sticky;\n  top: 0;\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Липкий заголовок</h1>
<div class="scroll-box">
  <h2 class="sticky-title">Важные объявления</h2>
  <p>Сегодня в 15:00 начнётся турнир по настольным играм.</p>
  <p>Не забудь принести сменную обувь и хорошее настроение.</p>
  <p>В пятницу мы собираем команду для школьной олимпиады.</p>
  <p>Кабинет 204 открыт после уроков до 17:00.</p>
  <p>Новичкам тоже можно: мы всё объясним и поможем.</p>
  <p>Приходи, будет интересно и совсем не страшно!</p>
  <p>Следи за объявлениями: скоро добавим новые события.</p>
  <p>Хорошей недели и удачных проектов!</p>
</div>`,
    test: async () => {
      const box = document.querySelector('.scroll-box');
      const title = document.querySelector('.sticky-title');
      if (!box || !title) return { ok: false, message: 'Блок с объявлениями не найден. Верни разметку из заготовки.' };
      const boxStyle = getComputedStyle(box);
      const titleStyle = getComputedStyle(title);
      if (boxStyle.overflowY !== 'auto' || boxStyle.maxHeight !== '180px') {
        return { ok: false, message: 'Для <code>.scroll-box</code> нужны <code>max-height: 180px</code> и <code>overflow-y: auto</code>.' };
      }
      if (titleStyle.position !== 'sticky' || titleStyle.top !== '0px' || titleStyle.zIndex !== '1') {
        return { ok: false, message: 'Заголовок должен иметь <code>position: sticky</code>, <code>top: 0</code> и <code>z-index: 1</code>.' };
      }
      if (!__cq.rgb(titleStyle.backgroundColor, 23, 27, 54) || titleStyle.paddingTop !== '10px') {
        return { ok: false, message: 'У <code>.sticky-title</code> проверь фон <code>#171b36</code> и отступ <code>padding: 10px 0</code>.' };
      }
      const before = title.getBoundingClientRect().top;
      box.scrollTop = 120;
      await __cq.wait(30);
      const after = title.getBoundingClientRect().top;
      if (box.scrollTop < 1 || Math.abs(after - before) > 10) {
        return { ok: false, message: 'Заголовок должен оставаться на месте при прокрутке <code>.scroll-box</code>.' };
      }
      return { ok: true, message: 'Заголовок прилипает к верху и не уезжает при прокрутке!' };
    }
  },
  {
    title: 'Адаптивная сетка',
    desc: `Медиазапрос меняет стили в зависимости от ширины экрана. Сделаем сетку из двух колонок на широком экране и из одной — на узком.`,
    goals: [
      `Для ${inlineCode('.responsive-grid')} задай ${inlineCode('display: grid')}, ${inlineCode('grid-template-columns: repeat(2, 1fr)')} и ${inlineCode('gap: 12px')}`,
      `Для ${inlineCode('.responsive-card')} задай фон ${inlineCode('#1b2148')}, рамку ${inlineCode('1px solid #8b7bff')}, скругление ${inlineCode('12px')} и ${inlineCode('padding: 16px')}`,
      `Добавь ${inlineCode('@media (max-width: 520px)')}, внутри которого ${inlineCode('.responsive-grid')} получает ${inlineCode('grid-template-columns: 1fr')}`
    ],
    theory: `<p>Адаптивная вёрстка подстраивается под ширину окна. ${inlineCode('@media (max-width: 520px)')} применяет правила только на экранах шириной до 520 пикселей.</p><p>Часто сначала пишут стили для широкого экрана, а в медиазапросе перестраивают сетку для узкого. Проверь, что контент не вылезает за пределы экрана.</p><p>Попробуй сузить окно предпросмотра или открыть страницу на телефоне.</p>${snippet('@media (max-width: 600px) {\n  .columns {\n    grid-template-columns: 1fr;\n  }\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Мои проекты</h1>
<div class="responsive-grid">
  <div class="responsive-card">Космический сайт</div>
  <div class="responsive-card">Игра про кота</div>
  <div class="responsive-card">Генератор паролей</div>
  <div class="responsive-card">Викторина</div>
</div>`,
    test: async () => {
      const grid = document.querySelector('.responsive-grid');
      const card = document.querySelector('.responsive-card');
      if (!grid || !card) return { ok: false, message: 'Элементы адаптивной сетки не найдены. Верни разметку из заготовки.' };
      const rules = __cq.rules();
      const base = rules.find((rule) => rule.selector === '.responsive-grid' && !rule.media);
      const media = rules.find((rule) => rule.selector === '.responsive-grid' && /max-width/.test(rule.media) && /520px/.test(rule.media));
      if (!base || !/display:\s*grid/i.test(base.style) || !/grid-template-columns/i.test(base.style)) {
        return { ok: false, message: 'Нужна базовая Grid-раскладка для <code>.responsive-grid</code>.' };
      }
      if (!/(?:repeat\(\s*2|1fr\s+1fr)/i.test(base.style)) {
        return { ok: false, message: 'На широком экране в сетке должно быть два столбца.' };
      }
      if (!media || !/grid-template-columns/i.test(media.style)) {
        return { ok: false, message: 'Добавь <code>@media (max-width: 520px)</code> с правилом для <code>.responsive-grid</code>.' };
      }
      const cs = getComputedStyle(grid);
      const narrow = window.matchMedia('(max-width: 520px)').matches;
      const columns = cs.gridTemplateColumns.split(/\s+/).filter(Boolean);
      if (narrow && columns.length !== 1) return { ok: false, message: 'На узком экране сетка должна быть в одну колонку.' };
      if (!narrow && columns.length !== 2) return { ok: false, message: 'На широком экране сетка должна быть в две колонки.' };
      const cardStyle = getComputedStyle(card);
      if (!__cq.rgb(cardStyle.backgroundColor, 27, 33, 72) || !__cq.rgb(cardStyle.borderTopColor, 139, 123, 255) || cardStyle.borderTopLeftRadius !== '12px' || cardStyle.paddingTop !== '16px') {
        return { ok: false, message: 'Проверь у <code>.responsive-card</code> фон, рамку, скругление и padding.' };
      }
      return { ok: true, message: 'Сетка перестраивается на узком экране!' };
    }
  },
  {
    title: 'Неоновая карточка',
    desc: `Градиент, рамка и тень создают атмосферу. ${inlineCode('linear-gradient')} рисует плавный переход цветов, а ${inlineCode('box-shadow')} — свечение.`,
    goals: [
      `Для ${inlineCode('.neon-card')} задай градиент ${inlineCode('linear-gradient(135deg, #1b2148, #3a1f6b)')} и цвет текста ${inlineCode('#ffffff')}`,
      `Добавь рамку ${inlineCode('1px solid #8b7bff')}, скругление ${inlineCode('20px')} и ${inlineCode('padding: 24px')}`,
      `Добавь свечение ${inlineCode('box-shadow: 0 0 28px rgba(139, 123, 255, .45)')}`,
      `Для ${inlineCode('.neon-card h2')} задай цвет ${inlineCode('#ffd166')}`
    ],
    theory: `<p>${inlineCode('background: linear-gradient(135deg, #1b2148, #3a1f6b)')} создаёт градиент вместо однотонного фона. Угол задаёт направление перехода.</p><p>${inlineCode('box-shadow')} рисует тень или свечение вокруг рамки. Четыре значения — сдвиг по X, сдвиг по Y, размытие и цвет.</p><p>Для читаемости следи за контрастом: светлый текст на тёмном фоне, заметная рамка и не слишком яркое свечение.</p>${snippet('.hero {\n  background: linear-gradient(135deg, #1b2148, #3a1f6b);\n  box-shadow: 0 0 24px rgba(139, 123, 255, .4);\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Неон</h1>
<div class="neon-card">
  <h2>Космическая станция</h2>
  <p>Добро пожаловать на борт! Здесь начинаются приключения.</p>
</div>`,
    test: async () => {
      const card = document.querySelector('.neon-card');
      const title = document.querySelector('.neon-card h2');
      if (!card || !title) return { ok: false, message: 'Карточка не найдена. Верни разметку из заготовки.' };
      const cs = getComputedStyle(card);
      if (!/linear-gradient/i.test(cs.backgroundImage)) return { ok: false, message: 'Фон карточки должен быть градиентом <code>linear-gradient(...)</code>.' };
      if (!__cq.rgb(cs.borderTopColor, 139, 123, 255) || cs.borderTopLeftRadius !== '20px' || cs.paddingTop !== '24px') {
        return { ok: false, message: 'Проверь рамку, скругление и <code>padding: 24px</code> у карточки.' };
      }
      if (cs.boxShadow === 'none' || !/28px/.test(cs.boxShadow)) {
        return { ok: false, message: 'Добавь свечение <code>box-shadow: 0 0 28px rgba(139, 123, 255, .45)</code>.' };
      }
      if (!__cq.rgb(getComputedStyle(title).color, 255, 209, 102)) {
        return { ok: false, message: 'Заголовок внутри карточки должен стать цветом <code>#ffd166</code>.' };
      }
      return { ok: true, message: 'Неоновая карточка светится, заголовок читается!' };
    }
  },
  {
    title: 'Мини-проект: карточка профиля',
    desc: `Собери карточку профиля со всеми изученными приёмами: позиционирование, flexbox, переменные стиля не нужны — используй цвета напрямую, hover и transition.`,
    goals: [
      `Для ${inlineCode('.profile-card')} задай ${inlineCode('position: relative')}, фон ${inlineCode('#1b2148')}, рамку ${inlineCode('1px solid #8b7bff')}, скругление ${inlineCode('20px')}, ${inlineCode('padding: 24px')} и ${inlineCode('transition: transform .2s ease, border-color .2s ease')}`,
      `Для ${inlineCode('.profile-card:hover')} задай ${inlineCode('transform: translateY(-4px)')} и цвет рамки ${inlineCode('#ffd166')}`,
      `Для ${inlineCode('.profile-badge')} задай ${inlineCode('position: absolute')}, ${inlineCode('top: 14px')}, ${inlineCode('right: 14px')}, фон ${inlineCode('#34d399')}, цвет ${inlineCode('#062a1a')} и ${inlineCode('border-radius: 999px')}`,
      `Для ${inlineCode('.profile-avatar')} задай ${inlineCode('width: 72px')}, ${inlineCode('height: 72px')}, ${inlineCode('margin: 0 auto 10px')}, ${inlineCode('border-radius: 50%')}, ${inlineCode('background: #2a3160')} и ${inlineCode('font-size: 34px')}`,
      `Для ${inlineCode('.profile-actions')} задай ${inlineCode('display: flex')}, ${inlineCode('justify-content: center')}, ${inlineCode('gap: 10px')} и ${inlineCode('margin-top: 16px')}`,
      `Для кнопок ${inlineCode('.btn-follow')} и ${inlineCode('.btn-like')} убери внешние отступы, а кнопке лайка задай ${inlineCode('width: 44px')} и ${inlineCode('height: 44px')}`
    ],
    theory: `<p>Карточка профиля — это композиция из нескольких блоков: контейнер, аватар, бейдж, текст и кнопки. Сначала расположи крупные части, затем добавь детали.</p><p>${inlineCode('position: relative')} у карточки делает её системой координат для абсолютного бейджа. ${inlineCode('position: absolute')} с ${inlineCode('top')} и ${inlineCode('right')} прижимает бейдж к углу.</p><p>Flexbox выравнивает кнопки в ряд, а ${inlineCode('hover')} и ${inlineCode('transition')} добавляют отклик. Проверь, что кнопки не вылезают за карточку и не прыгают при наведении.</p>${snippet('.demo-card {\n  position: relative;\n  padding: 24px;\n}\n.demo-badge {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Профиль</h1>
<div class="profile-card">
  <span class="profile-badge">ONLINE</span>
  <div class="profile-avatar" aria-hidden="true">🐱</div>
  <h2>Мурзик</h2>
  <p class="profile-role">Космический исследователь</p>
  <div class="profile-actions">
    <button class="btn-follow" type="button">Подписаться</button>
    <button class="btn-like" type="button" aria-label="Нравится">♥</button>
  </div>
</div>`,
    test: async () => {
      const card = document.querySelector('.profile-card');
      const badge = document.querySelector('.profile-badge');
      const avatar = document.querySelector('.profile-avatar');
      const actions = document.querySelector('.profile-actions');
      const follow = document.querySelector('.btn-follow');
      const like = document.querySelector('.btn-like');
      if (!card || !badge || !avatar || !actions || !follow || !like) {
        return { ok: false, message: 'Элементы карточки профиля не найдены. Верни разметку из заготовки.' };
      }
      const cardStyle = getComputedStyle(card);
      if (cardStyle.position !== 'relative' || !__cq.rgb(cardStyle.backgroundColor, 27, 33, 72) || !__cq.rgb(cardStyle.borderTopColor, 139, 123, 255) || cardStyle.borderTopLeftRadius !== '20px' || cardStyle.paddingTop !== '24px') {
        return { ok: false, message: 'Проверь <code>position</code>, фон, рамку, скругление и отступы карточки.' };
      }
      const cardRules = __cq.rules();
      if (!/transform/.test(cardStyle.transitionProperty) || !/border-color/.test(cardStyle.transitionProperty) || cardStyle.transitionDuration === '0s') {
        return { ok: false, message: 'Добавь плавность: <code>transition: transform .2s ease, border-color .2s ease</code>.' };
      }
      const hover = cardRules.find((rule) => rule.selector === '.profile-card:hover');
      if (!hover || !/translateY\(-4px\)/.test(hover.style) || !/(?:#ffd166|rgb\(255,\s*209,\s*102\))/i.test(hover.style)) {
        return { ok: false, message: 'Для <code>.profile-card:hover</code> нужны <code>transform: translateY(-4px)</code> и рамка <code>#ffd166</code>.' };
      }
      const badgeStyle = getComputedStyle(badge);
      if (badgeStyle.position !== 'absolute' || badgeStyle.top !== '14px' || badgeStyle.right !== '14px' || !__cq.rgb(badgeStyle.backgroundColor, 52, 211, 153) || badgeStyle.borderTopLeftRadius !== '999px' || !__cq.rgb(badgeStyle.color, 6, 42, 26)) {
        return { ok: false, message: 'Проверь у бейджа позицию, фон <code>#34d399</code>, цвет <code>#062a1a</code> и скругление <code>999px</code>.' };
      }
      const avatarStyle = getComputedStyle(avatar);
      if (avatarStyle.width !== '72px' || avatarStyle.height !== '72px' || avatarStyle.borderTopLeftRadius !== '50%' || !__cq.rgb(avatarStyle.backgroundColor, 42, 49, 96) || avatarStyle.fontSize !== '34px') {
        return { ok: false, message: 'Проверь размеры, скругление, фон и размер эмодзи у <code>.profile-avatar</code>.' };
      }
      const avatarRule = cardRules.find((rule) => rule.selector === '.profile-avatar');
      if (!avatarRule || !/auto/i.test(avatarRule.style)) {
        return { ok: false, message: 'Аватар должен быть по центру: <code>margin: 0 auto 10px</code>.' };
      }
      const actionsStyle = getComputedStyle(actions);
      if (actionsStyle.display !== 'flex' || actionsStyle.justifyContent !== 'center' || actionsStyle.columnGap !== '10px' || actionsStyle.marginTop !== '16px') {
        return { ok: false, message: 'Кнопки должны стоять в ряд по центру с промежутком <code>gap: 10px</code> и отступом <code>margin-top: 16px</code>.' };
      }
      const followStyle = getComputedStyle(follow);
      const likeStyle = getComputedStyle(like);
      if (followStyle.marginTop !== '0px' || likeStyle.marginTop !== '0px' || likeStyle.width !== '44px' || likeStyle.height !== '44px') {
        return { ok: false, message: 'У кнопок убери внешние отступы, а лайку задай размеры <code>44px × 44px</code>.' };
      }
      if (!__cq.rgb(followStyle.backgroundColor, 255, 209, 102) || !__cq.rgb(likeStyle.backgroundColor, 251, 113, 133)) {
        return { ok: false, message: 'У кнопки подписки фон <code>#ffd166</code>, у лайка — <code>#fb7185</code>.' };
      }
      return { ok: true, message: 'Карточка профиля собрана и реагирует на наведение!' };
    }
  }
];

const PRO_STEP2_TASKS = [
  {
    kind: 'project',
    title: 'Мини-проект: кот-кликер',
    desc: `Собери маленькую игру: клик по коту приносит рыбку, а после пяти рыбок кот довольно мурчит. Разметка и стили уже готовы — добавь логику.`,
    goals: [
      `По клику на ${inlineCode('#catBtn')} увеличивай счёт рыбок на 1 и обновляй ${inlineCode('#fishCount')}`,
      `Если рыбок 5 или больше, показывай в ${inlineCode('#catMessage')} текст «Кот довольно мурчит!», иначе — «Кот ждёт тебя»`,
      `Кнопка ${inlineCode('#catResetBtn')} возвращает счёт к 0 и начальное сообщение`
    ],
    theory: `<p>Игра начинается с состояния: ${inlineCode('let fish = 0')}. Каждый клик меняет состояние, а затем интерфейс обновляется по этому состоянию.</p><p>Не забудь обновлять сообщение после каждого клика, а не только один раз. Условие ${inlineCode('if (fish >= 5)')} выбирает текст.</p><p>Сброс — это ещё один обработчик, который возвращает переменную и текст к начальным значениям.</p>${snippet("let score = 0;\nbutton.addEventListener('click', () => {\n  score += 1;\n  scoreText.textContent = String(score);\n});")}`,
    starter: `<style>
  .cat-app { text-align: center; }
  .cat-hint { margin-bottom: 10px; color: #9f9bc8; font-size: 13px; }
  .cat-btn { display: inline-flex; align-items: center; gap: 10px; margin: 4px auto; padding: 12px 22px; background: #2a3160; color: #fff; border: 1px solid rgba(255,255,255,.16); border-radius: 18px; font-size: 18px; box-shadow: none; }
  .cat-btn:hover { transform: translateY(-2px); background: #343c7a; }
  .cat-emoji { font-size: 42px; line-height: 1; }
  .cat-score { margin: 14px 0 6px; font-size: 16px; }
  .cat-score strong { color: #ffd166; font-size: 22px; }
  .cat-message { min-height: 22px; color: #8fe9ff; font-weight: 700; }
  .cat-reset { margin: 8px auto 0; padding: 8px 16px; background: transparent; color: #bdbbe0; border: 1px solid rgba(255,255,255,.16); box-shadow: none; font-size: 13px; }
</style>
<div class="cat-app">
  <h1>Кот-кликер</h1>
  <p class="cat-hint">Кликай по коту и собирай рыбок!</p>
  <button id="catBtn" class="cat-btn" type="button" aria-label="Погладить кота">
    <span class="cat-emoji" aria-hidden="true">🐱</span>
    <span>Погладить</span>
  </button>
  <p class="cat-score">Рыбок: <strong id="fishCount">0</strong></p>
  <p id="catMessage" class="cat-message">Кот ждёт тебя</p>
  <button id="catResetBtn" class="cat-reset" type="button">Сбросить</button>
</div>
<script>
  let fish = 0;
  const fishCount = document.getElementById('fishCount');
  const catMessage = document.getElementById('catMessage');
  const catBtn = document.getElementById('catBtn');
  const catResetBtn = document.getElementById('catResetBtn');

  // По клику на кота:
  //  - увеличь fish на 1;
  //  - обнови fishCount;
  //  - если fish >= 5, покажи «Кот довольно мурчит!», иначе «Кот ждёт тебя».
  // Кнопка сброса возвращает fish = 0 и начальные тексты.
<\/script>`,
    test: async () => {
      const catBtn = document.querySelector('#catBtn');
      const resetBtn = document.querySelector('#catResetBtn');
      const fishCount = document.querySelector('#fishCount');
      const message = document.querySelector('#catMessage');
      if (!catBtn || !resetBtn || !fishCount || !message) return { ok: false, message: 'Элементы кота не найдены. Верни разметку из заготовки.' };
      if (__cq.norm(fishCount.textContent) !== '0' || __cq.norm(message.textContent) !== 'Кот ждёт тебя') {
        return { ok: false, message: 'Начальные значения должны быть: 0 рыбок и сообщение «Кот ждёт тебя».' };
      }
      for (let i = 0; i < 4; i += 1) catBtn.click();
      await __cq.wait(20);
      if (__cq.norm(fishCount.textContent) !== '4' || __cq.norm(message.textContent) !== 'Кот ждёт тебя') {
        return { ok: false, message: 'После четырёх кликов должно быть 4 рыбки и сообщение «Кот ждёт тебя».' };
      }
      catBtn.click();
      await __cq.wait(20);
      if (__cq.norm(fishCount.textContent) !== '5' || __cq.norm(message.textContent) !== 'Кот довольно мурчит!') {
        return { ok: false, message: 'На пятой рыбке кот должен довольно мурчать!' };
      }
      resetBtn.click();
      await __cq.wait(20);
      if (__cq.norm(fishCount.textContent) !== '0' || __cq.norm(message.textContent) !== 'Кот ждёт тебя') {
        return { ok: false, message: 'Сброс должен вернуть 0 рыбок и сообщение «Кот ждёт тебя».' };
      }
      return { ok: true, message: 'Кот-кликер работает: рыбки считаются, сообщение меняется!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: счётчик очков',
    desc: `Сделай счётчик для настольной игры на двух игроков. Кнопки добавляют очки, а при 10 очках игрок побеждает.`,
    goals: [
      `Кнопки ${inlineCode('.score-add')} добавляют игроку из ${inlineCode('data-player')} количество очков из ${inlineCode('data-delta')}`,
      `Кнопки ${inlineCode('.score-reset')} сбрасывают счёт указанного игрока, а ${inlineCode('#resetAllScores')} — оба счёта`,
      `Когда игрок набирает 10 очков, выведи в ${inlineCode('#scoreWinner')} «Побеждает Игрок N!» и отключи кнопки добавления`,
      `После победы счёт не меняется до сброса; сброс снова включает игру`
    ],
    theory: `<p>Кнопки можно обработать одной функцией, если у них есть ${inlineCode('data-*')} атрибуты. У нажатой кнопки их читают через ${inlineCode('button.dataset.player')} и ${inlineCode('button.dataset.delta')}.</p><p>Счёт храни в объекте или двух переменных. После любого действия обновляй оба числа на странице и проверяй победное условие.</p><p>Кнопки добавления отключают свойством ${inlineCode('disabled = true')}. Сброс снимает это свойство и обнуляет счёт.</p>${snippet("buttons.forEach((button) => {\n  button.addEventListener('click', () => {\n    const player = button.dataset.player;\n    console.log('Игрок', player);\n  });\n});")}`,
    starter: `<style>
  .score-app { text-align: center; }
  .score-hint { margin-bottom: 10px; color: #9f9bc8; font-size: 13px; }
  .players { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 14px 0; }
  .player { padding: 14px; border: 1px solid rgba(255,255,255,.12); border-radius: 16px; background: #171b36; }
  .player h2 { margin: 0 0 6px; font-size: 18px; }
  .player-score { margin: 0; font-size: 36px; font-weight: 800; color: #ffd166; line-height: 1.1; }
  .score-buttons { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: 10px; }
  .score-add, .score-reset { margin: 0; padding: 6px 10px; font-size: 12px; border-radius: 9px; background: #2a3160; color: #fff; box-shadow: none; }
  .score-add:hover, .score-reset:hover { transform: translateY(-1px); }
  .score-win { min-height: 22px; color: #34d399; font-weight: 800; }
  .score-reset-all { margin-top: 10px; background: transparent; border: 1px solid rgba(255,255,255,.16); color: #bdbbe0; box-shadow: none; font-size: 13px; }
</style>
<div class="score-app">
  <h1>Счёт для игры</h1>
  <p class="score-hint">Играем до 10 очков!</p>
  <div class="players">
    <div class="player" data-player="1">
      <h2>Игрок 1</h2>
      <p class="player-score" id="score1">0</p>
      <div class="score-buttons">
        <button class="score-add" type="button" data-player="1" data-delta="1">+1</button>
        <button class="score-add" type="button" data-player="1" data-delta="5">+5</button>
        <button class="score-reset" type="button" data-player="1">Сброс</button>
      </div>
    </div>
    <div class="player" data-player="2">
      <h2>Игрок 2</h2>
      <p class="player-score" id="score2">0</p>
      <div class="score-buttons">
        <button class="score-add" type="button" data-player="2" data-delta="1">+1</button>
        <button class="score-add" type="button" data-player="2" data-delta="5">+5</button>
        <button class="score-reset" type="button" data-player="2">Сброс</button>
      </div>
    </div>
  </div>
  <p id="scoreWinner" class="score-win"></p>
  <button id="resetAllScores" class="score-reset-all" type="button">Сбросить всё</button>
</div>
<script>
  const scores = { 1: 0, 2: 0 };
  const score1 = document.getElementById('score1');
  const score2 = document.getElementById('score2');
  const winner = document.getElementById('scoreWinner');
  const addButtons = document.querySelectorAll('.score-add');
  const resetButtons = document.querySelectorAll('.score-reset');
  const resetAll = document.getElementById('resetAllScores');

  // Доработай игру до 10 очков.
  // Кнопки .score-add добавляют очки из data-delta игроку из data-player.
  // После победы покажи «Побеждает Игрок N!» и отключи .score-add.
  // Сброс игрока или общий сброс возвращают игру в рабочее состояние.
<\/script>`,
    test: async () => {
      const score1 = document.querySelector('#score1');
      const score2 = document.querySelector('#score2');
      const winner = document.querySelector('#scoreWinner');
      const addButtons = Array.from(document.querySelectorAll('.score-add'));
      const p1Five = document.querySelectorAll('.score-add[data-player="1"][data-delta="5"]');
      const p2Five = document.querySelectorAll('.score-add[data-player="2"][data-delta="5"]');
      const resetAll = document.querySelector('#resetAllScores');
      if (!score1 || !score2 || !winner || addButtons.length < 4 || !resetAll) return { ok: false, message: 'Элементы счётчика не найдены. Верни разметку из заготовки.' };
      p1Five[0].click();
      p1Five[0].click();
      await __cq.wait(20);
      if (__cq.norm(score1.textContent) !== '10' || __cq.norm(winner.textContent) !== 'Побеждает Игрок 1!') {
        return { ok: false, message: 'Два нажатия +5 должны дать игроку 1 победу с текстом «Побеждает Игрок 1!».' };
      }
      if (addButtons.some((button) => !button.disabled)) {
        return { ok: false, message: 'После победы кнопки добавления должны быть отключены.' };
      }
      p1Five[0].click();
      await __cq.wait(20);
      if (__cq.norm(score1.textContent) !== '10') {
        return { ok: false, message: 'После победы счёт не должен меняться до сброса.' };
      }
      resetAll.click();
      await __cq.wait(20);
      if (__cq.norm(score1.textContent) !== '0' || __cq.norm(score2.textContent) !== '0' || __cq.norm(winner.textContent) !== '' || addButtons.some((button) => button.disabled)) {
        return { ok: false, message: 'Общий сброс должен обнулить счёт, очистить победителя и включить кнопки.' };
      }
      p2Five[0].click();
      p2Five[0].click();
      await __cq.wait(20);
      if (__cq.norm(winner.textContent) !== 'Побеждает Игрок 2!') {
        return { ok: false, message: 'После набора 10 очков вторым игроком нужен текст «Побеждает Игрок 2!».' };
      }
      return { ok: true, message: 'Счётчик очков считает, объявляет победителя и сбрасывается!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: питомец Феликс',
    desc: `Заботься о питомце: корми, играй и укладывай спать. Три шкалы показывают сытость, радость и энергию.`,
    goals: [
      `Кнопка ${inlineCode('#feedBtn')} увеличивает сытость на 10 (не выше 100) и пишет «Феликс наелся!»`,
      `Кнопка ${inlineCode('#playBtn')} увеличивает радость на 10 (не выше 100), уменьшает энергию на 10 (не ниже 0) и пишет «Феликс наигрался!»`,
      `Кнопка ${inlineCode('#sleepBtn')} увеличивает энергию на 20 (не выше 100), уменьшает сытость на 5 (не ниже 0) и пишет «Феликс выспался!»`,
      `Обновляй все три числа на странице, а ${inlineCode('#petResetBtn')} возвращает 50/50/50 и сообщение «Феликс хочет заботы.»`
    ],
    theory: `<p>У питомца несколько показателей, поэтому храни их в отдельных переменных. После каждого действия обновляй все три элемента на странице.</p><p>Чтобы не выйти за пределы, используй ${inlineCode('Math.min(100, value)')} и ${inlineCode('Math.max(0, value)')}.</p><p>Каждая кнопка отвечает за одно действие. Не обязательно писать три одинаковые функции — можно вынести обновление интерфейса в функцию ${inlineCode('render()')}.</p>${snippet("let hunger = 50;\nfunction render() {\n  hungerText.textContent = hunger;\n}")}`,
    starter: `<style>
  .pet-app { text-align: center; }
  .pet-hint { margin-bottom: 8px; color: #9f9bc8; font-size: 13px; }
  .pet-face { width: 100px; height: 100px; margin: 6px auto; display: grid; place-items: center; font-size: 58px; line-height: 1; border-radius: 28px; background: #171b36; border: 1px solid rgba(255,255,255,.12); }
  .pet-mood { min-height: 22px; color: #8fe9ff; font-weight: 700; }
  .pet-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0; }
  .pet-stat { padding: 8px 4px; border-radius: 10px; background: rgba(255,255,255,.04); font-size: 12px; color: #bdbbe0; }
  .pet-stat strong { display: block; margin-top: 2px; font-size: 20px; color: #ffd166; }
  .pet-actions { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .pet-actions button { margin: 0; padding: 8px 4px; font-size: 12px; background: #2a3160; color: #fff; box-shadow: none; border-radius: 10px; }
  .pet-actions button:hover { transform: translateY(-1px); }
  .pet-reset { margin-top: 10px; background: transparent; border: 1px solid rgba(255,255,255,.16); color: #bdbbe0; box-shadow: none; font-size: 12px; }
</style>
<div class="pet-app">
  <h1>Питомец Феликс</h1>
  <p class="pet-hint">Ухаживай за Феликсом: корми, играй и давай отдыхать.</p>
  <div class="pet-face" aria-hidden="true">🐣</div>
  <p id="petMood" class="pet-mood">Феликс хочет заботы.</p>
  <div class="pet-stats">
    <div class="pet-stat">Сытость <strong id="hunger">50</strong></div>
    <div class="pet-stat">Радость <strong id="joy">50</strong></div>
    <div class="pet-stat">Энергия <strong id="energy">50</strong></div>
  </div>
  <div class="pet-actions">
    <button id="feedBtn" type="button">🍎 Кормить</button>
    <button id="playBtn" type="button">🎾 Играть</button>
    <button id="sleepBtn" type="button">🌙 Спать</button>
  </div>
  <button id="petResetBtn" class="pet-reset" type="button">Начать заново</button>
</div>
<script>
  let hunger = 50;
  let joy = 50;
  let energy = 50;
  const hungerText = document.getElementById('hunger');
  const joyText = document.getElementById('joy');
  const energyText = document.getElementById('energy');
  const mood = document.getElementById('petMood');
  const feedBtn = document.getElementById('feedBtn');
  const playBtn = document.getElementById('playBtn');
  const sleepBtn = document.getElementById('sleepBtn');
  const petResetBtn = document.getElementById('petResetBtn');

  // Напиши обработчики кнопок и обновление трёх шкал.
  // Следи за пределами: значения не меньше 0 и не больше 100.
<\/script>`,
    test: async () => {
      const hunger = document.querySelector('#hunger');
      const joy = document.querySelector('#joy');
      const energy = document.querySelector('#energy');
      const mood = document.querySelector('#petMood');
      const feedBtn = document.querySelector('#feedBtn');
      const playBtn = document.querySelector('#playBtn');
      const sleepBtn = document.querySelector('#sleepBtn');
      const resetBtn = document.querySelector('#petResetBtn');
      if (!hunger || !joy || !energy || !mood || !feedBtn || !playBtn || !sleepBtn || !resetBtn) {
        return { ok: false, message: 'Элементы питомца не найдены. Верни разметку из заготовки.' };
      }
      const stats = () => [__cq.norm(hunger.textContent), __cq.norm(joy.textContent), __cq.norm(energy.textContent)].join('/');
      if (stats() !== '50/50/50' || __cq.norm(mood.textContent) !== 'Феликс хочет заботы.') {
        return { ok: false, message: 'Начальные значения должны быть 50/50/50 и сообщение «Феликс хочет заботы.».' };
      }
      feedBtn.click();
      await __cq.wait(20);
      if (__cq.norm(hunger.textContent) !== '60' || __cq.norm(mood.textContent) !== 'Феликс наелся!') {
        return { ok: false, message: 'Кормление должно увеличить сытость до 60 и написать «Феликс наелся!».' };
      }
      playBtn.click();
      await __cq.wait(20);
      if (__cq.norm(joy.textContent) !== '60' || __cq.norm(energy.textContent) !== '40' || __cq.norm(mood.textContent) !== 'Феликс наигрался!') {
        return { ok: false, message: 'Игра увеличивает радость до 60, уменьшает энергию до 40 и меняет сообщение.' };
      }
      sleepBtn.click();
      await __cq.wait(20);
      if (__cq.norm(energy.textContent) !== '60' || __cq.norm(hunger.textContent) !== '55' || __cq.norm(mood.textContent) !== 'Феликс выспался!') {
        return { ok: false, message: 'Сон увеличивает энергию до 60, уменьшает сытость до 55 и меняет сообщение.' };
      }
      for (let i = 0; i < 6; i += 1) feedBtn.click();
      await __cq.wait(20);
      if (__cq.norm(hunger.textContent) !== '100') {
        return { ok: false, message: 'Сытость не должна превышать 100.' };
      }
      resetBtn.click();
      await __cq.wait(20);
      if (stats() !== '50/50/50' || __cq.norm(mood.textContent) !== 'Феликс хочет заботы.') {
        return { ok: false, message: 'Сброс должен вернуть 50/50/50 и начальное сообщение.' };
      }
      return { ok: true, message: 'Феликс сыт, доволен и выспался — показатели считаются!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: конструктор пиццы',
    desc: `Собери пиццу из начинок. Каждая начинка добавляет к стоимости, а кнопка «Заказать» проверяет выбор.`,
    goals: [
      `Базовая цена пиццы — 100 ₽. При загрузке и каждом изменении ${inlineCode('.topping')} считай ${inlineCode('100 + цены выбранных начинок')} и обновляй ${inlineCode('#pizzaTotal')}`,
      `По клику ${inlineCode('#orderBtn')}: если ничего не выбрано — выведи «Добавь хотя бы одну начинку!»`,
      `Если начинки выбраны — выведи «Пицца готова: Названия — N ₽» (названия через запятую)`
    ],
    theory: `<p>У чекбокса есть свойство ${inlineCode('checked')}. На каждое изменение навешивают событие ${inlineCode("'change'")}.</p><p>Собери выбранные начинки в массив: сначала очисти его, затем добавляй названия из ${inlineCode('data-name')} для отмеченных чекбоксов. Сумму удобно считать в том же цикле.</p><p>Проверь случай без начинок: заказ должен попросить выбрать хотя бы одну, а не показывать пустую пиццу.</p>${snippet("checkboxes.forEach((box) => {\n  box.addEventListener('change', () => {\n    const chosen = box.checked;\n  });\n});")}`,
    starter: `<style>
  .pizza-app { text-align: center; }
  .pizza-hint { margin-bottom: 10px; color: #9f9bc8; font-size: 13px; }
  .pizza-options { display: grid; gap: 6px; margin: 10px 0; text-align: left; }
  .pizza-options label { display: flex; align-items: center; gap: 8px; margin: 0; padding: 8px 10px; border: 1px solid rgba(255,255,255,.1); border-radius: 10px; background: rgba(255,255,255,.03); font-size: 14px; color: #e7e3ff; }
  .pizza-options input[type="checkbox"] { display: inline-block; width: auto; margin: 0; padding: 0; accent-color: #8b7bff; }
  .pizza-total { font-size: 18px; margin: 10px 0 4px; }
  .pizza-total strong { color: #ffd166; font-size: 24px; }
  .pizza-order { min-height: 24px; color: #8fe9ff; font-weight: 700; font-size: 13px; }
  .pizza-order-btn { margin: 6px auto 0; padding: 10px 20px; background: #ffd166; color: #14122b; border-radius: 12px; box-shadow: none; font-size: 14px; }
</style>
<div class="pizza-app">
  <h1>Пицца-конструктор</h1>
  <p class="pizza-hint">База: тесто и соус — 100 ₽. Выбери начинки!</p>
  <div class="pizza-options">
    <label><input class="topping" type="checkbox" value="20" data-name="Сыр"> Сыр — +20 ₽</label>
    <label><input class="topping" type="checkbox" value="30" data-name="Грибы"> Грибы — +30 ₽</label>
    <label><input class="topping" type="checkbox" value="40" data-name="Пепперони"> Пепперони — +40 ₽</label>
    <label><input class="topping" type="checkbox" value="15" data-name="Оливки"> Оливки — +15 ₽</label>
  </div>
  <p class="pizza-total">Итого: <strong id="pizzaTotal">0</strong> ₽</p>
  <p id="pizzaOrder" class="pizza-order">Выбери начинку.</p>
  <button id="orderBtn" class="pizza-order-btn" type="button">Заказать</button>
</div>
<script>
  const BASE_PRICE = 100;
  const toppings = document.querySelectorAll('.topping');
  const totalText = document.getElementById('pizzaTotal');
  const orderText = document.getElementById('pizzaOrder');
  const orderBtn = document.getElementById('orderBtn');

  // 1. Сразу при загрузке покажи базовую цену 100.
  // 2. При изменении чекбоксов пересчитывай сумму и названия.
  // 3. По кнопке «Заказать» выводи готовый заказ или просьбу выбрать начинку.
<\/script>`,
    test: async () => {
      const total = document.querySelector('#pizzaTotal');
      const order = document.querySelector('#pizzaOrder');
      const orderBtn = document.querySelector('#orderBtn');
      if (!total || !order || !orderBtn) return { ok: false, message: 'Элементы пиццы не найдены. Верни разметку из заготовки.' };
      if (__cq.norm(total.textContent) !== '100') return { ok: false, message: 'Сразу при загрузке итог должен быть 100 ₽.' };
      const cheese = document.querySelector('.topping[data-name="Сыр"]');
      const mushrooms = document.querySelector('.topping[data-name="Грибы"]');
      const setChecked = (box, value) => {
        box.checked = value;
        box.dispatchEvent(new Event('change', { bubbles: true }));
      };
      setChecked(cheese, true);
      setChecked(mushrooms, true);
      await __cq.wait(30);
      if (__cq.norm(total.textContent) !== '150') return { ok: false, message: 'Сыр и грибы должны дать итог 150 ₽.' };
      orderBtn.click();
      await __cq.wait(20);
      const orderText = __cq.norm(order.textContent);
      if (!orderText.includes('Сыр') || !orderText.includes('Грибы') || !orderText.includes('150')) {
        return { ok: false, message: 'В заказе должны быть названия выбранных начинок и итог 150 ₽.' };
      }
      toppings.forEach((box) => setChecked(box, false));
      await __cq.wait(30);
      if (__cq.norm(total.textContent) !== '100') return { ok: false, message: 'Без начинок итог должен вернуться к 100 ₽.' };
      orderBtn.click();
      await __cq.wait(20);
      if (__cq.norm(order.textContent) !== 'Добавь хотя бы одну начинку!') {
        return { ok: false, message: 'Если начинок нет, нужен текст «Добавь хотя бы одну начинку!».' };
      }
      return { ok: true, message: 'Пицца считается, заказ собирается, пустой выбор обрабатывается!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: мем-генератор',
    desc: `Придумай мем: выбери эмодзи, впиши подпись или доверься случайному выбору.`,
    goals: [
      `Кнопка ${inlineCode('#memeApplyBtn')} ставит в ${inlineCode('#memeEmoji')} эмодзи из ${inlineCode('#memeEmojiSelect')}, а в ${inlineCode('#memeBottom')} — текст из ${inlineCode('#memeTextInput')}`,
      `Если поле подписи пустое, поставь многоточие «...»`,
      `Кнопка ${inlineCode('#memeRandomBtn')} выбирает случайный эмодзи из вариантов списка и случайную фразу из массива ${inlineCode('phrases')}, обновляет картинку, список и поле ввода`
    ],
    theory: `<p>У выпадающего списка значение читают через ${inlineCode('select.value')}. Его можно записать обратно, чтобы показать выбранный вариант.</p><p>Для случайного мема пригодится ${inlineCode('Math.floor(Math.random() * options.length)')}. Массив фраз дан в заготовке.</p><p>Кнопка «Применить» берёт данные из полей, а «Случайный мем» сам выбирает данные. Это два разных сценария, но обновление картинки можно вынести в функцию.</p>${snippet("const options = ['😹', '😎', '🤯'];\nconst pick = options[Math.floor(Math.random() * options.length)];")}`,
    starter: `<style>
  .meme-app { text-align: center; }
  .meme-preview { margin: 10px auto 14px; padding: 12px; max-width: 340px; border-radius: 16px; background: #10142d; border: 1px solid rgba(255,255,255,.12); }
  .meme-top { color: #ffd166; font-weight: 800; font-size: 14px; letter-spacing: .04em; }
  .meme-emoji { font-size: 74px; line-height: 1.1; margin: 4px 0; }
  .meme-bottom { color: #ffffff; font-weight: 800; font-size: 17px; min-height: 22px; }
  .meme-app label { margin-top: 8px; }
  .meme-app select { display: block; width: 100%; margin-bottom: 6px; padding: 9px 10px; border: 1px solid rgba(255,255,255,.16); border-radius: 10px; background: #0a0e20; color: #fff; font: inherit; }
  .meme-buttons { display: flex; gap: 8px; justify-content: center; margin-top: 8px; }
  .meme-buttons button { margin: 0; padding: 9px 14px; font-size: 13px; border-radius: 11px; box-shadow: none; }
  .meme-apply { background: #ffd166; color: #14122b; }
  .meme-random { background: #8b7bff; color: #fff; }
</style>
<div class="meme-app">
  <h1>Мем-генератор</h1>
  <div class="meme-preview">
    <div class="meme-top">КОГДА</div>
    <div id="memeEmoji" class="meme-emoji">😹</div>
    <div id="memeBottom" class="meme-bottom">СДАЛ ПРОЕКТ</div>
  </div>
  <label for="memeEmojiSelect">Эмодзи</label>
  <select id="memeEmojiSelect">
    <option value="😹">😹</option>
    <option value="😎">😎</option>
    <option value="🤯">🤯</option>
    <option value="🐱">🐱</option>
  </select>
  <label for="memeTextInput">Подпись</label>
  <input id="memeTextInput" type="text" placeholder="СДАЛ ПРОЕКТ" maxlength="40">
  <div class="meme-buttons">
    <button id="memeApplyBtn" class="meme-apply" type="button">Применить</button>
    <button id="memeRandomBtn" class="meme-random" type="button">Случайный мем</button>
  </div>
</div>
<script>
  const phrases = ['СДАЛ ПРОЕКТ', 'НАШЁЛ БАГ', 'УРОК ЗАКОНЧИЛСЯ', 'СКАЧАЛ ИГРУ'];
  const emojiSelect = document.getElementById('memeEmojiSelect');
  const textInput = document.getElementById('memeTextInput');
  const emojiView = document.getElementById('memeEmoji');
  const bottomView = document.getElementById('memeBottom');
  const applyBtn = document.getElementById('memeApplyBtn');
  const randomBtn = document.getElementById('memeRandomBtn');

  // Применить: взять значения из select и input, обновить картинку.
  // Если подпись пустая — поставить «...».
  // Случайный мем: выбрать случайный эмодзи и случайную фразу, обновить картинку и поля.
<\/script>`,
    test: async () => {
      const select = document.querySelector('#memeEmojiSelect');
      const input = document.querySelector('#memeTextInput');
      const emoji = document.querySelector('#memeEmoji');
      const bottom = document.querySelector('#memeBottom');
      const applyBtn = document.querySelector('#memeApplyBtn');
      const randomBtn = document.querySelector('#memeRandomBtn');
      if (!select || !input || !emoji || !bottom || !applyBtn || !randomBtn) return { ok: false, message: 'Элементы мем-генератора не найдены. Верни разметку из заготовки.' };
      __cq.setValue('#memeEmojiSelect', '😎');
      __cq.setValue('#memeTextInput', 'СДАЛ ПРОЕКТ');
      applyBtn.click();
      await __cq.wait(20);
      if (__cq.norm(emoji.textContent) !== '😎' || __cq.norm(bottom.textContent) !== 'СДАЛ ПРОЕКТ') {
        return { ok: false, message: 'Кнопка «Применить» должна поставить выбранный эмодзи и подпись.' };
      }
      __cq.setValue('#memeTextInput', '   ');
      applyBtn.click();
      await __cq.wait(20);
      if (__cq.norm(bottom.textContent) !== '...') {
        return { ok: false, message: 'При пустой подписи должно появиться «...».' };
      }
      const options = Array.from(select.options).map((option) => option.value);
      const phrases = ['СДАЛ ПРОЕКТ', 'НАШЁЛ БАГ', 'УРОК ЗАКОНЧИЛСЯ', 'СКАЧАЛ ИГРУ'];
      for (let i = 0; i < 3; i += 1) {
        randomBtn.click();
        await __cq.wait(20);
        const currentEmoji = __cq.norm(emoji.textContent);
        const currentBottom = __cq.norm(bottom.textContent);
        if (!options.includes(currentEmoji) || !phrases.includes(currentBottom)) {
          return { ok: false, message: 'Случайный мем должен выбирать эмодзи из списка и фразу из массива phrases.' };
        }
        if (select.value !== currentEmoji || input.value !== currentBottom) {
          return { ok: false, message: 'После случайного мема обнови и список эмодзи, и поле подписи.' };
        }
      }
      return { ok: true, message: 'Мем-генератор работает в ручном и случайном режиме!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: генератор паролей',
    desc: `Сделай полезный инструмент: пароль из случайных латинских букв и цифр нужной длины.`,
    goals: [
      `По клику ${inlineCode('#generateBtn')} прочитай длину из ${inlineCode('#passwordLength')}`,
      `Если длина меньше 6 — используй 6, если больше 16 — используй 16`,
      `Сгенерируй случайный пароль из латинских букв и цифр, выведи его в ${inlineCode('#passwordOutput')}`,
      `При каждом нажатии должен получаться новый пароль`
    ],
    theory: `<p>Случайный символ получают по индексу: ${inlineCode('alphabet[Math.floor(Math.random() * alphabet.length)]')}. Повтори это нужное число раз.</p><p>Длину из поля переведи через ${inlineCode('Number')}, а затем ограничь: ${inlineCode('Math.min(16, Math.max(6, length))')}. Не забывай, что пустое значение даст ${inlineCode('0')} после преобразования.</p><p>Собранный пароль выведи в отдельный блок. Для длинных паролей пригодится перенос строки в CSS.</p>${snippet("let password = '';\nfor (let i = 0; i < length; i += 1) {\n  password += alphabet[Math.floor(Math.random() * alphabet.length)];\n}")}`,
    starter: `<style>
  .password-app { text-align: center; }
  .password-hint { margin-bottom: 8px; color: #9f9bc8; font-size: 13px; }
  .password-row { display: flex; align-items: center; gap: 10px; margin: 10px 0 12px; text-align: left; }
  .password-row label { flex: 1; margin: 0; }
  .password-row input { width: 90px; margin: 0; text-align: center; }
  .password-output { min-height: 50px; display: grid; place-items: center; padding: 10px; border: 1px solid rgba(139,123,255,.35); border-radius: 12px; background: #0a0e20; color: #ffd166; font-family: Consolas, monospace; font-size: 18px; letter-spacing: .06em; overflow-wrap: anywhere; }
  .password-btn { margin: 12px auto 0; padding: 10px 22px; background: #ffd166; color: #14122b; border-radius: 12px; box-shadow: none; font-size: 14px; }
</style>
<div class="password-app">
  <h1>Генератор паролей</h1>
  <p class="password-hint">От 6 до 16 символов: латинские буквы и цифры.</p>
  <div class="password-row">
    <label for="passwordLength">Длина пароля</label>
    <input id="passwordLength" type="number" min="6" max="16" value="10">
  </div>
  <div id="passwordOutput" class="password-output" aria-live="polite">Нажми «Сгенерировать»</div>
  <button id="generateBtn" class="password-btn" type="button">Сгенерировать</button>
</div>
<script>
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const lengthInput = document.getElementById('passwordLength');
  const output = document.getElementById('passwordOutput');
  const generateBtn = document.getElementById('generateBtn');

  // По клику прочитай длину, ограничь её диапазоном 6–16,
  // сгенерируй случайный пароль и выведи его в output.
<\/script>`,
    test: async () => {
      const lengthInput = document.querySelector('#passwordLength');
      const output = document.querySelector('#passwordOutput');
      const button = document.querySelector('#generateBtn');
      if (!lengthInput || !output || !button) return { ok: false, message: 'Элементы генератора не найдены. Верни разметку из заготовки.' };
      const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      __cq.setValue('#passwordLength', '8');
      button.click();
      await __cq.wait(20);
      let value = String(output.textContent || '').trim();
      if (value.length !== 8 || Array.from(value).some((ch) => !alphabet.includes(ch))) {
        return { ok: false, message: 'Для длины 8 должен получиться пароль из 8 латинских букв и цифр.' };
      }
      __cq.setValue('#passwordLength', '99');
      button.click();
      await __cq.wait(20);
      if (String(output.textContent || '').trim().length !== 16) {
        return { ok: false, message: 'Слишком большая длина должна ограничиваться 16 символами.' };
      }
      __cq.setValue('#passwordLength', '3');
      button.click();
      await __cq.wait(20);
      if (String(output.textContent || '').trim().length !== 6) {
        return { ok: false, message: 'Слишком маленькая длина должна ограничиваться 6 символами.' };
      }
      __cq.setValue('#passwordLength', '12');
      button.click();
      await __cq.wait(20);
      const first = String(output.textContent || '').trim();
      button.click();
      await __cq.wait(20);
      const second = String(output.textContent || '').trim();
      if (first.length !== 12 || second.length !== 12 || first === second) {
        return { ok: false, message: 'При каждом нажатии должен получаться новый пароль длины 12.' };
      }
      return { ok: true, message: 'Генератор паролей ограничивает длину и создаёт случайные пароли!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: генератор команд',
    desc: `Помоги разделить класс на две команды. Введи имена через запятую, а программа перемешает их и раздаст по командам.`,
    goals: [
      `По клику ${inlineCode('#splitBtn')} прочитай имена из ${inlineCode('#namesInput')}: раздели по запятой, убери лишние пробелы и пустые элементы`,
      `Если имён меньше двух — выведи в ${inlineCode('#teamMessage')} «Добавь хотя бы два имени» и очисти обе команды`,
      `Иначе перемешай имена и раздели на две команды с разницей в размере не больше одного`,
      `Выведи участников как ${inlineCode('<li>')} в ${inlineCode('#team1')} и ${inlineCode('#team2')}, а в сообщении — «Команды готовы!»`
    ],
    theory: `<p>Строку удобно разделить методом ${inlineCode("input.value.split(',')")}. Затем каждый элемент очищают через ${inlineCode('trim()')}, а пустые отбрасывают с помощью ${inlineCode('filter(Boolean)')}.</p><p>Чтобы перемешать массив, можно пройти по нему и поменять текущий элемент со случайным: используй ${inlineCode('Math.random()')} и ${inlineCode('Math.floor')}.</p><p>После перемешивания раздели массив на две части. Если имён нечётное число, в одной команде будет на одного участника больше — это допустимо.</p>${snippet("const names = input.value.split(',').map((name) => name.trim()).filter(Boolean);\nconst shuffled = names.slice().sort(() => Math.random() - 0.5);")}`,
    starter: `<style>
  .teams-app { text-align: left; }
  .teams-hint { margin-bottom: 4px; color: #9f9bc8; font-size: 13px; }
  .teams-input { display: block; width: 100%; margin-bottom: 8px; padding: 10px 12px; border: 1px solid rgba(255,255,255,.16); border-radius: 10px; background: #0a0e20; color: #fff; font: inherit; font-size: 15px; outline: 0; resize: vertical; }
  .teams-input:focus { border-color: #8b7bff; box-shadow: 0 0 0 3px rgba(124,92,255,.18); }
  .teams-button { margin: 0 auto; padding: 10px 20px; background: #ffd166; color: #14122b; border-radius: 12px; box-shadow: none; font-size: 14px; }
  .teams-message { min-height: 22px; color: #8fe9ff; font-weight: 700; font-size: 13px; text-align: center; }
  .teams-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px; }
  .team { padding: 12px; border: 1px solid rgba(255,255,255,.12); border-radius: 12px; background: #171b36; }
  .team h2 { margin: 0 0 6px; font-size: 16px; }
  .team ul { margin: 0; padding-left: 18px; }
  .team li { margin: 3px 0; color: #fff; }
</style>
<div class="teams-app">
  <h1>Генератор команд</h1>
  <p class="teams-hint">Имена через запятую — например, Аня, Боря, Вера, Гоша.</p>
  <label for="namesInput">Список имён</label>
  <textarea id="namesInput" class="teams-input" rows="3">Аня, Боря, Вера, Гоша</textarea>
  <button id="splitBtn" class="teams-button" type="button">Разделить</button>
  <p id="teamMessage" class="teams-message">Введи имена и нажми кнопку.</p>
  <div class="teams-grid">
    <div class="team"><h2>Команда 1</h2><ul id="team1"></ul></div>
    <div class="team"><h2>Команда 2</h2><ul id="team2"></ul></div>
  </div>
</div>
<script>
  const namesInput = document.getElementById('namesInput');
  const splitBtn = document.getElementById('splitBtn');
  const message = document.getElementById('teamMessage');
  const team1 = document.getElementById('team1');
  const team2 = document.getElementById('team2');

  // Прочитай имена, очисти и раздели на две команды.
  // Если имён меньше двух — покажи сообщение и очисти списки.
  // Иначе перемешай имена и выведи li в team1 и team2.
<\/script>`,
    test: async () => {
      const input = document.querySelector('#namesInput');
      const button = document.querySelector('#splitBtn');
      const message = document.querySelector('#teamMessage');
      const team1 = document.querySelector('#team1');
      const team2 = document.querySelector('#team2');
      if (!input || !button || !message || !team1 || !team2) return { ok: false, message: 'Элементы генератора команд не найдены. Верни разметку из заготовки.' };
      const getTeam = (list) => Array.from(list.querySelectorAll('li')).map((li) => __cq.norm(li.textContent));
      __cq.setValue('#namesInput', 'Аня, Боря, Вера, Гоша');
      button.click();
      await __cq.wait(30);
      const names = ['Аня', 'Боря', 'Вера', 'Гоша'];
      const t1 = getTeam(team1);
      const t2 = getTeam(team2);
      if (t1.length !== 2 || t2.length !== 2) return { ok: false, message: 'Четыре имени должны разделиться на две команды по два участника.' };
      const all = t1.concat(t2).sort();
      if (JSON.stringify(all) !== JSON.stringify(names.slice().sort())) {
        return { ok: false, message: 'В командах должны оказаться все четыре имени, без потерь и повторов.' };
      }
      if (__cq.norm(message.textContent) !== 'Команды готовы!') return { ok: false, message: 'После успешного разделения нужно сообщение «Команды готовы!».' };
      __cq.setValue('#namesInput', 'Аня, Боря, Вера');
      button.click();
      await __cq.wait(30);
      const odd1 = getTeam(team1);
      const odd2 = getTeam(team2);
      if (Math.abs(odd1.length - odd2.length) > 1) return { ok: false, message: 'Для трёх имён команды должны отличаться по размеру максимум на одного участника.' };
      __cq.setValue('#namesInput', 'Аня');
      button.click();
      await __cq.wait(30);
      if (__cq.norm(message.textContent) !== 'Добавь хотя бы два имени' || getTeam(team1).length !== 0 || getTeam(team2).length !== 0) {
        return { ok: false, message: 'При одном имени нужно сообщение «Добавь хотя бы два имени» и пустые команды.' };
      }
      return { ok: true, message: 'Команды случайно разделяются, а малое число имён обрабатывается!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: пиксельный холст',
    desc: `Создай поле 4×4 из кнопок и научи их рисовать: клик по клетке включает и выключает цвет.`,
    goals: [
      `Создай в ${inlineCode('#pixelGrid')} 16 кнопок ${inlineCode('.pixel')} с ${inlineCode('type="button"')}`,
      `Клик по клетке переключает у неё класс ${inlineCode('painted')}`,
      `Кнопка ${inlineCode('#clearPixelsBtn')} снимает класс ${inlineCode('painted')} со всех клеток`
    ],
    theory: `<p>Сетку можно создать циклом: на каждой итерации создавай кнопку, добавляй класс ${inlineCode('pixel')} и вставляй в контейнер.</p><p>${inlineCode('classList.toggle')} включает и выключает рисование. Чтобы очистить все клетки сразу, найди их через ${inlineCode("grid.querySelectorAll('.pixel')")} и пройди по ним.</p><p>Размеры и расположение клеток уже заданы в CSS — сосредоточься на JavaScript.</p>${snippet("for (let i = 0; i < 9; i += 1) {\n  const cell = document.createElement('button');\n  grid.append(cell);\n}")}`,
    starter: `<style>
  .pixel-app { text-align: center; }
  .pixel-hint { margin-bottom: 6px; color: #9f9bc8; font-size: 13px; }
  .pixel-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 14px auto; max-width: 296px; }
  .pixel { width: 100%; aspect-ratio: 1; margin: 0; padding: 0; border: 1px solid rgba(255,255,255,.14); border-radius: 8px; background: #111633; box-shadow: none; cursor: pointer; }
  .pixel:hover { background: #1b2450; transform: none; }
  .pixel.painted { background: #8b7bff; border-color: #22d3ee; box-shadow: 0 0 12px rgba(139,123,255,.5); }
  .pixel-clear { margin: 0 auto; padding: 8px 16px; background: transparent; color: #bdbbe0; border: 1px solid rgba(255,255,255,.16); box-shadow: none; font-size: 13px; }
</style>
<div class="pixel-app">
  <h1>Пиксельный холст</h1>
  <p class="pixel-hint">Нажимай на клетки, чтобы рисовать.</p>
  <div id="pixelGrid" class="pixel-grid" aria-label="Холст 4 на 4"></div>
  <button id="clearPixelsBtn" class="pixel-clear" type="button">Очистить</button>
</div>
<script>
  const grid = document.getElementById('pixelGrid');
  const clearBtn = document.getElementById('clearPixelsBtn');

  // Создай 16 кнопок .pixel внутри grid.
  // Клик по клетке переключает класс painted.
  // Кнопка «Очистить» снимает painted со всех клеток.
<\/script>`,
    test: async () => {
      const grid = document.querySelector('#pixelGrid');
      const clearBtn = document.querySelector('#clearPixelsBtn');
      if (!grid || !clearBtn) return { ok: false, message: 'Элементы холста не найдены. Верни разметку из заготовки.' };
      let cells = Array.from(grid.querySelectorAll('.pixel'));
      if (cells.length !== 16) return { ok: false, message: `В холсте должно быть 16 клеток .pixel, сейчас ${cells.length}.` };
      if (cells.some((cell) => cell.tagName !== 'BUTTON' || cell.getAttribute('type') !== 'button')) {
        return { ok: false, message: 'Каждая клетка должна быть кнопкой <code>&lt;button type="button"&gt;</code>.' };
      }
      cells[0].click();
      cells[5].click();
      await __cq.wait(20);
      if (!cells[0].classList.contains('painted') || !cells[5].classList.contains('painted')) {
        return { ok: false, message: 'Клик по клетке должен включать класс painted.' };
      }
      cells[0].click();
      await __cq.wait(20);
      if (cells[0].classList.contains('painted') || grid.querySelectorAll('.pixel.painted').length !== 1) {
        return { ok: false, message: 'Повторный клик должен выключать painted у этой клетки.' };
      }
      clearBtn.click();
      await __cq.wait(20);
      if (grid.querySelectorAll('.pixel.painted').length !== 0) {
        return { ok: false, message: 'Кнопка «Очистить» должна снять painted со всех клеток.' };
      }
      return { ok: true, message: 'Пиксельный холст создаёт сетку и позволяет рисовать!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: космический квест',
    desc: `Собери интерактивную историю. Игрок выбирает путь, а сцены меняются по данным из объекта story.`,
    goals: [
      `При загрузке и после выбора показывай сцену ${inlineCode('story[current]')}: эмодзи в ${inlineCode('#questScene')}, текст в ${inlineCode('#questText')}, кнопки выборов в ${inlineCode('#questChoices')}`,
      `Клик по выбору открывает сцену ${inlineCode('choice.next')}`,
      `Если выборов нет, список кнопок должен быть пустым`,
      `Кнопка ${inlineCode('#questResetBtn')} возвращает в сцену ${inlineCode('start')}`
    ],
    theory: `<p>История хранится в объекте: у каждой сцены есть эмодзи, текст и массив выборов. Текущая сцена — это ключ, например ${inlineCode("'start'")}.</p><p>Функция ${inlineCode('render()')} читает сцену по ключу и перерисовывает интерфейс. Перед добавлением кнопок очисти контейнер: ${inlineCode("choices.innerHTML = ''")}.</p><p>Для каждого выбора создай кнопку и повесь обработчик, который меняет ${inlineCode('current')} и снова вызывает ${inlineCode('render()')}.</p>${snippet("let current = 'start';\nfunction render() {\n  const scene = story[current];\n  sceneText.textContent = scene.text;\n}")}`,
    starter: `<style>
  .quest-app { text-align: center; }
  .quest-hint { margin: 0 0 4px; color: #9f9bc8; font-size: 13px; }
  .quest-scene { font-size: 58px; line-height: 1; margin: 8px 0; }
  .quest-text { min-height: 52px; font-size: 16px; font-weight: 600; color: #f4f1ff; }
  .quest-choices { display: flex; flex-direction: column; gap: 8px; margin: 12px 0; }
  .quest-choice { margin: 0; padding: 10px 14px; border: 1px solid rgba(255,255,255,.16); border-radius: 12px; background: #202a58; color: #fff; box-shadow: none; font-size: 14px; }
  .quest-choice:hover { background: #2b376f; transform: translateY(-1px); }
  .quest-reset { margin: 0 auto; padding: 8px 16px; background: transparent; color: #bdbbe0; border: 1px solid rgba(255,255,255,.16); box-shadow: none; font-size: 13px; }
</style>
<div class="quest-app">
  <h1>Космический квест</h1>
  <p class="quest-hint">Выбирай путь и посмотри, куда он приведёт.</p>
  <div id="questScene" class="quest-scene">🚀</div>
  <p id="questText" class="quest-text">Ты на старте. Куда полетим?</p>
  <div id="questChoices" class="quest-choices"></div>
  <button id="questResetBtn" class="quest-reset" type="button">Начать заново</button>
</div>
<script>
  const story = {
    start: { emoji: '🚀', text: 'Ты на старте. Куда полетим?', choices: [{ label: 'На Марс', next: 'mars' }, { label: 'На Венеру', next: 'venus' }] },
    mars: { emoji: '🔴', text: 'Марс красный и пыльный. Впереди база и кратер.', choices: [{ label: 'К базе', next: 'base' }, { label: 'К кратеру', next: 'crater' }] },
    venus: { emoji: '🟠', text: 'Венера окутана облаками. Слышен сигнал.', choices: [{ label: 'К сигналу', next: 'signal' }, { label: 'Назад', next: 'start' }] },
    base: { emoji: '🏠', text: 'Ты нашёл базу. Внутри ждёт карта сокровищ!', choices: [] },
    crater: { emoji: '💎', text: 'В кратере спрятан кристалл. Ты стал героем!', choices: [] },
    signal: { emoji: '📡', text: 'Сигнал привёл к спутнику. Ты восстановил связь!', choices: [] }
  };
  const sceneEl = document.getElementById('questScene');
  const textEl = document.getElementById('questText');
  const choicesEl = document.getElementById('questChoices');
  const resetBtn = document.getElementById('questResetBtn');
  let current = 'start';

  // Напиши функции render и обработчики выбора сцены.
  // При загрузке должна открыться сцена start.
<\/script>`,
    test: async () => {
      const scene = document.querySelector('#questScene');
      const text = document.querySelector('#questText');
      const choices = document.querySelector('#questChoices');
      const resetBtn = document.querySelector('#questResetBtn');
      if (!scene || !text || !choices || !resetBtn) return { ok: false, message: 'Элементы квеста не найдены. Верни разметку из заготовки.' };
      const labels = () => Array.from(choices.querySelectorAll('button')).map((button) => __cq.norm(button.textContent));
      const clickLabel = (label) => {
        const button = Array.from(choices.querySelectorAll('button')).find((item) => __cq.norm(item.textContent) === label);
        if (button) button.click();
      };
      if (__cq.norm(text.textContent) !== 'Ты на старте. Куда полетим?' || __cq.norm(scene.textContent) !== '🚀' || !labels().includes('На Марс') || !labels().includes('На Венеру')) {
        return { ok: false, message: 'На старте должны быть сцена 🚀, текст и две кнопки выбора.' };
      }
      clickLabel('На Марс');
      await __cq.wait(20);
      if (__cq.norm(scene.textContent) !== '🔴' || !labels().includes('К базе') || !labels().includes('К кратеру')) {
        return { ok: false, message: 'Выбор «На Марс» должен открыть сцену Марса с её вариантами.' };
      }
      clickLabel('К базе');
      await __cq.wait(20);
      if (__cq.norm(scene.textContent) !== '🏠' || labels().length !== 0) {
        return { ok: false, message: 'Конечная сцена должна показывать эмодзи 🏠 и не иметь кнопок выбора.' };
      }
      resetBtn.click();
      await __cq.wait(20);
      if (__cq.norm(text.textContent) !== 'Ты на старте. Куда полетим?' || !labels().includes('На Венеру')) {
        return { ok: false, message: 'Кнопка «Начать заново» должна вернуть сцену start.' };
      }
      return { ok: true, message: 'Квест переходит между сценами и умеет начинаться заново!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: крестики-нолики',
    desc: `Собери игру для двоих: поле 3×3, по очереди ставят X и O, а программа определяет победителя или ничью.`,
    goals: [
      `Создай в ${inlineCode('#ticBoard')} 9 кнопок ${inlineCode('.tic-cell')}`,
      `По клику на пустую клетку ставь текущий символ и передавай ход`,
      `В занятую клетку ходить нельзя; после окончания игры поле не меняется`,
      `После каждого хода проверяй восемь линий: при победе выведи «Победил X!» или «Победил O!»`,
      `Если все клетки заняты без победителя — выведи «Ничья!»`,
      `Кнопка ${inlineCode('#ticResetBtn')} начинает новую игру`
    ],
    theory: `<p>Игровое поле — это девять клеток. Состояние поля удобно хранить как массив из девяти строк, а отображение обновлять по нему.</p><p>Восемь выигрышных линий — это тройки индексов. Проверь, что все три клетки линии совпадают и не пусты.</p><p>Не забудь про занятые клетки и завершённую игру: после победы клики не должны менять поле. Кнопка новой игры обнуляет поле, ход и результат.</p>${snippet("const lines = [[0,1,2],[3,4,5],[6,7,8]];\nconst winner = lines.some((line) => {\n  return board[line[0]] && board[line[0]] === board[line[1]] && board[line[1]] === board[line[2]];\n});")}`,
    starter: `<style>
  .tic-app { text-align: center; }
  .tic-hint { margin-bottom: 4px; color: #9f9bc8; font-size: 13px; }
  .tic-turn { margin: 6px 0 10px; font-size: 15px; font-weight: 700; color: #ffd166; }
  .tic-board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; width: min(100%, 240px); margin: 0 auto; }
  .tic-cell { width: 100%; aspect-ratio: 1; margin: 0; padding: 0; display: grid; place-items: center; background: #171b36; color: #fff; border: 1px solid rgba(255,255,255,.14); border-radius: 12px; font-size: 34px; font-weight: 800; box-shadow: none; cursor: pointer; }
  .tic-cell:hover { background: #202a58; transform: none; }
  .tic-result { min-height: 24px; margin: 12px 0 4px; font-size: 17px; font-weight: 800; color: #34d399; }
  .tic-reset { margin: 0 auto; padding: 8px 16px; background: transparent; color: #bdbbe0; border: 1px solid rgba(255,255,255,.16); box-shadow: none; font-size: 13px; }
</style>
<div class="tic-app">
  <h1>Крестики-нолики</h1>
  <p class="tic-hint">Игра для двоих: X ходит первым.</p>
  <p id="ticTurn" class="tic-turn">Ходит X</p>
  <div id="ticBoard" class="tic-board" role="grid" aria-label="Игровое поле 3 на 3"></div>
  <p id="ticResult" class="tic-result"></p>
  <button id="ticResetBtn" class="tic-reset" type="button">Новая игра</button>
</div>
<script>
  const boardEl = document.getElementById('ticBoard');
  const turnLabel = document.getElementById('ticTurn');
  const result = document.getElementById('ticResult');
  const resetBtn = document.getElementById('ticResetBtn');
  let board = Array(9).fill('');
  let currentPlayer = 'X';
  let gameOver = false;

  // Создай 9 клеток и научи игру ходам X и O.
  // Проверяй победителя и ничью, блокируй поле после окончания.
<\/script>`,
    test: async () => {
      const boardEl = document.querySelector('#ticBoard');
      const turnLabel = document.querySelector('#ticTurn');
      const result = document.querySelector('#ticResult');
      const resetBtn = document.querySelector('#ticResetBtn');
      if (!boardEl || !turnLabel || !result || !resetBtn) return { ok: false, message: 'Элементы игры не найдены. Верни разметку из заготовки.' };
      let cells = Array.from(boardEl.querySelectorAll('.tic-cell'));
      if (cells.length !== 9) return { ok: false, message: `Нужно 9 клеток .tic-cell, сейчас ${cells.length}.` };
      if (__cq.norm(turnLabel.textContent) !== 'Ходит X' || __cq.norm(result.textContent) !== '') {
        return { ok: false, message: 'Начальное состояние: «Ходит X» и пустой результат.' };
      }
      cells[0].click();
      cells[0].click();
      await __cq.wait(20);
      if (__cq.norm(cells[0].textContent) !== 'X' || __cq.norm(turnLabel.textContent) !== 'Ходит O') {
        return { ok: false, message: 'В занятую клетку повторно ходить нельзя, после первого хода должен быть ход O.' };
      }
      cells[3].click();
      cells[1].click();
      cells[4].click();
      cells[2].click();
      await __cq.wait(20);
      if (__cq.norm(result.textContent) !== 'Победил X!') {
        return { ok: false, message: 'После линии 0–1–2 должен победить X!' };
      }
      cells[5].click();
      await __cq.wait(20);
      if (__cq.norm(cells[5].textContent) !== '') {
        return { ok: false, message: 'После окончания игры поле не должно меняться.' };
      }
      resetBtn.click();
      await __cq.wait(20);
      cells = Array.from(boardEl.querySelectorAll('.tic-cell'));
      if (cells.some((cell) => __cq.norm(cell.textContent) !== '') || __cq.norm(turnLabel.textContent) !== 'Ходит X' || __cq.norm(result.textContent) !== '') {
        return { ok: false, message: 'Новая игра должна очистить поле, ход и результат.' };
      }
      const drawMoves = [0, 1, 2, 4, 3, 5, 7, 6, 8];
      drawMoves.forEach((index) => cells[index].click());
      await __cq.wait(20);
      if (__cq.norm(result.textContent) !== 'Ничья!') {
        return { ok: false, message: 'При заполненном поле без победителя должна быть «Ничья!».' };
      }
      return { ok: true, message: 'Крестики-нолики определяют победу, ничью и сбрасывают игру!' };
    }
  }
];

const STEP_INFO = {
  html: [
    {
      title: 'Шаг 1',
      subtitle: 'Основа',
      description: 'Теги, абзацы, списки, ссылки, кнопки и первые атрибуты.',
      guide: `<p><strong>HTML — это структура страницы.</strong> Браузер читает теги и строит из них дерево элементов — DOM. Это дерево можно увидеть в DevTools: правый клик по элементу → «Просмотреть код».</p>
<p><strong>Как устроен элемент.</strong> Обычно у него есть открывающий тег, содержимое и закрывающий тег. Например, <code>&lt;p&gt;Текст&lt;/p&gt;</code>. У некоторых элементов закрывающего тега нет.</p>
<h4>Что важно помнить</h4>
<ul>
<li><code>&lt;h1&gt;…&lt;h6&gt;</code> — заголовки разных уровней; <code>h1</code> обычно один на странице.</li>
<li><code>&lt;p&gt;</code> — абзац, <code>&lt;ul&gt;/&lt;ol&gt;</code> — списки, <code>&lt;li&gt;</code> — их пункты.</li>
<li><code>&lt;a href="..."&gt;</code> — ссылка, <code>&lt;button&gt;</code> — кнопка.</li>
<li><code>id</code> уникален на странице, а <code>class</code> можно повторять.</li>
</ul>
${snippet('<section id="start">\n  <h2>Заголовок</h2>\n  <p>Текст с <strong>важным</strong> словом.</p>\n  <a href="#start">Ссылка</a>\n</section>')}
<p>Хорошая разметка понятна даже без стилей. Если текст на странице выглядит как один сплошной кусок, проверь, не забыл ли ты абзацы и списки.</p>`
    },
    {
      title: 'Шаг 2',
      subtitle: 'Структура',
      description: 'Семантика, таблицы, формы, изображения, вложенные списки и доступность.',
      guide: `<p>На втором шаге разметка становится серьёзнее. Странице нужны не только теги, но и <strong>смысл</strong>: где шапка, где навигация, где основное содержание.</p>
<h4>Семантика</h4>
<p><code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code> и <code>&lt;footer&gt;</code> объясняют роль блока. Они помогают поисковикам и программам чтения с экрана.</p>
<h4>Таблицы</h4>
<p><code>&lt;table&gt;</code> состоит из строк <code>&lt;tr&gt;</code> и ячеек <code>&lt;th&gt;</code>/<code>&lt;td&gt;</code>. Для смысловых частей есть <code>&lt;caption&gt;</code>, <code>&lt;thead&gt;</code>, <code>&lt;tbody&gt;</code> и <code>&lt;tfoot&gt;</code>. Объединение ячеек делают атрибутом <code>colspan</code>.</p>
<h4>Формы и доступность</h4>
<p>У поля должна быть подпись <code>&lt;label for="..."&gt;</code>, связанная с полем через одинаковый <code>id</code>. Для email используй <code>type="email"</code>, для обязательного поля — <code>required</code>. Кнопка отправки — <code>&lt;button type="submit"&gt;</code>.</p>
${snippet('<label for="nick">Ник</label>\n<input id="nick" name="nick" type="text" required>')}
<p>У изображения обязателен <code>alt</code> — короткое описание. Если нужна подпись, оберни картинку в <code>&lt;figure&gt;</code> и добавь <code>&lt;figcaption&gt;</code>. Для раскрывающихся ответов пригодятся <code>&lt;details&gt;</code> и <code>&lt;summary&gt;</code>.</p>
<p>Ссылки внутри страницы работают через якоря: ссылка ведёт на <code>#id</code>, а у нужного раздела должен быть такой же <code>id</code>.</p>`
    }
  ],
  js: [
    {
      title: 'Шаг 1',
      subtitle: 'Основа',
      description: 'DOM, переменные, условия, функции и события.',
      guide: `<p><strong>JavaScript оживляет страницу.</strong> Он находит элементы, читает их содержимое и меняет его после действий пользователя.</p>
<p>Элемент находят через <code>document.getElementById(...)</code> или <code>document.querySelector(...)</code>. Затем меняют <code>textContent</code>, <code>style</code> или <code>value</code>.</p>
<h4>База языка</h4>
<ul>
<li><code>const</code> и <code>let</code> — переменные; <code>let</code> можно менять.</li>
<li>Числа, строки, <code>true/false</code> — основные типы значений.</li>
<li><code>if/else</code> выбирает действие, функция возвращает результат.</li>
<li><code>addEventListener('click', ...)</code> ждёт действие пользователя.</li>
</ul>
${snippet("const button = document.querySelector('#demo');\nlet clicks = 0;\nbutton.addEventListener('click', () => {\n  clicks = clicks + 1;\n  console.log('Кликов:', clicks);\n});")}
<p>Если что-то не работает, открой консоль DevTools. Красная ошибка показывает, в какой строке проблема. Часто помогает <code>console.log</code> перед действием.</p>`
    },
    {
      title: 'Шаг 2',
      subtitle: 'DOM и логика',
      description: 'Значения, коллекции, классы, массивы, создание элементов и состояние.',
      guide: `<p>Второй шаг — про настоящие мини-приложения. Здесь важно не просто найти кнопку, а хранить состояние и обновлять сразу несколько частей интерфейса.</p>
<h4>Значения из полей</h4>
<p>У поля ввода значение лежит в <code>input.value</code>. Это всегда строка, поэтому для чисел используй <code>Number(...)</code>. Лишние пробелы убирает <code>trim()</code>.</p>
<h4>Несколько элементов</h4>
<p><code>querySelectorAll(...)</code> возвращает коллекцию. Её перебирают через <code>forEach</code>. Массивы умеют <code>push</code>, <code>map</code> и <code>filter</code>; элементы массива могут быть объектами.</p>
${snippet("const buttons = document.querySelectorAll('.demo-btn');\nbuttons.forEach((button) => {\n  button.addEventListener('click', () => {\n    button.classList.toggle('active');\n  });\n});")}
<h4>Классы, данные и элементы</h4>
<ul>
<li><code>element.classList.add/remove/toggle</code> — управление классами.</li>
<li><code>element.dataset</code> — доступ к <code>data-*</code> атрибутам.</li>
<li><code>document.createElement</code>, <code>append</code> и <code>remove</code> — создание и удаление элементов.</li>
<li><code>disabled = true</code> запрещает повторное нажатие.</li>
</ul>
<p>Планируй состояние: что хранить в переменных, а что брать из DOM. Если логика стала запутанной, вынеси её в маленькую функцию и проверяй каждый шаг через <code>console.log</code>.</p>`
    }
  ],
  css: [
    {
      title: 'Шаг 1',
      subtitle: 'Основа',
      description: 'Селекторы, цвета, отступы, рамки и базовый flexbox.',
      guide: `<p><strong>CSS описывает внешний вид.</strong> Правило состоит из селектора и списка свойств в фигурных скобках.</p>
<h4>Селекторы</h4>
<ul>
<li><code>h1</code> — все заголовки h1.</li>
<li><code>.card</code> — все элементы с классом <code>card</code>.</li>
<li><code>#main</code> — элемент с <code>id</code>.</li>
</ul>
<p>Если два правила одинаковы по силе, работает то, что написано ниже. Более конкретный селектор обычно важнее.</p>
${snippet('.panel {\n  color: #ff9f1c;\n  padding: 16px;\n  border: 1px solid #8b7bff;\n  border-radius: 12px;\n}')}
<h4>Блочная модель</h4>
<p>Размер блока складывается из содержимого, <code>padding</code>, <code>border</code> и <code>margin</code>. <code>padding</code> — внутри рамки, <code>margin</code> — снаружи.</p>
<p><code>display: flex</code> превращает контейнер в гибкую строку. <code>justify-content</code> выравнивает элементы по горизонтали, <code>gap</code> задаёт расстояние между ними.</p>`
    },
    {
      title: 'Шаг 2',
      subtitle: 'Стиль и сетка',
      description: 'Псевдоклассы, переходы, переменные, Grid, позиционирование и медиазапросы.',
      guide: `<p>На втором шаге ты управляешь не только отдельным элементом, но и его состояниями, сеткой и поведением на разных экранах.</p>
<h4>Псевдоклассы и псевдоэлементы</h4>
<p><code>:hover</code>, <code>:focus</code>, <code>:nth-child(...)</code> и <code>:last-child</code> выбирают элемент в особом состоянии или по позиции. <code>::before</code> и <code>::after</code> добавляют содержимое до и после элемента.</p>
${snippet('.hint::before {\n  content: "★ ";\n  color: #ffd166;\n}')}
<h4>Плавность и переменные</h4>
<p><code>transition</code> делает изменение плавным, а <code>transform</code> двигает или масштабирует элемент. Свойства <code>--name</code> и <code>var(--name)</code> помогают менять цвет в одном месте.</p>
<h4>Раскладка</h4>
<ul>
<li><code>flex-wrap: wrap</code> переносит элементы на новую строку.</li>
<li><code>display: grid</code> и <code>grid-template-columns</code> создают сетку.</li>
<li><code>position: relative/absolute/sticky</code> управляет положением.</li>
<li><code>@media (max-width: ...)</code> меняет стили на узком экране.</li>
</ul>
<p>Проверяй, как выглядит карточка с разной длиной текста и на узком экране. Хороший стиль не ломает раскладку.</p>`
    }
  ],
  pro: [
    {
      title: 'Шаг 1',
      subtitle: 'Практика',
      description: 'Сложные селекторы, таблицы, формы, циклы и работа с DOM.',
      guide: `<p>Здесь ты соединяешь HTML, CSS и JavaScript в одном задании. Главный навык — разбивать большую задачу на маленькие проверяемые шаги.</p>
<h4>Как действовать</h4>
<ul>
<li>Сначала пойми, какие элементы уже есть в заготовке.</li>
<li>Затем реши, какое состояние хранить в переменных.</li>
<li>После этого по одному добавляй обработчики событий.</li>
<li>Проверяй результат после каждого изменения.</li>
</ul>
${snippet("const button = document.querySelector('#action');\nbutton.addEventListener('click', () => {\n  console.log('Кнопка нажата');\n});")}
<p>Если ошибка непонятна, смотри консоль и дерево элементов. Проверяй не только «работает ли при клике», но и пустой ввод, повторные нажатия и крайние случаи.</p>`
    },
    {
      title: 'Шаг 2',
      subtitle: 'Мини-проекты',
      description: 'Идеи небольших приложений: игры, помощники и интерактивные истории.',
      guide: `<p>Мини-проект — это маленькое приложение, которое можно показать друзьям. В редакторе три вкладки: <strong>HTML</strong>, <strong>CSS</strong> и <strong>JS</strong>. Они собираются в один проект.</p>
<p>HTML-вкладка отвечает за разметку, CSS-вкладка — за оформление, JS-вкладка — за поведение. Не нужно вставлять теги <code>&lt;style&gt;</code> и <code>&lt;script&gt;</code> в HTML-вкладку: стили и скрипт живут в своих вкладках.</p>
<h4>План работы</h4>
<ol>
<li>Собери HTML-каркас: заголовок, кнопки, поля и место для результата.</li>
<li>Добавь стили, чтобы было понятно, куда нажимать.</li>
<li>Храни состояние в переменных: счёт, список элементов, текущий вопрос.</li>
<li>Опиши события: что происходит при клике, вводе или отправке формы.</li>
<li>Проверь пустой ввод, повторный клик и завершение игры.</li>
</ol>
${snippet("const state = { score: 0 };\nconst scoreText = document.querySelector('#score');\n\nfunction render() {\n  scoreText.textContent = 'Очки: ' + state.score;\n}")}
<h4>Как выбрать проект</h4>
<p>Начни с того, во что тебе интересно играть самому: кот-кликер, счётчик очков, питомец, конструктор пиццы, мем-генератор, генератор паролей, генератор команд, пиксельный холст, космический квест или крестики-нолики.</p>
<p>Сначала сделай минимальную рабочую версию. Затем добавь одну-две детали: анимацию, звук, новую кнопку или правило. Не пытайся написать всё сразу — маленькие шаги надёжнее.</p>`
    }
  ]
};

const RAW_BLOCKS = [HTML_BLOCK, JS_BLOCK, CSS_BLOCK, PRO_BLOCK];
const STEP2_TASKS_BY_ID = {
  html: HTML_STEP2_TASKS,
  js: JS_STEP2_TASKS,
  css: CSS_STEP2_TASKS,
  pro: PRO_STEP2_TASKS
};

const BLOCKS = RAW_BLOCKS.map(function (block) {
  const stepDefs = STEP_INFO[block.id] || [];
  const stepTaskLists = [block.tasks, STEP2_TASKS_BY_ID[block.id] || []];
  const allTasks = [];
  const steps = stepTaskLists.map(function (tasks, stepIndex) {
    const startIndex = allTasks.length;
    const stepTasks = tasks.map(function (task) {
      const stepTask = Object.assign({}, task, { step: stepIndex });
      allTasks.push(stepTask);
      return stepTask;
    });
    const meta = stepDefs[stepIndex] || {};
    return {
      index: stepIndex,
      title: meta.title || ('Шаг ' + (stepIndex + 1)),
      subtitle: meta.subtitle || '',
      description: meta.description || '',
      guide: meta.guide || '',
      startIndex: startIndex,
      tasks: stepTasks
    };
  });
  return Object.assign({}, block, { steps: steps, tasks: allTasks });
});

const $ = (selector, root) => (root || document).querySelector(selector);
const STORAGE_KEY = 'codequest-course-v1';
const CLOSE_SCRIPT_TAG = '<' + '/script>';
const TOTAL_TASKS = BLOCKS.reduce(function (sum, block) { return sum + block.tasks.length; }, 0);
const EDITOR_META = {
  html: { fileName: 'index.html', langTag: 'HTML', mode: 'htmlmixed' },
  js: { fileName: 'script.js', langTag: 'JS', mode: 'javascript' },
  css: { fileName: 'style.css', langTag: 'CSS', mode: 'css' },
  project: { fileName: 'project.html', langTag: 'HTML + CSS + JS', mode: 'htmlmixed' }
};
const PROJECT_FILE_ORDER = ['html', 'css', 'js'];
const PROJECT_FILE_META = {
  html: { label: 'HTML', fileName: 'index.html', langTag: 'HTML', mode: 'htmlmixed' },
  css: { label: 'CSS', fileName: 'style.css', langTag: 'CSS', mode: 'css' },
  js: { label: 'JS', fileName: 'script.js', langTag: 'JS', mode: 'javascript' }
};

const BASE_PREVIEW_CSS = `
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding: 26px 16px;
    font-family: "Segoe UI", system-ui, -apple-system, "Noto Sans", Roboto, Arial, sans-serif;
    color: #e7e6ff;
    background:
      radial-gradient(560px 340px at 10% 0%, rgba(124, 92, 255, .34), transparent 65%),
      radial-gradient(540px 340px at 100% 100%, rgba(34, 211, 238, .2), transparent 60%),
      #0c1024;
  }
  .card {
    width: min(100%, 460px);
    margin: auto 0;
    padding: 26px 26px 24px;
    color: #bdbbe0;
    background: #171b36;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 22px;
    box-shadow: 0 24px 60px rgba(0, 0, 0, .45), inset 0 1px 0 rgba(255, 255, 255, .06);
    text-align: left;
  }
  h1 { margin: 0 0 12px; font-size: 30px; line-height: 1.15; color: #ffffff; letter-spacing: -.01em; }
  h2 { margin: 18px 0 8px; font-size: 22px; line-height: 1.2; color: #ffffff; }
  h3 { margin: 14px 0 6px; font-size: 18px; line-height: 1.25; color: #ffffff; }
  p { margin: 0 0 14px; font-size: 16px; line-height: 1.55; color: #bdbbe0; }
  p:last-child { margin-bottom: 0; }
  ul, ol { margin: 8px 0 16px; padding-left: 22px; }
  li { margin: 5px 0; font-size: 16px; line-height: 1.5; color: #cfccec; }
  a { color: #8fe9ff; text-decoration: underline; text-underline-offset: 2px; }
  strong { color: #ffffff; font-weight: 800; }
  em { color: #d7cbff; font-style: italic; }
  button {
    display: block;
    margin: 14px auto 0;
    padding: 12px 22px;
    border: 0;
    border-radius: 14px;
    background: #ffd166;
    color: #14122b;
    font: inherit;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 8px 22px rgba(255, 193, 84, .22);
    transition: transform .15s ease, filter .15s ease;
  }
  button:hover { transform: translateY(-2px); filter: brightness(1.04); }
  button:active { transform: translateY(1px); }
  label { display: block; margin-bottom: 6px; font-size: 14px; color: #cfccec; }
  input {
    display: block;
    width: 100%;
    margin-bottom: 4px;
    padding: 10px 12px;
    border: 1px solid rgba(255, 255, 255, .16);
    border-radius: 10px;
    background: #0a0e20;
    color: #ffffff;
    font: inherit;
    font-size: 15px;
    outline: 0;
  }
  input:focus { border-color: #8b7bff; box-shadow: 0 0 0 3px rgba(124, 92, 255, .18); }
  table { width: 100%; border-collapse: collapse; margin: 8px 0 16px; }
  th, td { padding: 8px 10px; border: 1px solid rgba(255, 255, 255, .14); text-align: left; font-size: 14px; }
  th { background: rgba(255, 255, 255, .06); color: #ffffff; font-weight: 700; }
  .lamp-wrap { display: flex; justify-content: center; margin: 16px 0 18px; }
  .lamp {
    width: 92px;
    height: 92px;
    border-radius: 50%;
    background: #2a3160;
    border: 4px solid #3a4180;
    box-shadow: inset 0 0 20px rgba(0, 0, 0, .3);
    transition: background .2s ease, box-shadow .2s ease, border-color .2s ease;
  }
  .lamp.on {
    background: #ffd166;
    border-color: #ffe3a1;
    box-shadow: 0 0 42px rgba(255, 209, 102, .55);
  }
  .box {
    padding: 0;
    margin: 0;
    background: #0f1530;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 12px;
    color: #e7e6ff;
    line-height: 1.55;
  }
  .row { display: block; }
  .member {
    padding: 14px 12px;
    border: 1px solid rgba(255, 255, 255, .1);
    border-radius: 12px;
    background: #1b2148;
    color: #e7e6ff;
    text-align: center;
    font-weight: 700;
  }
  .cq-empty {
    padding: 26px 18px;
    border: 1px dashed rgba(255, 255, 255, .22);
    border-radius: 16px;
    color: #9b96c6;
    font-size: 14px;
    line-height: 1.5;
    text-align: center;
  }
`;

/* ── Ссылки на элементы ─────────────────────────────── */
const blocksNav = $('#blocksNav');
const scoreBox = $('#scoreBox');
const scoreStar = $('#scoreStar');
const scoreText = $('#scoreText');
const resetAllBtn = $('#resetAllBtn');
const mapTitle = $('#mapTitle');
const mapCount = $('#mapCount');
const stepTabs = $('#stepTabs');
const levelRail = $('#levelRail');
const stepGuide = $('#stepGuide');
const stepGuideTitle = $('#stepGuideTitle');
const stepGuideBody = $('#stepGuideBody');
const taskPanel = document.querySelector('.task-panel');
const taskBadge = $('#taskBadge');
const taskTag = $('#taskTag');
const taskTitle = $('#taskTitle');
const taskDesc = $('#taskDesc');
const taskGoals = $('#taskGoals');
const taskTheory = $('#taskTheory');
const taskTheoryBody = $('#taskTheoryBody');
const editorPanel = $('#editorPanel');
const singleFileTab = $('#singleFileTab');
const editorFiles = $('#editorFiles');
const fileName = $('#fileName');
const langTag = $('#langTag');
const editor = $('#editor');
let editorCM = null;
let projectFiles = { html: '', css: '', js: '' };
let activeProjectFile = 'html';
let projectFileByTask = {};
const checkBtn = $('#checkBtn');
const restoreBtn = $('#restoreBtn');
const feedback = $('#feedback');
const preview = $('#preview');
const confirmModal = $('#confirmModal');
const confirmResetBtn = $('#confirmResetBtn');
const confirmCancelBtn = $('#confirmCancelBtn');
const finishModal = $('#finishModal');
const confetti = $('#confetti');
const finishCloseX = $('#finishCloseX');
const finishTrophy = $('#finishTrophy');
const finishTitle = $('#finishTitle');
const finishLead = $('#finishLead');
const finishList = $('#finishList');
const finishActions = $('#finishActions');

/* ── Состояние ──────────────────────────────────────── */
let state = loadState();
let currentRid = 0;
let previewTimer = null;
let pendingCheck = null;
let lastGuideKey = null;

function currentBlock() {
  return BLOCKS[state.block];
}

function currentTaskIndex() {
  return state.blocks[state.block].lastTask;
}

function currentTask() {
  return currentBlock().tasks[currentTaskIndex()];
}

function currentStepIndex() {
  return currentTask().step;
}

function currentStep() {
  return currentBlock().steps[currentStepIndex()];
}

function allPassedCount() {
  return state.blocks.reduce(function (sum, blockState) {
    return sum + blockState.passed.filter(Boolean).length;
  }, 0);
}

function freshState() {
  return {
    block: 0,
    blocks: BLOCKS.map(function (block) {
      return {
        lastTask: 0,
        stepLast: block.steps.map(function (step) { return step.startIndex; }),
        passed: block.tasks.map(function () { return false; }),
        codes: block.tasks.map(function (task) { return task.starter; })
      };
    })
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const saved = JSON.parse(raw);
    const fresh = freshState();
    if (saved && Number.isInteger(saved.block) && saved.block >= 0 && saved.block < BLOCKS.length) {
      fresh.block = saved.block;
    }
    if (saved && Array.isArray(saved.blocks)) {
      BLOCKS.forEach(function (block, blockIndex) {
        const savedBlock = saved.blocks[blockIndex];
        if (!savedBlock || typeof savedBlock !== 'object') return;
        const freshBlock = fresh.blocks[blockIndex];
        if (Number.isInteger(savedBlock.lastTask)) {
          freshBlock.lastTask = Math.min(Math.max(savedBlock.lastTask, 0), block.tasks.length - 1);
        }
        if (Array.isArray(savedBlock.passed)) {
          freshBlock.passed = block.tasks.map(function (_, taskIndex) {
            return !!savedBlock.passed[taskIndex];
          });
        }
        if (Array.isArray(savedBlock.codes)) {
          freshBlock.codes = block.tasks.map(function (task, taskIndex) {
            return typeof savedBlock.codes[taskIndex] === 'string' ? savedBlock.codes[taskIndex] : task.starter;
          });
        }
        if (Array.isArray(savedBlock.stepLast)) {
          freshBlock.stepLast = block.steps.map(function (step, stepIndex) {
            const candidate = savedBlock.stepLast[stepIndex];
            if (Number.isInteger(candidate) && candidate >= step.startIndex && candidate < step.startIndex + step.tasks.length) {
              return candidate;
            }
            return step.startIndex;
          });
        }
        const savedCurrentTask = block.tasks[freshBlock.lastTask];
        if (savedCurrentTask) {
          freshBlock.stepLast[savedCurrentTask.step] = freshBlock.lastTask;
        }
      });
    }
    return fresh;
  } catch (error) {
    return freshState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    /* localStorage может быть недоступен — игра продолжит работать */
  }
}

/* ── Предпросмотр и проверки ────────────────────────── */
function escapeInlineScript(text) {
  return String(text == null ? '' : text).replace(/<\/script/gi, '<\\/script');
}

function normalizeCssSource(text) {
  return String(text == null ? '' : text)
    .replace(/[\u00A0\u1680\u180E\u2000-\u200A\u202F\u205F\u3000]/g, ' ')
    .replace(/[\u200B-\u200D\u2060\uFEFF]/g, '');
}

function buildHarnessScript(rid, task, code) {
  const source = JSON.stringify(String(code || '')).replace(/</g, '\\u003c');
  const testSource = escapeInlineScript(Function.prototype.toString.call(task.test));
  return String.raw`<script>
(function () {
  var RID = ${rid};
  var pageError = null;
  window.addEventListener('error', function (event) {
    try { pageError = event.message || 'Ошибка в JavaScript'; } catch (err) {}
  });
  window.__cqSource = ${source};
  window.__cq = {
    text: function (element) {
      return element ? String(element.textContent || '').replace(/\s+/g, ' ').trim() : '';
    },
    norm: function (value) {
      return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
    },
    esc: function (value) {
      return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
      });
    },
    rgb: function (actual, r, g, b) {
      var match = String(actual == null ? '' : actual).match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s\/]+([\d.]+))?\s*\)/i);
      if (!match) return false;
      var alphaOk = match[4] === undefined || Number(match[4]) === 1;
      return alphaOk && Number(match[1]) === r && Number(match[2]) === g && Number(match[3]) === b;
    },
    style: function (selector, prop) {
      var element = document.querySelector(selector);
      return element ? getComputedStyle(element)[prop] : null;
    },
    wait: function (ms) {
      return new Promise(function (resolve) { setTimeout(resolve, ms); });
    },
    setValue: function (selector, value) {
      var element = document.querySelector(selector);
      if (!element) return false;
      element.value = value;
      element.dispatchEvent(new Event('input', { bubbles: true }));
      element.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    },
    rules: function () {
      var found = [];
      function visit(rules, media) {
        for (var i = 0; i < rules.length; i += 1) {
          var rule = rules[i];
          if (rule.selectorText && rule.style) {
            found.push({ selector: rule.selectorText, style: rule.style.cssText, media: media || '' });
          }
          if (rule.cssRules) {
            var condition = rule.conditionText || (rule.media && rule.media.mediaText) || media || '';
            visit(rule.cssRules, condition);
          }
        }
      }
      for (var s = 0; s < document.styleSheets.length; s += 1) {
        try {
          visit(document.styleSheets[s].cssRules || [], '');
        } catch (error) {}
      }
      return found;
    }
  };
  window.__cqTest = ${testSource};
  function send(phase, extra) {
    var payload = { __codequest: 1, rid: RID, phase: phase };
    if (extra) {
      for (var key in extra) {
        if (Object.prototype.hasOwnProperty.call(extra, key)) payload[key] = extra[key];
      }
    }
    try { parent.postMessage(payload, '*'); } catch (err) {}
  }
  window.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () { send('ready'); }, 80);
  });
  window.addEventListener('message', async function (event) {
    var data = event.data;
    if (!data || data.__codequestCmd !== 'test' || data.rid !== RID) return;
    var result;
    try {
      var value = await window.__cqTest();
      result = (value && typeof value === 'object') ? value : { ok: false, message: 'Проверка не вернула результат.' };
    } catch (err) {
      result = { ok: false, message: 'Не получилось выполнить проверку: ' + window.__cq.esc(err && err.message ? err.message : err) };
    }
    send('result', {
      ok: !!result.ok,
      message: String(result.message || ''),
      pageError: pageError
    });
  });
})();
` + CLOSE_SCRIPT_TAG;
}

function taskKind(block, task) {
  return task.kind || block.id;
}

function buildPreviewDocument(rid, block, task, code) {
  const harness = buildHarnessScript(rid, task, code);
  const extraCss = task.extraCss ? '\n' + task.extraCss : '';
  const kind = taskKind(block, task);
  let inner;
  let css = BASE_PREVIEW_CSS + extraCss;
  let studentJs = '';

  if (kind === 'html' || kind === 'project') {
    const raw = code || '';
    const visible = raw.replace(/<!--[\s\S]*?-->/g, '').trim();
    inner = visible ? raw : '<div class="cq-empty">Здесь появится твоя разметка</div>';
  } else if (kind === 'js') {
    inner = task.html || '';
    studentJs = escapeInlineScript(code || '');
  } else {
    inner = task.html || '';
    css += '\n' + normalizeCssSource(code || '');
  }

  let documentHtml = '<!DOCTYPE html>\n<html lang="ru">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
    + harness
    + '\n<style>' + css + '</style>\n</head>\n<body>\n<div class="card">\n' + inner + '\n</div>\n';
  if (studentJs) {
    documentHtml += '<script>' + studentJs + CLOSE_SCRIPT_TAG + '\n';
  }
  documentHtml += '</body>\n</html>';
  return documentHtml;
}

function clearPendingCheck() {
  if (pendingCheck && pendingCheck.timeoutId) clearTimeout(pendingCheck.timeoutId);
  pendingCheck = null;
}

function renderPreviewNow() {
  if (previewTimer) { clearTimeout(previewTimer); previewTimer = null; }
  clearPendingCheck();
  currentRid += 1;
  preview.srcdoc = buildPreviewDocument(currentRid, currentBlock(), currentTask(), state.blocks[state.block].codes[currentTaskIndex()]);
}

function schedulePreview() {
  if (previewTimer) clearTimeout(previewTimer);
  previewTimer = setTimeout(function () {
    previewTimer = null;
    clearPendingCheck();
    currentRid += 1;
    preview.srcdoc = buildPreviewDocument(currentRid, currentBlock(), currentTask(), state.blocks[state.block].codes[currentTaskIndex()]);
  }, 280);
}

function startCheck() {
  if (previewTimer) { clearTimeout(previewTimer); previewTimer = null; }
  clearPendingCheck();
  hideFeedback();
  const blockIndex = state.block;
  const taskIndex = state.blocks[blockIndex].lastTask;
  syncEditorToState();
  saveState();
  currentRid += 1;
  const rid = currentRid;
  const timeoutId = setTimeout(function () {
    if (!pendingCheck || pendingCheck.rid !== rid) return;
    pendingCheck = null;
    showFeedback('error', 'Страница не ответила. Проверь, нет ли в коде ошибок, и попробуй ещё раз.');
  }, 4500);
  pendingCheck = {
    block: blockIndex,
    taskIndex: taskIndex,
    rid: rid,
    timeoutId: timeoutId
  };
  preview.srcdoc = buildPreviewDocument(rid, BLOCKS[blockIndex], BLOCKS[blockIndex].tasks[taskIndex], state.blocks[blockIndex].codes[taskIndex]);
}

function finishCheck(blockIndex, taskIndex, result) {
  clearPendingCheck();
  const block = BLOCKS[blockIndex];
  const blockState = state.blocks[blockIndex];
  const wasTaskPassed = blockState.passed[taskIndex];
  const wasBlockComplete = blockState.passed.every(Boolean);
  const wasAllComplete = allPassedCount() === TOTAL_TASKS;

  let completedStep = null;
  let nextStep = null;
  if (result.ok && !wasTaskPassed) {
    blockState.passed[taskIndex] = true;
    saveState();
    const task = block.tasks[taskIndex];
    const step = block.steps[task.step];
    const stepDone = step.tasks.every(function (_, localIndex) {
      return blockState.passed[step.startIndex + localIndex];
    });
    if (stepDone && task.step < block.steps.length - 1) {
      completedStep = step;
      nextStep = block.steps[task.step + 1];
    }
  }

  renderBlockTabs();
  renderMap();
  renderScore();

  let message = result.message || (result.ok ? 'Задание выполнено!' : 'Пока не получилось. Попробуй ещё раз.');
  if (!result.ok && result.pageError) {
    message += '<br><span class="fb-note">Ошибка в JavaScript: <code>' + esc(String(result.pageError).slice(0, 180)) + '</code></span>';
  }
  if (completedStep && nextStep) {
    message += '<br><span class="fb-note">Шаг «' + esc(completedStep.subtitle || completedStep.title) + '» пройден! Дальше — шаг «' + esc(nextStep.subtitle || nextStep.title) + '».</span>';
  }
  const hasNext = result.ok && taskIndex < block.tasks.length - 1;
  showFeedback(result.ok ? 'success' : 'error', message, { next: hasNext });

  if (result.ok && !wasTaskPassed) {
    const blockComplete = blockState.passed.every(Boolean);
    const allComplete = allPassedCount() === TOTAL_TASKS;
    if (allComplete && !wasAllComplete) {
      openFinishModal('all');
    } else if (blockComplete && !wasBlockComplete) {
      openFinishModal('block', blockIndex);
    }
  }
}

/* ── Обратная связь ─────────────────────────────────── */
function hideFeedback() {
  feedback.hidden = true;
  feedback.className = 'feedback';
  feedback.innerHTML = '';
}

function showFeedback(type, html, options) {
  const opts = options || {};
  const icons = { success: '✓', error: '!', info: 'i' };
  feedback.hidden = false;
  feedback.className = 'feedback ' + type;
  feedback.innerHTML = '<div class="fb-icon" aria-hidden="true">' + (icons[type] || 'i') + '</div>'
    + '<div class="fb-body"><div class="fb-text">' + html + '</div></div>';
  const body = feedback.querySelector('.fb-body');
  const actions = document.createElement('div');
  actions.className = 'fb-actions';
  const buttons = [];
  if (opts.next) {
    buttons.push({ label: 'Дальше →', className: 'btn btn-next', onClick: goToNextTask });
  }
  if (Array.isArray(opts.buttons)) {
    opts.buttons.forEach(function (button) { buttons.push(button); });
  }
  buttons.forEach(function (spec) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = spec.className || 'btn btn-ghost';
    button.textContent = spec.label;
    button.addEventListener('click', spec.onClick);
    actions.appendChild(button);
  });
  if (actions.children.length) {
    body.appendChild(actions);
  }
}

function goToNextTask() {
  const blockIndex = state.block;
  const next = state.blocks[blockIndex].lastTask + 1;
  if (next < BLOCKS[blockIndex].tasks.length) {
    selectTask(next);
  }
}

/* ── Отрисовка ──────────────────────────────────────── */
function renderBlockTabs() {
  blocksNav.innerHTML = '';
  BLOCKS.forEach(function (block, blockIndex) {
    const blockState = state.blocks[blockIndex];
    const passed = blockState.passed.filter(Boolean).length;
    const complete = passed === block.tasks.length;
    const active = state.block === blockIndex;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'block-tab' + (active ? ' active' : '') + (complete ? ' complete' : '');
    button.dataset.kind = block.id;
    button.dataset.block = String(blockIndex);
    button.title = block.name + ' — ' + passed + ' из ' + block.tasks.length;
    button.setAttribute('aria-current', active ? 'true' : 'false');
    const prefix = block.tabPrefix === undefined ? 'База ' : block.tabPrefix;
    button.innerHTML = '<span class="block-ico" aria-hidden="true">' + esc(block.icon) + '</span>'
      + '<span class="block-name"><span class="block-base">' + esc(prefix) + '</span>' + esc(block.short) + '</span>'
      + '<span class="block-count">' + passed + '/' + block.tasks.length + '</span>';
    button.addEventListener('click', function () { selectBlock(blockIndex); });
    blocksNav.appendChild(button);
  });
}

function renderStepTabs(block, blockState, activeStepIndex) {
  stepTabs.innerHTML = '';
  block.steps.forEach(function (step, stepIndex) {
    const stepPassed = step.tasks.reduce(function (sum, _, localIndex) {
      return sum + (blockState.passed[step.startIndex + localIndex] ? 1 : 0);
    }, 0);
    const complete = stepPassed === step.tasks.length;
    const active = stepIndex === activeStepIndex;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'step-tab' + (active ? ' active' : '') + (complete ? ' complete' : '');
    button.dataset.step = String(stepIndex);
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', active ? 'true' : 'false');
    button.title = step.title + (step.subtitle ? ' · ' + step.subtitle : '') + (step.description ? ' — ' + step.description : '');
    button.innerHTML = '<span class="step-label"><span class="step-title">' + esc(step.title) + '</span>'
      + '<span class="step-subtitle">' + esc(step.subtitle) + '</span></span>'
      + '<span class="step-count">' + stepPassed + '/' + step.tasks.length + '</span>';
    button.addEventListener('click', function () { selectStep(stepIndex); });
    stepTabs.appendChild(button);
  });
}

function renderMap() {
  const block = currentBlock();
  const blockState = state.blocks[state.block];
  const taskIndex = blockState.lastTask;
  const step = currentStep();
  mapTitle.textContent = block.name;
  mapTitle.dataset.kind = block.id;
  const stepPassed = step.tasks.reduce(function (sum, _, localIndex) {
    return sum + (blockState.passed[step.startIndex + localIndex] ? 1 : 0);
  }, 0);
  mapCount.textContent = stepPassed + ' / ' + step.tasks.length;
  renderStepTabs(block, blockState, step.index);
  levelRail.innerHTML = '';
  step.tasks.forEach(function (task, localIndex) {
    const index = step.startIndex + localIndex;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'level-btn' + (index === taskIndex ? ' active' : '') + (blockState.passed[index] ? ' done' : '');
    button.textContent = String(localIndex + 1);
    button.title = 'Задание ' + (localIndex + 1) + ' из ' + step.tasks.length + ': ' + task.title;
    button.setAttribute('aria-label', 'Задание ' + (localIndex + 1) + ' из ' + step.tasks.length + ': ' + task.title);
    if (index === taskIndex) button.setAttribute('aria-current', 'step');
    button.addEventListener('click', function () { selectTask(index); });
    levelRail.appendChild(button);
  });
}

function renderStepGuide() {
  const step = currentStep();
  if (!step || !step.guide) {
    stepGuide.hidden = true;
    stepGuideBody.innerHTML = '';
    lastGuideKey = null;
    return;
  }
  const key = state.block + ':' + step.index;
  if (key === lastGuideKey) return;
  lastGuideKey = key;
  stepGuide.hidden = false;
  stepGuideTitle.textContent = 'Материал шага' + (step.subtitle ? ': ' + step.subtitle : '');
  stepGuideBody.innerHTML = step.guide;
  stepGuide.open = false;
}

function renderTask() {
  const block = currentBlock();
  const blockState = state.blocks[state.block];
  const taskIndex = blockState.lastTask;
  const task = block.tasks[taskIndex];
  const kind = taskKind(block, task);
  const meta = EDITOR_META[kind] || EDITOR_META.html;
  const step = block.steps[task.step];
  const localTaskIndex = taskIndex - step.startIndex + 1;
  taskBadge.textContent = step.title + ' · задание ' + localTaskIndex + ' из ' + step.tasks.length;
  taskTag.textContent = meta.langTag;
  taskTitle.textContent = task.title;
  taskDesc.innerHTML = task.desc;
  taskGoals.innerHTML = task.goals.map(function (goal) { return '<li>' + goal + '</li>'; }).join('');
  taskTheoryBody.innerHTML = task.theory || '';
  taskTheory.hidden = !task.theory;
  taskTheory.open = true;
  editorPanel.dataset.kind = kind;
  fileName.textContent = meta.fileName;
  langTag.textContent = meta.langTag;
  if (kind === 'project') {
    const taskKey = state.block + ':' + taskIndex;
    projectFiles = parseProjectCode(blockState.codes[taskIndex]);
    activeProjectFile = PROJECT_FILE_META[projectFileByTask[taskKey]] ? projectFileByTask[taskKey] : 'html';
    singleFileTab.hidden = true;
    editorFiles.hidden = false;
    langTag.hidden = true;
    renderEditorFileTabs();
    setProjectFileMode(activeProjectFile);
    const fileMeta = PROJECT_FILE_META[activeProjectFile];
    fileName.textContent = fileMeta.fileName;
    langTag.textContent = fileMeta.langTag;
    setEditorValue(projectFiles[activeProjectFile], { clearHistory: true });
  } else {
    singleFileTab.hidden = false;
    editorFiles.hidden = true;
    langTag.hidden = false;
    setEditorMode(kind);
    setEditorValue(blockState.codes[taskIndex], { clearHistory: true });
  }
  taskPanel.scrollTop = 0;
  renderStepGuide();
}

function renderScore() {
  const passed = allPassedCount();
  scoreText.textContent = passed + ' / ' + TOTAL_TASKS;
  scoreStar.textContent = passed === TOTAL_TASKS ? '🏆' : '★';
  scoreBox.classList.toggle('complete', passed === TOTAL_TASKS);
  scoreBox.title = 'Пройдено заданий: ' + passed + ' из ' + TOTAL_TASKS;
}

function renderAll() {
  renderBlockTabs();
  renderMap();
  renderTask();
  renderScore();
  renderPreviewNow();
}

function selectBlock(blockIndex) {
  if (!Number.isInteger(blockIndex) || blockIndex < 0 || blockIndex >= BLOCKS.length) return;
  if (state.block === blockIndex) return;
  state.block = blockIndex;
  saveState();
  hideFeedback();
  renderAll();
}

function selectTask(taskIndex) {
  const blockIndex = state.block;
  const block = BLOCKS[blockIndex];
  if (!Number.isInteger(taskIndex) || taskIndex < 0 || taskIndex >= block.tasks.length) return;
  if (state.blocks[blockIndex].lastTask === taskIndex) return;
  state.blocks[blockIndex].lastTask = taskIndex;
  state.blocks[blockIndex].stepLast[block.tasks[taskIndex].step] = taskIndex;
  saveState();
  hideFeedback();
  renderAll();
}

function selectStep(stepIndex) {
  const blockIndex = state.block;
  const block = BLOCKS[blockIndex];
  const blockState = state.blocks[blockIndex];
  if (!Number.isInteger(stepIndex) || stepIndex < 0 || stepIndex >= block.steps.length) return;
  if (currentStepIndex() === stepIndex) return;
  const step = block.steps[stepIndex];
  let target = blockState.stepLast[stepIndex];
  if (!Number.isInteger(target) || target < step.startIndex || target >= step.startIndex + step.tasks.length) {
    target = step.startIndex;
  }
  blockState.lastTask = target;
  blockState.stepLast[stepIndex] = target;
  saveState();
  hideFeedback();
  renderAll();
}

/* ── Редактор ───────────────────────────────────────── */
function getEditorValue() {
  return editorCM ? editorCM.getValue() : editor.value;
}

function setEditorValue(value, options) {
  const text = String(value == null ? '' : value);
  if (editorCM) {
    editorCM.setValue(text);
    if (options && options.clearHistory) editorCM.clearHistory();
    editorCM.setCursor({ line: 0, ch: 0 });
    editorCM.scrollTo(0, 0);
  } else {
    editor.value = text;
    editor.scrollTop = 0;
    editor.scrollLeft = 0;
  }
}

function setEditorMode(kind) {
  if (!editorCM) return;
  const meta = EDITOR_META[kind] || EDITOR_META.html;
  editorCM.setOption('mode', meta.mode);
}

function parseProjectCode(code) {
  const template = document.createElement('template');
  template.innerHTML = String(code == null ? '' : code);
  const cssParts = [];
  const jsParts = [];
  Array.from(template.content.querySelectorAll('style')).forEach(function (node) {
    cssParts.push(node.textContent || '');
    node.remove();
  });
  Array.from(template.content.querySelectorAll('script')).forEach(function (node) {
    jsParts.push(node.textContent || '');
    node.remove();
  });
  return {
    html: template.innerHTML.trim(),
    css: cssParts.join('\n\n').trim(),
    js: jsParts.join('\n\n').trim()
  };
}

function composeProjectCode(files) {
  const source = files || {};
  const css = String(source.css == null ? '' : source.css).trim();
  const html = String(source.html == null ? '' : source.html).trim();
  const js = String(source.js == null ? '' : source.js).trim();
  const parts = [];
  if (css) parts.push('<style>\n' + css + '\n</style>');
  if (html) parts.push(html);
  if (js) parts.push('<script>\n' + js + '\n' + CLOSE_SCRIPT_TAG);
  return parts.join('\n\n');
}

function setProjectFileMode(fileKey) {
  if (!editorCM) return;
  const meta = PROJECT_FILE_META[fileKey] || PROJECT_FILE_META.html;
  editorCM.setOption('mode', meta.mode);
}

function renderEditorFileTabs() {
  editorFiles.innerHTML = '';
  PROJECT_FILE_ORDER.forEach(function (fileKey) {
    const meta = PROJECT_FILE_META[fileKey];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'editor-file-tab' + (fileKey === activeProjectFile ? ' active' : '');
    button.dataset.file = fileKey;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', fileKey === activeProjectFile ? 'true' : 'false');
    button.title = meta.fileName;
    button.textContent = meta.label;
    button.addEventListener('click', function () { switchProjectFile(fileKey); });
    editorFiles.appendChild(button);
  });
}

function switchProjectFile(fileKey) {
  if (!PROJECT_FILE_META[fileKey] || fileKey === activeProjectFile) return;
  if (taskKind(currentBlock(), currentTask()) !== 'project') return;
  const blockIndex = state.block;
  const blockState = state.blocks[blockIndex];
  const taskIndex = blockState.lastTask;
  projectFiles[activeProjectFile] = getEditorValue();
  blockState.codes[taskIndex] = composeProjectCode(projectFiles);
  activeProjectFile = fileKey;
  projectFileByTask[blockIndex + ':' + taskIndex] = fileKey;
  saveState();
  renderEditorFileTabs();
  const meta = PROJECT_FILE_META[activeProjectFile];
  fileName.textContent = meta.fileName;
  langTag.textContent = meta.langTag;
  setProjectFileMode(activeProjectFile);
  setEditorValue(projectFiles[activeProjectFile], { clearHistory: true });
  if (editorCM) editorCM.focus();
}

function syncEditorToState() {
  const blockState = state.blocks[state.block];
  const taskIndex = blockState.lastTask;
  const task = currentTask();
  if (taskKind(currentBlock(), task) === 'project') {
    projectFiles[activeProjectFile] = getEditorValue();
    blockState.codes[taskIndex] = composeProjectCode(projectFiles);
  } else {
    blockState.codes[taskIndex] = getEditorValue();
  }
}

function applyCodeForCurrentTask(code) {
  const kind = taskKind(currentBlock(), currentTask());
  if (kind === 'project') {
    projectFiles = parseProjectCode(code);
    if (!PROJECT_FILE_META[activeProjectFile]) activeProjectFile = 'html';
    renderEditorFileTabs();
    const meta = PROJECT_FILE_META[activeProjectFile];
    fileName.textContent = meta.fileName;
    langTag.textContent = meta.langTag;
    setProjectFileMode(activeProjectFile);
    setEditorValue(projectFiles[activeProjectFile], { clearHistory: true });
  } else {
    setEditorMode(kind);
    setEditorValue(code, { clearHistory: true });
  }
}

function fallbackEditorTab(event) {
  if (event.key !== 'Tab' || event.shiftKey) return;
  event.preventDefault();
  const start = editor.selectionStart;
  const end = editor.selectionEnd;
  editor.setRangeText('  ', start, end, 'end');
  onEditorInput();
}

function initEditor() {
  if (!editor) return;
  if (!window.CodeMirror) {
    editor.addEventListener('input', onEditorInput);
    editor.addEventListener('keydown', fallbackEditorTab);
    return;
  }
  if (editorCM) return;
  editorCM = window.CodeMirror.fromTextArea(editor, {
    mode: 'htmlmixed',
    theme: 'codequest',
    lineNumbers: true,
    lineWrapping: true,
    indentUnit: 2,
    tabSize: 2,
    indentWithTabs: false,
    smartIndent: true,
    spellcheck: false,
    autocorrect: false,
    autocapitalize: false,
    screenReaderLabel: 'Редактор кода',
    extraKeys: {
      Tab: function (cm) {
        if (cm.somethingSelected()) cm.indentSelection('add');
        else cm.replaceSelection('  ', 'end');
      },
      'Shift-Tab': function (cm) {
        cm.indentSelection('subtract');
      }
    }
  });
  editorCM.on('change', function (cm, change) {
    if (change && change.origin === 'setValue') return;
    onEditorInput();
  });
  window.__cqEditor = editorCM;
  window.requestAnimationFrame(function () {
    if (editorCM) editorCM.refresh();
  });
}

function onEditorInput() {
  syncEditorToState();
  saveState();
  clearPendingCheck();
  if (!feedback.hidden && (feedback.classList.contains('error') || feedback.classList.contains('info'))) {
    hideFeedback();
  }
  schedulePreview();
}

function restoreStarter() {
  const blockIndex = state.block;
  const blockState = state.blocks[blockIndex];
  const taskIndex = blockState.lastTask;
  const task = BLOCKS[blockIndex].tasks[taskIndex];
  syncEditorToState();
  const previous = blockState.codes[taskIndex];
  if (previous === task.starter) {
    showFeedback('info', 'Код уже совпадает с началом задания.');
    return;
  }
  if (previewTimer) { clearTimeout(previewTimer); previewTimer = null; }
  blockState.codes[taskIndex] = task.starter;
  applyCodeForCurrentTask(task.starter);
  saveState();
  renderPreviewNow();
  showFeedback('info', 'Код возвращён к началу задания.', {
    buttons: [{
      label: 'Отменить',
      className: 'btn btn-ghost',
      onClick: function () {
        if (state.block !== blockIndex || state.blocks[blockIndex].lastTask !== taskIndex) return;
        if (state.blocks[blockIndex].codes[taskIndex] !== task.starter) return;
        state.blocks[blockIndex].codes[taskIndex] = previous;
        applyCodeForCurrentTask(previous);
        saveState();
        hideFeedback();
        renderPreviewNow();
      }
    }]
  });
}

/* ── Модальные окна ─────────────────────────────────── */
function updateModalLock() {
  document.body.classList.toggle('modal-open', !finishModal.hidden || !confirmModal.hidden);
}

function launchConfetti() {
  confetti.innerHTML = '';
  const colors = ['#ffd166', '#8b7bff', '#22d3ee', '#34d399', '#fb7185', '#f472b6'];
  for (let i = 0; i < 70; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    const size = 6 + Math.random() * 8;
    piece.style.left = (Math.random() * 100) + '%';
    piece.style.width = size + 'px';
    piece.style.height = (size * (0.6 + Math.random() * 0.8)) + 'px';
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = (2.4 + Math.random() * 1.6) + 's';
    piece.style.animationDelay = (Math.random() * 0.5) + 's';
    piece.style.setProperty('--dx', (Math.random() * 180 - 90) + 'px');
    confetti.appendChild(piece);
  }
}

function addFinishAction(label, className, handler) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = label;
  button.addEventListener('click', handler);
  finishActions.appendChild(button);
}

function findNextIncompleteBlock(fromIndex) {
  for (let offset = 1; offset <= BLOCKS.length; offset += 1) {
    const index = (fromIndex + offset) % BLOCKS.length;
    if (!state.blocks[index].passed.every(Boolean)) {
      return index;
    }
  }
  return -1;
}

function openFinishModal(kind, blockIndex) {
  finishActions.innerHTML = '';
  finishList.innerHTML = '';
  finishTrophy.textContent = kind === 'all' ? '🏆' : '🎉';
  if (kind === 'all') {
    finishTitle.textContent = 'Курс веб-разработки пройден!';
    finishLead.textContent = 'Ты выполнил все ' + TOTAL_TASKS + ' заданий: HTML, JavaScript, CSS и 10 мини-проектов. Теперь ты умеешь собирать страницу, оживлять её, оформлять и доводить идею до готового приложения.';
    BLOCKS.forEach(function (block) {
      const item = document.createElement('li');
      item.innerHTML = '<span class="vic-tag">' + esc(block.short) + '</span><div>' + esc(block.finalText || block.summary[0]) + '</div>';
      finishList.appendChild(item);
    });
    addFinishAction('Посмотреть страницу', 'btn btn-primary', closeFinishModal);
    addFinishAction('Пройти заново', 'btn btn-ghost', function () {
      closeFinishModal();
      openConfirmModal();
    });
  } else {
    const block = BLOCKS[blockIndex];
    const nextIndex = findNextIncompleteBlock(blockIndex);
    finishTitle.textContent = 'Блок «' + block.name + '» пройден!';
    finishLead.textContent = 'Ты выполнил все ' + block.tasks.length + ' заданий блока «' + block.name + '». Вот что теперь умеешь:';
    block.summary.forEach(function (line) {
      const item = document.createElement('li');
      item.innerHTML = '<span class="summary-check" aria-hidden="true">✓</span><div>' + esc(line) + '</div>';
      finishList.appendChild(item);
    });
    if (nextIndex >= 0) {
      addFinishAction('К блоку «' + BLOCKS[nextIndex].name + '»', 'btn btn-primary', function () {
        closeFinishModal();
        selectBlock(nextIndex);
      });
    } else {
      addFinishAction('Продолжить', 'btn btn-primary', closeFinishModal);
    }
    addFinishAction('Остаться', 'btn btn-ghost', closeFinishModal);
  }
  finishModal.hidden = false;
  updateModalLock();
  launchConfetti();
  setTimeout(function () {
    const primary = finishActions.querySelector('.btn-primary');
    if (primary) {
      try { primary.focus(); } catch (error) {}
    }
  }, 60);
}

function closeFinishModal() {
  finishModal.hidden = true;
  confetti.innerHTML = '';
  updateModalLock();
}

function openConfirmModal() {
  clearPendingCheck();
  confirmModal.hidden = false;
  updateModalLock();
  setTimeout(function () {
    try { confirmCancelBtn.focus(); } catch (error) {}
  }, 40);
}

function closeConfirmModal() {
  confirmModal.hidden = true;
  updateModalLock();
}

function resetAll() {
  if (previewTimer) { clearTimeout(previewTimer); previewTimer = null; }
  clearPendingCheck();
  state = freshState();
  projectFileByTask = {};
  try { localStorage.removeItem(STORAGE_KEY); } catch (error) {}
  hideFeedback();
  closeFinishModal();
  closeConfirmModal();
  saveState();
  renderAll();
}

/* ── События ────────────────────────────────────────── */
window.addEventListener('message', function (event) {
  const data = event.data;
  if (!data || data.__codequest !== 1 || typeof data.rid !== 'number') return;
  if (data.rid !== currentRid) return;
  if (data.phase === 'ready') {
    if (!pendingCheck || pendingCheck.rid !== data.rid) return;
    try {
      preview.contentWindow.postMessage({ __codequestCmd: 'test', rid: data.rid }, '*');
    } catch (error) {
      clearPendingCheck();
      showFeedback('error', 'Не удалось запустить проверку. Попробуй ещё раз.');
    }
  } else if (data.phase === 'result') {
    if (!pendingCheck || pendingCheck.rid !== data.rid) return;
    finishCheck(pendingCheck.block, pendingCheck.taskIndex, data);
  }
});

initEditor();
checkBtn.addEventListener('click', startCheck);
restoreBtn.addEventListener('click', restoreStarter);

resetAllBtn.addEventListener('click', openConfirmModal);
confirmResetBtn.addEventListener('click', function () {
  closeConfirmModal();
  resetAll();
});
confirmCancelBtn.addEventListener('click', closeConfirmModal);
confirmModal.addEventListener('click', function (event) {
  if (event.target === confirmModal) closeConfirmModal();
});

finishCloseX.addEventListener('click', closeFinishModal);
finishModal.addEventListener('click', function (event) {
  if (event.target === finishModal) closeFinishModal();
});

document.addEventListener('keydown', function (event) {
  if (!confirmModal.hidden) {
    if (event.key === 'Escape') closeConfirmModal();
    return;
  }
  if (!finishModal.hidden) {
    if (event.key === 'Escape') closeFinishModal();
    return;
  }
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault();
    startCheck();
  }
});

/* ── Старт ──────────────────────────────────────────── */
renderAll();

/*
 * ==========================================================================
 * LEGACY: как было до исправления проверки 5-го задания CSS
 * ==========================================================================
 *
 * Ниже приведены только изменившиеся места из версии 886b77b.
 * Это обычные комментарии: они не выполняются. По ним можно сравнить
 * старое поведение с новым и понять, какая именно часть влияла на результат.
 *
 * 1. startCheck() не синхронизировал editor.value с state.
 *    Проверка могла работать со старым сохранённым кодом.
 *
 * function startCheck() {
 *   if (previewTimer) { clearTimeout(previewTimer); previewTimer = null; }
 *   clearPendingCheck();
 *   hideFeedback();
 *   const blockIndex = state.block;
 *   const taskIndex = state.blocks[blockIndex].lastTask;
 *   currentRid += 1;
 *   // ...дальше функция не менялась
 * }
 *
 * 2. CSS ученика подставлялся в предпросмотр как есть, без очистки
 *    невидимых символов (неразрывных пробелов, zero-width и т. п.):
 *
 * } else {
 *   inner = task.html || '';
 *   css += '\n' + (code || '');
 * }
 *
 * 3. Проверка 5-го задания смотрела только на вычисленные стили
 *    getComputedStyle и не проверяла само CSS-правило:
 *
 * test: async () => {
 *   const card = document.querySelector('.card');
 *   if (!card) return { ok: false, message: 'Карточка с классом <code>card</code> не найдена.' };
 *   const cs = getComputedStyle(card);
 *   const issues = [];
 *   if (cs.borderTopWidth !== '3px' || cs.borderTopStyle !== 'solid') {
 *     issues.push('Рамка пока не такая. Нужна сплошная рамка толщиной <code>3px</code>: <code>border: 3px solid #8b7bff;</code>.');
 *   } else if (!__cq.rgb(cs.borderTopColor, 139, 123, 255)) {
 *     issues.push('Цвет рамки пока другой. Нужен <code>#8b7bff</code>.');
 *   }
 *   if (cs.borderTopLeftRadius !== '24px') {
 *     issues.push('Углы карточки скруглены не на <code>24px</code>. Добавь <code>border-radius: 24px;</code>.');
 *   }
 *   if (issues.length) return { ok: false, message: issues.join('<br>') };
 *   return { ok: true, message: 'Карточка получила рамку и скруглённые углы!' };
 * }
 *
 * В старой версии проверка уже работала с правильным кодом, но именно эти
 * три места — единственное, что изменилось в логике. Старый полный файл
 * можно посмотреть в Git-коммите 886b77b.
 */


})();
