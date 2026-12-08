var St=globalThis,Tt=St.ShadowRoot&&(St.ShadyCSS===void 0||St.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ft=Symbol(),ue=new WeakMap,dt=class{constructor(t,r,n){if(this._$cssResult$=!0,n!==Ft)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=r}get styleSheet(){let t=this.o,r=this.t;if(Tt&&t===void 0){let n=r!==void 0&&r.length===1;n&&(t=ue.get(r)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&ue.set(r,t))}return t}toString(){return this.cssText}},pe=e=>new dt(typeof e=="string"?e:e+"",void 0,Ft),N=(e,...t)=>{let r=e.length===1?e[0]:t.reduce((n,s,i)=>n+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[i+1],e[0]);return new dt(r,e,Ft)},he=(e,t)=>{if(Tt)e.adoptedStyleSheets=t.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(let r of t){let n=document.createElement("style"),s=St.litNonce;s!==void 0&&n.setAttribute("nonce",s),n.textContent=r.cssText,e.appendChild(n)}},Bt=Tt?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let r="";for(let n of t.cssRules)r+=n.cssText;return pe(r)})(e):e;var{is:hr,defineProperty:mr,getOwnPropertyDescriptor:gr,getOwnPropertyNames:_r,getOwnPropertySymbols:fr,getPrototypeOf:br}=Object,Ct=globalThis,me=Ct.trustedTypes,yr=me?me.emptyScript:"",vr=Ct.reactiveElementPolyfillSupport,ct=(e,t)=>e,Vt={toAttribute(e,t){switch(t){case Boolean:e=e?yr:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let r=e;switch(t){case Boolean:r=e!==null;break;case Number:r=e===null?null:Number(e);break;case Object:case Array:try{r=JSON.parse(e)}catch{r=null}}return r}},_e=(e,t)=>!hr(e,t),ge={attribute:!0,type:String,converter:Vt,reflect:!1,useDefault:!1,hasChanged:_e};Symbol.metadata??=Symbol("metadata"),Ct.litPropertyMetadata??=new WeakMap;var B=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,r=ge){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(t,r),!r.noAccessor){let n=Symbol(),s=this.getPropertyDescriptor(t,n,r);s!==void 0&&mr(this.prototype,t,s)}}static getPropertyDescriptor(t,r,n){let{get:s,set:i}=gr(this.prototype,t)??{get(){return this[r]},set(a){this[r]=a}};return{get:s,set(a){let o=s?.call(this);i?.call(this,a),this.requestUpdate(t,o,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ge}static _$Ei(){if(this.hasOwnProperty(ct("elementProperties")))return;let t=br(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(ct("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ct("properties"))){let r=this.properties,n=[..._r(r),...fr(r)];for(let s of n)this.createProperty(s,r[s])}let t=this[Symbol.metadata];if(t!==null){let r=litPropertyMetadata.get(t);if(r!==void 0)for(let[n,s]of r)this.elementProperties.set(n,s)}this._$Eh=new Map;for(let[r,n]of this.elementProperties){let s=this._$Eu(r,n);s!==void 0&&this._$Eh.set(s,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let r=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let s of n)r.unshift(Bt(s))}else t!==void 0&&r.push(Bt(t));return r}static _$Eu(t,r){let n=r.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,r=this.constructor.elementProperties;for(let n of r.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return he(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,r,n){this._$AK(t,n)}_$ET(t,r){let n=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,n);if(s!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:Vt).toAttribute(r,n.type);this._$Em=t,i==null?this.removeAttribute(s):this.setAttribute(s,i),this._$Em=null}}_$AK(t,r){let n=this.constructor,s=n._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let i=n.getPropertyOptions(s),a=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Vt;this._$Em=s;let o=a.fromAttribute(r,i.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,r,n,s=!1,i){if(t!==void 0){let a=this.constructor;if(s===!1&&(i=this[t]),n??=a.getPropertyOptions(t),!((n.hasChanged??_e)(i,r)||n.useDefault&&n.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,n))))return;this.C(t,r,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,r,{useDefault:n,reflect:s,wrapped:i},a){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??r??this[t]),i!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(r=void 0),this._$AL.set(t,r)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,i]of this._$Ep)this[s]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[s,i]of n){let{wrapped:a}=i,o=this[s];a!==!0||this._$AL.has(s)||o===void 0||this.C(s,void 0,i,o)}}let t=!1,r=this._$AL;try{t=this.shouldUpdate(r),t?(this.willUpdate(r),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(r)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(r)}willUpdate(t){}_$AE(t){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(r=>this._$ET(r,this[r])),this._$EM()}updated(t){}firstUpdated(t){}};B.elementStyles=[],B.shadowRootOptions={mode:"open"},B[ct("elementProperties")]=new Map,B[ct("finalized")]=new Map,vr?.({ReactiveElement:B}),(Ct.reactiveElementVersions??=[]).push("2.1.2");var qt=globalThis,fe=e=>e,Et=qt.trustedTypes,be=Et?Et.createPolicy("lit-html",{createHTML:e=>e}):void 0,ke="$lit$",V=`lit$${Math.random().toFixed(9).slice(2)}$`,Se="?"+V,$r=`<${Se}>`,G=document,pt=()=>G.createComment(""),ht=e=>e===null||typeof e!="object"&&typeof e!="function",Yt=Array.isArray,wr=e=>Yt(e)||typeof e?.[Symbol.iterator]=="function",Wt=`[ 	
\f\r]`,ut=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ye=/-->/g,ve=/>/g,U=RegExp(`>|${Wt}(?:([^\\s"'>=/]+)(${Wt}*=${Wt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),$e=/'/g,we=/"/g,Te=/^(?:script|style|textarea|title)$/i,Jt=e=>(t,...r)=>({_$litType$:e,strings:t,values:r}),d=Jt(1),x=Jt(2),Cn=Jt(3),K=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),xe=new WeakMap,j=G.createTreeWalker(G,129);function Ce(e,t){if(!Yt(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return be!==void 0?be.createHTML(t):t}var xr=(e,t)=>{let r=e.length-1,n=[],s,i=t===2?"<svg>":t===3?"<math>":"",a=ut;for(let o=0;o<r;o++){let l=e[o],u,p,g=-1,h=0;for(;h<l.length&&(a.lastIndex=h,p=a.exec(l),p!==null);)h=a.lastIndex,a===ut?p[1]==="!--"?a=ye:p[1]!==void 0?a=ve:p[2]!==void 0?(Te.test(p[2])&&(s=RegExp("</"+p[2],"g")),a=U):p[3]!==void 0&&(a=U):a===U?p[0]===">"?(a=s??ut,g=-1):p[1]===void 0?g=-2:(g=a.lastIndex-p[2].length,u=p[1],a=p[3]===void 0?U:p[3]==='"'?we:$e):a===we||a===$e?a=U:a===ye||a===ve?a=ut:(a=U,s=void 0);let f=a===U&&e[o+1].startsWith("/>")?" ":"";i+=a===ut?l+$r:g>=0?(n.push(u),l.slice(0,g)+ke+l.slice(g)+V+f):l+V+(g===-2?o:f)}return[Ce(e,i+(e[r]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},mt=class e{constructor({strings:t,_$litType$:r},n){let s;this.parts=[];let i=0,a=0,o=t.length-1,l=this.parts,[u,p]=xr(t,r);if(this.el=e.createElement(u,n),j.currentNode=this.el.content,r===2||r===3){let g=this.el.content.firstChild;g.replaceWith(...g.childNodes)}for(;(s=j.nextNode())!==null&&l.length<o;){if(s.nodeType===1){if(s.hasAttributes())for(let g of s.getAttributeNames())if(g.endsWith(ke)){let h=p[a++],f=s.getAttribute(g).split(V),v=/([.?@])?(.*)/.exec(h);l.push({type:1,index:i,name:v[2],strings:f,ctor:v[1]==="."?jt:v[1]==="?"?Gt:v[1]==="@"?Kt:et}),s.removeAttribute(g)}else g.startsWith(V)&&(l.push({type:6,index:i}),s.removeAttribute(g));if(Te.test(s.tagName)){let g=s.textContent.split(V),h=g.length-1;if(h>0){s.textContent=Et?Et.emptyScript:"";for(let f=0;f<h;f++)s.append(g[f],pt()),j.nextNode(),l.push({type:2,index:++i});s.append(g[h],pt())}}}else if(s.nodeType===8)if(s.data===Se)l.push({type:2,index:i});else{let g=-1;for(;(g=s.data.indexOf(V,g+1))!==-1;)l.push({type:7,index:i}),g+=V.length-1}i++}}static createElement(t,r){let n=G.createElement("template");return n.innerHTML=t,n}};function tt(e,t,r=e,n){if(t===K)return t;let s=n!==void 0?r._$Co?.[n]:r._$Cl,i=ht(t)?void 0:t._$litDirective$;return s?.constructor!==i&&(s?._$AO?.(!1),i===void 0?s=void 0:(s=new i(e),s._$AT(e,r,n)),n!==void 0?(r._$Co??=[])[n]=s:r._$Cl=s),s!==void 0&&(t=tt(e,s._$AS(e,t.values),s,n)),t}var Ut=class{constructor(t,r){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:r},parts:n}=this._$AD,s=(t?.creationScope??G).importNode(r,!0);j.currentNode=s;let i=j.nextNode(),a=0,o=0,l=n[0];for(;l!==void 0;){if(a===l.index){let u;l.type===2?u=new gt(i,i.nextSibling,this,t):l.type===1?u=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(u=new Zt(i,this,t)),this._$AV.push(u),l=n[++o]}a!==l?.index&&(i=j.nextNode(),a++)}return j.currentNode=G,s}p(t){let r=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,r),r+=n.strings.length-2):n._$AI(t[r])),r++}},gt=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,r,n,s){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=t,this._$AB=r,this._$AM=n,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,r=this._$AM;return r!==void 0&&t?.nodeType===11&&(t=r.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,r=this){t=tt(this,t,r),ht(t)?t===c||t==null||t===""?(this._$AH!==c&&this._$AR(),this._$AH=c):t!==this._$AH&&t!==K&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):wr(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==c&&ht(this._$AH)?this._$AA.nextSibling.data=t:this.T(G.createTextNode(t)),this._$AH=t}$(t){let{values:r,_$litType$:n}=t,s=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=mt.createElement(Ce(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===s)this._$AH.p(r);else{let i=new Ut(s,this),a=i.u(this.options);i.p(r),this.T(a),this._$AH=i}}_$AC(t){let r=xe.get(t.strings);return r===void 0&&xe.set(t.strings,r=new mt(t)),r}k(t){Yt(this._$AH)||(this._$AH=[],this._$AR());let r=this._$AH,n,s=0;for(let i of t)s===r.length?r.push(n=new e(this.O(pt()),this.O(pt()),this,this.options)):n=r[s],n._$AI(i),s++;s<r.length&&(this._$AR(n&&n._$AB.nextSibling,s),r.length=s)}_$AR(t=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);t!==this._$AB;){let n=fe(t).nextSibling;fe(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},et=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,r,n,s,i){this.type=1,this._$AH=c,this._$AN=void 0,this.element=t,this.name=r,this._$AM=s,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=c}_$AI(t,r=this,n,s){let i=this.strings,a=!1;if(i===void 0)t=tt(this,t,r,0),a=!ht(t)||t!==this._$AH&&t!==K,a&&(this._$AH=t);else{let o=t,l,u;for(t=i[0],l=0;l<i.length-1;l++)u=tt(this,o[n+l],r,l),u===K&&(u=this._$AH[l]),a||=!ht(u)||u!==this._$AH[l],u===c?t=c:t!==c&&(t+=(u??"")+i[l+1]),this._$AH[l]=u}a&&!s&&this.j(t)}j(t){t===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},jt=class extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===c?void 0:t}},Gt=class extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==c)}},Kt=class extends et{constructor(t,r,n,s,i){super(t,r,n,s,i),this.type=5}_$AI(t,r=this){if((t=tt(this,t,r,0)??c)===K)return;let n=this._$AH,s=t===c&&n!==c||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,i=t!==c&&(n===c||s);s&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Zt=class{constructor(t,r,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=r,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){tt(this,t)}};var kr=qt.litHtmlPolyfillSupport;kr?.(mt,gt),(qt.litHtmlVersions??=[]).push("3.3.3");var Ee=(e,t,r)=>{let n=r?.renderBefore??t,s=n._$litPart$;if(s===void 0){let i=r?.renderBefore??null;n._$litPart$=s=new gt(t.insertBefore(pt(),i),i,void 0,r??{})}return s._$AI(e),s};var Xt=globalThis,P=class extends B{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ee(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return K}};P._$litElement$=!0,P.finalized=!0,Xt.litElementHydrateSupport?.({LitElement:P});var Sr=Xt.litElementPolyfillSupport;Sr?.({LitElement:P});(Xt.litElementVersions??=[]).push("4.2.2");var At=600,Z=56,zt=4,Ae=4,_t=class extends P{constructor(){super(...arguments);this.series=[];this.start=0;this.end=0;this.noData="No data";this.lang="en";this._hover=null}_x(r){let n=Math.max(1,this.end-this.start);return zt+(r-this.start)/n*(At-zt-Ae)}_range(r){let n=1/0,s=-1/0;for(let[,a]of r.points)a<n&&(n=a),a>s&&(s=a);if(r.band&&(n=Math.min(n,r.band[0]),s=Math.max(s,r.band[1])),!isFinite(n))return[0,1];if(s-n<1e-6)return[n-1,s+1];let i=(s-n)*.08;return[n-i,s+i]}_valueAt(r,n){let s=null;for(let[i,a]of r.points){if(i>n)break;s=a}return s}_onMove(r){let n=r.currentTarget.getBoundingClientRect(),s=(r.clientX-n.left)/n.width;this._hover=this.start+Math.min(1,Math.max(0,s))*(this.end-this.start)}_lane(r,n){let[s,i]=this._range(r),a=p=>Z-4-(p-s)/(i-s)*(Z-8),o=n*Z,l="";r.points.forEach(([p,g],h)=>{let f=this._x(p).toFixed(1),v=(o+a(g)).toFixed(1);if(h===0)l+=`M${f},${v}`;else{let $=(o+a(r.points[h-1][1])).toFixed(1);l+=`L${f},${$}L${f},${v}`}}),r.points.length&&(l+=`L${this._x(this.end).toFixed(1)},${(o+a(r.points[r.points.length-1][1])).toFixed(1)}`);let u=r.band?x`<rect class="band" x=${zt} width=${At-zt-Ae}
          y=${o+a(r.band[1])} height=${Math.max(0,a(r.band[0])-a(r.band[1]))}></rect>`:c;return x`
      <line class="sep" x1="0" x2=${At} y1=${o+Z} y2=${o+Z}></line>
      ${u}
      <path d=${l} stroke=${r.color} class="line"></path>`}render(){let r=this.series.filter(a=>a.points.length);if(!r.length)return d`<div class="empty">${this.noData}</div>`;let n=r.length*Z,s=this._hover!==null?this._x(this._hover):null,i=a=>a.decimals??1;return d`
      <div class="wrap">
        <div class="labels">
          ${r.map(a=>{let o=this._hover!==null?this._valueAt(a,this._hover):a.points[a.points.length-1][1];return d`<div class="label" style="height:${Z}px">
              <span class="dot" style="background:${a.color}"></span>
              <span class="name">${a.label}</span>
              <span class="val">${o===null?"\u2013":o.toLocaleString(this.lang,{minimumFractionDigits:i(a),maximumFractionDigits:i(a)})} ${a.unit}</span>
            </div>`})}
        </div>
        <svg viewBox="0 0 ${At} ${n}" preserveAspectRatio="none" style="height:${n}px"
          @pointermove=${this._onMove} @pointerleave=${()=>this._hover=null}>
          ${r.map((a,o)=>this._lane(a,o))}
          ${s!==null?x`<line class="hover" x1=${s} x2=${s} y1="0" y2=${n}></line>`:c}
        </svg>
      </div>
      <div class="axis">
        <span>${this._time(this.start)}</span>
        <span>${this._hover!==null?this._time(this._hover):""}</span>
        <span>${this._time(this.end)}</span>
      </div>`}_time(r){let n=new Date(r);return this.end-this.start>36*3600*1e3?n.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit"}):n.toLocaleTimeString(this.lang,{hour:"2-digit",minute:"2-digit"})}};_t.properties={series:{attribute:!1},start:{type:Number},end:{type:Number},noData:{type:String,attribute:"no-data"},lang:{type:String},_hover:{state:!0}},_t.styles=N`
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
  `;customElements.get("pg-chart")||customElements.define("pg-chart",_t);var k={l:44,r:10,t:20,b:22},ft=3600*1e3,H=24*ft;function Tr(e){let t=Math.pow(10,Math.floor(Math.log10(e))),r=e/t;return(r<=1?1:r<=2?2:r<=2.5?2.5:r<=5?5:10)*t}var bt=class extends P{constructor(){super(...arguments);this.series=[];this.areas=[];this.rules=[];this.spans=[];this.markers=[];this.start=0;this.end=0;this.height=200;this.unit="";this.decimals=1;this.lang="en";this.noData="No data";this.zero=!1;this.days=!1;this._w=0;this._hover=null}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(r=>{let n=Math.round(r[0].contentRect.width);n&&n!==this._w&&(this._w=n)}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}get _hasData(){return this.series.some(r=>r.points.length)}_yRange(){let r=1/0,n=-1/0,s=o=>{isFinite(o)&&(o<r&&(r=o),o>n&&(n=o))};for(let o of this.series)for(let[l,u]of o.points)l>=this.start-H&&l<=this.end+H&&s(u);for(let o of this.areas)for(let[,l,u]of o.points)s(l),s(u);for(let o of this.rules)s(o.y);if(this.zero&&s(0),!isFinite(r))return[0,1,.5];n-r<1e-6&&(r-=1,n+=1);let i=(n-r)*.08;r-=this.zero&&r>=0?0:i,n+=i;let a=Tr((n-r)/4);return[Math.floor(r/a)*a,Math.ceil(n/a)*a,a]}_fmt(r,n=this.decimals){return r.toLocaleString(this.lang,{minimumFractionDigits:n,maximumFractionDigits:n})}_time(r,n=!1){let s=new Date(r);return this.days||n?s.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit"}):s.toLocaleTimeString(this.lang,{hour:"2-digit",minute:"2-digit"})}_valueAt(r,n){if(!r.points.length)return null;if(r.kind==="bars"||r.kind==="dots"){let i=r.kind==="bars"?H/2:(this.end-this.start)/40,a=null;for(let o of r.points){let l=r.kind==="bars"?o[0]+H/2:o[0];Math.abs(l-n)<=i&&(!a||Math.abs(l-n)<Math.abs(a[0]-n))&&(a=[l,o[1]])}return a?a[1]:null}let s=null;for(let[i,a]of r.points){if(i>n)break;s=a}return s}_onMove(r){let n=r.currentTarget.getBoundingClientRect(),s=r.clientX-n.left-k.l,i=n.width-k.l-k.r,a=Math.min(1,Math.max(0,s/i));this._hover=this.start+a*(this.end-this.start)}_xTicks(r){let n=this.end-this.start,s=[];if(!this.days&&n<=50*ft){let l=(r<420?6:3)*ft,u=new Date(this.start);u.setMinutes(0,0,0);let p=u.getTime();for(;p<this.start||new Date(p).getHours()%(l/ft)!==0;)p+=ft;for(;p<=this.end;p+=l)s.push(p);return s}let i=Math.max(1,Math.round(n/H)),a=Math.max(1,Math.ceil(i/Math.max(2,Math.floor(r/64)))),o=new Date(this.start);o.setHours(0,0,0,0);for(let l=o.getTime()+(this.days?H/2:H),u=0;l<=this.end;l+=H,u++)u%a===0&&l>=this.start&&s.push(l);return s}render(){if(!this._hasData)return d`<div class="empty">${this.noData}</div>`;let r=this._w||600,n=this.height,s=Math.max(10,r-k.l-k.r),i=n-k.t-k.b,[a,o,l]=this._yRange(),u=Math.max(1,this.end-this.start),p=m=>k.l+(m-this.start)/u*s,g=m=>k.t+i-(m-a)/(o-a)*i,h=`c${Math.random().toString(36).slice(2,8)}`,f=[];for(let m=a;m<=o+l/2;m+=l)f.push(m);let v=l<.1?2:l<1?1:0,$=this.spans.map(m=>{let _=Math.max(k.l,p(m.start)),b=Math.min(k.l+s,p(m.end));if(b-_<1)return c;let C=b-_>22;return x`<g class="span s${m.shade} ${m.estimated?"est":""}">
        <rect x=${_} y=${k.t} width=${b-_} height=${i}><title>${m.title??m.label}</title></rect>
        <line x1=${_} x2=${_} y1=${k.t} y2=${k.t+i}></line>
        ${C?x`<text x=${(_+b)/2} y=${k.t-6} text-anchor="middle">${m.label}</text>`:c}
      </g>`}),z=this.areas.map(m=>{if(!m.points.length)return c;let _=m.points.map(([C,,F])=>`${p(C).toFixed(1)},${g(F).toFixed(1)}`),b=[...m.points].reverse().map(([C,F])=>`${p(C).toFixed(1)},${g(F).toFixed(1)}`);return x`<polygon class="area" points=${[..._,...b].join(" ")}></polygon>`}),w=[],R=[...this.rules].sort((m,_)=>_.y-m.y).map(m=>{let _=g(m.y),b=_-4;return w.some(C=>Math.abs(C-b)<11)&&(b=_+11),w.some(C=>Math.abs(C-b)<11)&&(b=NaN),isNaN(b)||w.push(b),x`<g class="rule ${m.tone??"neutral"}">
        <line x1=${k.l} x2=${k.l+s} y1=${_} y2=${_}></line>
        ${isNaN(b)?c:x`<text x=${k.l+s-2} y=${b} text-anchor="end">${m.label}</text>`}
      </g>`}),M=this.series.map(m=>{let _=m.points.filter(([C])=>C>=this.start-H&&C<=this.end+H);if(!_.length)return c;if(m.kind==="bars"){let C=Math.max(2,H/u*s-2);return _.map(([F,ot])=>{let W=m.inBand?m.inBand(ot):!0,lt=p(F)+1,de=g(Math.max(ot,a)),ce=g(Math.max(0,a));return x`<rect class="bar ${W?"":"off"}" x=${lt} y=${Math.min(de,ce)} width=${C}
            height=${Math.max(1,Math.abs(ce-de))} rx=${Math.min(3,C/3)}
            style=${W?`fill:${m.color}`:""}></rect>`})}if(m.kind==="dots")return _.map(([C,F])=>x`<circle class="dot" cx=${p(C)} cy=${g(F)} r="4" style="fill:${m.color}"></circle>`);let b="";return _.forEach(([C,F],ot)=>{let W=p(C).toFixed(1),lt=g(F).toFixed(1);ot===0?b+=`M${W},${lt}`:m.kind==="step"?b+=`L${W},${g(_[ot-1][1]).toFixed(1)}L${W},${lt}`:b+=`L${W},${lt}`}),x`<path class="line ${m.dashed?"dashed":""}" d=${b} style="stroke:${m.color}"></path>`}),Q=this.markers.filter(m=>m.t>=this.start&&m.t<=this.end).map(m=>{let _=p(m.t),b=k.t+i;return x`<g class="marker"><line x1=${_} x2=${_} y1=${b-7} y2=${b}></line>
        <path d="M${_-4},${b-7} L${_+4},${b-7} L${_},${b-12} Z"></path></g>`}),T=this._hover!==null?p(this._hover):null,L=this._xTicks(s);return d`
      ${this._readout()}
      <svg width=${r} height=${n} viewBox="0 0 ${r} ${n}" role="img"
        @pointermove=${this._onMove} @pointerleave=${()=>this._hover=null}>
        <defs><clipPath id=${h}><rect x=${k.l} y=${k.t-1} width=${s} height=${i+2}></rect></clipPath></defs>
        ${$}
        ${f.map(m=>x`<line class="grid" x1=${k.l} x2=${k.l+s} y1=${g(m)} y2=${g(m)}></line>
          <text class="tick" x=${k.l-6} y=${g(m)+4} text-anchor="end">${m.toLocaleString(this.lang,{maximumFractionDigits:v,minimumFractionDigits:v})}</text>`)}
        <g clip-path="url(#${h})">${z}${R}${M}</g>
        ${Q}
        ${L.map(m=>x`<text class="tick" x=${p(m)} y=${n-6} text-anchor="middle">${this._time(m)}</text>`)}
        ${T!==null?x`<line class="hover" x1=${T} x2=${T} y1=${k.t} y2=${k.t+i}></line>`:c}
      </svg>`}_readout(){let r=this._hover,n=this.series.filter(o=>o.legend!==!1&&o.points.length).map(o=>{let l=r!==null?this._valueAt(o,r):o.points[o.points.length-1][1],u=o.kind==="bars"?d`<span class="sw box" style="background:${o.color}"></span>`:o.kind==="dots"?d`<span class="sw round" style="background:${o.color}"></span>`:d`<span class="sw ln ${o.dashed?"dashed":""}" style="border-color:${o.color}"></span>`;return d`<span class="it">${u}${o.label}
        <b>${l===null?"\u2013":this._fmt(l)}${this.unit?d`&nbsp;${this.unit}`:c}</b></span>`}),s=this.rules.map(o=>d`<span class="it rl ${o.tone??"neutral"}"><span class="sw rule"></span>${o.label}
      <b>${this._fmt(o.y)}${this.unit?d`&nbsp;${this.unit}`:c}</b></span>`),i=this.areas.filter(o=>o.label).map(o=>d`<span class="it"><span class="sw area"></span>${o.label}</span>`),a=c;if(r!==null&&this.markers.length){let o=(this.end-this.start)/60,l=this.markers.find(u=>Math.abs(u.t-r)<=o);l&&(a=d`<span class="it mk"><span class="sw tri"></span>${l.label}</span>`)}return d`<div class="readout">
      <span class="when">${r!==null?this._time(r):""}</span>
      ${n}${a}${s}${i}
    </div>`}};bt.properties={series:{attribute:!1},areas:{attribute:!1},rules:{attribute:!1},spans:{attribute:!1},markers:{attribute:!1},start:{type:Number},end:{type:Number},height:{type:Number},unit:{type:String},decimals:{type:Number},lang:{type:String},noData:{type:String,attribute:"no-data"},zero:{type:Boolean},days:{type:Boolean},_w:{state:!0},_hover:{state:!0}},bt.styles=N`
    :host { display: block; position: relative; min-width: 0; }
    svg { display: block; touch-action: pan-y; overflow: visible; font-family: inherit; }
    .readout { display: flex; flex-wrap: wrap; gap: 4px 14px; align-items: baseline; min-height: 20px;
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
  `;customElements.get("pg-plot")||customElements.define("pg-plot",bt);function Cr(e,t){return e==null||!t?null:e>t[1]?"above":e<t[0]?"below":"in"}var Pt=class{constructor(t,r,n,s,i){this.hass=t;this.grow=r;this.t=n;this.history=s;this.host=i}get lang(){return this.hass.locale?.language??this.hass.language}state(t){let r=this.grow.entities[t];return r?this.hass.states[r]:void 0}has(t){return!!this.state(t)}num(t){let r=this.state(t);if(!r)return null;let n=parseFloat(r.state);return isFinite(n)?n:null}number(t,r=1){return t.toLocaleString(this.lang,{maximumFractionDigits:r})}fmt(t,r=1){let n=this.state(t);if(!n||n.state==="unknown"||n.state==="unavailable")return"\u2013";let s=parseFloat(n.state),i=n.attributes.unit_of_measurement??"";if(!isFinite(s))return n.state;let a=this.number(s,r);return i?`${a} ${i}`:a}status(t){return this.state(t)?.state}range(t,r){return!Array.isArray(t)||t[0]==null||t[1]==null?"":`${this.t.target} ${t[0]}\u2013${t[1]} ${r}`}band(t){let r=this.grow.targets[t];return Array.isArray(r)?[r[0],r[1]]:null}date(t){if(!t)return"\u2013";let r=new Date(t.length===10?`${t}T00:00:00`:t);return isNaN(r.getTime())?t:r.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit",year:"numeric"})}moreInfo(t){let r=this.grow.entities[t]??t;this.host.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:r},bubbles:!0,composed:!0}))}toast(t){this.host.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}async service(t,r){try{return await this.hass.callService("precision_grow",t,{entry_id:this.grow.entry_id,...r}),this.toast(this.t.saved),!0}catch(n){return this.toast(`${this.t.save_failed}: ${n?.message??n}`),!1}}points(t,r=!0){let n=this.grow.entities[t],s=n?this.history[n]:void 0;if(!s)return[];let i=[];for(let o of s){let l=parseFloat(o.s);isFinite(l)&&i.push([o.lu*1e3,l])}let a=this.num(t);return r&&i.length&&a!==null&&i.push([Date.now(),a]),i}refresh(){this.host.requestUpdate?.()}goTab(t){this.host.dispatchEvent(new CustomEvent("pg-tab",{detail:{tab:t}}))}val(t){return this.num(t)}unitOf(t){return this.state(t)?.attributes.unit_of_measurement??""}reading(t){let r=this.t,n=t.decimals??1,s=()=>{t.missing?.tab?this.goTab(t.missing.tab):t.tab?this.goTab(t.tab):t.key&&this.moreInfo(t.key)};if(t.missing||t.value==null&&t.text==null){let f=t.missing??{title:r.ui.missing_sensor};return d`<button class="reading missing" @click=${s}>
        <span class="rhead"><span class="rlabel">${t.label}</span></span>
        <span class="rmiss">${f.title}</span>
        ${f.hint?d`<span class="rsub">${f.hint}</span>`:c}
      </button>`}let i=Cr(t.value,t.band),a=t.neutral?null:i,o=t.neutral?t.status:t.status??(a==="in"?"ok":a?"warning":void 0),l=t.word??(o==="critical"?a==="below"?r.ui.below:a==="above"?r.ui.above:"":a==="in"?r.ui.in_band:a==="above"?r.ui.above:a==="below"?r.ui.below:""),u=t.unit??(t.key?this.unitOf(t.key):""),p=t.text??this.number(t.value,n),g=c;if(t.meter!=null)g=d`<span class="scale meter" aria-hidden="true"><span class="fillbar" style="width:${Math.min(100,Math.max(0,t.meter))}%"></span></span>`;else if(t.band&&t.value!=null){let[f,v]=t.band,$=Math.max(v-f,Math.abs(v)*.1,.1),z=Math.min(f-$*.75,t.value-$*.1),w=Math.max(v+$*.75,t.value+$*.1),R=M=>(M-z)/(w-z)*100;g=d`<span class="scale" aria-hidden="true">
        <span class="zone" style="left:${R(f)}%;width:${R(v)-R(f)}%"></span>
        <span class="mark" style="left:${R(t.value)}%"></span>
      </span>`}let h=t.sub??(t.band?Er(r.ui.target_band,t.band,u,this):"");return d`<button class="reading ${o??""} ${a&&a!=="in"?"off":""}" @click=${s}>
      <span class="rhead"><span class="rlabel">${t.label}</span>
        ${l?d`<span class="rstate">${l}</span>`:c}</span>
      <span class="rval ${typeof p=="string"&&p.length>12?"txt":""}">${p}${u&&!t.text?d`<small>${u}</small>`:c}</span>
      ${g}
      ${h?d`<span class="rsub">${h}</span>`:c}
    </button>`}tile(t,r,n={}){return this.grow.entities[t]?this.reading({key:t,label:r,text:n.value??this.fmt(t,n.decimals),sub:n.sub,status:n.status==="optimal"?"ok":n.status==="high"||n.status==="low"?"warning":n.status}):c}};function Er(e,t,r,n){return e.replace("{lo}",n.number(t[0],2)).replace("{hi}",n.number(t[1],2)).replace("{unit}",r).trim()}async function Rt(e,t,r,n,s={}){try{return await e.hass.callService(t,r,{entity_id:n,...s}),e.toast(e.t.saved),!0}catch(i){return e.toast(`${e.t.save_failed}: ${i?.message??i}`),!1}}function ze(e,t,r){return d`<div class="field">
    <label>${e}${t}</label>
    ${r?d`<div class="hint">${r}</div>`:c}
  </div>`}function E(e,t,r,n={}){let s=e.grow.entities[t],i=s?e.hass.states[s]:void 0;if(!s||!i)return c;let a=i.attributes,o=a.unit_of_measurement?` (${a.unit_of_measurement})`:"",l=u=>{let p=u.target,g=I(p.value);if(g===void 0||!p.checkValidity()){p.value=i.state;return}Rt(e,"number","set_value",s,{value:g})};return ze(`${r}${o}`,d`<input type="number" inputmode="decimal"
    min=${a.min??""} max=${a.max??""} step=${a.step??"any"}
    .value=${i.state==="unknown"||i.state==="unavailable"?"":i.state}
    @change=${l}>`,n.hint)}function Pe(e,t,r,n={}){let s=e.grow.entities[t],i=s?e.hass.states[s]:void 0;if(!s||!i)return c;let a=o=>{let l=o.target.value;/^\d{2}:\d{2}$/.test(l)&&Rt(e,"time","set_value",s,{time:`${l}:00`})};return ze(r,d`<input type="time" .value=${i.state.slice(0,5)} @change=${a}>`,n.hint)}function A(e,t,r,n,s=!1){let i=e.grow.entities[t];if(!i)return c;let a=()=>Rt(e,"button","press",i);return n?d`<pg-confirm-button label=${r} confirm-label=${n} ?disabled=${s}
      @confirmed=${a}></pg-confirm-button>`:d`<button class="action" ?disabled=${s} @click=${a}>${r}</button>`}function Re(e,t,r,n,s){let i=e.grow.entities[t],a=i?e.hass.states[i]:void 0;if(!i||!a)return c;let o=a.state,l=a.attributes.options??[];return d`<div class="field">
    <label>${r}
      <select class="input" @change=${u=>o=u.target.value}>
        ${l.map(u=>d`<option value=${u} ?selected=${u===a.state}>${n[u]??u}</option>`)}
      </select>
    </label>
    <pg-confirm-button label=${e.t.apply} confirm-label=${s}
      @confirmed=${()=>o!==a.state&&Rt(e,"select","select_option",i,{option:o})}></pg-confirm-button>
  </div>`}function q(e){let t={};return new FormData(e).forEach((r,n)=>{let s=String(r).trim();s!==""&&(t[n]=s)}),t}function I(e){if(e===void 0)return;let t=parseFloat(e.replace(",","."));return isFinite(t)?t:void 0}var Ar={todo:"To do",todo_none:"Nothing to do right now.",todo_flower:"Switch to 12/12",todo_flower_why:"Veg time reached. A few more days at 18 h are fine.",todo_seedling:"Seedling ready: start veg",todo_phase:"Start the next phase: {to}",todo_phase_why:"{phase} has reached its planned length.",todo_flush:"Flush recommended",todo_runoff:"Measure runoff",todo_runoff_why:"The root zone estimate needs EC and pH of the runoff, one log per pot.",todo_fresh_runoff:"Measure fresh runoff",todo_fresh_runoff_why:"The last log stood in the saucer. Catch runoff right after a P2 shot.",todo_no_runoff:"No runoff for {days} days",todo_no_runoff_why:"Salts build up without runoff. The steering raises the runoff target.",todo_refill:"Refill the tank",todo_refill_mix:"{l} L: CalMag {c} \xB7 Micro {m} \xB7 Bloom {b} mL",todo_training:"{what} {when}",todo_calibrate:"Calibrate the pots",todo_calibrate_why:"Automatic irrigation needs field capacity and dry weight.",todo_wilting:"Wilting risk",todo_wilting_why:"Dryback beyond the safe limit. An emergency shot is planned.",go_rootzone:"Log runoff",go_nutrients:"Open calculator",go_settings:"Calibrate",go_flush:"Open flush",details:"Details",week:"Week {n}",day_n:"day {n}",grow_day:"Grow day {n}",auto_on:"Automatic on",auto_off:"Automatic off",locked:"Irrigation locked",lights_on:"Lights on",lights_off:"Lights off",last_shot:"Last shot",now:"now",night:"Night",p_desc:{P0:"Morning dryback until the first shot",P1:"Ramp up to field capacity",P2:"Hold the peak",P3:"Dryback until lights-on"},in_band:"in target",above:"above target",below:"below target",target_band:"Target {lo}\u2013{hi} {unit}",dryback_now:"Dryback now",substrate_ec:"Substrate EC (est.)",temp_rh:"Temperature / humidity",dli_so_far:"DLI so far",tank:"Tank",shots:"Shots",next_shot_at:"next {time}",last_shot_at:"last {time}",no_shot_today:"no shot yet today",next_training:"Next training",in_days:"in {n} d",tomorrow:"tomorrow",flow_unlearned:"Not learned yet",flow_hint:"Learned from the weight gain of each shot.",planned_none:"Planned at lights-on",missing_runoff_today:"No runoff measured today",missing_runoff_today_hint:"Runoff counts after a shot with drainage.",missing_runoff_log:"No runoff log yet",missing_runoff_log_hint:"Log EC and pH under Root zone.",missing_dli:"No light reading",missing_dli_hint:"Add a PAR sensor or set PPFD at 100 % in Settings.",missing_calibration:"Pots not calibrated",missing_calibration_hint:"Set field capacity and dry weight in Settings.",missing_sensor:"No sensor mapped",missing_co2:"No CO\u2082 sensor mapped. Climate targets work without it.",missing_training:"No training step planned",missing_history:"No history yet. Charts fill as Home Assistant records data.",missing_shots:"No shots recorded in the last 24 h.",missing_nights:"No night dryback recorded yet. It is measured at the first shot of each day.",missing_runoff_days:"No daily runoff recorded yet. Each day is stored at lights-on.",missing_rates:"No rates measured yet (needs a full day with automatic irrigation).",missing_runoff_chart:"No runoff logs yet. Log EC and pH of the runoff to draw this chart.",chart_weight:"Pot weight, last 24 h",fc:"Field capacity",peak_target:"Peak target",dryback_target:"Dryback target",wilt:"Wilting point",wilt_derived:"Wilting limit",yesterday:"Yesterday",today:"Today",shot:"Shot",shot_tip:"{kind} shot {ml} mL",pot:"Plant/pot",chart_nights:"Night dryback per night",chart_runoff_days:"Runoff per day (% of substrate)",chart_rates:"Dryback rate (3-day mean)",chart_rate_24h:"Dryback rate, last 24 h",rate_day:"Day (P2)",rate_night:"Night",rate_p0:"Morning (P0)",rates_hint:"Used to plan the last shot so the night dryback lands in target.",chart_ec:"EC: feed, runoff and substrate",chart_ph:"pH: feed vs. runoff",feed_ec:"Feed EC",feed_ph:"Feed pH",runoff_pot:"Runoff {pot}",substrate_est:"Substrate (est.)",ec_ratio:"EC ratio runoff/feed",ph_delta:"pH runoff \u2212 feed",days_no_runoff:"Days without runoff",bias:"Steering bias",neutral:"Neutral",rz_rec:"Next refill",rz_recs:{ok:"Keep as is",log_runoff:"Log runoff first",log_fresh_runoff:"Log fresh runoff",no_runoff:"Get runoff back",root_zone_wet:"Root zone too wet",feed_ec_lower:"Lower feed EC",feed_ec_higher:"Raise feed EC",feed_ph_lower:"Lower feed pH",feed_ph_higher:"Raise feed pH",flush:"Flush"},fresh:"Fresh (caught right after a P2 shot)",vpd_map:"VPD map: temperature \xD7 humidity",vpd_zone:"Target zone",vpd_trail:"Last 24 h",too_humid:"too humid",too_dry:"too dry",chart_climate:"Temperature, humidity, VPD, last 24 h",chart_dli:"DLI today, cumulative",dli_pace:"Target pace",chart_transp:"Transpiration, last 24 h",light_left:"{h} h of light left",report_title:"Daily report",report_soon:"The daily report arrives with the next update: one card per day, calculated at lights-off, with the three numbers that matter.",costs:"Cost & harvest",dryback_day:"day",dryback_night:"night",night_target:"Night target {lo}\u2013{hi} %",last_night:"last night {v} %",climate_auto:"Climate automation",climate_status:"Status",climate_temp_now:"Temperature target now",climate_rh_now:"Humidity target now",climate_day_night:"Day {d} \xB7 night {n}",climate_night_active:"night values active",climate_devices:"Devices",climate_no_devices:"No climate device mapped. Add heater, humidifier or exhaust under Settings \u2192 Devices & services \u2192 Precision Grow \u2192 Configure \u2192 Devices.",climate_blueprint:"Do not run the \u201CVPD climate control\u201D blueprint at the same time.",climate_boost:"heater +{b} \xB0C (VPD low)",climate_off_advice:"Off. It would now: {s}",climate_unavailable:"unavailable",todo_climate_why:"The climate automation cannot fix this with the mapped devices.",todo_water_less_why:"VPD stays low and the air cannot be dried further: P2 waters a little less (bounded).",go_climate:"Open climate",state_on:"on",state_off:"off"},zr={todo:"Jetzt zu tun",todo_none:"Gerade nichts zu tun.",todo_flower:"Auf 12/12 umstellen",todo_flower_why:"Wachstumszeit erreicht. Ein paar Tage mehr bei 18 h sind kein Problem.",todo_seedling:"S\xE4mling bereit: Wachstum starten",todo_phase:"N\xE4chste Phase starten: {to}",todo_phase_why:"{phase} hat die geplante Dauer erreicht.",todo_flush:"Sp\xFClen empfohlen",todo_runoff:"Abfluss messen",todo_runoff_why:"Die Wurzelzonen-Sch\xE4tzung braucht EC und pH des Abflusses, ein Log pro Topf.",todo_fresh_runoff:"Frischen Abfluss messen",todo_fresh_runoff_why:"Das letzte Log stand im Untersetzer. Abfluss direkt nach einem P2-Shot auffangen.",todo_no_runoff:"Seit {days} Tagen kein Abfluss",todo_no_runoff_why:"Ohne Abfluss reichern sich Salze an. Die Steuerung hebt das Abflussziel an.",todo_refill:"Tank auff\xFCllen",todo_refill_mix:"{l} L: CalMag {c} \xB7 Micro {m} \xB7 Bloom {b} mL",todo_training:"{what} {when}",todo_calibrate:"T\xF6pfe kalibrieren",todo_calibrate_why:"Die Automatik braucht Feldkapazit\xE4t und Trockengewicht.",todo_wilting:"Welkegefahr",todo_wilting_why:"Dryback \xFCber der Sicherheitsgrenze. Ein Notfall-Shot ist eingeplant.",go_rootzone:"Abfluss eintragen",go_nutrients:"Rechner \xF6ffnen",go_settings:"Kalibrieren",go_flush:"Sp\xFClen \xF6ffnen",details:"Details",week:"Woche {n}",day_n:"Tag {n}",grow_day:"Growtag {n}",auto_on:"Automatik an",auto_off:"Automatik aus",locked:"Bew\xE4sserung gesperrt",lights_on:"Licht an",lights_off:"Licht aus",last_shot:"Letzter Shot",now:"jetzt",night:"Nacht",p_desc:{P0:"Morgen-Dryback bis zum ersten Shot",P1:"Auff\xFCllen bis Feldkapazit\xE4t",P2:"Peak halten",P3:"Dryback bis Licht an"},in_band:"im Ziel",above:"\xFCber Ziel",below:"unter Ziel",target_band:"Ziel {lo}\u2013{hi} {unit}",dryback_now:"Dryback jetzt",substrate_ec:"Substrat-EC (Sch\xE4tzung)",temp_rh:"Temperatur / Luftfeuchte",dli_so_far:"DLI bisher",tank:"Tank",shots:"Shots",next_shot_at:"n\xE4chster {time}",last_shot_at:"letzter {time}",no_shot_today:"heute noch kein Shot",next_training:"N\xE4chstes Training",in_days:"in {n} T",tomorrow:"morgen",flow_unlearned:"Noch nicht gelernt",flow_hint:"Lernt aus dem Gewichtsanstieg jedes Shots.",planned_none:"Wird bei Licht an geplant",missing_runoff_today:"Heute noch kein Abfluss gemessen",missing_runoff_today_hint:"Abfluss z\xE4hlt nach einem Shot mit Drainage.",missing_runoff_log:"Noch kein Abfluss-Log",missing_runoff_log_hint:"EC und pH unter Wurzelzone eintragen.",missing_dli:"Kein Lichtwert",missing_dli_hint:"PAR-Sensor zuordnen oder PPFD bei 100 % in den Einstellungen setzen.",missing_calibration:"T\xF6pfe nicht kalibriert",missing_calibration_hint:"Feldkapazit\xE4t und Trockengewicht in den Einstellungen setzen.",missing_sensor:"Kein Sensor zugeordnet",missing_co2:"Kein CO\u2082-Sensor zugeordnet. Die Klimaziele funktionieren auch ohne.",missing_training:"Kein Trainingsschritt geplant",missing_history:"Noch kein Verlauf. Die Graphen f\xFCllen sich, sobald Home Assistant Daten aufzeichnet.",missing_shots:"In den letzten 24 h keine Shots aufgezeichnet.",missing_nights:"Noch kein Nacht-Dryback aufgezeichnet. Er wird beim ersten Shot jedes Tages gemessen.",missing_runoff_days:"Noch kein Tagesabfluss aufgezeichnet. Jeder Tag wird bei Licht an gespeichert.",missing_rates:"Noch keine Raten gemessen (braucht einen ganzen Tag mit Automatik).",missing_runoff_chart:"Noch keine Abfluss-Logs. EC und pH des Abflusses eintragen, dann entsteht dieser Graph.",chart_weight:"Topfgewicht, letzte 24 h",fc:"Feldkapazit\xE4t",peak_target:"Peak-Ziel",dryback_target:"Dryback-Ziel",wilt:"Welkepunkt",wilt_derived:"Welkegrenze",yesterday:"Vortag",today:"Heute",shot:"Shot",shot_tip:"{kind}-Shot {ml} mL",pot:"Pflanze/Topf",chart_nights:"Nacht-Dryback pro Nacht",chart_runoff_days:"Abfluss pro Tag (% vom Substrat)",chart_rates:"Dryback-Rate (3-Tage-Mittel)",chart_rate_24h:"Dryback-Rate, letzte 24 h",rate_day:"Tag (P2)",rate_night:"Nacht",rate_p0:"Morgen (P0)",rates_hint:"Damit wird der letzte Shot geplant, sodass der Nacht-Dryback im Ziel landet.",chart_ec:"EC: Zulauf, Abfluss und Substrat",chart_ph:"pH: Zulauf vs. Abfluss",feed_ec:"Zulauf-EC",feed_ph:"Zulauf-pH",runoff_pot:"Abfluss {pot}",substrate_est:"Substrat (Sch\xE4tzung)",ec_ratio:"EC-Verh\xE4ltnis Abfluss/Zulauf",ph_delta:"pH Abfluss \u2212 Zulauf",days_no_runoff:"Tage ohne Abfluss",bias:"Steuerungs-Tendenz",neutral:"Neutral",rz_rec:"N\xE4chste Tankf\xFCllung",rz_recs:{ok:"So lassen",log_runoff:"Erst Abfluss eintragen",log_fresh_runoff:"Frischen Abfluss eintragen",no_runoff:"Wieder Abfluss erzeugen",root_zone_wet:"Wurzelzone zu nass",feed_ec_lower:"Zulauf-EC senken",feed_ec_higher:"Zulauf-EC erh\xF6hen",feed_ph_lower:"Zulauf-pH senken",feed_ph_higher:"Zulauf-pH erh\xF6hen",flush:"Sp\xFClen"},fresh:"Frisch (direkt nach einem P2-Shot aufgefangen)",vpd_map:"VPD-Karte: Temperatur \xD7 Luftfeuchte",vpd_zone:"Zielzone",vpd_trail:"Letzte 24 h",too_humid:"zu feucht",too_dry:"zu trocken",chart_climate:"Temperatur, Luftfeuchte, VPD, letzte 24 h",chart_dli:"DLI heute, kumuliert",dli_pace:"Ziel-Verlauf",chart_transp:"Transpiration, letzte 24 h",light_left:"noch {h} h Licht",report_title:"Tagesbericht",report_soon:"Der Tagesbericht kommt mit dem n\xE4chsten Update: eine Karte pro Tag, berechnet bei Licht aus, mit den drei Zahlen, die z\xE4hlen.",costs:"Kosten & Ernte",dryback_day:"Tag",dryback_night:"Nacht",night_target:"Nachtziel {lo}\u2013{hi} %",last_night:"letzte Nacht {v} %",climate_auto:"Klimaautomatik",climate_status:"Status",climate_temp_now:"Zieltemperatur jetzt",climate_rh_now:"Zielfeuchte jetzt",climate_day_night:"Tag {d} \xB7 Nacht {n}",climate_night_active:"Nachtwerte aktiv",climate_devices:"Ger\xE4te",climate_no_devices:"Kein Klimager\xE4t zugeordnet. Heizung, Befeuchter oder Abluft unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow \u2192 Konfigurieren \u2192 Ger\xE4te zuordnen.",climate_blueprint:"Nicht gleichzeitig mit dem Blueprint \u201EVPD climate control\u201C betreiben.",climate_boost:"Heizung +{b} \xB0C (VPD niedrig)",climate_off_advice:"Aus. W\xFCrde jetzt: {s}",climate_unavailable:"nicht erreichbar",todo_climate_why:"Die Klimaautomatik kann das mit den zugeordneten Ger\xE4ten nicht beheben.",todo_water_less_why:"Der VPD bleibt niedrig und die Luft l\xE4sst sich nicht weiter trocknen: P2 gie\xDFt etwas weniger (begrenzt).",go_climate:"Klima \xF6ffnen",state_on:"an",state_off:"aus"},Pr={loading:"Loading\u2026",no_grow:"No grow configured. Add one under Settings \u2192 Devices & services \u2192 Precision Grow.",error:"Could not load grows",saved:"Saved",save_failed:"Saving failed",save:"Save",day:"Day",day_in_phase:"day in phase",tabs:{overview:"Overview",irrigation:"Irrigation",rootzone:"Root zone",climate:"Climate",nutrients:"Nutrients",log:"Grow log",reports:"Reports",settings:"Settings"},ui:Ar,climate:"Climate",light:"Light",irrigation:"Irrigation",reservoir:"Reservoir",temperature:"Temperature",humidity:"Humidity",vpd:"VPD",lvpd:"Leaf VPD",dli:"DLI",brightness:"Brightness",remaining:"remaining",weight:"Pot weight",dryback:"Dryback",shots_today:"Shots today",p_phase:"Day phase",water_temp:"Water temp",level:"Level",liters:"Volume",target:"target",chart_climate:"Climate 24 h",chart_dryback:"Pot weight 24 h",alerts:"Alerts",no_alerts:"No alerts",irrigation_locked:"Irrigation locked",irrigation_enabled:"Irrigation enabled",auto_irrigation:"Automatic irrigation",steering:"Steering",steering_mode:"Steering mode",steering_status:"Steering status",p3_dryback:"Night dryback (P3)",runoff_today:"Runoff today (substrate)",next_shot:"Next shot",last_shot_planned:"Planned last shot",flow_learned:"Flow per pot",modes:{vegetative:"Vegetative",generative:"Generative",mixed:"EC veg. / dryback gen."},steering_states:{ok:"OK",wilting:"Wilting risk",substrate_wet:"Substrate still wet",first_dryback:"First dryback",saturated:"Pot saturated",needs_calibration:"Calibrate FC + dry weight",inactive_phase:"Inactive in this phase",no_weight:"No weight sensor"},no_data:"No data",feed:"Feed",ec:"EC",ph:"pH",recommendation:"Recommendation",last_runoff:"Last runoff",target_ec:"Target EC",log_runoff:"Log runoff",runoff_ec:"Runoff EC (mS/cm)",runoff_ph:"Runoff pH",volume_ml:"Volume (mL)",ppm:"PPM",note:"Note",chart_feed:"Feed EC / pH 7 days",trend:"Trend",ec_vs_feed:"Runoff vs. feed",recommendations:{increase_ec:"Increase EC",keep_ec:"Keep EC",reduce_ec:"Reduce EC",flush:"Flush",check_roots:"Check roots"},trends:{substrate_ec_falling:"substrate EC falling",balanced:"balanced",ec_stacking:"EC stacking",normal:"normal",check_rootzone:"check root zone",stable:"stable"},mix_title:"Nutrient calculator (Ironhead)",mix_volume:"Litres",mix_calculate:"Calculate",mix_stage:"Stage",mix_stages:{veg:"Veg",bloom:"Bloom",final_flush:"Final flush",seedling:"Seedling (CalMag only)"},mix_reasons:{hold:"hold last feed EC",raise:"raised by 0.2 (2 runoff logs)",lower:"lowered by 0.2 (2 runoff logs)",wait_second_log:"change waits for a 2nd runoff log",recipe:"recipe dose",final_flush:"final flush",seedling:"seedling, CalMag only",input:"entered",no_feed:"no feed"},mix_expected_ec:"Expected EC",mix_estimate:"estimate",mix_order:"Mixing order",mix_water:"Tap water",tap_ec:"Tap water EC",tap_hardness:"Tap hardness",tap_hardness_hint:"\xB0dH from your water supplier, 0 = unknown (full CalMag)",final_flush_days:"Final flush (days)",mix_items:{calmag:"CalMag into the water first",micro:"Micro, stir",bloom:"Bloom, stir (never mix concentrates directly)",stir:"Stir the whole tank",measure_ec:"Measure EC",adjust_ph:"Adjust pH last to {low}\u2013{high}",check_ec:"Check EC again after the pH adjustment",tap_ec_high:"Tap EC {tap_ec} is high: little room for nutrients, consider mixing in RO water",target_unreachable:"Target EC needs {raw_pct} % dose: clamped to {dose_pct} %",dose_clamped:"Target EC needs only {raw_pct} % dose: clamped to {dose_pct} %",final_flush_ec_high:"Expected EC {expected_ec} above the final flush band 0\u20131 mS",hardness_unknown:"Tap hardness unknown: CalMag at full dose",hard_water_ca_mg:"Very hard water (~{ca_mg_l} mg/L Ca): no CalMag; watch Mg (Ca:Mg), add Mg only on symptoms",micro_hard_water:"Above ~70 mg/L Ca the 'Micro Hard Water' variant is meant (dealer info, unverified)",final_flush:"Final flush: no Micro/Bloom, CalMag by tap hardness only, feed EC 0\u20131 mS (Athena)",seedling:"Seedling: no Micro/Bloom yet, CalMag by tap hardness only",flush_rule:"Flush (CCI): 20\u201330 % runoff of the substrate volume with a solution about 0.5 mS below the feed EC",flush_not_water:"Not plain water: coco binds Ca/Mg, so CalMag stays in",flush_ph:"pH {low}\u2013{high}"},flush_title:"Flush",flush_recommended:"Flush recommended",flush_reasons:{ec_ratio_high:"runoff EC ratio far above the band on 2 logs",ph_lockout:"runoff pH outside 5.3\u20136.8 on 2 logs"},flush_status:"Status",flush_states:{idle:"Idle",running:"Running",complete:"Complete",stopped:"Stopped",saucer_full:"Saucer full",lights_off:"Ended: lights off",locked:"Ended: irrigation locked",max_shots:"Ended: shot limit"},flush_runoff:"Runoff per pot",flush_shots:"shots",flush_start:"Start flush",flush_start_q:"Saucers emptied? Start",flush_stop:"Stop flush",flush_recipe:"Flush solution",flush_runoff_target:"Runoff target",saucer_volume:"Saucer volume per pot",cost_today:"Per day",cost_total:"Energy cost",kwh_total:"Energy",cost_per_gram:"Cost per gram",extras:"Extra costs",kwh_per_device:"Energy per device",chart_cost:"Energy cost 30 days",log_cost:"Log extra cost",amount:"Amount (\u20AC)",recent_costs:"Recent extra costs",harvest:"Harvest",wet_g:"Wet weight (g)",dry_g:"Dry weight (g)",extra_cost:"Extra cost (\u20AC)",drying_loss:"Drying loss",settings_light:"Light",lights_on:"Lights on",photoperiod:"Photoperiod veg",flower_photoperiod:"Photoperiod flower",ppfd_calibration:"PPFD estimate (without PAR sensor)",ppfd_at_full:"PPFD at 100 %",ppfd_ref_distance:"Distance at that measurement",light_distance:"Current lamp distance",ppfd_manual:"PPFD manual",ppfd_hint:"Measure PPFD once at 100 % brightness and note the distance; the panel estimates PPFD from brightness and distance.",settings_phase:"Phase",phase:"Phase",apply:"Apply",confirm_phase:"Really change phase?",advance_phase:"Next phase",confirm_advance:"Really next phase?",flower_switch:"12/12 switch",flower_switch_due:"Switch to 12/12 possible (a few more days at 18 h are fine)",confirm_flower:"Switch to 12/12",confirm_flower_q:"Really switch to 12/12?",postpone_flower:"Postpone",postpone_days:"Postpone by",settings_calibration:"Calibration",cal_reservoir:"Reservoir",cal_res_hint:"Press 'Empty' with an empty tank and 'Full' with a full tank. The current distance is stored.",res_empty:"Empty",res_full:"Full",measured_now:"Measured now",stored:"Stored",cal_pot:"Pot weight",cal_pot_hint:"Field capacity: press right after a full irrigation once runoff stops. Dry weight: press with dry substrate (or empty pot with substrate).",cal_fc:"Field capacity",cal_dry:"Dry weight",reset_dryback:"Reset dryback",leaf_offset:"Leaf temperature offset",leaf_hint:"Leaf minus air temperature (IR thermometer), used for leaf VPD.",settings_safety:"Irrigation safety",max_shot_seconds:"Max shot duration",max_shots_per_day:"Max shots per day",max_daily_runtime:"Max pump runtime per day",max_saturation:"Max saturation",dripper_flow:"Flow per pot",dripper_flow_hint:"Measure with a measuring cup: run the pump for 60 s and enter the mL collected from one pot. Used to compute the drain per shot.",drain_last:"Drain last shot",drain_today:"Drain today",drain_of_shot:"of the shot",safety_hint:"Hard limits enforced by the integration, independent of automations. 0 = unlimited where allowed.",settings_grow:"Grow data",container_size:"Container size",tank_volume:"Reservoir volume",power_price:"Power price",settings_tools:"Tools",test_setup:"Test setup",confirm_test_setup:"Really test? Devices switch on briefly",test_pump:"Test pump",confirm_test_pump:"Really run the pump?",no_pump:"No pump assigned",test_result:"Last test",export_csv:"Export CSV",archive_grow:"Archive grow",confirm_archive:"Really archive?",mute_alerts:"Mute alerts (1 h)",phase_timeline:"Phase timeline",next_event:"Next training step",flower_day:"Flower day",in_days:"in {n} days",today:"today",diary:"Diary",diary_today:"Today's entry",comment:"Comment",image:"Image (path or URL)",no_entries:"No diary entries yet",since:"since",training:{lollipopping:"Lollipopping",defoliation_1:"Defoliation 1",defoliation_2:"Defoliation 2",flush:"Flush",harvest_check:"Harvest check"},phases:{seedling:"Seedling",clone:"Clone",veg:"Veg",stretch:"Stretch",bulk:"Bulk",ripen:"Ripen",drying:"Drying"},climate_states:{off:"Off",ok:"OK",heating:"Heating",cooling:"Cooling",venting:"Venting",dehumidifying:"Dehumidifying",humidifying:"Humidifying",night_cooling:"Cooling down for the night",too_warm_no_cooling:"Too warm, no cooling device",too_cold_no_heater:"Too cold, no heater",too_humid_no_device:"Too humid, no device",too_dry_no_device:"Too dry, no humidifier",humidifier_tank_empty:"Humidifier tank empty",water_less:"VPD low: water less",sensor_error:"Sensor error"},climate_device_names:{heater:"Heater",cooler:"Cooler",humidifier:"Humidifier",dehumidifier:"Dehumidifier",exhaust:"Exhaust",humidifier_fan:"Humidifier fan"},climate_reasons:{too_cold:"too cold",heater_boost:"heater target raised (VPD low)",too_warm:"too warm",in_band:"in target",too_humid:"too humid",vpd_low:"VPD low",too_dry:"too dry",vpd_high:"VPD high",tank_empty:"tank empty",dehumidifier_on:"dehumidifier running",lockout:"lock after dehumidifier",humidifier_on:"humidifier still on",min_off:"minimum pause",min_on:"minimum run time",unavailable:"unavailable",sensor_error:"sensor error",min_duty:"minimum air exchange",idle:"idle",run_on:"run-on",humidifier_on_fan:"with humidifier"},alert_text:{vpd_high:"VPD too high",vpd_low:"VPD too low",dli_high:"DLI too high",dli_low:"DLI too low",co2_high:"CO\u2082 too high",co2_low:"CO\u2082 too low",dryback_high:"Night dryback (P3) too high",dryback_low:"Night dryback (P3) too low",reservoir_low:"Reservoir low",reservoir_critical:"Reservoir critically low",irrigation_locked:"Irrigation locked ({reasons})",wilting:"Wilting risk: emergency shot",substrate_wet:"Substrate still wet: P1 delayed",no_runoff:"No runoff for {days} days",root_zone_wet:"Runoff pH below feed pH: root zone too wet",steering_needs_calibration:"Automatic irrigation needs calibration",flower_switch_due:"Switch to 12/12 possible",short_day_detected:"12/12 detected ({hours} h) \u2013 flowering started? Confirm the switch",phase_switch_due:"Phase switch due: {phase} \u2192 {to}",climate_too_warm_no_cooling:"Too warm, no cooling device",climate_too_cold_no_heater:"Too cold, no heater",climate_too_humid_no_device:"Too humid, no dehumidifier or exhaust",climate_too_dry_no_device:"Too dry, no humidifier",climate_humidifier_tank_empty:"Humidifier tank empty",climate_water_less:"VPD low: watering a little less",climate_sensor_error:"Climate automation: temperature/humidity sensor unavailable"},lock_reasons:{kill_switch:"switched off",daily_shot_cap:"daily shot limit",daily_runtime_cap:"daily runtime limit",pot_saturated:"pot saturated",substrate_saturated:"substrate saturated",reservoir_critical:"reservoir empty",reservoir_empty:"tank empty (float switch)",reservoir_sensor_unavailable:"tank float switch unavailable"}},Rr={loading:"Lade\u2026",no_grow:"Kein Grow eingerichtet. Unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow hinzuf\xFCgen.",error:"Grows konnten nicht geladen werden",saved:"Gespeichert",save_failed:"Speichern fehlgeschlagen",save:"Speichern",day:"Tag",day_in_phase:"Tag in der Phase",tabs:{overview:"\xDCbersicht",irrigation:"Bew\xE4sserung",rootzone:"Wurzelzone",climate:"Klima",nutrients:"N\xE4hrstoffe",log:"Grow-Log",reports:"Berichte",settings:"Einstellungen"},ui:zr,climate:"Klima",light:"Licht",irrigation:"Bew\xE4sserung",reservoir:"Tank",temperature:"Temperatur",humidity:"Luftfeuchte",vpd:"VPD",lvpd:"Blatt-VPD",dli:"DLI",brightness:"Helligkeit",remaining:"\xFCbrig",weight:"Topfgewicht",dryback:"Dryback",shots_today:"Shots heute",p_phase:"Tagesphase",water_temp:"Wassertemp.",level:"F\xFCllstand",liters:"Menge",target:"Ziel",chart_climate:"Klima 24 h",chart_dryback:"Topfgewicht 24 h",alerts:"Warnungen",no_alerts:"Keine Warnungen",irrigation_locked:"Bew\xE4sserung gesperrt",irrigation_enabled:"Bew\xE4sserung aktiv",auto_irrigation:"Automatische Bew\xE4sserung",steering:"Steuerung",steering_mode:"Steuerungsart",steering_status:"Steuerungsstatus",p3_dryback:"Nacht-Dryback (P3)",runoff_today:"Abfluss heute (Substrat)",next_shot:"N\xE4chster Shot",last_shot_planned:"Geplanter letzter Shot",flow_learned:"Durchfluss pro Topf",modes:{vegetative:"Vegetativ",generative:"Generativ",mixed:"EC veg. / Dryback gen."},steering_states:{ok:"OK",wilting:"Welkegefahr",substrate_wet:"Substrat noch nass",first_dryback:"Erster Dryback",saturated:"Topf ges\xE4ttigt",needs_calibration:"FC + Trockengewicht kalibrieren",inactive_phase:"In dieser Phase inaktiv",no_weight:"Kein Gewichtssensor"},no_data:"Keine Daten",feed:"N\xE4hrl\xF6sung",ec:"EC",ph:"pH",recommendation:"Empfehlung",last_runoff:"Letzter Abfluss",target_ec:"Ziel-EC",log_runoff:"Abfluss erfassen",runoff_ec:"Abfluss-EC (mS/cm)",runoff_ph:"Abfluss-pH",volume_ml:"Menge (mL)",ppm:"PPM",note:"Notiz",chart_feed:"EC / pH N\xE4hrl\xF6sung 7 Tage",trend:"Trend",ec_vs_feed:"Abfluss vs. N\xE4hrl\xF6sung",recommendations:{increase_ec:"EC erh\xF6hen",keep_ec:"EC beibehalten",reduce_ec:"EC senken",flush:"Sp\xFClen",check_roots:"Wurzeln pr\xFCfen"},trends:{substrate_ec_falling:"Substrat-EC f\xE4llt",balanced:"ausgeglichen",ec_stacking:"EC staut sich",normal:"normal",check_rootzone:"Wurzelzone pr\xFCfen",stable:"stabil"},mix_title:"N\xE4hrstoffrechner (Ironhead)",mix_volume:"Liter",mix_calculate:"Berechnen",mix_stage:"Stufe",mix_stages:{veg:"Wachstum",bloom:"Bl\xFCte",final_flush:"Endsp\xFClung",seedling:"S\xE4mling (nur CalMag)"},mix_reasons:{hold:"letzte Tank-EC halten",raise:"um 0,2 erh\xF6ht (2 Abfluss-Logs)",lower:"um 0,2 gesenkt (2 Abfluss-Logs)",wait_second_log:"\xC4nderung wartet auf 2. Abfluss-Log",recipe:"Rezeptdosis",final_flush:"Endsp\xFClung",seedling:"S\xE4mling, nur CalMag",input:"eingegeben",no_feed:"keine D\xFCngung"},mix_expected_ec:"Erwartete EC",mix_estimate:"Sch\xE4tzung",mix_order:"Mischreihenfolge",mix_water:"Leitungswasser",tap_ec:"Leitungswasser-EC",tap_hardness:"Wasserh\xE4rte",tap_hardness_hint:"\xB0dH laut Wasserversorger, 0 = unbekannt (volle CalMag-Dosis)",final_flush_days:"Endsp\xFClung (Tage)",mix_items:{calmag:"Zuerst CalMag ins Wasser",micro:"Micro, umr\xFChren",bloom:"Bloom, umr\xFChren (Konzentrate nie direkt mischen)",stir:"Ganzen Tank umr\xFChren",measure_ec:"EC messen",adjust_ph:"pH zuletzt auf {low}\u2013{high} einstellen",check_ec:"EC nach dem pH-Einstellen nochmal pr\xFCfen",tap_ec_high:"Leitungswasser-EC {tap_ec} ist hoch: wenig Spielraum, ggf. Osmosewasser beimischen",target_unreachable:"Ziel-EC braucht {raw_pct} % Dosis: auf {dose_pct} % begrenzt",dose_clamped:"Ziel-EC braucht nur {raw_pct} % Dosis: auf {dose_pct} % begrenzt",final_flush_ec_high:"Erwartete EC {expected_ec} \xFCber dem Endsp\xFCl-Band 0\u20131 mS",hardness_unknown:"Wasserh\xE4rte unbekannt: CalMag in voller Dosis",hard_water_ca_mg:"Sehr hartes Wasser (~{ca_mg_l} mg/L Ca): kein CalMag; auf Mg achten (Ca:Mg), Mg nur bei Mangelsymptomen",micro_hard_water:"\xDCber ~70 mg/L Ca ist 'Micro Hard Water' gedacht (H\xE4ndlerangabe, nicht gepr\xFCft)",final_flush:"Endsp\xFClung: kein Micro/Bloom, CalMag nur nach Wasserh\xE4rte, Feed-EC 0\u20131 mS (Athena)",seedling:"S\xE4mling: noch kein Micro/Bloom, CalMag nur nach Wasserh\xE4rte",flush_rule:"Sp\xFClen (CCI): 20\u201330 % Abfluss des Substratvolumens mit einer L\xF6sung ca. 0,5 mS unter der Feed-EC",flush_not_water:"Kein reines Wasser: Coco bindet Ca/Mg, CalMag bleibt drin",flush_ph:"pH {low}\u2013{high}"},flush_title:"Sp\xFClen",flush_recommended:"Sp\xFClen empfohlen",flush_reasons:{ec_ratio_high:"Abfluss-EC-Verh\xE4ltnis bei 2 Logs weit \xFCber dem Band",ph_lockout:"Abfluss-pH bei 2 Logs au\xDFerhalb 5,3\u20136,8"},flush_status:"Status",flush_states:{idle:"Inaktiv",running:"L\xE4uft",complete:"Fertig",stopped:"Gestoppt",saucer_full:"Untersetzer voll",lights_off:"Beendet: Licht aus",locked:"Beendet: Bew\xE4sserung gesperrt",max_shots:"Beendet: Shot-Limit"},flush_runoff:"Abfluss pro Topf",flush_shots:"Shots",flush_start:"Sp\xFClung starten",flush_start_q:"Untersetzer geleert? Starten",flush_stop:"Sp\xFClung stoppen",flush_recipe:"Sp\xFCll\xF6sung",flush_runoff_target:"Abfluss-Ziel",saucer_volume:"Untersetzer-Volumen pro Topf",cost_today:"Pro Tag",cost_total:"Stromkosten",kwh_total:"Energie",cost_per_gram:"Kosten pro Gramm",extras:"Sonstige Kosten",kwh_per_device:"Energie pro Ger\xE4t",chart_cost:"Stromkosten 30 Tage",log_cost:"Kosten erfassen",amount:"Betrag (\u20AC)",recent_costs:"Letzte Kosten",harvest:"Ernte",wet_g:"Nassgewicht (g)",dry_g:"Trockengewicht (g)",extra_cost:"Zusatzkosten (\u20AC)",drying_loss:"Trocknungsverlust",settings_light:"Licht",lights_on:"Licht an",photoperiod:"Photoperiode Wachstum",flower_photoperiod:"Photoperiode Bl\xFCte",ppfd_calibration:"PPFD-Sch\xE4tzung (ohne PAR-Sensor)",ppfd_at_full:"PPFD bei 100 %",ppfd_ref_distance:"Abstand bei dieser Messung",light_distance:"Aktueller Lampenabstand",ppfd_manual:"PPFD manuell",ppfd_hint:"Einmal PPFD bei 100 % Helligkeit messen und den Abstand notieren; daraus sch\xE4tzt die Integration PPFD aus Helligkeit und Abstand.",settings_phase:"Phase",phase:"Phase",apply:"\xDCbernehmen",confirm_phase:"Phase wirklich \xE4ndern?",advance_phase:"N\xE4chste Phase",confirm_advance:"Wirklich n\xE4chste Phase?",flower_switch:"Umstellung 12/12",flower_switch_due:"Wechsel auf 12/12 m\xF6glich (ein paar Tage mehr mit 18 h sind kein Problem)",confirm_flower:"Auf 12/12 umstellen",confirm_flower_q:"Wirklich auf 12/12?",postpone_flower:"Verschieben",postpone_days:"Verschieben um",settings_calibration:"Kalibrieren",cal_reservoir:"Tank",cal_res_hint:"\u201ELeer\u201C bei leerem Tank dr\xFCcken, \u201EVoll\u201C bei vollem Tank. Gespeichert wird der gerade gemessene Abstand.",res_empty:"Leer",res_full:"Voll",measured_now:"Jetzt gemessen",stored:"Gespeichert",cal_pot:"Topfgewicht",cal_pot_hint:"Feldkapazit\xE4t: direkt nach einer vollen Bew\xE4sserung dr\xFCcken, sobald kein Drain mehr kommt. Trockengewicht: bei trockenem Substrat dr\xFCcken.",cal_fc:"Feldkapazit\xE4t",cal_dry:"Trockengewicht",reset_dryback:"Dryback zur\xFCcksetzen",leaf_offset:"Blatttemperatur-Offset",leaf_hint:"Blatt- minus Lufttemperatur (IR-Thermometer), f\xFCr den Blatt-VPD.",settings_safety:"Bew\xE4sserung \u2013 Sicherheit",max_shot_seconds:"Max. Shot-Dauer",max_shots_per_day:"Max. Shots pro Tag",max_daily_runtime:"Max. Pumpenlaufzeit pro Tag",max_saturation:"Max. S\xE4ttigung",dripper_flow:"Durchfluss pro Topf",dripper_flow_hint:"Mit einem Messbecher messen: Pumpe 60 s laufen lassen und die Menge (mL) eines Topfes eintragen. Grundlage f\xFCr den Drain pro Shot.",drain_last:"Drain letzter Shot",drain_today:"Drain heute",drain_of_shot:"des Shots",safety_hint:"Harte Grenzen der Integration, unabh\xE4ngig von Automationen. 0 = unbegrenzt, wo erlaubt.",settings_grow:"Grow-Daten",container_size:"Topfgr\xF6\xDFe",tank_volume:"Tankvolumen",power_price:"Strompreis",settings_tools:"Werkzeuge",test_setup:"Setup testen",confirm_test_setup:"Wirklich testen? Ger\xE4te schalten kurz",test_pump:"Pumpe testen",confirm_test_pump:"Pumpe wirklich starten?",no_pump:"Keine Pumpe zugeordnet",test_result:"Letzter Test",export_csv:"CSV exportieren",archive_grow:"Grow archivieren",confirm_archive:"Wirklich archivieren?",mute_alerts:"Warnungen stumm (1 h)",phase_timeline:"Phasenverlauf",next_event:"N\xE4chster Trainingsschritt",flower_day:"Bl\xFCtetag",in_days:"in {n} Tagen",today:"heute",diary:"Tagebuch",diary_today:"Eintrag f\xFCr heute",comment:"Kommentar",image:"Bild (Pfad oder URL)",no_entries:"Noch keine Tagebucheintr\xE4ge",since:"seit",training:{lollipopping:"Lollipopping",defoliation_1:"Entlauben 1",defoliation_2:"Entlauben 2",flush:"Sp\xFClen",harvest_check:"Erntecheck"},phases:{seedling:"S\xE4mling",clone:"Steckling",veg:"Wachstum",stretch:"Stretch",bulk:"Bl\xFCte",ripen:"Reife",drying:"Trocknung"},climate_states:{off:"Aus",ok:"OK",heating:"Heizt",cooling:"K\xFChlt",venting:"L\xFCftet",dehumidifying:"Entfeuchtet",humidifying:"Befeuchtet",night_cooling:"K\xFChlt f\xFCr die Nacht ab",too_warm_no_cooling:"Zu warm, keine K\xFChlung",too_cold_no_heater:"Zu kalt, keine Heizung",too_humid_no_device:"Zu feucht, kein Ger\xE4t",too_dry_no_device:"Zu trocken, kein Befeuchter",humidifier_tank_empty:"Befeuchter-Tank leer",water_less:"VPD niedrig: weniger gie\xDFen",sensor_error:"Sensorfehler"},climate_device_names:{heater:"Heizung",cooler:"K\xFChlung",humidifier:"Befeuchter",dehumidifier:"Entfeuchter",exhaust:"Abluft",humidifier_fan:"Befeuchter-L\xFCfter"},climate_reasons:{too_cold:"zu kalt",heater_boost:"Heizziel angehoben (VPD niedrig)",too_warm:"zu warm",in_band:"im Ziel",too_humid:"zu feucht",vpd_low:"VPD niedrig",too_dry:"zu trocken",vpd_high:"VPD hoch",tank_empty:"Tank leer",dehumidifier_on:"Entfeuchter l\xE4uft",lockout:"Sperre nach Entfeuchter",humidifier_on:"Befeuchter noch an",min_off:"Mindestpause",min_on:"Mindestlaufzeit",unavailable:"nicht erreichbar",sensor_error:"Sensorfehler",min_duty:"Mindest-Luftwechsel",idle:"Ruhe",run_on:"Nachlauf",humidifier_on_fan:"mit Befeuchter"},alert_text:{vpd_high:"VPD zu hoch",vpd_low:"VPD zu niedrig",dli_high:"DLI zu hoch",dli_low:"DLI zu niedrig",co2_high:"CO\u2082 zu hoch",co2_low:"CO\u2082 zu niedrig",dryback_high:"Nacht-Dryback (P3) zu hoch",dryback_low:"Nacht-Dryback (P3) zu niedrig",reservoir_low:"Tank fast leer",reservoir_critical:"Tank leer",irrigation_locked:"Bew\xE4sserung gesperrt ({reasons})",wilting:"Welkegefahr: Notshot",substrate_wet:"Substrat noch nass: P1 verschoben",no_runoff:"Seit {days} Tagen kein Abfluss",root_zone_wet:"Abfluss-pH unter Feed-pH: Wurzelzone zu nass",steering_needs_calibration:"Automatik braucht Kalibrierung",flower_switch_due:"Wechsel auf 12/12 m\xF6glich",short_day_detected:"12/12 erkannt ({hours} h) \u2013 Bl\xFCte gestartet? Umstellung best\xE4tigen",phase_switch_due:"Phasenwechsel f\xE4llig: {phase} \u2192 {to}",climate_too_warm_no_cooling:"Zu warm, keine K\xFChlung",climate_too_cold_no_heater:"Zu kalt, keine Heizung",climate_too_humid_no_device:"Zu feucht, kein Entfeuchter und keine Abluft",climate_too_dry_no_device:"Zu trocken, kein Befeuchter",climate_humidifier_tank_empty:"Befeuchter-Tank leer",climate_water_less:"VPD niedrig: es wird etwas weniger gegossen",climate_sensor_error:"Klimaautomatik: Temperatur-/Feuchtesensor nicht erreichbar"},lock_reasons:{kill_switch:"ausgeschaltet",daily_shot_cap:"Tageslimit Shots",daily_runtime_cap:"Tageslimit Laufzeit",pot_saturated:"Topf ges\xE4ttigt",substrate_saturated:"Substrat ges\xE4ttigt",reservoir_critical:"Tank leer",reservoir_empty:"Tank leer (Schwimmer)",reservoir_sensor_unavailable:"Tank-Schwimmer nicht erreichbar"}};function Me(e){return(e||"en").split("-")[0]==="de"?Rr:Pr}function y(e,t){return e.replace(/\{(\w+)\}/g,(r,n)=>String(t[n]??""))}function De(e,t){let r=t.key?e.alert_text[t.key]:void 0;if(!r)return t.message;let n=t.params??{};return y(r,{reasons:(n.reasons??[]).map(s=>e.lock_reasons[s]??s).join(", "),phase:e.phases[n.phase]??n.phase??"",to:n.to?e.phases[n.to]??n.to:"\u2013",days:n.days!=null?String(n.days):"",hours:n.hours!=null?String(n.hours):""})}var J=3600*1e3,O=24*J,S={s1:"var(--pg-s1)",s2:"var(--pg-s2)",s3:"var(--pg-s3)",s4:"var(--pg-s4)",s5:"var(--pg-s5)",s6:"var(--pg-s6)"},Qt=[S.s2,S.s3,S.s4,S.s5];function Y(e){if(!e)return null;let t=Date.parse(e);return isNaN(t)?null:t}function yt(e,t=Date.now()){let r=Y(e?.lights_on),n=Y(e?.lights_off);if(!e||r===null||n===null||n<=r)return null;let s=e.phase_times??{},i=e.phase??"P3",a=Y(s.P1)??Y(e.first_shot_at)??(i==="P0"?Math.max(t,r+J):r+J),o=Y(s.P2)??(i==="P1"?Math.max(t,a+J):a+2*J),l=Y(s.P3)??Y(e.planned_last_shot_at)??n-2*J;return a<r&&(a=r+J),a=Math.min(Math.max(a,r),n),o=Math.min(Math.max(o,a),n),l=Math.min(Math.max(l,o),n),{on:r,off:n,phases:[["P0",r,a],["P1",a,o],["P2",o,l],["P3",l,n]].filter(([,p,g])=>g>p).map(([p,g,h])=>({phase:p,start:g,end:h,future:g>t}))}}function Mr(e,t,r){let n=`pot${t+1}_weight`;return r&&e.grow.entities[n]?n:"weight"}function Le(e){let t=["weight"],r=e.grow.pots?.length??0;if(r>1)for(let n=1;n<=r;n++)t.push(`pot${n}_weight`);return t}function Mt(e,t=0,r=240,n=!1){let i=e.t.ui,a=Date.now(),o=a-O,l=Mr(e,t,n),u=e.points(l),p=u.filter(([_])=>_>=o),g=u.filter(([_])=>_<o&&_>=o-O).map(([_,b])=>[_+O,b]),h=e.grow.pots?.[t],f=h?.field_capacity??(t===0?e.grow.calibration?.field_capacity??null:null),v=h?.dry_weight??(t===0?e.grow.calibration?.dry_weight??null:null),$=e.grow.history?.pot_targets?.[t],z=$?.w_peak_target??$?.w_peak??f,w=e.band("dryback_p3"),R=[{label:i.today,color:S.s1,points:p,kind:"line"}];g.length&&R.push({label:i.yesterday,color:S.s1,points:g,dashed:!0});let M=[],Q=[];if(f!=null&&M.push({y:f,label:i.fc}),$?.w_peak_target!=null&&f!=null&&Math.abs($.w_peak_target-f)>5&&M.push({y:$.w_peak_target,label:i.peak_target}),z!=null&&v!=null&&z>v&&w){let _=C=>z-(z-v)*(C/100);Q.push({label:`${i.dryback_target} ${e.number(w[0],0)}\u2013${e.number(w[1],0)} %`,points:[[o,_(w[1]),_(w[0])],[a,_(w[1]),_(w[0])]]});let b=h?.wilt_weight??_(w[1]+10);M.push({y:b,label:h?.wilt_weight?i.wilt:i.wilt_derived,tone:"critical"})}else h?.wilt_weight&&M.push({y:h.wilt_weight,label:i.wilt,tone:"critical"});let T=[],L=yt(e.grow.history?.day,a);if(L){T.push({start:L.off-O,end:L.on,label:i.night,shade:3}),T.push({start:L.on-O,end:L.off-O,label:i.lights_on,shade:0});for(let _ of L.phases)T.push({start:_.start,end:_.end,label:_.phase,title:i.p_desc[_.phase],shade:_.phase==="P1"?1:0});T.push({start:L.off,end:L.on+O,label:i.night,shade:3})}let m=(e.grow.history?.shots??[]).map(_=>({t:Date.parse(_.ts),label:y(i.shot_tip,{kind:_.kind?.toUpperCase?.()??"",ml:e.number(_.ml,0)})}));return d`<pg-plot .series=${R} .areas=${Q} .rules=${M} .spans=${T} .markers=${m}
    .start=${o} .end=${a} .height=${r} unit="g" .decimals=${0} .lang=${e.lang}
    no-data=${e.has(l)?i.missing_history:i.missing_sensor}></pg-plot>`}function Ne(e){return new Date(`${e}T00:00:00`).getTime()}function He(e){let t=e.t.ui,r=(e.grow.history?.nights??[]).filter(o=>o.dryback!=null),n=e.band("dryback_p3");if(!r.length)return d`<div class="empty">${t.missing_nights}</div>`;let s=r.map(o=>[Ne(o.date),o.dryback]),i=Math.min(s[0][0],Date.now()-14*O),a=s[s.length-1][0]+O;return d`<pg-plot days zero .series=${[{label:e.t.p3_dryback,color:S.s1,points:s,kind:"bars",inBand:o=>!n||o>=n[0]&&o<=n[1]}]} .areas=${n?[{label:e.t.ui.dryback_target,points:[[i,n[0],n[1]],[a,n[0],n[1]]]}]:[]}
    .start=${i} .end=${a} .height=${180} unit="%" .decimals=${1} .lang=${e.lang}></pg-plot>`}function Ie(e){let t=e.t.ui,r=(e.grow.history?.runoff_days??[]).filter(o=>o.pct!=null),n=e.band("runoff_pct");if(!r.length)return d`<div class="empty">${t.missing_runoff_days}</div>`;let s=r.map(o=>[Ne(o.date),o.pct]),i=Math.min(s[0][0],Date.now()-14*O),a=s[s.length-1][0]+O;return d`<pg-plot days zero .series=${[{label:e.t.runoff_today,color:S.s1,points:s,kind:"bars",inBand:o=>!n||o>=n[0]&&o<=n[1]}]} .areas=${n?[{label:e.t.target,points:[[i,n[0],n[1]],[a,n[0],n[1]]]}]:[]}
    .start=${i} .end=${a} .height=${170} unit="%" .decimals=${1} .lang=${e.lang}></pg-plot>`}var D={l:40,r:12,t:10,b:30};function Oe(e){return .6108*Math.exp(17.27*e/(e+237.3))}function Dr(e,t){return Oe(e)*(1-t/100)}function Lr(e,t){return 100*(1-t/Oe(e))}var vt=class extends P{constructor(){super(...arguments);this.band=null;this.tempBand=null;this.current=null;this.trail=[];this.labels={zone:"Target",humid:"too humid",dry:"too dry",now:"Now",trail:"24 h"};this.lang="en";this._w=0}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(r=>{let n=Math.round(r[0].contentRect.width);n&&n!==this._w&&(this._w=n)}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}render(){let r=this._w||400,n=Math.round(Math.min(320,Math.max(220,r*.62))),s=r-D.l-D.r,i=n-D.t-D.b,a=[...this.trail.map(m=>m[0]),...this.current?[this.current.t]:[],...this.tempBand??[]],o=Math.floor(Math.min(18,...a)-1),l=Math.ceil(Math.max(32,...a)+1),u=30,p=90,g=m=>D.l+(m-o)/(l-o)*s,h=m=>D.t+i-(Math.min(p,Math.max(u,m))-u)/(p-u)*i,f=40,v=m=>Array.from({length:f+1},(_,b)=>{let C=o+(l-o)*b/f;return[g(C),h(Lr(C,m))]}),$=m=>m.map(([_,b])=>`${_.toFixed(1)},${b.toFixed(1)}`).join(" "),z=c,w=c,R=c;if(this.band){let m=v(this.band[0]),_=v(this.band[1]);z=x`<polygon class="zone" points=${$([...m,...[..._].reverse()])}></polygon>
        <polyline class="iso" points=${$(m)}></polyline><polyline class="iso" points=${$(_)}></polyline>`,w=x`<polygon class="humid" points=${$([...m,[g(l),h(p)],[g(o),h(p)]])}></polygon>`,R=x`<polygon class="dry" points=${$([..._,[g(l),h(u)],[g(o),h(u)]])}></polygon>`}let M=[];for(let m=Math.ceil(o/2)*2;m<=l;m+=r<420?4:2)M.push(m);let Q=[30,45,60,75,90],T=this.current,L=T?Dr(T.t,T.rh):null;return d`
      <svg width=${r} height=${n} viewBox="0 0 ${r} ${n}" role="img"
        aria-label=${T?`${this.labels.now}: ${T.t} \xB0C, ${T.rh} %, VPD ${L?.toFixed(2)} kPa`:this.labels.zone}>
        ${w}${R}${z}
        ${this.tempBand?x`<rect class="tband" x=${g(this.tempBand[0])} y=${D.t}
          width=${Math.max(0,g(this.tempBand[1])-g(this.tempBand[0]))} height=${i}></rect>`:c}
        ${Q.map(m=>x`<line class="grid" x1=${D.l} x2=${D.l+s} y1=${h(m)} y2=${h(m)}></line>
          <text class="tick" x=${D.l-6} y=${h(m)+4} text-anchor="end">${m} %</text>`)}
        ${M.map(m=>x`<text class="tick" x=${g(m)} y=${n-12} text-anchor="middle">${m}°</text>`)}
        ${this.band?x`
          <text class="region" x=${D.l+8} y=${D.t+16}>${this.labels.humid}</text>
          <text class="region" x=${D.l+s-8} y=${D.t+i-8} text-anchor="end">${this.labels.dry}</text>`:c}
        ${this.trail.length>1?x`<polyline class="trail" points=${$(this.trail.map(([m,_])=>[g(m),h(_)]))}></polyline>`:c}
        ${T?x`<circle class="now-ring" cx=${g(T.t)} cy=${h(T.rh)} r="9"></circle>
          <circle class="now" cx=${g(T.t)} cy=${h(T.rh)} r="5"></circle>`:c}
      </svg>
      <div class="legend">
        ${this.band?d`<span><i class="sw zone"></i>${this.labels.zone} ${this.band[0]}–${this.band[1]} kPa</span>`:c}
        <span><i class="sw trail"></i>${this.labels.trail}</span>
        ${T?d`<span><i class="sw now"></i>${this.labels.now}
          <b>${T.t.toLocaleString(this.lang,{maximumFractionDigits:1})} °C · ${Math.round(T.rh)} % ·
          ${L.toLocaleString(this.lang,{minimumFractionDigits:2,maximumFractionDigits:2})} kPa</b></span>`:c}
      </div>`}};vt.properties={band:{attribute:!1},tempBand:{attribute:!1},current:{attribute:!1},trail:{attribute:!1},labels:{attribute:!1},lang:{type:String},_w:{state:!0}},vt.styles=N`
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
  `;customElements.get("pg-vpd-map")||customElements.define("pg-vpd-map",vt);function rt(e,t){let r=Date.now(),n=r-t*3600*1e3,s=Math.min(...e.map(i=>i.points[0]?.[0]??1/0));return[isFinite(s)?Math.max(n,s):n,r]}function X(e){return async t=>{t.preventDefault();let r=t.target,n=r.querySelector("button[type=submit]");n&&(n.disabled=!0);try{await e(r)&&r.reset()}finally{n&&(n.disabled=!1)}}}var Nr=5e3,$t=class extends P{constructor(){super(...arguments);this.label="";this.confirmLabel="";this.disabled=!1;this._armed=!1}disconnectedCallback(){super.disconnectedCallback(),this._timer&&window.clearTimeout(this._timer)}_click(){if(!this.disabled){if(!this._armed){this._armed=!0,this._timer=window.setTimeout(()=>this._armed=!1,Nr);return}this._timer&&window.clearTimeout(this._timer),this._armed=!1,this.dispatchEvent(new CustomEvent("confirmed",{bubbles:!0,composed:!0}))}}render(){return d`<button class=${this._armed?"armed":""} ?disabled=${this.disabled}
      @click=${this._click}>${this._armed?this.confirmLabel:this.label}</button>`}};$t.properties={label:{type:String},confirmLabel:{type:String,attribute:"confirm-label"},disabled:{type:Boolean},_armed:{state:!0}},$t.styles=N`
    button { font: inherit; font-size: 14px; font-weight: 500; cursor: pointer; padding: 7px 14px; border-radius: 8px;
      border: 1px solid var(--divider-color); background: var(--card-background-color);
      color: var(--primary-color); white-space: nowrap; }
    button:hover { background: color-mix(in srgb, var(--primary-color) 8%, var(--card-background-color)); }
    button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    button.armed { background: var(--error-color, #db4437); border-color: var(--error-color, #db4437); color: #fff; }
    button:disabled { opacity: 0.5; cursor: default; }
  `;customElements.get("pg-confirm-button")||customElements.define("pg-confirm-button",$t);var Fe={critical:0,warning:1,info:2};function Dt(e,t){return e.state(t)?.state==="on"}function nt(e,t,r){return d`<button class="action" @click=${()=>e.goTab(t)}>${r}</button>`}function Hr(e){let r=e.state("mix_micro_ml")?.attributes;if(r?.volume_l)return y(e.t.ui.todo_refill_mix,{l:e.number(r.volume_l,1),c:e.number(e.num("mix_calmag_ml")??0,1),m:e.number(e.num("mix_micro_ml")??0,1),b:e.number(e.num("mix_bloom_ml")??0,1)})}function te(e){let t=e.t,r=t.ui,n=[],s=e.state("steering_status")?.state;if(s==="wilting"&&n.push({severity:"critical",title:r.todo_wilting,why:r.todo_wilting_why,covers:["wilting"],action:d`<button class="action" @click=${()=>e.goTab("irrigation")}>${r.details}</button>`}),Dt(e,"irrigation_locked")){let h=e.state("irrigation_locked")?.attributes.reasons??[];n.push({severity:"critical",title:r.locked,covers:["irrigation_locked"],why:h.map(f=>t.lock_reasons[f]??f).join(", "),action:d`<button class="action" @click=${()=>e.moreInfo("irrigation_locked")}>${r.details}</button>`})}let i=e.status("reservoir_status");if((i==="critical"||i==="low"||i==="warning")&&n.push({severity:i==="critical"?"critical":"warning",title:r.todo_refill,why:Hr(e),covers:["reservoir_low","reservoir_critical"],action:nt(e,"nutrients",r.go_nutrients)}),s==="needs_calibration"&&n.push({severity:"warning",title:r.todo_calibrate,why:r.todo_calibrate_why,covers:["steering_needs_calibration"],action:nt(e,"settings",r.go_settings)}),Dt(e,"flush_recommended")){let h=e.state("flush_recommended")?.attributes.reason;n.push({severity:"warning",title:r.todo_flush,why:t.flush_reasons[h]??h,action:nt(e,"nutrients",r.go_flush)})}if(Dt(e,"phase_switch_due")){let h=e.state("phase_switch_due")?.attributes??{},f=e.grow.phase==="seedling";n.push({severity:"info",title:f?r.todo_seedling:y(r.todo_phase,{to:t.phases[h.switch_to]??h.switch_to??""}),why:y(r.todo_phase_why,{phase:t.phases[e.grow.phase]??e.grow.phase}),covers:["phase_switch_due"],action:A(e,"advance_phase",t.advance_phase,t.confirm_advance)})}Dt(e,"flower_switch_due")&&n.push({severity:"info",title:r.todo_flower,why:r.todo_flower_why,covers:["flower_switch_due","short_day_detected"],action:d`${A(e,"confirm_flower",t.confirm_flower,t.confirm_flower_q)}
        ${A(e,"postpone_flower",t.postpone_flower)}`});let a=e.state("rootzone_recommendation")?.state;a==="log_runoff"||a==="log_fresh_runoff"?n.push({severity:"info",title:a==="log_runoff"?r.todo_runoff:r.todo_fresh_runoff,why:a==="log_runoff"?r.todo_runoff_why:r.todo_fresh_runoff_why,action:nt(e,"rootzone",r.go_rootzone)}):a==="no_runoff"&&n.push({severity:"warning",title:y(r.todo_no_runoff,{days:e.num("days_without_runoff")??""}),why:r.todo_no_runoff_why,covers:["no_runoff"],action:nt(e,"irrigation",r.details)});let o=Ve(e);o&&n.push({severity:o==="sensor_error"?"critical":o==="water_less"?"info":"warning",title:t.climate_states[o]??o,why:o==="water_less"?r.todo_water_less_why:r.todo_climate_why,covers:[`climate_${o}`],action:nt(e,"climate",r.go_climate)});let l=e.state("next_training_event"),u=l?.attributes.in_days;l&&l.state!=="unknown"&&l.state!=="unavailable"&&u!=null&&u<=1&&n.push({severity:"info",covers:[],title:y(r.todo_training,{what:t.training[l.state]??l.state,when:u<=0?t.today:r.tomorrow}),action:d`<button class="action" @click=${()=>e.goTab("log")}>${r.details}</button>`});let p=new Set(n.flatMap(h=>h.covers??[])),g=e.state("alert_level")?.attributes.items??[];for(let h of g)h.key&&p.has(h.key)||n.push({severity:h.severity==="critical"?"critical":h.severity==="warning"?"warning":"info",title:De(t,h)});return n.sort((h,f)=>Fe[h.severity]-Fe[f.severity])}function Be(e){let t=te(e),r=e.t.ui;return t.length?d`<section class="card todo" aria-label=${r.todo}>
    <h2>${r.todo} <span class="count">${t.length}</span></h2>
    <ul>
      ${t.map(n=>d`<li class=${n.severity}>
        <span class="sev ${n.severity}" aria-hidden="true"></span>
        <div class="what">
          <div class="ttl">${n.title}</div>
          ${n.why?d`<div class="why">${n.why}</div>`:c}
        </div>
        ${n.action?d`<div class="do">${n.action}</div>`:c}
      </li>`)}
    </ul>
  </section>`:d`<section class="todo calm" aria-label=${r.todo}>
      <span class="sev ok"></span><span>${r.todo_none}</span>
    </section>`}var We={weight:48},Ir={optimal:"ok",ok:"ok",high:"warning",low:"warning",warning:"warning",critical:"critical"};function st(e,t){let r=e.state(t)?.state;return r?Ir[r]:void 0}function ee(e,t){let r=e.state(t);if(!r||r.state==="unknown"||r.state==="unavailable")return null;let n=new Date(r.state);return isNaN(n.getTime())?null:n.toLocaleTimeString(e.lang,{hour:"2-digit",minute:"2-digit"})}function Or(e,t){if(!t)return null;let r=new Date(t);return isNaN(r.getTime())?null:r.toLocaleTimeString(e.lang,{hour:"2-digit",minute:"2-digit"})}function Fr(e){let t=e.state("steering_status")?.state;return t==="needs_calibration"||t==="no_weight"}function re(e){let t=e.t.ui,r=e.band("dryback_p3"),n=e.grow.history?.day?.p3_dryback??e.num("p3_dryback"),s=e.state("light_elapsed_pct")?.attributes.light_on,i=s===!1||s==null&&e.state("dryback_status")?.state==="waiting",a=e.state("steering_status")?.state,o=[r?y(t.night_target,{lo:e.number(r[0],0),hi:e.number(r[1],0)}):"",n!=null?y(t.last_night,{v:e.number(n,1)}):""].filter(Boolean).join(" \xB7 ");return e.reading({key:"dryback_pct",label:t.dryback_now,value:e.num("dryback_pct"),unit:"%",band:r,sub:o,neutral:!0,word:i?t.dryback_night:t.dryback_day,status:a==="wilting"?"critical":void 0,missing:Fr(e)||e.num("dryback_pct")===null?{title:t.missing_calibration,hint:t.missing_calibration_hint,tab:"settings"}:null})}function ne(e){let t=e.t.ui,r=e.num("runoff_today_pct");return e.reading({key:"runoff_today_pct",label:e.t.runoff_today,value:r,unit:"%",band:e.band("runoff_pct"),missing:r===null?{title:t.missing_runoff_today,hint:t.missing_runoff_today_hint}:null})}function se(e){let t=e.t.ui,r=e.num("substrate_ec_estimate"),n=e.state("substrate_ec_estimate")?.attributes.athena_reference_band;return e.reading({key:"substrate_ec_estimate",label:t.substrate_ec,value:r,unit:"mS/cm",decimals:2,band:Array.isArray(n)?[n[0],n[1]]:null,missing:r===null?{title:t.missing_runoff_log,hint:t.missing_runoff_log_hint,tab:"rootzone"}:null})}function ie(e){return e.reading({key:"vpd",label:e.t.vpd,value:e.num("vpd"),unit:"kPa",decimals:2,band:e.band("vpd"),status:st(e,"vpd_status")})}function Br(e){let t=e.t.ui,r=e.num("temperature"),n=e.num("humidity"),s=e.band("temp_day"),i=e.band("rh"),a=[s?`${e.number(s[0],1)}\u2013${e.number(s[1],1)} \xB0C`:"",i?`${e.number(i[0],0)}\u2013${e.number(i[1],0)} %`:""].filter(Boolean).join(" \xB7 ");return e.reading({key:"temperature",label:t.temp_rh,value:r,band:s,text:r===null?void 0:d`${e.number(r,1)}<small>°C</small> · ${n===null?"\u2013":e.number(n,0)}<small>%</small>`,sub:a?`${e.t.target} ${a}`:void 0,missing:r===null?{title:t.missing_sensor}:null})}function ae(e){let t=e.t.ui,r=e.num("dli"),[n,s]=e.grow.dli_target,i=e.num("light_remaining"),a=n!=null&&s!=null?[n,s]:null;return e.reading({key:"dli",label:t.dli_so_far,value:r,unit:"mol/m\xB2",band:a,status:st(e,"dli_status"),sub:[a?`${e.t.target} ${e.number(n,0)}\u2013${e.number(s,0)}`:"",i!=null&&i>0?y(t.light_left,{h:e.number(i,1)}):""].filter(Boolean).join(" \xB7 "),missing:r===null?{title:t.missing_dli,hint:t.missing_dli_hint,tab:"settings"}:null})}function Vr(e){let t=e.t.ui,r=e.num("reservoir_pct"),n=e.num("reservoir_liters"),s=e.state("reservoir_status")?.state;return e.reading({key:"reservoir_pct",label:t.tank,value:r,meter:r,text:r===null?void 0:d`${e.number(r,0)}<small>%</small>${n!==null?d` · ${e.number(n,1)}<small>L</small>`:""}`,status:s==="critical"?"critical":s==="low"||s==="warning"?"warning":void 0,sub:e.num("water_temp")!==null?`${e.t.water_temp} ${e.fmt("water_temp")}`:void 0,missing:r===null?{title:t.missing_sensor}:null})}function oe(e){let t=e.t.ui,r=e.state("auto_irrigation")?.state==="on",n=ee(e,"next_shot"),s=Or(e,e.grow.history?.day?.last_shot_at),i=e.num("irrigation_shots_today"),a=e.grow.history?.shots?.some(o=>Date.parse(o.ts)>=Date.parse(e.grow.history?.day?.lights_on??""))??!1;return e.reading({key:"next_shot",label:e.t.next_shot,tab:"irrigation",text:n??(r?"\u2013":t.auto_off),sub:[a&&s?y(t.last_shot_at,{time:s}):t.no_shot_today,i!==null?`${e.number(i,0)} ${e.t.shots_today}`:""].filter(Boolean).join(" \xB7 ")})}function Wr(e){let t=e.t.ui,r=e.state("next_training_event");if(!r||r.state==="unknown"||r.state==="unavailable")return e.reading({label:t.next_training,missing:{title:t.missing_training,tab:"log"}});let n=r.attributes.in_days;return e.reading({key:"next_training_event",label:t.next_training,text:e.t.training[r.state]??r.state,sub:n==null?void 0:n<=0?e.t.today:n===1?t.tomorrow:y(e.t.in_days,{n})})}function Ue(e){let t=e.t.ui,r=te(e).length>0;return d`
    <div class="ov wide ${r?"":"calm"}">
    ${Be(e)}
    <section class="readings ov-read" aria-label=${e.t.tabs.overview}>
      ${re(e)}
      ${ne(e)}
      ${se(e)}
      ${ie(e)}
      ${Br(e)}
      ${ae(e)}
      ${Vr(e)}
      ${oe(e)}
      ${Wr(e)}
    </section>
    </div>
    <section class="card wide">
      <h2>${t.chart_weight}</h2>
      ${Mt(e,0,260)}
    </section>`}function je(e){let t={dryback_rate:24};for(let r of Le(e))t[r]=48;return t}var it=0;function Lt(e,t,r,n=c){let s=e.grow.entities[t],i=s?e.hass.states[s]:void 0;return!s||!i?c:d`<div class="row">
    <span>${r}</span>${n}
    <ha-switch .checked=${i.state==="on"} aria-label=${r}
      @change=${()=>e.hass.callService("switch","toggle",{entity_id:s})}></ha-switch>
  </div>`}function Ur(e){let t=e.t,r=t.ui,n=e.state("irrigation_locked")?.state==="on",s=e.state("steering_mode")?.state,i=e.state("steering_status")?.state,a=ee(e,"last_shot_planned"),o=e.num("flow_learned");return d`<section class="card wide">
    <h2>${t.steering}</h2>
    <div class="switches">
      ${Lt(e,"auto_irrigation",t.auto_irrigation)}
      ${Lt(e,"irrigation_enabled",t.irrigation_enabled,n?d`<span class="badge critical">${t.irrigation_locked}</span>`:c)}
    </div>
    <div class="readings steer">
      ${e.reading({key:"steering_mode",label:t.steering_mode,text:s?t.modes[s]??s:void 0})}
      ${e.reading({key:"steering_status",label:t.steering_status,text:i?t.steering_states[i]??i:void 0,status:i==="wilting"?"critical":i==="ok"?"ok":i?"warning":void 0})}
      ${re(e)}
      ${e.reading({key:"p3_dryback",label:t.p3_dryback,value:e.num("p3_dryback"),unit:"%",band:e.band("dryback_p3"),status:st(e,"dryback_status"),missing:e.num("p3_dryback")===null?{title:r.missing_nights}:null})}
      ${ne(e)}
      ${oe(e)}
      ${e.reading({key:"last_shot_planned",label:t.last_shot_planned,text:a??void 0,missing:a?null:{title:r.planned_none}})}
      ${e.reading({key:"drain_last",label:t.drain_last,value:e.num("drain_last"),decimals:0,sub:e.num("drain_today_pct")!==null?`${t.drain_today} ${e.fmt("drain_today_pct",0)}`:void 0})}
      ${e.reading({key:"flow_learned",label:t.flow_learned,value:o,decimals:0,missing:o===null?{title:r.flow_unlearned,hint:r.flow_hint}:null})}
    </div>
  </section>`}function jr(e){let t=e.grow.pots??[];return t.length<2?c:(it>=t.length&&(it=0),d`<div class="potsel" role="tablist" aria-label=${e.t.ui.pot}>
    ${t.map((r,n)=>d`<button role="tab" aria-selected=${n===it}
      class=${n===it?"on":""} @click=${()=>{it=n,e.refresh()}}>${r.name}</button>`)}
  </div>`)}function Gr(e){let t=e.grow.pots??[];if(t.length<2)return c;let r=e.t,n=(s,i=0,a="")=>s==null?"\u2013":`${e.number(s,i)}${a}`;return d`<table class="tbl">
    <thead><tr><th>${r.ui.pot}</th><th>${r.weight}</th><th>${r.dryback}</th><th>${r.runoff_today}</th><th>${r.ui.fc}</th></tr></thead>
    <tbody>${t.map(s=>d`<tr>
      <td>${s.name}</td><td>${n(s.weight,0," g")}</td><td>${n(s.dryback_pct,1," %")}</td>
      <td>${n(s.runoff_today_pct,1," %")}</td><td>${n(s.field_capacity,0," g")}</td></tr>`)}</tbody>
  </table>`}function Kr(e){let t=e.t.ui,r=e.grow.dryback_rates??{},n=["day","night","p0"].some(o=>r[o]!=null),s=e.points("dryback_rate"),i=Date.now(),a=(o,l)=>e.reading({label:l,value:r[o]??null,unit:"%/h",decimals:2,missing:r[o]==null?{title:t.missing_rates}:null});return d`<section class="card">
    <h2>${t.chart_rates}</h2>
    ${n?d`<div class="readings three">${a("day",t.rate_day)}${a("night",t.rate_night)}${a("p0",t.rate_p0)}</div>
      <p class="muted">${t.rates_hint}</p>`:d`<p class="empty">${t.missing_rates}</p>`}
    <h3>${t.chart_rate_24h}</h3>
    <pg-plot .series=${[{label:e.t.dryback,color:S.s1,points:s,kind:"step"}]}
      .start=${i-24*3600*1e3} .end=${i} .height=${150} unit="%/h" .decimals=${2} .lang=${e.lang}
      no-data=${e.has("dryback_rate")?t.missing_history:t.missing_sensor}></pg-plot>
  </section>`}function Ge(e){let t=e.t.ui,r=e.grow.pots??[],n=r.length>1?Math.min(it,r.length-1):0,s=e.band("dryback_p3"),i=e.band("runoff_pct");return d`
    ${Ur(e)}
    <section class="card wide">
      <div class="cardhead"><h2>${t.chart_weight}</h2>${jr(e)}</div>
      ${Mt(e,n,280,r.length>1)}
      ${Gr(e)}
    </section>
    <section class="card">
      <h2>${t.chart_nights}</h2>
      ${s?d`<p class="muted">${y(t.target_band,{lo:e.number(s[0],0),hi:e.number(s[1],0),unit:"%"})}</p>`:c}
      ${He(e)}
    </section>
    <section class="card">
      <h2>${t.chart_runoff_days}</h2>
      ${i?d`<p class="muted">${y(t.target_band,{lo:e.number(i[0],0),hi:e.number(i[1],0),unit:"%"})}</p>`:c}
      ${Ie(e)}
    </section>
    ${Kr(e)}`}var Ke=["sensor_error","too_warm_no_cooling","too_cold_no_heater","too_humid_no_device","humidifier_tank_empty","too_dry_no_device","water_less"];function Nt(e,t,r,n=1){return Array.isArray(t)&&t.length===2?`${e.number(t[0],n)}\u2013${e.number(t[1],n)} ${r}`:"\u2013"}function Zr(e){let t=e.t,r=t.ui,n=e.state("climate_status");if(!n)return c;let s=n.attributes,i=n.state!=="off",a=i?n.state:s.advice,o=a?t.climate_states[a]??a:void 0,l=s.targets??{},u=s.devices??{},p=Object.keys(u),g=i?a==="sensor_error"?"critical":a&&Ke.includes(a)?"warning":"ok":void 0,h=Array.isArray(l.temp)?l.temp:null,f=Array.isArray(l.rh)?l.rh:null,v=typeof l.heater_boost=="number"&&l.heater_boost>0?y(r.climate_boost,{b:e.number(l.heater_boost,1)}):"",$=z=>z==="on"?r.state_on:z==="off"?r.state_off:r.climate_unavailable;return d`<section class="card wide">
    <h2>${r.climate_auto}</h2>
    <div class="switches">${Lt(e,"climate_automation",r.climate_auto)}</div>
    <div class="readings steer">
      ${e.reading({key:"climate_status",label:r.climate_status,text:i?o:y(r.climate_off_advice,{s:o??"\u2013"}),status:g})}
      ${e.reading({key:"climate_temp_target",label:r.climate_temp_now,value:e.num("climate_temp_target"),unit:"\xB0C",band:h,neutral:!0,word:l.night?r.climate_night_active:void 0,sub:[y(r.climate_day_night,{d:Nt(e,l.temp_day,"\xB0C"),n:Nt(e,l.temp_night,"\xB0C")}),v].filter(Boolean).join(" \xB7 ")})}
      ${e.reading({key:"climate_rh_target",label:r.climate_rh_now,value:e.num("climate_rh_target"),unit:"%",decimals:0,band:f,neutral:!0,word:l.night?r.climate_night_active:void 0,sub:y(r.climate_day_night,{d:Nt(e,l.rh_day,"%",0),n:Nt(e,l.rh_night,"%",0)})})}
    </div>
    ${p.length?d`<h3>${r.climate_devices}</h3>
      <div class="kv">
        ${p.map(z=>{let w=u[z],R=i&&w.desired&&w.state&&w.desired!==w.state?` \u2192 ${$(w.desired)}`:"",M=w.reason?` \xB7 ${t.climate_reasons[w.reason]??w.reason}`:"";return d`<span>${t.climate_device_names[z]??z}</span><b>${$(w.state)}${R}${M}</b>`})}
      </div>`:d`<p class="muted">${r.climate_no_devices}</p>`}
    <p class="note">${r.climate_blueprint}</p>
  </section>`}function Ve(e){let t=e.state("climate_status")?.state;return t&&Ke.includes(t)?t:null}var Ze={temperature:24,humidity:24,vpd:24,dli:24,transpiration_rate:24};function qr(e){let t=e.points("temperature",!1),r=e.points("humidity",!1);if(!t.length||!r.length)return[];let n=[],s=0;for(let[i,a]of t){for(;s+1<r.length&&r[s+1][0]<=i;)s++;r[s][0]<=i&&n.push([a,r[s][1]])}return n}function Yr(e){let t=e.t.ui,r=yt(e.grow.history?.day),[n,s]=e.grow.dli_target;if(!e.has("dli")||e.num("dli")===null)return d`<p class="empty">${t.missing_dli}. ${t.missing_dli_hint}</p>`;let i=Date.now(),a=r?r.on:i-24*3600*1e3,o=r?Math.max(r.off,i):i,l=e.points("dli").filter(([p])=>p>=a),u=r&&n!=null&&s!=null?[{label:t.dli_pace,points:[[r.on,0,0],[r.off,n,s]]}]:[];return d`<pg-plot zero .series=${[{label:e.t.dli,color:S.s4,points:l,kind:"line"}]}
    .areas=${u} .start=${a} .end=${o} .height=${200} unit="mol/m²" .decimals=${1} .lang=${e.lang}
    no-data=${t.missing_history}></pg-plot>`}function qe(e){let t=e.t,r=t.ui,n=e.grow.targets,s=[{label:t.temperature,unit:"\xB0C",color:S.s2,points:e.points("temperature"),band:e.band("temp_day")},{label:t.humidity,unit:"%",color:S.s3,points:e.points("humidity"),band:e.band("rh"),decimals:0},{label:t.vpd,unit:"kPa",color:S.s5,points:e.points("vpd"),band:e.band("vpd"),decimals:2}],[i,a]=rt(s,24),o=e.num("temperature"),l=e.num("humidity"),u=Date.now(),p=e.num("co2");return d`
    ${Zr(e)}
    <section class="readings wide">
      ${e.reading({key:"temperature",label:t.temperature,value:o,unit:"\xB0C",band:e.band("temp_day")})}
      ${e.reading({key:"humidity",label:t.humidity,value:l,unit:"%",decimals:0,band:e.band("rh")})}
      ${ie(e)}
      ${e.reading({key:"lvpd",label:t.lvpd,value:e.num("lvpd"),unit:"kPa",decimals:2,band:e.band("vpd")})}
      ${e.has("co2")?e.reading({key:"co2",label:"CO\u2082",value:p,unit:"ppm",decimals:0,band:Array.isArray(n.co2)?[n.co2[0],n.co2[1]]:null,status:st(e,"co2_status"),missing:p===null?{title:r.missing_co2}:null}):c}
      ${ae(e)}
      ${e.reading({key:"brightness_pct",label:t.brightness,value:e.num("brightness_pct"),unit:"%",decimals:0,sub:e.grow.brightness_target!=null?`${t.target} ${e.grow.brightness_target} %`:void 0})}
      ${e.reading({key:"transpiration_rate",label:r.chart_transp.split(",")[0],value:e.num("transpiration_rate"),decimals:0,missing:e.num("transpiration_rate")===null?{title:r.missing_calibration,hint:r.missing_calibration_hint,tab:"settings"}:null})}
    </section>
    ${e.has("co2")?c:d`<p class="note wide">${r.missing_co2}</p>`}
    <section class="card">
      <h2>${r.vpd_map}</h2>
      <pg-vpd-map .band=${e.band("vpd")} .tempBand=${e.band("temp_day")} .trail=${qr(e)} .lang=${e.lang}
        .current=${o!==null&&l!==null?{t:o,rh:l}:null}
        .labels=${{zone:r.vpd_zone,humid:r.too_humid,dry:r.too_dry,now:r.now,trail:r.vpd_trail}}></pg-vpd-map>
    </section>
    <section class="card">
      <h2>${r.chart_climate}</h2>
      <pg-chart .series=${s} .start=${i} .end=${a} .lang=${e.lang} no-data=${r.missing_history}></pg-chart>
    </section>
    <section class="card">
      <h2>${r.chart_dli}</h2>
      ${Yr(e)}
    </section>
    <section class="card">
      <h2>${r.chart_transp}</h2>
      <pg-plot .series=${[{label:r.chart_transp.split(",")[0],color:S.s3,points:e.points("transpiration_rate"),kind:"step"}]}
        .start=${u-24*3600*1e3} .end=${u} .height=${170} unit="g/h" .decimals=${0} .lang=${e.lang}
        no-data=${e.has("transpiration_rate")?r.missing_history:r.missing_sensor}></pg-plot>
    </section>`}var Ye=86400*1e3,Ht={seedling:"#b2dfdb",clone:"#90caf9",veg:"#81c784",stretch:"#fff176",bulk:"#ffb74d",ripen:"#e57373",drying:"#a1887f"};function wt(e){return new Date(`${e}T00:00:00`).getTime()}function Jr(e){let t=e.grow.phase_timeline??[];if(!t.length)return c;let r=e.grow.start_date&&e.grow.start_date<t[0].date?e.grow.start_date:t[0].date,n=wt(r),s=Math.max(Date.now(),n+Ye),i=s-n,a=[];wt(t[0].date)>n&&a.push({phase:null,from:n,to:wt(t[0].date)}),t.forEach((l,u)=>{let p=u+1<t.length?wt(t[u+1].date):s;a.push({phase:l.phase,from:wt(l.date),to:p})});let o=l=>Math.max(1,Math.round(l/Ye));return d`
    <div class="timeline">
      ${a.map(l=>d`<div class="seg" title=${l.phase?e.t.phases[l.phase]??l.phase:"?"}
        style="flex:${(l.to-l.from)/i};background:${l.phase?Ht[l.phase]??"#bdbdbd":"var(--divider-color)"}"></div>`)}
    </div>
    <ul class="list">
      ${a.filter(l=>l.phase).map(l=>d`<li>
        <span class="swatch" style="background:${Ht[l.phase]??"#bdbdbd"}"></span>
        <span class="grow">${e.t.phases[l.phase]??l.phase}</span>
        <span>${e.t.since} ${e.date(new Date(l.from).toISOString())}</span>
        <span>${o(l.to-l.from)} d</span></li>`)}
    </ul>`}function Xr(e){let t=e.state("next_training_event");if(!t||t.state==="unknown"||t.state==="unavailable")return c;let r=t.attributes.in_days,n=r==null?"":r<=0?e.t.today:r===1?e.t.ui.tomorrow:y(e.t.in_days,{n:r});return e.tile("next_training_event",e.t.next_event,{value:e.t.training[t.state]??t.state,sub:n})}function Qr(e,t){if(!t)return"";let r=[];return t.phase&&r.push(e.t.phases[t.phase]??String(t.phase)),t.day_total!=null&&r.push(`${e.t.day} ${t.day_total}`),typeof t.temp=="number"&&r.push(`${e.number(t.temp,1)} \xB0C`),typeof t.humidity=="number"&&r.push(`${e.number(t.humidity,0)} %`),typeof t.vpd=="number"&&r.push(`VPD ${e.number(t.vpd,2)}`),typeof t.dryback_pct=="number"&&r.push(`${e.t.dryback} ${e.number(t.dryback_pct,1)} %`),r.join(" \xB7 ")}function tn(e){let t=e.state("diary_count")?.attributes.entries??[];return t.length?d`<div class="diary">
    ${t.map(r=>d`<div class="entry">
      ${r.thumb?d`<img src=${r.thumb} alt="" loading="lazy">`:d`<div class="noimg"></div>`}
      <div>
        <div class="edate">${e.date(r.date)}</div>
        ${r.comment?d`<div>${r.comment}</div>`:c}
        ${(r.events??[]).map(n=>d`<div class="small">${n.ts?.slice(11,16)??""} ${n.text}</div>`)}
        <div class="muted small">${Qr(e,r.snapshot)}</div>
      </div>
    </div>`)}
  </div>`:d`<p class="muted">${e.t.no_entries}</p>`}function Je(e){let t=e.t,r=X(async n=>{let s=q(n);return!s.comment&&!s.image?!1:e.service("add_diary_entry",{comment:s.comment??"",image:s.image??""})});return d`
    <div class="card">
      <h2>${t.phase_timeline}</h2>
      ${Jr(e)}
      <div class="tiles" style="margin-top:12px">
        ${Xr(e)}
        ${e.tile("flower_day",e.t.flower_day,{decimals:0})}
      </div>
    </div>

    <div class="card">
      <h2>${t.diary_today}</h2>
      <form @submit=${r}>
        <label class="wide">${t.comment}<textarea name="comment" rows="3" maxlength="1000"></textarea></label>
        <label class="wide">${t.image}<input name="image" maxlength="500" placeholder="/media/..."></label>
        <button type="submit">${t.save}</button>
      </form>
    </div>

    <div class="card wide">
      <h2>${t.diary}</h2>
      ${tn(e)}
    </div>`}function xt(e,t){let r=e.mix_items[t.key];return r?y(r,t.params??{}):t.text}var It=class extends P{constructor(){super(...arguments);this.entryId="";this.lang="en";this.initial=null;this._result=null;this._busy=!1;this._error=""}createRenderRoot(){return this}_n(r,n=1){return r==null?"\u2013":r.toLocaleString(this.lang,{maximumFractionDigits:n})}async _calc(r){r.preventDefault();let n=r.target,s=(new FormData(n).get("volume_l")??"").toString().replace(",","."),i=parseFloat(s);if(!(!isFinite(i)||i<=0)){this._busy=!0,this._error="";try{let a=await this.hass.callWS({type:"call_service",domain:"precision_grow",service:"calculate_mix",service_data:{entry_id:this.entryId,volume_l:i},return_response:!0});this._result=a.response}catch(a){this._error=a?.message??String(a)}finally{this._busy=!1}}}render(){let r=this.t,n=this._result??this.initial;if(!n)return d`<p class="muted">${r.no_data}</p>`;let s=n.target_reason?r.mix_reasons[n.target_reason]??n.target_reason:"";return d`
      <form @submit=${this._calc}>
        <label>${r.mix_volume}<input name="volume_l" inputmode="decimal" required
          pattern="[0-9]+([.,][0-9]+)?" .value=${String(this.initial?.volume_l??"")}></label>
        <button type="submit" ?disabled=${this._busy}>${r.mix_calculate}</button>
      </form>
      ${this._error?d`<div class="alert critical">${this._error}</div>`:c}
      <div class="kv">
        <span>${r.mix_stage}</span><b>${r.mix_stages[n.stage]??n.stage} · ${n.dose_pct} %</b>
        <span>${r.target_ec}</span><b>${this._n(n.target_ec,2)} mS/cm${s?` (${s})`:""}</b>
        <span>${r.mix_volume}</span><b>${this._n(n.volume_l)} L</b>
      </div>
      <div class="tiles">
        <div class="tile static"><span class="tlabel">CalMag</span><span class="tval">${this._n(n.calmag_ml)} mL</span></div>
        <div class="tile static"><span class="tlabel">Micro</span><span class="tval">${this._n(n.micro_ml)} mL</span></div>
        <div class="tile static"><span class="tlabel">Bloom</span><span class="tval">${this._n(n.bloom_ml)} mL</span></div>
        <div class="tile static"><span class="tlabel">${r.mix_expected_ec}</span>
          <span class="tval">${this._n(n.expected_ec,2)}</span>
          <span class="tsub">${r.mix_estimate} (${this._n(n.ec_per_mlpl,2)} mS/mL/L)</span></div>
      </div>
      ${n.warnings.map(i=>d`<div class="alert warning">${xt(r,i)}</div>`)}
      <h3>${r.mix_order}</h3>
      <ol>${n.order.map(i=>d`<li>${xt(r,i)}</li>`)}</ol>
      ${n.notes.map(i=>d`<p class="muted">${xt(r,i)}</p>`)}`}};It.properties={hass:{attribute:!1},t:{attribute:!1},entryId:{type:String,attribute:"entry-id"},initial:{attribute:!1},lang:{type:String},_result:{state:!0},_busy:{state:!0},_error:{state:!0}};customElements.get("pg-mix-calculator")||customElements.define("pg-mix-calculator",It);var Xe={ec:168,ph:168},en={running:"warning",complete:"optimal",saucer_full:"warning",locked:"critical",lights_off:"warning",max_shots:"warning"};function rn(e){let t=e.t,r=e.state("mix_micro_ml");if(!r)return c;let n=r.attributes,s=e.state("mix_target_ec"),i=e.state("mix_expected_ec"),a=l=>e.num(l)??0,o=n.stage?{stage:n.stage,volume_l:n.volume_l,volume_source:n.volume_source,target_ec:a("mix_target_ec"),target_reason:s?.attributes.reason,expected_ec:a("mix_expected_ec"),dose_pct:n.dose_pct,micro_ml:a("mix_micro_ml"),bloom_ml:a("mix_bloom_ml"),calmag_ml:a("mix_calmag_ml"),ec_per_mlpl:i?.attributes.ec_per_mlpl,order:n.order??[],warnings:n.warnings??[],notes:n.notes??[]}:null;return d`<div class="card">
    <h2>${t.mix_title}</h2>
    <pg-mix-calculator .hass=${e.hass} .t=${t} entry-id=${e.grow.entry_id} lang=${e.lang}
      .initial=${o}></pg-mix-calculator>
    <h3>${t.mix_water}</h3>
    <div class="fields">
      ${E(e,"tap_water_ec",t.tap_ec)}
      ${E(e,"tap_hardness_dh",t.tap_hardness,{hint:t.tap_hardness_hint})}
      ${E(e,"final_flush_days",t.final_flush_days)}
    </div>
  </div>`}function nn(e){let t=e.t,r=e.state("flush_status");if(!r)return c;let n=r.attributes,s=!!n.active,i=n.recipe??{},a=e.state("flush_recommended")?.state==="on",o=e.state("flush_recommended")?.attributes.reason,l=n.runoff_ml??[];return d`<div class="card">
    <h2>${t.flush_title}</h2>
    ${a?d`<div class="alert critical">${t.flush_recommended}: ${t.flush_reasons[o]??o}</div>`:c}
    <div class="tiles">
      ${e.tile("flush_status",t.flush_status,{value:t.flush_states[r.state]??r.state,status:en[r.state]})}
      ${s||l.length?d`<div class="tile static"><span class="tlabel">${t.flush_runoff}</span>
        <span class="tval small">${l.map(u=>e.number(u??0,0)).join(" / ")} mL</span>
        <span class="tsub">${t.target} ${e.number(n.target_ml??0,0)} mL · ${n.shots??0} ${t.flush_shots}</span></div>`:c}
    </div>
    <div class="actions">
      ${s?A(e,"stop_flush",t.flush_stop):A(e,"start_flush",t.flush_start,t.flush_start_q)}
    </div>
    ${i.target_ec!=null?d`
      <h3>${t.flush_recipe}</h3>
      <div class="kv">
        <span>${t.target_ec}</span><b>${e.number(i.target_ec,2)} mS/cm (${t.feed} ${i.feed_ec!=null?e.number(i.feed_ec,2):"\u2013"} − ${e.number(.5,1)})</b>
        <span>pH</span><b>${i.ph_band?.[0]}–${i.ph_band?.[1]}</b>
        <span>${t.flush_runoff_target}</span><b>${i.runoff_target_pct} % = ${e.number(i.runoff_target_ml??0,0)} mL</b>
        ${i.mix?d`<span>${e.number(i.mix.volume_l,1)} L</span>
          <b>CalMag ${e.number(i.mix.calmag_ml)} · Micro ${e.number(i.mix.micro_ml)} · Bloom ${e.number(i.mix.bloom_ml)} mL</b>`:c}
      </div>
      ${(i.notes??[]).map(u=>d`<p class="muted">${xt(t,u)}</p>`)}`:c}
    <div class="fields">${E(e,"saucer_volume_ml",t.saucer_volume)}</div>
  </div>`}function Qe(e){let t=e.t,r=[{label:t.ec,unit:"mS/cm",color:S.s1,points:e.points("ec"),decimals:2},{label:t.ph,unit:"",color:S.s2,points:e.points("ph"),decimals:2}],[n,s]=rt(r,168);return d`
    <div class="card">
      <h2>${t.feed}</h2>
      <div class="tiles">
        ${e.tile("ec",t.ec,{decimals:2})}
        ${e.tile("ph",t.ph,{decimals:2})}
      </div>
      <h3>${t.chart_feed}</h3>
      <pg-chart .series=${r} .start=${n} .end=${s} .lang=${e.lang} no-data=${t.no_data}></pg-chart>
    </div>

    ${rn(e)}
    ${nn(e)}`}var tr={energy_cost_eur:720};function sn(e){let t=e.state("energy_total_kwh")?.attributes??{},r=Object.entries(t).filter(([s,i])=>s.includes(".")&&typeof i=="number").map(([s,i])=>({id:s,name:e.hass.states[s]?.attributes.friendly_name??s,kwh:i})).sort((s,i)=>i.kwh-s.kwh);if(!r.length)return d`<p class="muted">${e.t.no_data}</p>`;let n=r[0].kwh||1;return d`<div class="bars">
    ${r.map(s=>d`
      <button class="bar" @click=${()=>e.moreInfo(s.id)}>
        <span class="bname">${s.name}</span>
        <span class="btrack"><span style="width:${s.kwh/n*100}%"></span></span>
        <span class="bval">${e.number(s.kwh,2)} kWh</span>
      </button>`)}
  </div>`}function an(e){let t=e.state("extra_costs_total")?.attributes.entries??[];return t.length?d`<h3>${e.t.recent_costs}</h3>
    <ul class="list">
      ${[...t].reverse().slice(0,8).map(r=>d`
        <li><span>${e.date(r.date)}</span><span class="grow">${r.note||"\u2013"}</span>
          <span>${e.number(r.amount,2)} €</span></li>`)}
    </ul>`:c}function on(e){let t=e.state("cost_per_gram")?.attributes??{};return t.dry_g==null?c:d`<div class="tiles">
    <div class="tile static"><span class="tlabel">${e.t.wet_g}</span><span class="tval">${e.number(t.wet_g,0)} g</span></div>
    <div class="tile static"><span class="tlabel">${e.t.dry_g}</span><span class="tval">${e.number(t.dry_g,0)} g</span></div>
    ${t.drying_loss_pct!=null?d`<div class="tile static"><span class="tlabel">${e.t.drying_loss}</span>
      <span class="tval">${e.number(t.drying_loss_pct,1)} %</span></div>`:c}
  </div>`}function er(e){let t=e.t,r=[{label:t.cost_total,unit:"\u20AC",color:S.s4,points:e.points("energy_cost_eur"),decimals:2}],[n,s]=rt(r,720),i=X(async o=>{let l=q(o),u=I(l.amount);return u===void 0?!1:e.service("add_extra_cost",{amount:u,note:l.note??""})}),a=X(async o=>{let l=q(o),u=I(l.wet_g),p=I(l.dry_g);return u===void 0||p===void 0?!1:e.service("set_harvest",{wet_g:u,dry_g:p,extra_cost:I(l.extra_cost)??0})});return d`
    <div class="card">
      <h2>${t.ui.costs}</h2>
      <div class="tiles">
        ${e.tile("daily_cost_eur",t.cost_today,{decimals:2})}
        ${e.tile("energy_cost_eur",t.cost_total,{decimals:2})}
        ${e.tile("energy_total_kwh",t.kwh_total,{decimals:1})}
        ${e.tile("extra_costs_total",t.extras,{decimals:2})}
        ${e.tile("cost_per_gram",t.cost_per_gram,{decimals:2})}
      </div>
      <h3>${t.chart_cost}</h3>
      <pg-chart .series=${r} .start=${n} .end=${s} .lang=${e.lang} no-data=${t.no_data}></pg-chart>
    </div>

    <div class="card">
      <h2>${t.kwh_per_device}</h2>
      ${sn(e)}
    </div>

    <div class="card">
      <h2>${t.log_cost}</h2>
      <form @submit=${i}>
        <label>${t.amount}<input name="amount" inputmode="decimal" required pattern="-?[0-9]+([.,][0-9]+)?"></label>
        <label class="wide">${t.note}<input name="note" maxlength="200"></label>
        <button type="submit">${t.save}</button>
      </form>
      ${an(e)}
    </div>

    <div class="card">
      <h2>${t.harvest}</h2>
      ${on(e)}
      <form @submit=${a}>
        <label>${t.wet_g}<input name="wet_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.dry_g}<input name="dry_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.extra_cost}<input name="extra_cost" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
        <button type="submit">${t.save}</button>
      </form>
    </div>`}var rr=tr;function nr(e){let t=e.t.ui;return d`
    <section class="card wide soon">
      <h2>${t.report_title}</h2>
      <p class="muted">${t.report_soon}</p>
    </section>
    ${er(e)}`}var ir={ec:336,ph:336,substrate_ec_estimate:336},sr=24*3600*1e3,ln={keep_ec:"ok",increase_ec:"warning",reduce_ec:"warning",flush:"critical",check_roots:"critical"};function ar(e){let t=Date.now(),r=e.grow.history?.runoff_log??[],n=r.length?Date.parse(r[0].ts):t;return[Math.min(t-14*sr,n-sr/2),t]}function or(e,t,r){let n=(e.grow.history?.tank_log??[]).filter(s=>s[t]!=null);if(n.length){let s=n.map(i=>[Date.parse(i.ts),i[t]]);return s.push([Date.now(),s[s.length-1][1]]),{label:r,color:S.s1,points:s,kind:"step"}}return{label:r,color:S.s1,points:e.points(t),kind:"step"}}function lr(e,t){let r=e.grow.history?.runoff_log??[],n=new Map;for(let s of r){if(s[t]==null)continue;let i=n.get(s.pot)??{name:s.pot_name,pts:[]};i.pts.push([Date.parse(s.ts),s[t]]),n.set(s.pot,i)}return[...n.entries()].sort((s,i)=>s[0]-i[0]).map(([s,i])=>({label:y(e.t.ui.runoff_pot,{pot:i.name}),color:Qt[(s-1)%Qt.length],points:i.pts,kind:"dots"}))}function dn(e){let t=e.t.ui,[r,n]=ar(e),s=lr(e,"runoff_ec");if(!s.length)return d`<p class="empty">${t.missing_runoff_chart}</p>`;let i=[or(e,"ec",t.feed_ec),...s,{label:t.substrate_est,color:S.s6,points:e.points("substrate_ec_estimate"),kind:"step",dashed:!0}],a=e.state("substrate_ec_estimate")?.attributes.athena_reference_band,o=Array.isArray(a)?[{label:`${t.substrate_est} ${e.t.target}`,points:[[r,a[0],a[1]],[n,a[0],a[1]]]}]:[];return d`<pg-plot .series=${i} .areas=${o} .start=${r} .end=${n} days
    .height=${220} unit="mS/cm" .decimals=${2} .lang=${e.lang}></pg-plot>`}function cn(e){let t=e.t.ui,[r,n]=ar(e),s=lr(e,"runoff_ph");if(!s.length)return d`<p class="empty">${t.missing_runoff_chart}</p>`;let i=e.state("runoff_ph_delta")?.attributes.runoff_ph_target,a=Array.isArray(i)?[{label:e.t.target,points:[[r,i[0],i[1]],[n,i[0],i[1]]]}]:[];return d`<pg-plot .series=${[or(e,"ph",t.feed_ph),...s]} .areas=${a}
    .start=${r} .end=${n} days .height=${200} unit="" .decimals=${2} .lang=${e.lang}></pg-plot>`}function un(e){let t=e.t,r=e.state("nutrient_recommendation"),n=r?.attributes??{};if(!r||n.runoff_ec==null)return d`<p class="empty">${t.ui.missing_runoff_log}. ${t.ui.todo_runoff_why}</p>`;let s=r.state;return d`
    <div class="readings">
      ${e.reading({key:"nutrient_recommendation",label:t.recommendation,text:t.recommendations[s]??s,status:ln[s],sub:e.date(n.ts)})}
      ${e.reading({label:t.runoff_ec,value:n.runoff_ec,decimals:2,unit:"",sub:`${t.target_ec} ${e.number(n.target_ec,2)}`})}
      ${e.reading({label:t.runoff_ph,value:n.runoff_ph,decimals:2,unit:"",sub:`${t.trend}: ${t.trends[n.ph_trend]??n.ph_trend??"\u2013"}`})}
      ${e.reading({label:t.ec_vs_feed,text:t.trends[n.ec_trend]??n.ec_trend??"\u2013"})}
    </div>
    ${n.note?d`<p class="muted">${t.note}: ${n.note}</p>`:c}`}function pn(e){let t=e.t,r=e.grow.runoff_slots?.length?e.grow.runoff_slots:(e.grow.pots??[]).map(s=>({index:s.index,name:s.name})),n=X(async s=>{let i=q(s),a=I(i.runoff_ec),o=I(i.runoff_ph);if(a===void 0||o===void 0)return!1;let l={runoff_ec:a,runoff_ph:o,note:i.note??""},u=I(i.volume_ml),p=I(i.ppm);return u!==void 0&&(l.volume_ml=u),p!==void 0&&(l.ppm=p),i.pot&&(l.pot=Number(i.pot)),l.fresh=s.querySelector("input[name=fresh]")?.checked??!1,e.service("log_runoff",l)});return d`<form @submit=${n}>
    ${r.length>1?d`<label>${t.ui.pot}<select class="input" name="pot">
      ${r.map(s=>d`<option value=${s.index}>${s.name}</option>`)}</select></label>`:c}
    <label>${t.runoff_ec}<input name="runoff_ec" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
    <label>${t.runoff_ph}<input name="runoff_ph" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
    <label>${t.volume_ml}<input name="volume_ml" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
    <label>${t.ppm}<input name="ppm" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
    <label class="check wide"><input type="checkbox" name="fresh" value="1"> ${t.ui.fresh}</label>
    <label class="wide">${t.note}<input name="note" maxlength="200"></label>
    <button type="submit">${t.save}</button>
  </form>`}function dr(e){let t=e.t,r=t.ui,n=e.state("ec_ratio")?.attributes.target_band,s=e.state("steering_bias")?.state,i=e.state("rootzone_recommendation")?.state,a=e.num("days_without_runoff"),o=e.num("ec_ratio");return d`
    <section class="readings wide">
      ${se(e)}
      ${e.reading({key:"ec_ratio",label:r.ec_ratio,value:o,decimals:2,unit:"",band:Array.isArray(n)?[n[0],n[1]]:null,missing:o===null?{title:r.missing_runoff_log,hint:r.missing_runoff_log_hint}:null})}
      ${e.reading({key:"runoff_ph_delta",label:r.ph_delta,value:e.num("runoff_ph_delta"),decimals:2,unit:"",status:e.state("runoff_ph_status")?.state==="too_wet"?"warning":void 0,missing:e.num("runoff_ph_delta")===null?{title:r.missing_runoff_log,hint:r.missing_runoff_log_hint}:null})}
      ${e.reading({key:"days_without_runoff",label:r.days_no_runoff,value:a,decimals:0,unit:"",status:a!==null&&a>=2?"warning":void 0})}
      ${e.reading({key:"steering_bias",label:r.bias,text:s?s==="neutral"?r.neutral:t.modes[s]??s:void 0})}
      ${e.reading({key:"rootzone_recommendation",label:r.rz_rec,text:i?r.rz_recs[i]??i:void 0,status:i==="flush"||i==="root_zone_wet"?"warning":void 0})}
    </section>
    <section class="card wide">
      <h2>${r.chart_ec}</h2>
      ${dn(e)}
    </section>
    <section class="card">
      <h2>${r.chart_ph}</h2>
      ${cn(e)}
    </section>
    <section class="card">
      <h2>${t.last_runoff}</h2>
      ${un(e)}
    </section>
    <section class="card wide" id="log-runoff">
      <h2>${t.log_runoff}</h2>
      ${pn(e)}
    </section>`}function at(e,t,r=0){let n=e.grow.sources?.[t],s=n?e.hass.states[n]:void 0;if(!s)return"\u2013";let i=parseFloat(s.state);if(!isFinite(i))return s.state;let a=s.attributes.unit_of_measurement??"";return`${e.number(i,r)} ${a}`.trim()}function Ot(e,t,r,n=0){let s=e.grow.calibration?.[t];return s==null?"\u2013":`${e.number(s,n)} ${r}`}function hn(e){let t=e.t;return d`<div class="card">
    <h2>${t.settings_light}</h2>
    <div class="fields">
      ${Pe(e,"lights_on",t.lights_on)}
      ${E(e,"photoperiod_hours",t.photoperiod)}
      ${E(e,"flower_photoperiod",t.flower_photoperiod)}
    </div>
    <h3>${t.ppfd_calibration}</h3>
    <p class="muted">${t.ppfd_hint}</p>
    <div class="fields">
      ${E(e,"ppfd_at_full",t.ppfd_at_full)}
      ${E(e,"ppfd_ref_distance",t.ppfd_ref_distance)}
      ${E(e,"light_distance",t.light_distance)}
      ${E(e,"ppfd_manual",t.ppfd_manual)}
    </div>
  </div>`}function mn(e){let t=e.t,r=e.state("flower_switch_due")?.state==="on";return d`<div class="card">
    <h2>${t.settings_phase}</h2>
    ${Re(e,"phase_select",t.phase,t.phases,t.confirm_phase)}
    <div class="actions">${A(e,"advance_phase",t.advance_phase,t.confirm_advance)}</div>
    <h3>${t.flower_switch}</h3>
    ${r?d`<div class="alert info">${t.flower_switch_due}</div>`:c}
    <div class="actions">
      ${A(e,"confirm_flower",t.confirm_flower,t.confirm_flower_q)}
      ${A(e,"postpone_flower",t.postpone_flower)}
    </div>
    <div class="fields">${E(e,"flower_postpone_days",t.postpone_days)}</div>
  </div>`}function gn(e){let t=e.t,r=!!e.grow.sources?.sensor_reservoir,n=!!e.grow.sources?.sensor_weight;return d`<div class="card">
    <h2>${t.settings_calibration}</h2>
    ${r?d`
      <h3>${t.cal_reservoir}</h3>
      <p class="muted">${t.cal_res_hint}</p>
      <div class="kv">
        <span>${t.measured_now}</span><b>${at(e,"sensor_reservoir")}</b>
        <span>${t.stored} ${t.res_empty}</span><b>${Ot(e,"res_dist_empty","mm")}</b>
        <span>${t.stored} ${t.res_full}</span><b>${Ot(e,"res_dist_full","mm")}</b>
      </div>
      <div class="actions">
        ${A(e,"cal_res_empty",t.res_empty,`${t.res_empty}: ${at(e,"sensor_reservoir")}?`)}
        ${A(e,"cal_res_full",t.res_full,`${t.res_full}: ${at(e,"sensor_reservoir")}?`)}
      </div>`:c}
    ${n?d`
      <h3>${t.cal_pot}</h3>
      <p class="muted">${t.cal_pot_hint}</p>
      <div class="kv">
        <span>${t.measured_now}</span><b>${at(e,"sensor_weight")}</b>
        <span>${t.stored} ${t.cal_fc}</span><b>${Ot(e,"field_capacity","g")}</b>
        <span>${t.stored} ${t.cal_dry}</span><b>${Ot(e,"dry_weight","g")}</b>
      </div>
      <div class="actions">
        ${A(e,"cal_fc",t.cal_fc,`${t.cal_fc}: ${at(e,"sensor_weight")}?`)}
        ${A(e,"cal_dry",t.cal_dry,`${t.cal_dry}: ${at(e,"sensor_weight")}?`)}
        ${A(e,"reset_dryback",t.reset_dryback,`${t.reset_dryback}?`)}
      </div>`:c}
    <div class="fields">${E(e,"leaf_offset",t.leaf_offset,{hint:t.leaf_hint})}</div>
  </div>`}function _n(e){let t=e.t;return d`<div class="card">
    <h2>${t.settings_safety}</h2>
    <p class="muted">${t.safety_hint}</p>
    <div class="fields">
      ${E(e,"max_shot_seconds",t.max_shot_seconds)}
      ${E(e,"max_shots_per_day",t.max_shots_per_day)}
      ${E(e,"max_daily_runtime_min",t.max_daily_runtime)}
      ${E(e,"max_saturation_pct",t.max_saturation)}
      ${E(e,"dripper_flow_ml_min",t.dripper_flow,{hint:t.dripper_flow_hint})}
    </div>
  </div>`}function fn(e){let t=e.t;return d`<div class="card">
    <h2>${t.settings_grow}</h2>
    <div class="fields">
      ${E(e,"container_size_ml",t.container_size)}
      ${E(e,"tank_volume_l",t.tank_volume)}
      ${E(e,"power_price",t.power_price)}
    </div>
  </div>`}function bn(e){let t=e.t,r=!!e.grow.sources?.device_pump,n=e.state("test_status");return d`<div class="card">
    <h2>${t.settings_tools}</h2>
    ${n&&n.state!=="unknown"?d`<div class="kv">
      <span>${t.test_result}</span><b>${n.state}</b></div>`:c}
    <div class="actions">
      ${A(e,"test_setup",t.test_setup,t.confirm_test_setup)}
      ${A(e,"test_pump",t.test_pump,t.confirm_test_pump,!r)}
      ${r?c:d`<span class="muted">${t.no_pump}</span>`}
    </div>
    <div class="actions">
      ${A(e,"export_csv",t.export_csv)}
      ${A(e,"mute_alerts",t.mute_alerts)}
    </div>
    <div class="actions isolated">
      ${A(e,"archive_grow",t.archive_grow,t.confirm_archive)}
    </div>
  </div>`}function cr(e){return d`${hn(e)}${mn(e)}${gn(e)}${_n(e)}${fn(e)}${bn(e)}`}var yn=300*1e3,ur="precision_grow_panel_grow",pr="precision_grow_panel_tab",le=["overview","irrigation","rootzone","climate","nutrients","log","reports","settings"],vn={overview:()=>We,irrigation:e=>je({grow:e}),rootzone:()=>ir,climate:()=>Ze,nutrients:()=>Xe,log:()=>null,reports:()=>rr,settings:()=>null},$n={energy:"reports"};function wn(){let e=localStorage.getItem(pr)??"",t=$n[e]??e;return le.includes(t)?t:"overview"}var kt=class extends P{constructor(){super();this.narrow=!1;this._grows=null;this._selected=localStorage.getItem(ur);this._tab=wn();this._error=null;this._history={};this.addEventListener("pg-tab",r=>{let n=r.detail?.tab;le.includes(n)&&(this._setTab(n),this.renderRoot.querySelector(".content")?.scrollIntoView?.({block:"start"}))})}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>this._refresh(),yn)}disconnectedCallback(){super.disconnectedCallback(),this._timer&&window.clearInterval(this._timer)}firstUpdated(){this._refresh()}updated(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode)}get _t(){return Me(this.hass?.locale?.language??this.hass?.language)}get _grow(){if(this._grows?.length)return this._grows.find(r=>r.entry_id===this._selected)??this._grows[0]}async _refresh(){if(this.hass){try{let r=await this.hass.callWS({type:"precision_grow/grows"});this._grows=r.grows,this._error=null}catch(r){this._error=`${this._t.error}: ${r?.message??r}`;return}await this._loadHistory()}}async _loadHistory(){let r=this._grow,n=r?vn[this._tab](r):null;if(!r||!n)return;let s=new Map;for(let[a,o]of Object.entries(n)){let l=r.entities[a];l&&s.set(o,[...s.get(o)??[],l])}if(!s.size){this._history={};return}let i=Date.now();try{let a=await Promise.all([...s.entries()].map(([o,l])=>this.hass.callWS({type:"history/history_during_period",start_time:new Date(i-o*3600*1e3).toISOString(),end_time:new Date(i).toISOString(),entity_ids:l,minimal_response:!0,no_attributes:!0,significant_changes_only:!1})));this._history=Object.assign({},...a)}catch{this._history={}}}_select(r){this._selected=r.target.value,localStorage.setItem(ur,this._selected),this._refresh()}_setTab(r){r!==this._tab&&(this._tab=r,localStorage.setItem(pr,r),this._history={},this._refresh())}_toolbar(r){let n=this._t;return d`
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <div class="title">Precision Grow</div>
        ${this._grows&&this._grows.length>1?d`<select class="growsel" @change=${this._select} aria-label="Grow">
              ${this._grows.map(s=>d`<option value=${s.entry_id}
                ?selected=${s.entry_id===r?.entry_id}>${s.title}</option>`)}
            </select>`:r?d`<div class="growname">${r.title}</div>`:c}
      </div>
      ${r?d`<nav class="tabs" role="tablist">
        ${le.map(s=>d`<button role="tab" aria-selected=${s===this._tab}
          class=${s===this._tab?"active":""} @click=${()=>this._setTab(s)}>${n.tabs[s]}</button>`)}
      </nav>`:c}`}_status(r){let n=this._t,s=n.ui,i=r.grow,a=r.num("week_in_phase"),o=r.num("day_in_phase"),l=r.num("day_total"),u=r.state("steering_mode")?.state,p=r.state("p_phase")?.state??i.history?.day?.phase??null,g=r.state("auto_irrigation"),h=r.state("irrigation_locked")?.state==="on",f=r.state("alert_level"),v=f?.attributes.count??0,$=[a!==null?y(s.week,{n:a}):"",o!==null?y(s.day_n,{n:o}):""].filter(Boolean).join(", ");return d`<section class="status wide" style="--phase:${Ht[i.phase]??"var(--divider-color)"}">
      <div class="srow">
        <div class="sphase">
          <span class="pname">${n.phases[i.phase]??i.phase}</span>
          ${$?d`<span class="pweek">${$}</span>`:c}
          ${l!==null?d`<span class="pday">${y(s.grow_day,{n:l})}</span>`:c}
        </div>
        <div class="chips">
          ${u?d`<button class="chip" @click=${()=>r.moreInfo("steering_mode")}>${n.modes[u]??u}</button>`:c}
          ${p?d`<button class="chip" title=${s.p_desc[p]??""} @click=${()=>r.moreInfo("p_phase")}>${n.p_phase} ${p}</button>`:c}
          ${g?d`<button class="chip ${h?"critical":g.state==="on"?"on":""}"
            @click=${()=>r.goTab("irrigation")}><span class="led"></span>${h?s.locked:g.state==="on"?s.auto_on:s.auto_off}</button>`:c}
          ${f?d`<button class="chip ${f.state}" @click=${()=>r.moreInfo("alert_level")}>
            ${v?`${n.alerts}: ${v}`:n.no_alerts}</button>`:c}
        </div>
      </div>
      ${this._dayStrip(r)}
    </section>`}_dayStrip(r){let n=this._t.ui,s=Date.now(),i=yt(r.grow.history?.day,s);if(!i)return c;let a=i.off-i.on,o=h=>Math.min(100,Math.max(0,(h-i.on)/a*100)),l=h=>new Date(h).toLocaleTimeString(r.lang,{hour:"2-digit",minute:"2-digit"}),u=s>=i.off||s<i.on,p=r.grow.history?.day?.planned_last_shot_at,g=p?Date.parse(p):NaN;return d`<div class="daystrip ${u?"night":""}">
      <div class="dbar">
        ${i.phases.map(h=>{let f=!u&&s>=h.start&&s<h.end;return d`<div class="pseg ${h.end>=i.off?"last":""} ${f?"cur":""} ${h.future&&!u?"future":""} ${h.end<=s||u?"past":""}"
            style="left:${o(h.start)}%;width:calc(${o(h.end)-o(h.start)}% - ${h.end<i.off?2:0}px)" title=${`${h.phase}: ${n.p_desc[h.phase]}`}>
            <span>${h.phase}</span></div>`})}
        ${u?c:d`<div class="now" style="left:${o(s)}%"><span>${n.now}</span></div>`}
      </div>
      <div class="times">
        <span>${n.lights_on} ${l(i.on)}</span>
        ${isNaN(g)?c:d`<span class="mid">${n.last_shot} ${l(g)}</span>`}
        <span>${u?`${n.night} \xB7 `:""}${n.lights_off} ${l(i.off)}</span>
      </div>
    </div>`}_body(r){switch(this._tab){case"irrigation":return Ge(r);case"rootzone":return dr(r);case"climate":return qe(r);case"nutrients":return Qe(r);case"log":return Je(r);case"reports":return nr(r);case"settings":return cr(r);default:return Ue(r)}}render(){let r=this._t;if(this._error)return d`${this._toolbar(void 0)}<div class="msg">${this._error}</div>`;if(this._grows===null)return d`${this._toolbar(void 0)}<div class="msg">${r.loading}</div>`;let n=this._grow;if(!n)return d`${this._toolbar(void 0)}<div class="msg">${r.no_grow}</div>`;let s=new Pt(this.hass,n,r,this._history,this);return d`${this._toolbar(n)}
      <div class="content">
        ${this._tab==="overview"||this._tab==="irrigation"?this._status(s):c}
        ${this._body(s)}
      </div>`}};kt.properties={hass:{attribute:!1},narrow:{type:Boolean},_grows:{state:!0},_selected:{state:!0},_tab:{state:!0},_error:{state:!0},_history:{state:!0}},kt.styles=N`
    :host {
      display: block; background: var(--primary-background-color); min-height: 100vh;
      color: var(--primary-text-color); font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, inherit));
      -webkit-font-smoothing: antialiased;
      /* validated categorical order (dataviz palette), light */
      --pg-s1: #257de0; --pg-s2: #f47230; --pg-s3: #00b894; --pg-s4: #f2a600; --pg-s5: #ee7fac; --pg-s6: #6a4ce2;
      --pg-good-area: color-mix(in srgb, var(--success-color, #43a047) 16%, transparent);
      --pg-radius: var(--ha-card-border-radius, 12px);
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

    .daystrip { margin-top: 14px; }
    .dbar { position: relative; height: 26px; border-radius: 6px; background: var(--secondary-background-color); }
    .pseg { position: absolute; top: 0; bottom: 0; box-sizing: border-box;
      background: color-mix(in srgb, var(--primary-text-color) 9%, transparent); display: flex; align-items: center;
      justify-content: center; font-size: 12px; color: var(--secondary-text-color); overflow: hidden; }
    .pseg:first-child { border-radius: 6px 0 0 6px; }
    .pseg.last { border-radius: 0 6px 6px 0; }
    .pseg.future { background: transparent; border: 1px dashed var(--divider-color); }
    .pseg.cur { background: color-mix(in srgb, var(--primary-color) 22%, transparent); color: var(--primary-text-color); font-weight: 500; }
    .now { position: absolute; top: -4px; bottom: -4px; width: 2px; background: var(--primary-color); transform: translateX(-1px); }
    .now span { position: absolute; top: 100%; left: 50%; transform: translateX(-50%); font-size: 11px; color: var(--primary-color);
      font-weight: 500; margin-top: 2px; white-space: nowrap; }
    .daystrip.night .pseg { opacity: 0.6; }
    .times { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--secondary-text-color);
      margin-top: 6px; font-variant-numeric: tabular-nums; }
    .times .mid { margin-left: auto; margin-right: auto; padding-top: 12px; }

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
    .note { color: var(--secondary-text-color); font-size: 13px; margin: -4px 4px 0; }
    .soon { border-style: dashed; background: transparent; box-shadow: none; }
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
    .ov { display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); align-items: start; }
    .ov .todo ul { display: block; }
    @container (min-width: 880px) {
      .ov:not(.calm) { grid-template-columns: minmax(300px, 1fr) minmax(0, 2fr); }
      .ov .ov-read { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .ov.calm .ov-read { grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); }
    }

    /* readings: the care scale */
    .readings, .tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 168px), 1fr)); gap: 8px; }
    .readings.wide { gap: 12px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 168px), 1fr)); }
    .card .readings.steer { grid-template-columns: repeat(auto-fill, minmax(min(100%, 140px), 1fr)); }
    @container (min-width: 880px) { .card .readings.steer { grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); } }
    .readings.three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .card .readings, .card .tiles { margin-bottom: 4px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 140px), 1fr)); }
    .reading, .tile { all: unset; box-sizing: border-box; display: flex; flex-direction: column; gap: 6px; min-width: 0;
      padding: 12px 14px; border-radius: var(--pg-radius); background: var(--card-background-color);
      border: 1px solid var(--divider-color); cursor: pointer; transition: border-color 0.15s ease-out; }
    .card .reading, .card .tile { background: var(--secondary-background-color); border-color: transparent; }
    .reading:hover { border-color: var(--secondary-text-color); }
    .reading:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .tile.static { cursor: default; }
    .rhead { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
    .rlabel, .tlabel { font-size: 12px; color: var(--secondary-text-color); line-height: 1.3; }
    .rstate { font-size: 12px; color: var(--secondary-text-color); white-space: nowrap; display: inline-flex; align-items: center; gap: 5px; }
    .rstate::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: var(--success-color, #43a047); }
    .reading.off .rstate { color: var(--primary-text-color); font-weight: 500; }
    .reading.off .rstate::before, .reading.warning .rstate::before { background: var(--warning-color, #ffa000); }
    .reading.critical .rstate::before { background: var(--error-color, #db4437); }
    .reading.critical { border-color: var(--error-color, #db4437); }
    .rval, .tval { font-size: 24px; line-height: 1.15; font-variant-numeric: tabular-nums; letter-spacing: -0.01em;
      overflow-wrap: anywhere; }
    .rval.txt { font-size: 17px; line-height: 1.3; }
    .rval small { font-size: 13px; color: var(--secondary-text-color); margin-left: 4px; letter-spacing: 0; }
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
    .card .scale .mark { box-shadow: 0 0 0 2px var(--secondary-background-color); }
    .reading.ok .mark { background: var(--success-color, #43a047); }
    .reading.off .mark, .reading.warning .mark { background: var(--warning-color, #ffa000); }
    .reading.critical .mark { background: var(--error-color, #db4437); }
    .reading.missing { border-style: dashed; background: transparent; }
    .card .reading.missing { border-color: var(--divider-color); }
    .rmiss { font-size: 14px; line-height: 1.35; color: var(--primary-text-color); }

    /* controls */
    .switches { display: grid; gap: 0; margin: -4px 0 12px; }
    .row { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--divider-color); }
    .row span:first-child { flex: 1; }
    .badge { font-size: 12px; padding: 2px 8px; border-radius: 10px; background: var(--secondary-background-color); }
    .badge.critical { background: var(--error-color, #db4437); color: #fff; }
    .potsel { display: inline-flex; border: 1px solid var(--divider-color); border-radius: 8px; overflow: hidden; }
    .potsel button { all: unset; cursor: pointer; padding: 6px 12px; font-size: 13px; color: var(--secondary-text-color); }
    .potsel button + button { border-left: 1px solid var(--divider-color); }
    .potsel button.on { background: color-mix(in srgb, var(--primary-color) 16%, transparent); color: var(--primary-text-color); font-weight: 500; }
    .potsel button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
    .tbl { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 12px; font-variant-numeric: tabular-nums; }
    .tbl th { text-align: left; font-weight: 500; color: var(--secondary-text-color); padding: 6px 8px 6px 0; }
    .tbl td { padding: 6px 8px 6px 0; border-top: 1px solid var(--divider-color); }

    .progress { height: 6px; border-radius: 3px; background: var(--secondary-background-color); margin: 0 0 12px; overflow: hidden; }
    .progress div { height: 100%; background: var(--pg-s4); }
    form { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px; align-items: end; }
    label { display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--secondary-text-color); }
    label.wide { grid-column: 1 / -1; }
    label.check { flex-direction: row; align-items: center; gap: 8px; font-size: 14px; color: var(--primary-text-color); }
    label.check input { width: 18px; height: 18px; margin: 0; }
    input, textarea { font: inherit; font-size: 15px; color: var(--primary-text-color);
      background: var(--secondary-background-color); border: 1px solid var(--divider-color);
      border-radius: 8px; padding: 8px 10px; box-sizing: border-box; width: 100%; }
    input:focus, textarea:focus, select.input:focus { outline: 2px solid var(--primary-color); outline-offset: -1px; border-color: transparent; }
    input:user-invalid { border-color: var(--error-color, #db4437); }
    form button { font: inherit; cursor: pointer; padding: 9px 18px; border: none; border-radius: 8px;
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
    .diary { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); }
    .entry { display: flex; gap: 10px; font-size: 14px; }
    .entry img, .noimg { width: 72px; height: 72px; object-fit: cover; border-radius: 8px; flex: none;
      background: var(--secondary-background-color); }
    .edate { font-weight: 500; }
    .fields { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 10px; }
    .field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 8px; }
    .hint { font-size: 11px; color: var(--secondary-text-color); }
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
      border-radius: 8px; padding: 8px; }
    .kv { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; font-size: 13px; margin: 6px 0; }
    .kv span { color: var(--secondary-text-color); }
    .kv b { font-weight: 500; font-variant-numeric: tabular-nums; }
    .alert { padding: 8px 12px; border-radius: 8px; margin-top: 6px; font-size: 14px;
      background: color-mix(in srgb, var(--info-color, #039be5) 12%, transparent); }
    .alert.warning { background: color-mix(in srgb, var(--warning-color, #ffa000) 16%, transparent); }
    .alert.critical { background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent); }
  `;customElements.get("precision-grow-panel")||customElements.define("precision-grow-panel",kt);
