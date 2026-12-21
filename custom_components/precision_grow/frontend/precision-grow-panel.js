var zt=globalThis,Pt=zt.ShadowRoot&&(zt.ShadyCSS===void 0||zt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Wt=Symbol(),_e=new WeakMap,pt=class{constructor(t,n,r){if(this._$cssResult$=!0,r!==Wt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=n}get styleSheet(){let t=this.o,n=this.t;if(Pt&&t===void 0){let r=n!==void 0&&n.length===1;r&&(t=_e.get(n)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&_e.set(n,t))}return t}toString(){return this.cssText}},be=e=>new pt(typeof e=="string"?e:e+"",void 0,Wt),N=(e,...t)=>{let n=e.length===1?e[0]:t.reduce((r,s,i)=>r+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[i+1],e[0]);return new pt(n,e,Wt)},ye=(e,t)=>{if(Pt)e.adoptedStyleSheets=t.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(let n of t){let r=document.createElement("style"),s=zt.litNonce;s!==void 0&&r.setAttribute("nonce",s),r.textContent=n.cssText,e.appendChild(r)}},Vt=Pt?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let n="";for(let r of t.cssRules)n+=r.cssText;return be(n)})(e):e;var{is:Tn,defineProperty:Cn,getOwnPropertyDescriptor:En,getOwnPropertyNames:An,getOwnPropertySymbols:zn,getPrototypeOf:Pn}=Object,Dt=globalThis,ve=Dt.trustedTypes,Dn=ve?ve.emptyScript:"",Mn=Dt.reactiveElementPolyfillSupport,ht=(e,t)=>e,Ut={toAttribute(e,t){switch(t){case Boolean:e=e?Dn:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},$e=(e,t)=>!Tn(e,t),we={attribute:!0,type:String,converter:Ut,reflect:!1,useDefault:!1,hasChanged:$e};Symbol.metadata??=Symbol("metadata"),Dt.litPropertyMetadata??=new WeakMap;var W=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,n=we){if(n.state&&(n.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((n=Object.create(n)).wrapped=!0),this.elementProperties.set(t,n),!n.noAccessor){let r=Symbol(),s=this.getPropertyDescriptor(t,r,n);s!==void 0&&Cn(this.prototype,t,s)}}static getPropertyDescriptor(t,n,r){let{get:s,set:i}=En(this.prototype,t)??{get(){return this[n]},set(a){this[n]=a}};return{get:s,set(a){let o=s?.call(this);i?.call(this,a),this.requestUpdate(t,o,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??we}static _$Ei(){if(this.hasOwnProperty(ht("elementProperties")))return;let t=Pn(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(ht("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ht("properties"))){let n=this.properties,r=[...An(n),...zn(n)];for(let s of r)this.createProperty(s,n[s])}let t=this[Symbol.metadata];if(t!==null){let n=litPropertyMetadata.get(t);if(n!==void 0)for(let[r,s]of n)this.elementProperties.set(r,s)}this._$Eh=new Map;for(let[n,r]of this.elementProperties){let s=this._$Eu(n,r);s!==void 0&&this._$Eh.set(s,n)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let n=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let s of r)n.unshift(Vt(s))}else t!==void 0&&n.push(Vt(t));return n}static _$Eu(t,n){let r=n.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,n=this.constructor.elementProperties;for(let r of n.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ye(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,n,r){this._$AK(t,r)}_$ET(t,n){let r=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,r);if(s!==void 0&&r.reflect===!0){let i=(r.converter?.toAttribute!==void 0?r.converter:Ut).toAttribute(n,r.type);this._$Em=t,i==null?this.removeAttribute(s):this.setAttribute(s,i),this._$Em=null}}_$AK(t,n){let r=this.constructor,s=r._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let i=r.getPropertyOptions(s),a=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Ut;this._$Em=s;let o=a.fromAttribute(n,i.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,n,r,s=!1,i){if(t!==void 0){let a=this.constructor;if(s===!1&&(i=this[t]),r??=a.getPropertyOptions(t),!((r.hasChanged??$e)(i,n)||r.useDefault&&r.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,r))))return;this.C(t,n,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,n,{useDefault:r,reflect:s,wrapped:i},a){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??n??this[t]),i!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(n=void 0),this._$AL.set(t,n)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(n){Promise.reject(n)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,i]of this._$Ep)this[s]=i;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[s,i]of r){let{wrapped:a}=i,o=this[s];a!==!0||this._$AL.has(s)||o===void 0||this.C(s,void 0,i,o)}}let t=!1,n=this._$AL;try{t=this.shouldUpdate(n),t?(this.willUpdate(n),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(n)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(n)}willUpdate(t){}_$AE(t){this._$EO?.forEach(n=>n.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(n=>this._$ET(n,this[n])),this._$EM()}updated(t){}firstUpdated(t){}};W.elementStyles=[],W.shadowRootOptions={mode:"open"},W[ht("elementProperties")]=new Map,W[ht("finalized")]=new Map,Mn?.({ReactiveElement:W}),(Dt.reactiveElementVersions??=[]).push("2.1.2");var Xt=globalThis,xe=e=>e,Mt=Xt.trustedTypes,ke=Mt?Mt.createPolicy("lit-html",{createHTML:e=>e}):void 0,ze="$lit$",V=`lit$${Math.random().toFixed(9).slice(2)}$`,Pe="?"+V,Rn=`<${Pe}>`,G=document,gt=()=>G.createComment(""),ft=e=>e===null||typeof e!="object"&&typeof e!="function",Jt=Array.isArray,Ln=e=>Jt(e)||typeof e?.[Symbol.iterator]=="function",jt=`[ 	
\f\r]`,mt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Se=/-->/g,Te=/>/g,j=RegExp(`>|${jt}(?:([^\\s"'>=/]+)(${jt}*=${jt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ce=/'/g,Ee=/"/g,De=/^(?:script|style|textarea|title)$/i,Qt=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),d=Qt(1),x=Qt(2),Vr=Qt(3),Z=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),Ae=new WeakMap,K=G.createTreeWalker(G,129);function Me(e,t){if(!Jt(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return ke!==void 0?ke.createHTML(t):t}var Hn=(e,t)=>{let n=e.length-1,r=[],s,i=t===2?"<svg>":t===3?"<math>":"",a=mt;for(let o=0;o<n;o++){let l=e[o],u,p,h=-1,g=0;for(;g<l.length&&(a.lastIndex=g,p=a.exec(l),p!==null);)g=a.lastIndex,a===mt?p[1]==="!--"?a=Se:p[1]!==void 0?a=Te:p[2]!==void 0?(De.test(p[2])&&(s=RegExp("</"+p[2],"g")),a=j):p[3]!==void 0&&(a=j):a===j?p[0]===">"?(a=s??mt,h=-1):p[1]===void 0?h=-2:(h=a.lastIndex-p[2].length,u=p[1],a=p[3]===void 0?j:p[3]==='"'?Ee:Ce):a===Ee||a===Ce?a=j:a===Se||a===Te?a=mt:(a=j,s=void 0);let _=a===j&&e[o+1].startsWith("/>")?" ":"";i+=a===mt?l+Rn:h>=0?(r.push(u),l.slice(0,h)+ze+l.slice(h)+V+_):l+V+(h===-2?o:_)}return[Me(e,i+(e[n]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},_t=class e{constructor({strings:t,_$litType$:n},r){let s;this.parts=[];let i=0,a=0,o=t.length-1,l=this.parts,[u,p]=Hn(t,n);if(this.el=e.createElement(u,r),K.currentNode=this.el.content,n===2||n===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(s=K.nextNode())!==null&&l.length<o;){if(s.nodeType===1){if(s.hasAttributes())for(let h of s.getAttributeNames())if(h.endsWith(ze)){let g=p[a++],_=s.getAttribute(h).split(V),b=/([.?@])?(.*)/.exec(g);l.push({type:1,index:i,name:b[2],strings:_,ctor:b[1]==="."?Gt:b[1]==="?"?Zt:b[1]==="@"?qt:st}),s.removeAttribute(h)}else h.startsWith(V)&&(l.push({type:6,index:i}),s.removeAttribute(h));if(De.test(s.tagName)){let h=s.textContent.split(V),g=h.length-1;if(g>0){s.textContent=Mt?Mt.emptyScript:"";for(let _=0;_<g;_++)s.append(h[_],gt()),K.nextNode(),l.push({type:2,index:++i});s.append(h[g],gt())}}}else if(s.nodeType===8)if(s.data===Pe)l.push({type:2,index:i});else{let h=-1;for(;(h=s.data.indexOf(V,h+1))!==-1;)l.push({type:7,index:i}),h+=V.length-1}i++}}static createElement(t,n){let r=G.createElement("template");return r.innerHTML=t,r}};function rt(e,t,n=e,r){if(t===Z)return t;let s=r!==void 0?n._$Co?.[r]:n._$Cl,i=ft(t)?void 0:t._$litDirective$;return s?.constructor!==i&&(s?._$AO?.(!1),i===void 0?s=void 0:(s=new i(e),s._$AT(e,n,r)),r!==void 0?(n._$Co??=[])[r]=s:n._$Cl=s),s!==void 0&&(t=rt(e,s._$AS(e,t.values),s,r)),t}var Kt=class{constructor(t,n){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=n}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:n},parts:r}=this._$AD,s=(t?.creationScope??G).importNode(n,!0);K.currentNode=s;let i=K.nextNode(),a=0,o=0,l=r[0];for(;l!==void 0;){if(a===l.index){let u;l.type===2?u=new bt(i,i.nextSibling,this,t):l.type===1?u=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(u=new Yt(i,this,t)),this._$AV.push(u),l=r[++o]}a!==l?.index&&(i=K.nextNode(),a++)}return K.currentNode=G,s}p(t){let n=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,n),n+=r.strings.length-2):r._$AI(t[n])),n++}},bt=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,n,r,s){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=t,this._$AB=n,this._$AM=r,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,n=this._$AM;return n!==void 0&&t?.nodeType===11&&(t=n.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,n=this){t=rt(this,t,n),ft(t)?t===c||t==null||t===""?(this._$AH!==c&&this._$AR(),this._$AH=c):t!==this._$AH&&t!==Z&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Ln(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==c&&ft(this._$AH)?this._$AA.nextSibling.data=t:this.T(G.createTextNode(t)),this._$AH=t}$(t){let{values:n,_$litType$:r}=t,s=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=_t.createElement(Me(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===s)this._$AH.p(n);else{let i=new Kt(s,this),a=i.u(this.options);i.p(n),this.T(a),this._$AH=i}}_$AC(t){let n=Ae.get(t.strings);return n===void 0&&Ae.set(t.strings,n=new _t(t)),n}k(t){Jt(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,s=0;for(let i of t)s===n.length?n.push(r=new e(this.O(gt()),this.O(gt()),this,this.options)):r=n[s],r._$AI(i),s++;s<n.length&&(this._$AR(r&&r._$AB.nextSibling,s),n.length=s)}_$AR(t=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);t!==this._$AB;){let r=xe(t).nextSibling;xe(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},st=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,n,r,s,i){this.type=1,this._$AH=c,this._$AN=void 0,this.element=t,this.name=n,this._$AM=s,this.options=i,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=c}_$AI(t,n=this,r,s){let i=this.strings,a=!1;if(i===void 0)t=rt(this,t,n,0),a=!ft(t)||t!==this._$AH&&t!==Z,a&&(this._$AH=t);else{let o=t,l,u;for(t=i[0],l=0;l<i.length-1;l++)u=rt(this,o[r+l],n,l),u===Z&&(u=this._$AH[l]),a||=!ft(u)||u!==this._$AH[l],u===c?t=c:t!==c&&(t+=(u??"")+i[l+1]),this._$AH[l]=u}a&&!s&&this.j(t)}j(t){t===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Gt=class extends st{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===c?void 0:t}},Zt=class extends st{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==c)}},qt=class extends st{constructor(t,n,r,s,i){super(t,n,r,s,i),this.type=5}_$AI(t,n=this){if((t=rt(this,t,n,0)??c)===Z)return;let r=this._$AH,s=t===c&&r!==c||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,i=t!==c&&(r===c||s);s&&this.element.removeEventListener(this.name,this,r),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Yt=class{constructor(t,n,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=n,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){rt(this,t)}};var Nn=Xt.litHtmlPolyfillSupport;Nn?.(_t,bt),(Xt.litHtmlVersions??=[]).push("3.3.3");var Re=(e,t,n)=>{let r=n?.renderBefore??t,s=r._$litPart$;if(s===void 0){let i=n?.renderBefore??null;r._$litPart$=s=new bt(t.insertBefore(gt(),i),i,void 0,n??{})}return s._$AI(e),s};var te=globalThis,R=class extends W{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let n=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Re(n,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Z}};R._$litElement$=!0,R.finalized=!0,te.litElementHydrateSupport?.({LitElement:R});var Bn=te.litElementPolyfillSupport;Bn?.({LitElement:R});(te.litElementVersions??=[]).push("4.2.2");var yt=600,q=64,it=3600*1e3,Rt=4,Le=4,vt=class extends R{constructor(){super(...arguments);this.series=[];this.start=0;this.end=0;this.noData="No data";this.lang="en";this.target="";this._hover=null}_x(n){let r=Math.max(1,this.end-this.start);return Rt+(n-this.start)/r*(yt-Rt-Le)}_range(n){let r=1/0,s=-1/0;for(let[,a]of n.points)a<r&&(r=a),a>s&&(s=a);if(n.band&&(r=Math.min(r,n.band[0]),s=Math.max(s,n.band[1])),!isFinite(r))return[0,1];if(s-r<1e-6)return[r-1,s+1];let i=(s-r)*.08;return[r-i,s+i]}_valueAt(n,r){let s=null;for(let[i,a]of n.points){if(i>r)break;s=a}return s}_onMove(n){let r=n.currentTarget.getBoundingClientRect(),s=(n.clientX-r.left)/r.width;this._hover=this.start+Math.min(1,Math.max(0,s))*(this.end-this.start)}_lane(n,r){let[s,i]=this._range(n),a=p=>q-4-(p-s)/(i-s)*(q-8),o=r*q,l="";n.points.forEach(([p,h],g)=>{let _=this._x(p).toFixed(1),b=(o+a(h)).toFixed(1);if(g===0)l+=`M${_},${b}`;else{let v=(o+a(n.points[g-1][1])).toFixed(1);l+=`L${_},${v}L${_},${b}`}}),n.points.length&&(l+=`L${this._x(this.end).toFixed(1)},${(o+a(n.points[n.points.length-1][1])).toFixed(1)}`);let u=n.band?x`<rect class="band" x=${Rt} width=${yt-Rt-Le}
          y=${o+a(n.band[1])} height=${Math.max(0,a(n.band[0])-a(n.band[1]))}></rect>`:c;return x`
      <line class="sep" x1="0" x2=${yt} y1=${o+q} y2=${o+q}></line>
      ${u}
      <path d=${l} stroke=${n.color} class="line"></path>`}render(){let n=this.series.filter(l=>l.points.length);if(!n.length)return d`<div class="empty">${this.noData}</div>`;let r=n.length*q,s=this._hover!==null?this._x(this._hover):null,i=this._ticks(),a=l=>Math.min(96,Math.max(4,this._x(l)/yt*100)),o=l=>l.decimals??1;return d`
      <div class="wrap">
        <div class="labels">
          ${n.map(l=>{let u=this._hover!==null?this._valueAt(l,this._hover):l.points[l.points.length-1][1];return d`<div class="label" style="height:${q}px">
              <span class="dot" style="background:${l.color}"></span>
              <span class="name">${l.label}</span>
              <span class="val">${u===null?"\u2013":u.toLocaleString(this.lang,{minimumFractionDigits:o(l),maximumFractionDigits:o(l)})} ${l.unit}</span>
              ${l.band&&this.target?d`<span class="tgt">${this.target} ${l.band.map(p=>p.toLocaleString(this.lang,{minimumFractionDigits:o(l)>1?o(l):0,maximumFractionDigits:Math.max(1,o(l))})).join("\u2013")}</span>`:c}
            </div>`})}
        </div>
        <svg viewBox="0 0 ${yt} ${r}" preserveAspectRatio="none" style="height:${r}px"
          @pointermove=${this._onMove} @pointerleave=${()=>this._hover=null}>
          ${i.map(l=>x`<line class="vgrid" x1=${this._x(l)} x2=${this._x(l)} y1="0" y2=${r}></line>`)}
          ${n.map((l,u)=>this._lane(l,u))}
          ${s!==null?x`<line class="hover" x1=${s} x2=${s} y1="0" y2=${r}></line>`:c}
        </svg>
      </div>
      <div class="axis"><div class="ticks">
        ${this._hover!==null?d`<span class="cur" style="left:${a(this._hover)}%">${this._time(this._hover,!0)}</span>`:i.map(l=>d`<span style="left:${a(l)}%">${this._time(l)}</span>`)}
      </div></div>`}_ticks(){let n=this.end-this.start,r=[],s=new Date(this.start);if(s.setMinutes(0,0,0),n<=36*it){let i=n>12*it?6:n>4*it?2:1;for(let a=s.getTime();a<=this.end;a+=it)a>=this.start&&new Date(a).getHours()%i===0&&r.push(a)}else{let i=Math.max(1,Math.ceil(n/(24*it)/7));for(s.setHours(24);s.getTime()<=this.end;s.setDate(s.getDate()+i))r.push(s.getTime())}return r.filter(i=>i-this.start>n*.04&&this.end-i>n*.04)}_time(n,r=!1){let s=new Date(n);return this.end-this.start>36*it?s.toLocaleString(this.lang,{day:"2-digit",month:"2-digit",...r?{hour:"2-digit",minute:"2-digit"}:{}}):s.toLocaleTimeString(this.lang,{hour:"2-digit",minute:"2-digit"})}};vt.properties={series:{attribute:!1},start:{type:Number},end:{type:Number},noData:{type:String,attribute:"no-data"},target:{type:String},lang:{type:String},_hover:{state:!0}},vt.styles=N`
    .wrap { display: flex; gap: 8px; }
    .labels { flex: 0 0 120px; }
    .tgt { font-size: 11px; }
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
    .vgrid { stroke: var(--divider-color); stroke-width: 1; opacity: 0.6; vector-effect: non-scaling-stroke; }
    .axis { padding-left: 128px; margin-top: 4px; }
    .ticks { container-type: inline-size; position: relative; height: 16px; font-size: 11px; color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums; }
    .ticks span { position: absolute; transform: translateX(-50%); white-space: nowrap; }
    @container (max-width: 280px) { .ticks span:nth-child(even) { display: none; } }
    .ticks .cur { color: var(--primary-text-color); }
    .empty { color: var(--secondary-text-color); font-size: 13px; padding: 16px 0; }
  `;customElements.get("pg-chart")||customElements.define("pg-chart",vt);var S={l:44,r:10,t:20,b:22},wt=3600*1e3,B=24*wt;function Fn(e){for(let t=0;t<3;t++)if(Math.abs(e*10**t-Math.round(e*10**t))<1e-6)return t;return 3}function On(e){let t=Math.pow(10,Math.floor(Math.log10(e))),n=e/t;return(n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*t}var $t=class extends R{constructor(){super(...arguments);this.series=[];this.areas=[];this.rules=[];this.spans=[];this.markers=[];this.start=0;this.end=0;this.height=200;this.unit="";this.decimals=1;this.lang="en";this.noData="No data";this.zero=!1;this.days=!1;this._w=0;this._hover=null}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(n=>{let r=Math.round(n[0].contentRect.width);r&&r!==this._w&&(this._w=r)}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}get _hasData(){return this.series.some(n=>n.points.length)}_yRange(){let n=1/0,r=-1/0,s=o=>{isFinite(o)&&(o<n&&(n=o),o>r&&(r=o))};for(let o of this.series)for(let[l,u]of o.points)l>=this.start-B&&l<=this.end+B&&s(u);for(let o of this.areas)for(let[,l,u]of o.points)s(l),s(u);for(let o of this.rules)s(o.y);if(this.zero&&s(0),!isFinite(n))return[0,1,.5];r-n<1e-6&&(n-=1,r+=1);let i=(r-n)*.08;n=n>=0?Math.max(0,this.zero?n:n-i):n-i,r+=i;let a=On((r-n)/4);return[Math.floor(n/a)*a,Math.ceil(r/a)*a,a]}_fmt(n,r=this.decimals){return n.toLocaleString(this.lang,{minimumFractionDigits:r,maximumFractionDigits:r})}_time(n,r=!1){let s=new Date(n);return this.days||r?s.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit"}):s.toLocaleTimeString(this.lang,{hour:"2-digit",minute:"2-digit"})}_valueAt(n,r){if(!n.points.length)return null;if(n.kind==="bars"||n.kind==="dots"){let i=n.kind==="bars"?B/2:(this.end-this.start)/40,a=null;for(let o of n.points){let l=n.kind==="bars"?o[0]+B/2:o[0];Math.abs(l-r)<=i&&(!a||Math.abs(l-r)<Math.abs(a[0]-r))&&(a=[l,o[1]])}return a?a[1]:null}let s=null;for(let[i,a]of n.points){if(i>r)break;s=a}return s}_onMove(n){let r=n.currentTarget.getBoundingClientRect(),s=n.clientX-r.left-S.l,i=r.width-S.l-S.r,a=Math.min(1,Math.max(0,s/i));this._hover=this.start+a*(this.end-this.start)}_xTicks(n){let r=this.end-this.start,s=[];if(!this.days&&r<=50*wt){let l=(n<420?6:3)*wt,u=new Date(this.start);u.setMinutes(0,0,0);let p=u.getTime();for(;p<this.start||new Date(p).getHours()%(l/wt)!==0;)p+=wt;for(;p<=this.end;p+=l)s.push(p);return s}let i=Math.max(1,Math.round(r/B)),a=Math.max(1,Math.ceil(i/Math.max(2,Math.floor(n/64)))),o=new Date(this.start);o.setHours(0,0,0,0);for(let l=o.getTime()+(this.days?B/2:B),u=0;l<=this.end;l+=B,u++)u%a===0&&l>=this.start&&s.push(l);return s}render(){if(!this._hasData)return d`<div class="empty">${this.noData}</div>`;let n=this._w||600,r=this.height,s=Math.max(10,n-S.l-S.r),i=r-S.t-S.b,[a,o,l]=this._yRange(),u=Math.max(1,this.end-this.start),p=m=>S.l+(m-this.start)/u*s,h=m=>S.t+i-(m-a)/(o-a)*i,g=`c${Math.random().toString(36).slice(2,8)}`,_=[];for(let m=a;m<=o+l/2;m+=l)_.push(m);let b=Fn(l),v=this.spans.map(m=>{let f=Math.max(S.l,p(m.start)),w=Math.min(S.l+s,p(m.end));if(w-f<1)return c;let C=w-f>22;return x`<g class="span s${m.shade} ${m.estimated?"est":""}">
        <rect x=${f} y=${S.t} width=${w-f} height=${i}><title>${m.title??m.label}</title></rect>
        <line x1=${f} x2=${f} y1=${S.t} y2=${S.t+i}></line>
        ${C?x`<text x=${(f+w)/2} y=${S.t-6} text-anchor="middle">${m.label}</text>`:c}
      </g>`}),D=this.areas.map(m=>{if(!m.points.length)return c;let f=m.points.map(([C,,I])=>`${p(C).toFixed(1)},${h(I).toFixed(1)}`),w=[...m.points].reverse().map(([C,I])=>`${p(C).toFixed(1)},${h(I).toFixed(1)}`);return x`<polygon class="area" points=${[...f,...w].join(" ")}></polygon>`}),A=[],P=[...this.rules].sort((m,f)=>f.y-m.y).map(m=>{let f=h(m.y),w=f-4;return A.some(C=>Math.abs(C-w)<11)&&(w=f+11),A.some(C=>Math.abs(C-w)<11)&&(w=NaN),isNaN(w)||A.push(w),x`<g class="rule ${m.tone??"neutral"}">
        <line x1=${S.l} x2=${S.l+s} y1=${f} y2=${f}></line>
        ${isNaN(w)?c:x`<text x=${S.l+s-2} y=${w} text-anchor="end">${m.label}</text>`}
      </g>`}),z=this.series.map(m=>{let f=m.points.filter(([C])=>C>=this.start-B&&C<=this.end+B);if(!f.length)return c;if(m.kind==="bars"){let C=Math.max(2,B/u*s-2);return f.map(([I,ut])=>{let U=m.inBand?m.inBand(ut):!0,ct=p(I)+1,ge=h(Math.max(ut,a)),fe=h(Math.max(0,a));return x`<rect class="bar ${U?"":"off"}" x=${ct} y=${Math.min(ge,fe)} width=${C}
            height=${Math.max(1,Math.abs(fe-ge))} rx=${Math.min(3,C/3)}
            style=${U?`fill:${m.color}`:""}></rect>`})}if(m.kind==="dots")return f.map(([C,I])=>x`<circle class="dot" cx=${p(C)} cy=${h(I)} r="4" style="fill:${m.color}"></circle>`);let w="";return f.forEach(([C,I],ut)=>{let U=p(C).toFixed(1),ct=h(I).toFixed(1);ut===0?w+=`M${U},${ct}`:m.kind==="step"?w+=`L${U},${h(f[ut-1][1]).toFixed(1)}L${U},${ct}`:w+=`L${U},${ct}`}),x`<path class="line ${m.dashed?"dashed":""}" d=${w} style="stroke:${m.color}"></path>`}),L=this.markers.filter(m=>m.t>=this.start&&m.t<=this.end).map(m=>{let f=p(m.t),w=S.t+i;return x`<g class="marker"><line x1=${f} x2=${f} y1=${w-7} y2=${w}></line>
        <path d="M${f-4},${w-7} L${f+4},${w-7} L${f},${w-12} Z"></path></g>`}),$=this._hover!==null?p(this._hover):null,M=this._xTicks(s);return d`
      ${this._readout()}
      <svg width=${n} height=${r} viewBox="0 0 ${n} ${r}" role="img"
        @pointermove=${this._onMove} @pointerleave=${()=>this._hover=null}>
        <defs><clipPath id=${g}><rect x=${S.l} y=${S.t-1} width=${s} height=${i+2}></rect></clipPath></defs>
        ${v}
        ${_.map(m=>x`<line class="grid" x1=${S.l} x2=${S.l+s} y1=${h(m)} y2=${h(m)}></line>
          <text class="tick" x=${S.l-6} y=${h(m)+4} text-anchor="end">${m.toLocaleString(this.lang,{maximumFractionDigits:b,minimumFractionDigits:b})}</text>`)}
        <g clip-path="url(#${g})">${D}${P}${z}</g>
        ${L}
        ${M.map(m=>x`<text class="tick" x=${p(m)} y=${r-6} text-anchor="middle">${this._time(m)}</text>`)}
        ${$!==null?x`<line class="hover" x1=${$} x2=${$} y1=${S.t} y2=${S.t+i}></line>`:c}
      </svg>`}_readout(){let n=this._hover,r=this.series.filter(o=>o.legend!==!1&&o.points.length).map(o=>{let l=n!==null?this._valueAt(o,n):o.points[o.points.length-1][1],u=o.kind==="bars"?d`<span class="sw box" style="background:${o.color}"></span>`:o.kind==="dots"?d`<span class="sw round" style="background:${o.color}"></span>`:d`<span class="sw ln ${o.dashed?"dashed":""}" style="border-color:${o.color}"></span>`;return d`<span class="it">${u}${o.label}
        <b>${l===null?"\u2013":this._fmt(l)}${this.unit?d`&nbsp;${this.unit}`:c}</b></span>`}),s=this.rules.map(o=>d`<span class="it rl ${o.tone??"neutral"}"><span class="sw rule"></span>${o.label}
      <b>${this._fmt(o.y)}${this.unit?d`&nbsp;${this.unit}`:c}</b></span>`),i=this.areas.filter(o=>o.label).map(o=>d`<span class="it"><span class="sw area"></span>${o.label}</span>`),a=c;if(n!==null&&this.markers.length){let o=(this.end-this.start)/60,l=this.markers.find(u=>Math.abs(u.t-n)<=o);l&&(a=d`<span class="it mk"><span class="sw tri"></span>${l.label}</span>`)}return d`<div class="readout">
      <span class="when">${n!==null?this._time(n):""}</span>
      ${r}${a}${s}${i}
    </div>`}};$t.properties={series:{attribute:!1},areas:{attribute:!1},rules:{attribute:!1},spans:{attribute:!1},markers:{attribute:!1},start:{type:Number},end:{type:Number},height:{type:Number},unit:{type:String},decimals:{type:Number},lang:{type:String},noData:{type:String,attribute:"no-data"},zero:{type:Boolean},days:{type:Boolean},_w:{state:!0},_hover:{state:!0}},$t.styles=N`
    :host { display: block; position: relative; min-width: 0; }
    svg { display: block; touch-action: pan-y; overflow: visible; font-family: inherit; }
    .readout { display: flex; flex-wrap: wrap; gap: 4px 14px; align-items: center; min-height: 20px;
      font-size: 12px; color: var(--secondary-text-color); margin-bottom: 6px; }
    .readout b { color: var(--primary-text-color); font-weight: 500; font-variant-numeric: tabular-nums; margin-left: 4px; }
    .when { color: var(--primary-text-color); font-variant-numeric: tabular-nums; min-width: 0; }
    .when:empty { display: none; }
    .it { display: inline-flex; align-items: center; white-space: nowrap; }
    .sw { display: inline-block; margin-right: 6px; flex: none; }
    .sw.ln { width: 16px; border-top: 2px solid; }
    .sw.ln.dashed { border-top-style: dashed; }
    .sw.box { width: 10px; height: 10px; border-radius: 2px; }
    .sw.round { width: 8px; height: 8px; border-radius: 50%; }
    .sw.rule { width: 16px; border-top: 1px dashed var(--secondary-text-color); }
    .rl.critical .sw.rule { border-top-color: var(--error-color, #db4437); }
    .sw.area { width: 12px; height: 10px; border-radius: 2px; background: var(--pg-good-area); }
    .sw.tri { width: 0; height: 0; border-left: 5px solid transparent; border-right: 5px solid transparent;
      border-bottom: 7px solid var(--primary-color); }
    .tick { font-size: 11px; fill: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .grid { stroke: var(--divider-color); stroke-width: 1; }
    .line { fill: none; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
    .line.dashed { stroke-dasharray: 5 4; stroke-width: 1.5; opacity: 0.7; }
    .dot { stroke: var(--card-background-color, #fff); stroke-width: 2; }
    .bar.off { fill: var(--warning-color, #ffa000); }
    .area { fill: var(--pg-good-area); }
    .rule line { stroke: var(--secondary-text-color); stroke-width: 1; stroke-dasharray: 4 3; }
    .rule text { font-size: 11px; fill: var(--secondary-text-color); paint-order: stroke;
      stroke: var(--card-background-color, #fff); stroke-width: 3px; }
    .rule.critical line { stroke: var(--error-color, #db4437); }
    .rule.critical text { fill: var(--error-color, #db4437); }
    .span rect { fill: var(--primary-text-color); opacity: 0.025; }
    .span.s1 rect { opacity: 0.055; }
    .span.s2 rect { opacity: 0.025; }
    .span.s3 rect { opacity: 0.09; }
    .span.est rect { opacity: 0.015; }
    .span line { stroke: var(--divider-color); stroke-width: 1; }
    .span text { font-size: 11px; fill: var(--secondary-text-color); font-weight: 500; }
    .marker line { stroke: var(--primary-color); stroke-width: 1.5; }
    .marker path { fill: var(--primary-color); }
    .hover { stroke: var(--secondary-text-color); stroke-width: 1; stroke-dasharray: 3 3; }
    .empty { color: var(--secondary-text-color); font-size: 13px; padding: 14px 0; line-height: 1.45; }
  `;customElements.get("pg-plot")||customElements.define("pg-plot",$t);function Y(e,t){return e==null||!t?null:e>t[1]?"above":e<t[0]?"below":"in"}var Lt=class{constructor(t,n,r,s,i){this.hass=t;this.grow=n;this.t=r;this.history=s;this.host=i}get lang(){return this.hass.locale?.language??this.hass.language}state(t){let n=this.grow.entities[t];return n?this.hass.states[n]:void 0}has(t){return!!this.state(t)}num(t){let n=this.state(t);if(!n)return null;let r=parseFloat(n.state);return isFinite(r)?r:null}number(t,n=1,r=!1){return t.toLocaleString(this.lang,{maximumFractionDigits:n,minimumFractionDigits:r?n:0})}money(t){return`${this.number(t,2,!0)} \u20AC`}duration(t){let n=Math.max(0,Math.round(t)),r=Math.floor(n/60);return r?`${r} h${n%60?` ${n%60} min`:""}`:`${n} min`}climateBand(t){let n=(this.state("climate_status")?.attributes.targets??{})[t];return Array.isArray(n)?[n[0],n[1]]:this.band(t==="temp"?"temp_day":"rh")}plant(t,n=""){return this.grow.runoff_slots?.find(r=>r.index===t)?.name??n}fmt(t,n=1,r=!1){let s=this.state(t);if(!s||s.state==="unknown"||s.state==="unavailable")return"\u2013";let i=parseFloat(s.state),a=s.attributes.unit_of_measurement??"";if(!isFinite(i))return s.state;let o=this.number(i,n,r);return a?`${o} ${a}`:o}status(t){return this.state(t)?.state}range(t,n){return!Array.isArray(t)||t[0]==null||t[1]==null?"":`${this.t.target} ${t[0]}\u2013${t[1]} ${n}`}band(t){let n=this.grow.targets[t];return Array.isArray(n)?[n[0],n[1]]:null}date(t){if(!t)return"\u2013";let n=new Date(t.length===10?`${t}T00:00:00`:t);return isNaN(n.getTime())?t:n.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit",year:"numeric"})}shortDate(t){let n=new Date(t);return isNaN(n.getTime())?t:n.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit"})}moreInfo(t){let n=this.grow.entities[t]??t;this.host.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:n},bubbles:!0,composed:!0}))}toast(t){this.host.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}async service(t,n){try{return await this.hass.callService("precision_grow",t,{entry_id:this.grow.entry_id,...n}),this.toast(this.t.saved),!0}catch(r){return this.toast(`${this.t.save_failed}: ${r?.message??r}`),!1}}points(t,n=!0){let r=this.grow.entities[t],s=r?this.history[r]:void 0;if(!s)return[];let i=[];for(let o of s){let l=parseFloat(o.s);isFinite(l)&&i.push([o.lu*1e3,l])}let a=this.num(t);return n&&i.length&&a!==null&&i.push([Date.now(),a]),i}refresh(){this.host.requestUpdate?.()}goTab(t){this.host.dispatchEvent(new CustomEvent("pg-tab",{detail:{tab:t}}))}val(t){return this.num(t)}unitOf(t){return this.state(t)?.attributes.unit_of_measurement??""}reading(t){let n=this.t,r=t.decimals??1,s=t.fixed??r>=2,i=()=>{t.missing?.tab?this.goTab(t.missing.tab):t.tab?this.goTab(t.tab):t.key&&this.moreInfo(t.key)};if(t.missing||t.value==null&&t.text==null){let v=t.missing??{title:n.ui.missing_sensor};return d`<button class="reading missing" @click=${i}>
        <span class="rhead"><span class="rlabel">${t.label}</span></span>
        <span class="rmiss">${v.title}</span>
        ${v.hint?d`<span class="rsub">${v.hint}</span>`:c}
      </button>`}let a=t.scaleValue!==void 0?t.scaleValue:t.value,o=Y(a,t.band),l=t.neutral?null:o,u=t.neutral?t.status:t.status??(l==="in"?"ok":l?"warning":void 0),p=t.word??(u==="critical"?l==="below"?n.ui.below:l==="above"?n.ui.above:"":l==="in"?n.ui.in_band:l==="above"?n.ui.above:l==="below"?n.ui.below:""),h=t.unit??(t.key?this.unitOf(t.key):"");if(l&&l!=="in"&&t.band&&r<2&&a===t.value){let v=Number(t.value.toFixed(r));v>=t.band[0]&&v<=t.band[1]&&(r+=1)}let g=t.text??`${t.signed&&t.value>0?"+":""}${this.number(t.value,r,s)}`,_=c;if(t.meter!=null)_=d`<span class="scale meter" aria-hidden="true"><span class="fillbar" style="width:${Math.min(100,Math.max(0,t.meter))}%"></span></span>`;else if(t.band&&a!=null){let[v,D]=t.band,A=Math.max(D-v,Math.abs(D)*.1,.1),P=Math.min(v-A*.75,a-A*.1),z=Math.max(D+A*.75,a+A*.1),L=$=>($-P)/(z-P)*100;_=d`<span class="scale" aria-hidden="true">
        <span class="zone" style="left:${L(v)}%;width:${L(D)-L(v)}%"></span>
        <span class="mark" style="left:${L(a)}%"></span>
      </span>`}let b=t.sub??(t.band?In(n.ui.target_band,t.band,h,this,s?r:0):"");return d`<button class="reading ${u??""} ${l&&l!=="in"?"off":""} ${t.neutral?"neutral":""}" @click=${i}>
      <span class="rhead"><span class="rlabel">${t.label}</span>
        ${p?d`<span class="rstate">${p}</span>`:c}</span>
      <span class="rval ${typeof g=="string"&&g.length>12?"txt":""}">${g}${h&&!t.text?d`<small>${h}</small>`:c}</span>
      ${_}
      ${b?d`<span class="rsub">${b}</span>`:c}
    </button>`}tile(t,n,r={}){return this.grow.entities[t]?this.reading({key:t,label:n,text:r.value??this.fmt(t,r.decimals),sub:r.sub,status:r.status==="optimal"?"ok":r.status==="high"||r.status==="low"?"warning":r.status}):c}};function In(e,t,n,r,s=0){let i=a=>r.number(a,s||2,s>0);return e.replace("{lo}",i(t[0])).replace("{hi}",i(t[1])).replace("{unit}",n).trim()}async function Ht(e,t,n,r,s={}){try{return await e.hass.callService(t,n,{entity_id:r,...s}),e.toast(e.t.saved),!0}catch(i){return e.toast(`${e.t.save_failed}: ${i?.message??i}`),!1}}function Ne(e,t,n){return d`<div class="field">
    <label><span class="ftext">${e}</span>${t}</label>
    <div class="hint">${n??c}</div>
  </div>`}function He(e){let t=parseFloat(e);return isFinite(t)?String(t):""}function E(e,t,n,r={}){let s=e.grow.entities[t],i=s?e.hass.states[s]:void 0;if(!s||!i)return c;let a=i.attributes,o=a.unit_of_measurement==="d"?e.t.days:a.unit_of_measurement,l=o?` (${o})`:"",u=p=>{let h=p.target,g=F(h.value);if(g===void 0||!h.checkValidity()){h.value=He(i.state);return}Ht(e,"number","set_value",s,{value:g})};return Ne(`${n}${l}`,d`<input type="number" inputmode="decimal"
    min=${a.min??""} max=${a.max??""} step=${a.step??"any"}
    .value=${He(i.state)}
    @change=${u}>`,r.hint)}function Be(e,t,n,r={}){let s=e.grow.entities[t],i=s?e.hass.states[s]:void 0;if(!s||!i)return c;let a=o=>{let l=o.target.value;/^\d{2}:\d{2}$/.test(l)&&Ht(e,"time","set_value",s,{time:`${l}:00`})};return Ne(n,d`<input type="time" .value=${i.state.slice(0,5)} @change=${a}>`,r.hint)}function k(e,t,n,r,s=!1){let i=e.grow.entities[t];if(!i)return c;let a=()=>Ht(e,"button","press",i);return r?d`<pg-confirm-button label=${n} confirm-label=${r} ?disabled=${s}
      @confirmed=${a}></pg-confirm-button>`:d`<button class="action" ?disabled=${s} @click=${a}>${n}</button>`}function Fe(e,t,n,r,s){let i=e.grow.entities[t],a=i?e.hass.states[i]:void 0;if(!i||!a)return c;let o=a.state,l=a.attributes.options??[];return d`<div class="field solo">
    <label>${n}
      <select class="input" @change=${u=>o=u.target.value}>
        ${l.map(u=>d`<option value=${u} ?selected=${u===a.state}>${r[u]??u}</option>`)}
      </select>
    </label>
    <pg-confirm-button label=${e.t.apply} confirm-label=${s}
      @confirmed=${()=>o!==a.state&&Ht(e,"select","select_option",i,{option:o})}></pg-confirm-button>
  </div>`}function X(e){let t={};return new FormData(e).forEach((n,r)=>{let s=String(n).trim();s!==""&&(t[r]=s)}),t}function F(e){if(e===void 0)return;let t=parseFloat(e.replace(",","."));return isFinite(t)?t:void 0}var Wn={todo:"To do",todo_none:"Nothing to do right now.",todo_flower:"Switch to 12/12",todo_flower_why:"Veg time reached. A few more days at 18 h are fine.",todo_seedling:"Seedling ready: start veg",todo_phase:"Start the next phase: {to}",todo_phase_why:"{phase} has reached its planned length.",todo_flush:"Flush recommended",todo_runoff:"Measure runoff",todo_runoff_why:"The root zone estimate needs EC and pH of the runoff, one log per plant.",todo_fresh_runoff:"Measure fresh runoff",todo_fresh_runoff_why:"The last log stood in the saucer. Catch runoff right after a P2 shot.",todo_no_runoff:"No runoff for {days} days",todo_no_runoff_why:"Salts build up without runoff. The steering raises the runoff target.",todo_refill:"Refill the tank",todo_refill_mix:"{l} L: CalMag {c} \xB7 Micro {m} \xB7 Bloom {b} mL",todo_training:"{what} {when}",todo_calibrate:"Calibrate the pots",todo_calibrate_why:"Automatic irrigation needs the dry weight of the pot.",auto_full:"Full pot detection",auto_full_hint:"Waters until a shot no longer makes the pot heavier. Field capacity and plant weight follow by themselves. The runoff has to drip off beside the scale.",plant_est:"Plant (estimate)",fc_learned:"measured at the next full pot",todo_wilting:"Wilting risk",todo_wilting_why:"Dryback beyond the safe limit. An emergency shot is planned.",go_rootzone:"Log runoff",go_nutrients:"Open calculator",go_settings:"Calibrate",go_flush:"Open flush",details:"Details",week:"Week {n}",day_n:"day {n}",grow_day:"Grow day {n}",auto_on:"Automatic on",auto_off:"Automatic off",locked:"Irrigation locked",paused:"Irrigation paused",work_start:"Start plant work",work_done:"Plant work done",work_hint:"Before defoliating, training or taking plants out, best after the morning refill when the pots are full. Irrigation pauses until you press done, at the latest 2 hours after the last movement on the scales.",work_active:"Plant work: irrigation paused",empty_pot:"Save empty pot",substrate_dry:"Substrate per pot, as bought (g)",substrate_dry_hint:"Coco brick and perlite before soaking, your share for one pot. Nothing has to be dried.",bucket:"Runoff bucket",bucket_size:"Runoff bucket (L)",bucket_size_hint:"0 = no bucket. The level is estimated from the runoff of the weighed pots.",bucket_emptied:"Bucket emptied",bucket_sub:"{l} L, estimate",cal_order:'1. Empty pot with saucer and feet on the scale: save. 2. Enter the substrate. 3. Plant, water until runoff, press "Pot is full".',pot_off:"Pot not on the scale",lights_on:"Lights on",lights_off:"Lights off",now:"now",night:"Night",p_desc:{P0:"Morning dryback until the first shot",P1:"Ramp up to field capacity",P2:"Hold the peak",P3:"Dryback until lights-on"},in_band:"in target",above:"above target",below:"below target",target_band:"Target {lo}\u2013{hi} {unit}",dryback_now:"Dryback now",substrate_ec:"Substrate EC (est.)",temp_rh:"Temperature / humidity",tank:"Tank",shots:"Shots",last_shot_at:"last {time}",no_shot_today:"no shot yet today",next_training:"Next training",in_days:"in {n} d",tomorrow:"tomorrow",flow_unlearned:"Not learned yet",flow_hint:"Learned from the weight gain of each shot.",planned_none:"Planned at lights-on",missing_runoff_today:"No runoff measured today",missing_runoff_today_hint:"Runoff counts after a shot with drainage.",missing_runoff_log:"No runoff log yet",missing_runoff_log_hint:"Log EC and pH under Root zone.",missing_dli:"No light reading",missing_dli_hint:"Add a PAR sensor or set PPFD at 100 % in Settings.",missing_calibration:"Pots not calibrated",missing_calibration_hint:"Save the dry weight in Settings.",missing_sensor:"No sensor mapped",missing_training:"No training step planned",missing_history:"No history yet. Charts fill as Home Assistant records data.",missing_nights:"No night dryback recorded yet. It is measured at the first shot of each day.",missing_runoff_days:"No daily runoff recorded yet. Each day is stored at lights-on.",missing_rates:"No rates measured yet (needs a full day with automatic irrigation).",missing_runoff_chart:"No runoff logs yet. Log EC and pH of the runoff to draw this chart.",chart_weight:"Pot weight, last 24 h",fc:"Field capacity",peak_target:"Peak target",dryback_target:"Dryback target",wilt:"Wilting point",wilt_derived:"Wilting limit",yesterday:"Yesterday",today:"Today",shot:"Shot",pot:"Plant/pot",chart_nights:"Night dryback per night",chart_runoff_days:"Runoff per day (% of substrate)",chart_rates:"Dryback rate (3-day mean)",chart_rate_24h:"Dryback rate, last 24 h",rate_day:"Day (P2)",rate_night:"Night",rate_p0:"Morning (P0)",rates_hint:"Used to plan the last shot so the night dryback lands in target.",chart_ec:"EC: feed, runoff and substrate",chart_ph:"pH: feed vs. runoff",feed_ec:"Feed EC",feed_ph:"Feed pH",runoff_pot:"Runoff {pot}",substrate_est:"Substrate (est.)",ec_ratio:"EC ratio runoff/feed",ph_delta:"pH runoff \u2212 feed",days_no_runoff:"Days without runoff",bias:"Steering bias",neutral:"Neutral",rz_rec:"Next refill",rz_recs:{ok:"Keep as is",log_runoff:"Log runoff first",log_fresh_runoff:"Log fresh runoff",no_runoff:"Get runoff back",root_zone_wet:"Root zone too wet",feed_ec_lower:"Lower feed EC",feed_ec_higher:"Raise feed EC",feed_ph_lower:"Lower feed pH",feed_ph_higher:"Raise feed pH",flush:"Flush"},fresh:"Fresh (caught right after a P2 shot)",vpd_map:"VPD map: temperature \xD7 humidity",vpd_zone:"Target zone",vpd_trail:"Last 24 h",too_humid:"too humid",too_dry:"too dry",chart_climate:"Temperature, humidity, VPD, last 24 h",chart_dli:"DLI today, cumulative",dli_pace:"Target pace",chart_transp:"Transpiration, last 24 h",costs:"Cost & harvest",dryback_day:"day",dryback_night:"night",night_target:"Night target {lo}\u2013{hi} %",last_night:"last night {v} %",climate_auto:"Climate automation",climate_status:"Status",climate_temp_now:"Temperature target now",climate_rh_now:"Humidity target now",climate_day_night:"Day {d} \xB7 night {n}",climate_night_active:"night values active",climate_devices:"Devices",climate_no_devices:"No climate device mapped. Add heater, humidifier or exhaust under Settings \u2192 Devices & services \u2192 Precision Grow \u2192 Configure \u2192 Devices.",climate_boost:"heater +{b} \xB0C (VPD low)",climate_off_advice:"Off. It would now: {s}",climate_unavailable:"unavailable",todo_climate_why:"The climate automation cannot fix this with the mapped devices.",todo_water_less_why:"VPD stays low and the air cannot be dried further: P2 waters a little less (bounded).",go_climate:"Open climate",state_on:"on",state_off:"off",todo_auto:"The automation is on it",why:{vpd_high:"Raise the humidity or lower the temperature.",vpd_low:"Dry the air or raise the temperature.",dli_low:"Turn the lamp up or hang it lower.",dli_high:"Dim the lamp or hang it higher.",co2_low:"Check the CO\u2082 supply.",co2_high:"Vent the tent.",dryback_low:"The pot stayed too wet overnight: give the last shot earlier.",dryback_high:"The pot dried back too far overnight: give the last shot later.",peak_missed:"Check the calibration and the dripper flow. If both are right, the plant drinks more than P1 refills: larger pot or less dryback.",pot_off:"Put the pot back. Irrigation goes on 30 minutes after the last pot is back.",plant_work:'Press "Plant work done" when all pots are back.',scale_missing:"Check the cable and the ESP. Until then the other scales steer, without any scale backup mode starts after an hour.",backup_mode:"Irrigation runs blind on yesterday's times. Check the scales.",bucket_high:'Empty the bucket and press "Bucket emptied".',bucket_full:"Empty the bucket. Irrigation goes on when the sensor clears.",shot_missing:"Check dripper, hose and pump. The other pots are still watered.",drain_blocked:"Check the drain hole of the saucer. The water has to drip off beside the scale.",pots_apart_thirst:"One pump waters both. Give the thirsty plant a stronger dripper or group similar plants.",pots_apart_dripper:"Clean or replace the dripper of this pot.",calibration_high:"The substrate cannot hold that much. Weigh field capacity and dry weight again.",calibration_low:"That is too little for a full pot. Weigh field capacity and dry weight again.",calibration_reversed:"Save the dry weight with dry substrate, field capacity after a full watering."},why_dryback_auto:"The next last shot is planned from the measured rate.",why_root_zone_wet:"The dryback target is raised until the pH recovers.",p_short:{P0:"Morning dryback",P1:"Ramp-up",P2:"Hold",P3:"Dry down"},planned_last:"Last shot planned {time}",shot_kinds:{p1:"P1 shot",p2:"P2 shot",manual:"Manual shot",emergency:"Emergency shot",flush:"Flush shot"},temp_short:"Temperature",rh_short:"Humidity",both_off:"both off target",runoff_target:"Target {lo}\u2013{hi} % of the substrate",substrate_target:"Target {lo}\u2013{hi}, from the feed EC",dli_today:"DLI today",dli_forecast:"forecast {v}",light_left:"{d} of light left",drain_today:"today {v} % of the shot volume",rate:"Rate",tank_low:"almost empty",tank_empty:"empty",per_pot:"per pot",runoff_day:"Runoff",auto_irrigation_hint:"Plans every shot from the pot weight.",irrigation_enabled_hint:"Off = emergency stop. No shot runs, not even a manual one.",plant:"Plant",measured_on:"Date",times_feed:"vs. feed",aged:"stood in the saucer",runoff_ec_target:"Runoff EC target",runoff_targets:"Target: {r} \xD7 feed EC, pH {p}",ph_delta_sub:"Clearly below 0 = root zone too wet",days_no_runoff_sub:"At most 1\u20132 days",climate_switch:"Switch the devices automatically",climate_blueprint:"Do not run it together with the blueprint \u201CVPD climate control\u201D.",climate_waiting:"{what} waiting",climate_same:"Day and night {d}",climate_mode_auto:"automatic",lvpd_note:"For information, control uses the air VPD",co2_note:"Target {lo}\u2013{hi} only with CO\u2082 enrichment",sensor_silent:"Sensor sends no value",no_power:"No power meter mapped",no_power_hint:"Map it under Settings \u2192 Devices & services \u2192 Precision Grow \u2192 Configure \u2192 Power meters.",after_harvest:"Calculated after the harvest",par_mapped:"A PAR sensor is mapped, PPFD comes from there.",zero_off:"0 = not used",report_soon:"Planned, not built yet: a daily report with one card per day."},Vn={todo:"Jetzt zu tun",todo_none:"Gerade nichts zu tun.",todo_flower:"Auf 12/12 umstellen",todo_flower_why:"Wachstumszeit erreicht. Ein paar Tage mehr bei 18 h sind kein Problem.",todo_seedling:"S\xE4mling bereit: Wachstum starten",todo_phase:"N\xE4chste Phase starten: {to}",todo_phase_why:"{phase} hat die geplante Dauer erreicht.",todo_flush:"Sp\xFClen empfohlen",todo_runoff:"Abfluss messen",todo_runoff_why:"Die Wurzelzonen-Sch\xE4tzung braucht EC und pH des Abflusses, ein Eintrag pro Pflanze.",todo_fresh_runoff:"Frischen Abfluss messen",todo_fresh_runoff_why:"Der letzte Abfluss stand im Untersetzer. Abfluss direkt nach einem P2-Shot auffangen.",todo_no_runoff:"Seit {days} Tagen kein Abfluss",todo_no_runoff_why:"Ohne Abfluss reichern sich Salze an. Die Steuerung hebt das Abflussziel an.",todo_refill:"Tank auff\xFCllen",todo_refill_mix:"{l} L: CalMag {c} \xB7 Micro {m} \xB7 Bloom {b} mL",todo_training:"{what} {when}",todo_calibrate:"T\xF6pfe kalibrieren",todo_calibrate_why:"Die Automatik braucht das Trockengewicht des Topfs.",auto_full:"Topf-voll-Erkennung",auto_full_hint:"Gie\xDFt, bis ein Shot den Topf nicht mehr schwerer macht. Feldkapazit\xE4t und Pflanzengewicht laufen von selbst mit. Der Abfluss muss neben der Waage abtropfen.",plant_est:"Pflanze (gesch\xE4tzt)",fc_learned:"wird beim n\xE4chsten vollen Topf gemessen",todo_wilting:"Welkegefahr",todo_wilting_why:"Dryback \xFCber der Sicherheitsgrenze. Ein Notfall-Shot ist eingeplant.",go_rootzone:"Abfluss eintragen",go_nutrients:"Rechner \xF6ffnen",go_settings:"Kalibrieren",go_flush:"Sp\xFClen \xF6ffnen",details:"Details",week:"Woche {n}",day_n:"Tag {n}",grow_day:"Growtag {n}",auto_on:"Automatik an",auto_off:"Automatik aus",locked:"Bew\xE4sserung gesperrt",paused:"Bew\xE4sserung pausiert",work_start:"Pflanzenarbeit starten",work_done:"Pflanzenarbeit fertig",work_hint:"Vor dem Entlauben, Binden oder Rausnehmen dr\xFCcken, am besten nach dem Auff\xFCllen am Morgen, wenn die T\xF6pfe voll sind. Die Bew\xE4sserung pausiert, bis du fertig dr\xFCckst, sp\xE4testens 2 Stunden nach der letzten Bewegung auf den Waagen.",work_active:"Pflanzenarbeit: Bew\xE4sserung pausiert",empty_pot:"Leeren Topf speichern",substrate_dry:"Substrat pro Topf, wie gekauft (g)",substrate_dry_hint:"Coco-Ziegel und Perlit vor dem W\xE4ssern, dein Anteil f\xFCr einen Topf. Getrocknet wird nichts.",bucket:"Abflusseimer",bucket_size:"Abflusseimer (L)",bucket_size_hint:"0 = kein Eimer. Der F\xFCllstand wird aus dem Abfluss der gewogenen T\xF6pfe gesch\xE4tzt.",bucket_emptied:"Eimer geleert",bucket_sub:"{l} L, gesch\xE4tzt",cal_order:'1. Leeren Topf mit Untersetzer und F\xFC\xDFen auf die Waage stellen und speichern. 2. Substrat eintragen. 3. Einpflanzen, gie\xDFen bis unten Wasser kommt, "Topf ist voll" dr\xFCcken.',pot_off:"Topf nicht auf der Waage",lights_on:"Licht an",lights_off:"Licht aus",now:"jetzt",night:"Nacht",p_desc:{P0:"Morgen-Dryback bis zum ersten Shot",P1:"Auff\xFCllen bis Feldkapazit\xE4t",P2:"Peak halten",P3:"Dryback bis Licht an"},in_band:"im Ziel",above:"\xFCber Ziel",below:"unter Ziel",target_band:"Ziel {lo}\u2013{hi} {unit}",dryback_now:"Dryback jetzt",substrate_ec:"Substrat-EC (Sch\xE4tzung)",temp_rh:"Temperatur / Luftfeuchte",tank:"Tank",shots:"Shots",last_shot_at:"letzter {time}",no_shot_today:"heute noch kein Shot",next_training:"N\xE4chstes Training",in_days:"in {n} T",tomorrow:"morgen",flow_unlearned:"Noch nicht gelernt",flow_hint:"Lernt aus dem Gewichtsanstieg jedes Shots.",planned_none:"Wird bei Licht an geplant",missing_runoff_today:"Heute noch kein Abfluss gemessen",missing_runoff_today_hint:"Z\xE4hlt, sobald nach einem Shot Wasser unten herausl\xE4uft.",missing_runoff_log:"Noch kein Abfluss eingetragen",missing_runoff_log_hint:"EC und pH unter Wurzelzone eintragen.",missing_dli:"Kein Lichtwert",missing_dli_hint:"PAR-Sensor zuordnen oder PPFD bei 100 % in den Einstellungen setzen.",missing_calibration:"T\xF6pfe nicht kalibriert",missing_calibration_hint:"Trockengewicht in den Einstellungen speichern.",missing_sensor:"Kein Sensor zugeordnet",missing_training:"Kein Trainingsschritt geplant",missing_history:"Noch kein Verlauf. Die Graphen f\xFCllen sich, sobald Home Assistant Daten aufzeichnet.",missing_nights:"Noch kein Nacht-Dryback aufgezeichnet. Er wird beim ersten Shot jedes Tages gemessen.",missing_runoff_days:"Noch kein Tagesabfluss aufgezeichnet. Der Tageswert wird um Mitternacht gespeichert.",missing_rates:"Noch keine Raten gemessen (braucht einen ganzen Tag mit Automatik).",missing_runoff_chart:"Noch kein Abfluss eingetragen. EC und pH des Abflusses eintragen, dann entsteht dieser Graph.",chart_weight:"Topfgewicht, letzte 24 h",fc:"Feldkapazit\xE4t",peak_target:"Peak-Ziel",dryback_target:"Dryback-Ziel",wilt:"Welkepunkt",wilt_derived:"Welkegrenze",yesterday:"Vortag",today:"Heute",shot:"Shot",pot:"Pflanze",chart_nights:"Nacht-Dryback pro Nacht",chart_runoff_days:"Abfluss pro Tag (% vom Substrat)",chart_rates:"Dryback-Rate (3-Tage-Mittel)",chart_rate_24h:"Dryback-Rate, letzte 24 h",rate_day:"Tag (P2)",rate_night:"Nacht",rate_p0:"Morgen (P0)",rates_hint:"Damit wird der letzte Shot geplant, sodass der Nacht-Dryback im Ziel landet.",chart_ec:"EC: Zulauf, Abfluss und Substrat",chart_ph:"pH: Zulauf vs. Abfluss",feed_ec:"Zulauf-EC",feed_ph:"Zulauf-pH",runoff_pot:"Abfluss {pot}",substrate_est:"Substrat (Sch\xE4tzung)",ec_ratio:"EC-Verh\xE4ltnis Abfluss/Zulauf",ph_delta:"pH Abfluss \u2212 Zulauf",days_no_runoff:"Tage ohne Abfluss",bias:"Steuerungstendenz",neutral:"Neutral",rz_rec:"N\xE4chste Tankf\xFCllung",rz_recs:{ok:"So lassen",log_runoff:"Erst Abfluss eintragen",log_fresh_runoff:"Frischen Abfluss eintragen",no_runoff:"Wieder Abfluss erzeugen",root_zone_wet:"Wurzelzone zu nass",feed_ec_lower:"Zulauf-EC senken",feed_ec_higher:"Zulauf-EC erh\xF6hen",feed_ph_lower:"Zulauf-pH senken",feed_ph_higher:"Zulauf-pH erh\xF6hen",flush:"Sp\xFClen"},fresh:"Frisch (direkt nach einem P2-Shot aufgefangen)",vpd_map:"VPD-Karte: Temperatur \xD7 Luftfeuchte",vpd_zone:"Zielzone",vpd_trail:"Letzte 24 h",too_humid:"zu feucht",too_dry:"zu trocken",chart_climate:"Temperatur, Luftfeuchte, VPD, letzte 24 h",chart_dli:"DLI heute, aufsummiert",dli_pace:"Ziel-Verlauf",chart_transp:"Transpiration, letzte 24 h",costs:"Kosten & Ernte",dryback_day:"Tag",dryback_night:"Nacht",night_target:"Nachtziel {lo}\u2013{hi} %",last_night:"letzte Nacht {v} %",climate_auto:"Klimaautomatik",climate_status:"Status",climate_temp_now:"Zieltemperatur jetzt",climate_rh_now:"Ziel-Luftfeuchte jetzt",climate_day_night:"Tag {d} \xB7 Nacht {n}",climate_night_active:"Nachtwerte aktiv",climate_devices:"Ger\xE4te",climate_no_devices:"Kein Klimager\xE4t zugeordnet. Heizung, Befeuchter oder Abluft unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow \u2192 Konfigurieren \u2192 Ger\xE4te zuordnen.",climate_boost:"Heizung +{b} \xB0C (VPD niedrig)",climate_off_advice:"Aus. W\xFCrde jetzt: {s}",climate_unavailable:"nicht erreichbar",todo_climate_why:"Die Klimaautomatik kann das mit den zugeordneten Ger\xE4ten nicht beheben.",todo_water_less_why:"Der VPD bleibt niedrig und die Luft l\xE4sst sich nicht weiter trocknen: P2 gie\xDFt etwas weniger (begrenzt).",go_climate:"Klima \xF6ffnen",state_on:"an",state_off:"aus",todo_auto:"Darum k\xFCmmert sich die Automatik",why:{vpd_high:"Luftfeuchte anheben oder Temperatur senken.",vpd_low:"Luft trocknen oder Temperatur anheben.",dli_low:"Lampe heller stellen oder tiefer h\xE4ngen.",dli_high:"Lampe dimmen oder h\xF6her h\xE4ngen.",co2_low:"CO\u2082-Zufuhr pr\xFCfen.",co2_high:"Zelt l\xFCften.",dryback_low:"Der Topf blieb nachts zu nass: letzten Shot fr\xFCher geben.",dryback_high:"Der Topf wurde nachts zu trocken: letzten Shot sp\xE4ter geben.",peak_missed:"Kalibrierung und Durchfluss pr\xFCfen. Stimmt beides, trinkt die Pflanze mehr, als P1 auff\xFCllt: gr\xF6\xDFerer Topf oder weniger Dryback.",pot_off:"Topf zur\xFCckstellen. 30 Minuten nachdem der letzte Topf wieder steht, geht es weiter.",plant_work:'"Pflanzenarbeit fertig" dr\xFCcken, wenn alle T\xF6pfe wieder stehen.',scale_missing:"Kabel und ESP pr\xFCfen. Bis dahin steuern die anderen Waagen, ohne jede Waage startet nach einer Stunde der Notbetrieb.",backup_mode:"Gegossen wird blind nach den Zeiten von gestern. Waagen pr\xFCfen.",bucket_high:'Eimer leeren und "Eimer geleert" dr\xFCcken.',bucket_full:"Eimer leeren. Danach geht es von selbst weiter.",shot_missing:"Tropfer, Schlauch und Pumpe pr\xFCfen. Die anderen T\xF6pfe werden weiter gegossen.",drain_blocked:"Ablaufloch im Untersetzer pr\xFCfen. Das Wasser muss neben der Waage abtropfen.",pots_apart_thirst:"Eine Pumpe gie\xDFt beide. Durstige Pflanze an einen st\xE4rkeren Tropfer oder \xE4hnliche Pflanzen zusammenstellen.",pots_apart_dripper:"Tropfer an diesem Topf reinigen oder tauschen.",calibration_high:"So viel kann das Substrat nicht halten. Feldkapazit\xE4t und Trockengewicht neu wiegen.",calibration_low:"Das ist zu wenig f\xFCr einen vollen Topf. Feldkapazit\xE4t und Trockengewicht neu wiegen.",calibration_reversed:"Trockengewicht bei trockenem Substrat speichern, Feldkapazit\xE4t nach einer vollen Bew\xE4sserung."},why_dryback_auto:"Der n\xE4chste letzte Shot wird nach der gemessenen Rate geplant.",why_root_zone_wet:"Das Dryback-Ziel ist angehoben, bis der pH wieder stimmt.",p_short:{P0:"Morgen-Dryback",P1:"Auff\xFCllen",P2:"Halten",P3:"Abtrocknen"},planned_last:"Letzter Shot geplant {time}",shot_kinds:{p1:"P1-Shot",p2:"P2-Shot",manual:"Shot von Hand",emergency:"Notfall-Shot",flush:"Sp\xFCl-Shot"},temp_short:"Temperatur",rh_short:"Feuchte",both_off:"beides daneben",runoff_target:"Ziel {lo}\u2013{hi} % vom Substrat",substrate_target:"Ziel {lo}\u2013{hi}, aus der Zulauf-EC",dli_today:"DLI heute",dli_forecast:"Prognose {v}",light_left:"noch {d} Licht",drain_today:"heute {v} % der Shot-Menge",rate:"Rate",tank_low:"fast leer",tank_empty:"leer",per_pot:"pro Topf",runoff_day:"Abfluss",auto_irrigation_hint:"Plant jeden Shot nach dem Topfgewicht.",irrigation_enabled_hint:"Aus = Not-Aus. Dann l\xE4uft kein Shot, auch keiner von Hand.",plant:"Pflanze",measured_on:"Datum",times_feed:"zum Zulauf",aged:"stand im Untersetzer",runoff_ec_target:"Ziel Abfluss-EC",runoff_targets:"Ziel: {r} \xD7 Zulauf-EC, pH {p}",ph_delta_sub:"Deutlich unter 0 = Wurzelzone zu nass",days_no_runoff_sub:"H\xF6chstens 1\u20132 Tage",climate_switch:"Ger\xE4te automatisch schalten",climate_blueprint:"Nicht zusammen mit dem Blueprint \u201EVPD climate control\u201C betreiben.",climate_waiting:"{what} wartet",climate_same:"Tag und Nacht {d}",climate_mode_auto:"Automatik",lvpd_note:"Nur zur Info, geregelt wird nach Luft-VPD",co2_note:"Ziel {lo}\u2013{hi} gilt nur mit CO\u2082-Zufuhr",sensor_silent:"Sensor liefert keinen Wert",no_power:"Kein Strommesser zugeordnet",no_power_hint:"Zuordnen unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow \u2192 Konfigurieren \u2192 Strommesser.",after_harvest:"Wird nach der Ernte berechnet",par_mapped:"Ein PAR-Sensor ist zugeordnet, PPFD kommt von dort.",zero_off:"0 = nicht verwendet",report_soon:"Geplant, noch nicht gebaut: ein Tagesbericht mit einer Karte pro Tag."},Un={loading:"Loading\u2026",no_grow:"No grow configured. Add one under Settings \u2192 Devices & services \u2192 Precision Grow.",error:"Could not load grows",saved:"Saved",save_failed:"Saving failed",save:"Save",day:"Day",day_in_phase:"day in phase",tabs:{overview:"Overview",irrigation:"Irrigation",rootzone:"Root zone",climate:"Climate",nutrients:"Nutrients",log:"Grow log",reports:"Reports",settings:"Settings"},ui:Wn,climate:"Climate",light:"Light",irrigation:"Irrigation",temperature:"Temperature",humidity:"Humidity",vpd:"VPD",lvpd:"Leaf VPD",dli:"DLI",brightness:"Brightness",weight:"Pot weight",dryback:"Dryback",shots_today:"Shots today",p_phase:"Day phase",water_temp:"Water temp",level:"Level",target:"target",chart_climate:"Climate 24 h",alerts:"Alerts",no_alerts:"No alerts",irrigation_locked:"Irrigation locked",irrigation_enabled:"Pump released",auto_irrigation:"Automatic irrigation",steering:"Steering",steering_mode:"Steering mode",steering_status:"Steering status",p3_dryback:"Night dryback (P3)",runoff_today:"Runoff today",next_shot:"Next shot",last_shot_planned:"Planned last shot",flow_learned:"Flow per pot",modes:{vegetative:"Vegetative",generative:"Generative",mixed:"EC veg. / dryback gen."},steering_states:{ok:"OK",peak_missed:"Pot not refilled",pot_off:"Paused: pot not on the scale",shot_missing:"Shot does not arrive",drain_blocked:"Check the drain",plant_work:"Plant work: paused",backup:"Backup mode",wilting:"Wilting risk",substrate_wet:"Substrate still wet",first_dryback:"First dryback",saturated:"Pot saturated",needs_calibration:"Calibrate FC + dry weight",inactive_phase:"Inactive in this phase",no_weight:"No weight sensor"},no_data:"No data",feed:"Feed",ec:"EC",ph:"pH",last_runoff:"Last runoff",target_ec:"Target EC",log_runoff:"Log runoff",runoff_ec:"Runoff EC (mS/cm)",runoff_ph:"Runoff pH",volume_ml:"Volume (mL)",ppm:"PPM",note:"Note",chart_feed:"Feed EC / pH 7 days",recommendations:{increase_ec:"Increase EC",keep_ec:"Keep EC",reduce_ec:"Reduce EC",flush:"Flush",check_roots:"Check roots"},mix_title:"Nutrient calculator (Ironhead)",mix_volume:"Litres to refill",mix_calculate:"Calculate",mix_stage:"Stage",mix_stages:{veg:"Veg",bloom:"Bloom",final_flush:"Final flush",seedling:"Seedling (CalMag only)"},mix_reasons:{hold:"hold last feed EC",raise:"raised by 0.2 (2 runoff logs)",lower:"lowered by 0.2 (2 runoff logs)",wait_second_log:"change waits for a 2nd runoff log",recipe:"recipe dose",final_flush:"final flush",seedling:"seedling, CalMag only",input:"entered",no_feed:"no feed"},mix_expected_ec:"Expected EC",mix_estimate:"Estimate: {v} mS/cm per mL/L",mix_dose:"dose",mix_amount:"Amount",mix_order:"Mixing order",mix_water:"Tap water",tap_ec:"Tap water EC",tap_hardness:"Tap hardness",tap_hardness_hint:"\xB0dH from your water supplier, 0 = unknown (full CalMag)",final_flush_days:"Final flush",mix_items:{calmag:"CalMag into the water first",micro:"Micro, stir",bloom:"Bloom, stir (never mix concentrates directly)",stir:"Stir the whole tank",measure_ec:"Measure EC",adjust_ph:"Adjust pH last to {low}\u2013{high}",check_ec:"Check EC again after the pH adjustment",tap_ec_high:"Tap EC {tap_ec} is high: little room for nutrients, consider mixing in RO water",target_unreachable:"Target EC needs {raw_pct} % dose: clamped to {dose_pct} %",dose_clamped:"Target EC needs only {raw_pct} % dose: clamped to {dose_pct} %",final_flush_ec_high:"Expected EC {expected_ec} above the final flush band 0\u20131 mS",hardness_unknown:"Tap hardness unknown: CalMag at full dose",hard_water_ca_mg:"Very hard water (~{ca_mg_l} mg/L Ca): no CalMag; watch Mg (Ca:Mg), add Mg only on symptoms",micro_hard_water:"Above ~70 mg/L Ca the 'Micro Hard Water' variant is meant (dealer info, unverified)",final_flush:"Final flush: no Micro/Bloom, CalMag by tap hardness only, feed EC 0\u20131 mS (Athena)",seedling:"Seedling: no Micro/Bloom yet, CalMag by tap hardness only",flush_rule:"Flush (CCI): 20\u201330 % runoff of the substrate volume with a solution about 0.5 mS below the feed EC",flush_not_water:"Not plain water: coco binds Ca/Mg, so CalMag stays in",flush_ph:"pH {low}\u2013{high}"},flush_title:"Flush",flush_recommended:"Flush recommended",flush_reasons:{ec_ratio_high:"runoff EC ratio far above the band on 2 logs",ph_lockout:"runoff pH outside 5.3\u20136.8 on 2 logs"},flush_status:"Status",flush_states:{idle:"Idle",running:"Running",complete:"Complete",stopped:"Stopped",saucer_full:"Saucer full",lights_off:"Ended: lights off",locked:"Ended: irrigation locked",max_shots:"Ended: shot limit"},flush_runoff:"Runoff per pot",flush_shots:"shots",flush_start:"Start flush",flush_start_q:"Saucers emptied? Start",flush_stop:"Stop flush",flush_recipe:"Flush solution",flush_runoff_target:"Runoff target",saucer_volume:"Saucer volume per pot",cost_today:"Energy per day (avg.)",cost_total:"Energy cost, total",kwh_total:"Energy used",cost_per_gram:"Cost per gram",extras:"Extra costs",kwh_per_device:"Energy per device",chart_cost:"Energy cost, summed up",log_cost:"Log extra cost",amount:"Amount (\u20AC)",recent_costs:"Recent extra costs",harvest:"Harvest",wet_g:"Wet weight (g)",dry_g:"Dry weight (g)",extra_cost:"Extra costs (\u20AC)",drying_loss:"Drying loss",settings_light:"Light",lights_on:"Lights on",photoperiod:"Photoperiod veg",flower_photoperiod:"Photoperiod flower",ppfd_calibration:"PPFD estimate (without PAR sensor)",ppfd_at_full:"PPFD at 100 %",ppfd_ref_distance:"Distance at that measurement",light_distance:"Current lamp distance",ppfd_manual:"PPFD manual",ppfd_hint:"Measure PPFD once at 100 % brightness and note the distance; the panel estimates PPFD from brightness and distance.",settings_phase:"Phase",phase:"Phase",phase_now:"Current phase",apply:"Apply",confirm_phase:"Really change phase?",advance_phase:"Next phase",confirm_advance:"Really next phase?",flower_switch:"12/12 switch",flower_switch_due:"Switch to 12/12 possible (a few more days at 18 h are fine)",confirm_flower:"Switch to 12/12",confirm_flower_q:"Really switch to 12/12?",postpone_flower:"Postpone",postpone_days:"Postpone by",settings_calibration:"Calibration",cal_reservoir:"Reservoir",cal_res_hint:"Save once with an empty and once with a full tank. The distance measured right now is stored.",res_empty:"Empty",res_full:"Full",measured_now:"Measured now",stored:"stored",cal_pot:"Pot weight",cal_pot_hint:"Dry weight: press once with dry substrate, before planting. Full pot detection measures the field capacity by itself. Without it, press field capacity after a full irrigation once runoff stops.",cal_fc:"Field capacity",cal_dry:"Dry weight",reset_dryback:"Reset dryback",leaf_offset:"Leaf cooler than air by",leaf_hint:"Air minus leaf temperature (IR thermometer), for the leaf VPD.",settings_safety:"Irrigation safety",max_shot_seconds:"Max shot duration",max_shots_per_day:"Max shots per day",max_daily_runtime:"Max pump runtime per day",max_saturation:"Max saturation",dripper_flow:"Flow per pot",dripper_flow_hint:"Measure with a measuring cup: run the pump for 60 s and enter the mL collected from one pot. Used to compute the drain per shot.",drain_last:"Runoff last shot",safety_hint:"Hard limits enforced by the integration, independent of automations. 0 = unlimited where allowed.",settings_grow:"Grow data",container_size:"Container size",tank_volume:"Reservoir volume",power_price:"Power price",settings_tools:"Tools",test_setup:"Test setup",confirm_test_setup:"Really test? Devices switch on briefly",test_pump:"Test pump",confirm_test_pump:"Really run the pump?",no_pump:"No pump assigned",test_result:"Last test",export_csv:"Export CSV",archive_grow:"Archive grow",confirm_archive:"Really archive?",mute_alerts:"Mute alerts (1 h)",phase_timeline:"Phase timeline",flower_day:"Flower day",in_days:"in {n} days",today:"today",diary:"Diary",diary_today:"Today's entry",comment:"Comment",image:"Image (path or URL)",no_entries:"No diary entries yet",since:"since",training:{lollipopping:"Lollipopping",defoliation_1:"Defoliation 1",defoliation_2:"Defoliation 2",flush:"Flush",harvest_check:"Harvest check"},phases:{seedling:"Seedling",clone:"Clone",veg:"Veg",stretch:"Stretch",bulk:"Bulk",ripen:"Ripen",drying:"Drying"},climate_states:{off:"Off",ok:"OK",heating:"Heating",cooling:"Cooling",venting:"Venting",dehumidifying:"Dehumidifying",humidifying:"Humidifying",night_cooling:"Cooling down for the night",too_warm_no_cooling:"Too warm, no cooling device",too_cold_no_heater:"Too cold, no heater",too_humid_no_device:"Too humid, no device",too_dry_no_device:"Too dry, no humidifier",humidifier_tank_empty:"Humidifier tank empty",water_less:"VPD low: water less",sensor_error:"Sensor error"},climate_device_names:{heater:"Heater",cooler:"Cooler",humidifier:"Humidifier",dehumidifier:"Dehumidifier",exhaust:"Exhaust",humidifier_fan:"Humidifier fan"},climate_reasons:{too_cold:"too cold",heater_boost:"heater target raised (VPD low)",too_warm:"too warm",in_band:"in target",too_humid:"too humid",vpd_low:"VPD low",too_dry:"too dry",vpd_high:"VPD high",tank_empty:"tank empty",dehumidifier_on:"dehumidifier running",lockout:"lock after dehumidifier",humidifier_on:"humidifier still on",min_off:"minimum pause",min_on:"minimum run time",unavailable:"unavailable",sensor_error:"sensor error",min_duty:"minimum air exchange",idle:"idle",run_on:"run-on",humidifier_on_fan:"with humidifier"},alert_text:{vpd_high:"VPD too high",vpd_low:"VPD too low",dli_high:"DLI too high",dli_low:"DLI too low",co2_high:"CO\u2082 too high",co2_low:"CO\u2082 too low",dryback_high:"Night dryback (P3) too high",dryback_low:"Night dryback (P3) too low",reservoir_low:"Reservoir low",reservoir_critical:"Reservoir critically low",irrigation_locked:"Irrigation locked ({reasons})",wilting:"Wilting risk: emergency shot",substrate_wet:"Substrate still wet: P1 delayed",no_runoff:"No runoff for {days} days",root_zone_wet:"Runoff pH below feed pH: root zone too wet",steering_needs_calibration:"Automatic irrigation needs calibration",peak_missed:"Pot not refilled: {ml} mL short",pot_off:"Irrigation paused: {pot} not on the scale",plant_work:"Plant work: irrigation paused",scale_missing:"No reading from the scale of {pot}",backup_mode:"Backup mode: 70 % of yesterday's shots, no scale",bucket_high:"Runoff bucket about {pct} % full",bucket_full:"Runoff bucket full: irrigation stopped",shot_missing:"No water arrives at {pot}",drain_blocked:"{pot} heavier than possible: runoff stays on the scale",pots_apart_thirst:"{pot} is thirstier than {other} ({points} points)",pots_apart_dripper:"{pot} gets less water than {other} ({points} points)",calibration_high:"Check calibration: {pot} holds {ml} mL water in a {size} mL pot",calibration_low:"Check calibration: {pot} holds only {ml} mL water in a {size} mL pot",calibration_reversed:"Check calibration: {pot} is heavier dry than wet",flower_switch_due:"Switch to 12/12 possible",short_day_detected:"12/12 detected ({hours} h) \u2013 flowering started? Confirm the switch",phase_switch_due:"Phase switch due: {phase} \u2192 {to}",climate_too_warm_no_cooling:"Too warm, no cooling device",climate_too_cold_no_heater:"Too cold, no heater",climate_too_humid_no_device:"Too humid, no dehumidifier or exhaust",climate_too_dry_no_device:"Too dry, no humidifier",climate_humidifier_tank_empty:"Humidifier tank empty",climate_water_less:"VPD low: watering a little less",climate_sensor_error:"Climate automation: temperature/humidity sensor unavailable"},lock_reasons:{kill_switch:"switched off",pot_off:"pot not on the scale",plant_work:"plant work",bucket_full:"runoff bucket full",daily_shot_cap:"daily shot limit",daily_runtime_cap:"daily runtime limit",pot_saturated:"pot saturated",substrate_saturated:"substrate saturated",reservoir_critical:"reservoir empty",reservoir_empty:"tank empty (float switch)",reservoir_sensor_unavailable:"tank float switch unavailable"},days:"days",one_day:"1 day",save_empty:"Save as empty",save_full:"Save as full",save_fc:"Pot is full",save_dry:"Save as dry weight",flush_need:"Needed",flush_need_value:"about {l} L for {n} plants",flush_mix:"Mix",test_states:{pass:"Passed",warning:"Warning",fail:"Failed",running:"Running"},events:{climate_on:"Climate automation on",climate_off:"Climate automation off",climate_mode:"Climate: {from} \u2192 {to}",phase_auto:"Phase switched automatically: {from} \u2192 {to}",flush_started:"Flush started, target {ml} mL runoff per pot",flush_ended:"Flush ended ({status}): {shots} shots, runoff {ml} mL",transplanted:"Transplanted: first dryback 50 % before P1",runoff:"Runoff {plant}: EC {ec}, pH {ph}",tank_fill:"Tank fill {l} L: EC {ec}, pH {ph}",plant_cut:"{pot}: about {g} g lighter after plant work"}},jn={loading:"Lade\u2026",no_grow:"Kein Grow eingerichtet. Unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow hinzuf\xFCgen.",error:"Grows konnten nicht geladen werden",saved:"Gespeichert",save_failed:"Speichern fehlgeschlagen",save:"Speichern",day:"Tag",day_in_phase:"Tag in der Phase",tabs:{overview:"\xDCbersicht",irrigation:"Bew\xE4sserung",rootzone:"Wurzelzone",climate:"Klima",nutrients:"N\xE4hrstoffe",log:"Grow-Log",reports:"Berichte",settings:"Einstellungen"},ui:Vn,climate:"Klima",light:"Licht",irrigation:"Bew\xE4sserung",temperature:"Temperatur",humidity:"Luftfeuchte",vpd:"VPD",lvpd:"Blatt-VPD",dli:"DLI",brightness:"Helligkeit",weight:"Topfgewicht",dryback:"Dryback",shots_today:"Shots heute",p_phase:"Tagesphase",water_temp:"Wasser",level:"F\xFCllstand",target:"Ziel",chart_climate:"Klima 24 h",alerts:"Warnungen",no_alerts:"Keine Warnungen",irrigation_locked:"Bew\xE4sserung gesperrt",irrigation_enabled:"Pumpe freigegeben",auto_irrigation:"Automatische Bew\xE4sserung",steering:"Steuerung",steering_mode:"Steuerungsart",steering_status:"Steuerungsstatus",p3_dryback:"Nacht-Dryback (P3)",runoff_today:"Abfluss heute",next_shot:"N\xE4chster Shot",last_shot_planned:"Geplanter letzter Shot",flow_learned:"Durchfluss pro Topf",modes:{vegetative:"Vegetativ",generative:"Generativ",mixed:"EC veg. / Dryback gen."},steering_states:{ok:"OK",peak_missed:"Topf nicht voll",pot_off:"Pausiert: Topf nicht auf der Waage",shot_missing:"Shot kommt nicht an",drain_blocked:"Ablauf pr\xFCfen",plant_work:"Pflanzenarbeit: pausiert",backup:"Notbetrieb",wilting:"Welkegefahr",substrate_wet:"Substrat noch nass",first_dryback:"Erster Dryback",saturated:"Topf ges\xE4ttigt",needs_calibration:"FC + Trockengewicht kalibrieren",inactive_phase:"In dieser Phase inaktiv",no_weight:"Kein Gewichtssensor"},no_data:"Keine Daten",feed:"N\xE4hrl\xF6sung",ec:"EC",ph:"pH",last_runoff:"Letzter Abfluss",target_ec:"Ziel-EC",log_runoff:"Abfluss erfassen",runoff_ec:"Abfluss-EC (mS/cm)",runoff_ph:"Abfluss-pH",volume_ml:"Menge (mL)",ppm:"PPM",note:"Notiz",chart_feed:"EC / pH N\xE4hrl\xF6sung 7 Tage",recommendations:{increase_ec:"EC erh\xF6hen",keep_ec:"EC beibehalten",reduce_ec:"EC senken",flush:"Sp\xFClen",check_roots:"Wurzeln pr\xFCfen"},mix_title:"N\xE4hrstoffrechner (Ironhead)",mix_volume:"Liter zum Nachf\xFCllen",mix_calculate:"Berechnen",mix_stage:"Stufe",mix_stages:{veg:"Wachstum",bloom:"Bl\xFCte",final_flush:"Endsp\xFClung",seedling:"S\xE4mling (nur CalMag)"},mix_reasons:{hold:"wie letzte Tankf\xFCllung",raise:"um 0,2 erh\xF6ht nach 2 Abfluss-Messungen",lower:"um 0,2 gesenkt nach 2 Abfluss-Messungen",wait_second_log:"\xC4nderung wartet auf die 2. Abfluss-Messung",recipe:"Rezeptdosis",final_flush:"Endsp\xFClung",seedling:"S\xE4mling, nur CalMag",input:"eingegeben",no_feed:"keine D\xFCngung"},mix_expected_ec:"Erwartete EC",mix_estimate:"Sch\xE4tzung: {v} mS/cm je mL/L",mix_dose:"Dosis",mix_amount:"Menge",mix_order:"Mischreihenfolge",mix_water:"Leitungswasser",tap_ec:"Leitungswasser-EC",tap_hardness:"Wasserh\xE4rte",tap_hardness_hint:"Laut Wasserversorger. 0 = unbekannt, dann volle CalMag-Dosis.",final_flush_days:"Endsp\xFClung",mix_items:{calmag:"Zuerst CalMag ins Wasser",micro:"Micro, umr\xFChren",bloom:"Bloom, umr\xFChren (Konzentrate nie direkt mischen)",stir:"Ganzen Tank umr\xFChren",measure_ec:"EC messen",adjust_ph:"pH zuletzt auf {low}\u2013{high} einstellen",check_ec:"EC nach dem pH-Einstellen nochmal pr\xFCfen",tap_ec_high:"Leitungswasser-EC {tap_ec} ist hoch: wenig Spielraum, ggf. Osmosewasser beimischen",target_unreachable:"Ziel-EC braucht {raw_pct} % Dosis: auf {dose_pct} % begrenzt",dose_clamped:"Ziel-EC braucht nur {raw_pct} % Dosis: auf {dose_pct} % begrenzt",final_flush_ec_high:"Erwartete EC {expected_ec} \xFCber dem Endsp\xFCl-Band 0\u20131 mS",hardness_unknown:"Wasserh\xE4rte unbekannt: CalMag in voller Dosis",hard_water_ca_mg:"Sehr hartes Wasser (~{ca_mg_l} mg/L Ca): kein CalMag; auf Mg achten (Ca:Mg), Mg nur bei Mangelsymptomen",micro_hard_water:"\xDCber ~70 mg/L Ca ist 'Micro Hard Water' gedacht (H\xE4ndlerangabe, nicht gepr\xFCft)",final_flush:"Endsp\xFClung: kein Micro/Bloom, CalMag nur nach Wasserh\xE4rte, Zulauf-EC 0\u20131 mS/cm (Athena)",seedling:"S\xE4mling: noch kein Micro/Bloom, CalMag nur nach Wasserh\xE4rte",flush_rule:"Sp\xFClen (CCI): 20\u201330 % Abfluss des Substratvolumens mit einer L\xF6sung ca. 0,5 mS/cm unter der Zulauf-EC",flush_not_water:"Kein reines Wasser: Coco bindet Ca/Mg, CalMag bleibt drin",flush_ph:"pH {low}\u2013{high}"},flush_title:"Sp\xFClen",flush_recommended:"Sp\xFClen empfohlen",flush_reasons:{ec_ratio_high:"Abfluss-EC bei 2 Messungen weit \xFCber dem Ziel",ph_lockout:"Abfluss-pH bei 2 Messungen au\xDFerhalb 5,3\u20136,8"},flush_status:"Status",flush_states:{idle:"Inaktiv",running:"L\xE4uft",complete:"Fertig",stopped:"Gestoppt",saucer_full:"Untersetzer voll",lights_off:"Beendet: Licht aus",locked:"Beendet: Bew\xE4sserung gesperrt",max_shots:"Beendet: Shot-Limit"},flush_runoff:"Abfluss pro Topf",flush_shots:"Shots",flush_start:"Sp\xFClung starten",flush_start_q:"Untersetzer geleert? Starten",flush_stop:"Sp\xFClung stoppen",flush_recipe:"Sp\xFCll\xF6sung",flush_runoff_target:"Abfluss-Ziel",saucer_volume:"Untersetzer-Volumen pro Topf",cost_today:"Strom pro Tag (\xD8)",cost_total:"Stromkosten gesamt",kwh_total:"Stromverbrauch",cost_per_gram:"Kosten pro Gramm",extras:"Sonstige Kosten",kwh_per_device:"Stromverbrauch pro Ger\xE4t",chart_cost:"Stromkosten, aufsummiert",log_cost:"Kosten erfassen",amount:"Betrag (\u20AC)",recent_costs:"Letzte Kosten",harvest:"Ernte",wet_g:"Nass (g)",dry_g:"Trocken (g)",extra_cost:"Sonstige Kosten (\u20AC)",drying_loss:"Trocknungsverlust",settings_light:"Licht",lights_on:"Licht an",photoperiod:"Photoperiode Wachstum",flower_photoperiod:"Photoperiode Bl\xFCte",ppfd_calibration:"PPFD-Sch\xE4tzung (ohne PAR-Sensor)",ppfd_at_full:"PPFD bei 100 %",ppfd_ref_distance:"Abstand bei dieser Messung",light_distance:"Aktueller Lampenabstand",ppfd_manual:"PPFD manuell",ppfd_hint:"Einmal PPFD bei 100 % Helligkeit messen und den Abstand notieren; daraus sch\xE4tzt die Integration PPFD aus Helligkeit und Abstand.",settings_phase:"Phase",phase:"Phase",phase_now:"Aktuelle Phase",apply:"\xDCbernehmen",confirm_phase:"Phase wirklich \xE4ndern?",advance_phase:"N\xE4chste Phase",confirm_advance:"Wirklich n\xE4chste Phase?",flower_switch:"Umstellung 12/12",flower_switch_due:"Wechsel auf 12/12 m\xF6glich (ein paar Tage mehr mit 18 h sind kein Problem)",confirm_flower:"Auf 12/12 umstellen",confirm_flower_q:"Wirklich auf 12/12?",postpone_flower:"Verschieben",postpone_days:"Verschieben um",settings_calibration:"Kalibrieren",cal_reservoir:"Tank",cal_res_hint:"Einmal bei leerem und einmal bei vollem Tank speichern. \xDCbernommen wird der gerade gemessene Abstand.",res_empty:"Leer",res_full:"Voll",measured_now:"Jetzt gemessen",stored:"gespeichert",cal_pot:"Topfgewicht",cal_pot_hint:"Trockengewicht: einmal bei trockenem Substrat speichern, vor dem Einpflanzen. Die Feldkapazit\xE4t misst die Topf-voll-Erkennung selbst. Ohne sie: nach einer vollen Bew\xE4sserung speichern, sobald unten nichts mehr herausl\xE4uft.",cal_fc:"Feldkapazit\xE4t",cal_dry:"Trockengewicht",reset_dryback:"Dryback zur\xFCcksetzen",leaf_offset:"Blatt k\xFChler als Luft um",leaf_hint:"Lufttemperatur minus Blatttemperatur, mit dem IR-Thermometer gemessen. F\xFCr den Blatt-VPD.",settings_safety:"Bew\xE4sserung \u2013 Sicherheit",max_shot_seconds:"Max. Shot-Dauer",max_shots_per_day:"Max. Shots pro Tag",max_daily_runtime:"Max. Pumpenlaufzeit pro Tag",max_saturation:"Max. S\xE4ttigung",dripper_flow:"Durchfluss pro Topf",dripper_flow_hint:"Mit einem Messbecher messen: Pumpe 60 s laufen lassen und die Menge (mL) eines Topfes eintragen. Grundlage f\xFCr den Abfluss pro Shot.",drain_last:"Abfluss letzter Shot",safety_hint:"Harte Grenzen der Integration, unabh\xE4ngig von Automationen. 0 = unbegrenzt, wo erlaubt.",settings_grow:"Grow-Daten",container_size:"Topfgr\xF6\xDFe",tank_volume:"Tankvolumen",power_price:"Strompreis",settings_tools:"Werkzeuge",test_setup:"Setup testen",confirm_test_setup:"Wirklich testen? Ger\xE4te schalten kurz",test_pump:"Pumpe testen",confirm_test_pump:"Pumpe wirklich starten?",no_pump:"Keine Pumpe zugeordnet",test_result:"Letzter Test",export_csv:"CSV exportieren",archive_grow:"Grow archivieren",confirm_archive:"Wirklich archivieren?",mute_alerts:"Warnungen 1 h stumm",phase_timeline:"Phasenverlauf",flower_day:"Bl\xFCtetag",in_days:"in {n} Tagen",today:"heute",diary:"Tagebuch",diary_today:"Eintrag f\xFCr heute",comment:"Kommentar",image:"Bild (Pfad oder URL)",no_entries:"Noch keine Tagebucheintr\xE4ge",since:"seit",training:{lollipopping:"Lollipopping",defoliation_1:"Entlauben 1",defoliation_2:"Entlauben 2",flush:"Sp\xFClen",harvest_check:"Erntecheck"},phases:{seedling:"S\xE4mling",clone:"Steckling",veg:"Wachstum",stretch:"Stretch",bulk:"Bl\xFCte",ripen:"Reife",drying:"Trocknung"},climate_states:{off:"Aus",ok:"OK",heating:"Heizt",cooling:"K\xFChlt",venting:"L\xFCftet",dehumidifying:"Entfeuchtet",humidifying:"Befeuchtet",night_cooling:"K\xFChlt f\xFCr die Nacht ab",too_warm_no_cooling:"Zu warm, keine K\xFChlung",too_cold_no_heater:"Zu kalt, keine Heizung",too_humid_no_device:"Zu feucht, kein Ger\xE4t",too_dry_no_device:"Zu trocken, kein Befeuchter",humidifier_tank_empty:"Befeuchter-Tank leer",water_less:"VPD niedrig: weniger gie\xDFen",sensor_error:"Sensorfehler"},climate_device_names:{heater:"Heizung",cooler:"K\xFChlung",humidifier:"Befeuchter",dehumidifier:"Entfeuchter",exhaust:"Abluft",humidifier_fan:"Befeuchter-L\xFCfter"},climate_reasons:{too_cold:"zu kalt",heater_boost:"Heizziel angehoben (VPD niedrig)",too_warm:"zu warm",in_band:"im Ziel",too_humid:"zu feucht",vpd_low:"VPD niedrig",too_dry:"zu trocken",vpd_high:"VPD hoch",tank_empty:"Tank leer",dehumidifier_on:"Entfeuchter l\xE4uft",lockout:"Sperre nach Entfeuchter",humidifier_on:"Befeuchter noch an",min_off:"Mindestpause",min_on:"Mindestlaufzeit",unavailable:"nicht erreichbar",sensor_error:"Sensorfehler",min_duty:"Mindest-Luftwechsel",idle:"Ruhe",run_on:"Nachlauf",humidifier_on_fan:"mit Befeuchter"},alert_text:{vpd_high:"VPD zu hoch",vpd_low:"VPD zu niedrig",dli_high:"DLI zu hoch",dli_low:"DLI zu niedrig",co2_high:"CO\u2082 zu hoch",co2_low:"CO\u2082 zu niedrig",dryback_high:"Nacht-Dryback (P3) zu hoch",dryback_low:"Nacht-Dryback (P3) zu niedrig",reservoir_low:"Tank fast leer",reservoir_critical:"Tank leer",irrigation_locked:"Bew\xE4sserung gesperrt ({reasons})",wilting:"Welkegefahr: Notshot",substrate_wet:"Substrat noch nass: P1 verschoben",no_runoff:"Seit {days} Tagen kein Abfluss",root_zone_wet:"Abfluss-pH unter Zulauf-pH: Wurzelzone zu nass",steering_needs_calibration:"Automatik braucht Kalibrierung",peak_missed:"Topf wird nicht voll: es fehlen {ml} mL",pot_off:"Bew\xE4sserung pausiert: {pot} nicht auf der Waage",plant_work:"Pflanzenarbeit: Bew\xE4sserung pausiert",scale_missing:"Keine Werte von der Waage {pot}",backup_mode:"Notbetrieb: 70 % der Shots von gestern, keine Waage",bucket_high:"Abflusseimer etwa {pct} % voll",bucket_full:"Abflusseimer voll: Bew\xE4sserung gestoppt",shot_missing:"Bei {pot} kommt kein Wasser an",drain_blocked:"{pot} schwerer als m\xF6glich: Abfluss bleibt auf der Waage",pots_apart_thirst:"{pot} hat mehr Durst als {other} ({points} Punkte)",pots_apart_dripper:"{pot} bekommt weniger Wasser als {other} ({points} Punkte)",calibration_high:"Kalibrierung pr\xFCfen: {pot} fasst laut Werten {ml} mL Wasser bei {size} mL Topfgr\xF6\xDFe",calibration_low:"Kalibrierung pr\xFCfen: {pot} fasst laut Werten nur {ml} mL Wasser bei {size} mL Topfgr\xF6\xDFe",calibration_reversed:"Kalibrierung pr\xFCfen: {pot} ist trocken schwerer als nass",flower_switch_due:"Wechsel auf 12/12 m\xF6glich",short_day_detected:"12/12 erkannt ({hours} h) \u2013 Bl\xFCte gestartet? Umstellung best\xE4tigen",phase_switch_due:"Phasenwechsel f\xE4llig: {phase} \u2192 {to}",climate_too_warm_no_cooling:"Zu warm, keine K\xFChlung",climate_too_cold_no_heater:"Zu kalt, keine Heizung",climate_too_humid_no_device:"Zu feucht, kein Entfeuchter und keine Abluft",climate_too_dry_no_device:"Zu trocken, kein Befeuchter",climate_humidifier_tank_empty:"Befeuchter-Tank leer",climate_water_less:"VPD niedrig: es wird etwas weniger gegossen",climate_sensor_error:"Klimaautomatik: Temperatur-/Feuchtesensor nicht erreichbar"},lock_reasons:{kill_switch:"ausgeschaltet",pot_off:"Topf nicht auf der Waage",plant_work:"Pflanzenarbeit",bucket_full:"Abflusseimer voll",daily_shot_cap:"Tageslimit Shots",daily_runtime_cap:"Tageslimit Laufzeit",pot_saturated:"Topf ges\xE4ttigt",substrate_saturated:"Substrat ges\xE4ttigt",reservoir_critical:"Tank leer",reservoir_empty:"Tank leer (Schwimmer)",reservoir_sensor_unavailable:"Tank-Schwimmer nicht erreichbar"},days:"Tage",one_day:"1 Tag",save_empty:"Als leer speichern",save_full:"Als voll speichern",save_fc:"Topf ist voll",save_dry:"Als Trockengewicht speichern",flush_need:"Bedarf",flush_need_value:"ca. {l} L f\xFCr {n} Pflanzen",flush_mix:"Mischung",test_states:{pass:"Bestanden",warning:"Warnung",fail:"Fehlgeschlagen",running:"L\xE4uft"},events:{climate_on:"Klimaautomatik an",climate_off:"Klimaautomatik aus",climate_mode:"Klima: {from} \u2192 {to}",phase_auto:"Phase automatisch gewechselt: {from} \u2192 {to}",flush_started:"Sp\xFClung gestartet, Ziel {ml} mL Abfluss pro Topf",flush_ended:"Sp\xFClung beendet ({status}): {shots} Shots, Abfluss {ml} mL",transplanted:"Umgetopft: erster Dryback 50 % vor P1",runoff:"Abfluss {plant}: EC {ec}, pH {ph}",tank_fill:"Tankf\xFCllung {l} L: EC {ec}, pH {ph}",plant_cut:"{pot}: nach der Pflanzenarbeit etwa {g} g leichter"}};function Oe(e){return(e||"en").split("-")[0]==="de"?jn:Un}function y(e,t){return e.replace(/\{(\w+)\}/g,(n,r)=>String(t[r]??""))}function Ie(e,t){let n=t.key?e.alert_text[t.key]:void 0;if(!n)return t.message;let r=t.params??{};return y(n,{reasons:(r.reasons??[]).map(s=>e.lock_reasons[s]??s).join(", "),phase:e.phases[r.phase]??r.phase??"",to:r.to?e.phases[r.to]??r.to:"\u2013",days:r.days!=null?String(r.days):"",hours:r.hours!=null?String(r.hours):"",pot:r.pot??"",ml:r.ml!=null?String(r.ml):"",size:r.size!=null?String(r.size):"",other:r.other??"",points:r.points!=null?String(r.points):"",pct:r.pct!=null?String(r.pct):""})}var Q=3600*1e3,O=24*Q,T={s1:"var(--pg-s1)",s2:"var(--pg-s2)",s3:"var(--pg-s3)",s4:"var(--pg-s4)",s5:"var(--pg-s5)",s6:"var(--pg-s6)"},ee=[T.s2,T.s3,T.s4,T.s5];function J(e){if(!e)return null;let t=Date.parse(e);return isNaN(t)?null:t}function xt(e,t=Date.now()){let n=J(e?.lights_on),r=J(e?.lights_off);if(!e||n===null||r===null||r<=n)return null;let s=e.phase_times??{},i=e.phase??"P3",a=J(s.P1)??J(e.first_shot_at)??(i==="P0"?Math.max(t,n+Q):n+Q),o=J(s.P2)??(i==="P1"?Math.max(t,a+Q):a+2*Q),l=J(s.P3)??J(e.planned_last_shot_at)??r-2*Q;return a<n&&(a=n+Q),a=Math.min(Math.max(a,n),r),o=Math.min(Math.max(o,a),r),l=Math.min(Math.max(l,o),r),{on:n,off:r,phases:[["P0",n,a],["P1",a,o],["P2",o,l],["P3",l,r]].filter(([,p,h])=>h>p).map(([p,h,g])=>({phase:p,start:h,end:g,future:h>t}))}}function Kn(e,t,n){let r=`pot${t+1}_weight`;return n&&e.grow.entities[r]?r:"weight"}function We(e){let t=["weight"],n=e.grow.pots?.length??0;if(n>1)for(let r=1;r<=n;r++)t.push(`pot${r}_weight`);return t}function Nt(e,t=0,n=240,r=!1){let i=e.t.ui,a=Date.now(),o=a-O,l=Kn(e,t,r),u=e.points(l),p=u.filter(([f])=>f>=o),h=u.filter(([f])=>f<o&&f>=o-O).map(([f,w])=>[f+O,w]),g=e.grow.pots?.[t],_=g?.field_capacity??(t===0?e.grow.calibration?.field_capacity??null:null),b=g?.dry_weight??(t===0?e.grow.calibration?.dry_weight??null:null),v=e.grow.history?.pot_targets?.[t],D=v?.w_peak_target??v?.w_peak??_,A=e.band("dryback_p3"),P=[{label:i.today,color:T.s1,points:p,kind:"line"}];h.length&&P.push({label:i.yesterday,color:T.s1,points:h,dashed:!0});let z=[],L=[];if(_!=null&&z.push({y:_,label:i.fc}),v?.w_peak_target!=null&&_!=null&&Math.abs(v.w_peak_target-_)>(b!=null?(_-b)*.06:5)&&z.push({y:v.w_peak_target,label:i.peak_target}),D!=null&&b!=null&&D>b&&A){let f=C=>D-(D-b)*(C/100);L.push({label:`${i.dryback_target} ${e.number(A[0],0)}\u2013${e.number(A[1],0)} %`,points:[[o,f(A[1]),f(A[0])],[a,f(A[1]),f(A[0])]]});let w=g?.wilt_weight??f(A[1]+10);z.push({y:w,label:g?.wilt_weight?i.wilt:i.wilt_derived,tone:"critical"})}else g?.wilt_weight&&z.push({y:g.wilt_weight,label:i.wilt,tone:"critical"});let $=[],M=xt(e.grow.history?.day,a);if(M){$.push({start:M.off-O,end:M.on,label:i.night,shade:3}),$.push({start:M.on-O,end:M.off-O,label:i.dryback_day,shade:0});for(let f of M.phases)$.push({start:f.start,end:f.end,label:f.phase,title:i.p_desc[f.phase],shade:f.phase==="P1"?1:0});$.push({start:M.off,end:M.on+O,label:i.night,shade:3})}let m=(e.grow.history?.shots??[]).map(f=>({t:Date.parse(f.ts),label:`${i.shot_kinds[f.kind]??i.shot} ${e.number(f.ml,0)} mL`}));return d`<pg-plot .series=${P} .areas=${L} .rules=${z} .spans=${$} .markers=${m}
    .start=${o} .end=${a} .height=${n} unit="g" .decimals=${0} .lang=${e.lang}
    no-data=${e.has(l)?i.missing_history:i.missing_sensor}></pg-plot>`}function Ve(e){return new Date(`${e}T00:00:00`).getTime()}function Ue(e){let t=e.t.ui,n=(e.grow.history?.nights??[]).filter(o=>o.dryback!=null),r=e.band("dryback_p3");if(!n.length)return d`<div class="empty">${t.missing_nights}</div>`;let s=n.map(o=>[Ve(o.date),o.dryback]),i=Math.min(s[0][0],Date.now()-14*O),a=s[s.length-1][0]+O;return d`<pg-plot days zero .series=${[{label:e.t.p3_dryback,color:T.s1,points:s,kind:"bars",inBand:o=>!r||o>=r[0]&&o<=r[1]}]} .areas=${r?[{label:e.t.ui.dryback_target,points:[[i,r[0],r[1]],[a,r[0],r[1]]]}]:[]}
    .start=${i} .end=${a} .height=${180} unit="%" .decimals=${1} .lang=${e.lang}></pg-plot>`}function je(e){let t=e.t.ui,n=(e.grow.history?.runoff_days??[]).filter(o=>o.pct!=null),r=e.band("runoff_pct");if(!n.length)return d`<div class="empty">${t.missing_runoff_days}</div>`;let s=n.map(o=>[Ve(o.date),o.pct]),i=Math.min(s[0][0],Date.now()-14*O),a=s[s.length-1][0]+O;return d`<pg-plot days zero .series=${[{label:t.runoff_day,color:T.s1,points:s,kind:"bars",inBand:o=>!r||o>=r[0]&&o<=r[1]}]} .areas=${r?[{label:e.t.target,points:[[i,r[0],r[1]],[a,r[0],r[1]]]}]:[]}
    .start=${i} .end=${a} .height=${170} unit="%" .decimals=${1} .lang=${e.lang}></pg-plot>`}var H={l:40,r:12,t:10,b:30};function Ke(e){return .6108*Math.exp(17.27*e/(e+237.3))}function Gn(e,t){return Ke(e)*(1-t/100)}function Zn(e,t){return 100*(1-t/Ke(e))}var kt=class extends R{constructor(){super(...arguments);this.band=null;this.tempBand=null;this.current=null;this.trail=[];this.labels={zone:"Target",humid:"too humid",dry:"too dry",now:"Now",trail:"24 h"};this.lang="en";this._w=0}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(n=>{let r=Math.round(n[0].contentRect.width);r&&r!==this._w&&(this._w=r)}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}render(){let n=this._w||400,r=Math.round(Math.min(320,Math.max(220,n*.62))),s=n-H.l-H.r,i=r-H.t-H.b,a=[...this.trail.map(m=>m[0]),...this.current?[this.current.t]:[],...this.tempBand??[]],o=Math.floor(Math.min(18,...a)-1),l=Math.ceil(Math.max(32,...a)+1),u=30,p=90,h=m=>H.l+(m-o)/(l-o)*s,g=m=>H.t+i-(Math.min(p,Math.max(u,m))-u)/(p-u)*i,_=40,b=m=>Array.from({length:_+1},(f,w)=>{let C=o+(l-o)*w/_;return[h(C),g(Zn(C,m))]}),v=m=>m.map(([f,w])=>`${f.toFixed(1)},${w.toFixed(1)}`).join(" "),D=c,A=c,P=c;if(this.band){let m=b(this.band[0]),f=b(this.band[1]);D=x`<polygon class="zone" points=${v([...m,...[...f].reverse()])}></polygon>
        <polyline class="iso" points=${v(m)}></polyline><polyline class="iso" points=${v(f)}></polyline>`,A=x`<polygon class="humid" points=${v([...m,[h(l),g(p)],[h(o),g(p)]])}></polygon>`,P=x`<polygon class="dry" points=${v([...f,[h(l),g(u)],[h(o),g(u)]])}></polygon>`}let z=[];for(let m=Math.ceil(o/2)*2;m<=l;m+=n<420?4:2)z.push(m);let L=[30,45,60,75,90],$=this.current,M=$?Gn($.t,$.rh):null;return d`
      <svg width=${n} height=${r} viewBox="0 0 ${n} ${r}" role="img"
        aria-label=${$?`${this.labels.now}: ${$.t} \xB0C, ${$.rh} %, VPD ${M?.toFixed(2)} kPa`:this.labels.zone}>
        ${A}${P}${D}
        ${this.tempBand?x`<rect class="tband" x=${h(this.tempBand[0])} y=${H.t}
          width=${Math.max(0,h(this.tempBand[1])-h(this.tempBand[0]))} height=${i}></rect>`:c}
        ${L.map(m=>x`<line class="grid" x1=${H.l} x2=${H.l+s} y1=${g(m)} y2=${g(m)}></line>
          <text class="tick" x=${H.l-6} y=${g(m)+4} text-anchor="end">${m} %</text>`)}
        ${z.map(m=>x`<text class="tick" x=${h(m)} y=${r-12} text-anchor="middle">${m}°</text>`)}
        ${this.band?x`
          <text class="region" x=${H.l+8} y=${H.t+16}>${this.labels.humid}</text>
          <text class="region" x=${H.l+s-8} y=${H.t+i-8} text-anchor="end">${this.labels.dry}</text>`:c}
        ${this.trail.length>1?x`<polyline class="trail" points=${v(this.trail.map(([m,f])=>[h(m),g(f)]))}></polyline>`:c}
        ${$?x`<circle class="now-ring" cx=${h($.t)} cy=${g($.rh)} r="9"></circle>
          <circle class="now" cx=${h($.t)} cy=${g($.rh)} r="5"></circle>`:c}
      </svg>
      <div class="legend">
        ${this.band?d`<span><i class="sw zone"></i>${this.labels.zone} ${this._kpa(this.band[0])}–${this._kpa(this.band[1])} kPa</span>`:c}
        <span><i class="sw trail"></i>${this.labels.trail}</span>
        ${$?d`<span><i class="sw now"></i>${this.labels.now}
          <b>${$.t.toLocaleString(this.lang,{maximumFractionDigits:1})} °C · ${Math.round($.rh)} % ·
          ${this._kpa(M)} kPa</b></span>`:c}
      </div>`}_kpa(n){return n.toLocaleString(this.lang,{minimumFractionDigits:2,maximumFractionDigits:2})}};kt.properties={band:{attribute:!1},tempBand:{attribute:!1},current:{attribute:!1},trail:{attribute:!1},labels:{attribute:!1},lang:{type:String},_w:{state:!0}},kt.styles=N`
    :host { display: block; min-width: 0; }
    svg { display: block; font-family: inherit; }
    .zone { fill: var(--pg-good-area); }
    .iso { fill: none; stroke: var(--success-color, #43a047); stroke-width: 1; opacity: 0.6; }
    .humid { fill: var(--pg-s1); opacity: var(--pg-region-opacity, 0.08); }
    .dry { fill: var(--pg-s2); opacity: var(--pg-region-opacity, 0.08); }
    .tband { fill: none; stroke: var(--secondary-text-color); stroke-dasharray: 4 3; stroke-width: 1; opacity: 0.6; }
    .grid { stroke: var(--divider-color); stroke-width: 1; }
    .tick { font-size: 11px; fill: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .region { font-size: 11px; fill: var(--secondary-text-color); font-style: italic; }
    .trail { fill: none; stroke: var(--primary-text-color); stroke-width: 1.5; opacity: 0.35; stroke-linejoin: round; }
    .now { fill: var(--primary-color); stroke: var(--card-background-color, #fff); stroke-width: 2; }
    .now-ring { fill: none; stroke: var(--primary-color); stroke-width: 1.5; opacity: 0.4; }
    .legend { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 12px; color: var(--secondary-text-color); margin-top: 4px; }
    .legend b { color: var(--primary-text-color); font-weight: 500; font-variant-numeric: tabular-nums; margin-left: 4px; }
    .sw { display: inline-block; vertical-align: middle; margin-right: 6px; }
    .sw.zone { width: 12px; height: 10px; border-radius: 2px; background: var(--pg-good-area); }
    .sw.trail { width: 16px; border-top: 1.5px solid var(--primary-text-color); opacity: 0.5; }
    .sw.now { width: 8px; height: 8px; border-radius: 50%; background: var(--primary-color); }
  `;customElements.get("pg-vpd-map")||customElements.define("pg-vpd-map",kt);function at(e,t){let n=Date.now(),r=n-t*3600*1e3,s=Math.min(...e.map(i=>i.points[0]?.[0]??1/0));return[isFinite(s)?Math.max(r,s):r,n]}function tt(e){return async t=>{t.preventDefault();let n=t.target,r=n.querySelector("button[type=submit]");r&&(r.disabled=!0);try{await e(n)&&n.reset()}finally{r&&(r.disabled=!1)}}}var qn=5e3,St=class extends R{constructor(){super(...arguments);this.label="";this.confirmLabel="";this.disabled=!1;this._armed=!1}disconnectedCallback(){super.disconnectedCallback(),this._timer&&window.clearTimeout(this._timer)}_click(){if(!this.disabled){if(!this._armed){this._armed=!0,this._timer=window.setTimeout(()=>this._armed=!1,qn);return}this._timer&&window.clearTimeout(this._timer),this._armed=!1,this.dispatchEvent(new CustomEvent("confirmed",{bubbles:!0,composed:!0}))}}render(){return d`<button class=${this._armed?"armed":""} ?disabled=${this.disabled}
      @click=${this._click}>${this._armed?this.confirmLabel:this.label}</button>`}};St.properties={label:{type:String},confirmLabel:{type:String,attribute:"confirm-label"},disabled:{type:Boolean},_armed:{state:!0}},St.styles=N`
    button { font: inherit; font-size: 14px; font-weight: 500; cursor: pointer; padding: 7px 14px; border-radius: 8px;
      border: 1px solid var(--divider-color); background: var(--card-background-color);
      color: var(--primary-color); white-space: nowrap; }
    button:hover { background: color-mix(in srgb, var(--primary-color) 8%, var(--card-background-color)); }
    button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    button.armed { background: var(--error-color, #db4437); border-color: var(--error-color, #db4437); color: #fff; }
    button:disabled { opacity: 0.5; cursor: default; }
  `;customElements.get("pg-confirm-button")||customElements.define("pg-confirm-button",St);var Ge={critical:0,warning:1,info:2};function Bt(e,t){return e.state(t)?.state==="on"}function et(e,t,n){return d`<button class="action" @click=${()=>e.goTab(t)}>${n}</button>`}function Yn(e){let n=e.state("mix_micro_ml")?.attributes;if(n?.volume_l)return y(e.t.ui.todo_refill_mix,{l:e.number(n.volume_l,1),c:e.number(e.num("mix_calmag_ml")??0,1),m:e.number(e.num("mix_micro_ml")??0,1),b:e.number(e.num("mix_bloom_ml")??0,1)})}function ne(e){let t=e.t,n=t.ui,r=[],s=e.state("steering_status")?.state;s==="wilting"&&r.push({severity:"critical",title:n.todo_wilting,why:n.todo_wilting_why,covers:["wilting"],action:d`<button class="action" @click=${()=>e.goTab("irrigation")}>${n.details}</button>`});let i=e.state("irrigation_locked")?.attributes.reasons??[];Bt(e,"irrigation_locked")&&i.join()!=="pot_off"&&r.push({severity:"critical",title:n.locked,covers:["irrigation_locked"],why:i.map(b=>t.lock_reasons[b]??b).join(", "),action:d`<button class="action" @click=${()=>e.moreInfo("irrigation_locked")}>${n.details}</button>`});let a=(e.state("alert_level")?.attributes.items??[]).map(b=>b.key),o=a.includes("reservoir_critical")?"critical":a.includes("reservoir_low")?"low":void 0;if(o&&r.push({severity:o==="critical"?"critical":"warning",title:n.todo_refill,why:Yn(e),covers:["reservoir_low","reservoir_critical"],action:et(e,"nutrients",n.go_nutrients)}),s==="needs_calibration"&&r.push({severity:"warning",title:n.todo_calibrate,why:n.todo_calibrate_why,covers:["steering_needs_calibration"],action:et(e,"settings",n.go_settings)}),Bt(e,"flush_recommended")){let b=e.state("flush_recommended")?.attributes.reason;r.push({severity:"warning",title:n.todo_flush,why:t.flush_reasons[b]??b,action:et(e,"nutrients",n.go_flush)})}if(Bt(e,"phase_switch_due")){let b=e.state("phase_switch_due")?.attributes??{},v=e.grow.phase==="seedling";r.push({severity:"info",title:v?n.todo_seedling:y(n.todo_phase,{to:t.phases[b.switch_to]??b.switch_to??""}),why:y(n.todo_phase_why,{phase:t.phases[e.grow.phase]??e.grow.phase}),covers:["phase_switch_due"],action:k(e,"advance_phase",t.advance_phase,t.confirm_advance)})}Bt(e,"flower_switch_due")&&r.push({severity:"info",title:n.todo_flower,why:n.todo_flower_why,covers:["flower_switch_due","short_day_detected"],action:d`${k(e,"confirm_flower",t.confirm_flower,t.confirm_flower_q)}
        ${k(e,"postpone_flower",t.postpone_flower)}`});let l=e.state("rootzone_recommendation")?.state;l==="log_runoff"||l==="log_fresh_runoff"?r.push({severity:"info",title:l==="log_runoff"?n.todo_runoff:n.todo_fresh_runoff,why:l==="log_runoff"?n.todo_runoff_why:n.todo_fresh_runoff_why,action:et(e,"rootzone",n.go_rootzone)}):l==="no_runoff"&&r.push({severity:"warning",title:y(n.todo_no_runoff,{days:e.num("days_without_runoff")??""}),why:n.todo_no_runoff_why,covers:["no_runoff"],action:et(e,"irrigation",n.details)});let u=se(e);u&&r.push({severity:u==="sensor_error"?"critical":u==="water_less"?"info":"warning",title:t.climate_states[u]??u,why:u==="water_less"?n.todo_water_less_why:n.todo_climate_why,covers:[`climate_${u}`],action:et(e,"climate",n.go_climate)});let p=e.state("next_training_event"),h=p?.attributes.in_days;p&&p.state!=="unknown"&&p.state!=="unavailable"&&h!=null&&h<=1&&r.push({severity:"info",covers:[],title:y(n.todo_training,{what:t.training[p.state]??p.state,when:h<=0?t.today:n.tomorrow}),action:d`<button class="action" @click=${()=>e.goTab("log")}>${n.details}</button>`});let g=new Set(r.flatMap(b=>b.covers??[])),_=e.state("alert_level")?.attributes.items??[];for(let b of _)b.key&&g.has(b.key)||r.push({severity:b.severity==="critical"?"critical":b.severity==="warning"?"warning":"info",title:Ie(t,b),...Xn(e,b.key??"")});return r.sort((b,v)=>Ge[b.severity]-Ge[v.severity])}function Xn(e,t){let r=e.t.ui,s=e.state("auto_irrigation")?.state==="on"&&e.state("irrigation_locked")?.state!=="on";if(t==="vpd_high"||t==="vpd_low"){let a=e.state("climate_status")?.state;if(a&&a!=="off"&&!se(e))return{auto:!0,why:`${r.climate_auto}: ${re(e)}`}}if(s&&(t==="dryback_high"||t==="dryback_low"))return{auto:!0,why:r.why_dryback_auto};if(s&&t==="substrate_wet")return{auto:!0};if(t==="root_zone_wet")return{auto:s,why:r.why_root_zone_wet};let i=r.why[t];return t==="plant_work"?{why:i,action:k(e,"work_done",r.work_done)}:t==="bucket_high"?{why:i,action:k(e,"bucket_emptied",r.bucket_emptied)}:t==="peak_missed"||t.startsWith("calibration_")?{why:i,action:et(e,"settings",r.go_settings)}:{why:i}}function qe(e){let t=ne(e),n=e.t.ui;if(!t.length)return d`<section class="todo calm" aria-label=${n.todo}>
      <span class="sev ok"></span><span>${n.todo_none}</span>
    </section>`;let r=t.filter(i=>!i.auto),s=t.filter(i=>i.auto);return d`<section class="card todo" aria-label=${n.todo}>
    ${r.length?d`<h2>${n.todo} <span class="count">${r.length}</span></h2>${Ze(r)}`:d`<h2><span class="sev ok"></span>${n.todo_none}</h2>`}
    ${s.length?d`<h3>${n.todo_auto}</h3>${Ze(s)}`:c}
  </section>`}function Ze(e){return d`<ul>
    ${e.map(t=>d`<li class=${t.severity}>
      <span class="sev ${t.auto?"info":t.severity}" aria-hidden="true"></span>
      <div class="what">
        <div class="ttl">${t.title}</div>
        ${t.why?d`<div class="why">${t.why}</div>`:c}
      </div>
      ${t.action?d`<div class="do">${t.action}</div>`:c}
    </li>`)}
  </ul>`}var Ye={weight:48},Jn={optimal:"ok",ok:"ok",high:"warning",low:"warning",warning:"warning",critical:"critical"};function ot(e,t){let n=e.state(t)?.state;return n?Jn[n]:void 0}function ie(e,t){let n=e.state(t);if(!n||n.state==="unknown"||n.state==="unavailable")return null;let r=new Date(n.state);if(isNaN(r.getTime()))return null;let s=r.toLocaleTimeString(e.lang,{hour:"2-digit",minute:"2-digit"}),i=new Date;return i.setDate(i.getDate()+1),r.toDateString()===i.toDateString()?`${e.t.ui.tomorrow} ${s}`:s}function lt(e){return e.state("light_elapsed_pct")?.attributes.light_on}function Qn(e,t){if(!t)return null;let n=new Date(t);return isNaN(n.getTime())?null:n.toLocaleTimeString(e.lang,{hour:"2-digit",minute:"2-digit"})}function tr(e){let t=e.state("steering_status")?.state;return t==="needs_calibration"||t==="no_weight"}function ae(e){let t=e.t.ui,n=e.band("dryback_p3"),r=e.grow.history?.day?.p3_dryback??e.num("p3_dryback"),s=lt(e),i=s===!1||s==null&&e.state("dryback_status")?.state==="waiting",a=e.state("steering_status")?.state,o=[n?y(t.night_target,{lo:e.number(n[0],0),hi:e.number(n[1],0)}):"",r!=null?y(t.last_night,{v:e.number(r,1)}):""].filter(Boolean).join(" \xB7 ");return e.reading({key:"dryback_pct",label:t.dryback_now,value:e.num("dryback_pct"),unit:"%",band:n,sub:o,neutral:!0,word:i?t.dryback_night:t.dryback_day,status:a==="wilting"?"critical":void 0,missing:a==="pot_off"||a==="plant_work"?{title:a==="pot_off"?t.pot_off:t.work_active}:tr(e)||e.num("dryback_pct")===null?{title:t.missing_calibration,hint:t.missing_calibration_hint,tab:"settings"}:null})}function oe(e){let t=e.band("runoff_pct");return t?y(e.t.ui.runoff_target,{lo:e.number(t[0],0),hi:e.number(t[1],0)}):void 0}function le(e){let t=e.t.ui,n=e.num("runoff_today_pct");return e.reading({key:"runoff_today_pct",label:e.t.runoff_today,value:n,unit:"%",band:e.band("runoff_pct"),sub:oe(e),missing:n===null?{title:t.missing_runoff_today,hint:t.missing_runoff_today_hint}:null})}function de(e,t=e.num("feed_ec")){let n=e.state("ec_ratio")?.attributes.target_band;return Array.isArray(n)&&t?[n[0]*t,n[1]*t]:null}function ue(e){let t=e.t.ui,n=e.num("substrate_ec_estimate"),r=e.num("feed_ec"),s=e.num("ec_ratio"),i=de(e,n!==null&&s?n/s:r);return e.reading({key:"substrate_ec_estimate",label:t.substrate_ec,value:n,unit:"mS/cm",decimals:2,band:i,sub:i?y(t.substrate_target,{lo:e.number(i[0],1,!0),hi:e.number(i[1],1,!0)}):void 0,missing:n===null?{title:t.missing_runoff_log,hint:t.missing_runoff_log_hint,tab:"rootzone"}:null})}function ce(e){return e.reading({key:"vpd",label:e.t.vpd,value:e.num("vpd"),unit:"kPa",decimals:2,band:e.band("vpd"),status:ot(e,"vpd_status")})}function er(e){let t=e.t.ui,n=e.num("temperature"),r=e.num("humidity"),s=e.climateBand("temp"),i=e.climateBand("rh"),a=[[t.temp_short,Y(n,s)],[t.rh_short,Y(r,i)]].filter(([,u])=>u==="above"||u==="below").map(([u,p])=>`${u} ${p==="above"?t.above:t.below}`),o=!["in",null].includes(Y(r,i)),l=[s?`${e.number(s[0],1)}\u2013${e.number(s[1],1)} \xB0C`:"",i?`${e.number(i[0],0)}\u2013${e.number(i[1],0)} %`:""].filter(Boolean).join(" \xB7 ");return e.reading({key:"temperature",label:t.temp_rh,value:n,band:s,tab:"climate",status:a.length?"warning":s||i?"ok":void 0,word:a.length>1?t.both_off:a[0]??(s||i?t.in_band:""),text:n===null?void 0:d`${e.number(n,1)}<small>°C</small> · ${r===null?"\u2013":e.number(r,o?1:0)}<small>%</small>`,sub:l?`${e.t.target} ${l}`:void 0,missing:n===null?{title:t.missing_sensor}:null})}function pe(e){let t=e.t.ui,n=e.num("dli"),[r,s]=e.grow.dli_target,i=e.num("light_remaining"),a=r!=null&&s!=null?[r,s]:null,o=e.state("dli")?.attributes.projected??null,l=lt(e)===!0;return e.reading({key:"dli",label:t.dli_today,value:n,unit:"mol/m\xB2",band:a,scaleValue:o,neutral:o===null,status:o===null?void 0:ot(e,"dli_status"),sub:[a?`${e.t.target} ${e.number(r,0)}\u2013${e.number(s,0)}`:"",l&&o!==null?y(t.dli_forecast,{v:e.number(o,0)}):"",l&&i!=null&&i>0?y(t.light_left,{d:e.duration(i)}):""].filter(Boolean).join(" \xB7 "),missing:n===null?{title:t.missing_dli,hint:t.missing_dli_hint,tab:"settings"}:null})}function nr(e){let t=e.t.ui,n=e.num("reservoir_pct"),r=e.num("reservoir_liters"),s=e.state("reservoir_status")?.state;return e.reading({key:"reservoir_pct",label:t.tank,value:n,meter:n,text:n===null?void 0:d`${e.number(n,0)}<small>%</small>${r!==null?d` · ${e.number(r,1)}<small>L</small>`:""}`,status:s==="critical"?"critical":s==="low"||s==="warning"?"warning":void 0,word:s==="critical"?t.tank_empty:s==="low"||s==="warning"?t.tank_low:void 0,sub:e.num("water_temp")!==null?`${e.t.water_temp} ${e.fmt("water_temp")}`:void 0,missing:n===null?{title:t.missing_sensor}:null})}function he(e){let t=e.t.ui,n=e.state("auto_irrigation")?.state==="on",r=ie(e,"next_shot"),s=Qn(e,e.grow.history?.day?.last_shot_at),i=e.num("irrigation_shots_today"),a=e.grow.history?.shots?.some(o=>Date.parse(o.ts)>=Date.parse(e.grow.history?.day?.lights_on??""))??!1;return e.reading({key:"next_shot",label:e.t.next_shot,tab:"irrigation",text:r??(n?"\u2013":t.auto_off),sub:[a&&s?y(t.last_shot_at,{time:s}):t.no_shot_today,i!==null?`${e.number(i,0)} ${e.t.shots_today}`:""].filter(Boolean).join(" \xB7 ")})}function rr(e){let t=e.t.ui,n=e.state("next_training_event");if(!n||n.state==="unknown"||n.state==="unavailable")return e.reading({label:t.next_training,missing:{title:t.missing_training,tab:"log"}});let r=n.attributes.in_days;return e.reading({key:"next_training_event",label:t.next_training,text:e.t.training[n.state]??n.state,sub:r==null?void 0:r<=0?e.t.today:r===1?t.tomorrow:y(e.t.in_days,{n:r})})}function Xe(e){let t=e.t.ui,n=ne(e).length>0;return d`
    <div class="ov wide ${n?"":"calm"}">
    ${qe(e)}
    <section class="readings ov-read" aria-label=${e.t.tabs.overview}>
      ${ae(e)}
      ${le(e)}
      ${ue(e)}
      ${ce(e)}
      ${er(e)}
      ${pe(e)}
      ${nr(e)}
      ${he(e)}
      ${rr(e)}
    </section>
    </div>
    <section class="card wide">
      <h2>${t.chart_weight}</h2>
      ${Nt(e,0,260)}
    </section>`}function Je(e){let t={dryback_rate:24};for(let n of We(e))t[n]=48;return t}var dt=0;function Tt(e,t,n,r="",s=c){let i=e.grow.entities[t],a=i?e.hass.states[i]:void 0;return!i||!a?c:d`<div class="row">
    <span>${n}${r?d`<small>${r}</small>`:c}</span>${s}
    <ha-switch .checked=${a.state==="on"} aria-label=${n}
      @change=${()=>e.hass.callService("switch","toggle",{entity_id:i})}></ha-switch>
  </div>`}function sr(e){let t=e.t,n=t.ui,r=e.state("irrigation_locked")?.state==="on",s=e.state("steering_mode")?.state,i=e.state("steering_status")?.state,a=lt(e)===!1?null:ie(e,"last_shot_planned"),o=e.num("flow_learned");return d`<section class="card wide">
    <h2>${t.steering}</h2>
    <div class="switches">
      ${Tt(e,"auto_irrigation",t.auto_irrigation,n.auto_irrigation_hint)}
      ${Tt(e,"auto_full",n.auto_full,n.auto_full_hint)}
      ${Tt(e,"irrigation_enabled",t.irrigation_enabled,n.irrigation_enabled_hint,r?d`<span class="badge critical">${t.irrigation_locked}</span>`:c)}
    </div>
    <div class="actions">
      ${i==="plant_work"?k(e,"work_done",n.work_done):k(e,"work_start",n.work_start)}
      <span class="muted">${n.work_hint}</span>
    </div>
    <div class="readings three">
      ${ae(e)}
      ${e.reading({key:"p3_dryback",label:t.p3_dryback,value:e.num("p3_dryback"),unit:"%",band:e.band("dryback_p3"),status:ot(e,"dryback_status"),missing:e.num("p3_dryback")===null?{title:n.missing_nights}:null})}
      ${le(e)}
      ${he(e)}
      ${e.reading({key:"last_shot_planned",label:t.last_shot_planned,text:a??void 0,missing:a?null:{title:n.planned_none}})}
      ${e.reading({key:"drain_last",label:t.drain_last,value:e.num("drain_last"),decimals:0,sub:e.num("drain_today_pct")!==null?y(n.drain_today,{v:e.number(e.num("drain_today_pct"),0)}):void 0})}
      ${e.reading({key:"steering_mode",label:t.steering_mode,text:s?t.modes[s]??s:void 0})}
      ${e.reading({key:"steering_status",label:t.steering_status,text:i?t.steering_states[i]??i:void 0,status:i==="wilting"||i==="shot_missing"?"critical":i==="ok"?"ok":i?"warning":void 0})}
      ${e.reading({key:"flow_learned",label:t.flow_learned,value:o,decimals:0,missing:o===null?{title:n.flow_unlearned,hint:n.flow_hint}:null})}
      ${e.num("runoff_bucket")!==null?e.reading({key:"runoff_bucket",label:n.bucket,value:e.num("runoff_bucket"),unit:"%",decimals:0,band:[0,75],status:(e.num("runoff_bucket")??0)>=75?"warning":void 0,sub:y(n.bucket_sub,{l:e.number(e.state("runoff_bucket")?.attributes.liters??0,1)})}):c}
    </div>
  </section>`}function ir(e){let t=e.grow.pots??[];return t.length<2?c:(dt>=t.length&&(dt=0),d`<div class="potsel" role="tablist" aria-label=${e.t.ui.pot}>
    ${t.map((n,r)=>d`<button role="tab" aria-selected=${r===dt}
      class=${r===dt?"on":""} @click=${()=>{dt=r,e.refresh()}}>${n.name}</button>`)}
  </div>`)}function ar(e){let t=e.grow.pots??[];if(t.length<2)return c;let n=e.t,r=(s,i=0,a="")=>s==null?"\u2013":`${e.number(s,i)}${a}`;return d`<table class="tbl">
    <thead><tr><th>${n.ui.pot}</th><th>${n.weight}</th><th>${n.dryback}</th><th>${n.runoff_today}</th><th>${n.ui.fc}</th><th>${n.ui.plant_est}</th></tr></thead>
    <tbody>${t.map(s=>d`<tr>
      <td>${s.name}</td><td>${s.on_scale===!1?n.steering_states.pot_off:r(s.weight,0," g")}</td><td>${r(s.dryback_pct,1," %")}</td>
      <td>${r(s.runoff_today_pct,1," %")}</td><td>${r(s.field_capacity,0," g")}</td><td>${r(s.plant_g??null,0," g")}</td></tr>`)}</tbody>
  </table>`}function or(e){let t=e.t.ui,n=e.grow.dryback_rates??{},r=["day","night","p0"].some(o=>n[o]!=null),s=e.points("dryback_rate"),i=Date.now(),a=(o,l)=>e.reading({label:l,value:n[o]??null,unit:"%/h",decimals:1,fixed:!0,missing:n[o]==null?{title:t.missing_rates}:null});return d`<section class="card wide">
    <h2>${t.chart_rates}</h2>
    ${r?d`<div class="readings three">${a("day",t.rate_day)}${a("night",t.rate_night)}${a("p0",t.rate_p0)}</div>
      <p class="muted">${t.rates_hint}</p>`:d`<p class="empty">${t.missing_rates}</p>`}
    <h3>${t.chart_rate_24h}</h3>
    <pg-plot .series=${[{label:t.rate,color:T.s1,points:s,kind:"step"}]}
      .start=${i-24*3600*1e3} .end=${i} .height=${150} unit="%/h" .decimals=${1} .lang=${e.lang}
      no-data=${e.has("dryback_rate")?t.missing_history:t.missing_sensor}></pg-plot>
  </section>`}function Qe(e){let t=e.t.ui,n=e.grow.pots??[],r=n.length>1?Math.min(dt,n.length-1):0,s=e.band("dryback_p3"),i=oe(e);return d`
    ${sr(e)}
    <section class="card wide">
      <div class="cardhead"><h2>${t.chart_weight}</h2>${ir(e)}</div>
      ${Nt(e,r,280,n.length>1)}
      ${ar(e)}
    </section>
    <section class="card">
      <h2>${t.chart_nights}</h2>
      ${s?d`<p class="muted">${y(t.target_band,{lo:e.number(s[0],0),hi:e.number(s[1],0),unit:"%"})}</p>`:c}
      ${Ue(e)}
    </section>
    <section class="card">
      <h2>${t.chart_runoff_days}</h2>
      ${i?d`<p class="muted">${i}</p>`:c}
      ${je(e)}
    </section>
    ${or(e)}`}var en=["sensor_error","too_warm_no_cooling","too_cold_no_heater","too_humid_no_device","humidifier_tank_empty","too_dry_no_device","water_less"];function tn(e,t,n,r=1){return Array.isArray(t)&&t.length===2?`${e.number(t[0],r)}\u2013${e.number(t[1],r)} ${n}`:"\u2013"}var lr={heating:"heater",cooling:"cooler",venting:"exhaust",dehumidifying:"dehumidifier",humidifying:"humidifier"};function nn(e){let t=e.state("climate_status"),n=t?lr[t.state]:void 0,r=n?t.attributes.devices?.[n]:void 0;return n&&r&&r.state==="off"&&r.desired!=="on"?{name:n,reason:r.reason}:null}function re(e){let t=e.t,n=nn(e);if(n)return y(t.ui.climate_waiting,{what:t.climate_device_names[n.name]??n.name});let r=e.state("climate_status")?.state??"";return t.climate_states[r]??r}function dr(e){let t=e.t,n=t.ui,r=e.state("climate_status");if(!r)return c;let s=r.attributes,i=r.state!=="off",a=i?r.state:s.advice,o=a?i?re(e):t.climate_states[a]??a:void 0,l=i?nn(e):null,u=(P,z,L,$=1)=>{let[M,m]=[tn(e,P,L,$),tn(e,z,L,$)];return M===m?y(n.climate_same,{d:M}):y(n.climate_day_night,{d:M,n:m})},p=s.targets??{},h=s.devices??{},g=Object.keys(h),_=i?a==="sensor_error"?"critical":a&&en.includes(a)?"warning":"ok":void 0,b=Array.isArray(p.temp)?p.temp:null,v=Array.isArray(p.rh)?p.rh:null,D=typeof p.heater_boost=="number"&&p.heater_boost>0?y(n.climate_boost,{b:e.number(p.heater_boost,1)}):"",A=P=>P==="on"?n.state_on:P==="off"?n.state_off:n.climate_unavailable;return d`<section class="card wide">
    <h2>${n.climate_auto}</h2>
    <div class="switches">${Tt(e,"climate_automation",n.climate_switch,n.climate_blueprint)}</div>
    <div class="readings three">
      ${e.reading({key:"climate_status",label:n.climate_status,text:i?o:y(n.climate_off_advice,{s:o??"\u2013"}),status:_,sub:l?.reason?t.climate_reasons[l.reason]??l.reason:void 0})}
      ${e.reading({key:"climate_temp_target",label:n.climate_temp_now,value:e.num("climate_temp_target"),unit:"\xB0C",band:b,neutral:!0,word:p.night?n.climate_night_active:void 0,sub:[u(p.temp_day,p.temp_night,"\xB0C"),D].filter(Boolean).join(" \xB7 ")})}
      ${e.reading({key:"climate_rh_target",label:n.climate_rh_now,value:e.num("climate_rh_target"),unit:"%",decimals:0,band:v,neutral:!0,word:p.night?n.climate_night_active:void 0,sub:u(p.rh_day,p.rh_night,"%",0)})}
    </div>
    ${g.length?d`<h3>${n.climate_devices}</h3>
      <div class="kv">
        ${g.map(P=>{let z=h[P],L=i&&z.desired&&z.state&&z.desired!==z.state?` \u2192 ${A(z.desired)}`:"",$=P==="humidifier_fan"&&z.reason==="humidifier_on"?"humidifier_on_fan":z.reason,M=$?` \xB7 ${t.climate_reasons[$]??$}`:"";return d`<span>${t.climate_device_names[P]??P}</span><b>${A(z.state)}${L}${M}</b>`})}
      </div>`:d`<p class="muted">${n.climate_no_devices}</p>`}
  </section>`}function se(e){let t=e.state("climate_status")?.state;return t&&en.includes(t)?t:null}var rn={temperature:24,humidity:24,vpd:24,dli:24,transpiration_rate:24};function ur(e){let t=e.points("temperature",!1),n=e.points("humidity",!1);if(!t.length||!n.length)return[];let r=[],s=0;for(let[i,a]of t){for(;s+1<n.length&&n[s+1][0]<=i;)s++;n[s][0]<=i&&r.push([a,n[s][1]])}return r}function cr(e){let t=e.t.ui,n=xt(e.grow.history?.day),[r,s]=e.grow.dli_target;if(!e.has("dli")||e.num("dli")===null)return d`<p class="empty">${t.missing_dli}. ${t.missing_dli_hint}</p>`;let i=Date.now(),a=n?n.on:i-24*3600*1e3,o=n?n.off:i,l=e.points("dli",lt(e)!==!1).filter(([p])=>p>=a&&p<=o),u=n&&r!=null&&s!=null?[{label:t.dli_pace,points:[[n.on,0,0],[n.off,r,s]]}]:[];return d`<pg-plot zero .series=${[{label:e.t.dli,color:T.s4,points:l,kind:"line"}]}
    .areas=${u} .start=${a} .end=${o} .height=${200} unit="mol/m²" .decimals=${1} .lang=${e.lang}
    no-data=${t.missing_history}></pg-plot>`}function sn(e){let t=e.t,n=t.ui,r=e.grow.targets,s=[{label:t.temperature,unit:"\xB0C",color:T.s2,points:e.points("temperature"),band:e.band("temp_day")},{label:t.humidity,unit:"%",color:T.s3,points:e.points("humidity"),band:e.band("rh"),decimals:0},{label:t.vpd,unit:"kPa",color:T.s5,points:e.points("vpd"),band:e.band("vpd"),decimals:2}],[i,a]=at(s,24),o=e.num("temperature"),l=e.num("humidity"),u=Date.now(),p=e.num("co2"),h=Array.isArray(r.co2)?[r.co2[0],r.co2[1]]:null,g=e.grow.co2_enriched===!0;return d`
    ${dr(e)}
    <section class="readings wide four">
      ${e.reading({key:"temperature",label:t.temperature,value:o,unit:"\xB0C",band:e.climateBand("temp")})}
      ${e.reading({key:"humidity",label:t.humidity,value:l,unit:"%",decimals:0,band:e.climateBand("rh")})}
      ${ce(e)}
      ${e.reading({key:"lvpd",label:t.lvpd,value:e.num("lvpd"),unit:"kPa",decimals:2,sub:n.lvpd_note})}
      ${e.grow.sources?.sensor_co2?e.reading({key:"co2",label:"CO\u2082",value:p,unit:"ppm",decimals:0,band:g?h:null,status:ot(e,"co2_status"),sub:!g&&h?y(n.co2_note,{lo:e.number(h[0],0),hi:e.number(h[1],0)}):void 0,missing:p===null?{title:n.sensor_silent}:null}):c}
      ${pe(e)}
      ${e.reading({key:"brightness_pct",label:t.brightness,value:e.num("brightness_pct"),unit:"%",decimals:0,sub:e.grow.brightness_target!=null?`${t.target} ${e.grow.brightness_target} %`:void 0})}
      ${e.reading({key:"transpiration_rate",label:n.chart_transp.split(",")[0],value:e.num("transpiration_rate"),decimals:0,sub:n.per_pot,missing:e.num("transpiration_rate")===null?{title:n.missing_calibration,hint:n.missing_calibration_hint,tab:"settings"}:null})}
    </section>
    <div class="cols wide"><div class="col">
    <section class="card">
      <h2>${n.vpd_map}</h2>
      <pg-vpd-map .band=${e.band("vpd")} .tempBand=${e.climateBand("temp")} .trail=${ur(e)} .lang=${e.lang}
        .current=${o!==null&&l!==null?{t:o,rh:l}:null}
        .labels=${{zone:n.vpd_zone,humid:n.too_humid,dry:n.too_dry,now:n.now,trail:n.vpd_trail}}></pg-vpd-map>
    </section>
    <section class="card">
      <h2>${n.chart_dli}</h2>
      ${cr(e)}
    </section>
    </div><div class="col">
    <section class="card">
      <h2>${n.chart_climate}</h2>
      <pg-chart .series=${s} .start=${i} .end=${a} .lang=${e.lang} target=${t.target} no-data=${n.missing_history}></pg-chart>
    </section>
    <section class="card">
      <h2>${n.chart_transp}</h2>
      <pg-plot .series=${[{label:n.chart_transp.split(",")[0],color:T.s3,points:e.points("transpiration_rate"),kind:"step"}]}
        .start=${u-24*3600*1e3} .end=${u} .height=${170} unit="g/h" .decimals=${0} .lang=${e.lang}
        no-data=${e.has("transpiration_rate")?n.missing_history:n.missing_sensor}></pg-plot>
    </section>
    </div></div>`}var an=86400*1e3,Ft={seedling:"#b2dfdb",clone:"#90caf9",veg:"#81c784",stretch:"#fff176",bulk:"#ffb74d",ripen:"#e57373",drying:"#a1887f"};function pr(e,t){return t===1?e.t.one_day:`${e.number(t,0)} ${e.t.days}`}function Ct(e){return new Date(`${e}T00:00:00`).getTime()}function hr(e){let t=e.grow.phase_timeline??[];if(!t.length)return c;let n=e.grow.start_date&&e.grow.start_date<t[0].date?e.grow.start_date:t[0].date,r=Ct(n),s=Math.max(Date.now(),r+an),i=s-r,a=[];Ct(t[0].date)>r&&a.push({phase:null,from:r,to:Ct(t[0].date)}),t.forEach((l,u)=>{let p=u+1<t.length?Ct(t[u+1].date):s;a.push({phase:l.phase,from:Ct(l.date),to:p})});let o=l=>Math.max(1,Math.round(l/an));return d`
    <div class="timeline">
      ${a.map(l=>d`<div class="seg" title=${l.phase?e.t.phases[l.phase]??l.phase:"?"}
        style="flex:${(l.to-l.from)/i};background:${l.phase?Ft[l.phase]??"#bdbdbd":"var(--divider-color)"}"></div>`)}
    </div>
    <ul class="list">
      ${a.filter(l=>l.phase).map(l=>d`<li>
        <span class="swatch" style="background:${Ft[l.phase]??"#bdbdbd"}"></span>
        <span class="grow">${e.t.phases[l.phase]??l.phase}</span>
        <span>${e.t.since} ${e.date(new Date(l.from).toISOString())}</span>
        <span>${pr(e,o(l.to-l.from))}</span></li>`)}
    </ul>`}function mr(e){let t=e.state("next_training_event");if(!t||t.state==="unknown"||t.state==="unavailable")return c;let n=t.attributes.in_days,r=n==null?"":n<=0?e.t.today:n===1?e.t.ui.tomorrow:y(e.t.in_days,{n});return e.tile("next_training_event",e.t.ui.next_training,{value:e.t.training[t.state]??t.state,sub:r})}function gr(e,t){let n=t.key?e.t.events[t.key]:void 0;if(!n)return t.text;let r=e.t,s=t.params??{},i=u=>r.phases[u]??(u==="auto"?r.ui.climate_mode_auto:r.climate_states[u])??String(u??""),a=(u,p)=>typeof u=="number"?e.number(u,p,p===2):"\u2013",o=[["CalMag",s.calmag_ml],["Micro",s.micro_ml],["Bloom",s.bloom_ml]].filter(([,u])=>u).map(([u,p])=>`${u} ${a(p,1)}`).join(" \xB7 "),l=[t.key==="runoff"&&s.volume_ml?`${a(s.volume_ml,0)} mL`:"",t.key==="tank_fill"&&o?`${o} mL`:"",t.key==="runoff"&&!s.fresh?r.ui.aged:"",s.note??""].filter(Boolean).join(", ");return y(n,{from:i(s.from),to:i(s.to),shots:s.shots??"",ml:s.ml??"",pot:s.pot??"",g:a(s.g,0),status:r.flush_states[s.status]??s.status??"",plant:e.plant(s.pot,s.name),l:a(s.volume_l,1),ec:a(s.ec,2),ph:a(s.ph,2)})+(l?` (${l})`:"")}function fr(e,t){if(!t)return"";let n=[];return t.phase&&n.push(e.t.phases[t.phase]??String(t.phase)),t.day_total!=null&&n.push(`${e.t.day} ${t.day_total}`),typeof t.temp=="number"&&n.push(`${e.number(t.temp,1)} \xB0C`),typeof t.humidity=="number"&&n.push(`${e.number(t.humidity,0)} %`),typeof t.vpd=="number"&&n.push(`VPD ${e.number(t.vpd,2)}`),typeof t.dryback_pct=="number"&&n.push(`${e.t.dryback} ${e.number(t.dryback_pct,1)} %`),n.join(" \xB7 ")}function _r(e){let t=e.state("diary_count")?.attributes.entries??[];return t.length?d`<div class="diary">
    ${t.map(n=>d`<div class="entry">
      ${n.thumb?d`<img src=${n.thumb} alt="" loading="lazy">`:c}
      <div>
        <div class="edate">${e.date(n.date)}</div>
        ${n.comment?d`<div>${n.comment}</div>`:c}
        ${(n.events??[]).map(r=>d`<div class="ev"><span>${r.ts?.slice(11,16)??""}</span><span>${gr(e,r)}</span></div>`)}
        <div class="muted small">${fr(e,n.snapshot)}</div>
      </div>
    </div>`)}
  </div>`:d`<p class="muted">${e.t.no_entries}</p>`}function on(e){let t=e.t,n=tt(async r=>{let s=X(r);return!s.comment&&!s.image?!1:e.service("add_diary_entry",{comment:s.comment??"",image:s.image??""})});return d`
    <div class="card">
      <h2>${t.phase_timeline}</h2>
      ${hr(e)}
      <div class="tiles two">
        ${mr(e)}
        ${e.num("flower_day")!==null?e.tile("flower_day",e.t.flower_day,{value:e.number(e.num("flower_day"),0)}):c}
      </div>
    </div>

    <div class="card">
      <h2>${t.diary_today}</h2>
      <form @submit=${n}>
        <label class="wide">${t.comment}<textarea name="comment" rows="3" maxlength="1000"></textarea></label>
        <label class="wide">${t.image}<input name="image" maxlength="500" placeholder="/media/..."></label>
        <button type="submit">${t.save}</button>
      </form>
    </div>

    <div class="card wide">
      <h2>${t.diary}</h2>
      ${_r(e)}
    </div>`}function Et(e,t,n){let r=e.mix_items[t.key];if(!r)return t.text;let s=Object.fromEntries(Object.entries(t.params??{}).map(([i,a])=>[i,typeof a=="number"?a.toLocaleString(n,{maximumFractionDigits:2}):a]));return y(r,s)}var Ot=class extends R{constructor(){super(...arguments);this.entryId="";this.lang="en";this.initial=null;this._result=null;this._busy=!1;this._error=""}createRenderRoot(){return this}_n(n,r=1){return n==null?"\u2013":n.toLocaleString(this.lang,{maximumFractionDigits:r,minimumFractionDigits:r>1?r:0})}async _calc(n){n.preventDefault();let r=n.target,s=(new FormData(r).get("volume_l")??"").toString().replace(",","."),i=parseFloat(s);if(!(!isFinite(i)||i<=0)){this._busy=!0,this._error="";try{let a=await this.hass.callWS({type:"call_service",domain:"precision_grow",service:"calculate_mix",service_data:{entry_id:this.entryId,volume_l:i},return_response:!0});this._result=a.response}catch(a){this._error=a?.message??String(a)}finally{this._busy=!1}}}render(){let n=this.t,r=this._result??this.initial;if(!r)return d`<p class="muted">${n.no_data}</p>`;let s=r.target_reason?n.mix_reasons[r.target_reason]??r.target_reason:"";return d`
      <form @submit=${this._calc}>
        <label>${n.mix_volume}<input name="volume_l" inputmode="decimal" required
          pattern="[0-9]+([.,][0-9]+)?" .value=${this.initial?.volume_l==null?"":this._n(this.initial.volume_l)}></label>
        <button type="submit" ?disabled=${this._busy}>${n.mix_calculate}</button>
      </form>
      ${this._error?d`<div class="alert critical">${this._error}</div>`:c}
      <div class="kv">
        <span>${n.mix_stage}</span><b>${n.mix_stages[r.stage]??r.stage}, ${r.dose_pct} % ${n.mix_dose}</b>
        <span>${n.target_ec}</span><b>${this._n(r.target_ec,2)} mS/cm${s?` (${s})`:""}</b>
        <span>${n.mix_amount}</span><b>${this._n(r.volume_l)} L</b>
      </div>
      <div class="tiles">
        <div class="tile static"><span class="tlabel">CalMag</span><span class="tval">${this._n(r.calmag_ml)}<small>mL</small></span></div>
        <div class="tile static"><span class="tlabel">Micro</span><span class="tval">${this._n(r.micro_ml)}<small>mL</small></span></div>
        <div class="tile static"><span class="tlabel">Bloom</span><span class="tval">${this._n(r.bloom_ml)}<small>mL</small></span></div>
        <div class="tile static"><span class="tlabel">${n.mix_expected_ec}</span>
          <span class="tval">${this._n(r.expected_ec,2)}<small>mS/cm</small></span>
          <span class="tsub">${y(n.mix_estimate,{v:this._n(r.ec_per_mlpl,2)})}</span></div>
      </div>
      ${r.warnings.map(i=>d`<div class="alert warning">${Et(n,i,this.lang)}</div>`)}
      <h3>${n.mix_order}</h3>
      <ol>${r.order.map(i=>d`<li>${Et(n,i,this.lang)}</li>`)}</ol>
      ${r.notes.map(i=>d`<p class="muted">${Et(n,i,this.lang)}</p>`)}`}};Ot.properties={hass:{attribute:!1},t:{attribute:!1},entryId:{type:String,attribute:"entry-id"},initial:{attribute:!1},lang:{type:String},_result:{state:!0},_busy:{state:!0},_error:{state:!0}};customElements.get("pg-mix-calculator")||customElements.define("pg-mix-calculator",Ot);var ln={ec:168,ph:168},br={running:"warning",complete:"optimal",saucer_full:"warning",locked:"critical",lights_off:"warning",max_shots:"warning"};function yr(e){let t=e.t,n=e.state("mix_micro_ml");if(!n)return c;let r=n.attributes,s=e.state("mix_target_ec"),i=e.state("mix_expected_ec"),a=l=>e.num(l)??0,o=r.stage?{stage:r.stage,volume_l:r.volume_l,volume_source:r.volume_source,target_ec:a("mix_target_ec"),target_reason:s?.attributes.reason,expected_ec:a("mix_expected_ec"),dose_pct:r.dose_pct,micro_ml:a("mix_micro_ml"),bloom_ml:a("mix_bloom_ml"),calmag_ml:a("mix_calmag_ml"),ec_per_mlpl:i?.attributes.ec_per_mlpl,order:r.order??[],warnings:r.warnings??[],notes:r.notes??[]}:null;return d`<div class="card">
    <h2>${t.mix_title}</h2>
    <pg-mix-calculator .hass=${e.hass} .t=${t} entry-id=${e.grow.entry_id} lang=${e.lang}
      .initial=${o}></pg-mix-calculator>
    <h3>${t.mix_water}</h3>
    <div class="fields">
      ${E(e,"tap_water_ec",t.tap_ec)}
      ${E(e,"tap_hardness_dh",t.tap_hardness,{hint:t.tap_hardness_hint})}
      ${E(e,"final_flush_days",t.final_flush_days)}
    </div>
  </div>`}function vr(e){let t=e.t,n=e.state("flush_status");if(!n)return c;let r=n.attributes,s=!!r.active,i=r.recipe??{},a=e.state("flush_recommended")?.state==="on",o=e.state("flush_recommended")?.attributes.reason,l=r.runoff_ml??[];return d`<div class="card">
    <h2>${t.flush_title}</h2>
    ${a?d`<div class="alert critical">${t.flush_recommended}: ${t.flush_reasons[o]??o}</div>`:c}
    <div class="tiles">
      ${e.tile("flush_status",t.flush_status,{value:t.flush_states[n.state]??n.state,status:br[n.state]})}
      ${s||l.length?d`<div class="tile static"><span class="tlabel">${t.flush_runoff}</span>
        <span class="tval small">${l.map(u=>e.number(u??0,0)).join(" / ")} mL</span>
        <span class="tsub">${t.target} ${e.number(r.target_ml??0,0)} mL · ${r.shots??0} ${t.flush_shots}</span></div>`:c}
    </div>
    <div class="actions">
      ${s?k(e,"stop_flush",t.flush_stop):k(e,"start_flush",t.flush_start,t.flush_start_q)}
    </div>
    ${i.target_ec!=null?d`
      <h3>${t.flush_recipe}</h3>
      <div class="kv">
        <span>${t.target_ec}</span><b>${e.number(i.target_ec,2,!0)} mS/cm (${t.feed} ${i.feed_ec!=null?e.number(i.feed_ec,2,!0):"\u2013"} − ${e.number(.5,1)})</b>
        <span>pH</span><b>${i.ph_band?`${e.number(i.ph_band[0],1,!0)}\u2013${e.number(i.ph_band[1],1,!0)}`:"\u2013"}</b>
        <span>${t.flush_runoff_target}</span><b>${i.runoff_target_pct} % = ${e.number(i.runoff_target_ml??0,0)} mL</b>
        ${i.mix?d`<span>${t.flush_need}</span>
          <b>${y(t.flush_need_value,{l:e.number(i.mix.volume_l,1),n:e.grow.runoff_slots?.length??1})}</b>
          <span>${t.flush_mix}</span>
          <b>CalMag ${e.number(i.mix.calmag_ml)} · Micro ${e.number(i.mix.micro_ml)} · Bloom ${e.number(i.mix.bloom_ml)} mL</b>`:c}
      </div>
      ${(i.notes??[]).filter(u=>u.key!=="flush_ph").map(u=>d`<p class="muted">${Et(t,u,e.lang)}</p>`)}`:c}
    <div class="fields">${E(e,"saucer_volume_ml",t.saucer_volume)}</div>
  </div>`}function dn(e){let t=e.t,n=[{label:t.ec,unit:"mS/cm",color:T.s1,points:e.points("ec"),decimals:2},{label:t.ph,unit:"",color:T.s2,points:e.points("ph"),decimals:2}],[r,s]=at(n,168),i=e.num("mix_target_ec"),a=(e.state("mix_micro_ml")?.attributes.order??[]).find(o=>o.key==="adjust_ph")?.params;return d`
    <div class="cols wide"><div class="col">
    <div class="card">
      <h2>${t.feed}</h2>
      <div class="readings">
        ${e.reading({key:"ec",label:t.ec,value:e.num("ec"),decimals:2,sub:i?`${t.target} ${e.number(i,2,!0)}`:void 0})}
        ${e.reading({key:"ph",label:t.ph,value:e.num("ph"),decimals:2,unit:"",band:a?.low!=null&&a?.high!=null?[a.low,a.high]:null})}
      </div>
      <h3>${t.chart_feed}</h3>
      <pg-chart .series=${n} .start=${r} .end=${s} .lang=${e.lang} no-data=${t.no_data}></pg-chart>
    </div>

    ${vr(e)}
    </div><div class="col">
    ${yr(e)}
    </div></div>`}var un={energy_cost_eur:720};function cn(e){return`${e.t.ui.no_power}. ${e.t.ui.no_power_hint}`}function wr(e){let t=e.state("energy_total_kwh")?.attributes??{},n=Object.entries(t).filter(([s,i])=>s.includes(".")&&typeof i=="number").map(([s,i])=>({id:s,name:e.hass.states[s]?.attributes.friendly_name??s,kwh:i})).sort((s,i)=>i.kwh-s.kwh);if(!n.length)return d`<p class="empty">${e.grow.power_mapped?e.t.no_data:cn(e)}</p>`;let r=n[0].kwh||1;return d`<div class="bars">
    ${n.map(s=>d`
      <button class="bar" @click=${()=>e.moreInfo(s.id)}>
        <span class="bname">${s.name}</span>
        <span class="btrack"><span style="width:${s.kwh/r*100}%"></span></span>
        <span class="bval">${e.number(s.kwh,2)} kWh</span>
      </button>`)}
  </div>`}function $r(e){let t=e.state("extra_costs_total")?.attributes.entries??[];return t.length?d`<h3>${e.t.recent_costs}</h3>
    <ul class="list">
      ${[...t].reverse().slice(0,8).map(n=>d`
        <li><span>${e.date(n.date)}</span><span class="grow">${n.note||"\u2013"}</span>
          <span>${e.money(n.amount)}</span></li>`)}
    </ul>`:c}function xr(e){let t=e.state("cost_per_gram")?.attributes??{};return t.dry_g==null?c:d`<div class="tiles">
    <div class="tile static"><span class="tlabel">${e.t.wet_g}</span><span class="tval">${e.number(t.wet_g,0)} g</span></div>
    <div class="tile static"><span class="tlabel">${e.t.dry_g}</span><span class="tval">${e.number(t.dry_g,0)} g</span></div>
    ${t.drying_loss_pct!=null?d`<div class="tile static"><span class="tlabel">${e.t.drying_loss}</span>
      <span class="tval">${e.number(t.drying_loss_pct,1)} %</span></div>`:c}
  </div>`}function pn(e){let t=e.t,n=[{label:t.cost_total,unit:"\u20AC",color:T.s4,points:e.points("energy_cost_eur"),decimals:2}],[r,s]=at(n,720),i=tt(async u=>{let p=X(u),h=F(p.amount);return h===void 0?!1:e.service("add_extra_cost",{amount:h,note:p.note??""})}),a=tt(async u=>{let p=X(u),h=F(p.wet_g),g=F(p.dry_g);return h===void 0||g===void 0?!1:e.service("set_harvest",{wet_g:h,dry_g:g,extra_cost:F(p.extra_cost)??0})}),o=e.grow.power_mapped!==!1||(e.num("energy_total_kwh")??0)>0,l=(u,p)=>e.reading({key:u,label:p,text:e.num(u)===null?void 0:e.money(e.num(u))});return d`
    <div class="cols wide"><div class="col">
    <div class="card">
      <h2>${t.ui.costs}</h2>
      <div class="readings">
        ${o?d`
          ${l("energy_cost_eur",t.cost_total)}
          ${l("daily_cost_eur",t.cost_today)}
          ${e.reading({key:"energy_total_kwh",label:t.kwh_total,value:e.num("energy_total_kwh"),unit:"kWh"})}`:c}
        ${l("extra_costs_total",t.extras)}
        ${e.num("cost_per_gram")===null?e.reading({label:t.cost_per_gram,missing:{title:t.ui.after_harvest}}):l("cost_per_gram",t.cost_per_gram)}
      </div>
      ${o?d`<h3>${t.chart_cost}</h3>
        <pg-chart .series=${n} .start=${r} .end=${s} .lang=${e.lang} no-data=${t.no_data}></pg-chart>`:d`<p class="empty">${cn(e)}</p>`}
    </div>

    <div class="card">
      <h2>${t.log_cost}</h2>
      <form @submit=${i}>
        <label>${t.amount}<input name="amount" inputmode="decimal" required pattern="-?[0-9]+([.,][0-9]+)?"></label>
        <label class="wide">${t.note}<input name="note" maxlength="200"></label>
        <button type="submit">${t.save}</button>
      </form>
      ${$r(e)}
    </div>
    </div><div class="col">
    ${o?d`<div class="card">
      <h2>${t.kwh_per_device}</h2>
      ${wr(e)}
    </div>`:c}

    <div class="card">
      <h2>${t.harvest}</h2>
      ${xr(e)}
      <form @submit=${a}>
        <label>${t.wet_g}<input name="wet_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.dry_g}<input name="dry_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.extra_cost}<input name="extra_cost" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
        <button type="submit">${t.save}</button>
      </form>
    </div>
    </div></div>`}var hn=un;function mn(e){let t=e.t.ui;return d`${pn(e)}
    <p class="note wide">${t.report_soon}</p>`}var fn={ec:336,ph:336,substrate_ec_estimate:336},gn=24*3600*1e3;function _n(e){let t=Date.now(),n=e.grow.history?.runoff_log??[],r=n.length?Date.parse(n[0].ts):t;return[Math.min(t-14*gn,r-gn/2),t]}function bn(e,t,n){let r=(e.grow.history?.tank_log??[]).filter(s=>s[t]!=null);if(r.length){let s=r.map(i=>[Date.parse(i.ts),i[t]]);return s.push([Date.now(),s[s.length-1][1]]),{label:n,color:T.s1,points:s,kind:"step"}}return{label:n,color:T.s1,points:e.points(t),kind:"step"}}function yn(e,t){let n=e.grow.history?.runoff_log??[],r=new Map;for(let s of n){if(s[t]==null)continue;let i=r.get(s.pot)??{name:e.plant(s.pot,s.pot_name),pts:[]};i.pts.push([Date.parse(s.ts),s[t]]),r.set(s.pot,i)}return[...r.entries()].sort((s,i)=>s[0]-i[0]).map(([s,i])=>({label:y(e.t.ui.runoff_pot,{pot:i.name}),color:ee[(s-1)%ee.length],points:i.pts,kind:"dots"}))}function kr(e){let t=e.t.ui,[n,r]=_n(e),s=yn(e,"runoff_ec");if(!s.length)return d`<p class="empty">${t.missing_runoff_chart}</p>`;let i=[bn(e,"ec",t.feed_ec),...s,{label:t.substrate_est,color:T.s6,points:e.points("substrate_ec_estimate"),kind:"step",dashed:!0}],a=(e.grow.history?.tank_log??[]).filter(u=>u.ec!=null),o=[];a.forEach((u,p)=>{let h=de(e,u.ec),g=p+1<a.length?Date.parse(a[p+1].ts):r;h&&g>n&&o.push([Math.max(n,Date.parse(u.ts)),...h],[g,...h])});let l=o.length?[{label:t.runoff_ec_target,points:o}]:[];return d`<pg-plot .series=${i} .areas=${l} .start=${n} .end=${r} days
    .height=${220} unit="mS/cm" .decimals=${2} .lang=${e.lang}></pg-plot>`}function Sr(e){let t=e.t.ui,[n,r]=_n(e),s=yn(e,"runoff_ph");if(!s.length)return d`<p class="empty">${t.missing_runoff_chart}</p>`;let i=e.state("runoff_ph_delta")?.attributes.runoff_ph_target,a=Array.isArray(i)?[{label:e.t.target,points:[[n,i[0],i[1]],[r,i[0],i[1]]]}]:[];return d`<pg-plot .series=${[bn(e,"ph",t.feed_ph),...s]} .areas=${a}
    .start=${n} .end=${r} days .height=${200} unit="" .decimals=${2} .lang=${e.lang}></pg-plot>`}function Tr(e){let t=e.t.ui,n=new Map;for(let o of e.grow.history?.runoff_log??[])o.runoff_ec!=null&&n.set(o.pot,o);if(!n.size)return d`<p class="empty">${t.missing_runoff_log}. ${t.todo_runoff_why}</p>`;let r=[...n.values()].sort((o,l)=>o.pot-l.pot),s=e.state("ec_ratio")?.attributes.target_band,i=e.state("runoff_ph_delta")?.attributes.runoff_ph_target,a=(o,l,u,p="")=>{let h=Y(o,u??null),g=h==="above"?t.above:h==="below"?t.below:"";return d`<td class=${g?"off":""}>${o==null?"\u2013":`${e.number(o,l,!0)}${p}`}
      ${g?d`<small>${g}</small>`:c}</td>`};return d`<table class="tbl">
    <thead><tr><th>${t.plant}</th><th>${t.measured_on}</th><th>EC</th><th>${t.times_feed}</th><th>pH</th><th>mL</th></tr></thead>
    <tbody>${r.map(o=>d`<tr>
      <td>${e.plant(o.pot,o.pot_name)}</td>
      <td>${e.shortDate(o.ts)}${o.fresh?c:d`<small>${t.aged}</small>`}</td>
      ${a(o.runoff_ec,2,void 0)}
      ${a(o.ec_ratio,1,s," \xD7")}
      ${a(o.runoff_ph,2,i)}
      <td>${o.volume_ml==null?"\u2013":e.number(o.volume_ml,0)}</td></tr>`)}</tbody>
  </table>
  ${s&&i?d`<p class="muted">${y(t.runoff_targets,{r:`${e.number(s[0],1,!0)}\u2013${e.number(s[1],1,!0)}`,p:`${e.number(i[0],1,!0)}\u2013${e.number(i[1],1,!0)}`})}</p>`:c}`}function Cr(e){let t=e.t,n=e.grow.runoff_slots?.length?e.grow.runoff_slots:(e.grow.pots??[]).map(s=>({index:s.index,name:s.name})),r=tt(async s=>{let i=X(s),a=F(i.runoff_ec),o=F(i.runoff_ph);if(a===void 0||o===void 0)return!1;let l={runoff_ec:a,runoff_ph:o,note:i.note??""},u=F(i.volume_ml),p=F(i.ppm);return u!==void 0&&(l.volume_ml=u),p!==void 0&&(l.ppm=p),i.pot&&(l.pot=Number(i.pot)),l.fresh=s.querySelector("input[name=fresh]")?.checked??!1,e.service("log_runoff",l)});return d`<form @submit=${r}>
    ${n.length>1?d`<label>${t.ui.pot}<select class="input" name="pot">
      ${n.map(s=>d`<option value=${s.index}>${e.plant(s.index,s.name)}</option>`)}</select></label>`:c}
    <label>${t.runoff_ec}<input name="runoff_ec" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
    <label>${t.runoff_ph}<input name="runoff_ph" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
    <label>${t.volume_ml}<input name="volume_ml" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
    <label>${t.ppm}<input name="ppm" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
    <label class="check wide"><input type="checkbox" name="fresh" value="1"> ${t.ui.fresh}</label>
    <label class="wide">${t.note}<input name="note" maxlength="200"></label>
    <button type="submit">${t.save}</button>
  </form>`}function vn(e){let t=e.t,n=t.ui,r=e.state("ec_ratio")?.attributes.target_band,s=e.state("steering_bias")?.state,i=e.state("rootzone_recommendation")?.state,a=e.num("days_without_runoff"),o=e.num("ec_ratio");return d`
    <section class="readings wide">
      ${ue(e)}
      ${e.reading({key:"ec_ratio",label:n.ec_ratio,value:o,decimals:2,unit:"",band:Array.isArray(r)?[r[0],r[1]]:null,missing:o===null?{title:n.missing_runoff_log,hint:n.missing_runoff_log_hint}:null})}
      ${e.reading({key:"runoff_ph_delta",label:n.ph_delta,value:e.num("runoff_ph_delta"),decimals:2,unit:"",sub:n.ph_delta_sub,signed:!0,status:e.state("runoff_ph_status")?.state==="too_wet"?"warning":void 0,missing:e.num("runoff_ph_delta")===null?{title:n.missing_runoff_log,hint:n.missing_runoff_log_hint}:null})}
      ${e.reading({key:"days_without_runoff",label:n.days_no_runoff,value:a,decimals:0,unit:"",sub:n.days_no_runoff_sub,status:a!==null&&a>=2?"warning":void 0})}
      ${e.reading({key:"steering_bias",label:n.bias,text:s?s==="neutral"?n.neutral:t.modes[s]??s:void 0})}
      ${e.reading({key:"rootzone_recommendation",label:n.rz_rec,text:i?n.rz_recs[i]??i:void 0,status:i==="flush"||i==="root_zone_wet"?"warning":void 0})}
    </section>
    <section class="card wide">
      <h2>${n.chart_ec}</h2>
      ${kr(e)}
    </section>
    <section class="card">
      <h2>${n.chart_ph}</h2>
      ${Sr(e)}
    </section>
    <section class="card">
      <h2>${t.last_runoff}</h2>
      ${Tr(e)}
    </section>
    <section class="card wide" id="log-runoff">
      <h2>${t.log_runoff}</h2>
      ${Cr(e)}
    </section>`}var Er=["seedling","clone","veg"];function nt(e,t,n=0){let r=e.grow.sources?.[t],s=r?e.hass.states[r]:void 0;if(!s)return"\u2013";let i=parseFloat(s.state);if(!isFinite(i))return s.state;let a=s.attributes.unit_of_measurement??"";return`${e.number(i,n)} ${a}`.trim()}function It(e,t,n,r=0){let s=e.grow.calibration?.[t];return s==null?"\u2013":`${e.number(s,r)} ${n}`}function Ar(e){let t=e.t;return d`<div class="card">
    <h2>${t.settings_light}</h2>
    <div class="fields">
      ${Be(e,"lights_on",t.lights_on)}
      ${E(e,"photoperiod_hours",t.photoperiod)}
      ${E(e,"flower_photoperiod",t.flower_photoperiod)}
    </div>
    ${e.grow.sources?.sensor_ppfd?d`<p class="muted">${t.ui.par_mapped}</p>`:d`
    <h3>${t.ppfd_calibration}</h3>
    <p class="muted">${t.ppfd_hint}</p>
    <div class="fields">
      ${E(e,"ppfd_at_full",t.ppfd_at_full)}
      ${E(e,"ppfd_ref_distance",t.ppfd_ref_distance)}
      ${E(e,"light_distance",t.light_distance)}
      ${E(e,"ppfd_manual",t.ppfd_manual,{hint:t.ui.zero_off})}
    </div>`}
  </div>`}function zr(e){let t=e.t,n=e.state("flower_switch_due")?.state==="on";return d`<div class="card">
    <h2>${t.settings_phase}</h2>
    ${Fe(e,"phase_select",t.phase_now,t.phases,t.confirm_phase)}
    <div class="actions">${k(e,"advance_phase",t.advance_phase,t.confirm_advance)}</div>
    ${Er.includes(e.grow.phase)?d`<h3>${t.flower_switch}</h3>
    ${n?d`<div class="alert info">${t.flower_switch_due}</div>`:c}
    <div class="actions">
      ${k(e,"confirm_flower",t.confirm_flower,t.confirm_flower_q)}
      ${k(e,"postpone_flower",t.postpone_flower)}
    </div>
    <div class="fields">${E(e,"flower_postpone_days",t.postpone_days)}</div>`:c}
  </div>`}function Pr(e){let t=e.t,n=!!e.grow.sources?.sensor_reservoir,r=!!e.grow.sources?.sensor_weight;return d`<div class="card">
    <h2>${t.settings_calibration}</h2>
    ${n?d`
      <h3>${t.cal_reservoir}</h3>
      <p class="muted">${t.cal_res_hint}</p>
      <div class="kv">
        <span>${t.measured_now}</span><b>${nt(e,"sensor_reservoir")}</b>
        <span>${t.res_empty} ${t.stored}</span><b>${It(e,"res_dist_empty","mm")}</b>
        <span>${t.res_full} ${t.stored}</span><b>${It(e,"res_dist_full","mm")}</b>
      </div>
      <div class="actions">
        ${k(e,"cal_res_empty",t.save_empty,`${t.res_empty}: ${nt(e,"sensor_reservoir")}?`)}
        ${k(e,"cal_res_full",t.save_full,`${t.res_full}: ${nt(e,"sensor_reservoir")}?`)}
      </div>`:c}
    ${r?d`
      <h3>${t.cal_pot}</h3>
      <p class="muted">${t.ui.cal_order}</p>
      <div class="kv">
        <span>${t.measured_now}</span><b>${nt(e,"sensor_weight")}</b>
        <span>${t.cal_fc} ${t.stored}</span><b>${e.grow.pots?.[0]?.fc_measured===!1&&e.grow.pots[0].dry_weight!=null?t.ui.fc_learned:It(e,"field_capacity","g")}</b>
        <span>${t.cal_dry} ${t.stored}</span><b>${It(e,"dry_weight","g")}</b>
        ${(e.grow.pots??[]).filter(s=>s.plant_g!=null).map(s=>d`<span>${t.ui.plant_est}${(e.grow.pots?.length??0)>1?` ${s.name}`:""}</span><b>${e.number(s.plant_g,0)} g</b>`)}
      </div>
      <div class="actions">
        ${k(e,"cal_empty",t.ui.empty_pot,`${t.ui.empty_pot}: ${nt(e,"sensor_weight")}?`)}
        ${k(e,"cal_fc",t.save_fc,`${t.cal_fc}: ${nt(e,"sensor_weight")}?`)}
        ${k(e,"cal_dry",t.save_dry,`${t.cal_dry}: ${nt(e,"sensor_weight")}?`)}
        ${k(e,"reset_dryback",t.reset_dryback,`${t.reset_dryback}?`)}
      </div>
      <div class="fields">
        ${E(e,"substrate_dry_g",t.ui.substrate_dry,{hint:t.ui.substrate_dry_hint})}
        ${E(e,"runoff_bucket_l",t.ui.bucket_size,{hint:t.ui.bucket_size_hint})}
      </div>
      <div class="actions">${k(e,"bucket_emptied",t.ui.bucket_emptied)}</div>`:c}
    <h3>${t.lvpd}</h3>
    <div class="fields">${E(e,"leaf_offset",t.leaf_offset,{hint:t.leaf_hint})}</div>
  </div>`}function Dr(e){let t=e.t;return d`<div class="card">
    <h2>${t.settings_safety}</h2>
    <p class="muted">${t.safety_hint}</p>
    <div class="fields">
      ${E(e,"max_shot_seconds",t.max_shot_seconds)}
      ${E(e,"max_shots_per_day",t.max_shots_per_day)}
      ${E(e,"max_daily_runtime_min",t.max_daily_runtime)}
      ${E(e,"max_saturation_pct",t.max_saturation)}
      ${E(e,"dripper_flow_ml_min",t.dripper_flow,{hint:t.dripper_flow_hint})}
    </div>
  </div>`}function Mr(e){let t=e.t;return d`<div class="card">
    <h2>${t.settings_grow}</h2>
    <div class="fields">
      ${E(e,"container_size_ml",t.container_size)}
      ${E(e,"tank_volume_l",t.tank_volume)}
      ${E(e,"power_price",t.power_price)}
    </div>
  </div>`}function Rr(e){let t=e.t,n=!!e.grow.sources?.device_pump,r=e.state("test_status");return d`<div class="card">
    <h2>${t.settings_tools}</h2>
    ${r&&r.state!=="unknown"?d`<div class="kv">
      <span>${t.test_result}</span><b>${t.test_states[r.state]??r.state}</b></div>`:c}
    <div class="actions">
      ${k(e,"test_setup",t.test_setup,t.confirm_test_setup)}
      ${k(e,"test_pump",t.test_pump,t.confirm_test_pump,!n)}
      ${n?c:d`<span class="muted">${t.no_pump}</span>`}
    </div>
    <div class="actions">
      ${k(e,"export_csv",t.export_csv)}
      ${k(e,"mute_alerts",t.mute_alerts)}
    </div>
    <div class="actions isolated">
      ${k(e,"archive_grow",t.archive_grow,t.confirm_archive)}
    </div>
  </div>`}function wn(e){return d`<div class="cols wide">
    <div class="col">${Ar(e)}${Pr(e)}${Mr(e)}</div>
    <div class="col">${zr(e)}${Dr(e)}${Rr(e)}</div>
  </div>`}var Lr=300*1e3,$n=3600*1e3,xn=216,kn="precision_grow_panel_grow",Sn="precision_grow_panel_tab",me=["overview","irrigation","rootzone","climate","nutrients","log","reports","settings"],Hr={overview:()=>Ye,irrigation:e=>Je({grow:e}),rootzone:()=>fn,climate:()=>rn,nutrients:()=>ln,log:()=>null,reports:()=>hn,settings:()=>null},Nr={energy:"reports"};function Br(){let e=localStorage.getItem(Sn)??"",t=Nr[e]??e;return me.includes(t)?t:"overview"}var At=class extends R{constructor(){super();this.narrow=!1;this._grows=null;this._selected=localStorage.getItem(kn);this._tab=Br();this._error=null;this._history={};this.addEventListener("pg-tab",n=>{let r=n.detail?.tab;me.includes(r)&&(this._setTab(r),this.renderRoot.querySelector(".content")?.scrollIntoView?.({block:"start"}))})}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>this._refresh(),Lr)}disconnectedCallback(){super.disconnectedCallback(),this._timer&&window.clearInterval(this._timer)}firstUpdated(){this._refresh()}updated(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let n=this.renderRoot.querySelector(".tabs button.active");if(n&&n!==this._shownTab){this._shownTab=n;let r=n.parentElement;r.scrollLeft=n.offsetLeft-(r.clientWidth-n.offsetWidth)/2}}get _t(){return Oe(this.hass?.locale?.language??this.hass?.language)}get _grow(){if(this._grows?.length)return this._grows.find(n=>n.entry_id===this._selected)??this._grows[0]}async _refresh(){if(this.hass){try{let n=await this.hass.callWS({type:"precision_grow/grows"});this._grows=n.grows,this._error=null}catch(n){this._error=`${this._t.error}: ${n?.message??n}`;return}await this._loadHistory()}}async _loadHistory(){let n=this._grow,r=n?Hr[this._tab](n):null;if(!n||!r)return;let s=new Map;for(let[a,o]of Object.entries(r)){let l=n.entities[a];l&&s.set(o,[...s.get(o)??[],l])}if(!s.size){this._history={};return}let i=Date.now();try{let a=await Promise.all([...s.entries()].map(async([o,l])=>{let u=await this.hass.callWS({type:"history/history_during_period",start_time:new Date(i-Math.min(o,xn)*$n).toISOString(),end_time:new Date(i).toISOString(),entity_ids:l,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});return o>xn?this._withStatistics(u,l,i-o*$n):u}));this._history=Object.assign({},...a)}catch{this._history={}}}async _withStatistics(n,r,s){let i={};try{i=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(s).toISOString(),statistic_ids:r,period:"hour",types:["mean","state"]})}catch{return n}let a={...n};for(let o of r){let l=n[o]??[],u=l.length?l[0].lu:1/0,p=(i[o]??[]).map(h=>({s:String(h.mean??h.state??""),lu:h.start/1e3})).filter(h=>h.s!==""&&h.lu<u);a[o]=[...p,...l]}return a}_select(n){this._selected=n.target.value,localStorage.setItem(kn,this._selected),this._refresh()}_setTab(n){n!==this._tab&&(this._tab=n,localStorage.setItem(Sn,n),this._history={},this._refresh())}_toolbar(n){let r=this._t;return d`
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <div class="title">Precision Grow</div>
        ${this._grows&&this._grows.length>1?d`<select class="growsel" @change=${this._select} aria-label="Grow">
              ${this._grows.map(s=>d`<option value=${s.entry_id}
                ?selected=${s.entry_id===n?.entry_id}>${s.title}</option>`)}
            </select>`:n?d`<div class="growname">${n.title}</div>`:c}
      </div>
      ${n?d`<nav class="tabs" role="tablist">
        ${me.map(s=>d`<button role="tab" aria-selected=${s===this._tab}
          class=${s===this._tab?"active":""} @click=${()=>this._setTab(s)}>${r.tabs[s]}</button>`)}
      </nav>`:c}`}_status(n){let r=this._t,s=r.ui,i=n.grow,a=n.num("week_in_phase"),o=n.num("day_in_phase"),l=n.num("day_total"),u=n.state("steering_mode")?.state,p=n.state("p_phase")?.state??i.history?.day?.phase??null,h=n.state("auto_irrigation"),g=n.state("irrigation_locked")?.state==="on",_=["pot_off","plant_work"].includes(n.state("steering_status")?.state??""),b=n.state("alert_level"),v=b?.attributes.count??0,D=[a!==null?y(s.week,{n:a}):"",o!==null?y(s.day_n,{n:o}):""].filter(Boolean).join(", ");return d`<section class="status wide" style="--phase:${Ft[i.phase]??"var(--divider-color)"}">
      <div class="srow">
        <div class="sphase">
          <span class="pname">${r.phases[i.phase]??i.phase}</span>
          ${D?d`<span class="pweek">${D}</span>`:c}
          ${l!==null?d`<span class="pday">${y(s.grow_day,{n:l})}</span>`:c}
        </div>
        <div class="chips">
          ${u?d`<button class="chip" @click=${()=>n.moreInfo("steering_mode")}>${r.modes[u]??u}</button>`:c}
          ${p?d`<button class="chip" title=${s.p_desc[p]??""} @click=${()=>n.moreInfo("p_phase")}>${p} ${s.p_short[p]??""}</button>`:c}
          ${h?d`<button class="chip ${_?"warning":g?"critical":h.state==="on"?"on":""}"
            @click=${()=>n.goTab("irrigation")}><span class="led"></span>${_?s.paused:g?s.locked:h.state==="on"?s.auto_on:s.auto_off}</button>`:c}
          ${b?d`<button class="chip ${b.state}" @click=${()=>n.moreInfo("alert_level")}>
            ${v?`${r.alerts}: ${v}`:r.no_alerts}</button>`:c}
        </div>
      </div>
      ${this._dayStrip(n)}
    </section>`}_dayStrip(n){let r=this._t.ui,s=Date.now(),i=xt(n.grow.history?.day,s);if(!i)return c;let a=i.off-i.on,o=_=>Math.min(100,Math.max(0,(_-i.on)/a*100)),l=_=>new Date(_).toLocaleTimeString(n.lang,{hour:"2-digit",minute:"2-digit"}),u=s>=i.off||s<i.on,p=n.grow.history?.day?.planned_last_shot_at,h=p?Date.parse(p):NaN,g=!u&&!isNaN(h)&&h>i.on&&h<i.off;return d`<div class="daystrip ${u?"night":""}">
      <div class="dbar">
        ${i.phases.map(_=>{let b=!u&&s>=_.start&&s<_.end;return d`<div class="pseg ${_.end>=i.off?"last":""} ${b?"cur":""} ${_.future&&!u?"future":""} ${_.end<=s||u?"past":""}"
            style="left:${o(_.start)}%;width:calc(${o(_.end)-o(_.start)}% - ${_.end<i.off?2:0}px)" title=${`${_.phase}: ${r.p_desc[_.phase]}`}>
            ${o(_.end)-o(_.start)>6?d`<span>${_.phase}</span>`:c}</div>`})}
        ${g?d`<div class="plan" style="left:${o(h)}%"></div>`:c}
        ${u?c:d`<div class="now" style="left:${o(s)}%"><span>${r.now}</span></div>`}
      </div>
      <div class="times">
        <span>${r.lights_on} ${l(i.on)}</span>
        ${u?d`<span>${r.night}</span>`:c}
        <span>${r.lights_off} ${l(i.off)}</span>
      </div>
      ${g?d`<div class="planrow"><span style="left:clamp(84px, ${o(h)}%, calc(100% - 84px))">${y(r.planned_last,{time:l(h)})}</span></div>`:c}
    </div>`}_body(n){switch(this._tab){case"irrigation":return Qe(n);case"rootzone":return vn(n);case"climate":return sn(n);case"nutrients":return dn(n);case"log":return on(n);case"reports":return mn(n);case"settings":return wn(n);default:return Xe(n)}}render(){let n=this._t;if(this._error)return d`${this._toolbar(void 0)}<div class="msg">${this._error}</div>`;if(this._grows===null)return d`${this._toolbar(void 0)}<div class="msg">${n.loading}</div>`;let r=this._grow;if(!r)return d`${this._toolbar(void 0)}<div class="msg">${n.no_grow}</div>`;let s=new Lt(this.hass,r,n,this._history,this);return d`${this._toolbar(r)}
      <div class="content">
        ${this._tab==="overview"||this._tab==="irrigation"?this._status(s):c}
        ${this._body(s)}
      </div>`}};At.properties={hass:{attribute:!1},narrow:{type:Boolean},_grows:{state:!0},_selected:{state:!0},_tab:{state:!0},_error:{state:!0},_history:{state:!0}},At.styles=N`
    :host {
      display: block; background: var(--primary-background-color); min-height: 100vh;
      color: var(--primary-text-color); font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, inherit));
      -webkit-font-smoothing: antialiased;
      /* validated categorical order (dataviz palette), light */
      --pg-s1: #257de0; --pg-s2: #f47230; --pg-s3: #00b894; --pg-s4: #f2a600; --pg-s5: #ee7fac; --pg-s6: #6a4ce2;
      --pg-good-area: color-mix(in srgb, var(--success-color, #43a047) 16%, transparent);
      --pg-radius: var(--ha-card-border-radius, 12px);
      /* inset tiles: a light tint keeps secondary text readable in every theme */
      --pg-inset: color-mix(in srgb, var(--secondary-background-color) 35%, var(--card-background-color));
      accent-color: var(--primary-color);
    }
    :host([dark]) {
      --pg-s1: #338ced; --pg-s2: #e76624; --pg-s3: #00a888; --pg-s4: #d28e05; --pg-s5: #e24d8b; --pg-s6: #9887ef;
      --pg-good-area: color-mix(in srgb, var(--success-color, #43a047) 22%, transparent);
      --pg-region-opacity: 0.05;
    }
    ::selection { background: color-mix(in srgb, var(--primary-color) 30%, transparent); }

    /* shell */
    .toolbar { display: flex; align-items: center; height: var(--header-height, 56px); padding: 0 12px;
      background: var(--app-header-background-color, var(--primary-color));
      color: var(--app-header-text-color, var(--text-primary-color)); gap: 8px; }
    .title { font-size: 20px; flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .growname { font-size: 14px; opacity: 0.85; white-space: nowrap; }
    .growsel { font: inherit; font-size: 14px; background: transparent; color: inherit; border: 1px solid currentColor;
      border-radius: 6px; padding: 4px 8px; max-width: 45vw; }
    .growsel option { color: var(--primary-text-color); background: var(--card-background-color); }
    .tabs { display: flex; gap: 2px; padding: 0 8px; overflow-x: auto; scrollbar-width: none;
      background: var(--app-header-background-color, var(--primary-color));
      border-bottom: var(--app-header-border-bottom, 1px solid var(--divider-color)); position: sticky; top: 0; z-index: 2; }
    .tabs::-webkit-scrollbar { display: none; }
    .tabs button { all: unset; cursor: pointer; padding: 12px 12px 10px; font-size: 14px; white-space: nowrap;
      color: var(--app-header-text-color, var(--text-primary-color)); opacity: 0.72;
      border-bottom: 2px solid transparent; transition: opacity 0.15s ease-out; }
    .tabs button:hover { opacity: 1; }
    .tabs button.active { opacity: 1; border-bottom-color: currentColor; font-weight: 500; }
    .tabs button:focus-visible { outline: 2px solid currentColor; outline-offset: -4px; border-radius: 4px; }

    .content { container-type: inline-size; display: grid; gap: 12px; padding: 16px; max-width: 1360px; margin: 0 auto; box-sizing: border-box;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 440px), 1fr)); align-items: start; }
    .wide { grid-column: 1 / -1; }
    /* two stacks of cards: short cards do not leave a hole next to a tall one */
    .cols { display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); align-items: start; }
    .col { display: grid; gap: 12px; min-width: 0; }
    @container (min-width: 880px) { .cols { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    .msg { padding: 24px 16px; color: var(--secondary-text-color); }

    /* status tag */
    .status { background: var(--card-background-color); border-radius: var(--pg-radius);
      border: 1px solid var(--divider-color); box-shadow: var(--ha-card-box-shadow, none);
      padding: 14px 16px 12px; position: relative; overflow: hidden; }
    .srow { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; }
    .sphase { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; }
    .pname { font-size: 20px; font-weight: 500; letter-spacing: -0.01em; background: var(--phase); color: #1f1f1f;
      padding: 2px 12px 3px; border-radius: 8px; align-self: center; }
    .pweek { font-size: 15px; }
    .pday { font-size: 13px; color: var(--secondary-text-color); }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .chip { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size: 13px;
      padding: 4px 10px; border-radius: 14px; border: 1px solid var(--divider-color); color: var(--primary-text-color); }
    .chip:hover { background: var(--secondary-background-color); }
    .chip:focus-visible { outline: 2px solid var(--primary-color); }
    .chip .led { width: 8px; height: 8px; border-radius: 50%; background: var(--disabled-text-color, #9e9e9e); }
    .chip.on .led { background: var(--success-color, #43a047); }
    .chip.critical { background: var(--error-color, #db4437); border-color: transparent; color: #fff; }
    .chip.critical .led { background: #fff; }
    .chip.warning { background: color-mix(in srgb, var(--warning-color, #ffa000) 22%, transparent);
      border-color: color-mix(in srgb, var(--warning-color, #ffa000) 60%, transparent); }

    .daystrip { margin-top: 26px; }
    .daystrip.night { margin-top: 14px; }
    .dbar { position: relative; height: 26px; border-radius: 6px; background: var(--secondary-background-color); }
    .pseg { position: absolute; top: 0; bottom: 0; box-sizing: border-box;
      background: color-mix(in srgb, var(--primary-text-color) 9%, transparent); display: flex; align-items: center;
      justify-content: center; font-size: 12px; color: var(--secondary-text-color); overflow: hidden; }
    .pseg:first-child { border-radius: 6px 0 0 6px; }
    .pseg.last { border-radius: 0 6px 6px 0; }
    .pseg.future { background: transparent; border: 1px dashed var(--divider-color); }
    .pseg.cur { background: color-mix(in srgb, var(--primary-color) 22%, transparent); color: var(--primary-text-color); font-weight: 500; }
    .now { position: absolute; top: -4px; bottom: -4px; width: 2px; background: var(--primary-color); transform: translateX(-1px); }
    .now span { position: absolute; bottom: 100%; left: 50%; transform: translateX(-50%); font-size: 11px; color: var(--primary-color);
      font-weight: 500; margin-bottom: 1px; white-space: nowrap; }
    .plan { position: absolute; top: 0; bottom: -5px; width: 0; border-left: 1px dashed var(--primary-text-color); }
    .daystrip.night .pseg { opacity: 0.6; }
    .times { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--secondary-text-color);
      margin-top: 6px; font-variant-numeric: tabular-nums; }
    .planrow { position: relative; height: 16px; margin-top: 2px; font-size: 12px; color: var(--primary-text-color);
      font-variant-numeric: tabular-nums; }
    .planrow span { position: absolute; transform: translateX(-50%); white-space: nowrap; }

    /* cards */
    .card { background: var(--card-background-color); border-radius: var(--pg-radius);
      box-shadow: var(--ha-card-box-shadow, none); border: 1px solid var(--divider-color); padding: 16px; min-width: 0; }
    h2 { margin: 0 0 12px; font-size: 16px; font-weight: 500; line-height: 1.3; }
    h3 { margin: 18px 0 8px; font-size: 13px; font-weight: 500; color: var(--secondary-text-color); }
    .cardhead { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; }
    .cardhead h2 { margin: 0; }
    .muted { color: var(--secondary-text-color); font-size: 13px; line-height: 1.45; margin: 0 0 8px; }
    .empty { color: var(--secondary-text-color); font-size: 13px; line-height: 1.45; margin: 4px 0; padding: 12px;
      border: 1px dashed var(--divider-color); border-radius: 8px; }
    .note { color: var(--secondary-text-color); font-size: 13px; margin: 0 4px; }
    .small { font-size: 12px; }

    /* to do */
    .todo h2 { display: flex; align-items: center; gap: 8px; }
    .count { font-size: 12px; font-weight: 500; min-width: 20px; height: 20px; border-radius: 10px; padding: 0 6px;
      box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center;
      background: var(--primary-color); color: var(--text-primary-color, #fff); }
    .todo ul { list-style: none; margin: 0; padding: 0; }
    .todo li { display: grid; grid-template-columns: 10px 1fr auto; gap: 4px 12px; align-items: center; padding: 10px 0;
      border-top: 1px solid var(--divider-color); }
    .todo li:first-child { border-top: none; padding-top: 2px; }
    .sev { width: 10px; height: 10px; border-radius: 50%; background: var(--info-color, #039be5); align-self: start; margin-top: 5px; }
    .sev.warning { background: var(--warning-color, #ffa000); }
    .sev.critical { background: var(--error-color, #db4437); box-shadow: 0 0 0 3px color-mix(in srgb, var(--error-color, #db4437) 25%, transparent); }
    .sev.ok { background: var(--success-color, #43a047); align-self: center; margin: 0; }
    .ttl { font-size: 15px; font-weight: 500; }
    .why { font-size: 13px; color: var(--secondary-text-color); line-height: 1.4; margin-top: 2px; }
    .do { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; }
    .todo.calm { grid-column: 1 / -1; display: flex; align-items: center; gap: 10px; font-size: 14px;
      color: var(--secondary-text-color); padding: 2px 4px; }
    @media (max-width: 560px) {
      .todo li { grid-template-columns: 10px 1fr; }
      .do { grid-column: 2; justify-content: flex-start; }
    }

    /* overview: to do beside the readings on wide screens */
    .ov { display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); }
    .ov .todo ul { display: block; }
    @container (min-width: 880px) {
      .ov:not(.calm) { grid-template-columns: minmax(300px, 1fr) minmax(0, 2fr); }
      .ov .ov-read { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }

    /* readings: the care scale */
    .readings, .tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 168px), 1fr)); gap: 8px; }
    .readings.wide { gap: 12px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 168px), 1fr)); }
    .card .readings, .card .tiles { margin-bottom: 4px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 140px), 1fr)); }
    @container (min-width: 880px) {
      .card .readings.three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .readings.wide.four { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    }
    @container (max-width: 520px) {
      /* two per row: an odd last tile takes the full row */
      .readings > :last-child:nth-child(odd) { grid-column: 1 / -1; }
    }
    .reading, .tile { all: unset; box-sizing: border-box; display: flex; flex-direction: column; gap: 6px; min-width: 0;
      padding: 12px 14px; border-radius: var(--pg-radius); background: var(--card-background-color);
      border: 1px solid var(--divider-color); cursor: pointer; transition: border-color 0.15s ease-out; }
    /* some themes give the inset surface (almost) the card colour: keep an outline */
    .card .reading, .card .tile { background: var(--pg-inset);
      border-color: color-mix(in srgb, var(--divider-color) 70%, transparent); }
    .reading:hover { border-color: var(--secondary-text-color); }
    .reading:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .tile.static { cursor: default; }
    .rhead { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 2px 8px; }
    .rlabel, .tlabel { font-size: 12px; color: var(--secondary-text-color); line-height: 1.3; }
    .rstate { font-size: 12px; color: var(--secondary-text-color); white-space: nowrap; display: inline-flex; align-items: center; gap: 5px; }
    .rstate::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: var(--success-color, #43a047); }
    .reading.neutral .rstate::before { background: var(--disabled-text-color, #9e9e9e); }
    .reading.off .rstate, .reading.warning .rstate { color: var(--primary-text-color); font-weight: 500; }
    .reading.off .rstate::before, .reading.warning .rstate::before { background: var(--warning-color, #ffa000); }
    .reading.critical .rstate::before { background: var(--error-color, #db4437); }
    .reading.critical { border-color: var(--error-color, #db4437); }
    .rval, .tval { font-size: 24px; line-height: 1.15; font-variant-numeric: tabular-nums; letter-spacing: -0.01em;
      overflow-wrap: anywhere; }
    .rval.txt { font-size: 17px; line-height: 1.3; }
    .rval small, .tval small { font-size: 13px; color: var(--secondary-text-color); margin-left: 4px; letter-spacing: 0; }
    .tval.small { font-size: 16px; }
    .rsub, .tsub { font-size: 12px; color: var(--secondary-text-color); line-height: 1.35; }
    .scale { position: relative; height: 6px; border-radius: 3px; margin: 4px 0 2px;
      background: color-mix(in srgb, var(--primary-text-color) 10%, transparent); }
    .scale.meter .fillbar { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 3px; background: var(--pg-s1); }
    .reading.warning .fillbar { background: var(--warning-color, #ffa000); }
    .reading.critical .fillbar { background: var(--error-color, #db4437); }
    .scale .zone { position: absolute; top: 0; bottom: 0; border-radius: 3px;
      background: color-mix(in srgb, var(--success-color, #43a047) 45%, transparent); }
    .scale .mark { position: absolute; top: -4px; width: 4px; height: 14px; border-radius: 2px; transform: translateX(-50%);
      background: var(--primary-text-color); box-shadow: 0 0 0 2px var(--card-background-color); }
    .card .scale .mark { box-shadow: 0 0 0 2px var(--pg-inset); }
    .reading.ok .mark { background: var(--success-color, #43a047); }
    .reading.off .mark, .reading.warning .mark { background: var(--warning-color, #ffa000); }
    .reading.critical .mark { background: var(--error-color, #db4437); }
    .reading.missing { border-style: dashed; background: transparent; }
    .card .reading.missing { border-color: var(--divider-color); }
    .rmiss { font-size: 14px; line-height: 1.35; color: var(--primary-text-color); }

    /* controls */
    .switches { display: grid; gap: 0; margin: -4px 0 12px; }
    .row { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--divider-color); }
    .row > span:first-child { flex: 1; }
    .row small { display: block; font-size: 12px; color: var(--secondary-text-color); line-height: 1.35; margin-top: 1px; }
    .badge { font-size: 12px; padding: 2px 8px; border-radius: 10px; background: var(--secondary-background-color); }
    .badge.critical { background: var(--error-color, #db4437); color: #fff; }
    .potsel { display: inline-flex; border: 1px solid var(--divider-color); border-radius: 8px; overflow: hidden; }
    .potsel button { all: unset; cursor: pointer; padding: 6px 12px; font-size: 13px; color: var(--secondary-text-color); }
    .potsel button + button { border-left: 1px solid var(--divider-color); }
    .potsel button.on { background: color-mix(in srgb, var(--primary-color) 16%, transparent); color: var(--primary-text-color); font-weight: 500; }
    .potsel button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
    .tbl { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 12px; font-variant-numeric: tabular-nums; }
    .tbl th { text-align: left; font-weight: 500; color: var(--secondary-text-color); padding: 6px 8px 6px 0; }
    .tbl td { padding: 8px 8px 8px 0; border-top: 1px solid var(--divider-color); vertical-align: top; }
    .tbl:first-child, h2 + .tbl { margin-top: 0; }
    .tbl small { display: block; font-size: 11px; color: var(--secondary-text-color); }
    .tbl td:first-child { white-space: nowrap; }
    .tbl .off { font-weight: 500; }
    .tbl .off small { color: var(--primary-text-color); font-weight: 400; }
    .tbl .off small::before { content: ""; display: inline-block; width: 6px; height: 6px; border-radius: 50%;
      background: var(--warning-color, #ffa000); margin-right: 4px; vertical-align: 1px; }
    .tbl + .muted { margin: 10px 0 0; }

    form { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px; align-items: end; }
    label { display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--secondary-text-color); }
    label.wide { grid-column: 1 / -1; }
    label.check { flex-direction: row; align-items: center; gap: 8px; font-size: 14px; color: var(--primary-text-color); }
    label.check input { width: 18px; height: 18px; margin: 0; }
    input, textarea { font: inherit; font-size: 15px; color: var(--primary-text-color);
      background: var(--secondary-background-color); border: 1px solid var(--divider-color);
      border-radius: 8px; padding: 8px 10px; box-sizing: border-box; width: 100%; }
    input:not([type=checkbox]), select.input { height: 40px; }
    input:focus, textarea:focus, select.input:focus { outline: 2px solid var(--primary-color); outline-offset: -1px; border-color: transparent; }
    input:user-invalid { border-color: var(--error-color, #db4437); }
    .card .tiles.two { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 12px; }
    .readings + .empty { margin-top: 12px; }
    form button { font: inherit; cursor: pointer; height: 40px; padding: 0 18px; border: none; border-radius: 8px;
      background: var(--primary-color); color: var(--text-primary-color, #fff); justify-self: start; font-weight: 500; }
    form button:disabled { opacity: 0.5; cursor: default; }
    .bars { display: flex; flex-direction: column; gap: 6px; }
    .bars .bar { all: unset; cursor: pointer; display: grid; grid-template-columns: minmax(80px, 30%) 1fr auto;
      gap: 8px; align-items: center; font-size: 13px; }
    .bname { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .btrack { height: 8px; border-radius: 4px; background: var(--secondary-background-color); overflow: hidden; }
    .btrack span { display: block; height: 100%; background: var(--pg-s4); }
    .bval { font-variant-numeric: tabular-nums; }
    .list { list-style: none; margin: 0; padding: 0; font-size: 13px; }
    .list li { display: flex; gap: 10px; align-items: center; padding: 6px 0; border-bottom: 1px solid var(--divider-color); }
    .list li:last-child { border-bottom: none; }
    .list .grow { flex: 1; }
    .swatch { width: 10px; height: 10px; border-radius: 2px; }
    .timeline { display: flex; height: 14px; border-radius: 7px; overflow: hidden; margin-bottom: 8px; gap: 2px; }
    .timeline .seg { min-width: 2px; }
    .diary { display: grid; gap: 20px 32px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 380px), 1fr)); }
    .entry { display: flex; gap: 12px; font-size: 14px; line-height: 1.45; }
    .entry .ev { display: grid; grid-template-columns: 38px 1fr; font-size: 13px; font-variant-numeric: tabular-nums; }
    .entry .ev span:first-child { color: var(--secondary-text-color); }
    .entry img { width: 72px; height: 72px; object-fit: cover; border-radius: 8px; flex: none;
      background: var(--secondary-background-color); }
    .edate { font-weight: 500; }
    .fields { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 150px), 1fr)); gap: 0 12px; }
    /* label, input and hint share their rows across the grid: inputs line up under long labels */
    .field { display: grid; grid-row: span 3; grid-template-rows: subgrid; gap: 4px; margin-bottom: 10px; }
    .field label { display: contents; }
    .field .ftext { font-size: 12px; color: var(--secondary-text-color); align-self: end; line-height: 1.3; }
    .field.solo { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
    .field.solo label { display: flex; width: 100%; }
    .hint { font-size: 12px; color: var(--secondary-text-color); line-height: 1.35; }
    .actions.isolated { margin-top: 20px; padding-top: 12px; border-top: 1px solid var(--divider-color); }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 8px 0; }
    button.action { font: inherit; font-size: 14px; cursor: pointer; padding: 7px 14px; border-radius: 8px;
      border: 1px solid var(--divider-color); background: var(--card-background-color);
      color: var(--primary-color); font-weight: 500; white-space: nowrap; }
    button.action:hover { background: color-mix(in srgb, var(--primary-color) 8%, transparent); }
    button.action:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    button.action:disabled { opacity: 0.5; cursor: default; }
    select.input { font: inherit; font-size: 15px; color: var(--primary-text-color);
      background: var(--secondary-background-color); border: 1px solid var(--divider-color);
      border-radius: 8px; padding: 8px; box-sizing: border-box; width: 100%; }
    .kv { display: grid; grid-template-columns: fit-content(45%) 1fr; gap: 4px 12px; font-size: 13px; margin: 6px 0; }
    .kv span { color: var(--secondary-text-color); }
    .kv b { font-weight: 500; font-variant-numeric: tabular-nums; }
    .alert { padding: 8px 12px; border-radius: 8px; margin-top: 6px; font-size: 14px;
      background: color-mix(in srgb, var(--info-color, #039be5) 12%, transparent); }
    .alert.warning { background: color-mix(in srgb, var(--warning-color, #ffa000) 16%, transparent); }
    .alert.critical { background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent); }
  `;customElements.get("precision-grow-panel")||customElements.define("precision-grow-panel",At);
