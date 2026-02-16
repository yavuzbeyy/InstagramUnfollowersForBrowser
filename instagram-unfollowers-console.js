/**
 * Instagram Unfollowers v2 - Console Edition
 * F12 → Console → Yapıştır → Enter
 * Sadece instagram.com'da çalışır. Dış kaynak yüklemez.
 */
(function(){
"use strict";
if(location.hostname!=="www.instagram.com"){alert("Only works on instagram.com!");return}

// Preact Core + Hooks Runtime (minified, inline, CSP-safe)
var n,l,u,t,i,o,r,f,e,c={},s=[],a=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,h=Array.isArray;function v(n,l){for(var u in l)n[u]=l[u];return n}function p(n){n&&n.parentNode&&n.parentNode.removeChild(n)}function y(l,u,t){var i,o,r,f={};for(r in u)"key"==r?i=u[r]:"ref"==r?o=u[r]:f[r]=u[r];if(arguments.length>2&&(f.children=arguments.length>3?n.call(arguments,2):t),"function"==typeof l&&null!=l.defaultProps)for(r in l.defaultProps)void 0===f[r]&&(f[r]=l.defaultProps[r]);return d(l,f,i,o,null)}function d(n,t,i,o,r){var f={type:n,props:t,key:i,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:null==r?++u:r,__i:-1,__u:0};return null==r&&null!=l.vnode&&l.vnode(f),f}function _(n){return n.children}function k(n,l){this.props=n,this.context=l}function x(n,l){if(null==l)return n.__?x(n.__,n.__i+1):null;for(var u;l<n.__k.length;l++)if(null!=(u=n.__k[l])&&null!=u.__e)return u.__e;return"function"==typeof n.type?x(n):null}function C(n){var l,u;if(null!=(n=n.__)&&null!=n.__c){for(n.__e=n.__c.base=null,l=0;l<n.__k.length;l++)if(null!=(u=n.__k[l])&&null!=u.__e){n.__e=n.__c.base=u.__e;break}return C(n)}}function S(n){(!n.__d&&(n.__d=!0)&&i.push(n)&&!M.__r++||o!==l.debounceRendering)&&((o=l.debounceRendering)||r)(M)}function M(){var n,l,u,t,o,r,e,c;for(i.sort(f);n=i.shift();)n.__d&&(l=i.length,t=void 0,r=(o=(u=n).__v).__e,e=[],c=[],u.__P&&((t=v({},o)).__v=o.__v+1,l.vnode&&l.vnode(t),$(u.__P,t,o,u.__n,u.__P.namespaceURI,32&o.__u?[r]:null,e,null==r?x(o):r,!!(32&o.__u),c),t.__v=o.__v,t.__.__k[t.__i]=t,K(e,t,c),t.__e!=r&&C(t)),i.length>l&&i.sort(f));M.__r=0}function P(n,l,u,t,i,o,r,f,e,a,h){var v,p,y,d,g,b,w,E=t&&t.__k||s,T=l.length;for(e=R(u,l,E,e,T),v=0;v<T;v++)null!=(y=u.__k[v])&&(p=-1===y.__i?c:E[y.__i]||c,y.__i=v,b=$(n,y,p,i,o,r,f,e,a,h),d=y.__e,y.ref&&p.ref!=y.ref&&(p.ref&&H(p.ref,null,y),h.push(y.ref,y.__c||d,y)),null==g&&null!=d&&(g=d),4&y.__u||p.__k===y.__k?e=O(y,e,n):"function"==typeof y.type&&void 0!==b?e=b:d&&(e=d.nextSibling),y.__u&=-7);return u.__e=g,e}function R(n,l,u,t,i){var o,r,f,e,c,a=u.length,v=a,p=0;for(n.__k=new Array(i),o=0;o<i;o++)null!=(r=l[o])&&"boolean"!=typeof r&&"function"!=typeof r?(e=o+p,(r=n.__k[o]="string"==typeof r||"number"==typeof r||"bigint"==typeof r||r.constructor==String?d(null,r,null,null,null):h(r)?d(_,{children:r},null,null,null):void 0===r.constructor&&r.__b>0?d(r.type,r.props,r.key,r.ref?r.ref:null,r.__v):r).__=n,r.__b=n.__b+1,f=null,-1!==(c=r.__i=F(r,u,e,v))&&(v--,(f=u[c])&&(f.__u|=2)),null==f||null===f.__v?(-1==c&&p--,"function"!=typeof r.type&&(r.__u|=4)):c!=e&&(c==e-1?p--:c==e+1?p++:(c>e?p--:p++,r.__u|=4))):n.__k[o]=null;if(v)for(o=0;o<a;o++)null!=(f=u[o])&&!(2&f.__u)&&(f.__e==t&&(t=x(f)),B(f,f));return t}function O(n,l,u){var t,i;if("function"==typeof n.type){for(t=n.__k,i=0;t&&i<t.length;i++)t[i]&&(t[i].__=n,l=O(t[i],l,u));return l}n.__e!=l&&(l&&n.type&&!u.contains(l)&&(l=x(n)),u.insertBefore(n.__e,l||null),l=n.__e);do{l=l&&l.nextSibling}while(null!=l&&8==l.nodeType);return l}function F(n,l,u,t){var i,o,r=n.key,f=n.type,e=l[u];if(null===e||e&&r==e.key&&f===e.type&&!(2&e.__u))return u;if(t>(null==e||2&e.__u?0:1))for(i=u-1,o=u+1;i>=0||o<l.length;){if(i>=0){if((e=l[i])&&!(2&e.__u)&&r==e.key&&f===e.type)return i;i--}if(o<l.length){if((e=l[o])&&!(2&e.__u)&&r==e.key&&f===e.type)return o;o++}}return-1}function A(n,l,u){"-"==l[0]?n.setProperty(l,null==u?"":u):n[l]=null==u?"":"number"!=typeof u||a.test(l)?u:u+"px"}function L(n,l,u,t,i){var o;n:if("style"==l)if("string"==typeof u)n.style.cssText=u;else{if("string"==typeof t&&(n.style.cssText=t=""),t)for(l in t)u&&l in u||A(n.style,l,"");if(u)for(l in u)t&&u[l]===t[l]||A(n.style,l,u[l])}else if("o"==l[0]&&"n"==l[1])o=l!=(l=l.replace(/(PointerCapture)$|Capture$/i,"$1")),l=l.toLowerCase()in n||"onFocusOut"==l||"onFocusIn"==l?l.toLowerCase().slice(2):l.slice(2),n.l||(n.l={}),n.l[l+o]=u,u?t?u.u=t.u:(u.u=e,n.addEventListener(l,o?j:I,o)):n.removeEventListener(l,o?j:I,o);else{if("http://www.w3.org/2000/svg"==i)l=l.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if("width"!=l&&"height"!=l&&"href"!=l&&"list"!=l&&"form"!=l&&"tabIndex"!=l&&"download"!=l&&"rowSpan"!=l&&"colSpan"!=l&&"role"!=l&&"popover"!=l&&l in n)try{n[l]=null==u?"":u;break n}catch(n){}"function"==typeof u||(null==u||!1===u&&"-"!=l[4]?n.removeAttribute(l):n.setAttribute(l,"popover"==l&&1==u?"":u))}}function I(n){var u=this.l[n.type+!1];if(null==n.t)n.t=e++;else if(n.t<u.u)return;return u(l.event?l.event(n):n)}function j(n){var u=this.l[n.type+!0];if(null==n.t)n.t=e++;else if(n.t<u.u)return;return u(l.event?l.event(n):n)}function $(n,u,t,i,o,r,f,e,a,g){var b,w,E,T,N,U,D,W,z,Y,q,G,J,Z,X,Q=u.type;if(void 0!==u.constructor)return null;128&t.__u&&(a=!!(32&t.__u),r=[e=u.__e=t.__e]),(b=l.__b)&&b(u);n:if("function"==typeof Q)try{if(W=u.props,z="prototype"in Q&&Q.prototype.render,Y=(b=Q.contextType)&&i[b.__c],q=b?Y?Y.props.value:b.__:i,t.__c?D=(w=u.__c=t.__c).__=w.__E:(z?u.__c=w=new Q(W,q):(u.__c=w=new k(W,q),w.constructor=Q,w.render=V),Y&&Y.sub(w),w.props=W,w.state||(w.state={}),w.context=q,w.__n=i,E=w.__d=!0,w.__h=[],w._sb=[]),z&&null==w.__s&&(w.__s=w.state),z&&null!=Q.getDerivedStateFromProps&&(w.__s==w.state&&(w.__s=v({},w.__s)),v(w.__s,Q.getDerivedStateFromProps(W,w.__s))),T=w.props,N=w.state,w.__v=u,E)z&&null==Q.getDerivedStateFromProps&&null!=w.componentWillMount&&w.componentWillMount(),z&&null!=w.componentDidMount&&w.__h.push(w.componentDidMount);else{if(z&&null==Q.getDerivedStateFromProps&&W!==T&&null!=w.componentWillReceiveProps&&w.componentWillReceiveProps(W,q),!w.__e&&(null!=w.shouldComponentUpdate&&!1===w.shouldComponentUpdate(W,w.__s,q)||u.__v==t.__v)){for(u.__v!=t.__v&&(w.props=W,w.state=w.__s,w.__d=!1),u.__e=t.__e,u.__k=t.__k,u.__k.some(function(n){n&&(n.__=u)}),G=0;G<w._sb.length;G++)w.__h.push(w._sb[G]);w._sb=[],w.__h.length&&f.push(w);break n}null!=w.componentWillUpdate&&w.componentWillUpdate(W,w.__s,q),z&&null!=w.componentDidUpdate&&w.__h.push(function(){w.componentDidUpdate(T,N,U)})}if(w.context=q,w.props=W,w.__P=n,w.__e=!1,J=l.__r,Z=0,z){for(w.state=w.__s,w.__d=!1,J&&J(u),b=w.render(w.props,w.state,w.context),X=0;X<w._sb.length;X++)w.__h.push(w._sb[X]);w._sb=[]}else do{w.__d=!1,J&&J(u),b=w.render(w.props,w.state,w.context),w.state=w.__s}while(w.__d&&++Z<25);w.state=w.__s,null!=w.getChildContext&&(i=v(v({},i),w.getChildContext())),z&&!E&&null!=w.getSnapshotBeforeUpdate&&(U=w.getSnapshotBeforeUpdate(T,N)),e=P(n,h(Q=null!=b&&b.type===_&&null==b.key?b.props.children:b)?Q:[Q],u,t,i,o,r,f,e,a,g),w.base=u.__e,u.__u&=-161,w.__h.length&&f.push(w),D&&(w.__E=w.__=null)}catch(n){if(u.__v=null,a||null!=r)if(n.then){for(u.__u|=a?160:128;e&&8==e.nodeType&&e.nextSibling;)e=e.nextSibling;r[r.indexOf(e)]=null,u.__e=e}else for(Q=r.length;Q--;)p(r[Q]);else u.__e=t.__e,u.__k=t.__k;l.__e(n,u,t)}else null==r&&u.__v==t.__v?(u.__k=t.__k,u.__e=t.__e):e=u.__e=D2(t.__e,u,t,i,o,r,f,a,g);return(b=l.diffed)&&b(u),128&u.__u?void 0:e}function K(n,u,t){for(var i=0;i<t.length;i++)H(t[i],t[++i],t[++i]);l.__c&&l.__c(u,n),n.some(function(u){try{n=u.__h,u.__h=[],n.some(function(n){n.call(u)})}catch(n){l.__e(n,u.__v)}})}function D2(l,u,t,i,o,r,f,e,a){var g,b,w,E,T,N,U,D=t.props,W=u.props,z=u.type;if("svg"==z?o="http://www.w3.org/2000/svg":"math"==z?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),null!=r)for(g=0;g<r.length;g++)if((T=r[g])&&"setAttribute"in T==!!z&&(z?T.localName==z:3==T.nodeType)){l=T,r[g]=null;break}if(null==l){if(null===z)return document.createTextNode(W);l=document.createElementNS(o,z,W.is&&W),r=null,e=!1}if(null===z)D===W||e&&l.data===W||(l.data=W);else{if(r=r&&n.call(l.childNodes),D=t.props||c,!e&&null!=r)for(D={},g=0;g<l.attributes.length;g++)D[(T=l.attributes[g]).name]=T.value;for(g in D)if(T=D[g],"children"==g);else if("dangerouslySetInnerHTML"==g)w=T;else if(!(g in W)){if("value"==g&&"defaultValue"in W||"checked"==g&&"defaultChecked"in W)continue;L(l,g,null,T,o)}for(g in W)T=W[g],"children"==g?E=T:"dangerouslySetInnerHTML"==g?b=T:"value"==g?N=T:"checked"==g?U=T:e&&"function"!=typeof T||D[g]===T||L(l,g,T,D[g],o);if(b)e||w&&(b.__html===w.__html||b.__html===l.innerHTML)||(l.innerHTML=b.__html),u.__k=[];else if(w&&(l.innerHTML=""),P(l,h(E)?E:[E],u,t,i,"foreignObject"==z?"http://www.w3.org/1999/xhtml":o,r,f,r?r[0]:t.__k&&x(t,0),e,a),null!=r)for(g=r.length;g--;)p(r[g]);e||(g="value","progress"==z&&null==N?l.removeAttribute("value"):void 0!==N&&(N!==l[g]||"progress"==z&&!N||"option"==z&&N!==D[g])&&L(l,g,N,D[g],o),g="checked",void 0!==U&&U!==l[g]&&L(l,g,U,D[g],o))}return l}function H(n,l,u){try{if("function"==typeof n){var t="function"==typeof n.__u;t&&n.__u(),t&&null==l||(n.__u=n(l))}else n.current=l}catch(n){l.__e(n,u)}}function B(n,l,u){var t,i;if(l.unmount&&l.unmount(n),(t=n.ref)&&(t.current&&t.current!==n.__e||H(t,null,l)),null!=(t=n.__c)){if(t.componentWillUnmount)try{t.componentWillUnmount()}catch(n){l.__e(n,l)}t.base=t.__P=null}if(t=n.__k)for(i=0;i<t.length;i++)t[i]&&B(t[i],l,u||"function"!=typeof n.type);u||p(n.__e),n.__c=n.__=n.__e=void 0}function V(n,l,u){return this.constructor(n,u)}function render2(u,t,i){var o,r,f,e;t==document&&(t=document.documentElement),l.__&&l.__(u,t),r=(o="function"==typeof i)?null:i&&i.__k||t.__k,f=[],e=[],$(t,u=(!o&&i||t).__k=y(_,null,[u]),r||c,c,t.namespaceURI,!o&&i?[i]:r?null:t.firstChild?n.call(t.childNodes):null,f,!o&&i?i:r?r.__e:t.firstChild,o,e),K(f,u,e)}n=s.slice,l={__e:function(n,l,u,t){for(var i,o,r;l=l.__;)if((i=l.__c)&&!i.__)try{if((o=i.constructor)&&null!=o.getDerivedStateFromError&&(i.setState(o.getDerivedStateFromError(n)),r=i.__d),null!=i.componentDidCatch&&(i.componentDidCatch(n,t||{}),r=i.__d),r)return i.__E=i}catch(l){n=l}throw n}},u=0,k.prototype.setState=function(n,l){var u;u=null!=this.__s&&this.__s!==this.state?this.__s:this.__s=v({},this.state),"function"==typeof n&&(n=n(v({},u),this.props)),n&&v(u,n),null!=n&&this.__v&&(l&&this._sb.push(l),S(this))},k.prototype.forceUpdate=function(n){this.__v&&(this.__e=!0,n&&this.__h.push(n),S(this))},k.prototype.render=_,i=[],r="function"==typeof Promise?Promise.prototype.then.bind(Promise.resolve()):setTimeout,f=function(n,l){return n.__v.__b-l.__v.__b},M.__r=0,e=0;
// Hooks
var W3,R3,J3,Z3,X3=0,Q3=[],ee=l,te=ee.__b,ne=ee.__r,re=ee.diffed,oe=ee.__c,ae=ee.unmount,le=ee.__;function ie(n,l){ee.__h&&ee.__h(R3,n,X3||l),X3=0;var u=R3.__H||(R3.__H={__:[],__h:[]});return n>=u.__.length&&u.__.push({}),u.__[n]}function useState(n){return X3=1,useReducer(he,n)}function useReducer(n,l,u){var t=ie(W3++,2);if(t.t=n,!t.__c&&(t.__=[u?u(l):he(void 0,l),function(n){var l=t.__N?t.__N[0]:t.__[0],u=t.t(l,n);l!==u&&(t.__N=[u,t.__[1]],t.__c.setState({}))}],t.__c=R3,!R3.u)){var i=function(n,l,u){if(!t.__c.__H)return!0;var i=t.__c.__H.__.filter(function(n){return!!n.__c});if(i.every(function(n){return!n.__N}))return!o||o.call(this,n,l,u);var r=t.__c.props!==n;return i.forEach(function(n){if(n.__N){var l=n.__[0];n.__=n.__N,n.__N=void 0,l!==n.__[0]&&(r=!0)}}),o&&o.call(this,n,l,u)||r};R3.u=!0;var o=R3.shouldComponentUpdate,r=R3.componentWillUpdate;R3.componentWillUpdate=function(n,l,u){if(this.__e){var t=o;o=void 0,i(n,l,u),o=t}r&&r.call(this,n,l,u)},R3.shouldComponentUpdate=i}return t.__N||t.__}function useEffect(n,l){var u=ie(W3++,3);!ee.__s&&ce(u.__H,l)&&(u.__=n,u.i=l,R3.__H.__h.push(u))}function useRef(n){return X3=5,useMemo(function(){return{current:n}},[])}function useMemo(n,l){var u=ie(W3++,7);return ce(u.__H,l)&&(u.__=n(),u.__H=l,u.__h=n),u.__}function useCallback(n,l){return X3=8,useMemo(function(){return n},l)}function se2(){for(var n;n=Q3.shift();)if(n.__P&&n.__H)try{n.__H.__h.forEach(pe2),n.__H.__h.forEach(de2),n.__H.__h=[]}catch(l){n.__H.__h=[],ee.__e(l,n.__v)}}ee.__b=function(n){R3=null,te&&te(n)},ee.__=function(n,l){n&&l.__k&&l.__k.__m&&(n.__m=l.__k.__m),le&&le(n,l)},ee.__r=function(n){ne&&ne(n),W3=0;var l=(R3=n.__c).__H;l&&(J3===R3?(l.__h=[],R3.__h=[],l.__.forEach(function(n){n.__N&&(n.__=n.__N),n.i=n.__N=void 0})):(l.__h.forEach(pe2),l.__h.forEach(de2),l.__h=[],W3=0)),J3=R3},ee.diffed=function(n){re&&re(n);var l=n.__c;l&&l.__H&&(l.__H.__h.length&&(1!==Q3.push(l)&&Z3===ee.requestAnimationFrame||((Z3=ee.requestAnimationFrame)||fe2)(se2)),l.__H.__.forEach(function(n){n.i&&(n.__H=n.i),n.i=void 0})),J3=R3=null},ee.__c=function(n,l){l.some(function(n){try{n.__h.forEach(pe2),n.__h=n.__h.filter(function(n){return!n.__||de2(n)})}catch(u){l.some(function(n){n.__h&&(n.__h=[])}),l=[],ee.__e(u,n.__v)}}),oe&&oe(n,l)},ee.unmount=function(n){ae&&ae(n);var l,u=n.__c;u&&u.__H&&(u.__H.__.forEach(function(n){try{pe2(n)}catch(n){l=n}}),u.__H=void 0,l&&ee.__e(l,u.__v))};var _e2="function"==typeof requestAnimationFrame;function fe2(n){var l,u=function(){clearTimeout(t),_e2&&cancelAnimationFrame(l),setTimeout(n)},t=setTimeout(u,100);_e2&&(l=requestAnimationFrame(u))}function pe2(n){var l=R3,u=n.__c;"function"==typeof u&&(n.__c=void 0,u()),R3=l}function de2(n){var l=R3;n.__c=n.__(),R3=l}function ce(n,l){return!n||n.length!==l.length||l.some(function(l,u){return l!==n[u]})}function he(n,l){return"function"==typeof l?l(n):l}

// ═══ Kısa alias'lar ═══
var h2=y,Fragment=_,render=render2;
// ════════════════════════════════════════
//  SABİTLER & YARDIMCILAR
// ════════════════════════════════════════
var PER_PAGE=50,WL_KEY="iu_whitelisted-results",NO_PIC="44884218_345707102882519_2446069589734326272_n",GQL="3dec7e2c57367ef3da3d987d89f9dbc8";
var DTIM={sd:1000,sr:10000,ud:4000,ur:300000};
var slp=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
var ck=function(nm){var p="; "+document.cookie;var s=p.split("; "+nm+"=");return s.length===2?s.pop().split(";").shift():null};
var rnd=function(b,j){j=j||.3;return Math.floor(Math.random()*b*j)+b};
var srt=function(u){return u.slice().sort(function(a,b){return a.username.localeCompare(b.username)})};
var pgU=function(u,p){return srt(u).slice(PER_PAGE*(p-1),PER_PAGE*p)};
var mxP=function(u){return Math.max(1,Math.ceil(u.length/PER_PAGE))};
var ldWL=function(){try{return JSON.parse(localStorage.getItem(WL_KEY))||[]}catch(e){return[]}};
var svWL=function(l){localStorage.setItem(WL_KEY,JSON.stringify(l))};

var filt=function(res,wl,tab,q,f){
  var ids=new Set(wl.map(function(u){return u.id}));var t=q.toLowerCase();
  return res.filter(function(u){
    var isWL=ids.has(u.id);
    if(tab==="nwl"&&isWL)return false;if(tab==="wl"&&!isWL)return false;
    if(!f.nf&&!u.follows_viewer)return false;if(!f.fo&&u.follows_viewer)return false;
    if(!f.ve&&u.is_verified)return false;if(!f.pr&&u.is_private)return false;
    if(!f.na&&u.profile_pic_url.includes(NO_PIC))return false;
    if(t&&!u.username.toLowerCase().includes(t)&&!u.full_name.toLowerCase().includes(t))return false;
    return true;
  });
};

var filtLog=function(log,q,f){
  var t=q.toLowerCase();
  return log.filter(function(e){
    if(!f.ok&&e.ok)return false;if(!f.fl&&!e.ok)return false;
    if(t&&!e.user.username.toLowerCase().includes(t))return false;return true;
  });
};

// ── API ──
var fetchPg=function(cur){
  var uid=ck("ds_user_id");if(!uid)throw new Error("Not logged in");
  var vars={id:uid,include_reel:"true",fetch_mutual:"false",first:"24"};
  if(cur)vars.after=cur;
  return fetch("https://www.instagram.com/graphql/query/?query_hash="+GQL+"&variables="+encodeURIComponent(JSON.stringify(vars))).then(function(r){if(!r.ok)throw new Error("API "+r.status);return r.json()});
};
var doUnf=function(id){
  var cs=ck("csrftoken");if(!cs)throw new Error("No csrf");
  return fetch("https://www.instagram.com/web/friendships/"+id+"/unfollow/",{
    headers:{"content-type":"application/x-www-form-urlencoded","x-csrftoken":cs},
    method:"POST",mode:"cors",credentials:"include"
  }).then(function(r){if(!r.ok)throw new Error("Unfollow "+r.status)});
};

// ── Styles ──
var injectCSS=function(){var s=document.createElement("style");s.textContent="*{box-sizing:border-box}html{background:#111!important}body{margin:0;background:#111!important}.iu{font-family:system-ui,-apple-system,sans-serif;width:100%;max-width:1300px;margin:0 auto;display:flex;flex-direction:column;color:#e0e0e0}.iu .ov{color:#fff}.iu .hd{position:fixed;top:0;left:0;right:0;height:3.5rem;background:rgba(26,26,26,.95);z-index:10;display:flex;align-items:center;border-bottom:1px solid #2a2a2a;backdrop-filter:blur(10px)}.iu .hi{display:flex;align-items:center;padding:0 1rem;gap:.8rem;justify-content:space-between;width:100%;max-width:1300px;margin:0 auto}.iu .lo{display:flex;align-items:center;gap:.5rem;cursor:pointer;user-select:none}.iu .lt{display:flex;flex-direction:column;font-size:.7rem;letter-spacing:2px;font-weight:600;line-height:1.2}.iu .sb{color:#fff;border-radius:6px;padding:.4rem .6rem;font-weight:500;font-family:inherit;background:rgba(255,255,255,.06);border:1px solid #333;outline:none;transition:border .2s;min-width:120px}.iu .sb:focus{border-color:#00e5ff}.iu .pb{width:100%;height:3px;position:absolute;top:0;left:0;appearance:none;border:none;background:0 0}.iu .pb::-webkit-progress-bar{background:0 0}.iu .pb::-webkit-progress-value{background:linear-gradient(90deg,#00e5ff,#00ffc8);border-radius:2px}.iu .sd,.iu .rc,.iu .ul{padding-top:4rem}.iu .sd{position:sticky;top:0;overflow:auto;height:100vh;min-width:260px;border-right:1px solid #222;display:flex;flex-direction:column;padding:1rem;font-size:.9rem;background:#141414}.iu .sd p{margin:.3rem 0;color:#666;font-size:.8rem}.iu .st2{font-size:.7rem;text-transform:uppercase;letter-spacing:1.5px;color:#555;margin-bottom:.4rem}.iu .bg{background:#1e1e1e;border-radius:6px;padding:.5rem .7rem;display:flex;align-items:center;gap:.4rem;cursor:pointer;font-size:.82rem;transition:background .15s;margin-bottom:.3rem}.iu .bg:hover{background:#262626}.iu input[type=checkbox]{width:1rem;height:1rem;accent-color:#00e5ff;cursor:pointer}.iu label{cursor:pointer}.iu .rc{flex:1}.iu .al{border-bottom:1px solid #222;padding:.6rem 1rem;margin:.4rem 1rem 0;font-size:1rem;color:#555;font-weight:700;letter-spacing:1px}.iu .ri{display:flex;align-items:center;padding:.55rem 1rem;cursor:pointer;border-radius:4px;transition:background .1s}.iu .ri:hover{background:rgba(255,255,255,.03)}.iu .ac{position:relative;flex-shrink:0}.iu .av{width:50px;height:50px;border-radius:50%;object-fit:cover;border:2px solid #222;transition:filter .2s}.iu .ac:hover .av{filter:brightness(.3) blur(2px)}.iu .ao{display:none;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}.iu .ac:hover .ao{display:block}.iu .ui{display:flex;flex-direction:column;margin-left:.7rem;flex:1;min-width:0}.iu .un{font-size:.88rem;font-weight:600;color:#e0e0e0;text-decoration:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.iu .un:hover{color:#00e5ff}.iu .fn{font-size:.75rem;color:#666;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.iu .vb{background:#49adf4;border-radius:50%;padding:.1rem .2rem;font-size:.5rem;margin-left:.3rem;flex-shrink:0}.iu .pt{border:1.5px solid #51bb42;border-radius:16px;color:#51bb42;font-size:.65rem;font-weight:600;padding:.15rem .4rem;margin-left:auto;flex-shrink:0}.iu .cb2{margin-left:.4rem;flex-shrink:0}.iu .tbs{display:flex;padding:.6rem 1rem;gap:.4rem}.iu .tb{flex:1;text-align:center;padding:.5rem;border-radius:6px;cursor:pointer;font-size:.82rem;font-weight:500;color:#555;transition:all .15s}.iu .tb:hover{color:#999}.iu .ta{color:#e0e0e0;background:#222}.iu a{color:inherit;text-decoration:none;cursor:pointer}.iu a:hover{color:#00e5ff}.iu button{border:none;cursor:pointer;background:#222;border-radius:6px;color:#fff;font-family:inherit;transition:background .15s;padding:.4rem .7rem}.iu button:hover{background:#2a2a2a}.iu .bc{font-size:.75rem;background:#1a1a1a;border:1px solid #333}.iu .bc:hover{border-color:#00e5ff;color:#00e5ff}.iu .br{background:0 0;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:1.6rem;font-weight:300;letter-spacing:4px;color:#fff;border:2px solid rgba(255,255,255,.2);height:150px;width:150px;border-radius:50%;transition:all .3s}.iu .br:hover{border-color:#00e5ff;color:#00e5ff;box-shadow:0 0 40px rgba(0,229,255,.15)}.iu .bu{font-size:.9rem;padding:.65rem 1rem;background:#ac2626!important;border-radius:10px;margin-top:auto;margin-bottom:.8rem;font-weight:600}.iu .bu:hover{background:#c42e2e!important}.iu .bp{width:100%;padding:.4rem;font-size:.8rem;background:#1e1e1e;border:1px solid #333;border-radius:6px;margin-bottom:.6rem}.iu .bp:hover{border-color:#555}.iu .pn{display:flex;align-items:center;justify-content:center;gap:.6rem;padding:.4rem 0;font-size:.8rem;color:#666}.iu .pn a{padding:.2rem .5rem;border-radius:4px;transition:background .15s}.iu .pn a:hover{background:#222}.iu .ul{flex:1;padding:1rem}.iu .le{padding:.4rem .6rem;font-size:.82rem}.iu .ls{color:#ccc}.iu .lf{color:#e55}.iu .ld{text-align:center;padding:1.2rem;color:#56d756;font-size:1.1rem;font-weight:600}.iu .lc{color:#00e5ff;margin-left:.2rem;font-size:.75rem}.iu .bk{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:100;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px)}.iu .sm{background:#1e1e1e;border:1px solid #333;border-radius:10px;padding:1.2rem;width:550px;max-width:95vw}.iu .sm h3{text-align:center;color:#fff;margin:0 0 .8rem}.iu .sr{display:flex;align-items:center;justify-content:space-between;padding:.35rem 0;gap:.4rem}.iu .sr label{color:#bbb;font-size:.8rem}.iu .sr input[type=number]{width:75px;background:#111;color:#fff;border:1px solid #333;border-radius:4px;padding:.25rem .4rem;outline:none}.iu .su{color:#666;font-size:.75rem;margin-left:.2rem}.iu .sa{display:flex;justify-content:center;gap:.4rem;margin-top:.8rem}.iu .bm{padding:.35rem 1rem;border-radius:5px;font-size:.8rem;border:1px solid #444;background:#2a2a2a;color:#fff;cursor:pointer}.iu .bm:hover{background:#383838}.iu .wn{color:#fdd835;text-align:center;font-size:.75rem;margin-top:.6rem}.iu .wn b{color:#e55}.iu .to{position:fixed;bottom:1rem;right:1rem;display:flex;align-items:center;gap:.5rem;max-width:360px;padding:.65rem .9rem;border-radius:8px;z-index:20;font-size:.82rem;color:#fff;background:#2196f3;box-shadow:0 4px 20px rgba(0,0,0,.3);animation:ti .3s ease-out}.iu .to.ok{background:#2e7d32}.iu .to.er{background:#c62828}.iu .tm2{flex:1;margin:0}.iu .tc{background:0 0;border:none;color:inherit;cursor:pointer;font-size:1.1rem;padding:0;line-height:1}@keyframes ti{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}";document.head.appendChild(s)};

// ── Reducer ──
var INIT={s:"i"};
var red=function(st,a){
  switch(a.t){
    case"go":return{s:"sc",pg:1,q:"",tab:"nwl",pct:0,res:[],sel:[],wl:a.wl,f:{nf:true,fo:false,ve:true,pr:true,na:true}};
    case"pr":return st.s!=="sc"?st:Object.assign({},st,{pct:a.pct,res:a.res});
    case"pg":return st.s!=="sc"?st:Object.assign({},st,{pg:a.pg});
    case"q":return st.s==="i"?st:Object.assign({},st,{q:a.v});
    case"tb":return st.s!=="sc"?st:Object.assign({},st,{tab:a.v,sel:[]});
    case"sf":return st.s!=="sc"?st:Object.assign({},st,{sel:[],f:Object.assign({},st.f,a.f)});
    case"uf":return st.s!=="uf"?st:Object.assign({},st,{f:Object.assign({},st.f,a.f)});
    case"sl":return st.s!=="sc"?st:Object.assign({},st,{sel:a.u});
    case"tg":return st.s!=="sc"?st:Object.assign({},st,{sel:a.on?st.sel.concat([a.u]):st.sel.filter(function(x){return x.id!==a.u.id})});
    case"wl":return st.s!=="sc"?st:Object.assign({},st,{wl:a.wl});
    case"uf!":if(st.s!=="sc")return st;if(!st.sel.length){alert("Select at least one user");return st}if(!confirm("Are you sure?"))return st;return{s:"uf",pct:0,q:"",sel:st.sel,log:[],f:{ok:true,fl:true}};
    case"up":return st.s!=="uf"?st:Object.assign({},st,{pct:a.pct,log:st.log.concat([a.e])});
    case"rs":return INIT;
    default:return st;
  }
};

// ── App Component ──
var App=function(){
  var stR=useReducer(red,INIT),st=stR[0],dp=stR[1];
  var toR=useState({show:false}),toast=toR[0],setToast=toR[1];
  var tmR=useState(Object.assign({},DTIM)),tm=tmR[0],setTm=tmR[1];
  var ssR=useState(false),showS=ssR[0],setShowS=ssR[1];
  var pauseRef=useRef(false),abortRef=useRef(false);
  var kickR=useState(0),kick=kickR[1];
  var active=st.s!=="i"&&st.pct<100;

  // beforeunload
  useEffect(function(){
    if(!active)return;
    var h=function(e){e.preventDefault();e.returnValue=""};
    window.addEventListener("beforeunload",h);
    return function(){window.removeEventListener("beforeunload",h)};
  },[active]);

  // Scan logic
  useEffect(function(){
    if(st.s!=="sc")return;abortRef.current=false;
    var run=async function(){
      var col=st.res.slice(),cyc=0,cur,more=true,tot=-1,got=0;
      while(more){
        if(abortRef.current)return;
        try{
          var r=await fetchPg(cur);var e=r.data.user.edge_follow;
          if(tot===-1)tot=e.count;more=e.page_info.has_next_page;cur=e.page_info.end_cursor;
          got+=e.edges.length;e.edges.forEach(function(x){col.push(x.node)});
          dp({t:"pr",pct:Math.floor(got/tot*100),res:col.slice()});
        }catch(err){console.error(err);continue}
        while(pauseRef.current){if(abortRef.current)return;await slp(1000)}
        await slp(rnd(tm.sd));
        if(++cyc>6){cyc=0;setToast({show:true,text:"Sleeping "+tm.sr/1000+"s..."});await slp(tm.sr);setToast({show:false})}
      }
      setToast({show:true,text:"Scan complete!",cls:"ok"});
    };run();
    return function(){abortRef.current=true};
  },[st.s]);

  // Unfollow logic
  useEffect(function(){
    if(st.s!=="uf")return;abortRef.current=false;
    var run=async function(){
      var i=0;
      for(var u of st.sel){
        if(abortRef.current)return;i++;
        var pct=Math.floor(i/st.sel.length*100);
        try{await doUnf(u.id);dp({t:"up",pct:pct,e:{user:u,ok:true}})}
        catch(err){console.error(err);dp({t:"up",pct:pct,e:{user:u,ok:false}})}
        if(u===st.sel[st.sel.length-1])break;
        await slp(rnd(tm.ud,.2));
        if(i%5===0){setToast({show:true,text:"Sleeping "+tm.ur/60000+"min..."});await slp(tm.ur);setToast({show:false})}
      }
    };run();
    return function(){abortRef.current=true};
  },[st.s]);

  var handleWL=useCallback(function(u){
    if(st.s!=="sc")return;var up;
    if(st.tab==="nwl")up=st.wl.concat([u]);else up=st.wl.filter(function(x){return x.id!==u.id});
    svWL(up);dp({t:"wl",wl:up});
  },[st]);

  var fl=useMemo(function(){return st.s!=="sc"?[]:filt(st.res,st.wl,st.tab,st.q,st.f)},[st]);

  // Scan view
  var scanView=function(){
    if(st.s!=="sc")return null;
    var filtered=fl;var mp2=mxP(filtered);var pu=pgU(filtered,st.pg);
    var sids=new Set(st.sel.map(function(u){return u.id}));
    var fOpts=[["nf","Non-Followers"],["fo","Followers"],["ve","Verified"],["pr","Private"],["na","No Avatar"]];
    var last="";
    var items=[];
    for(var idx=0;idx<pu.length;idx++){
      var u=pu[idx];var lt=u.username[0].toUpperCase();
      if(lt!==last){last=lt;items.push(h2("div",{class:"al",key:"a"+lt},lt))}
      items.push(h2("label",{class:"ri",key:u.id},
        h2("div",{style:"display:flex;align-items:center;flex:1;min-width:0"},
          h2("div",{class:"ac",onClick:function(usr){return function(e){e.preventDefault();e.stopPropagation();handleWL(usr)}}(u)},
            h2("img",{class:"av",alt:u.username,src:u.profile_pic_url,loading:"lazy"}),
            h2("span",{class:"ao"},st.tab==="nwl"?h2("svg",{width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"#00e5ff","stroke-width":2},h2("path",{d:"M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"}),h2("circle",{cx:8.5,cy:7,r:4}),h2("polyline",{points:"17 11 19 13 23 9"})):h2("svg",{width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"#e55","stroke-width":2},h2("path",{d:"M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"}),h2("circle",{cx:8.5,cy:7,r:4}),h2("line",{x1:18,y1:8,x2:23,y2:13}),h2("line",{x1:23,y1:8,x2:18,y2:13})))
          ),
          h2("div",{class:"ui"},h2("a",{class:"un",target:"_blank",href:"/"+u.username,rel:"noreferrer"},u.username),h2("span",{class:"fn"},u.full_name)),
          u.is_verified?h2("span",{class:"vb"},"✔"):null,
          u.is_private?h2("span",{class:"pt"},"Private"):null
        ),
        h2("input",{class:"cb2",type:"checkbox",checked:sids.has(u.id),onChange:function(usr){return function(e){dp({t:"tg",u:usr,on:e.target.checked})}}(u)})
      ));
    }
    return h2("section",{style:"display:flex"},
      h2("aside",{class:"sd"},
        h2("span",{class:"st2"},"Filter"),
        fOpts.map(function(o){return h2("label",{class:"bg",key:o[0]},h2("input",{type:"checkbox",name:o[0],checked:st.f[o[0]],onChange:function(e){if(st.sel.length>0&&!confirm("Will clear selection"))return;var obj={};obj[e.target.name]=e.target.checked;dp({t:"sf",f:obj})}}),o[1])}),
        h2("div",{style:"flex:1;padding-top:.5rem"},h2("p",null,"Shown: "+filtered.length),h2("p",null,"Total: "+st.res.length)),
        h2("button",{class:"bp",onClick:function(){pauseRef.current=!pauseRef.current;kick(function(n){return n+1})}},pauseRef.current?"▶ Resume":"⏸ Pause"),
        h2("div",{class:"pn"},h2("a",{onClick:function(){if(st.pg>1)dp({t:"pg",pg:st.pg-1})}},"❮"),h2("span",null,st.pg+" / "+mp2),h2("a",{onClick:function(){if(st.pg<mp2)dp({t:"pg",pg:st.pg+1})}},"❯")),
        h2("button",{class:"bu",onClick:function(){dp({t:"uf!"})}},"UNFOLLOW ("+st.sel.length+")")
      ),
      h2("article",{class:"rc"},
        h2("nav",{class:"tbs"},h2("div",{class:"tb "+(st.tab==="nwl"?"ta":""),onClick:function(){dp({t:"tb",v:"nwl"})}},"Non-Whitelisted"),h2("div",{class:"tb "+(st.tab==="wl"?"ta":""),onClick:function(){dp({t:"tb",v:"wl"})}},"Whitelisted")),
        items
      )
    );
  };

  // Unfollow view
  var unfView=function(){
    if(st.s!=="uf")return null;
    var flog=filtLog(st.log,st.q,st.f);var done=st.log.length===st.sel.length;var tot=st.sel.length;
    return h2("section",{style:"display:flex"},
      h2("aside",{class:"sd"},
        h2("span",{class:"st2"},"Filter"),
        h2("label",{class:"bg"},h2("input",{type:"checkbox",name:"ok",checked:st.f.ok,onChange:function(e){dp({t:"uf",f:{ok:e.target.checked}})}}),"Succeeded"),
        h2("label",{class:"bg"},h2("input",{type:"checkbox",name:"fl",checked:st.f.fl,onChange:function(e){dp({t:"uf",f:{fl:e.target.checked}})}}),"Failed")
      ),
      h2("article",{class:"ul"},
        done?h2("div",{class:"ld"},"✓ All Done!"):null,
        flog.map(function(e,i){return h2("div",{class:"le "+(e.ok?"ls":"lf"),key:e.user.id},e.ok?"Unfollowed ":"Failed: ",h2("a",{href:"../"+e.user.username,target:"_blank",rel:"noreferrer"},e.user.username),h2("span",{class:"lc"},"["+(i+1)+"/"+tot+"]"))})
      )
    );
  };

  // Logo SVG
  var logo=h2("svg",{width:36,height:36,viewBox:"0 0 354 354",fill:"none"},h2("circle",{cx:177,cy:177,r:177,fill:"#111"}),h2("circle",{cx:177,cy:115,r:50,fill:"#222"}),h2("ellipse",{cx:177,cy:243,rx:76,ry:66,fill:"#222"}),h2("rect",{x:243,y:112,width:66,height:20,rx:10,fill:"#00e5ff"}));

  return h2("main",{id:"main",role:"main",class:"iu"},h2("section",{class:"ov"},
    // Header
    h2("header",{class:"hd"},
      active?h2("progress",{class:"pb",value:st.s!=="i"?st.pct:0,max:100}):null,
      h2("div",{class:"hi"},
        h2("div",{class:"lo",onClick:function(){if(active)return;if(st.s==="i"){if(confirm("Back to Instagram?"))location.reload()}else dp({t:"rs"})}},logo,h2("div",{class:"lt"},h2("span",null,"Instagram"),h2("span",null,"Unfollowers"))),
        h2("button",{class:"bc",onClick:function(){if(st.s==="sc"){var txt=srt(fl).map(function(u){return u.username}).join("\n");navigator.clipboard.writeText(txt).then(function(){alert("Copied!")})}},disabled:st.s==="i"},"📋 Copy"),
        st.s==="i"?h2("svg",{style:"cursor:pointer;flex-shrink:0",fill:"#888",width:20,height:20,viewBox:"0 0 24 24",onClick:function(){setShowS(true)}},h2("path",{d:"M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 00-.48-.41h-3.84a.48.48 0 00-.48.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 00-.59.22L2.74 8.87a.48.48 0 00.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1112 8.4a3.6 3.6 0 010 7.2z"})):null,
        h2("input",{type:"text",class:"sb",placeholder:"Search...",disabled:st.s==="i",value:st.s==="i"?"":st.q,onInput:function(e){dp({t:"q",v:e.target.value})}}),
        st.s==="sc"?h2(Fragment,null,h2("input",{title:"Select page",type:"checkbox",disabled:st.pct<100&&!pauseRef.current,onClick:function(e){dp({t:"sl",u:e.target.checked?pgU(fl,st.pg):[]})}}),h2("input",{title:"Select all",type:"checkbox",disabled:st.pct<100&&!pauseRef.current,onClick:function(e){dp({t:"sl",u:e.target.checked?fl:[]})}})):null
      )
    ),
    // Content
    st.s==="i"?h2("button",{class:"br",onClick:function(){dp({t:"go",wl:ldWL()})}},"RUN"):null,
    scanView(),
    unfView(),
    // Toast
    toast.show?h2("div",{class:"to "+(toast.cls||"")},h2("p",{class:"tm2"},toast.text),h2("button",{class:"tc",onClick:function(){setToast({show:false})}},"×")):null,
    // Settings
    showS?function(){
      var fR=useState(Object.assign({},tm)),f=fR[0],sf=fR[1];
      var flds=[["sd","Between searches"],["sr","Wait after 5 searches"],["ud","Between unfollows"],["ur","Wait after 5 unfollows"]];
      return h2("div",{class:"bk",onClick:function(){setShowS(false)}},h2("div",{class:"sm",onClick:function(e){e.stopPropagation()}},
        h2("h3",null,"Settings"),
        flds.map(function(x){return h2("div",{class:"sr",key:x[0]},h2("label",null,x[1]),h2("div",null,h2("input",{type:"number",min:500,max:999999,value:f[x[0]],onInput:function(e){var obj={};obj[x[0]]=+e.target.value;sf(function(p){return Object.assign({},p,obj)})}}),h2("span",{class:"su"},"ms")))}),
        h2("p",{class:"wn"},h2("b",null,"WARNING:")," Changing these can get your account banned!"),
        h2("div",{class:"sa"},h2("button",{class:"bm",onClick:function(){setShowS(false)}},"Cancel"),h2("button",{class:"bm",onClick:function(){setTm(f);setShowS(false)}},"Save"))
      ));
    }():null
  ));
};

// ── BAŞLAT ──
document.title="Instagram Unfollowers";
document.body.innerHTML="";
injectCSS();
render(h2(App,null),document.body);
console.log("%c✅ Instagram Unfollowers loaded!","color:#00e5ff;font-size:14px;font-weight:bold");

})();