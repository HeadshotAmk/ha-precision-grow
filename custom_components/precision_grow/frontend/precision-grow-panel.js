var Y=globalThis,Z=Y.ShadowRoot&&(Y.ShadyCSS===void 0||Y.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,at=Symbol(),xt=new WeakMap,H=class{constructor(t,s,r){if(this._$cssResult$=!0,r!==at)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=s}get styleSheet(){let t=this.o,s=this.t;if(Z&&t===void 0){let r=s!==void 0&&s.length===1;r&&(t=xt.get(s)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&xt.set(s,t))}return t}toString(){return this.cssText}},kt=e=>new H(typeof e=="string"?e:e+"",void 0,at),k=(e,...t)=>{let s=e.length===1?e[0]:t.reduce((r,i,n)=>r+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[n+1],e[0]);return new H(s,e,at)},St=(e,t)=>{if(Z)e.adoptedStyleSheets=t.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(let s of t){let r=document.createElement("style"),i=Y.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=s.cssText,e.appendChild(r)}},ot=Z?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let s="";for(let r of t.cssRules)s+=r.cssText;return kt(s)})(e):e;var{is:ne,defineProperty:ae,getOwnPropertyDescriptor:oe,getOwnPropertyNames:le,getOwnPropertySymbols:de,getPrototypeOf:ce}=Object,J=globalThis,Ct=J.trustedTypes,pe=Ct?Ct.emptyScript:"",ue=J.reactiveElementPolyfillSupport,I=(e,t)=>e,lt={toAttribute(e,t){switch(t){case Boolean:e=e?pe:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let s=e;switch(t){case Boolean:s=e!==null;break;case Number:s=e===null?null:Number(e);break;case Object:case Array:try{s=JSON.parse(e)}catch{s=null}}return s}},Tt=(e,t)=>!ne(e,t),Et={attribute:!0,type:String,converter:lt,reflect:!1,useDefault:!1,hasChanged:Tt};Symbol.metadata??=Symbol("metadata"),J.litPropertyMetadata??=new WeakMap;var y=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=Et){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(t,s),!s.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(t,r,s);i!==void 0&&ae(this.prototype,t,i)}}static getPropertyDescriptor(t,s,r){let{get:i,set:n}=oe(this.prototype,t)??{get(){return this[s]},set(a){this[s]=a}};return{get:i,set(a){let c=i?.call(this);n?.call(this,a),this.requestUpdate(t,c,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Et}static _$Ei(){if(this.hasOwnProperty(I("elementProperties")))return;let t=ce(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(I("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(I("properties"))){let s=this.properties,r=[...le(s),...de(s)];for(let i of r)this.createProperty(i,s[i])}let t=this[Symbol.metadata];if(t!==null){let s=litPropertyMetadata.get(t);if(s!==void 0)for(let[r,i]of s)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[s,r]of this.elementProperties){let i=this._$Eu(s,r);i!==void 0&&this._$Eh.set(i,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let s=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let i of r)s.unshift(ot(i))}else t!==void 0&&s.push(ot(t));return s}static _$Eu(t,s){let r=s.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,s=this.constructor.elementProperties;for(let r of s.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return St(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,s,r){this._$AK(t,r)}_$ET(t,s){let r=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,r);if(i!==void 0&&r.reflect===!0){let n=(r.converter?.toAttribute!==void 0?r.converter:lt).toAttribute(s,r.type);this._$Em=t,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(t,s){let r=this.constructor,i=r._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let n=r.getPropertyOptions(i),a=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:lt;this._$Em=i;let c=a.fromAttribute(s,n.type);this[i]=c??this._$Ej?.get(i)??c,this._$Em=null}}requestUpdate(t,s,r,i=!1,n){if(t!==void 0){let a=this.constructor;if(i===!1&&(n=this[t]),r??=a.getPropertyOptions(t),!((r.hasChanged??Tt)(n,s)||r.useDefault&&r.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,r))))return;this.C(t,s,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,s,{useDefault:r,reflect:i,wrapped:n},a){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??s??this[t]),n!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(s=void 0),this._$AL.set(t,s)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(s){Promise.reject(s)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,n]of r){let{wrapped:a}=n,c=this[i];a!==!0||this._$AL.has(i)||c===void 0||this.C(i,void 0,n,c)}}let t=!1,s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(s)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(s)}willUpdate(t){}_$AE(t){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(t){}firstUpdated(t){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[I("elementProperties")]=new Map,y[I("finalized")]=new Map,ue?.({ReactiveElement:y}),(J.reactiveElementVersions??=[]).push("2.1.2");var _t=globalThis,At=e=>e,X=_t.trustedTypes,Rt=X?X.createPolicy("lit-html",{createHTML:e=>e}):void 0,Ht="$lit$",w=`lit$${Math.random().toFixed(9).slice(2)}$`,It="?"+w,he=`<${It}>`,E=document,F=()=>E.createComment(""),O=e=>e===null||typeof e!="object"&&typeof e!="function",gt=Array.isArray,me=e=>gt(e)||typeof e?.[Symbol.iterator]=="function",dt=`[ 	
\f\r]`,N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Mt=/-->/g,Lt=/>/g,S=RegExp(`>|${dt}(?:([^\\s"'>=/]+)(${dt}*=${dt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Pt=/'/g,Dt=/"/g,Nt=/^(?:script|style|textarea|title)$/i,ft=e=>(t,...s)=>({_$litType$:e,strings:t,values:s}),o=ft(1),Q=ft(2),Ze=ft(3),T=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),zt=new WeakMap,C=E.createTreeWalker(E,129);function Ft(e,t){if(!gt(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Rt!==void 0?Rt.createHTML(t):t}var _e=(e,t)=>{let s=e.length-1,r=[],i,n=t===2?"<svg>":t===3?"<math>":"",a=N;for(let c=0;c<s;c++){let l=e[c],p,u,h=-1,g=0;for(;g<l.length&&(a.lastIndex=g,u=a.exec(l),u!==null);)g=a.lastIndex,a===N?u[1]==="!--"?a=Mt:u[1]!==void 0?a=Lt:u[2]!==void 0?(Nt.test(u[2])&&(i=RegExp("</"+u[2],"g")),a=S):u[3]!==void 0&&(a=S):a===S?u[0]===">"?(a=i??N,h=-1):u[1]===void 0?h=-2:(h=a.lastIndex-u[2].length,p=u[1],a=u[3]===void 0?S:u[3]==='"'?Dt:Pt):a===Dt||a===Pt?a=S:a===Mt||a===Lt?a=N:(a=S,i=void 0);let b=a===S&&e[c+1].startsWith("/>")?" ":"";n+=a===N?l+he:h>=0?(r.push(p),l.slice(0,h)+Ht+l.slice(h)+w+b):l+w+(h===-2?c:b)}return[Ft(e,n+(e[s]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},B=class e{constructor({strings:t,_$litType$:s},r){let i;this.parts=[];let n=0,a=0,c=t.length-1,l=this.parts,[p,u]=_e(t,s);if(this.el=e.createElement(p,r),C.currentNode=this.el.content,s===2||s===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=C.nextNode())!==null&&l.length<c;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(Ht)){let g=u[a++],b=i.getAttribute(h).split(w),x=/([.?@])?(.*)/.exec(g);l.push({type:1,index:n,name:x[2],strings:b,ctor:x[1]==="."?pt:x[1]==="?"?ut:x[1]==="@"?ht:P}),i.removeAttribute(h)}else h.startsWith(w)&&(l.push({type:6,index:n}),i.removeAttribute(h));if(Nt.test(i.tagName)){let h=i.textContent.split(w),g=h.length-1;if(g>0){i.textContent=X?X.emptyScript:"";for(let b=0;b<g;b++)i.append(h[b],F()),C.nextNode(),l.push({type:2,index:++n});i.append(h[g],F())}}}else if(i.nodeType===8)if(i.data===It)l.push({type:2,index:n});else{let h=-1;for(;(h=i.data.indexOf(w,h+1))!==-1;)l.push({type:7,index:n}),h+=w.length-1}n++}}static createElement(t,s){let r=E.createElement("template");return r.innerHTML=t,r}};function L(e,t,s=e,r){if(t===T)return t;let i=r!==void 0?s._$Co?.[r]:s._$Cl,n=O(t)?void 0:t._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(e),i._$AT(e,s,r)),r!==void 0?(s._$Co??=[])[r]=i:s._$Cl=i),i!==void 0&&(t=L(e,i._$AS(e,t.values),i,r)),t}var ct=class{constructor(t,s){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:s},parts:r}=this._$AD,i=(t?.creationScope??E).importNode(s,!0);C.currentNode=i;let n=C.nextNode(),a=0,c=0,l=r[0];for(;l!==void 0;){if(a===l.index){let p;l.type===2?p=new U(n,n.nextSibling,this,t):l.type===1?p=new l.ctor(n,l.name,l.strings,this,t):l.type===6&&(p=new mt(n,this,t)),this._$AV.push(p),l=r[++c]}a!==l?.index&&(n=C.nextNode(),a++)}return C.currentNode=E,i}p(t){let s=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,s),s+=r.strings.length-2):r._$AI(t[s])),s++}},U=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,s,r,i){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=t,this._$AB=s,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,s=this._$AM;return s!==void 0&&t?.nodeType===11&&(t=s.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,s=this){t=L(this,t,s),O(t)?t===d||t==null||t===""?(this._$AH!==d&&this._$AR(),this._$AH=d):t!==this._$AH&&t!==T&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):me(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==d&&O(this._$AH)?this._$AA.nextSibling.data=t:this.T(E.createTextNode(t)),this._$AH=t}$(t){let{values:s,_$litType$:r}=t,i=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=B.createElement(Ft(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(s);else{let n=new ct(i,this),a=n.u(this.options);n.p(s),this.T(a),this._$AH=n}}_$AC(t){let s=zt.get(t.strings);return s===void 0&&zt.set(t.strings,s=new B(t)),s}k(t){gt(this._$AH)||(this._$AH=[],this._$AR());let s=this._$AH,r,i=0;for(let n of t)i===s.length?s.push(r=new e(this.O(F()),this.O(F()),this,this.options)):r=s[i],r._$AI(n),i++;i<s.length&&(this._$AR(r&&r._$AB.nextSibling,i),s.length=i)}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(!1,!0,s);t!==this._$AB;){let r=At(t).nextSibling;At(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},P=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,s,r,i,n){this.type=1,this._$AH=d,this._$AN=void 0,this.element=t,this.name=s,this._$AM=i,this.options=n,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=d}_$AI(t,s=this,r,i){let n=this.strings,a=!1;if(n===void 0)t=L(this,t,s,0),a=!O(t)||t!==this._$AH&&t!==T,a&&(this._$AH=t);else{let c=t,l,p;for(t=n[0],l=0;l<n.length-1;l++)p=L(this,c[r+l],s,l),p===T&&(p=this._$AH[l]),a||=!O(p)||p!==this._$AH[l],p===d?t=d:t!==d&&(t+=(p??"")+n[l+1]),this._$AH[l]=p}a&&!i&&this.j(t)}j(t){t===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},pt=class extends P{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===d?void 0:t}},ut=class extends P{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==d)}},ht=class extends P{constructor(t,s,r,i,n){super(t,s,r,i,n),this.type=5}_$AI(t,s=this){if((t=L(this,t,s,0)??d)===T)return;let r=this._$AH,i=t===d&&r!==d||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,n=t!==d&&(r===d||i);i&&this.element.removeEventListener(this.name,this,r),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},mt=class{constructor(t,s,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=s,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){L(this,t)}};var ge=_t.litHtmlPolyfillSupport;ge?.(B,U),(_t.litHtmlVersions??=[]).push("3.3.3");var Ot=(e,t,s)=>{let r=s?.renderBefore??t,i=r._$litPart$;if(i===void 0){let n=s?.renderBefore??null;r._$litPart$=i=new U(t.insertBefore(F(),n),n,void 0,s??{})}return i._$AI(e),i};var bt=globalThis,f=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ot(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return T}};f._$litElement$=!0,f.finalized=!0,bt.litElementHydrateSupport?.({LitElement:f});var fe=bt.litElementPolyfillSupport;fe?.({LitElement:f});(bt.litElementVersions??=[]).push("4.2.2");var tt=600,A=56,et=4,Bt=4,W=class extends f{constructor(){super(...arguments);this.series=[];this.start=0;this.end=0;this.noData="No data";this.lang="en";this._hover=null}_x(s){let r=Math.max(1,this.end-this.start);return et+(s-this.start)/r*(tt-et-Bt)}_range(s){let r=1/0,i=-1/0;for(let[,a]of s.points)a<r&&(r=a),a>i&&(i=a);if(s.band&&(r=Math.min(r,s.band[0]),i=Math.max(i,s.band[1])),!isFinite(r))return[0,1];if(i-r<1e-6)return[r-1,i+1];let n=(i-r)*.08;return[r-n,i+n]}_valueAt(s,r){let i=null;for(let[n,a]of s.points){if(n>r)break;i=a}return i}_onMove(s){let r=s.currentTarget.getBoundingClientRect(),i=(s.clientX-r.left)/r.width;this._hover=this.start+Math.min(1,Math.max(0,i))*(this.end-this.start)}_lane(s,r){let[i,n]=this._range(s),a=u=>A-4-(u-i)/(n-i)*(A-8),c=r*A,l="";s.points.forEach(([u,h],g)=>{let b=this._x(u).toFixed(1),x=(c+a(h)).toFixed(1);if(g===0)l+=`M${b},${x}`;else{let ie=(c+a(s.points[g-1][1])).toFixed(1);l+=`L${b},${ie}L${b},${x}`}}),s.points.length&&(l+=`L${this._x(this.end).toFixed(1)},${(c+a(s.points[s.points.length-1][1])).toFixed(1)}`);let p=s.band?Q`<rect class="band" x=${et} width=${tt-et-Bt}
          y=${c+a(s.band[1])} height=${Math.max(0,a(s.band[0])-a(s.band[1]))}></rect>`:d;return Q`
      <line class="sep" x1="0" x2=${tt} y1=${c+A} y2=${c+A}></line>
      ${p}
      <path d=${l} stroke=${s.color} class="line"></path>`}render(){let s=this.series.filter(a=>a.points.length);if(!s.length)return o`<div class="empty">${this.noData}</div>`;let r=s.length*A,i=this._hover!==null?this._x(this._hover):null,n=a=>a.decimals??1;return o`
      <div class="wrap">
        <div class="labels">
          ${s.map(a=>{let c=this._hover!==null?this._valueAt(a,this._hover):a.points[a.points.length-1][1];return o`<div class="label" style="height:${A}px">
              <span class="dot" style="background:${a.color}"></span>
              <span class="name">${a.label}</span>
              <span class="val">${c===null?"\u2013":c.toLocaleString(this.lang,{minimumFractionDigits:n(a),maximumFractionDigits:n(a)})} ${a.unit}</span>
            </div>`})}
        </div>
        <svg viewBox="0 0 ${tt} ${r}" preserveAspectRatio="none" style="height:${r}px"
          @pointermove=${this._onMove} @pointerleave=${()=>this._hover=null}>
          ${s.map((a,c)=>this._lane(a,c))}
          ${i!==null?Q`<line class="hover" x1=${i} x2=${i} y1="0" y2=${r}></line>`:d}
        </svg>
      </div>
      <div class="axis">
        <span>${this._time(this.start)}</span>
        <span>${this._hover!==null?this._time(this._hover):""}</span>
        <span>${this._time(this.end)}</span>
      </div>`}_time(s){let r=new Date(s);return this.end-this.start>36*3600*1e3?r.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit"}):r.toLocaleTimeString(this.lang,{hour:"2-digit",minute:"2-digit"})}};W.properties={series:{attribute:!1},start:{type:Number},end:{type:Number},noData:{type:String,attribute:"no-data"},lang:{type:String},_hover:{state:!0}},W.styles=k`
    .wrap { display: flex; gap: 8px; }
    .labels { flex: 0 0 auto; min-width: 120px; }
    .label { display: flex; flex-direction: column; justify-content: center; font-size: 12px;
      color: var(--secondary-text-color); position: relative; padding-left: 12px; }
    .label .val { font-size: 15px; color: var(--primary-text-color); font-variant-numeric: tabular-nums; }
    .dot { position: absolute; left: 0; top: 50%; width: 6px; height: 6px; border-radius: 50%;
      transform: translateY(-50%); }
    svg { flex: 1 1 auto; width: 100%; touch-action: none; display: block; }
    .line { fill: none; stroke-width: 2; vector-effect: non-scaling-stroke; }
    .band { fill: var(--success-color, #43a047); opacity: 0.12; }
    .sep { stroke: var(--divider-color); stroke-width: 1; vector-effect: non-scaling-stroke; }
    .hover { stroke: var(--secondary-text-color); stroke-width: 1; stroke-dasharray: 3 3;
      vector-effect: non-scaling-stroke; }
    .axis { display: flex; justify-content: space-between; font-size: 11px;
      color: var(--secondary-text-color); padding-left: 128px; margin-top: 2px; }
    .empty { color: var(--secondary-text-color); font-size: 13px; padding: 16px 0; }
  `;customElements.get("pg-chart")||customElements.define("pg-chart",W);var st=class{constructor(t,s,r,i,n){this.hass=t;this.grow=s;this.t=r;this.history=i;this.host=n}get lang(){return this.hass.locale?.language??this.hass.language}state(t){let s=this.grow.entities[t];return s?this.hass.states[s]:void 0}has(t){return!!this.state(t)}num(t){let s=this.state(t);if(!s)return null;let r=parseFloat(s.state);return isFinite(r)?r:null}number(t,s=1){return t.toLocaleString(this.lang,{maximumFractionDigits:s})}fmt(t,s=1){let r=this.state(t);if(!r||r.state==="unknown"||r.state==="unavailable")return"\u2013";let i=parseFloat(r.state),n=r.attributes.unit_of_measurement??"";if(!isFinite(i))return r.state;let a=this.number(i,s);return n?`${a} ${n}`:a}status(t){return this.state(t)?.state}range(t,s){return!Array.isArray(t)||t[0]==null||t[1]==null?"":`${this.t.target} ${t[0]}\u2013${t[1]} ${s}`}band(t){let s=this.grow.targets[t];return Array.isArray(s)?[s[0],s[1]]:null}date(t){if(!t)return"\u2013";let s=new Date(t.length===10?`${t}T00:00:00`:t);return isNaN(s.getTime())?t:s.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit",year:"numeric"})}moreInfo(t){let s=this.grow.entities[t]??t;this.host.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:s},bubbles:!0,composed:!0}))}toast(t){this.host.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}async service(t,s){try{return await this.hass.callService("precision_grow",t,{entry_id:this.grow.entry_id,...s}),this.toast(this.t.saved),!0}catch(r){return this.toast(`${this.t.save_failed}: ${r?.message??r}`),!1}}points(t,s=!0){let r=this.grow.entities[t],i=r?this.history[r]:void 0;if(!i)return[];let n=[];for(let c of i){let l=parseFloat(c.s);isFinite(l)&&n.push([c.lu*1e3,l])}let a=this.num(t);return s&&n.length&&a!==null&&n.push([Date.now(),a]),n}tile(t,s,r={}){return this.grow.entities[t]?o`
      <button class="tile ${r.status??""}" @click=${()=>this.moreInfo(t)}>
        <span class="tlabel">${s}</span>
        <span class="tval">${r.value??this.fmt(t,r.decimals)}</span>
        ${r.sub?o`<span class="tsub">${r.sub}</span>`:d}
      </button>`:d}};async function rt(e,t,s,r,i={}){try{return await e.hass.callService(t,s,{entity_id:r,...i}),e.toast(e.t.saved),!0}catch(n){return e.toast(`${e.t.save_failed}: ${n?.message??n}`),!1}}function Ut(e,t,s){return o`<div class="field">
    <label>${e}${t}</label>
    ${s?o`<div class="hint">${s}</div>`:d}
  </div>`}function m(e,t,s,r={}){let i=e.grow.entities[t],n=i?e.hass.states[i]:void 0;if(!i||!n)return d;let a=n.attributes,c=a.unit_of_measurement?` (${a.unit_of_measurement})`:"",l=p=>{let u=p.target,h=v(u.value);if(h===void 0||!u.checkValidity()){u.value=n.state;return}rt(e,"number","set_value",i,{value:h})};return Ut(`${s}${c}`,o`<input type="number" inputmode="decimal"
    min=${a.min??""} max=${a.max??""} step=${a.step??"any"}
    .value=${n.state==="unknown"||n.state==="unavailable"?"":n.state}
    @change=${l}>`,r.hint)}function Wt(e,t,s,r={}){let i=e.grow.entities[t],n=i?e.hass.states[i]:void 0;if(!i||!n)return d;let a=c=>{let l=c.target.value;/^\d{2}:\d{2}$/.test(l)&&rt(e,"time","set_value",i,{time:`${l}:00`})};return Ut(s,o`<input type="time" .value=${n.state.slice(0,5)} @change=${a}>`,r.hint)}function _(e,t,s,r,i=!1){let n=e.grow.entities[t];if(!n)return d;let a=()=>rt(e,"button","press",n);return r?o`<pg-confirm-button label=${s} confirm-label=${r} ?disabled=${i}
      @confirmed=${a}></pg-confirm-button>`:o`<button class="action" ?disabled=${i} @click=${a}>${s}</button>`}function Vt(e,t,s,r,i){let n=e.grow.entities[t],a=n?e.hass.states[n]:void 0;if(!n||!a)return d;let c=a.state,l=a.attributes.options??[];return o`<div class="field">
    <label>${s}
      <select class="input" @change=${p=>c=p.target.value}>
        ${l.map(p=>o`<option value=${p} ?selected=${p===a.state}>${r[p]??p}</option>`)}
      </select>
    </label>
    <pg-confirm-button label=${e.t.apply} confirm-label=${i}
      @confirmed=${()=>c!==a.state&&rt(e,"select","select_option",n,{option:c})}></pg-confirm-button>
  </div>`}function R(e){let t={};return new FormData(e).forEach((s,r)=>{let i=String(s).trim();i!==""&&(t[r]=i)}),t}function v(e){if(e===void 0)return;let t=parseFloat(e.replace(",","."));return isFinite(t)?t:void 0}var be={loading:"Loading\u2026",no_grow:"No grow configured. Add one under Settings \u2192 Devices & services \u2192 Precision Grow.",error:"Could not load grows",saved:"Saved",save_failed:"Saving failed",save:"Save",day:"Day",day_in_phase:"day in phase",tabs:{overview:"Overview",nutrients:"Nutrients",energy:"Energy & cost",log:"Grow log",settings:"Settings"},climate:"Climate",light:"Light",irrigation:"Irrigation",reservoir:"Reservoir",temperature:"Temperature",humidity:"Humidity",vpd:"VPD",lvpd:"Leaf VPD",dli:"DLI",brightness:"Brightness",remaining:"remaining",weight:"Pot weight",dryback:"Dryback",shots_today:"Shots today",p_phase:"Day phase",water_temp:"Water temp",level:"Level",liters:"Volume",target:"target",chart_climate:"Climate 24 h",chart_dryback:"Pot weight 24 h",alerts:"Alerts",no_alerts:"No alerts",irrigation_locked:"Irrigation locked",irrigation_enabled:"Irrigation enabled",auto_irrigation:"Automatic irrigation",steering:"Steering",steering_mode:"Steering mode",steering_status:"Steering status",p3_dryback:"Night dryback (P3)",runoff_today:"Runoff today (substrate)",next_shot:"Next shot",last_shot_planned:"Planned last shot",flow_learned:"Flow per pot",modes:{vegetative:"Vegetative",generative:"Generative",mixed:"EC veg. / dryback gen."},steering_states:{ok:"OK",wilting:"Wilting risk",substrate_wet:"Substrate still wet",first_dryback:"First dryback",saturated:"Pot saturated",needs_calibration:"Calibrate FC + dry weight",inactive_phase:"Inactive in this phase",no_weight:"No weight sensor"},no_data:"No data",feed:"Feed",ec:"EC",ph:"pH",recommendation:"Recommendation",last_runoff:"Last runoff",target_ec:"Target EC",log_runoff:"Log runoff",runoff_ec:"Runoff EC (mS/cm)",runoff_ph:"Runoff pH",volume_ml:"Volume (mL)",ppm:"PPM",note:"Note",chart_feed:"Feed EC / pH 7 days",trend:"Trend",ec_vs_feed:"Runoff vs. feed",recommendations:{increase_ec:"Increase EC",keep_ec:"Keep EC",reduce_ec:"Reduce EC",flush:"Flush",check_roots:"Check roots"},trends:{substrate_ec_falling:"substrate EC falling",balanced:"balanced",ec_stacking:"EC stacking",normal:"normal",check_rootzone:"check root zone",stable:"stable"},mix_title:"Nutrient calculator (Ironhead)",mix_volume:"Litres",mix_calculate:"Calculate",mix_stage:"Stage",mix_stages:{veg:"Veg",bloom:"Bloom",final_flush:"Final flush",seedling:"Seedling (CalMag only)"},mix_reasons:{hold:"hold last feed EC",raise:"raised by 0.2 (2 runoff logs)",lower:"lowered by 0.2 (2 runoff logs)",wait_second_log:"change waits for a 2nd runoff log",recipe:"recipe dose",final_flush:"final flush",seedling:"seedling, CalMag only",input:"entered",no_feed:"no feed"},mix_expected_ec:"Expected EC",mix_estimate:"estimate",mix_order:"Mixing order",mix_water:"Tap water",tap_ec:"Tap water EC",tap_hardness:"Tap hardness",tap_hardness_hint:"\xB0dH from your water supplier, 0 = unknown (full CalMag)",final_flush_days:"Final flush (days)",mix_items:{calmag:"CalMag into the water first",micro:"Micro, stir",bloom:"Bloom, stir (never mix concentrates directly)",stir:"Stir the whole tank",measure_ec:"Measure EC",adjust_ph:"Adjust pH last to {low}\u2013{high}",check_ec:"Check EC again after the pH adjustment",tap_ec_high:"Tap EC {tap_ec} is high: little room for nutrients, consider mixing in RO water",target_unreachable:"Target EC needs {raw_pct} % dose: clamped to {dose_pct} %",dose_clamped:"Target EC needs only {raw_pct} % dose: clamped to {dose_pct} %",final_flush_ec_high:"Expected EC {expected_ec} above the final flush band 0\u20131 mS",hardness_unknown:"Tap hardness unknown: CalMag at full dose",hard_water_ca_mg:"Very hard water (~{ca_mg_l} mg/L Ca): no CalMag; watch Mg (Ca:Mg), add Mg only on symptoms",micro_hard_water:"Above ~70 mg/L Ca the 'Micro Hard Water' variant is meant (dealer info, unverified)",final_flush:"Final flush: no Micro/Bloom, CalMag by tap hardness only, feed EC 0\u20131 mS (Athena)",seedling:"Seedling: no Micro/Bloom yet, CalMag by tap hardness only",flush_rule:"Flush (CCI): 20\u201330 % runoff of the substrate volume with a solution about 0.5 mS below the feed EC",flush_not_water:"Not plain water: coco binds Ca/Mg, so CalMag stays in",flush_ph:"pH {low}\u2013{high}"},flush_title:"Flush",flush_recommended:"Flush recommended",flush_reasons:{ec_ratio_high:"runoff EC ratio far above the band on 2 logs",ph_lockout:"runoff pH outside 5.3\u20136.8 on 2 logs"},flush_status:"Status",flush_states:{idle:"Idle",running:"Running",complete:"Complete",stopped:"Stopped",saucer_full:"Saucer full",lights_off:"Ended: lights off",locked:"Ended: irrigation locked",max_shots:"Ended: shot limit"},flush_runoff:"Runoff per pot",flush_shots:"shots",flush_start:"Start flush",flush_start_q:"Saucers emptied? Start",flush_stop:"Stop flush",flush_recipe:"Flush solution",flush_runoff_target:"Runoff target",saucer_volume:"Saucer volume per pot",cost_today:"Per day",cost_total:"Energy cost",kwh_total:"Energy",cost_per_gram:"Cost per gram",extras:"Extra costs",kwh_per_device:"Energy per device",chart_cost:"Energy cost 30 days",log_cost:"Log extra cost",amount:"Amount (\u20AC)",recent_costs:"Recent extra costs",harvest:"Harvest",wet_g:"Wet weight (g)",dry_g:"Dry weight (g)",extra_cost:"Extra cost (\u20AC)",drying_loss:"Drying loss",settings_light:"Light",lights_on:"Lights on",photoperiod:"Photoperiod veg",flower_photoperiod:"Photoperiod flower",ppfd_calibration:"PPFD estimate (without PAR sensor)",ppfd_at_full:"PPFD at 100 %",ppfd_ref_distance:"Distance at that measurement",light_distance:"Current lamp distance",ppfd_manual:"PPFD manual",ppfd_hint:"Measure PPFD once at 100 % brightness and note the distance; the panel estimates PPFD from brightness and distance.",settings_phase:"Phase",phase:"Phase",apply:"Apply",confirm_phase:"Really change phase?",advance_phase:"Next phase",confirm_advance:"Really next phase?",flower_switch:"12/12 switch",flower_switch_due:"Switch to 12/12 possible (a few more days at 18 h are fine)",confirm_flower:"Switch to 12/12",confirm_flower_q:"Really switch to 12/12?",postpone_flower:"Postpone",postpone_days:"Postpone by",settings_calibration:"Calibration",cal_reservoir:"Reservoir",cal_res_hint:"Press 'Empty' with an empty tank and 'Full' with a full tank. The current distance is stored.",res_empty:"Empty",res_full:"Full",measured_now:"Measured now",stored:"Stored",cal_pot:"Pot weight",cal_pot_hint:"Field capacity: press right after a full irrigation once runoff stops. Dry weight: press with dry substrate (or empty pot with substrate).",cal_fc:"Field capacity",cal_dry:"Dry weight",reset_dryback:"Reset dryback",leaf_offset:"Leaf temperature offset",leaf_hint:"Leaf minus air temperature (IR thermometer), used for leaf VPD.",settings_safety:"Irrigation safety",max_shot_seconds:"Max shot duration",max_shots_per_day:"Max shots per day",max_daily_runtime:"Max pump runtime per day",max_saturation:"Max saturation",dripper_flow:"Flow per pot",dripper_flow_hint:"Measure with a measuring cup: run the pump for 60 s and enter the mL collected from one pot. Used to compute the drain per shot.",drain_last:"Drain last shot",drain_today:"Drain today",drain_of_shot:"of the shot",safety_hint:"Hard limits enforced by the integration, independent of automations. 0 = unlimited where allowed.",settings_grow:"Grow data",container_size:"Container size",tank_volume:"Reservoir volume",power_price:"Power price",settings_tools:"Tools",test_setup:"Test setup",confirm_test_setup:"Really test? Devices switch on briefly",test_pump:"Test pump",confirm_test_pump:"Really run the pump?",no_pump:"No pump assigned",test_result:"Last test",export_csv:"Export CSV",archive_grow:"Archive grow",confirm_archive:"Really archive?",mute_alerts:"Mute alerts (1 h)",phase_timeline:"Phase timeline",next_event:"Next training step",flower_day:"Flower day",in_days:"in {n} days",today:"today",diary:"Diary",diary_today:"Today's entry",comment:"Comment",image:"Image (path or URL)",no_entries:"No diary entries yet",since:"since",training:{lollipopping:"Lollipopping",defoliation_1:"Defoliation 1",defoliation_2:"Defoliation 2",flush:"Flush",harvest_check:"Harvest check"},phases:{seedling:"Seedling",clone:"Clone",veg:"Veg",stretch:"Stretch",bulk:"Bulk",ripen:"Ripen",drying:"Drying"},alert_text:{vpd_high:"VPD too high",vpd_low:"VPD too low",dli_high:"DLI too high",dli_low:"DLI too low",co2_high:"CO\u2082 too high",co2_low:"CO\u2082 too low",dryback_high:"Dryback too high",dryback_low:"Dryback too low",reservoir_low:"Reservoir low",reservoir_critical:"Reservoir critically low",irrigation_locked:"Irrigation locked ({reasons})",wilting:"Wilting risk: emergency shot",substrate_wet:"Substrate still wet: P1 delayed",no_runoff:"No runoff for {days} days",root_zone_wet:"Runoff pH below feed pH: root zone too wet",steering_needs_calibration:"Automatic irrigation needs calibration",flower_switch_due:"Switch to 12/12 possible",short_day_detected:"12/12 detected ({hours} h) \u2013 flowering started? Confirm the switch",phase_switch_due:"Phase switch due: {phase} \u2192 {to}"},lock_reasons:{kill_switch:"switched off",daily_shot_cap:"daily shot limit",daily_runtime_cap:"daily runtime limit",pot_saturated:"pot saturated",substrate_saturated:"substrate saturated",reservoir_critical:"reservoir empty",reservoir_empty:"tank empty (float switch)",reservoir_sensor_unavailable:"tank float switch unavailable"}},ve={loading:"Lade\u2026",no_grow:"Kein Grow eingerichtet. Unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow hinzuf\xFCgen.",error:"Grows konnten nicht geladen werden",saved:"Gespeichert",save_failed:"Speichern fehlgeschlagen",save:"Speichern",day:"Tag",day_in_phase:"Tag in der Phase",tabs:{overview:"\xDCbersicht",nutrients:"N\xE4hrstoffe",energy:"Energie & Kosten",log:"Grow-Log",settings:"Einstellungen"},climate:"Klima",light:"Licht",irrigation:"Bew\xE4sserung",reservoir:"Tank",temperature:"Temperatur",humidity:"Luftfeuchte",vpd:"VPD",lvpd:"Blatt-VPD",dli:"DLI",brightness:"Helligkeit",remaining:"\xFCbrig",weight:"Topfgewicht",dryback:"Dryback",shots_today:"Shots heute",p_phase:"Tagesphase",water_temp:"Wassertemp.",level:"F\xFCllstand",liters:"Menge",target:"Ziel",chart_climate:"Klima 24 h",chart_dryback:"Topfgewicht 24 h",alerts:"Warnungen",no_alerts:"Keine Warnungen",irrigation_locked:"Bew\xE4sserung gesperrt",irrigation_enabled:"Bew\xE4sserung aktiv",auto_irrigation:"Automatische Bew\xE4sserung",steering:"Steuerung",steering_mode:"Steuerungsart",steering_status:"Steuerungsstatus",p3_dryback:"Nacht-Dryback (P3)",runoff_today:"Abfluss heute (Substrat)",next_shot:"N\xE4chster Shot",last_shot_planned:"Geplanter letzter Shot",flow_learned:"Durchfluss pro Topf",modes:{vegetative:"Vegetativ",generative:"Generativ",mixed:"EC veg. / Dryback gen."},steering_states:{ok:"OK",wilting:"Welkegefahr",substrate_wet:"Substrat noch nass",first_dryback:"Erster Dryback",saturated:"Topf ges\xE4ttigt",needs_calibration:"FC + Trockengewicht kalibrieren",inactive_phase:"In dieser Phase inaktiv",no_weight:"Kein Gewichtssensor"},no_data:"Keine Daten",feed:"N\xE4hrl\xF6sung",ec:"EC",ph:"pH",recommendation:"Empfehlung",last_runoff:"Letzter Runoff",target_ec:"Ziel-EC",log_runoff:"Runoff erfassen",runoff_ec:"Runoff-EC (mS/cm)",runoff_ph:"Runoff-pH",volume_ml:"Menge (mL)",ppm:"PPM",note:"Notiz",chart_feed:"EC / pH N\xE4hrl\xF6sung 7 Tage",trend:"Trend",ec_vs_feed:"Runoff vs. N\xE4hrl\xF6sung",recommendations:{increase_ec:"EC erh\xF6hen",keep_ec:"EC beibehalten",reduce_ec:"EC senken",flush:"Sp\xFClen",check_roots:"Wurzeln pr\xFCfen"},trends:{substrate_ec_falling:"Substrat-EC f\xE4llt",balanced:"ausgeglichen",ec_stacking:"EC staut sich",normal:"normal",check_rootzone:"Wurzelzone pr\xFCfen",stable:"stabil"},mix_title:"N\xE4hrstoffrechner (Ironhead)",mix_volume:"Liter",mix_calculate:"Berechnen",mix_stage:"Stufe",mix_stages:{veg:"Wachstum",bloom:"Bl\xFCte",final_flush:"Endsp\xFClung",seedling:"S\xE4mling (nur CalMag)"},mix_reasons:{hold:"letzte Tank-EC halten",raise:"um 0,2 erh\xF6ht (2 Runoff-Logs)",lower:"um 0,2 gesenkt (2 Runoff-Logs)",wait_second_log:"\xC4nderung wartet auf 2. Runoff-Log",recipe:"Rezeptdosis",final_flush:"Endsp\xFClung",seedling:"S\xE4mling, nur CalMag",input:"eingegeben",no_feed:"keine D\xFCngung"},mix_expected_ec:"Erwartete EC",mix_estimate:"Sch\xE4tzung",mix_order:"Mischreihenfolge",mix_water:"Leitungswasser",tap_ec:"Leitungswasser-EC",tap_hardness:"Wasserh\xE4rte",tap_hardness_hint:"\xB0dH laut Wasserversorger, 0 = unbekannt (volle CalMag-Dosis)",final_flush_days:"Endsp\xFClung (Tage)",mix_items:{calmag:"Zuerst CalMag ins Wasser",micro:"Micro, umr\xFChren",bloom:"Bloom, umr\xFChren (Konzentrate nie direkt mischen)",stir:"Ganzen Tank umr\xFChren",measure_ec:"EC messen",adjust_ph:"pH zuletzt auf {low}\u2013{high} einstellen",check_ec:"EC nach dem pH-Einstellen nochmal pr\xFCfen",tap_ec_high:"Leitungswasser-EC {tap_ec} ist hoch: wenig Spielraum, ggf. Osmosewasser beimischen",target_unreachable:"Ziel-EC braucht {raw_pct} % Dosis: auf {dose_pct} % begrenzt",dose_clamped:"Ziel-EC braucht nur {raw_pct} % Dosis: auf {dose_pct} % begrenzt",final_flush_ec_high:"Erwartete EC {expected_ec} \xFCber dem Endsp\xFCl-Band 0\u20131 mS",hardness_unknown:"Wasserh\xE4rte unbekannt: CalMag in voller Dosis",hard_water_ca_mg:"Sehr hartes Wasser (~{ca_mg_l} mg/L Ca): kein CalMag; auf Mg achten (Ca:Mg), Mg nur bei Mangelsymptomen",micro_hard_water:"\xDCber ~70 mg/L Ca ist 'Micro Hard Water' gedacht (H\xE4ndlerangabe, nicht gepr\xFCft)",final_flush:"Endsp\xFClung: kein Micro/Bloom, CalMag nur nach Wasserh\xE4rte, Feed-EC 0\u20131 mS (Athena)",seedling:"S\xE4mling: noch kein Micro/Bloom, CalMag nur nach Wasserh\xE4rte",flush_rule:"Sp\xFClen (CCI): 20\u201330 % Abfluss des Substratvolumens mit einer L\xF6sung ca. 0,5 mS unter der Feed-EC",flush_not_water:"Kein reines Wasser: Coco bindet Ca/Mg, CalMag bleibt drin",flush_ph:"pH {low}\u2013{high}"},flush_title:"Sp\xFClen",flush_recommended:"Sp\xFClen empfohlen",flush_reasons:{ec_ratio_high:"Abfluss-EC-Verh\xE4ltnis bei 2 Logs weit \xFCber dem Band",ph_lockout:"Abfluss-pH bei 2 Logs au\xDFerhalb 5,3\u20136,8"},flush_status:"Status",flush_states:{idle:"Inaktiv",running:"L\xE4uft",complete:"Fertig",stopped:"Gestoppt",saucer_full:"Untersetzer voll",lights_off:"Beendet: Licht aus",locked:"Beendet: Bew\xE4sserung gesperrt",max_shots:"Beendet: Shot-Limit"},flush_runoff:"Abfluss pro Topf",flush_shots:"Shots",flush_start:"Sp\xFClung starten",flush_start_q:"Untersetzer geleert? Starten",flush_stop:"Sp\xFClung stoppen",flush_recipe:"Sp\xFCll\xF6sung",flush_runoff_target:"Abfluss-Ziel",saucer_volume:"Untersetzer-Volumen pro Topf",cost_today:"Pro Tag",cost_total:"Stromkosten",kwh_total:"Energie",cost_per_gram:"Kosten pro Gramm",extras:"Sonstige Kosten",kwh_per_device:"Energie pro Ger\xE4t",chart_cost:"Stromkosten 30 Tage",log_cost:"Kosten erfassen",amount:"Betrag (\u20AC)",recent_costs:"Letzte Kosten",harvest:"Ernte",wet_g:"Nassgewicht (g)",dry_g:"Trockengewicht (g)",extra_cost:"Zusatzkosten (\u20AC)",drying_loss:"Trocknungsverlust",settings_light:"Licht",lights_on:"Licht an",photoperiod:"Photoperiode Wachstum",flower_photoperiod:"Photoperiode Bl\xFCte",ppfd_calibration:"PPFD-Sch\xE4tzung (ohne PAR-Sensor)",ppfd_at_full:"PPFD bei 100 %",ppfd_ref_distance:"Abstand bei dieser Messung",light_distance:"Aktueller Lampenabstand",ppfd_manual:"PPFD manuell",ppfd_hint:"Einmal PPFD bei 100 % Helligkeit messen und den Abstand notieren; daraus sch\xE4tzt die Integration PPFD aus Helligkeit und Abstand.",settings_phase:"Phase",phase:"Phase",apply:"\xDCbernehmen",confirm_phase:"Phase wirklich \xE4ndern?",advance_phase:"N\xE4chste Phase",confirm_advance:"Wirklich n\xE4chste Phase?",flower_switch:"Umstellung 12/12",flower_switch_due:"Wechsel auf 12/12 m\xF6glich (ein paar Tage mehr mit 18 h sind kein Problem)",confirm_flower:"Auf 12/12 umstellen",confirm_flower_q:"Wirklich auf 12/12?",postpone_flower:"Verschieben",postpone_days:"Verschieben um",settings_calibration:"Kalibrieren",cal_reservoir:"Tank",cal_res_hint:"\u201ELeer\u201C bei leerem Tank dr\xFCcken, \u201EVoll\u201C bei vollem Tank. Gespeichert wird der gerade gemessene Abstand.",res_empty:"Leer",res_full:"Voll",measured_now:"Jetzt gemessen",stored:"Gespeichert",cal_pot:"Topfgewicht",cal_pot_hint:"Feldkapazit\xE4t: direkt nach einer vollen Bew\xE4sserung dr\xFCcken, sobald kein Drain mehr kommt. Trockengewicht: bei trockenem Substrat dr\xFCcken.",cal_fc:"Feldkapazit\xE4t",cal_dry:"Trockengewicht",reset_dryback:"Dryback zur\xFCcksetzen",leaf_offset:"Blatttemperatur-Offset",leaf_hint:"Blatt- minus Lufttemperatur (IR-Thermometer), f\xFCr den Blatt-VPD.",settings_safety:"Bew\xE4sserung \u2013 Sicherheit",max_shot_seconds:"Max. Shot-Dauer",max_shots_per_day:"Max. Shots pro Tag",max_daily_runtime:"Max. Pumpenlaufzeit pro Tag",max_saturation:"Max. S\xE4ttigung",dripper_flow:"Durchfluss pro Topf",dripper_flow_hint:"Mit einem Messbecher messen: Pumpe 60 s laufen lassen und die Menge (mL) eines Topfes eintragen. Grundlage f\xFCr den Drain pro Shot.",drain_last:"Drain letzter Shot",drain_today:"Drain heute",drain_of_shot:"des Shots",safety_hint:"Harte Grenzen der Integration, unabh\xE4ngig von Automationen. 0 = unbegrenzt, wo erlaubt.",settings_grow:"Grow-Daten",container_size:"Topfgr\xF6\xDFe",tank_volume:"Tankvolumen",power_price:"Strompreis",settings_tools:"Werkzeuge",test_setup:"Setup testen",confirm_test_setup:"Wirklich testen? Ger\xE4te schalten kurz",test_pump:"Pumpe testen",confirm_test_pump:"Pumpe wirklich starten?",no_pump:"Keine Pumpe zugeordnet",test_result:"Letzter Test",export_csv:"CSV exportieren",archive_grow:"Grow archivieren",confirm_archive:"Wirklich archivieren?",mute_alerts:"Warnungen stumm (1 h)",phase_timeline:"Phasenverlauf",next_event:"N\xE4chster Trainingsschritt",flower_day:"Bl\xFCtetag",in_days:"in {n} Tagen",today:"heute",diary:"Tagebuch",diary_today:"Eintrag f\xFCr heute",comment:"Kommentar",image:"Bild (Pfad oder URL)",no_entries:"Noch keine Tagebucheintr\xE4ge",since:"seit",training:{lollipopping:"Lollipopping",defoliation_1:"Entlauben 1",defoliation_2:"Entlauben 2",flush:"Sp\xFClen",harvest_check:"Erntecheck"},phases:{seedling:"S\xE4mling",clone:"Steckling",veg:"Wachstum",stretch:"Stretch",bulk:"Bl\xFCte",ripen:"Reife",drying:"Trocknung"},alert_text:{vpd_high:"VPD zu hoch",vpd_low:"VPD zu niedrig",dli_high:"DLI zu hoch",dli_low:"DLI zu niedrig",co2_high:"CO\u2082 zu hoch",co2_low:"CO\u2082 zu niedrig",dryback_high:"Dryback zu hoch",dryback_low:"Dryback zu niedrig",reservoir_low:"Tank fast leer",reservoir_critical:"Tank leer",irrigation_locked:"Bew\xE4sserung gesperrt ({reasons})",wilting:"Welkegefahr: Notshot",substrate_wet:"Substrat noch nass: P1 verschoben",no_runoff:"Seit {days} Tagen kein Abfluss",root_zone_wet:"Abfluss-pH unter Feed-pH: Wurzelzone zu nass",steering_needs_calibration:"Automatik braucht Kalibrierung",flower_switch_due:"Wechsel auf 12/12 m\xF6glich",short_day_detected:"12/12 erkannt ({hours} h) \u2013 Bl\xFCte gestartet? Umstellung best\xE4tigen",phase_switch_due:"Phasenwechsel f\xE4llig: {phase} \u2192 {to}"},lock_reasons:{kill_switch:"ausgeschaltet",daily_shot_cap:"Tageslimit Shots",daily_runtime_cap:"Tageslimit Laufzeit",pot_saturated:"Topf ges\xE4ttigt",substrate_saturated:"Substrat ges\xE4ttigt",reservoir_critical:"Tank leer",reservoir_empty:"Tank leer (Schwimmer)",reservoir_sensor_unavailable:"Tank-Schwimmer nicht erreichbar"}};function Gt(e){return(e||"en").split("-")[0]==="de"?ve:be}function V(e,t){return e.replace(/\{(\w+)\}/g,(s,r)=>String(t[r]??""))}function jt(e,t){let s=t.key?e.alert_text[t.key]:void 0;if(!s)return t.message;let r=t.params??{};return V(s,{reasons:(r.reasons??[]).map(i=>e.lock_reasons[i]??i).join(", "),phase:e.phases[r.phase]??r.phase??"",to:r.to?e.phases[r.to]??r.to:"\u2013",days:r.days!=null?String(r.days):"",hours:r.hours!=null?String(r.hours):""})}var $={temp:"var(--pg-temp, #e57373)",rh:"var(--pg-rh, #4fc3f7)",vpd:"var(--pg-vpd, #81c784)",weight:"var(--pg-weight, #ba68c8)",dryback:"var(--pg-dryback, #ffb74d)",ec:"var(--pg-ec, #9575cd)",ph:"var(--pg-ph, #4db6ac)",cost:"var(--pg-cost, #ffb74d)"};function D(e,t){let s=Date.now(),r=s-t*3600*1e3,i=Math.min(...e.map(n=>n.points[0]?.[0]??1/0));return[isFinite(i)?Math.max(r,i):r,s]}function M(e){return async t=>{t.preventDefault();let s=t.target,r=s.querySelector("button[type=submit]");r&&(r.disabled=!0);try{await e(s)&&s.reset()}finally{r&&(r.disabled=!1)}}}var vt={keys:["energy_cost_eur"],hours:720};function $e(e){let t=e.state("energy_total_kwh")?.attributes??{},s=Object.entries(t).filter(([i,n])=>i.includes(".")&&typeof n=="number").map(([i,n])=>({id:i,name:e.hass.states[i]?.attributes.friendly_name??i,kwh:n})).sort((i,n)=>n.kwh-i.kwh);if(!s.length)return o`<p class="muted">${e.t.no_data}</p>`;let r=s[0].kwh||1;return o`<div class="bars">
    ${s.map(i=>o`
      <button class="bar" @click=${()=>e.moreInfo(i.id)}>
        <span class="bname">${i.name}</span>
        <span class="btrack"><span style="width:${i.kwh/r*100}%"></span></span>
        <span class="bval">${e.number(i.kwh,2)} kWh</span>
      </button>`)}
  </div>`}function ye(e){let t=e.state("extra_costs_total")?.attributes.entries??[];return t.length?o`<h3>${e.t.recent_costs}</h3>
    <ul class="list">
      ${[...t].reverse().slice(0,8).map(s=>o`
        <li><span>${e.date(s.date)}</span><span class="grow">${s.note||"\u2013"}</span>
          <span>${e.number(s.amount,2)} €</span></li>`)}
    </ul>`:d}function we(e){let t=e.state("cost_per_gram")?.attributes??{};return t.dry_g==null?d:o`<div class="tiles">
    <div class="tile static"><span class="tlabel">${e.t.wet_g}</span><span class="tval">${e.number(t.wet_g,0)} g</span></div>
    <div class="tile static"><span class="tlabel">${e.t.dry_g}</span><span class="tval">${e.number(t.dry_g,0)} g</span></div>
    ${t.drying_loss_pct!=null?o`<div class="tile static"><span class="tlabel">${e.t.drying_loss}</span>
      <span class="tval">${e.number(t.drying_loss_pct,1)} %</span></div>`:d}
  </div>`}function Kt(e){let t=e.t,s=[{label:t.cost_total,unit:"\u20AC",color:$.cost,points:e.points("energy_cost_eur"),decimals:2}],[r,i]=D(s,vt.hours),n=M(async c=>{let l=R(c),p=v(l.amount);return p===void 0?!1:e.service("add_extra_cost",{amount:p,note:l.note??""})}),a=M(async c=>{let l=R(c),p=v(l.wet_g),u=v(l.dry_g);return p===void 0||u===void 0?!1:e.service("set_harvest",{wet_g:p,dry_g:u,extra_cost:v(l.extra_cost)??0})});return o`
    <div class="card">
      <h2>${t.tabs.energy}</h2>
      <div class="tiles">
        ${e.tile("daily_cost_eur",t.cost_today,{decimals:2})}
        ${e.tile("energy_cost_eur",t.cost_total,{decimals:2})}
        ${e.tile("energy_total_kwh",t.kwh_total,{decimals:1})}
        ${e.tile("extra_costs_total",t.extras,{decimals:2})}
        ${e.tile("cost_per_gram",t.cost_per_gram,{decimals:2})}
      </div>
      <h3>${t.chart_cost}</h3>
      <pg-chart .series=${s} .start=${r} .end=${i} .lang=${e.lang} no-data=${t.no_data}></pg-chart>
    </div>

    <div class="card">
      <h2>${t.kwh_per_device}</h2>
      ${$e(e)}
    </div>

    <div class="card">
      <h2>${t.log_cost}</h2>
      <form @submit=${n}>
        <label>${t.amount}<input name="amount" inputmode="decimal" required pattern="-?[0-9]+([.,][0-9]+)?"></label>
        <label class="wide">${t.note}<input name="note" maxlength="200"></label>
        <button type="submit">${t.save}</button>
      </form>
      ${ye(e)}
    </div>

    <div class="card">
      <h2>${t.harvest}</h2>
      ${we(e)}
      <form @submit=${a}>
        <label>${t.wet_g}<input name="wet_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.dry_g}<input name="dry_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.extra_cost}<input name="extra_cost" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
        <button type="submit">${t.save}</button>
      </form>
    </div>`}var qt=86400*1e3,Yt={seedling:"#b2dfdb",clone:"#90caf9",veg:"#81c784",stretch:"#fff176",bulk:"#ffb74d",ripen:"#e57373",drying:"#a1887f"};function G(e){return new Date(`${e}T00:00:00`).getTime()}function xe(e){let t=e.grow.phase_timeline??[];if(!t.length)return d;let s=e.grow.start_date&&e.grow.start_date<t[0].date?e.grow.start_date:t[0].date,r=G(s),i=Math.max(Date.now(),r+qt),n=i-r,a=[];G(t[0].date)>r&&a.push({phase:null,from:r,to:G(t[0].date)}),t.forEach((l,p)=>{let u=p+1<t.length?G(t[p+1].date):i;a.push({phase:l.phase,from:G(l.date),to:u})});let c=l=>Math.max(1,Math.round(l/qt));return o`
    <div class="timeline">
      ${a.map(l=>o`<div class="seg" title=${l.phase?e.t.phases[l.phase]??l.phase:"?"}
        style="flex:${(l.to-l.from)/n};background:${l.phase?Yt[l.phase]??"#bdbdbd":"var(--divider-color)"}"></div>`)}
    </div>
    <ul class="list">
      ${a.filter(l=>l.phase).map(l=>o`<li>
        <span class="swatch" style="background:${Yt[l.phase]??"#bdbdbd"}"></span>
        <span class="grow">${e.t.phases[l.phase]??l.phase}</span>
        <span>${e.t.since} ${e.date(new Date(l.from).toISOString())}</span>
        <span>${c(l.to-l.from)} d</span></li>`)}
    </ul>`}function ke(e){let t=e.state("next_training_event");if(!t||t.state==="unknown"||t.state==="unavailable")return d;let s=t.attributes.in_days,r=s==null?"":s<=0?e.t.today:V(e.t.in_days,{n:s});return e.tile("next_training_event",e.t.next_event,{value:e.t.training[t.state]??t.state,sub:r})}function Se(e,t){if(!t)return"";let s=[];return t.phase&&s.push(e.t.phases[t.phase]??String(t.phase)),t.day_total!=null&&s.push(`${e.t.day} ${t.day_total}`),typeof t.temp=="number"&&s.push(`${e.number(t.temp,1)} \xB0C`),typeof t.humidity=="number"&&s.push(`${e.number(t.humidity,0)} %`),typeof t.vpd=="number"&&s.push(`VPD ${e.number(t.vpd,2)}`),typeof t.dryback_pct=="number"&&s.push(`${e.t.dryback} ${e.number(t.dryback_pct,1)} %`),s.join(" \xB7 ")}function Ce(e){let t=e.state("diary_count")?.attributes.entries??[];return t.length?o`<div class="diary">
    ${t.map(s=>o`<div class="entry">
      ${s.thumb?o`<img src=${s.thumb} alt="" loading="lazy">`:o`<div class="noimg"></div>`}
      <div>
        <div class="edate">${e.date(s.date)}</div>
        ${s.comment?o`<div>${s.comment}</div>`:d}
        ${(s.events??[]).map(r=>o`<div class="small">${r.ts?.slice(11,16)??""} ${r.text}</div>`)}
        <div class="muted small">${Se(e,s.snapshot)}</div>
      </div>
    </div>`)}
  </div>`:o`<p class="muted">${e.t.no_entries}</p>`}function Zt(e){let t=e.t,s=M(async r=>{let i=R(r);return!i.comment&&!i.image?!1:e.service("add_diary_entry",{comment:i.comment??"",image:i.image??""})});return o`
    <div class="card">
      <h2>${t.phase_timeline}</h2>
      ${xe(e)}
      <div class="tiles" style="margin-top:12px">
        ${ke(e)}
        ${e.tile("flower_day",e.t.flower_day,{decimals:0})}
      </div>
    </div>

    <div class="card">
      <h2>${t.diary_today}</h2>
      <form @submit=${s}>
        <label class="wide">${t.comment}<textarea name="comment" rows="3" maxlength="1000"></textarea></label>
        <label class="wide">${t.image}<input name="image" maxlength="500" placeholder="/media/..."></label>
        <button type="submit">${t.save}</button>
      </form>
    </div>

    <div class="card wide">
      <h2>${t.diary}</h2>
      ${Ce(e)}
    </div>`}var Ee=5e3,j=class extends f{constructor(){super(...arguments);this.label="";this.confirmLabel="";this.disabled=!1;this._armed=!1}disconnectedCallback(){super.disconnectedCallback(),this._timer&&window.clearTimeout(this._timer)}_click(){if(!this.disabled){if(!this._armed){this._armed=!0,this._timer=window.setTimeout(()=>this._armed=!1,Ee);return}this._timer&&window.clearTimeout(this._timer),this._armed=!1,this.dispatchEvent(new CustomEvent("confirmed",{bubbles:!0,composed:!0}))}}render(){return o`<button class=${this._armed?"armed":""} ?disabled=${this.disabled}
      @click=${this._click}>${this._armed?this.confirmLabel:this.label}</button>`}};j.properties={label:{type:String},confirmLabel:{type:String,attribute:"confirm-label"},disabled:{type:Boolean},_armed:{state:!0}},j.styles=k`
    button { font: inherit; cursor: pointer; padding: 8px 14px; border-radius: 6px;
      border: 1px solid var(--divider-color); background: var(--secondary-background-color);
      color: var(--primary-text-color); }
    button.armed { background: var(--error-color, #db4437); border-color: var(--error-color, #db4437); color: #fff; }
    button:disabled { opacity: 0.5; cursor: default; }
  `;customElements.get("pg-confirm-button")||customElements.define("pg-confirm-button",j);function K(e,t){let s=e.mix_items[t.key];return s?V(s,t.params??{}):t.text}var it=class extends f{constructor(){super(...arguments);this.entryId="";this.lang="en";this.initial=null;this._result=null;this._busy=!1;this._error=""}createRenderRoot(){return this}_n(s,r=1){return s==null?"\u2013":s.toLocaleString(this.lang,{maximumFractionDigits:r})}async _calc(s){s.preventDefault();let r=s.target,i=(new FormData(r).get("volume_l")??"").toString().replace(",","."),n=parseFloat(i);if(!(!isFinite(n)||n<=0)){this._busy=!0,this._error="";try{let a=await this.hass.callWS({type:"call_service",domain:"precision_grow",service:"calculate_mix",service_data:{entry_id:this.entryId,volume_l:n},return_response:!0});this._result=a.response}catch(a){this._error=a?.message??String(a)}finally{this._busy=!1}}}render(){let s=this.t,r=this._result??this.initial;if(!r)return o`<p class="muted">${s.no_data}</p>`;let i=r.target_reason?s.mix_reasons[r.target_reason]??r.target_reason:"";return o`
      <form @submit=${this._calc}>
        <label>${s.mix_volume}<input name="volume_l" inputmode="decimal" required
          pattern="[0-9]+([.,][0-9]+)?" .value=${String(this.initial?.volume_l??"")}></label>
        <button type="submit" ?disabled=${this._busy}>${s.mix_calculate}</button>
      </form>
      ${this._error?o`<div class="alert critical">${this._error}</div>`:d}
      <div class="kv">
        <span>${s.mix_stage}</span><b>${s.mix_stages[r.stage]??r.stage} · ${r.dose_pct} %</b>
        <span>${s.target_ec}</span><b>${this._n(r.target_ec,2)} mS/cm${i?` (${i})`:""}</b>
        <span>${s.mix_volume}</span><b>${this._n(r.volume_l)} L</b>
      </div>
      <div class="tiles">
        <div class="tile static"><span class="tlabel">CalMag</span><span class="tval">${this._n(r.calmag_ml)} mL</span></div>
        <div class="tile static"><span class="tlabel">Micro</span><span class="tval">${this._n(r.micro_ml)} mL</span></div>
        <div class="tile static"><span class="tlabel">Bloom</span><span class="tval">${this._n(r.bloom_ml)} mL</span></div>
        <div class="tile static"><span class="tlabel">${s.mix_expected_ec}</span>
          <span class="tval">${this._n(r.expected_ec,2)}</span>
          <span class="tsub">${s.mix_estimate} (${this._n(r.ec_per_mlpl,2)} mS/mL/L)</span></div>
      </div>
      ${r.warnings.map(n=>o`<div class="alert warning">${K(s,n)}</div>`)}
      <h3>${s.mix_order}</h3>
      <ol>${r.order.map(n=>o`<li>${K(s,n)}</li>`)}</ol>
      ${r.notes.map(n=>o`<p class="muted">${K(s,n)}</p>`)}`}};it.properties={hass:{attribute:!1},t:{attribute:!1},entryId:{type:String,attribute:"entry-id"},initial:{attribute:!1},lang:{type:String},_result:{state:!0},_busy:{state:!0},_error:{state:!0}};customElements.get("pg-mix-calculator")||customElements.define("pg-mix-calculator",it);var $t={keys:["ec","ph"],hours:168},Te={keep_ec:"optimal",increase_ec:"warning",reduce_ec:"warning",flush:"critical",check_roots:"critical"};function Ae(e){let t=e.t,s=e.state("drain_last"),r=s?.attributes??{};return!s||r.drain_pct==null?d:o`<div class="tiles">
    <div class="tile static"><span class="tlabel">${t.drain_last}</span>
      <span class="tval">${e.number(parseFloat(s.state),0)} mL</span>
      <span class="tsub">${e.number(r.drain_pct,0)} % ${t.drain_of_shot} (${e.number(r.shot_ml,0)} mL)</span></div>
  </div>`}function Re(e){let t=e.t,s=e.state("nutrient_recommendation"),r=s?.attributes??{};if(!s||r.runoff_ec==null)return o`<p class="muted">${t.no_data}</p>`;let i=s.state;return o`
    <div class="tiles">
      ${e.tile("nutrient_recommendation",t.recommendation,{value:t.recommendations[i]??i,status:Te[i],sub:e.date(r.ts)})}
      <div class="tile static"><span class="tlabel">${t.runoff_ec}</span>
        <span class="tval">${e.number(r.runoff_ec,2)}</span>
        <span class="tsub">${t.target_ec} ${e.number(r.target_ec,2)}</span></div>
      <div class="tile static"><span class="tlabel">${t.runoff_ph}</span>
        <span class="tval">${e.number(r.runoff_ph,2)}</span>
        <span class="tsub">${t.trend}: ${t.trends[r.ph_trend]??r.ph_trend??"\u2013"}</span></div>
      <div class="tile static"><span class="tlabel">${t.ec_vs_feed}</span>
        <span class="tval small">${t.trends[r.ec_trend]??r.ec_trend??"\u2013"}</span></div>
    </div>
    ${Ae(e)}
    ${r.note?o`<p class="muted">${t.note}: ${r.note}</p>`:d}`}var Me={running:"warning",complete:"optimal",saucer_full:"warning",locked:"critical",lights_off:"warning",max_shots:"warning"};function Le(e){let t=e.t,s=e.state("mix_micro_ml");if(!s)return d;let r=s.attributes,i=e.state("mix_target_ec"),n=e.state("mix_expected_ec"),a=l=>e.num(l)??0,c=r.stage?{stage:r.stage,volume_l:r.volume_l,volume_source:r.volume_source,target_ec:a("mix_target_ec"),target_reason:i?.attributes.reason,expected_ec:a("mix_expected_ec"),dose_pct:r.dose_pct,micro_ml:a("mix_micro_ml"),bloom_ml:a("mix_bloom_ml"),calmag_ml:a("mix_calmag_ml"),ec_per_mlpl:n?.attributes.ec_per_mlpl,order:r.order??[],warnings:r.warnings??[],notes:r.notes??[]}:null;return o`<div class="card">
    <h2>${t.mix_title}</h2>
    <pg-mix-calculator .hass=${e.hass} .t=${t} entry-id=${e.grow.entry_id} lang=${e.lang}
      .initial=${c}></pg-mix-calculator>
    <h3>${t.mix_water}</h3>
    <div class="fields">
      ${m(e,"tap_water_ec",t.tap_ec)}
      ${m(e,"tap_hardness_dh",t.tap_hardness,{hint:t.tap_hardness_hint})}
      ${m(e,"final_flush_days",t.final_flush_days)}
    </div>
  </div>`}function Pe(e){let t=e.t,s=e.state("flush_status");if(!s)return d;let r=s.attributes,i=!!r.active,n=r.recipe??{},a=e.state("flush_recommended")?.state==="on",c=e.state("flush_recommended")?.attributes.reason,l=r.runoff_ml??[];return o`<div class="card">
    <h2>${t.flush_title}</h2>
    ${a?o`<div class="alert critical">${t.flush_recommended}: ${t.flush_reasons[c]??c}</div>`:d}
    <div class="tiles">
      ${e.tile("flush_status",t.flush_status,{value:t.flush_states[s.state]??s.state,status:Me[s.state]})}
      ${i||l.length?o`<div class="tile static"><span class="tlabel">${t.flush_runoff}</span>
        <span class="tval small">${l.map(p=>e.number(p??0,0)).join(" / ")} mL</span>
        <span class="tsub">${t.target} ${e.number(r.target_ml??0,0)} mL · ${r.shots??0} ${t.flush_shots}</span></div>`:d}
    </div>
    <div class="actions">
      ${i?_(e,"stop_flush",t.flush_stop):_(e,"start_flush",t.flush_start,t.flush_start_q)}
    </div>
    ${n.target_ec!=null?o`
      <h3>${t.flush_recipe}</h3>
      <div class="kv">
        <span>${t.target_ec}</span><b>${e.number(n.target_ec,2)} mS/cm (${t.feed} ${n.feed_ec!=null?e.number(n.feed_ec,2):"\u2013"} − ${e.number(.5,1)})</b>
        <span>pH</span><b>${n.ph_band?.[0]}–${n.ph_band?.[1]}</b>
        <span>${t.flush_runoff_target}</span><b>${n.runoff_target_pct} % = ${e.number(n.runoff_target_ml??0,0)} mL</b>
        ${n.mix?o`<span>${e.number(n.mix.volume_l,1)} L</span>
          <b>CalMag ${e.number(n.mix.calmag_ml)} · Micro ${e.number(n.mix.micro_ml)} · Bloom ${e.number(n.mix.bloom_ml)} mL</b>`:d}
      </div>
      ${(n.notes??[]).map(p=>o`<p class="muted">${K(t,p)}</p>`)}`:d}
    <div class="fields">${m(e,"saucer_volume_ml",t.saucer_volume)}</div>
  </div>`}function Jt(e){let t=e.t,s=[{label:t.ec,unit:"mS/cm",color:$.ec,points:e.points("ec"),decimals:2},{label:t.ph,unit:"",color:$.ph,points:e.points("ph"),decimals:2}],[r,i]=D(s,$t.hours),n=M(async a=>{let c=R(a),l=v(c.runoff_ec),p=v(c.runoff_ph);if(l===void 0||p===void 0)return!1;let u={runoff_ec:l,runoff_ph:p,note:c.note??""},h=v(c.volume_ml),g=v(c.ppm);return h!==void 0&&(u.volume_ml=h),g!==void 0&&(u.ppm=g),e.service("log_runoff",u)});return o`
    <div class="card">
      <h2>${t.feed}</h2>
      <div class="tiles">
        ${e.tile("ec",t.ec,{decimals:2})}
        ${e.tile("ph",t.ph,{decimals:2})}
      </div>
      <h3>${t.chart_feed}</h3>
      <pg-chart .series=${s} .start=${r} .end=${i} .lang=${e.lang} no-data=${t.no_data}></pg-chart>
    </div>

    ${Le(e)}
    ${Pe(e)}

    <div class="card">
      <h2>${t.last_runoff}</h2>
      ${Re(e)}
    </div>

    <div class="card">
      <h2>${t.log_runoff}</h2>
      <form @submit=${n}>
        <label>${t.runoff_ec}<input name="runoff_ec" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.runoff_ph}<input name="runoff_ph" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.volume_ml}<input name="volume_ml" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.ppm}<input name="ppm" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
        <label class="wide">${t.note}<input name="note" maxlength="200"></label>
        <button type="submit">${t.save}</button>
      </form>
    </div>`}var yt={keys:["temperature","humidity","vpd","weight","dryback_pct"],hours:24};function De(e){let t=e.status("reservoir_status");if(t==="critical")return"critical";if(t==="low"||t==="warning")return"warning"}function ze(e){let t=e.grow.entities.irrigation_enabled,s=t?e.hass.states[t]:void 0;if(!t||!s)return d;let r=e.state("irrigation_locked")?.state==="on";return o`<div class="row">
    <span>${e.t.irrigation_enabled}</span>
    ${r?o`<span class="badge critical">${e.t.irrigation_locked}</span>`:d}
    <ha-switch .checked=${s.state==="on"}
      @change=${()=>e.hass.callService("switch","toggle",{entity_id:t})}></ha-switch>
  </div>`}function He(e){let t=e.grow.entities.auto_irrigation,s=t?e.hass.states[t]:void 0;return!t||!s?d:o`<div class="row">
    <span>${e.t.auto_irrigation}</span>
    <ha-switch .checked=${s.state==="on"}
      @change=${()=>e.hass.callService("switch","toggle",{entity_id:t})}></ha-switch>
  </div>`}function Xt(e,t){let s=e.state(t);if(!s||s.state==="unknown"||s.state==="unavailable")return"\u2013";let r=new Date(s.state);return isNaN(r.getTime())?s.state:r.toLocaleTimeString(e.lang,{hour:"2-digit",minute:"2-digit"})}function Ie(e){let t=e.state("steering_status")?.state;if(t==="wilting")return"critical";if(t==="substrate_wet"||t==="saturated"||t==="needs_calibration")return"warning"}function Qt(e,t,s){let r=e.state(t)?.state;return r?s[r]??r:void 0}function te(e){let t=e.t,s=e.grow.targets,r=[{label:t.temperature,unit:"\xB0C",color:$.temp,points:e.points("temperature"),band:e.band("temp_day")},{label:t.humidity,unit:"%",color:$.rh,points:e.points("humidity"),band:e.band("rh"),decimals:0},{label:t.vpd,unit:"kPa",color:$.vpd,points:e.points("vpd"),band:e.band("vpd"),decimals:2}],i=[{label:t.weight,unit:"g",color:$.weight,points:e.points("weight"),decimals:0},{label:t.dryback,unit:"%",color:$.dryback,points:e.points("dryback_pct"),band:e.band("dryback_p3")}],[n,a]=D([...r,...i],yt.hours),c=e.num("light_elapsed_pct");return o`
    <div class="card">
      <h2>${t.climate}</h2>
      <div class="tiles">
        ${e.tile("temperature",t.temperature,{sub:e.range(s.temp_day,"\xB0C")})}
        ${e.tile("humidity",t.humidity,{decimals:0,sub:e.range(s.rh,"%")})}
        ${e.tile("vpd",t.vpd,{decimals:2,sub:e.range(s.vpd,"kPa"),status:e.status("vpd_status")})}
        ${e.tile("lvpd",t.lvpd,{decimals:2})}
      </div>
      <h3>${t.chart_climate}</h3>
      <pg-chart .series=${r} .start=${n} .end=${a} .lang=${e.lang} no-data=${t.no_data}></pg-chart>
    </div>

    <div class="card">
      <h2>${t.light}</h2>
      <div class="tiles">
        ${e.tile("brightness_pct",t.brightness,{decimals:0,sub:e.grow.brightness_target!=null?`${t.target} ${e.grow.brightness_target} %`:""})}
        ${e.tile("dli",t.dli,{sub:e.range(e.grow.dli_target,"mol/m\xB2/d"),status:e.status("dli_status")})}
        ${e.tile("light_remaining",t.remaining,{decimals:1})}
      </div>
      ${c!==null?o`<div class="progress"><div style="width:${Math.min(100,c)}%"></div></div>`:d}
    </div>

    <div class="card">
      <h2>${t.irrigation}</h2>
      <div class="tiles">
        ${e.tile("weight",t.weight,{decimals:0})}
        ${e.tile("dryback_pct",t.dryback,{sub:e.range(s.dryback_p3,"%"),status:e.status("dryback_status")})}
        ${e.tile("p_phase",t.p_phase)}
        ${e.tile("irrigation_shots_today",t.shots_today,{decimals:0})}
        ${e.tile("drain_last",t.drain_last,{decimals:0})}
        ${e.tile("drain_today_pct",t.drain_today,{decimals:0})}
      </div>
      <h3>${t.steering}</h3>
      <div class="tiles">
        ${e.tile("steering_mode",t.steering_mode,{value:Qt(e,"steering_mode",t.modes)})}
        ${e.tile("steering_status",t.steering_status,{value:Qt(e,"steering_status",t.steering_states),status:Ie(e)})}
        ${e.tile("p3_dryback",t.p3_dryback,{sub:e.range(s.dryback_p3,"%")})}
        ${e.tile("runoff_today_pct",t.runoff_today,{sub:e.range(s.runoff_pct,"%")})}
        ${e.tile("next_shot",t.next_shot,{value:Xt(e,"next_shot")})}
        ${e.tile("last_shot_planned",t.last_shot_planned,{value:Xt(e,"last_shot_planned")})}
        ${e.tile("flow_learned",t.flow_learned,{decimals:0})}
      </div>
      ${He(e)}
      ${ze(e)}
      <h3>${t.chart_dryback}</h3>
      <pg-chart .series=${i} .start=${n} .end=${a} .lang=${e.lang} no-data=${t.no_data}></pg-chart>
    </div>

    <div class="card">
      <h2>${t.reservoir}</h2>
      <div class="tiles">
        ${e.tile("reservoir_pct",t.level,{decimals:0,status:De(e)})}
        ${e.tile("reservoir_liters",t.liters,{decimals:1})}
        ${e.tile("water_temp",t.water_temp)}
      </div>
    </div>`}function z(e,t,s=0){let r=e.grow.sources?.[t],i=r?e.hass.states[r]:void 0;if(!i)return"\u2013";let n=parseFloat(i.state);if(!isFinite(n))return i.state;let a=i.attributes.unit_of_measurement??"";return`${e.number(n,s)} ${a}`.trim()}function nt(e,t,s,r=0){let i=e.grow.calibration?.[t];return i==null?"\u2013":`${e.number(i,r)} ${s}`}function Ne(e){let t=e.t;return o`<div class="card">
    <h2>${t.settings_light}</h2>
    <div class="fields">
      ${Wt(e,"lights_on",t.lights_on)}
      ${m(e,"photoperiod_hours",t.photoperiod)}
      ${m(e,"flower_photoperiod",t.flower_photoperiod)}
    </div>
    <h3>${t.ppfd_calibration}</h3>
    <p class="muted">${t.ppfd_hint}</p>
    <div class="fields">
      ${m(e,"ppfd_at_full",t.ppfd_at_full)}
      ${m(e,"ppfd_ref_distance",t.ppfd_ref_distance)}
      ${m(e,"light_distance",t.light_distance)}
      ${m(e,"ppfd_manual",t.ppfd_manual)}
    </div>
  </div>`}function Fe(e){let t=e.t,s=e.state("flower_switch_due")?.state==="on";return o`<div class="card">
    <h2>${t.settings_phase}</h2>
    ${Vt(e,"phase_select",t.phase,t.phases,t.confirm_phase)}
    <div class="actions">${_(e,"advance_phase",t.advance_phase,t.confirm_advance)}</div>
    <h3>${t.flower_switch}</h3>
    ${s?o`<div class="alert info">${t.flower_switch_due}</div>`:d}
    <div class="actions">
      ${_(e,"confirm_flower",t.confirm_flower,t.confirm_flower_q)}
      ${_(e,"postpone_flower",t.postpone_flower)}
    </div>
    <div class="fields">${m(e,"flower_postpone_days",t.postpone_days)}</div>
  </div>`}function Oe(e){let t=e.t,s=!!e.grow.sources?.sensor_reservoir,r=!!e.grow.sources?.sensor_weight;return o`<div class="card">
    <h2>${t.settings_calibration}</h2>
    ${s?o`
      <h3>${t.cal_reservoir}</h3>
      <p class="muted">${t.cal_res_hint}</p>
      <div class="kv">
        <span>${t.measured_now}</span><b>${z(e,"sensor_reservoir")}</b>
        <span>${t.stored} ${t.res_empty}</span><b>${nt(e,"res_dist_empty","mm")}</b>
        <span>${t.stored} ${t.res_full}</span><b>${nt(e,"res_dist_full","mm")}</b>
      </div>
      <div class="actions">
        ${_(e,"cal_res_empty",t.res_empty,`${t.res_empty}: ${z(e,"sensor_reservoir")}?`)}
        ${_(e,"cal_res_full",t.res_full,`${t.res_full}: ${z(e,"sensor_reservoir")}?`)}
      </div>`:d}
    ${r?o`
      <h3>${t.cal_pot}</h3>
      <p class="muted">${t.cal_pot_hint}</p>
      <div class="kv">
        <span>${t.measured_now}</span><b>${z(e,"sensor_weight")}</b>
        <span>${t.stored} ${t.cal_fc}</span><b>${nt(e,"field_capacity","g")}</b>
        <span>${t.stored} ${t.cal_dry}</span><b>${nt(e,"dry_weight","g")}</b>
      </div>
      <div class="actions">
        ${_(e,"cal_fc",t.cal_fc,`${t.cal_fc}: ${z(e,"sensor_weight")}?`)}
        ${_(e,"cal_dry",t.cal_dry,`${t.cal_dry}: ${z(e,"sensor_weight")}?`)}
        ${_(e,"reset_dryback",t.reset_dryback,`${t.reset_dryback}?`)}
      </div>`:d}
    <div class="fields">${m(e,"leaf_offset",t.leaf_offset,{hint:t.leaf_hint})}</div>
  </div>`}function Be(e){let t=e.t;return o`<div class="card">
    <h2>${t.settings_safety}</h2>
    <p class="muted">${t.safety_hint}</p>
    <div class="fields">
      ${m(e,"max_shot_seconds",t.max_shot_seconds)}
      ${m(e,"max_shots_per_day",t.max_shots_per_day)}
      ${m(e,"max_daily_runtime_min",t.max_daily_runtime)}
      ${m(e,"max_saturation_pct",t.max_saturation)}
      ${m(e,"dripper_flow_ml_min",t.dripper_flow,{hint:t.dripper_flow_hint})}
    </div>
  </div>`}function Ue(e){let t=e.t;return o`<div class="card">
    <h2>${t.settings_grow}</h2>
    <div class="fields">
      ${m(e,"container_size_ml",t.container_size)}
      ${m(e,"tank_volume_l",t.tank_volume)}
      ${m(e,"power_price",t.power_price)}
    </div>
  </div>`}function We(e){let t=e.t,s=!!e.grow.sources?.device_pump,r=e.state("test_status");return o`<div class="card">
    <h2>${t.settings_tools}</h2>
    ${r&&r.state!=="unknown"?o`<div class="kv">
      <span>${t.test_result}</span><b>${r.state}</b></div>`:d}
    <div class="actions">
      ${_(e,"test_setup",t.test_setup,t.confirm_test_setup)}
      ${_(e,"test_pump",t.test_pump,t.confirm_test_pump,!s)}
      ${s?d:o`<span class="muted">${t.no_pump}</span>`}
    </div>
    <div class="actions">
      ${_(e,"export_csv",t.export_csv)}
      ${_(e,"mute_alerts",t.mute_alerts)}
      ${_(e,"archive_grow",t.archive_grow,t.confirm_archive)}
    </div>
  </div>`}function ee(e){return o`${Ne(e)}${Fe(e)}${Oe(e)}${Be(e)}${Ue(e)}${We(e)}`}var Ve=300*1e3,se="precision_grow_panel_grow",wt="precision_grow_panel_tab",re=["overview","nutrients","energy","log","settings"],Ge={overview:yt,nutrients:$t,energy:vt,log:null,settings:null},q=class extends f{constructor(){super(...arguments);this.narrow=!1;this._grows=null;this._selected=localStorage.getItem(se);this._tab=re.includes(localStorage.getItem(wt)??"")?localStorage.getItem(wt):"overview";this._error=null;this._history={}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>this._refresh(),Ve)}disconnectedCallback(){super.disconnectedCallback(),this._timer&&window.clearInterval(this._timer)}firstUpdated(){this._refresh()}get _t(){return Gt(this.hass?.locale?.language??this.hass?.language)}get _grow(){if(this._grows?.length)return this._grows.find(s=>s.entry_id===this._selected)??this._grows[0]}async _refresh(){if(this.hass){try{let s=await this.hass.callWS({type:"precision_grow/grows"});this._grows=s.grows,this._error=null}catch(s){this._error=`${this._t.error}: ${s?.message??s}`;return}await this._loadHistory()}}async _loadHistory(){let s=this._grow,r=Ge[this._tab];if(!s||!r)return;let i=r.keys.map(c=>s.entities[c]).filter(Boolean);if(!i.length){this._history={};return}let n=Date.now(),a=n-r.hours*3600*1e3;try{this._history=await this.hass.callWS({type:"history/history_during_period",start_time:new Date(a).toISOString(),end_time:new Date(n).toISOString(),entity_ids:i,minimal_response:!0,no_attributes:!0,significant_changes_only:!1})}catch{this._history={}}}_select(s){this._selected=s.target.value,localStorage.setItem(se,this._selected),this._refresh()}_setTab(s){s!==this._tab&&(this._tab=s,localStorage.setItem(wt,s),this._history={},this._refresh())}_header(s,r){let i=this._t;return o`
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <div class="title">Precision Grow</div>
        ${this._grows&&this._grows.length>1?o`<select @change=${this._select} aria-label="Grow">
              ${this._grows.map(n=>o`<option value=${n.entry_id}
                ?selected=${n.entry_id===s?.entry_id}>${n.title}</option>`)}
            </select>`:s?o`<div class="growname">${s.title}</div>`:d}
      </div>
      ${s&&r?o`
        <div class="tabs" role="tablist">
          ${re.map(n=>o`<button role="tab" aria-selected=${n===this._tab}
            class=${n===this._tab?"active":""} @click=${()=>this._setTab(n)}>${i.tabs[n]}</button>`)}
        </div>
        <div class="summary">
          <span class="phase">${i.phases[s.phase]??s.phase}</span>
          ${r.num("day_total")!==null?o`<span>${i.day} ${r.num("day_total")}</span>`:d}
          ${r.num("day_in_phase")!==null?o`<span>${r.num("day_in_phase")}. ${i.day_in_phase}</span>`:d}
          ${this._alertChip(r)}
        </div>`:d}`}_alertChip(s){let r=s.state("alert_level");if(!r)return d;let i=r.attributes.count??0;return o`<button class="chip ${r.state}" @click=${()=>s.moreInfo("alert_level")}>
      ${i?`${this._t.alerts}: ${i}`:this._t.no_alerts}</button>`}_alerts(s){let r=s.state("alert_level")?.attributes.items;return r?.length?o`<div class="card wide">
      <h2>${this._t.alerts}</h2>
      ${r.map(i=>o`<div class="alert ${i.severity}">${jt(this._t,i)}</div>`)}
    </div>`:d}_body(s){switch(this._tab){case"nutrients":return Jt(s);case"energy":return Kt(s);case"log":return Zt(s);case"settings":return ee(s);default:return o`${this._alerts(s)}${te(s)}`}}render(){let s=this._t;if(this._error)return o`${this._header(void 0)}<div class="msg">${this._error}</div>`;if(this._grows===null)return o`${this._header(void 0)}<div class="msg">${s.loading}</div>`;let r=this._grow;if(!r)return o`${this._header(void 0)}<div class="msg">${s.no_grow}</div>`;let i=new st(this.hass,r,s,this._history,this);return o`${this._header(r,i)}<div class="content">${this._body(i)}</div>`}};q.properties={hass:{attribute:!1},narrow:{type:Boolean},_grows:{state:!0},_selected:{state:!0},_tab:{state:!0},_error:{state:!0},_history:{state:!0}},q.styles=k`
    :host { display: block; background: var(--primary-background-color); min-height: 100vh;
      color: var(--primary-text-color); font-family: var(--paper-font-body1_-_font-family, inherit); }
    .toolbar { display: flex; align-items: center; height: var(--header-height, 56px); padding: 0 12px;
      background: var(--app-header-background-color, var(--primary-color));
      color: var(--app-header-text-color, var(--text-primary-color)); gap: 8px;
      border-bottom: var(--app-header-border-bottom, none); }
    .title { font-size: 20px; flex: 1; }
    .growname { font-size: 14px; opacity: 0.85; }
    select { font: inherit; background: transparent; color: inherit; border: 1px solid currentColor;
      border-radius: 6px; padding: 4px 8px; }
    select option { color: var(--primary-text-color); background: var(--card-background-color); }
    .tabs { display: flex; gap: 4px; padding: 0 12px; overflow-x: auto;
      background: var(--app-header-background-color, var(--primary-color));
      border-bottom: 1px solid var(--divider-color); }
    .tabs button { all: unset; cursor: pointer; padding: 10px 14px; font-size: 14px; white-space: nowrap;
      color: var(--app-header-text-color, var(--text-primary-color)); opacity: 0.7;
      border-bottom: 2px solid transparent; }
    .tabs button.active { opacity: 1; border-bottom-color: var(--primary-color); font-weight: 500; }
    .tabs button:focus-visible { outline: 2px solid var(--primary-color); }
    .summary { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding: 12px 16px 0;
      color: var(--secondary-text-color); font-size: 14px; }
    .phase { color: var(--primary-text-color); font-weight: 500; font-size: 16px; }
    .content { display: grid; gap: 16px; padding: 16px;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 420px), 1fr)); align-items: start; }
    .card { background: var(--card-background-color); border-radius: var(--ha-card-border-radius, 12px);
      box-shadow: var(--ha-card-box-shadow, none); border: 1px solid var(--divider-color); padding: 16px; }
    .card.wide { grid-column: 1 / -1; }
    h2 { margin: 0 0 12px; font-size: 16px; font-weight: 500; }
    h3 { margin: 16px 0 6px; font-size: 13px; font-weight: 500; color: var(--secondary-text-color); }
    .tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 8px; }
    .tile { all: unset; cursor: pointer; display: flex; flex-direction: column; gap: 2px; padding: 10px 12px;
      border-radius: 8px; background: var(--secondary-background-color); border-left: 3px solid transparent; }
    .tile.static { cursor: default; }
    .tile:focus-visible { outline: 2px solid var(--primary-color); }
    .tile.optimal { border-left-color: var(--success-color, #43a047); }
    .tile.high, .tile.low, .tile.warning { border-left-color: var(--warning-color, #ffa000); }
    .tile.critical { border-left-color: var(--error-color, #db4437); }
    .tlabel { font-size: 12px; color: var(--secondary-text-color); }
    .tval { font-size: 20px; font-variant-numeric: tabular-nums; }
    .tval.small { font-size: 15px; }
    .tsub { font-size: 11px; color: var(--secondary-text-color); }
    .muted { color: var(--secondary-text-color); font-size: 13px; }
    .small { font-size: 12px; }
    .progress { height: 6px; border-radius: 3px; background: var(--secondary-background-color);
      margin-top: 12px; overflow: hidden; }
    .progress div { height: 100%; background: var(--warning-color, #ffa000); }
    .row { display: flex; align-items: center; gap: 8px; margin-top: 12px; }
    .row span:first-child { flex: 1; }
    .badge { font-size: 12px; padding: 2px 8px; border-radius: 10px; background: var(--secondary-background-color); }
    .chip { all: unset; cursor: pointer; font-size: 12px; padding: 2px 10px; border-radius: 10px;
      background: var(--secondary-background-color); color: var(--primary-text-color); }
    .chip.warning, .badge.warning { background: var(--warning-color, #ffa000); color: #000; }
    .chip.critical, .badge.critical { background: var(--error-color, #db4437); color: #fff; }
    .alert { padding: 6px 10px; border-radius: 6px; margin-top: 6px; font-size: 14px;
      border-left: 3px solid var(--info-color, #039be5); background: var(--secondary-background-color); }
    .alert.warning { border-left-color: var(--warning-color, #ffa000); }
    .alert.critical { border-left-color: var(--error-color, #db4437); }
    form { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px; align-items: end; }
    label { display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--secondary-text-color); }
    label.wide { grid-column: 1 / -1; }
    input, textarea { font: inherit; font-size: 15px; color: var(--primary-text-color);
      background: var(--secondary-background-color); border: 1px solid var(--divider-color);
      border-radius: 6px; padding: 8px; box-sizing: border-box; width: 100%; }
    input:user-invalid { border-color: var(--error-color, #db4437); }
    form button { font: inherit; cursor: pointer; padding: 9px 16px; border: none; border-radius: 6px;
      background: var(--primary-color); color: var(--text-primary-color, #fff); justify-self: start; }
    form button:disabled { opacity: 0.5; cursor: default; }
    .bars { display: flex; flex-direction: column; gap: 6px; }
    .bar { all: unset; cursor: pointer; display: grid; grid-template-columns: minmax(80px, 30%) 1fr auto;
      gap: 8px; align-items: center; font-size: 13px; }
    .bname { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .btrack { height: 8px; border-radius: 4px; background: var(--secondary-background-color); overflow: hidden; }
    .btrack span { display: block; height: 100%; background: var(--pg-cost, #ffb74d); }
    .bval { font-variant-numeric: tabular-nums; }
    .list { list-style: none; margin: 0; padding: 0; font-size: 13px; }
    .list li { display: flex; gap: 10px; align-items: center; padding: 5px 0;
      border-bottom: 1px solid var(--divider-color); }
    .list li:last-child { border-bottom: none; }
    .list .grow { flex: 1; }
    .swatch { width: 10px; height: 10px; border-radius: 2px; }
    .timeline { display: flex; height: 14px; border-radius: 7px; overflow: hidden; margin-bottom: 8px; }
    .seg { min-width: 2px; }
    .diary { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); }
    .entry { display: flex; gap: 10px; font-size: 14px; }
    .entry img, .noimg { width: 72px; height: 72px; object-fit: cover; border-radius: 6px; flex: none;
      background: var(--secondary-background-color); }
    .edate { font-weight: 500; }
    .msg { padding: 24px 16px; color: var(--secondary-text-color); }
    .fields { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 10px; }
    .field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 8px; }
    .hint { font-size: 11px; color: var(--secondary-text-color); }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 8px 0; }
    button.action { font: inherit; cursor: pointer; padding: 8px 14px; border-radius: 6px;
      border: 1px solid var(--divider-color); background: var(--secondary-background-color);
      color: var(--primary-text-color); }
    button.action:disabled { opacity: 0.5; cursor: default; }
    select.input { font: inherit; font-size: 15px; color: var(--primary-text-color);
      background: var(--secondary-background-color); border: 1px solid var(--divider-color);
      border-radius: 6px; padding: 8px; }
    .kv { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; font-size: 13px; margin: 6px 0; }
    .kv span { color: var(--secondary-text-color); }
    .kv b { font-weight: 500; font-variant-numeric: tabular-nums; }
  `;customElements.get("precision-grow-panel")||customElements.define("precision-grow-panel",q);
