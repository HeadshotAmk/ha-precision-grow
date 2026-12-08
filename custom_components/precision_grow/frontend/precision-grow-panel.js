var St=globalThis,Tt=St.ShadowRoot&&(St.ShadyCSS===void 0||St.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,It=Symbol(),de=new WeakMap,lt=class{constructor(t,r,s){if(this._$cssResult$=!0,s!==It)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=r}get styleSheet(){let t=this.o,r=this.t;if(Tt&&t===void 0){let s=r!==void 0&&r.length===1;s&&(t=de.get(r)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&de.set(r,t))}return t}toString(){return this.cssText}},ce=e=>new lt(typeof e=="string"?e:e+"",void 0,It),D=(e,...t)=>{let r=e.length===1?e[0]:t.reduce((s,n,i)=>s+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+e[i+1],e[0]);return new lt(r,e,It)},ue=(e,t)=>{if(Tt)e.adoptedStyleSheets=t.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(let r of t){let s=document.createElement("style"),n=St.litNonce;n!==void 0&&s.setAttribute("nonce",n),s.textContent=r.cssText,e.appendChild(s)}},Ft=Tt?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let r="";for(let s of t.cssRules)r+=s.cssText;return ce(r)})(e):e;var{is:cr,defineProperty:ur,getOwnPropertyDescriptor:pr,getOwnPropertyNames:hr,getOwnPropertySymbols:mr,getPrototypeOf:gr}=Object,Ct=globalThis,pe=Ct.trustedTypes,fr=pe?pe.emptyScript:"",_r=Ct.reactiveElementPolyfillSupport,dt=(e,t)=>e,Ot={toAttribute(e,t){switch(t){case Boolean:e=e?fr:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let r=e;switch(t){case Boolean:r=e!==null;break;case Number:r=e===null?null:Number(e);break;case Object:case Array:try{r=JSON.parse(e)}catch{r=null}}return r}},me=(e,t)=>!cr(e,t),he={attribute:!0,type:String,converter:Ot,reflect:!1,useDefault:!1,hasChanged:me};Symbol.metadata??=Symbol("metadata"),Ct.litPropertyMetadata??=new WeakMap;var B=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,r=he){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(t,r),!r.noAccessor){let s=Symbol(),n=this.getPropertyDescriptor(t,s,r);n!==void 0&&ur(this.prototype,t,n)}}static getPropertyDescriptor(t,r,s){let{get:n,set:i}=pr(this.prototype,t)??{get(){return this[r]},set(a){this[r]=a}};return{get:n,set(a){let o=n?.call(this);i?.call(this,a),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??he}static _$Ei(){if(this.hasOwnProperty(dt("elementProperties")))return;let t=gr(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(dt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(dt("properties"))){let r=this.properties,s=[...hr(r),...mr(r)];for(let n of s)this.createProperty(n,r[n])}let t=this[Symbol.metadata];if(t!==null){let r=litPropertyMetadata.get(t);if(r!==void 0)for(let[s,n]of r)this.elementProperties.set(s,n)}this._$Eh=new Map;for(let[r,s]of this.elementProperties){let n=this._$Eu(r,s);n!==void 0&&this._$Eh.set(n,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let r=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let n of s)r.unshift(Ft(n))}else t!==void 0&&r.push(Ft(t));return r}static _$Eu(t,r){let s=r.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,r=this.constructor.elementProperties;for(let s of r.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ue(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,r,s){this._$AK(t,s)}_$ET(t,r){let s=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,s);if(n!==void 0&&s.reflect===!0){let i=(s.converter?.toAttribute!==void 0?s.converter:Ot).toAttribute(r,s.type);this._$Em=t,i==null?this.removeAttribute(n):this.setAttribute(n,i),this._$Em=null}}_$AK(t,r){let s=this.constructor,n=s._$Eh.get(t);if(n!==void 0&&this._$Em!==n){let i=s.getPropertyOptions(n),a=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Ot;this._$Em=n;let o=a.fromAttribute(r,i.type);this[n]=o??this._$Ej?.get(n)??o,this._$Em=null}}requestUpdate(t,r,s,n=!1,i){if(t!==void 0){let a=this.constructor;if(n===!1&&(i=this[t]),s??=a.getPropertyOptions(t),!((s.hasChanged??me)(i,r)||s.useDefault&&s.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,s))))return;this.C(t,r,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,r,{useDefault:s,reflect:n,wrapped:i},a){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??r??this[t]),i!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(r=void 0),this._$AL.set(t,r)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,i]of this._$Ep)this[n]=i;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[n,i]of s){let{wrapped:a}=i,o=this[n];a!==!0||this._$AL.has(n)||o===void 0||this.C(n,void 0,i,o)}}let t=!1,r=this._$AL;try{t=this.shouldUpdate(r),t?(this.willUpdate(r),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(r)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(r)}willUpdate(t){}_$AE(t){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(r=>this._$ET(r,this[r])),this._$EM()}updated(t){}firstUpdated(t){}};B.elementStyles=[],B.shadowRootOptions={mode:"open"},B[dt("elementProperties")]=new Map,B[dt("finalized")]=new Map,_r?.({ReactiveElement:B}),(Ct.reactiveElementVersions??=[]).push("2.1.2");var Kt=globalThis,ge=e=>e,Et=Kt.trustedTypes,fe=Et?Et.createPolicy("lit-html",{createHTML:e=>e}):void 0,xe="$lit$",U=`lit$${Math.random().toFixed(9).slice(2)}$`,we="?"+U,br=`<${we}>`,G=document,ut=()=>G.createComment(""),pt=e=>e===null||typeof e!="object"&&typeof e!="function",Zt=Array.isArray,yr=e=>Zt(e)||typeof e?.[Symbol.iterator]=="function",Bt=`[ 	
\f\r]`,ct=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_e=/-->/g,be=/>/g,V=RegExp(`>|${Bt}(?:([^\\s"'>=/]+)(${Bt}*=${Bt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ye=/'/g,ve=/"/g,ke=/^(?:script|style|textarea|title)$/i,qt=e=>(t,...r)=>({_$litType$:e,strings:t,values:r}),l=qt(1),y=qt(2),xs=qt(3),K=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),$e=new WeakMap,j=G.createTreeWalker(G,129);function Se(e,t){if(!Zt(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return fe!==void 0?fe.createHTML(t):t}var vr=(e,t)=>{let r=e.length-1,s=[],n,i=t===2?"<svg>":t===3?"<math>":"",a=ct;for(let o=0;o<r;o++){let d=e[o],u,h,p=-1,g=0;for(;g<d.length&&(a.lastIndex=g,h=a.exec(d),h!==null);)g=a.lastIndex,a===ct?h[1]==="!--"?a=_e:h[1]!==void 0?a=be:h[2]!==void 0?(ke.test(h[2])&&(n=RegExp("</"+h[2],"g")),a=V):h[3]!==void 0&&(a=V):a===V?h[0]===">"?(a=n??ct,p=-1):h[1]===void 0?p=-2:(p=a.lastIndex-h[2].length,u=h[1],a=h[3]===void 0?V:h[3]==='"'?ve:ye):a===ve||a===ye?a=V:a===_e||a===be?a=ct:(a=V,n=void 0);let _=a===V&&e[o+1].startsWith("/>")?" ":"";i+=a===ct?d+br:p>=0?(s.push(u),d.slice(0,p)+xe+d.slice(p)+U+_):d+U+(p===-2?o:_)}return[Se(e,i+(e[r]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},ht=class e{constructor({strings:t,_$litType$:r},s){let n;this.parts=[];let i=0,a=0,o=t.length-1,d=this.parts,[u,h]=vr(t,r);if(this.el=e.createElement(u,s),j.currentNode=this.el.content,r===2||r===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(n=j.nextNode())!==null&&d.length<o;){if(n.nodeType===1){if(n.hasAttributes())for(let p of n.getAttributeNames())if(p.endsWith(xe)){let g=h[a++],_=n.getAttribute(p).split(U),x=/([.?@])?(.*)/.exec(g);d.push({type:1,index:i,name:x[2],strings:_,ctor:x[1]==="."?Wt:x[1]==="?"?Vt:x[1]==="@"?jt:rt}),n.removeAttribute(p)}else p.startsWith(U)&&(d.push({type:6,index:i}),n.removeAttribute(p));if(ke.test(n.tagName)){let p=n.textContent.split(U),g=p.length-1;if(g>0){n.textContent=Et?Et.emptyScript:"";for(let _=0;_<g;_++)n.append(p[_],ut()),j.nextNode(),d.push({type:2,index:++i});n.append(p[g],ut())}}}else if(n.nodeType===8)if(n.data===we)d.push({type:2,index:i});else{let p=-1;for(;(p=n.data.indexOf(U,p+1))!==-1;)d.push({type:7,index:i}),p+=U.length-1}i++}}static createElement(t,r){let s=G.createElement("template");return s.innerHTML=t,s}};function et(e,t,r=e,s){if(t===K)return t;let n=s!==void 0?r._$Co?.[s]:r._$Cl,i=pt(t)?void 0:t._$litDirective$;return n?.constructor!==i&&(n?._$AO?.(!1),i===void 0?n=void 0:(n=new i(e),n._$AT(e,r,s)),s!==void 0?(r._$Co??=[])[s]=n:r._$Cl=n),n!==void 0&&(t=et(e,n._$AS(e,t.values),n,s)),t}var Ut=class{constructor(t,r){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:r},parts:s}=this._$AD,n=(t?.creationScope??G).importNode(r,!0);j.currentNode=n;let i=j.nextNode(),a=0,o=0,d=s[0];for(;d!==void 0;){if(a===d.index){let u;d.type===2?u=new mt(i,i.nextSibling,this,t):d.type===1?u=new d.ctor(i,d.name,d.strings,this,t):d.type===6&&(u=new Gt(i,this,t)),this._$AV.push(u),d=s[++o]}a!==d?.index&&(i=j.nextNode(),a++)}return j.currentNode=G,n}p(t){let r=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,r),r+=s.strings.length-2):s._$AI(t[r])),r++}},mt=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,r,s,n){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=t,this._$AB=r,this._$AM=s,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,r=this._$AM;return r!==void 0&&t?.nodeType===11&&(t=r.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,r=this){t=et(this,t,r),pt(t)?t===c||t==null||t===""?(this._$AH!==c&&this._$AR(),this._$AH=c):t!==this._$AH&&t!==K&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):yr(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==c&&pt(this._$AH)?this._$AA.nextSibling.data=t:this.T(G.createTextNode(t)),this._$AH=t}$(t){let{values:r,_$litType$:s}=t,n=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=ht.createElement(Se(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===n)this._$AH.p(r);else{let i=new Ut(n,this),a=i.u(this.options);i.p(r),this.T(a),this._$AH=i}}_$AC(t){let r=$e.get(t.strings);return r===void 0&&$e.set(t.strings,r=new ht(t)),r}k(t){Zt(this._$AH)||(this._$AH=[],this._$AR());let r=this._$AH,s,n=0;for(let i of t)n===r.length?r.push(s=new e(this.O(ut()),this.O(ut()),this,this.options)):s=r[n],s._$AI(i),n++;n<r.length&&(this._$AR(s&&s._$AB.nextSibling,n),r.length=n)}_$AR(t=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);t!==this._$AB;){let s=ge(t).nextSibling;ge(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},rt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,r,s,n,i){this.type=1,this._$AH=c,this._$AN=void 0,this.element=t,this.name=r,this._$AM=n,this.options=i,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=c}_$AI(t,r=this,s,n){let i=this.strings,a=!1;if(i===void 0)t=et(this,t,r,0),a=!pt(t)||t!==this._$AH&&t!==K,a&&(this._$AH=t);else{let o=t,d,u;for(t=i[0],d=0;d<i.length-1;d++)u=et(this,o[s+d],r,d),u===K&&(u=this._$AH[d]),a||=!pt(u)||u!==this._$AH[d],u===c?t=c:t!==c&&(t+=(u??"")+i[d+1]),this._$AH[d]=u}a&&!n&&this.j(t)}j(t){t===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Wt=class extends rt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===c?void 0:t}},Vt=class extends rt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==c)}},jt=class extends rt{constructor(t,r,s,n,i){super(t,r,s,n,i),this.type=5}_$AI(t,r=this){if((t=et(this,t,r,0)??c)===K)return;let s=this._$AH,n=t===c&&s!==c||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,i=t!==c&&(s===c||n);n&&this.element.removeEventListener(this.name,this,s),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Gt=class{constructor(t,r,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=r,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){et(this,t)}};var $r=Kt.litHtmlPolyfillSupport;$r?.(ht,mt),(Kt.litHtmlVersions??=[]).push("3.3.3");var Te=(e,t,r)=>{let s=r?.renderBefore??t,n=s._$litPart$;if(n===void 0){let i=r?.renderBefore??null;s._$litPart$=n=new mt(t.insertBefore(ut(),i),i,void 0,r??{})}return n._$AI(e),n};var Yt=globalThis,z=class extends B{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Te(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return K}};z._$litElement$=!0,z.finalized=!0,Yt.litElementHydrateSupport?.({LitElement:z});var xr=Yt.litElementPolyfillSupport;xr?.({LitElement:z});(Yt.litElementVersions??=[]).push("4.2.2");var At=600,Z=56,zt=4,Ce=4,gt=class extends z{constructor(){super(...arguments);this.series=[];this.start=0;this.end=0;this.noData="No data";this.lang="en";this._hover=null}_x(r){let s=Math.max(1,this.end-this.start);return zt+(r-this.start)/s*(At-zt-Ce)}_range(r){let s=1/0,n=-1/0;for(let[,a]of r.points)a<s&&(s=a),a>n&&(n=a);if(r.band&&(s=Math.min(s,r.band[0]),n=Math.max(n,r.band[1])),!isFinite(s))return[0,1];if(n-s<1e-6)return[s-1,n+1];let i=(n-s)*.08;return[s-i,n+i]}_valueAt(r,s){let n=null;for(let[i,a]of r.points){if(i>s)break;n=a}return n}_onMove(r){let s=r.currentTarget.getBoundingClientRect(),n=(r.clientX-s.left)/s.width;this._hover=this.start+Math.min(1,Math.max(0,n))*(this.end-this.start)}_lane(r,s){let[n,i]=this._range(r),a=h=>Z-4-(h-n)/(i-n)*(Z-8),o=s*Z,d="";r.points.forEach(([h,p],g)=>{let _=this._x(h).toFixed(1),x=(o+a(p)).toFixed(1);if(g===0)d+=`M${_},${x}`;else{let T=(o+a(r.points[g-1][1])).toFixed(1);d+=`L${_},${T}L${_},${x}`}}),r.points.length&&(d+=`L${this._x(this.end).toFixed(1)},${(o+a(r.points[r.points.length-1][1])).toFixed(1)}`);let u=r.band?y`<rect class="band" x=${zt} width=${At-zt-Ce}
          y=${o+a(r.band[1])} height=${Math.max(0,a(r.band[0])-a(r.band[1]))}></rect>`:c;return y`
      <line class="sep" x1="0" x2=${At} y1=${o+Z} y2=${o+Z}></line>
      ${u}
      <path d=${d} stroke=${r.color} class="line"></path>`}render(){let r=this.series.filter(a=>a.points.length);if(!r.length)return l`<div class="empty">${this.noData}</div>`;let s=r.length*Z,n=this._hover!==null?this._x(this._hover):null,i=a=>a.decimals??1;return l`
      <div class="wrap">
        <div class="labels">
          ${r.map(a=>{let o=this._hover!==null?this._valueAt(a,this._hover):a.points[a.points.length-1][1];return l`<div class="label" style="height:${Z}px">
              <span class="dot" style="background:${a.color}"></span>
              <span class="name">${a.label}</span>
              <span class="val">${o===null?"\u2013":o.toLocaleString(this.lang,{minimumFractionDigits:i(a),maximumFractionDigits:i(a)})} ${a.unit}</span>
            </div>`})}
        </div>
        <svg viewBox="0 0 ${At} ${s}" preserveAspectRatio="none" style="height:${s}px"
          @pointermove=${this._onMove} @pointerleave=${()=>this._hover=null}>
          ${r.map((a,o)=>this._lane(a,o))}
          ${n!==null?y`<line class="hover" x1=${n} x2=${n} y1="0" y2=${s}></line>`:c}
        </svg>
      </div>
      <div class="axis">
        <span>${this._time(this.start)}</span>
        <span>${this._hover!==null?this._time(this._hover):""}</span>
        <span>${this._time(this.end)}</span>
      </div>`}_time(r){let s=new Date(r);return this.end-this.start>36*3600*1e3?s.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit"}):s.toLocaleTimeString(this.lang,{hour:"2-digit",minute:"2-digit"})}};gt.properties={series:{attribute:!1},start:{type:Number},end:{type:Number},noData:{type:String,attribute:"no-data"},lang:{type:String},_hover:{state:!0}},gt.styles=D`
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
  `;customElements.get("pg-chart")||customElements.define("pg-chart",gt);var $={l:44,r:10,t:20,b:22},ft=3600*1e3,L=24*ft;function wr(e){let t=Math.pow(10,Math.floor(Math.log10(e))),r=e/t;return(r<=1?1:r<=2?2:r<=2.5?2.5:r<=5?5:10)*t}var _t=class extends z{constructor(){super(...arguments);this.series=[];this.areas=[];this.rules=[];this.spans=[];this.markers=[];this.start=0;this.end=0;this.height=200;this.unit="";this.decimals=1;this.lang="en";this.noData="No data";this.zero=!1;this.days=!1;this._w=0;this._hover=null}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(r=>{let s=Math.round(r[0].contentRect.width);s&&s!==this._w&&(this._w=s)}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}get _hasData(){return this.series.some(r=>r.points.length)}_yRange(){let r=1/0,s=-1/0,n=o=>{isFinite(o)&&(o<r&&(r=o),o>s&&(s=o))};for(let o of this.series)for(let[d,u]of o.points)d>=this.start-L&&d<=this.end+L&&n(u);for(let o of this.areas)for(let[,d,u]of o.points)n(d),n(u);for(let o of this.rules)n(o.y);if(this.zero&&n(0),!isFinite(r))return[0,1,.5];s-r<1e-6&&(r-=1,s+=1);let i=(s-r)*.08;r-=this.zero&&r>=0?0:i,s+=i;let a=wr((s-r)/4);return[Math.floor(r/a)*a,Math.ceil(s/a)*a,a]}_fmt(r,s=this.decimals){return r.toLocaleString(this.lang,{minimumFractionDigits:s,maximumFractionDigits:s})}_time(r,s=!1){let n=new Date(r);return this.days||s?n.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit"}):n.toLocaleTimeString(this.lang,{hour:"2-digit",minute:"2-digit"})}_valueAt(r,s){if(!r.points.length)return null;if(r.kind==="bars"||r.kind==="dots"){let i=r.kind==="bars"?L/2:(this.end-this.start)/40,a=null;for(let o of r.points){let d=r.kind==="bars"?o[0]+L/2:o[0];Math.abs(d-s)<=i&&(!a||Math.abs(d-s)<Math.abs(a[0]-s))&&(a=[d,o[1]])}return a?a[1]:null}let n=null;for(let[i,a]of r.points){if(i>s)break;n=a}return n}_onMove(r){let s=r.currentTarget.getBoundingClientRect(),n=r.clientX-s.left-$.l,i=s.width-$.l-$.r,a=Math.min(1,Math.max(0,n/i));this._hover=this.start+a*(this.end-this.start)}_xTicks(r){let s=this.end-this.start,n=[];if(!this.days&&s<=50*ft){let d=(r<420?6:3)*ft,u=new Date(this.start);u.setMinutes(0,0,0);let h=u.getTime();for(;h<this.start||new Date(h).getHours()%(d/ft)!==0;)h+=ft;for(;h<=this.end;h+=d)n.push(h);return n}let i=Math.max(1,Math.round(s/L)),a=Math.max(1,Math.ceil(i/Math.max(2,Math.floor(r/64)))),o=new Date(this.start);o.setHours(0,0,0,0);for(let d=o.getTime()+(this.days?L/2:L),u=0;d<=this.end;d+=L,u++)u%a===0&&d>=this.start&&n.push(d);return n}render(){if(!this._hasData)return l`<div class="empty">${this.noData}</div>`;let r=this._w||600,s=this.height,n=Math.max(10,r-$.l-$.r),i=s-$.t-$.b,[a,o,d]=this._yRange(),u=Math.max(1,this.end-this.start),h=m=>$.l+(m-this.start)/u*n,p=m=>$.t+i-(m-a)/(o-a)*i,g=`c${Math.random().toString(36).slice(2,8)}`,_=[];for(let m=a;m<=o+d/2;m+=d)_.push(m);let x=d<.1?2:d<1?1:0,T=this.spans.map(m=>{let f=Math.max($.l,h(m.start)),b=Math.min($.l+n,h(m.end));if(b-f<1)return c;let S=b-f>22;return y`<g class="span s${m.shade} ${m.estimated?"est":""}">
        <rect x=${f} y=${$.t} width=${b-f} height=${i}><title>${m.title??m.label}</title></rect>
        <line x1=${f} x2=${f} y1=${$.t} y2=${$.t+i}></line>
        ${S?y`<text x=${(f+b)/2} y=${$.t-6} text-anchor="middle">${m.label}</text>`:c}
      </g>`}),P=this.areas.map(m=>{if(!m.points.length)return c;let f=m.points.map(([S,,O])=>`${h(S).toFixed(1)},${p(O).toFixed(1)}`),b=[...m.points].reverse().map(([S,O])=>`${h(S).toFixed(1)},${p(O).toFixed(1)}`);return y`<polygon class="area" points=${[...f,...b].join(" ")}></polygon>`}),A=[],F=[...this.rules].sort((m,f)=>f.y-m.y).map(m=>{let f=p(m.y),b=f-4;return A.some(S=>Math.abs(S-b)<11)&&(b=f+11),A.some(S=>Math.abs(S-b)<11)&&(b=NaN),isNaN(b)||A.push(b),y`<g class="rule ${m.tone??"neutral"}">
        <line x1=${$.l} x2=${$.l+n} y1=${f} y2=${f}></line>
        ${isNaN(b)?c:y`<text x=${$.l+n-2} y=${b} text-anchor="end">${m.label}</text>`}
      </g>`}),I=this.series.map(m=>{let f=m.points.filter(([S])=>S>=this.start-L&&S<=this.end+L);if(!f.length)return c;if(m.kind==="bars"){let S=Math.max(2,L/u*n-2);return f.map(([O,at])=>{let W=m.inBand?m.inBand(at):!0,ot=h(O)+1,oe=p(Math.max(at,a)),le=p(Math.max(0,a));return y`<rect class="bar ${W?"":"off"}" x=${ot} y=${Math.min(oe,le)} width=${S}
            height=${Math.max(1,Math.abs(le-oe))} rx=${Math.min(3,S/3)}
            style=${W?`fill:${m.color}`:""}></rect>`})}if(m.kind==="dots")return f.map(([S,O])=>y`<circle class="dot" cx=${h(S)} cy=${p(O)} r="4" style="fill:${m.color}"></circle>`);let b="";return f.forEach(([S,O],at)=>{let W=h(S).toFixed(1),ot=p(O).toFixed(1);at===0?b+=`M${W},${ot}`:m.kind==="step"?b+=`L${W},${p(f[at-1][1]).toFixed(1)}L${W},${ot}`:b+=`L${W},${ot}`}),y`<path class="line ${m.dashed?"dashed":""}" d=${b} style="stroke:${m.color}"></path>`}),tt=this.markers.filter(m=>m.t>=this.start&&m.t<=this.end).map(m=>{let f=h(m.t),b=$.t+i;return y`<g class="marker"><line x1=${f} x2=${f} y1=${b-7} y2=${b}></line>
        <path d="M${f-4},${b-7} L${f+4},${b-7} L${f},${b-12} Z"></path></g>`}),k=this._hover!==null?h(this._hover):null,R=this._xTicks(n);return l`
      ${this._readout()}
      <svg width=${r} height=${s} viewBox="0 0 ${r} ${s}" role="img"
        @pointermove=${this._onMove} @pointerleave=${()=>this._hover=null}>
        <defs><clipPath id=${g}><rect x=${$.l} y=${$.t-1} width=${n} height=${i+2}></rect></clipPath></defs>
        ${T}
        ${_.map(m=>y`<line class="grid" x1=${$.l} x2=${$.l+n} y1=${p(m)} y2=${p(m)}></line>
          <text class="tick" x=${$.l-6} y=${p(m)+4} text-anchor="end">${m.toLocaleString(this.lang,{maximumFractionDigits:x,minimumFractionDigits:x})}</text>`)}
        <g clip-path="url(#${g})">${P}${F}${I}</g>
        ${tt}
        ${R.map(m=>y`<text class="tick" x=${h(m)} y=${s-6} text-anchor="middle">${this._time(m)}</text>`)}
        ${k!==null?y`<line class="hover" x1=${k} x2=${k} y1=${$.t} y2=${$.t+i}></line>`:c}
      </svg>`}_readout(){let r=this._hover,s=this.series.filter(o=>o.legend!==!1&&o.points.length).map(o=>{let d=r!==null?this._valueAt(o,r):o.points[o.points.length-1][1],u=o.kind==="bars"?l`<span class="sw box" style="background:${o.color}"></span>`:o.kind==="dots"?l`<span class="sw round" style="background:${o.color}"></span>`:l`<span class="sw ln ${o.dashed?"dashed":""}" style="border-color:${o.color}"></span>`;return l`<span class="it">${u}${o.label}
        <b>${d===null?"\u2013":this._fmt(d)}${this.unit?l`&nbsp;${this.unit}`:c}</b></span>`}),n=this.rules.map(o=>l`<span class="it rl ${o.tone??"neutral"}"><span class="sw rule"></span>${o.label}
      <b>${this._fmt(o.y)}${this.unit?l`&nbsp;${this.unit}`:c}</b></span>`),i=this.areas.filter(o=>o.label).map(o=>l`<span class="it"><span class="sw area"></span>${o.label}</span>`),a=c;if(r!==null&&this.markers.length){let o=(this.end-this.start)/60,d=this.markers.find(u=>Math.abs(u.t-r)<=o);d&&(a=l`<span class="it mk"><span class="sw tri"></span>${d.label}</span>`)}return l`<div class="readout">
      <span class="when">${r!==null?this._time(r):""}</span>
      ${s}${a}${n}${i}
    </div>`}};_t.properties={series:{attribute:!1},areas:{attribute:!1},rules:{attribute:!1},spans:{attribute:!1},markers:{attribute:!1},start:{type:Number},end:{type:Number},height:{type:Number},unit:{type:String},decimals:{type:Number},lang:{type:String},noData:{type:String,attribute:"no-data"},zero:{type:Boolean},days:{type:Boolean},_w:{state:!0},_hover:{state:!0}},_t.styles=D`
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
  `;customElements.get("pg-plot")||customElements.define("pg-plot",_t);function kr(e,t){return e==null||!t?null:e>t[1]?"above":e<t[0]?"below":"in"}var Mt=class{constructor(t,r,s,n,i){this.hass=t;this.grow=r;this.t=s;this.history=n;this.host=i}get lang(){return this.hass.locale?.language??this.hass.language}state(t){let r=this.grow.entities[t];return r?this.hass.states[r]:void 0}has(t){return!!this.state(t)}num(t){let r=this.state(t);if(!r)return null;let s=parseFloat(r.state);return isFinite(s)?s:null}number(t,r=1){return t.toLocaleString(this.lang,{maximumFractionDigits:r})}fmt(t,r=1){let s=this.state(t);if(!s||s.state==="unknown"||s.state==="unavailable")return"\u2013";let n=parseFloat(s.state),i=s.attributes.unit_of_measurement??"";if(!isFinite(n))return s.state;let a=this.number(n,r);return i?`${a} ${i}`:a}status(t){return this.state(t)?.state}range(t,r){return!Array.isArray(t)||t[0]==null||t[1]==null?"":`${this.t.target} ${t[0]}\u2013${t[1]} ${r}`}band(t){let r=this.grow.targets[t];return Array.isArray(r)?[r[0],r[1]]:null}date(t){if(!t)return"\u2013";let r=new Date(t.length===10?`${t}T00:00:00`:t);return isNaN(r.getTime())?t:r.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit",year:"numeric"})}moreInfo(t){let r=this.grow.entities[t]??t;this.host.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:r},bubbles:!0,composed:!0}))}toast(t){this.host.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}async service(t,r){try{return await this.hass.callService("precision_grow",t,{entry_id:this.grow.entry_id,...r}),this.toast(this.t.saved),!0}catch(s){return this.toast(`${this.t.save_failed}: ${s?.message??s}`),!1}}points(t,r=!0){let s=this.grow.entities[t],n=s?this.history[s]:void 0;if(!n)return[];let i=[];for(let o of n){let d=parseFloat(o.s);isFinite(d)&&i.push([o.lu*1e3,d])}let a=this.num(t);return r&&i.length&&a!==null&&i.push([Date.now(),a]),i}refresh(){this.host.requestUpdate?.()}goTab(t){this.host.dispatchEvent(new CustomEvent("pg-tab",{detail:{tab:t}}))}val(t){return this.num(t)}unitOf(t){return this.state(t)?.attributes.unit_of_measurement??""}reading(t){let r=this.t,s=t.decimals??1,n=()=>{t.missing?.tab?this.goTab(t.missing.tab):t.tab?this.goTab(t.tab):t.key&&this.moreInfo(t.key)};if(t.missing||t.value==null&&t.text==null){let g=t.missing??{title:r.ui.missing_sensor};return l`<button class="reading missing" @click=${n}>
        <span class="rhead"><span class="rlabel">${t.label}</span></span>
        <span class="rmiss">${g.title}</span>
        ${g.hint?l`<span class="rsub">${g.hint}</span>`:c}
      </button>`}let i=kr(t.value,t.band),a=t.status??(i==="in"?"ok":i?"warning":void 0),o=a==="critical"?i==="below"?r.ui.below:i==="above"?r.ui.above:"":i==="in"?r.ui.in_band:i==="above"?r.ui.above:i==="below"?r.ui.below:"",d=t.unit??(t.key?this.unitOf(t.key):""),u=t.text??this.number(t.value,s),h=c;if(t.meter!=null)h=l`<span class="scale meter" aria-hidden="true"><span class="fillbar" style="width:${Math.min(100,Math.max(0,t.meter))}%"></span></span>`;else if(t.band&&t.value!=null){let[g,_]=t.band,x=Math.max(_-g,Math.abs(_)*.1,.1),T=Math.min(g-x*.75,t.value-x*.1),P=Math.max(_+x*.75,t.value+x*.1),A=F=>(F-T)/(P-T)*100;h=l`<span class="scale" aria-hidden="true">
        <span class="zone" style="left:${A(g)}%;width:${A(_)-A(g)}%"></span>
        <span class="mark" style="left:${A(t.value)}%"></span>
      </span>`}let p=t.sub??(t.band?Sr(r.ui.target_band,t.band,d,this):"");return l`<button class="reading ${a??""} ${i&&i!=="in"?"off":""}" @click=${n}>
      <span class="rhead"><span class="rlabel">${t.label}</span>
        ${o?l`<span class="rstate">${o}</span>`:c}</span>
      <span class="rval ${typeof u=="string"&&u.length>12?"txt":""}">${u}${d&&!t.text?l`<small>${d}</small>`:c}</span>
      ${h}
      ${p?l`<span class="rsub">${p}</span>`:c}
    </button>`}tile(t,r,s={}){return this.grow.entities[t]?this.reading({key:t,label:r,text:s.value??this.fmt(t,s.decimals),sub:s.sub,status:s.status==="optimal"?"ok":s.status==="high"||s.status==="low"?"warning":s.status}):c}};function Sr(e,t,r,s){return e.replace("{lo}",s.number(t[0],2)).replace("{hi}",s.number(t[1],2)).replace("{unit}",r).trim()}async function Rt(e,t,r,s,n={}){try{return await e.hass.callService(t,r,{entity_id:s,...n}),e.toast(e.t.saved),!0}catch(i){return e.toast(`${e.t.save_failed}: ${i?.message??i}`),!1}}function Ee(e,t,r){return l`<div class="field">
    <label>${e}${t}</label>
    ${r?l`<div class="hint">${r}</div>`:c}
  </div>`}function C(e,t,r,s={}){let n=e.grow.entities[t],i=n?e.hass.states[n]:void 0;if(!n||!i)return c;let a=i.attributes,o=a.unit_of_measurement?` (${a.unit_of_measurement})`:"",d=u=>{let h=u.target,p=N(h.value);if(p===void 0||!h.checkValidity()){h.value=i.state;return}Rt(e,"number","set_value",n,{value:p})};return Ee(`${r}${o}`,l`<input type="number" inputmode="decimal"
    min=${a.min??""} max=${a.max??""} step=${a.step??"any"}
    .value=${i.state==="unknown"||i.state==="unavailable"?"":i.state}
    @change=${d}>`,s.hint)}function Ae(e,t,r,s={}){let n=e.grow.entities[t],i=n?e.hass.states[n]:void 0;if(!n||!i)return c;let a=o=>{let d=o.target.value;/^\d{2}:\d{2}$/.test(d)&&Rt(e,"time","set_value",n,{time:`${d}:00`})};return Ee(r,l`<input type="time" .value=${i.state.slice(0,5)} @change=${a}>`,s.hint)}function E(e,t,r,s,n=!1){let i=e.grow.entities[t];if(!i)return c;let a=()=>Rt(e,"button","press",i);return s?l`<pg-confirm-button label=${r} confirm-label=${s} ?disabled=${n}
      @confirmed=${a}></pg-confirm-button>`:l`<button class="action" ?disabled=${n} @click=${a}>${r}</button>`}function ze(e,t,r,s,n){let i=e.grow.entities[t],a=i?e.hass.states[i]:void 0;if(!i||!a)return c;let o=a.state,d=a.attributes.options??[];return l`<div class="field">
    <label>${r}
      <select class="input" @change=${u=>o=u.target.value}>
        ${d.map(u=>l`<option value=${u} ?selected=${u===a.state}>${s[u]??u}</option>`)}
      </select>
    </label>
    <pg-confirm-button label=${e.t.apply} confirm-label=${n}
      @confirmed=${()=>o!==a.state&&Rt(e,"select","select_option",i,{option:o})}></pg-confirm-button>
  </div>`}function q(e){let t={};return new FormData(e).forEach((r,s)=>{let n=String(r).trim();n!==""&&(t[s]=n)}),t}function N(e){if(e===void 0)return;let t=parseFloat(e.replace(",","."));return isFinite(t)?t:void 0}var Tr={todo:"To do",todo_none:"Nothing to do right now.",todo_flower:"Switch to 12/12",todo_flower_why:"Veg time reached. A few more days at 18 h are fine.",todo_seedling:"Seedling ready: start veg",todo_phase:"Start the next phase: {to}",todo_phase_why:"{phase} has reached its planned length.",todo_flush:"Flush recommended",todo_runoff:"Measure runoff",todo_runoff_why:"The root zone estimate needs EC and pH of the runoff, one log per pot.",todo_fresh_runoff:"Measure fresh runoff",todo_fresh_runoff_why:"The last log stood in the saucer. Catch runoff right after a P2 shot.",todo_no_runoff:"No runoff for {days} days",todo_no_runoff_why:"Salts build up without runoff. The steering raises the runoff target.",todo_refill:"Refill the tank",todo_refill_mix:"{l} L: CalMag {c} \xB7 Micro {m} \xB7 Bloom {b} mL",todo_training:"{what} {when}",todo_calibrate:"Calibrate the pots",todo_calibrate_why:"Automatic irrigation needs field capacity and dry weight.",todo_wilting:"Wilting risk",todo_wilting_why:"Dryback beyond the safe limit. An emergency shot is planned.",go_rootzone:"Log runoff",go_nutrients:"Open calculator",go_settings:"Calibrate",go_flush:"Open flush",details:"Details",week:"Week {n}",day_n:"day {n}",grow_day:"Grow day {n}",auto_on:"Automatic on",auto_off:"Automatic off",locked:"Irrigation locked",lights_on:"Lights on",lights_off:"Lights off",last_shot:"Last shot",now:"now",night:"Night",p_desc:{P0:"Morning dryback until the first shot",P1:"Ramp up to field capacity",P2:"Hold the peak",P3:"Dryback until lights-on"},in_band:"in target",above:"above target",below:"below target",target_band:"Target {lo}\u2013{hi} {unit}",dryback_now:"Dryback now",substrate_ec:"Substrate EC (est.)",temp_rh:"Temperature / humidity",dli_so_far:"DLI so far",tank:"Tank",shots:"Shots",next_shot_at:"next {time}",last_shot_at:"last {time}",no_shot_today:"no shot yet today",next_training:"Next training",in_days:"in {n} d",tomorrow:"tomorrow",flow_unlearned:"Not learned yet",flow_hint:"Learned from the weight gain of each shot.",planned_none:"Planned at lights-on",missing_runoff_today:"No runoff measured today",missing_runoff_today_hint:"Runoff counts after a shot with drainage.",missing_runoff_log:"No runoff log yet",missing_runoff_log_hint:"Log EC and pH under Root zone.",missing_dli:"No light reading",missing_dli_hint:"Add a PAR sensor or set PPFD at 100 % in Settings.",missing_calibration:"Pots not calibrated",missing_calibration_hint:"Set field capacity and dry weight in Settings.",missing_sensor:"No sensor mapped",missing_co2:"No CO\u2082 sensor mapped. Climate targets work without it.",missing_training:"No training step planned",missing_history:"No history yet. Charts fill as Home Assistant records data.",missing_shots:"No shots recorded in the last 24 h.",missing_nights:"No night dryback recorded yet. It is measured at the first shot of each day.",missing_runoff_days:"No daily runoff recorded yet. Each day is stored at lights-on.",missing_rates:"No rates measured yet (needs a full day with automatic irrigation).",missing_runoff_chart:"No runoff logs yet. Log EC and pH of the runoff to draw this chart.",chart_weight:"Pot weight, last 24 h",fc:"Field capacity",peak_target:"Peak target",dryback_target:"Dryback target",wilt:"Wilting point",wilt_derived:"Wilting limit",yesterday:"Yesterday",today:"Today",shot:"Shot",shot_tip:"{kind} shot {ml} mL",pot:"Pot",chart_nights:"Night dryback per night",chart_runoff_days:"Runoff per day (% of substrate)",chart_rates:"Dryback rate (3-day mean)",chart_rate_24h:"Dryback rate, last 24 h",rate_day:"Day (P2)",rate_night:"Night",rate_p0:"Morning (P0)",rates_hint:"Used to plan the last shot so the night dryback lands in target.",chart_ec:"EC: feed, runoff and substrate",chart_ph:"pH: feed vs. runoff",feed_ec:"Feed EC",feed_ph:"Feed pH",runoff_pot:"Runoff {pot}",substrate_est:"Substrate (est.)",ec_ratio:"EC ratio runoff/feed",ph_delta:"pH runoff \u2212 feed",days_no_runoff:"Days without runoff",bias:"Steering bias",neutral:"Neutral",rz_rec:"Next refill",rz_recs:{ok:"Keep as is",log_runoff:"Log runoff first",log_fresh_runoff:"Log fresh runoff",no_runoff:"Get runoff back",root_zone_wet:"Root zone too wet",feed_ec_lower:"Lower feed EC",feed_ec_higher:"Raise feed EC",feed_ph_lower:"Lower feed pH",feed_ph_higher:"Raise feed pH",flush:"Flush"},fresh:"Fresh (caught right after a P2 shot)",vpd_map:"VPD map: temperature \xD7 humidity",vpd_zone:"Target zone",vpd_trail:"Last 24 h",too_humid:"too humid",too_dry:"too dry",chart_climate:"Temperature, humidity, VPD, last 24 h",chart_dli:"DLI today, cumulative",dli_pace:"Target pace",chart_transp:"Transpiration, last 24 h",light_left:"{h} h of light left",report_title:"Daily report",report_soon:"The daily report arrives with the next update: one card per day, calculated at lights-off, with the three numbers that matter.",costs:"Cost & harvest"},Cr={todo:"Jetzt zu tun",todo_none:"Gerade nichts zu tun.",todo_flower:"Auf 12/12 umstellen",todo_flower_why:"Wachstumszeit erreicht. Ein paar Tage mehr bei 18 h sind kein Problem.",todo_seedling:"S\xE4mling bereit: Wachstum starten",todo_phase:"N\xE4chste Phase starten: {to}",todo_phase_why:"{phase} hat die geplante Dauer erreicht.",todo_flush:"Sp\xFClen empfohlen",todo_runoff:"Abfluss messen",todo_runoff_why:"Die Wurzelzonen-Sch\xE4tzung braucht EC und pH des Abflusses, ein Log pro Topf.",todo_fresh_runoff:"Frischen Abfluss messen",todo_fresh_runoff_why:"Das letzte Log stand im Untersetzer. Abfluss direkt nach einem P2-Shot auffangen.",todo_no_runoff:"Seit {days} Tagen kein Abfluss",todo_no_runoff_why:"Ohne Abfluss reichern sich Salze an. Die Steuerung hebt das Abflussziel an.",todo_refill:"Tank auff\xFCllen",todo_refill_mix:"{l} L: CalMag {c} \xB7 Micro {m} \xB7 Bloom {b} mL",todo_training:"{what} {when}",todo_calibrate:"T\xF6pfe kalibrieren",todo_calibrate_why:"Die Automatik braucht Feldkapazit\xE4t und Trockengewicht.",todo_wilting:"Welkegefahr",todo_wilting_why:"Dryback \xFCber der Sicherheitsgrenze. Ein Notfall-Shot ist eingeplant.",go_rootzone:"Abfluss eintragen",go_nutrients:"Rechner \xF6ffnen",go_settings:"Kalibrieren",go_flush:"Sp\xFClen \xF6ffnen",details:"Details",week:"Woche {n}",day_n:"Tag {n}",grow_day:"Growtag {n}",auto_on:"Automatik an",auto_off:"Automatik aus",locked:"Bew\xE4sserung gesperrt",lights_on:"Licht an",lights_off:"Licht aus",last_shot:"Letzter Shot",now:"jetzt",night:"Nacht",p_desc:{P0:"Morgen-Dryback bis zum ersten Shot",P1:"Auff\xFCllen bis Feldkapazit\xE4t",P2:"Peak halten",P3:"Dryback bis Licht an"},in_band:"im Ziel",above:"\xFCber Ziel",below:"unter Ziel",target_band:"Ziel {lo}\u2013{hi} {unit}",dryback_now:"Dryback jetzt",substrate_ec:"Substrat-EC (Sch\xE4tzung)",temp_rh:"Temperatur / Luftfeuchte",dli_so_far:"DLI bisher",tank:"Tank",shots:"Shots",next_shot_at:"n\xE4chster {time}",last_shot_at:"letzter {time}",no_shot_today:"heute noch kein Shot",next_training:"N\xE4chstes Training",in_days:"in {n} T",tomorrow:"morgen",flow_unlearned:"Noch nicht gelernt",flow_hint:"Lernt aus dem Gewichtsanstieg jedes Shots.",planned_none:"Wird bei Licht an geplant",missing_runoff_today:"Heute noch kein Abfluss gemessen",missing_runoff_today_hint:"Abfluss z\xE4hlt nach einem Shot mit Drainage.",missing_runoff_log:"Noch kein Abfluss-Log",missing_runoff_log_hint:"EC und pH unter Wurzelzone eintragen.",missing_dli:"Kein Lichtwert",missing_dli_hint:"PAR-Sensor zuordnen oder PPFD bei 100 % in den Einstellungen setzen.",missing_calibration:"T\xF6pfe nicht kalibriert",missing_calibration_hint:"Feldkapazit\xE4t und Trockengewicht in den Einstellungen setzen.",missing_sensor:"Kein Sensor zugeordnet",missing_co2:"Kein CO\u2082-Sensor zugeordnet. Die Klimaziele funktionieren auch ohne.",missing_training:"Kein Trainingsschritt geplant",missing_history:"Noch kein Verlauf. Die Graphen f\xFCllen sich, sobald Home Assistant Daten aufzeichnet.",missing_shots:"In den letzten 24 h keine Shots aufgezeichnet.",missing_nights:"Noch kein Nacht-Dryback aufgezeichnet. Er wird beim ersten Shot jedes Tages gemessen.",missing_runoff_days:"Noch kein Tagesabfluss aufgezeichnet. Jeder Tag wird bei Licht an gespeichert.",missing_rates:"Noch keine Raten gemessen (braucht einen ganzen Tag mit Automatik).",missing_runoff_chart:"Noch keine Abfluss-Logs. EC und pH des Abflusses eintragen, dann entsteht dieser Graph.",chart_weight:"Topfgewicht, letzte 24 h",fc:"Feldkapazit\xE4t",peak_target:"Peak-Ziel",dryback_target:"Dryback-Ziel",wilt:"Welkepunkt",wilt_derived:"Welkegrenze",yesterday:"Vortag",today:"Heute",shot:"Shot",shot_tip:"{kind}-Shot {ml} mL",pot:"Topf",chart_nights:"Nacht-Dryback pro Nacht",chart_runoff_days:"Abfluss pro Tag (% vom Substrat)",chart_rates:"Dryback-Rate (3-Tage-Mittel)",chart_rate_24h:"Dryback-Rate, letzte 24 h",rate_day:"Tag (P2)",rate_night:"Nacht",rate_p0:"Morgen (P0)",rates_hint:"Damit wird der letzte Shot geplant, sodass der Nacht-Dryback im Ziel landet.",chart_ec:"EC: Zulauf, Abfluss und Substrat",chart_ph:"pH: Zulauf vs. Abfluss",feed_ec:"Zulauf-EC",feed_ph:"Zulauf-pH",runoff_pot:"Abfluss {pot}",substrate_est:"Substrat (Sch\xE4tzung)",ec_ratio:"EC-Verh\xE4ltnis Abfluss/Zulauf",ph_delta:"pH Abfluss \u2212 Zulauf",days_no_runoff:"Tage ohne Abfluss",bias:"Steuerungs-Tendenz",neutral:"Neutral",rz_rec:"N\xE4chste Tankf\xFCllung",rz_recs:{ok:"So lassen",log_runoff:"Erst Abfluss eintragen",log_fresh_runoff:"Frischen Abfluss eintragen",no_runoff:"Wieder Abfluss erzeugen",root_zone_wet:"Wurzelzone zu nass",feed_ec_lower:"Zulauf-EC senken",feed_ec_higher:"Zulauf-EC erh\xF6hen",feed_ph_lower:"Zulauf-pH senken",feed_ph_higher:"Zulauf-pH erh\xF6hen",flush:"Sp\xFClen"},fresh:"Frisch (direkt nach einem P2-Shot aufgefangen)",vpd_map:"VPD-Karte: Temperatur \xD7 Luftfeuchte",vpd_zone:"Zielzone",vpd_trail:"Letzte 24 h",too_humid:"zu feucht",too_dry:"zu trocken",chart_climate:"Temperatur, Luftfeuchte, VPD, letzte 24 h",chart_dli:"DLI heute, kumuliert",dli_pace:"Ziel-Verlauf",chart_transp:"Transpiration, letzte 24 h",light_left:"noch {h} h Licht",report_title:"Tagesbericht",report_soon:"Der Tagesbericht kommt mit dem n\xE4chsten Update: eine Karte pro Tag, berechnet bei Licht aus, mit den drei Zahlen, die z\xE4hlen.",costs:"Kosten & Ernte"},Er={loading:"Loading\u2026",no_grow:"No grow configured. Add one under Settings \u2192 Devices & services \u2192 Precision Grow.",error:"Could not load grows",saved:"Saved",save_failed:"Saving failed",save:"Save",day:"Day",day_in_phase:"day in phase",tabs:{overview:"Overview",irrigation:"Irrigation",rootzone:"Root zone",climate:"Climate",nutrients:"Nutrients",log:"Grow log",reports:"Reports",settings:"Settings"},ui:Tr,climate:"Climate",light:"Light",irrigation:"Irrigation",reservoir:"Reservoir",temperature:"Temperature",humidity:"Humidity",vpd:"VPD",lvpd:"Leaf VPD",dli:"DLI",brightness:"Brightness",remaining:"remaining",weight:"Pot weight",dryback:"Dryback",shots_today:"Shots today",p_phase:"Day phase",water_temp:"Water temp",level:"Level",liters:"Volume",target:"target",chart_climate:"Climate 24 h",chart_dryback:"Pot weight 24 h",alerts:"Alerts",no_alerts:"No alerts",irrigation_locked:"Irrigation locked",irrigation_enabled:"Irrigation enabled",auto_irrigation:"Automatic irrigation",steering:"Steering",steering_mode:"Steering mode",steering_status:"Steering status",p3_dryback:"Night dryback (P3)",runoff_today:"Runoff today (substrate)",next_shot:"Next shot",last_shot_planned:"Planned last shot",flow_learned:"Flow per pot",modes:{vegetative:"Vegetative",generative:"Generative",mixed:"EC veg. / dryback gen."},steering_states:{ok:"OK",wilting:"Wilting risk",substrate_wet:"Substrate still wet",first_dryback:"First dryback",saturated:"Pot saturated",needs_calibration:"Calibrate FC + dry weight",inactive_phase:"Inactive in this phase",no_weight:"No weight sensor"},no_data:"No data",feed:"Feed",ec:"EC",ph:"pH",recommendation:"Recommendation",last_runoff:"Last runoff",target_ec:"Target EC",log_runoff:"Log runoff",runoff_ec:"Runoff EC (mS/cm)",runoff_ph:"Runoff pH",volume_ml:"Volume (mL)",ppm:"PPM",note:"Note",chart_feed:"Feed EC / pH 7 days",trend:"Trend",ec_vs_feed:"Runoff vs. feed",recommendations:{increase_ec:"Increase EC",keep_ec:"Keep EC",reduce_ec:"Reduce EC",flush:"Flush",check_roots:"Check roots"},trends:{substrate_ec_falling:"substrate EC falling",balanced:"balanced",ec_stacking:"EC stacking",normal:"normal",check_rootzone:"check root zone",stable:"stable"},mix_title:"Nutrient calculator (Ironhead)",mix_volume:"Litres",mix_calculate:"Calculate",mix_stage:"Stage",mix_stages:{veg:"Veg",bloom:"Bloom",final_flush:"Final flush",seedling:"Seedling (CalMag only)"},mix_reasons:{hold:"hold last feed EC",raise:"raised by 0.2 (2 runoff logs)",lower:"lowered by 0.2 (2 runoff logs)",wait_second_log:"change waits for a 2nd runoff log",recipe:"recipe dose",final_flush:"final flush",seedling:"seedling, CalMag only",input:"entered",no_feed:"no feed"},mix_expected_ec:"Expected EC",mix_estimate:"estimate",mix_order:"Mixing order",mix_water:"Tap water",tap_ec:"Tap water EC",tap_hardness:"Tap hardness",tap_hardness_hint:"\xB0dH from your water supplier, 0 = unknown (full CalMag)",final_flush_days:"Final flush (days)",mix_items:{calmag:"CalMag into the water first",micro:"Micro, stir",bloom:"Bloom, stir (never mix concentrates directly)",stir:"Stir the whole tank",measure_ec:"Measure EC",adjust_ph:"Adjust pH last to {low}\u2013{high}",check_ec:"Check EC again after the pH adjustment",tap_ec_high:"Tap EC {tap_ec} is high: little room for nutrients, consider mixing in RO water",target_unreachable:"Target EC needs {raw_pct} % dose: clamped to {dose_pct} %",dose_clamped:"Target EC needs only {raw_pct} % dose: clamped to {dose_pct} %",final_flush_ec_high:"Expected EC {expected_ec} above the final flush band 0\u20131 mS",hardness_unknown:"Tap hardness unknown: CalMag at full dose",hard_water_ca_mg:"Very hard water (~{ca_mg_l} mg/L Ca): no CalMag; watch Mg (Ca:Mg), add Mg only on symptoms",micro_hard_water:"Above ~70 mg/L Ca the 'Micro Hard Water' variant is meant (dealer info, unverified)",final_flush:"Final flush: no Micro/Bloom, CalMag by tap hardness only, feed EC 0\u20131 mS (Athena)",seedling:"Seedling: no Micro/Bloom yet, CalMag by tap hardness only",flush_rule:"Flush (CCI): 20\u201330 % runoff of the substrate volume with a solution about 0.5 mS below the feed EC",flush_not_water:"Not plain water: coco binds Ca/Mg, so CalMag stays in",flush_ph:"pH {low}\u2013{high}"},flush_title:"Flush",flush_recommended:"Flush recommended",flush_reasons:{ec_ratio_high:"runoff EC ratio far above the band on 2 logs",ph_lockout:"runoff pH outside 5.3\u20136.8 on 2 logs"},flush_status:"Status",flush_states:{idle:"Idle",running:"Running",complete:"Complete",stopped:"Stopped",saucer_full:"Saucer full",lights_off:"Ended: lights off",locked:"Ended: irrigation locked",max_shots:"Ended: shot limit"},flush_runoff:"Runoff per pot",flush_shots:"shots",flush_start:"Start flush",flush_start_q:"Saucers emptied? Start",flush_stop:"Stop flush",flush_recipe:"Flush solution",flush_runoff_target:"Runoff target",saucer_volume:"Saucer volume per pot",cost_today:"Per day",cost_total:"Energy cost",kwh_total:"Energy",cost_per_gram:"Cost per gram",extras:"Extra costs",kwh_per_device:"Energy per device",chart_cost:"Energy cost 30 days",log_cost:"Log extra cost",amount:"Amount (\u20AC)",recent_costs:"Recent extra costs",harvest:"Harvest",wet_g:"Wet weight (g)",dry_g:"Dry weight (g)",extra_cost:"Extra cost (\u20AC)",drying_loss:"Drying loss",settings_light:"Light",lights_on:"Lights on",photoperiod:"Photoperiod veg",flower_photoperiod:"Photoperiod flower",ppfd_calibration:"PPFD estimate (without PAR sensor)",ppfd_at_full:"PPFD at 100 %",ppfd_ref_distance:"Distance at that measurement",light_distance:"Current lamp distance",ppfd_manual:"PPFD manual",ppfd_hint:"Measure PPFD once at 100 % brightness and note the distance; the panel estimates PPFD from brightness and distance.",settings_phase:"Phase",phase:"Phase",apply:"Apply",confirm_phase:"Really change phase?",advance_phase:"Next phase",confirm_advance:"Really next phase?",flower_switch:"12/12 switch",flower_switch_due:"Switch to 12/12 possible (a few more days at 18 h are fine)",confirm_flower:"Switch to 12/12",confirm_flower_q:"Really switch to 12/12?",postpone_flower:"Postpone",postpone_days:"Postpone by",settings_calibration:"Calibration",cal_reservoir:"Reservoir",cal_res_hint:"Press 'Empty' with an empty tank and 'Full' with a full tank. The current distance is stored.",res_empty:"Empty",res_full:"Full",measured_now:"Measured now",stored:"Stored",cal_pot:"Pot weight",cal_pot_hint:"Field capacity: press right after a full irrigation once runoff stops. Dry weight: press with dry substrate (or empty pot with substrate).",cal_fc:"Field capacity",cal_dry:"Dry weight",reset_dryback:"Reset dryback",leaf_offset:"Leaf temperature offset",leaf_hint:"Leaf minus air temperature (IR thermometer), used for leaf VPD.",settings_safety:"Irrigation safety",max_shot_seconds:"Max shot duration",max_shots_per_day:"Max shots per day",max_daily_runtime:"Max pump runtime per day",max_saturation:"Max saturation",dripper_flow:"Flow per pot",dripper_flow_hint:"Measure with a measuring cup: run the pump for 60 s and enter the mL collected from one pot. Used to compute the drain per shot.",drain_last:"Drain last shot",drain_today:"Drain today",drain_of_shot:"of the shot",safety_hint:"Hard limits enforced by the integration, independent of automations. 0 = unlimited where allowed.",settings_grow:"Grow data",container_size:"Container size",tank_volume:"Reservoir volume",power_price:"Power price",settings_tools:"Tools",test_setup:"Test setup",confirm_test_setup:"Really test? Devices switch on briefly",test_pump:"Test pump",confirm_test_pump:"Really run the pump?",no_pump:"No pump assigned",test_result:"Last test",export_csv:"Export CSV",archive_grow:"Archive grow",confirm_archive:"Really archive?",mute_alerts:"Mute alerts (1 h)",phase_timeline:"Phase timeline",next_event:"Next training step",flower_day:"Flower day",in_days:"in {n} days",today:"today",diary:"Diary",diary_today:"Today's entry",comment:"Comment",image:"Image (path or URL)",no_entries:"No diary entries yet",since:"since",training:{lollipopping:"Lollipopping",defoliation_1:"Defoliation 1",defoliation_2:"Defoliation 2",flush:"Flush",harvest_check:"Harvest check"},phases:{seedling:"Seedling",clone:"Clone",veg:"Veg",stretch:"Stretch",bulk:"Bulk",ripen:"Ripen",drying:"Drying"},alert_text:{vpd_high:"VPD too high",vpd_low:"VPD too low",dli_high:"DLI too high",dli_low:"DLI too low",co2_high:"CO\u2082 too high",co2_low:"CO\u2082 too low",dryback_high:"Dryback too high",dryback_low:"Dryback too low",reservoir_low:"Reservoir low",reservoir_critical:"Reservoir critically low",irrigation_locked:"Irrigation locked ({reasons})",wilting:"Wilting risk: emergency shot",substrate_wet:"Substrate still wet: P1 delayed",no_runoff:"No runoff for {days} days",root_zone_wet:"Runoff pH below feed pH: root zone too wet",steering_needs_calibration:"Automatic irrigation needs calibration",flower_switch_due:"Switch to 12/12 possible",short_day_detected:"12/12 detected ({hours} h) \u2013 flowering started? Confirm the switch",phase_switch_due:"Phase switch due: {phase} \u2192 {to}"},lock_reasons:{kill_switch:"switched off",daily_shot_cap:"daily shot limit",daily_runtime_cap:"daily runtime limit",pot_saturated:"pot saturated",substrate_saturated:"substrate saturated",reservoir_critical:"reservoir empty",reservoir_empty:"tank empty (float switch)",reservoir_sensor_unavailable:"tank float switch unavailable"}},Ar={loading:"Lade\u2026",no_grow:"Kein Grow eingerichtet. Unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow hinzuf\xFCgen.",error:"Grows konnten nicht geladen werden",saved:"Gespeichert",save_failed:"Speichern fehlgeschlagen",save:"Speichern",day:"Tag",day_in_phase:"Tag in der Phase",tabs:{overview:"\xDCbersicht",irrigation:"Bew\xE4sserung",rootzone:"Wurzelzone",climate:"Klima",nutrients:"N\xE4hrstoffe",log:"Grow-Log",reports:"Berichte",settings:"Einstellungen"},ui:Cr,climate:"Klima",light:"Licht",irrigation:"Bew\xE4sserung",reservoir:"Tank",temperature:"Temperatur",humidity:"Luftfeuchte",vpd:"VPD",lvpd:"Blatt-VPD",dli:"DLI",brightness:"Helligkeit",remaining:"\xFCbrig",weight:"Topfgewicht",dryback:"Dryback",shots_today:"Shots heute",p_phase:"Tagesphase",water_temp:"Wassertemp.",level:"F\xFCllstand",liters:"Menge",target:"Ziel",chart_climate:"Klima 24 h",chart_dryback:"Topfgewicht 24 h",alerts:"Warnungen",no_alerts:"Keine Warnungen",irrigation_locked:"Bew\xE4sserung gesperrt",irrigation_enabled:"Bew\xE4sserung aktiv",auto_irrigation:"Automatische Bew\xE4sserung",steering:"Steuerung",steering_mode:"Steuerungsart",steering_status:"Steuerungsstatus",p3_dryback:"Nacht-Dryback (P3)",runoff_today:"Abfluss heute (Substrat)",next_shot:"N\xE4chster Shot",last_shot_planned:"Geplanter letzter Shot",flow_learned:"Durchfluss pro Topf",modes:{vegetative:"Vegetativ",generative:"Generativ",mixed:"EC veg. / Dryback gen."},steering_states:{ok:"OK",wilting:"Welkegefahr",substrate_wet:"Substrat noch nass",first_dryback:"Erster Dryback",saturated:"Topf ges\xE4ttigt",needs_calibration:"FC + Trockengewicht kalibrieren",inactive_phase:"In dieser Phase inaktiv",no_weight:"Kein Gewichtssensor"},no_data:"Keine Daten",feed:"N\xE4hrl\xF6sung",ec:"EC",ph:"pH",recommendation:"Empfehlung",last_runoff:"Letzter Abfluss",target_ec:"Ziel-EC",log_runoff:"Abfluss erfassen",runoff_ec:"Abfluss-EC (mS/cm)",runoff_ph:"Abfluss-pH",volume_ml:"Menge (mL)",ppm:"PPM",note:"Notiz",chart_feed:"EC / pH N\xE4hrl\xF6sung 7 Tage",trend:"Trend",ec_vs_feed:"Abfluss vs. N\xE4hrl\xF6sung",recommendations:{increase_ec:"EC erh\xF6hen",keep_ec:"EC beibehalten",reduce_ec:"EC senken",flush:"Sp\xFClen",check_roots:"Wurzeln pr\xFCfen"},trends:{substrate_ec_falling:"Substrat-EC f\xE4llt",balanced:"ausgeglichen",ec_stacking:"EC staut sich",normal:"normal",check_rootzone:"Wurzelzone pr\xFCfen",stable:"stabil"},mix_title:"N\xE4hrstoffrechner (Ironhead)",mix_volume:"Liter",mix_calculate:"Berechnen",mix_stage:"Stufe",mix_stages:{veg:"Wachstum",bloom:"Bl\xFCte",final_flush:"Endsp\xFClung",seedling:"S\xE4mling (nur CalMag)"},mix_reasons:{hold:"letzte Tank-EC halten",raise:"um 0,2 erh\xF6ht (2 Abfluss-Logs)",lower:"um 0,2 gesenkt (2 Abfluss-Logs)",wait_second_log:"\xC4nderung wartet auf 2. Abfluss-Log",recipe:"Rezeptdosis",final_flush:"Endsp\xFClung",seedling:"S\xE4mling, nur CalMag",input:"eingegeben",no_feed:"keine D\xFCngung"},mix_expected_ec:"Erwartete EC",mix_estimate:"Sch\xE4tzung",mix_order:"Mischreihenfolge",mix_water:"Leitungswasser",tap_ec:"Leitungswasser-EC",tap_hardness:"Wasserh\xE4rte",tap_hardness_hint:"\xB0dH laut Wasserversorger, 0 = unbekannt (volle CalMag-Dosis)",final_flush_days:"Endsp\xFClung (Tage)",mix_items:{calmag:"Zuerst CalMag ins Wasser",micro:"Micro, umr\xFChren",bloom:"Bloom, umr\xFChren (Konzentrate nie direkt mischen)",stir:"Ganzen Tank umr\xFChren",measure_ec:"EC messen",adjust_ph:"pH zuletzt auf {low}\u2013{high} einstellen",check_ec:"EC nach dem pH-Einstellen nochmal pr\xFCfen",tap_ec_high:"Leitungswasser-EC {tap_ec} ist hoch: wenig Spielraum, ggf. Osmosewasser beimischen",target_unreachable:"Ziel-EC braucht {raw_pct} % Dosis: auf {dose_pct} % begrenzt",dose_clamped:"Ziel-EC braucht nur {raw_pct} % Dosis: auf {dose_pct} % begrenzt",final_flush_ec_high:"Erwartete EC {expected_ec} \xFCber dem Endsp\xFCl-Band 0\u20131 mS",hardness_unknown:"Wasserh\xE4rte unbekannt: CalMag in voller Dosis",hard_water_ca_mg:"Sehr hartes Wasser (~{ca_mg_l} mg/L Ca): kein CalMag; auf Mg achten (Ca:Mg), Mg nur bei Mangelsymptomen",micro_hard_water:"\xDCber ~70 mg/L Ca ist 'Micro Hard Water' gedacht (H\xE4ndlerangabe, nicht gepr\xFCft)",final_flush:"Endsp\xFClung: kein Micro/Bloom, CalMag nur nach Wasserh\xE4rte, Feed-EC 0\u20131 mS (Athena)",seedling:"S\xE4mling: noch kein Micro/Bloom, CalMag nur nach Wasserh\xE4rte",flush_rule:"Sp\xFClen (CCI): 20\u201330 % Abfluss des Substratvolumens mit einer L\xF6sung ca. 0,5 mS unter der Feed-EC",flush_not_water:"Kein reines Wasser: Coco bindet Ca/Mg, CalMag bleibt drin",flush_ph:"pH {low}\u2013{high}"},flush_title:"Sp\xFClen",flush_recommended:"Sp\xFClen empfohlen",flush_reasons:{ec_ratio_high:"Abfluss-EC-Verh\xE4ltnis bei 2 Logs weit \xFCber dem Band",ph_lockout:"Abfluss-pH bei 2 Logs au\xDFerhalb 5,3\u20136,8"},flush_status:"Status",flush_states:{idle:"Inaktiv",running:"L\xE4uft",complete:"Fertig",stopped:"Gestoppt",saucer_full:"Untersetzer voll",lights_off:"Beendet: Licht aus",locked:"Beendet: Bew\xE4sserung gesperrt",max_shots:"Beendet: Shot-Limit"},flush_runoff:"Abfluss pro Topf",flush_shots:"Shots",flush_start:"Sp\xFClung starten",flush_start_q:"Untersetzer geleert? Starten",flush_stop:"Sp\xFClung stoppen",flush_recipe:"Sp\xFCll\xF6sung",flush_runoff_target:"Abfluss-Ziel",saucer_volume:"Untersetzer-Volumen pro Topf",cost_today:"Pro Tag",cost_total:"Stromkosten",kwh_total:"Energie",cost_per_gram:"Kosten pro Gramm",extras:"Sonstige Kosten",kwh_per_device:"Energie pro Ger\xE4t",chart_cost:"Stromkosten 30 Tage",log_cost:"Kosten erfassen",amount:"Betrag (\u20AC)",recent_costs:"Letzte Kosten",harvest:"Ernte",wet_g:"Nassgewicht (g)",dry_g:"Trockengewicht (g)",extra_cost:"Zusatzkosten (\u20AC)",drying_loss:"Trocknungsverlust",settings_light:"Licht",lights_on:"Licht an",photoperiod:"Photoperiode Wachstum",flower_photoperiod:"Photoperiode Bl\xFCte",ppfd_calibration:"PPFD-Sch\xE4tzung (ohne PAR-Sensor)",ppfd_at_full:"PPFD bei 100 %",ppfd_ref_distance:"Abstand bei dieser Messung",light_distance:"Aktueller Lampenabstand",ppfd_manual:"PPFD manuell",ppfd_hint:"Einmal PPFD bei 100 % Helligkeit messen und den Abstand notieren; daraus sch\xE4tzt die Integration PPFD aus Helligkeit und Abstand.",settings_phase:"Phase",phase:"Phase",apply:"\xDCbernehmen",confirm_phase:"Phase wirklich \xE4ndern?",advance_phase:"N\xE4chste Phase",confirm_advance:"Wirklich n\xE4chste Phase?",flower_switch:"Umstellung 12/12",flower_switch_due:"Wechsel auf 12/12 m\xF6glich (ein paar Tage mehr mit 18 h sind kein Problem)",confirm_flower:"Auf 12/12 umstellen",confirm_flower_q:"Wirklich auf 12/12?",postpone_flower:"Verschieben",postpone_days:"Verschieben um",settings_calibration:"Kalibrieren",cal_reservoir:"Tank",cal_res_hint:"\u201ELeer\u201C bei leerem Tank dr\xFCcken, \u201EVoll\u201C bei vollem Tank. Gespeichert wird der gerade gemessene Abstand.",res_empty:"Leer",res_full:"Voll",measured_now:"Jetzt gemessen",stored:"Gespeichert",cal_pot:"Topfgewicht",cal_pot_hint:"Feldkapazit\xE4t: direkt nach einer vollen Bew\xE4sserung dr\xFCcken, sobald kein Drain mehr kommt. Trockengewicht: bei trockenem Substrat dr\xFCcken.",cal_fc:"Feldkapazit\xE4t",cal_dry:"Trockengewicht",reset_dryback:"Dryback zur\xFCcksetzen",leaf_offset:"Blatttemperatur-Offset",leaf_hint:"Blatt- minus Lufttemperatur (IR-Thermometer), f\xFCr den Blatt-VPD.",settings_safety:"Bew\xE4sserung \u2013 Sicherheit",max_shot_seconds:"Max. Shot-Dauer",max_shots_per_day:"Max. Shots pro Tag",max_daily_runtime:"Max. Pumpenlaufzeit pro Tag",max_saturation:"Max. S\xE4ttigung",dripper_flow:"Durchfluss pro Topf",dripper_flow_hint:"Mit einem Messbecher messen: Pumpe 60 s laufen lassen und die Menge (mL) eines Topfes eintragen. Grundlage f\xFCr den Drain pro Shot.",drain_last:"Drain letzter Shot",drain_today:"Drain heute",drain_of_shot:"des Shots",safety_hint:"Harte Grenzen der Integration, unabh\xE4ngig von Automationen. 0 = unbegrenzt, wo erlaubt.",settings_grow:"Grow-Daten",container_size:"Topfgr\xF6\xDFe",tank_volume:"Tankvolumen",power_price:"Strompreis",settings_tools:"Werkzeuge",test_setup:"Setup testen",confirm_test_setup:"Wirklich testen? Ger\xE4te schalten kurz",test_pump:"Pumpe testen",confirm_test_pump:"Pumpe wirklich starten?",no_pump:"Keine Pumpe zugeordnet",test_result:"Letzter Test",export_csv:"CSV exportieren",archive_grow:"Grow archivieren",confirm_archive:"Wirklich archivieren?",mute_alerts:"Warnungen stumm (1 h)",phase_timeline:"Phasenverlauf",next_event:"N\xE4chster Trainingsschritt",flower_day:"Bl\xFCtetag",in_days:"in {n} Tagen",today:"heute",diary:"Tagebuch",diary_today:"Eintrag f\xFCr heute",comment:"Kommentar",image:"Bild (Pfad oder URL)",no_entries:"Noch keine Tagebucheintr\xE4ge",since:"seit",training:{lollipopping:"Lollipopping",defoliation_1:"Entlauben 1",defoliation_2:"Entlauben 2",flush:"Sp\xFClen",harvest_check:"Erntecheck"},phases:{seedling:"S\xE4mling",clone:"Steckling",veg:"Wachstum",stretch:"Stretch",bulk:"Bl\xFCte",ripen:"Reife",drying:"Trocknung"},alert_text:{vpd_high:"VPD zu hoch",vpd_low:"VPD zu niedrig",dli_high:"DLI zu hoch",dli_low:"DLI zu niedrig",co2_high:"CO\u2082 zu hoch",co2_low:"CO\u2082 zu niedrig",dryback_high:"Dryback zu hoch",dryback_low:"Dryback zu niedrig",reservoir_low:"Tank fast leer",reservoir_critical:"Tank leer",irrigation_locked:"Bew\xE4sserung gesperrt ({reasons})",wilting:"Welkegefahr: Notshot",substrate_wet:"Substrat noch nass: P1 verschoben",no_runoff:"Seit {days} Tagen kein Abfluss",root_zone_wet:"Abfluss-pH unter Feed-pH: Wurzelzone zu nass",steering_needs_calibration:"Automatik braucht Kalibrierung",flower_switch_due:"Wechsel auf 12/12 m\xF6glich",short_day_detected:"12/12 erkannt ({hours} h) \u2013 Bl\xFCte gestartet? Umstellung best\xE4tigen",phase_switch_due:"Phasenwechsel f\xE4llig: {phase} \u2192 {to}"},lock_reasons:{kill_switch:"ausgeschaltet",daily_shot_cap:"Tageslimit Shots",daily_runtime_cap:"Tageslimit Laufzeit",pot_saturated:"Topf ges\xE4ttigt",substrate_saturated:"Substrat ges\xE4ttigt",reservoir_critical:"Tank leer",reservoir_empty:"Tank leer (Schwimmer)",reservoir_sensor_unavailable:"Tank-Schwimmer nicht erreichbar"}};function Me(e){return(e||"en").split("-")[0]==="de"?Ar:Er}function v(e,t){return e.replace(/\{(\w+)\}/g,(r,s)=>String(t[s]??""))}function Re(e,t){let r=t.key?e.alert_text[t.key]:void 0;if(!r)return t.message;let s=t.params??{};return v(r,{reasons:(s.reasons??[]).map(n=>e.lock_reasons[n]??n).join(", "),phase:e.phases[s.phase]??s.phase??"",to:s.to?e.phases[s.to]??s.to:"\u2013",days:s.days!=null?String(s.days):"",hours:s.hours!=null?String(s.hours):""})}var J=3600*1e3,H=24*J,w={s1:"var(--pg-s1)",s2:"var(--pg-s2)",s3:"var(--pg-s3)",s4:"var(--pg-s4)",s5:"var(--pg-s5)",s6:"var(--pg-s6)"},Jt=[w.s2,w.s3,w.s4,w.s5];function Y(e){if(!e)return null;let t=Date.parse(e);return isNaN(t)?null:t}function bt(e,t=Date.now()){let r=Y(e?.lights_on),s=Y(e?.lights_off);if(!e||r===null||s===null||s<=r)return null;let n=e.phase_times??{},i=e.phase??"P3",a=Y(n.P1)??Y(e.first_shot_at)??(i==="P0"?Math.max(t,r+J):r+J),o=Y(n.P2)??(i==="P1"?Math.max(t,a+J):a+2*J),d=Y(n.P3)??Y(e.planned_last_shot_at)??s-2*J;return a<r&&(a=r+J),a=Math.min(Math.max(a,r),s),o=Math.min(Math.max(o,a),s),d=Math.min(Math.max(d,o),s),{on:r,off:s,phases:[["P0",r,a],["P1",a,o],["P2",o,d],["P3",d,s]].filter(([,h,p])=>p>h).map(([h,p,g])=>({phase:h,start:p,end:g,future:p>t}))}}function zr(e,t,r){let s=`pot${t+1}_weight`;return r&&e.grow.entities[s]?s:"weight"}function Pe(e){let t=["weight"],r=e.grow.pots?.length??0;if(r>1)for(let s=1;s<=r;s++)t.push(`pot${s}_weight`);return t}function Pt(e,t=0,r=240,s=!1){let i=e.t.ui,a=Date.now(),o=a-H,d=zr(e,t,s),u=e.points(d),h=u.filter(([f])=>f>=o),p=u.filter(([f])=>f<o&&f>=o-H).map(([f,b])=>[f+H,b]),g=e.grow.pots?.[t],_=g?.field_capacity??(t===0?e.grow.calibration?.field_capacity??null:null),x=g?.dry_weight??(t===0?e.grow.calibration?.dry_weight??null:null),T=e.grow.history?.pot_targets?.[t],P=T?.w_peak_target??T?.w_peak??_,A=e.band("dryback_p3"),F=[{label:i.today,color:w.s1,points:h,kind:"line"}];p.length&&F.push({label:i.yesterday,color:w.s1,points:p,dashed:!0});let I=[],tt=[];if(_!=null&&I.push({y:_,label:i.fc}),T?.w_peak_target!=null&&_!=null&&Math.abs(T.w_peak_target-_)>5&&I.push({y:T.w_peak_target,label:i.peak_target}),P!=null&&x!=null&&P>x&&A){let f=S=>P-(P-x)*(S/100);tt.push({label:`${i.dryback_target} ${e.number(A[0],0)}\u2013${e.number(A[1],0)} %`,points:[[o,f(A[1]),f(A[0])],[a,f(A[1]),f(A[0])]]});let b=g?.wilt_weight??f(A[1]+10);I.push({y:b,label:g?.wilt_weight?i.wilt:i.wilt_derived,tone:"critical"})}else g?.wilt_weight&&I.push({y:g.wilt_weight,label:i.wilt,tone:"critical"});let k=[],R=bt(e.grow.history?.day,a);if(R){k.push({start:R.off-H,end:R.on,label:i.night,shade:3}),k.push({start:R.on-H,end:R.off-H,label:i.lights_on,shade:0});for(let f of R.phases)k.push({start:f.start,end:f.end,label:f.phase,title:i.p_desc[f.phase],shade:f.phase==="P1"?1:0});k.push({start:R.off,end:R.on+H,label:i.night,shade:3})}let m=(e.grow.history?.shots??[]).map(f=>({t:Date.parse(f.ts),label:v(i.shot_tip,{kind:f.kind?.toUpperCase?.()??"",ml:e.number(f.ml,0)})}));return l`<pg-plot .series=${F} .areas=${tt} .rules=${I} .spans=${k} .markers=${m}
    .start=${o} .end=${a} .height=${r} unit="g" .decimals=${0} .lang=${e.lang}
    no-data=${e.has(d)?i.missing_history:i.missing_sensor}></pg-plot>`}function De(e){return new Date(`${e}T00:00:00`).getTime()}function Le(e){let t=e.t.ui,r=(e.grow.history?.nights??[]).filter(o=>o.dryback!=null),s=e.band("dryback_p3");if(!r.length)return l`<div class="empty">${t.missing_nights}</div>`;let n=r.map(o=>[De(o.date),o.dryback]),i=Math.min(n[0][0],Date.now()-14*H),a=n[n.length-1][0]+H;return l`<pg-plot days zero .series=${[{label:e.t.p3_dryback,color:w.s1,points:n,kind:"bars",inBand:o=>!s||o>=s[0]&&o<=s[1]}]} .areas=${s?[{label:e.t.ui.dryback_target,points:[[i,s[0],s[1]],[a,s[0],s[1]]]}]:[]}
    .start=${i} .end=${a} .height=${180} unit="%" .decimals=${1} .lang=${e.lang}></pg-plot>`}function Ne(e){let t=e.t.ui,r=(e.grow.history?.runoff_days??[]).filter(o=>o.pct!=null),s=e.band("runoff_pct");if(!r.length)return l`<div class="empty">${t.missing_runoff_days}</div>`;let n=r.map(o=>[De(o.date),o.pct]),i=Math.min(n[0][0],Date.now()-14*H),a=n[n.length-1][0]+H;return l`<pg-plot days zero .series=${[{label:e.t.runoff_today,color:w.s1,points:n,kind:"bars",inBand:o=>!s||o>=s[0]&&o<=s[1]}]} .areas=${s?[{label:e.t.target,points:[[i,s[0],s[1]],[a,s[0],s[1]]]}]:[]}
    .start=${i} .end=${a} .height=${170} unit="%" .decimals=${1} .lang=${e.lang}></pg-plot>`}var M={l:40,r:12,t:10,b:30};function He(e){return .6108*Math.exp(17.27*e/(e+237.3))}function Mr(e,t){return He(e)*(1-t/100)}function Rr(e,t){return 100*(1-t/He(e))}var yt=class extends z{constructor(){super(...arguments);this.band=null;this.tempBand=null;this.current=null;this.trail=[];this.labels={zone:"Target",humid:"too humid",dry:"too dry",now:"Now",trail:"24 h"};this.lang="en";this._w=0}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(r=>{let s=Math.round(r[0].contentRect.width);s&&s!==this._w&&(this._w=s)}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}render(){let r=this._w||400,s=Math.round(Math.min(320,Math.max(220,r*.62))),n=r-M.l-M.r,i=s-M.t-M.b,a=[...this.trail.map(m=>m[0]),...this.current?[this.current.t]:[],...this.tempBand??[]],o=Math.floor(Math.min(18,...a)-1),d=Math.ceil(Math.max(32,...a)+1),u=30,h=90,p=m=>M.l+(m-o)/(d-o)*n,g=m=>M.t+i-(Math.min(h,Math.max(u,m))-u)/(h-u)*i,_=40,x=m=>Array.from({length:_+1},(f,b)=>{let S=o+(d-o)*b/_;return[p(S),g(Rr(S,m))]}),T=m=>m.map(([f,b])=>`${f.toFixed(1)},${b.toFixed(1)}`).join(" "),P=c,A=c,F=c;if(this.band){let m=x(this.band[0]),f=x(this.band[1]);P=y`<polygon class="zone" points=${T([...m,...[...f].reverse()])}></polygon>
        <polyline class="iso" points=${T(m)}></polyline><polyline class="iso" points=${T(f)}></polyline>`,A=y`<polygon class="humid" points=${T([...m,[p(d),g(h)],[p(o),g(h)]])}></polygon>`,F=y`<polygon class="dry" points=${T([...f,[p(d),g(u)],[p(o),g(u)]])}></polygon>`}let I=[];for(let m=Math.ceil(o/2)*2;m<=d;m+=r<420?4:2)I.push(m);let tt=[30,45,60,75,90],k=this.current,R=k?Mr(k.t,k.rh):null;return l`
      <svg width=${r} height=${s} viewBox="0 0 ${r} ${s}" role="img"
        aria-label=${k?`${this.labels.now}: ${k.t} \xB0C, ${k.rh} %, VPD ${R?.toFixed(2)} kPa`:this.labels.zone}>
        ${A}${F}${P}
        ${this.tempBand?y`<rect class="tband" x=${p(this.tempBand[0])} y=${M.t}
          width=${Math.max(0,p(this.tempBand[1])-p(this.tempBand[0]))} height=${i}></rect>`:c}
        ${tt.map(m=>y`<line class="grid" x1=${M.l} x2=${M.l+n} y1=${g(m)} y2=${g(m)}></line>
          <text class="tick" x=${M.l-6} y=${g(m)+4} text-anchor="end">${m} %</text>`)}
        ${I.map(m=>y`<text class="tick" x=${p(m)} y=${s-12} text-anchor="middle">${m}°</text>`)}
        ${this.band?y`
          <text class="region" x=${M.l+8} y=${M.t+16}>${this.labels.humid}</text>
          <text class="region" x=${M.l+n-8} y=${M.t+i-8} text-anchor="end">${this.labels.dry}</text>`:c}
        ${this.trail.length>1?y`<polyline class="trail" points=${T(this.trail.map(([m,f])=>[p(m),g(f)]))}></polyline>`:c}
        ${k?y`<circle class="now-ring" cx=${p(k.t)} cy=${g(k.rh)} r="9"></circle>
          <circle class="now" cx=${p(k.t)} cy=${g(k.rh)} r="5"></circle>`:c}
      </svg>
      <div class="legend">
        ${this.band?l`<span><i class="sw zone"></i>${this.labels.zone} ${this.band[0]}–${this.band[1]} kPa</span>`:c}
        <span><i class="sw trail"></i>${this.labels.trail}</span>
        ${k?l`<span><i class="sw now"></i>${this.labels.now}
          <b>${k.t.toLocaleString(this.lang,{maximumFractionDigits:1})} °C · ${Math.round(k.rh)} % ·
          ${R.toLocaleString(this.lang,{minimumFractionDigits:2,maximumFractionDigits:2})} kPa</b></span>`:c}
      </div>`}};yt.properties={band:{attribute:!1},tempBand:{attribute:!1},current:{attribute:!1},trail:{attribute:!1},labels:{attribute:!1},lang:{type:String},_w:{state:!0}},yt.styles=D`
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
  `;customElements.get("pg-vpd-map")||customElements.define("pg-vpd-map",yt);function st(e,t){let r=Date.now(),s=r-t*3600*1e3,n=Math.min(...e.map(i=>i.points[0]?.[0]??1/0));return[isFinite(n)?Math.max(s,n):s,r]}function X(e){return async t=>{t.preventDefault();let r=t.target,s=r.querySelector("button[type=submit]");s&&(s.disabled=!0);try{await e(r)&&r.reset()}finally{s&&(s.disabled=!1)}}}var Pr=5e3,vt=class extends z{constructor(){super(...arguments);this.label="";this.confirmLabel="";this.disabled=!1;this._armed=!1}disconnectedCallback(){super.disconnectedCallback(),this._timer&&window.clearTimeout(this._timer)}_click(){if(!this.disabled){if(!this._armed){this._armed=!0,this._timer=window.setTimeout(()=>this._armed=!1,Pr);return}this._timer&&window.clearTimeout(this._timer),this._armed=!1,this.dispatchEvent(new CustomEvent("confirmed",{bubbles:!0,composed:!0}))}}render(){return l`<button class=${this._armed?"armed":""} ?disabled=${this.disabled}
      @click=${this._click}>${this._armed?this.confirmLabel:this.label}</button>`}};vt.properties={label:{type:String},confirmLabel:{type:String,attribute:"confirm-label"},disabled:{type:Boolean},_armed:{state:!0}},vt.styles=D`
    button { font: inherit; font-size: 14px; font-weight: 500; cursor: pointer; padding: 7px 14px; border-radius: 8px;
      border: 1px solid var(--divider-color); background: var(--card-background-color);
      color: var(--primary-color); white-space: nowrap; }
    button:hover { background: color-mix(in srgb, var(--primary-color) 8%, var(--card-background-color)); }
    button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    button.armed { background: var(--error-color, #db4437); border-color: var(--error-color, #db4437); color: #fff; }
    button:disabled { opacity: 0.5; cursor: default; }
  `;customElements.get("pg-confirm-button")||customElements.define("pg-confirm-button",vt);var Ie={critical:0,warning:1,info:2};function Dt(e,t){return e.state(t)?.state==="on"}function $t(e,t,r){return l`<button class="action" @click=${()=>e.goTab(t)}>${r}</button>`}function Dr(e){let r=e.state("mix_micro_ml")?.attributes;if(r?.volume_l)return v(e.t.ui.todo_refill_mix,{l:e.number(r.volume_l,1),c:e.number(e.num("mix_calmag_ml")??0,1),m:e.number(e.num("mix_micro_ml")??0,1),b:e.number(e.num("mix_bloom_ml")??0,1)})}function Xt(e){let t=e.t,r=t.ui,s=[],n=e.state("steering_status")?.state;if(n==="wilting"&&s.push({severity:"critical",title:r.todo_wilting,why:r.todo_wilting_why,covers:["wilting"],action:l`<button class="action" @click=${()=>e.goTab("irrigation")}>${r.details}</button>`}),Dt(e,"irrigation_locked")){let p=e.state("irrigation_locked")?.attributes.reasons??[];s.push({severity:"critical",title:r.locked,covers:["irrigation_locked"],why:p.map(g=>t.lock_reasons[g]??g).join(", "),action:l`<button class="action" @click=${()=>e.moreInfo("irrigation_locked")}>${r.details}</button>`})}let i=e.status("reservoir_status");if((i==="critical"||i==="low"||i==="warning")&&s.push({severity:i==="critical"?"critical":"warning",title:r.todo_refill,why:Dr(e),covers:["reservoir_low","reservoir_critical"],action:$t(e,"nutrients",r.go_nutrients)}),n==="needs_calibration"&&s.push({severity:"warning",title:r.todo_calibrate,why:r.todo_calibrate_why,covers:["steering_needs_calibration"],action:$t(e,"settings",r.go_settings)}),Dt(e,"flush_recommended")){let p=e.state("flush_recommended")?.attributes.reason;s.push({severity:"warning",title:r.todo_flush,why:t.flush_reasons[p]??p,action:$t(e,"nutrients",r.go_flush)})}if(Dt(e,"phase_switch_due")){let p=e.state("phase_switch_due")?.attributes??{},g=e.grow.phase==="seedling";s.push({severity:"info",title:g?r.todo_seedling:v(r.todo_phase,{to:t.phases[p.switch_to]??p.switch_to??""}),why:v(r.todo_phase_why,{phase:t.phases[e.grow.phase]??e.grow.phase}),covers:["phase_switch_due"],action:E(e,"advance_phase",t.advance_phase,t.confirm_advance)})}Dt(e,"flower_switch_due")&&s.push({severity:"info",title:r.todo_flower,why:r.todo_flower_why,covers:["flower_switch_due","short_day_detected"],action:l`${E(e,"confirm_flower",t.confirm_flower,t.confirm_flower_q)}
        ${E(e,"postpone_flower",t.postpone_flower)}`});let a=e.state("rootzone_recommendation")?.state;a==="log_runoff"||a==="log_fresh_runoff"?s.push({severity:"info",title:a==="log_runoff"?r.todo_runoff:r.todo_fresh_runoff,why:a==="log_runoff"?r.todo_runoff_why:r.todo_fresh_runoff_why,action:$t(e,"rootzone",r.go_rootzone)}):a==="no_runoff"&&s.push({severity:"warning",title:v(r.todo_no_runoff,{days:e.num("days_without_runoff")??""}),why:r.todo_no_runoff_why,covers:["no_runoff"],action:$t(e,"irrigation",r.details)});let o=e.state("next_training_event"),d=o?.attributes.in_days;o&&o.state!=="unknown"&&o.state!=="unavailable"&&d!=null&&d<=1&&s.push({severity:"info",covers:[],title:v(r.todo_training,{what:t.training[o.state]??o.state,when:d<=0?t.today:r.tomorrow}),action:l`<button class="action" @click=${()=>e.goTab("log")}>${r.details}</button>`});let u=new Set(s.flatMap(p=>p.covers??[])),h=e.state("alert_level")?.attributes.items??[];for(let p of h)p.key&&u.has(p.key)||s.push({severity:p.severity==="critical"?"critical":p.severity==="warning"?"warning":"info",title:Re(t,p)});return s.sort((p,g)=>Ie[p.severity]-Ie[g.severity])}function Fe(e){let t=Xt(e),r=e.t.ui;return t.length?l`<section class="card todo" aria-label=${r.todo}>
    <h2>${r.todo} <span class="count">${t.length}</span></h2>
    <ul>
      ${t.map(s=>l`<li class=${s.severity}>
        <span class="sev ${s.severity}" aria-hidden="true"></span>
        <div class="what">
          <div class="ttl">${s.title}</div>
          ${s.why?l`<div class="why">${s.why}</div>`:c}
        </div>
        ${s.action?l`<div class="do">${s.action}</div>`:c}
      </li>`)}
    </ul>
  </section>`:l`<section class="todo calm" aria-label=${r.todo}>
      <span class="sev ok"></span><span>${r.todo_none}</span>
    </section>`}var Oe={weight:48},Lr={optimal:"ok",ok:"ok",high:"warning",low:"warning",warning:"warning",critical:"critical"};function Q(e,t){let r=e.state(t)?.state;return r?Lr[r]:void 0}function Qt(e,t){let r=e.state(t);if(!r||r.state==="unknown"||r.state==="unavailable")return null;let s=new Date(r.state);return isNaN(s.getTime())?null:s.toLocaleTimeString(e.lang,{hour:"2-digit",minute:"2-digit"})}function Nr(e,t){if(!t)return null;let r=new Date(t);return isNaN(r.getTime())?null:r.toLocaleTimeString(e.lang,{hour:"2-digit",minute:"2-digit"})}function Hr(e){let t=e.state("steering_status")?.state;return t==="needs_calibration"||t==="no_weight"}function te(e){let t=e.t.ui,r=e.band("dryback_p3"),s=e.grow.history?.day?.p3_dryback??e.num("p3_dryback"),n=[r?v(t.target_band,{lo:e.number(r[0],0),hi:e.number(r[1],0),unit:"%"}):"",s!=null?`${e.t.p3_dryback} ${e.number(s,1)} %`:""].filter(Boolean).join(" \xB7 ");return e.reading({key:"dryback_pct",label:t.dryback_now,value:e.num("dryback_pct"),unit:"%",band:r,sub:n,status:Q(e,"dryback_status"),missing:Hr(e)||e.num("dryback_pct")===null?{title:t.missing_calibration,hint:t.missing_calibration_hint,tab:"settings"}:null})}function ee(e){let t=e.t.ui,r=e.num("runoff_today_pct");return e.reading({key:"runoff_today_pct",label:e.t.runoff_today,value:r,unit:"%",band:e.band("runoff_pct"),missing:r===null?{title:t.missing_runoff_today,hint:t.missing_runoff_today_hint}:null})}function re(e){let t=e.t.ui,r=e.num("substrate_ec_estimate"),s=e.state("substrate_ec_estimate")?.attributes.athena_reference_band;return e.reading({key:"substrate_ec_estimate",label:t.substrate_ec,value:r,unit:"mS/cm",decimals:2,band:Array.isArray(s)?[s[0],s[1]]:null,missing:r===null?{title:t.missing_runoff_log,hint:t.missing_runoff_log_hint,tab:"rootzone"}:null})}function se(e){return e.reading({key:"vpd",label:e.t.vpd,value:e.num("vpd"),unit:"kPa",decimals:2,band:e.band("vpd"),status:Q(e,"vpd_status")})}function Ir(e){let t=e.t.ui,r=e.num("temperature"),s=e.num("humidity"),n=e.band("temp_day"),i=e.band("rh"),a=[n?`${e.number(n[0],1)}\u2013${e.number(n[1],1)} \xB0C`:"",i?`${e.number(i[0],0)}\u2013${e.number(i[1],0)} %`:""].filter(Boolean).join(" \xB7 ");return e.reading({key:"temperature",label:t.temp_rh,value:r,band:n,text:r===null?void 0:l`${e.number(r,1)}<small>°C</small> · ${s===null?"\u2013":e.number(s,0)}<small>%</small>`,sub:a?`${e.t.target} ${a}`:void 0,missing:r===null?{title:t.missing_sensor}:null})}function ne(e){let t=e.t.ui,r=e.num("dli"),[s,n]=e.grow.dli_target,i=e.num("light_remaining"),a=s!=null&&n!=null?[s,n]:null;return e.reading({key:"dli",label:t.dli_so_far,value:r,unit:"mol/m\xB2",band:a,status:Q(e,"dli_status"),sub:[a?`${e.t.target} ${e.number(s,0)}\u2013${e.number(n,0)}`:"",i!=null&&i>0?v(t.light_left,{h:e.number(i,1)}):""].filter(Boolean).join(" \xB7 "),missing:r===null?{title:t.missing_dli,hint:t.missing_dli_hint,tab:"settings"}:null})}function Fr(e){let t=e.t.ui,r=e.num("reservoir_pct"),s=e.num("reservoir_liters"),n=e.state("reservoir_status")?.state;return e.reading({key:"reservoir_pct",label:t.tank,value:r,meter:r,text:r===null?void 0:l`${e.number(r,0)}<small>%</small>${s!==null?l` · ${e.number(s,1)}<small>L</small>`:""}`,status:n==="critical"?"critical":n==="low"||n==="warning"?"warning":void 0,sub:e.num("water_temp")!==null?`${e.t.water_temp} ${e.fmt("water_temp")}`:void 0,missing:r===null?{title:t.missing_sensor}:null})}function ie(e){let t=e.t.ui,r=e.state("auto_irrigation")?.state==="on",s=Qt(e,"next_shot"),n=Nr(e,e.grow.history?.day?.last_shot_at),i=e.num("irrigation_shots_today"),a=e.grow.history?.shots?.some(o=>Date.parse(o.ts)>=Date.parse(e.grow.history?.day?.lights_on??""))??!1;return e.reading({key:"next_shot",label:e.t.next_shot,tab:"irrigation",text:s??(r?"\u2013":t.auto_off),sub:[a&&n?v(t.last_shot_at,{time:n}):t.no_shot_today,i!==null?`${e.number(i,0)} ${e.t.shots_today}`:""].filter(Boolean).join(" \xB7 ")})}function Or(e){let t=e.t.ui,r=e.state("next_training_event");if(!r||r.state==="unknown"||r.state==="unavailable")return e.reading({label:t.next_training,missing:{title:t.missing_training,tab:"log"}});let s=r.attributes.in_days;return e.reading({key:"next_training_event",label:t.next_training,text:e.t.training[r.state]??r.state,sub:s==null?void 0:s<=0?e.t.today:s===1?t.tomorrow:v(e.t.in_days,{n:s})})}function Be(e){let t=e.t.ui,r=Xt(e).length>0;return l`
    <div class="ov wide ${r?"":"calm"}">
    ${Fe(e)}
    <section class="readings ov-read" aria-label=${e.t.tabs.overview}>
      ${te(e)}
      ${ee(e)}
      ${re(e)}
      ${se(e)}
      ${Ir(e)}
      ${ne(e)}
      ${Fr(e)}
      ${ie(e)}
      ${Or(e)}
    </section>
    </div>
    <section class="card wide">
      <h2>${t.chart_weight}</h2>
      ${Pt(e,0,260)}
    </section>`}var Ue={temperature:24,humidity:24,vpd:24,dli:24,transpiration_rate:24};function Br(e){let t=e.points("temperature",!1),r=e.points("humidity",!1);if(!t.length||!r.length)return[];let s=[],n=0;for(let[i,a]of t){for(;n+1<r.length&&r[n+1][0]<=i;)n++;r[n][0]<=i&&s.push([a,r[n][1]])}return s}function Ur(e){let t=e.t.ui,r=bt(e.grow.history?.day),[s,n]=e.grow.dli_target;if(!e.has("dli")||e.num("dli")===null)return l`<p class="empty">${t.missing_dli}. ${t.missing_dli_hint}</p>`;let i=Date.now(),a=r?r.on:i-24*3600*1e3,o=r?Math.max(r.off,i):i,d=e.points("dli").filter(([h])=>h>=a),u=r&&s!=null&&n!=null?[{label:t.dli_pace,points:[[r.on,0,0],[r.off,s,n]]}]:[];return l`<pg-plot zero .series=${[{label:e.t.dli,color:w.s4,points:d,kind:"line"}]}
    .areas=${u} .start=${a} .end=${o} .height=${200} unit="mol/m²" .decimals=${1} .lang=${e.lang}
    no-data=${t.missing_history}></pg-plot>`}function We(e){let t=e.t,r=t.ui,s=e.grow.targets,n=[{label:t.temperature,unit:"\xB0C",color:w.s2,points:e.points("temperature"),band:e.band("temp_day")},{label:t.humidity,unit:"%",color:w.s3,points:e.points("humidity"),band:e.band("rh"),decimals:0},{label:t.vpd,unit:"kPa",color:w.s5,points:e.points("vpd"),band:e.band("vpd"),decimals:2}],[i,a]=st(n,24),o=e.num("temperature"),d=e.num("humidity"),u=Date.now(),h=e.num("co2");return l`
    <section class="readings wide">
      ${e.reading({key:"temperature",label:t.temperature,value:o,unit:"\xB0C",band:e.band("temp_day")})}
      ${e.reading({key:"humidity",label:t.humidity,value:d,unit:"%",decimals:0,band:e.band("rh")})}
      ${se(e)}
      ${e.reading({key:"lvpd",label:t.lvpd,value:e.num("lvpd"),unit:"kPa",decimals:2,band:e.band("vpd")})}
      ${e.has("co2")?e.reading({key:"co2",label:"CO\u2082",value:h,unit:"ppm",decimals:0,band:Array.isArray(s.co2)?[s.co2[0],s.co2[1]]:null,status:Q(e,"co2_status"),missing:h===null?{title:r.missing_co2}:null}):c}
      ${ne(e)}
      ${e.reading({key:"brightness_pct",label:t.brightness,value:e.num("brightness_pct"),unit:"%",decimals:0,sub:e.grow.brightness_target!=null?`${t.target} ${e.grow.brightness_target} %`:void 0})}
      ${e.reading({key:"transpiration_rate",label:r.chart_transp.split(",")[0],value:e.num("transpiration_rate"),decimals:0,missing:e.num("transpiration_rate")===null?{title:r.missing_calibration,hint:r.missing_calibration_hint,tab:"settings"}:null})}
    </section>
    ${e.has("co2")?c:l`<p class="note wide">${r.missing_co2}</p>`}
    <section class="card">
      <h2>${r.vpd_map}</h2>
      <pg-vpd-map .band=${e.band("vpd")} .tempBand=${e.band("temp_day")} .trail=${Br(e)} .lang=${e.lang}
        .current=${o!==null&&d!==null?{t:o,rh:d}:null}
        .labels=${{zone:r.vpd_zone,humid:r.too_humid,dry:r.too_dry,now:r.now,trail:r.vpd_trail}}></pg-vpd-map>
    </section>
    <section class="card">
      <h2>${r.chart_climate}</h2>
      <pg-chart .series=${n} .start=${i} .end=${a} .lang=${e.lang} no-data=${r.missing_history}></pg-chart>
    </section>
    <section class="card">
      <h2>${r.chart_dli}</h2>
      ${Ur(e)}
    </section>
    <section class="card">
      <h2>${r.chart_transp}</h2>
      <pg-plot .series=${[{label:r.chart_transp.split(",")[0],color:w.s3,points:e.points("transpiration_rate"),kind:"step"}]}
        .start=${u-24*3600*1e3} .end=${u} .height=${170} unit="g/h" .decimals=${0} .lang=${e.lang}
        no-data=${e.has("transpiration_rate")?r.missing_history:r.missing_sensor}></pg-plot>
    </section>`}var Ve=86400*1e3,Lt={seedling:"#b2dfdb",clone:"#90caf9",veg:"#81c784",stretch:"#fff176",bulk:"#ffb74d",ripen:"#e57373",drying:"#a1887f"};function xt(e){return new Date(`${e}T00:00:00`).getTime()}function Wr(e){let t=e.grow.phase_timeline??[];if(!t.length)return c;let r=e.grow.start_date&&e.grow.start_date<t[0].date?e.grow.start_date:t[0].date,s=xt(r),n=Math.max(Date.now(),s+Ve),i=n-s,a=[];xt(t[0].date)>s&&a.push({phase:null,from:s,to:xt(t[0].date)}),t.forEach((d,u)=>{let h=u+1<t.length?xt(t[u+1].date):n;a.push({phase:d.phase,from:xt(d.date),to:h})});let o=d=>Math.max(1,Math.round(d/Ve));return l`
    <div class="timeline">
      ${a.map(d=>l`<div class="seg" title=${d.phase?e.t.phases[d.phase]??d.phase:"?"}
        style="flex:${(d.to-d.from)/i};background:${d.phase?Lt[d.phase]??"#bdbdbd":"var(--divider-color)"}"></div>`)}
    </div>
    <ul class="list">
      ${a.filter(d=>d.phase).map(d=>l`<li>
        <span class="swatch" style="background:${Lt[d.phase]??"#bdbdbd"}"></span>
        <span class="grow">${e.t.phases[d.phase]??d.phase}</span>
        <span>${e.t.since} ${e.date(new Date(d.from).toISOString())}</span>
        <span>${o(d.to-d.from)} d</span></li>`)}
    </ul>`}function Vr(e){let t=e.state("next_training_event");if(!t||t.state==="unknown"||t.state==="unavailable")return c;let r=t.attributes.in_days,s=r==null?"":r<=0?e.t.today:r===1?e.t.ui.tomorrow:v(e.t.in_days,{n:r});return e.tile("next_training_event",e.t.next_event,{value:e.t.training[t.state]??t.state,sub:s})}function jr(e,t){if(!t)return"";let r=[];return t.phase&&r.push(e.t.phases[t.phase]??String(t.phase)),t.day_total!=null&&r.push(`${e.t.day} ${t.day_total}`),typeof t.temp=="number"&&r.push(`${e.number(t.temp,1)} \xB0C`),typeof t.humidity=="number"&&r.push(`${e.number(t.humidity,0)} %`),typeof t.vpd=="number"&&r.push(`VPD ${e.number(t.vpd,2)}`),typeof t.dryback_pct=="number"&&r.push(`${e.t.dryback} ${e.number(t.dryback_pct,1)} %`),r.join(" \xB7 ")}function Gr(e){let t=e.state("diary_count")?.attributes.entries??[];return t.length?l`<div class="diary">
    ${t.map(r=>l`<div class="entry">
      ${r.thumb?l`<img src=${r.thumb} alt="" loading="lazy">`:l`<div class="noimg"></div>`}
      <div>
        <div class="edate">${e.date(r.date)}</div>
        ${r.comment?l`<div>${r.comment}</div>`:c}
        ${(r.events??[]).map(s=>l`<div class="small">${s.ts?.slice(11,16)??""} ${s.text}</div>`)}
        <div class="muted small">${jr(e,r.snapshot)}</div>
      </div>
    </div>`)}
  </div>`:l`<p class="muted">${e.t.no_entries}</p>`}function je(e){let t=e.t,r=X(async s=>{let n=q(s);return!n.comment&&!n.image?!1:e.service("add_diary_entry",{comment:n.comment??"",image:n.image??""})});return l`
    <div class="card">
      <h2>${t.phase_timeline}</h2>
      ${Wr(e)}
      <div class="tiles" style="margin-top:12px">
        ${Vr(e)}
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
      ${Gr(e)}
    </div>`}function Ke(e){let t={dryback_rate:24};for(let r of Pe(e))t[r]=48;return t}var nt=0;function Ge(e,t,r,s=c){let n=e.grow.entities[t],i=n?e.hass.states[n]:void 0;return!n||!i?c:l`<div class="row">
    <span>${r}</span>${s}
    <ha-switch .checked=${i.state==="on"} aria-label=${r}
      @change=${()=>e.hass.callService("switch","toggle",{entity_id:n})}></ha-switch>
  </div>`}function Kr(e){let t=e.t,r=t.ui,s=e.state("irrigation_locked")?.state==="on",n=e.state("steering_mode")?.state,i=e.state("steering_status")?.state,a=Qt(e,"last_shot_planned"),o=e.num("flow_learned");return l`<section class="card wide">
    <h2>${t.steering}</h2>
    <div class="switches">
      ${Ge(e,"auto_irrigation",t.auto_irrigation)}
      ${Ge(e,"irrigation_enabled",t.irrigation_enabled,s?l`<span class="badge critical">${t.irrigation_locked}</span>`:c)}
    </div>
    <div class="readings steer">
      ${e.reading({key:"steering_mode",label:t.steering_mode,text:n?t.modes[n]??n:void 0})}
      ${e.reading({key:"steering_status",label:t.steering_status,text:i?t.steering_states[i]??i:void 0,status:i==="wilting"?"critical":i==="ok"?"ok":i?"warning":void 0})}
      ${te(e)}
      ${e.reading({key:"p3_dryback",label:t.p3_dryback,value:e.num("p3_dryback"),unit:"%",band:e.band("dryback_p3"),status:Q(e,"dryback_status"),missing:e.num("p3_dryback")===null?{title:r.missing_nights}:null})}
      ${ee(e)}
      ${ie(e)}
      ${e.reading({key:"last_shot_planned",label:t.last_shot_planned,text:a??void 0,missing:a?null:{title:r.planned_none}})}
      ${e.reading({key:"drain_last",label:t.drain_last,value:e.num("drain_last"),decimals:0,sub:e.num("drain_today_pct")!==null?`${t.drain_today} ${e.fmt("drain_today_pct",0)}`:void 0})}
      ${e.reading({key:"flow_learned",label:t.flow_learned,value:o,decimals:0,missing:o===null?{title:r.flow_unlearned,hint:r.flow_hint}:null})}
    </div>
  </section>`}function Zr(e){let t=e.grow.pots??[];return t.length<2?c:(nt>=t.length&&(nt=0),l`<div class="potsel" role="tablist" aria-label=${e.t.ui.pot}>
    ${t.map((r,s)=>l`<button role="tab" aria-selected=${s===nt}
      class=${s===nt?"on":""} @click=${()=>{nt=s,e.refresh()}}>${r.name}</button>`)}
  </div>`)}function qr(e){let t=e.grow.pots??[];if(t.length<2)return c;let r=e.t,s=(n,i=0,a="")=>n==null?"\u2013":`${e.number(n,i)}${a}`;return l`<table class="tbl">
    <thead><tr><th>${r.ui.pot}</th><th>${r.weight}</th><th>${r.dryback}</th><th>${r.runoff_today}</th><th>${r.ui.fc}</th></tr></thead>
    <tbody>${t.map(n=>l`<tr>
      <td>${n.name}</td><td>${s(n.weight,0," g")}</td><td>${s(n.dryback_pct,1," %")}</td>
      <td>${s(n.runoff_today_pct,1," %")}</td><td>${s(n.field_capacity,0," g")}</td></tr>`)}</tbody>
  </table>`}function Yr(e){let t=e.t.ui,r=e.grow.dryback_rates??{},s=["day","night","p0"].some(o=>r[o]!=null),n=e.points("dryback_rate"),i=Date.now(),a=(o,d)=>e.reading({label:d,value:r[o]??null,unit:"%/h",decimals:2,missing:r[o]==null?{title:t.missing_rates}:null});return l`<section class="card">
    <h2>${t.chart_rates}</h2>
    ${s?l`<div class="readings three">${a("day",t.rate_day)}${a("night",t.rate_night)}${a("p0",t.rate_p0)}</div>
      <p class="muted">${t.rates_hint}</p>`:l`<p class="empty">${t.missing_rates}</p>`}
    <h3>${t.chart_rate_24h}</h3>
    <pg-plot .series=${[{label:e.t.dryback,color:w.s1,points:n,kind:"step"}]}
      .start=${i-24*3600*1e3} .end=${i} .height=${150} unit="%/h" .decimals=${2} .lang=${e.lang}
      no-data=${e.has("dryback_rate")?t.missing_history:t.missing_sensor}></pg-plot>
  </section>`}function Ze(e){let t=e.t.ui,r=e.grow.pots??[],s=r.length>1?Math.min(nt,r.length-1):0,n=e.band("dryback_p3"),i=e.band("runoff_pct");return l`
    ${Kr(e)}
    <section class="card wide">
      <div class="cardhead"><h2>${t.chart_weight}</h2>${Zr(e)}</div>
      ${Pt(e,s,280,r.length>1)}
      ${qr(e)}
    </section>
    <section class="card">
      <h2>${t.chart_nights}</h2>
      ${n?l`<p class="muted">${v(t.target_band,{lo:e.number(n[0],0),hi:e.number(n[1],0),unit:"%"})}</p>`:c}
      ${Le(e)}
    </section>
    <section class="card">
      <h2>${t.chart_runoff_days}</h2>
      ${i?l`<p class="muted">${v(t.target_band,{lo:e.number(i[0],0),hi:e.number(i[1],0),unit:"%"})}</p>`:c}
      ${Ne(e)}
    </section>
    ${Yr(e)}`}function wt(e,t){let r=e.mix_items[t.key];return r?v(r,t.params??{}):t.text}var Nt=class extends z{constructor(){super(...arguments);this.entryId="";this.lang="en";this.initial=null;this._result=null;this._busy=!1;this._error=""}createRenderRoot(){return this}_n(r,s=1){return r==null?"\u2013":r.toLocaleString(this.lang,{maximumFractionDigits:s})}async _calc(r){r.preventDefault();let s=r.target,n=(new FormData(s).get("volume_l")??"").toString().replace(",","."),i=parseFloat(n);if(!(!isFinite(i)||i<=0)){this._busy=!0,this._error="";try{let a=await this.hass.callWS({type:"call_service",domain:"precision_grow",service:"calculate_mix",service_data:{entry_id:this.entryId,volume_l:i},return_response:!0});this._result=a.response}catch(a){this._error=a?.message??String(a)}finally{this._busy=!1}}}render(){let r=this.t,s=this._result??this.initial;if(!s)return l`<p class="muted">${r.no_data}</p>`;let n=s.target_reason?r.mix_reasons[s.target_reason]??s.target_reason:"";return l`
      <form @submit=${this._calc}>
        <label>${r.mix_volume}<input name="volume_l" inputmode="decimal" required
          pattern="[0-9]+([.,][0-9]+)?" .value=${String(this.initial?.volume_l??"")}></label>
        <button type="submit" ?disabled=${this._busy}>${r.mix_calculate}</button>
      </form>
      ${this._error?l`<div class="alert critical">${this._error}</div>`:c}
      <div class="kv">
        <span>${r.mix_stage}</span><b>${r.mix_stages[s.stage]??s.stage} · ${s.dose_pct} %</b>
        <span>${r.target_ec}</span><b>${this._n(s.target_ec,2)} mS/cm${n?` (${n})`:""}</b>
        <span>${r.mix_volume}</span><b>${this._n(s.volume_l)} L</b>
      </div>
      <div class="tiles">
        <div class="tile static"><span class="tlabel">CalMag</span><span class="tval">${this._n(s.calmag_ml)} mL</span></div>
        <div class="tile static"><span class="tlabel">Micro</span><span class="tval">${this._n(s.micro_ml)} mL</span></div>
        <div class="tile static"><span class="tlabel">Bloom</span><span class="tval">${this._n(s.bloom_ml)} mL</span></div>
        <div class="tile static"><span class="tlabel">${r.mix_expected_ec}</span>
          <span class="tval">${this._n(s.expected_ec,2)}</span>
          <span class="tsub">${r.mix_estimate} (${this._n(s.ec_per_mlpl,2)} mS/mL/L)</span></div>
      </div>
      ${s.warnings.map(i=>l`<div class="alert warning">${wt(r,i)}</div>`)}
      <h3>${r.mix_order}</h3>
      <ol>${s.order.map(i=>l`<li>${wt(r,i)}</li>`)}</ol>
      ${s.notes.map(i=>l`<p class="muted">${wt(r,i)}</p>`)}`}};Nt.properties={hass:{attribute:!1},t:{attribute:!1},entryId:{type:String,attribute:"entry-id"},initial:{attribute:!1},lang:{type:String},_result:{state:!0},_busy:{state:!0},_error:{state:!0}};customElements.get("pg-mix-calculator")||customElements.define("pg-mix-calculator",Nt);var qe={ec:168,ph:168},Jr={running:"warning",complete:"optimal",saucer_full:"warning",locked:"critical",lights_off:"warning",max_shots:"warning"};function Xr(e){let t=e.t,r=e.state("mix_micro_ml");if(!r)return c;let s=r.attributes,n=e.state("mix_target_ec"),i=e.state("mix_expected_ec"),a=d=>e.num(d)??0,o=s.stage?{stage:s.stage,volume_l:s.volume_l,volume_source:s.volume_source,target_ec:a("mix_target_ec"),target_reason:n?.attributes.reason,expected_ec:a("mix_expected_ec"),dose_pct:s.dose_pct,micro_ml:a("mix_micro_ml"),bloom_ml:a("mix_bloom_ml"),calmag_ml:a("mix_calmag_ml"),ec_per_mlpl:i?.attributes.ec_per_mlpl,order:s.order??[],warnings:s.warnings??[],notes:s.notes??[]}:null;return l`<div class="card">
    <h2>${t.mix_title}</h2>
    <pg-mix-calculator .hass=${e.hass} .t=${t} entry-id=${e.grow.entry_id} lang=${e.lang}
      .initial=${o}></pg-mix-calculator>
    <h3>${t.mix_water}</h3>
    <div class="fields">
      ${C(e,"tap_water_ec",t.tap_ec)}
      ${C(e,"tap_hardness_dh",t.tap_hardness,{hint:t.tap_hardness_hint})}
      ${C(e,"final_flush_days",t.final_flush_days)}
    </div>
  </div>`}function Qr(e){let t=e.t,r=e.state("flush_status");if(!r)return c;let s=r.attributes,n=!!s.active,i=s.recipe??{},a=e.state("flush_recommended")?.state==="on",o=e.state("flush_recommended")?.attributes.reason,d=s.runoff_ml??[];return l`<div class="card">
    <h2>${t.flush_title}</h2>
    ${a?l`<div class="alert critical">${t.flush_recommended}: ${t.flush_reasons[o]??o}</div>`:c}
    <div class="tiles">
      ${e.tile("flush_status",t.flush_status,{value:t.flush_states[r.state]??r.state,status:Jr[r.state]})}
      ${n||d.length?l`<div class="tile static"><span class="tlabel">${t.flush_runoff}</span>
        <span class="tval small">${d.map(u=>e.number(u??0,0)).join(" / ")} mL</span>
        <span class="tsub">${t.target} ${e.number(s.target_ml??0,0)} mL · ${s.shots??0} ${t.flush_shots}</span></div>`:c}
    </div>
    <div class="actions">
      ${n?E(e,"stop_flush",t.flush_stop):E(e,"start_flush",t.flush_start,t.flush_start_q)}
    </div>
    ${i.target_ec!=null?l`
      <h3>${t.flush_recipe}</h3>
      <div class="kv">
        <span>${t.target_ec}</span><b>${e.number(i.target_ec,2)} mS/cm (${t.feed} ${i.feed_ec!=null?e.number(i.feed_ec,2):"\u2013"} − ${e.number(.5,1)})</b>
        <span>pH</span><b>${i.ph_band?.[0]}–${i.ph_band?.[1]}</b>
        <span>${t.flush_runoff_target}</span><b>${i.runoff_target_pct} % = ${e.number(i.runoff_target_ml??0,0)} mL</b>
        ${i.mix?l`<span>${e.number(i.mix.volume_l,1)} L</span>
          <b>CalMag ${e.number(i.mix.calmag_ml)} · Micro ${e.number(i.mix.micro_ml)} · Bloom ${e.number(i.mix.bloom_ml)} mL</b>`:c}
      </div>
      ${(i.notes??[]).map(u=>l`<p class="muted">${wt(t,u)}</p>`)}`:c}
    <div class="fields">${C(e,"saucer_volume_ml",t.saucer_volume)}</div>
  </div>`}function Ye(e){let t=e.t,r=[{label:t.ec,unit:"mS/cm",color:w.s1,points:e.points("ec"),decimals:2},{label:t.ph,unit:"",color:w.s2,points:e.points("ph"),decimals:2}],[s,n]=st(r,168);return l`
    <div class="card">
      <h2>${t.feed}</h2>
      <div class="tiles">
        ${e.tile("ec",t.ec,{decimals:2})}
        ${e.tile("ph",t.ph,{decimals:2})}
      </div>
      <h3>${t.chart_feed}</h3>
      <pg-chart .series=${r} .start=${s} .end=${n} .lang=${e.lang} no-data=${t.no_data}></pg-chart>
    </div>

    ${Xr(e)}
    ${Qr(e)}`}var Je={energy_cost_eur:720};function ts(e){let t=e.state("energy_total_kwh")?.attributes??{},r=Object.entries(t).filter(([n,i])=>n.includes(".")&&typeof i=="number").map(([n,i])=>({id:n,name:e.hass.states[n]?.attributes.friendly_name??n,kwh:i})).sort((n,i)=>i.kwh-n.kwh);if(!r.length)return l`<p class="muted">${e.t.no_data}</p>`;let s=r[0].kwh||1;return l`<div class="bars">
    ${r.map(n=>l`
      <button class="bar" @click=${()=>e.moreInfo(n.id)}>
        <span class="bname">${n.name}</span>
        <span class="btrack"><span style="width:${n.kwh/s*100}%"></span></span>
        <span class="bval">${e.number(n.kwh,2)} kWh</span>
      </button>`)}
  </div>`}function es(e){let t=e.state("extra_costs_total")?.attributes.entries??[];return t.length?l`<h3>${e.t.recent_costs}</h3>
    <ul class="list">
      ${[...t].reverse().slice(0,8).map(r=>l`
        <li><span>${e.date(r.date)}</span><span class="grow">${r.note||"\u2013"}</span>
          <span>${e.number(r.amount,2)} €</span></li>`)}
    </ul>`:c}function rs(e){let t=e.state("cost_per_gram")?.attributes??{};return t.dry_g==null?c:l`<div class="tiles">
    <div class="tile static"><span class="tlabel">${e.t.wet_g}</span><span class="tval">${e.number(t.wet_g,0)} g</span></div>
    <div class="tile static"><span class="tlabel">${e.t.dry_g}</span><span class="tval">${e.number(t.dry_g,0)} g</span></div>
    ${t.drying_loss_pct!=null?l`<div class="tile static"><span class="tlabel">${e.t.drying_loss}</span>
      <span class="tval">${e.number(t.drying_loss_pct,1)} %</span></div>`:c}
  </div>`}function Xe(e){let t=e.t,r=[{label:t.cost_total,unit:"\u20AC",color:w.s4,points:e.points("energy_cost_eur"),decimals:2}],[s,n]=st(r,720),i=X(async o=>{let d=q(o),u=N(d.amount);return u===void 0?!1:e.service("add_extra_cost",{amount:u,note:d.note??""})}),a=X(async o=>{let d=q(o),u=N(d.wet_g),h=N(d.dry_g);return u===void 0||h===void 0?!1:e.service("set_harvest",{wet_g:u,dry_g:h,extra_cost:N(d.extra_cost)??0})});return l`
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
      <pg-chart .series=${r} .start=${s} .end=${n} .lang=${e.lang} no-data=${t.no_data}></pg-chart>
    </div>

    <div class="card">
      <h2>${t.kwh_per_device}</h2>
      ${ts(e)}
    </div>

    <div class="card">
      <h2>${t.log_cost}</h2>
      <form @submit=${i}>
        <label>${t.amount}<input name="amount" inputmode="decimal" required pattern="-?[0-9]+([.,][0-9]+)?"></label>
        <label class="wide">${t.note}<input name="note" maxlength="200"></label>
        <button type="submit">${t.save}</button>
      </form>
      ${es(e)}
    </div>

    <div class="card">
      <h2>${t.harvest}</h2>
      ${rs(e)}
      <form @submit=${a}>
        <label>${t.wet_g}<input name="wet_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.dry_g}<input name="dry_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.extra_cost}<input name="extra_cost" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
        <button type="submit">${t.save}</button>
      </form>
    </div>`}var Qe=Je;function tr(e){let t=e.t.ui;return l`
    <section class="card wide soon">
      <h2>${t.report_title}</h2>
      <p class="muted">${t.report_soon}</p>
    </section>
    ${Xe(e)}`}var rr={ec:336,ph:336,substrate_ec_estimate:336},er=24*3600*1e3,ss={keep_ec:"ok",increase_ec:"warning",reduce_ec:"warning",flush:"critical",check_roots:"critical"};function sr(e){let t=Date.now(),r=e.grow.history?.runoff_log??[],s=r.length?Date.parse(r[0].ts):t;return[Math.min(t-14*er,s-er/2),t]}function nr(e,t,r){let s=(e.grow.history?.tank_log??[]).filter(n=>n[t]!=null);if(s.length){let n=s.map(i=>[Date.parse(i.ts),i[t]]);return n.push([Date.now(),n[n.length-1][1]]),{label:r,color:w.s1,points:n,kind:"step"}}return{label:r,color:w.s1,points:e.points(t),kind:"step"}}function ir(e,t){let r=e.grow.history?.runoff_log??[],s=new Map;for(let n of r){if(n[t]==null)continue;let i=s.get(n.pot)??{name:n.pot_name,pts:[]};i.pts.push([Date.parse(n.ts),n[t]]),s.set(n.pot,i)}return[...s.entries()].sort((n,i)=>n[0]-i[0]).map(([n,i])=>({label:v(e.t.ui.runoff_pot,{pot:i.name}),color:Jt[(n-1)%Jt.length],points:i.pts,kind:"dots"}))}function ns(e){let t=e.t.ui,[r,s]=sr(e),n=ir(e,"runoff_ec");if(!n.length)return l`<p class="empty">${t.missing_runoff_chart}</p>`;let i=[nr(e,"ec",t.feed_ec),...n,{label:t.substrate_est,color:w.s6,points:e.points("substrate_ec_estimate"),kind:"step",dashed:!0}],a=e.state("substrate_ec_estimate")?.attributes.athena_reference_band,o=Array.isArray(a)?[{label:`${t.substrate_est} ${e.t.target}`,points:[[r,a[0],a[1]],[s,a[0],a[1]]]}]:[];return l`<pg-plot .series=${i} .areas=${o} .start=${r} .end=${s} days
    .height=${220} unit="mS/cm" .decimals=${2} .lang=${e.lang}></pg-plot>`}function is(e){let t=e.t.ui,[r,s]=sr(e),n=ir(e,"runoff_ph");if(!n.length)return l`<p class="empty">${t.missing_runoff_chart}</p>`;let i=e.state("runoff_ph_delta")?.attributes.runoff_ph_target,a=Array.isArray(i)?[{label:e.t.target,points:[[r,i[0],i[1]],[s,i[0],i[1]]]}]:[];return l`<pg-plot .series=${[nr(e,"ph",t.feed_ph),...n]} .areas=${a}
    .start=${r} .end=${s} days .height=${200} unit="" .decimals=${2} .lang=${e.lang}></pg-plot>`}function as(e){let t=e.t,r=e.state("nutrient_recommendation"),s=r?.attributes??{};if(!r||s.runoff_ec==null)return l`<p class="empty">${t.ui.missing_runoff_log}. ${t.ui.todo_runoff_why}</p>`;let n=r.state;return l`
    <div class="readings">
      ${e.reading({key:"nutrient_recommendation",label:t.recommendation,text:t.recommendations[n]??n,status:ss[n],sub:e.date(s.ts)})}
      ${e.reading({label:t.runoff_ec,value:s.runoff_ec,decimals:2,unit:"",sub:`${t.target_ec} ${e.number(s.target_ec,2)}`})}
      ${e.reading({label:t.runoff_ph,value:s.runoff_ph,decimals:2,unit:"",sub:`${t.trend}: ${t.trends[s.ph_trend]??s.ph_trend??"\u2013"}`})}
      ${e.reading({label:t.ec_vs_feed,text:t.trends[s.ec_trend]??s.ec_trend??"\u2013"})}
    </div>
    ${s.note?l`<p class="muted">${t.note}: ${s.note}</p>`:c}`}function os(e){let t=e.t,r=e.grow.pots??[],s=X(async n=>{let i=q(n),a=N(i.runoff_ec),o=N(i.runoff_ph);if(a===void 0||o===void 0)return!1;let d={runoff_ec:a,runoff_ph:o,note:i.note??""},u=N(i.volume_ml),h=N(i.ppm);return u!==void 0&&(d.volume_ml=u),h!==void 0&&(d.ppm=h),i.pot&&(d.pot=Number(i.pot)),d.fresh=n.querySelector("input[name=fresh]")?.checked??!1,e.service("log_runoff",d)});return l`<form @submit=${s}>
    ${r.length>1?l`<label>${t.ui.pot}<select class="input" name="pot">
      ${r.map(n=>l`<option value=${n.index}>${n.name}</option>`)}</select></label>`:c}
    <label>${t.runoff_ec}<input name="runoff_ec" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
    <label>${t.runoff_ph}<input name="runoff_ph" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
    <label>${t.volume_ml}<input name="volume_ml" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
    <label>${t.ppm}<input name="ppm" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
    <label class="check wide"><input type="checkbox" name="fresh" value="1"> ${t.ui.fresh}</label>
    <label class="wide">${t.note}<input name="note" maxlength="200"></label>
    <button type="submit">${t.save}</button>
  </form>`}function ar(e){let t=e.t,r=t.ui,s=e.state("ec_ratio")?.attributes.target_band,n=e.state("steering_bias")?.state,i=e.state("rootzone_recommendation")?.state,a=e.num("days_without_runoff"),o=e.num("ec_ratio");return l`
    <section class="readings wide">
      ${re(e)}
      ${e.reading({key:"ec_ratio",label:r.ec_ratio,value:o,decimals:2,unit:"",band:Array.isArray(s)?[s[0],s[1]]:null,missing:o===null?{title:r.missing_runoff_log,hint:r.missing_runoff_log_hint}:null})}
      ${e.reading({key:"runoff_ph_delta",label:r.ph_delta,value:e.num("runoff_ph_delta"),decimals:2,unit:"",status:e.state("runoff_ph_status")?.state==="too_wet"?"warning":void 0,missing:e.num("runoff_ph_delta")===null?{title:r.missing_runoff_log,hint:r.missing_runoff_log_hint}:null})}
      ${e.reading({key:"days_without_runoff",label:r.days_no_runoff,value:a,decimals:0,unit:"",status:a!==null&&a>=2?"warning":void 0})}
      ${e.reading({key:"steering_bias",label:r.bias,text:n?n==="neutral"?r.neutral:t.modes[n]??n:void 0})}
      ${e.reading({key:"rootzone_recommendation",label:r.rz_rec,text:i?r.rz_recs[i]??i:void 0,status:i==="flush"||i==="root_zone_wet"?"warning":void 0})}
    </section>
    <section class="card wide">
      <h2>${r.chart_ec}</h2>
      ${ns(e)}
    </section>
    <section class="card">
      <h2>${r.chart_ph}</h2>
      ${is(e)}
    </section>
    <section class="card">
      <h2>${t.last_runoff}</h2>
      ${as(e)}
    </section>
    <section class="card wide" id="log-runoff">
      <h2>${t.log_runoff}</h2>
      ${os(e)}
    </section>`}function it(e,t,r=0){let s=e.grow.sources?.[t],n=s?e.hass.states[s]:void 0;if(!n)return"\u2013";let i=parseFloat(n.state);if(!isFinite(i))return n.state;let a=n.attributes.unit_of_measurement??"";return`${e.number(i,r)} ${a}`.trim()}function Ht(e,t,r,s=0){let n=e.grow.calibration?.[t];return n==null?"\u2013":`${e.number(n,s)} ${r}`}function ls(e){let t=e.t;return l`<div class="card">
    <h2>${t.settings_light}</h2>
    <div class="fields">
      ${Ae(e,"lights_on",t.lights_on)}
      ${C(e,"photoperiod_hours",t.photoperiod)}
      ${C(e,"flower_photoperiod",t.flower_photoperiod)}
    </div>
    <h3>${t.ppfd_calibration}</h3>
    <p class="muted">${t.ppfd_hint}</p>
    <div class="fields">
      ${C(e,"ppfd_at_full",t.ppfd_at_full)}
      ${C(e,"ppfd_ref_distance",t.ppfd_ref_distance)}
      ${C(e,"light_distance",t.light_distance)}
      ${C(e,"ppfd_manual",t.ppfd_manual)}
    </div>
  </div>`}function ds(e){let t=e.t,r=e.state("flower_switch_due")?.state==="on";return l`<div class="card">
    <h2>${t.settings_phase}</h2>
    ${ze(e,"phase_select",t.phase,t.phases,t.confirm_phase)}
    <div class="actions">${E(e,"advance_phase",t.advance_phase,t.confirm_advance)}</div>
    <h3>${t.flower_switch}</h3>
    ${r?l`<div class="alert info">${t.flower_switch_due}</div>`:c}
    <div class="actions">
      ${E(e,"confirm_flower",t.confirm_flower,t.confirm_flower_q)}
      ${E(e,"postpone_flower",t.postpone_flower)}
    </div>
    <div class="fields">${C(e,"flower_postpone_days",t.postpone_days)}</div>
  </div>`}function cs(e){let t=e.t,r=!!e.grow.sources?.sensor_reservoir,s=!!e.grow.sources?.sensor_weight;return l`<div class="card">
    <h2>${t.settings_calibration}</h2>
    ${r?l`
      <h3>${t.cal_reservoir}</h3>
      <p class="muted">${t.cal_res_hint}</p>
      <div class="kv">
        <span>${t.measured_now}</span><b>${it(e,"sensor_reservoir")}</b>
        <span>${t.stored} ${t.res_empty}</span><b>${Ht(e,"res_dist_empty","mm")}</b>
        <span>${t.stored} ${t.res_full}</span><b>${Ht(e,"res_dist_full","mm")}</b>
      </div>
      <div class="actions">
        ${E(e,"cal_res_empty",t.res_empty,`${t.res_empty}: ${it(e,"sensor_reservoir")}?`)}
        ${E(e,"cal_res_full",t.res_full,`${t.res_full}: ${it(e,"sensor_reservoir")}?`)}
      </div>`:c}
    ${s?l`
      <h3>${t.cal_pot}</h3>
      <p class="muted">${t.cal_pot_hint}</p>
      <div class="kv">
        <span>${t.measured_now}</span><b>${it(e,"sensor_weight")}</b>
        <span>${t.stored} ${t.cal_fc}</span><b>${Ht(e,"field_capacity","g")}</b>
        <span>${t.stored} ${t.cal_dry}</span><b>${Ht(e,"dry_weight","g")}</b>
      </div>
      <div class="actions">
        ${E(e,"cal_fc",t.cal_fc,`${t.cal_fc}: ${it(e,"sensor_weight")}?`)}
        ${E(e,"cal_dry",t.cal_dry,`${t.cal_dry}: ${it(e,"sensor_weight")}?`)}
        ${E(e,"reset_dryback",t.reset_dryback,`${t.reset_dryback}?`)}
      </div>`:c}
    <div class="fields">${C(e,"leaf_offset",t.leaf_offset,{hint:t.leaf_hint})}</div>
  </div>`}function us(e){let t=e.t;return l`<div class="card">
    <h2>${t.settings_safety}</h2>
    <p class="muted">${t.safety_hint}</p>
    <div class="fields">
      ${C(e,"max_shot_seconds",t.max_shot_seconds)}
      ${C(e,"max_shots_per_day",t.max_shots_per_day)}
      ${C(e,"max_daily_runtime_min",t.max_daily_runtime)}
      ${C(e,"max_saturation_pct",t.max_saturation)}
      ${C(e,"dripper_flow_ml_min",t.dripper_flow,{hint:t.dripper_flow_hint})}
    </div>
  </div>`}function ps(e){let t=e.t;return l`<div class="card">
    <h2>${t.settings_grow}</h2>
    <div class="fields">
      ${C(e,"container_size_ml",t.container_size)}
      ${C(e,"tank_volume_l",t.tank_volume)}
      ${C(e,"power_price",t.power_price)}
    </div>
  </div>`}function hs(e){let t=e.t,r=!!e.grow.sources?.device_pump,s=e.state("test_status");return l`<div class="card">
    <h2>${t.settings_tools}</h2>
    ${s&&s.state!=="unknown"?l`<div class="kv">
      <span>${t.test_result}</span><b>${s.state}</b></div>`:c}
    <div class="actions">
      ${E(e,"test_setup",t.test_setup,t.confirm_test_setup)}
      ${E(e,"test_pump",t.test_pump,t.confirm_test_pump,!r)}
      ${r?c:l`<span class="muted">${t.no_pump}</span>`}
    </div>
    <div class="actions">
      ${E(e,"export_csv",t.export_csv)}
      ${E(e,"mute_alerts",t.mute_alerts)}
    </div>
    <div class="actions isolated">
      ${E(e,"archive_grow",t.archive_grow,t.confirm_archive)}
    </div>
  </div>`}function or(e){return l`${ls(e)}${ds(e)}${cs(e)}${us(e)}${ps(e)}${hs(e)}`}var ms=300*1e3,lr="precision_grow_panel_grow",dr="precision_grow_panel_tab",ae=["overview","irrigation","rootzone","climate","nutrients","log","reports","settings"],gs={overview:()=>Oe,irrigation:e=>Ke({grow:e}),rootzone:()=>rr,climate:()=>Ue,nutrients:()=>qe,log:()=>null,reports:()=>Qe,settings:()=>null},fs={energy:"reports"};function _s(){let e=localStorage.getItem(dr)??"",t=fs[e]??e;return ae.includes(t)?t:"overview"}var kt=class extends z{constructor(){super();this.narrow=!1;this._grows=null;this._selected=localStorage.getItem(lr);this._tab=_s();this._error=null;this._history={};this.addEventListener("pg-tab",r=>{let s=r.detail?.tab;ae.includes(s)&&(this._setTab(s),this.renderRoot.querySelector(".content")?.scrollIntoView?.({block:"start"}))})}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>this._refresh(),ms)}disconnectedCallback(){super.disconnectedCallback(),this._timer&&window.clearInterval(this._timer)}firstUpdated(){this._refresh()}updated(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode)}get _t(){return Me(this.hass?.locale?.language??this.hass?.language)}get _grow(){if(this._grows?.length)return this._grows.find(r=>r.entry_id===this._selected)??this._grows[0]}async _refresh(){if(this.hass){try{let r=await this.hass.callWS({type:"precision_grow/grows"});this._grows=r.grows,this._error=null}catch(r){this._error=`${this._t.error}: ${r?.message??r}`;return}await this._loadHistory()}}async _loadHistory(){let r=this._grow,s=r?gs[this._tab](r):null;if(!r||!s)return;let n=new Map;for(let[a,o]of Object.entries(s)){let d=r.entities[a];d&&n.set(o,[...n.get(o)??[],d])}if(!n.size){this._history={};return}let i=Date.now();try{let a=await Promise.all([...n.entries()].map(([o,d])=>this.hass.callWS({type:"history/history_during_period",start_time:new Date(i-o*3600*1e3).toISOString(),end_time:new Date(i).toISOString(),entity_ids:d,minimal_response:!0,no_attributes:!0,significant_changes_only:!1})));this._history=Object.assign({},...a)}catch{this._history={}}}_select(r){this._selected=r.target.value,localStorage.setItem(lr,this._selected),this._refresh()}_setTab(r){r!==this._tab&&(this._tab=r,localStorage.setItem(dr,r),this._history={},this._refresh())}_toolbar(r){let s=this._t;return l`
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <div class="title">Precision Grow</div>
        ${this._grows&&this._grows.length>1?l`<select class="growsel" @change=${this._select} aria-label="Grow">
              ${this._grows.map(n=>l`<option value=${n.entry_id}
                ?selected=${n.entry_id===r?.entry_id}>${n.title}</option>`)}
            </select>`:r?l`<div class="growname">${r.title}</div>`:c}
      </div>
      ${r?l`<nav class="tabs" role="tablist">
        ${ae.map(n=>l`<button role="tab" aria-selected=${n===this._tab}
          class=${n===this._tab?"active":""} @click=${()=>this._setTab(n)}>${s.tabs[n]}</button>`)}
      </nav>`:c}`}_status(r){let s=this._t,n=s.ui,i=r.grow,a=r.num("week_in_phase"),o=r.num("day_in_phase"),d=r.num("day_total"),u=r.state("steering_mode")?.state,h=r.state("p_phase")?.state??i.history?.day?.phase??null,p=r.state("auto_irrigation"),g=r.state("irrigation_locked")?.state==="on",_=r.state("alert_level"),x=_?.attributes.count??0,T=[a!==null?v(n.week,{n:a}):"",o!==null?v(n.day_n,{n:o}):""].filter(Boolean).join(", ");return l`<section class="status wide" style="--phase:${Lt[i.phase]??"var(--divider-color)"}">
      <div class="srow">
        <div class="sphase">
          <span class="pname">${s.phases[i.phase]??i.phase}</span>
          ${T?l`<span class="pweek">${T}</span>`:c}
          ${d!==null?l`<span class="pday">${v(n.grow_day,{n:d})}</span>`:c}
        </div>
        <div class="chips">
          ${u?l`<button class="chip" @click=${()=>r.moreInfo("steering_mode")}>${s.modes[u]??u}</button>`:c}
          ${h?l`<button class="chip" title=${n.p_desc[h]??""} @click=${()=>r.moreInfo("p_phase")}>${s.p_phase} ${h}</button>`:c}
          ${p?l`<button class="chip ${g?"critical":p.state==="on"?"on":""}"
            @click=${()=>r.goTab("irrigation")}><span class="led"></span>${g?n.locked:p.state==="on"?n.auto_on:n.auto_off}</button>`:c}
          ${_?l`<button class="chip ${_.state}" @click=${()=>r.moreInfo("alert_level")}>
            ${x?`${s.alerts}: ${x}`:s.no_alerts}</button>`:c}
        </div>
      </div>
      ${this._dayStrip(r)}
    </section>`}_dayStrip(r){let s=this._t.ui,n=Date.now(),i=bt(r.grow.history?.day,n);if(!i)return c;let a=i.off-i.on,o=g=>Math.min(100,Math.max(0,(g-i.on)/a*100)),d=g=>new Date(g).toLocaleTimeString(r.lang,{hour:"2-digit",minute:"2-digit"}),u=n>=i.off||n<i.on,h=r.grow.history?.day?.planned_last_shot_at,p=h?Date.parse(h):NaN;return l`<div class="daystrip ${u?"night":""}">
      <div class="dbar">
        ${i.phases.map(g=>{let _=!u&&n>=g.start&&n<g.end;return l`<div class="pseg ${g.end>=i.off?"last":""} ${_?"cur":""} ${g.future&&!u?"future":""} ${g.end<=n||u?"past":""}"
            style="left:${o(g.start)}%;width:calc(${o(g.end)-o(g.start)}% - ${g.end<i.off?2:0}px)" title=${`${g.phase}: ${s.p_desc[g.phase]}`}>
            <span>${g.phase}</span></div>`})}
        ${u?c:l`<div class="now" style="left:${o(n)}%"><span>${s.now}</span></div>`}
      </div>
      <div class="times">
        <span>${s.lights_on} ${d(i.on)}</span>
        ${isNaN(p)?c:l`<span class="mid">${s.last_shot} ${d(p)}</span>`}
        <span>${u?`${s.night} \xB7 `:""}${s.lights_off} ${d(i.off)}</span>
      </div>
    </div>`}_body(r){switch(this._tab){case"irrigation":return Ze(r);case"rootzone":return ar(r);case"climate":return We(r);case"nutrients":return Ye(r);case"log":return je(r);case"reports":return tr(r);case"settings":return or(r);default:return Be(r)}}render(){let r=this._t;if(this._error)return l`${this._toolbar(void 0)}<div class="msg">${this._error}</div>`;if(this._grows===null)return l`${this._toolbar(void 0)}<div class="msg">${r.loading}</div>`;let s=this._grow;if(!s)return l`${this._toolbar(void 0)}<div class="msg">${r.no_grow}</div>`;let n=new Mt(this.hass,s,r,this._history,this);return l`${this._toolbar(s)}
      <div class="content">
        ${this._tab==="overview"||this._tab==="irrigation"?this._status(n):c}
        ${this._body(n)}
      </div>`}};kt.properties={hass:{attribute:!1},narrow:{type:Boolean},_grows:{state:!0},_selected:{state:!0},_tab:{state:!0},_error:{state:!0},_history:{state:!0}},kt.styles=D`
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
