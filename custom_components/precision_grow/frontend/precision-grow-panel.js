var Ft=globalThis,It=Ft.ShadowRoot&&(Ft.ShadyCSS===void 0||Ft.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,re=Symbol(),Ne=new WeakMap,bt=class{constructor(e,n,r){if(this._$cssResult$=!0,r!==re)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=n}get styleSheet(){let e=this.o,n=this.t;if(It&&e===void 0){let r=n!==void 0&&n.length===1;r&&(e=Ne.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&Ne.set(n,e))}return e}toString(){return this.cssText}},He=t=>new bt(typeof t=="string"?t:t+"",void 0,re),I=(t,...e)=>{let n=t.length===1?t[0]:e.reduce((r,s,i)=>r+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new bt(n,t,re)},Be=(t,e)=>{if(It)t.adoptedStyleSheets=e.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(let n of e){let r=document.createElement("style"),s=Ft.litNonce;s!==void 0&&r.setAttribute("nonce",s),r.textContent=n.cssText,t.appendChild(r)}},se=It?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let n="";for(let r of e.cssRules)n+=r.cssText;return He(n)})(t):t;var{is:tr,defineProperty:er,getOwnPropertyDescriptor:nr,getOwnPropertyNames:rr,getOwnPropertySymbols:sr,getPrototypeOf:ir}=Object,Ot=globalThis,Fe=Ot.trustedTypes,ar=Fe?Fe.emptyScript:"",or=Ot.reactiveElementPolyfillSupport,yt=(t,e)=>t,ie={toAttribute(t,e){switch(e){case Boolean:t=t?ar:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let n=t;switch(e){case Boolean:n=t!==null;break;case Number:n=t===null?null:Number(t);break;case Object:case Array:try{n=JSON.parse(t)}catch{n=null}}return n}},Oe=(t,e)=>!tr(t,e),Ie={attribute:!0,type:String,converter:ie,reflect:!1,useDefault:!1,hasChanged:Oe};Symbol.metadata??=Symbol("metadata"),Ot.litPropertyMetadata??=new WeakMap;var V=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,n=Ie){if(n.state&&(n.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((n=Object.create(n)).wrapped=!0),this.elementProperties.set(e,n),!n.noAccessor){let r=Symbol(),s=this.getPropertyDescriptor(e,r,n);s!==void 0&&er(this.prototype,e,s)}}static getPropertyDescriptor(e,n,r){let{get:s,set:i}=nr(this.prototype,e)??{get(){return this[n]},set(a){this[n]=a}};return{get:s,set(a){let l=s?.call(this);i?.call(this,a),this.requestUpdate(e,l,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ie}static _$Ei(){if(this.hasOwnProperty(yt("elementProperties")))return;let e=ir(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(yt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(yt("properties"))){let n=this.properties,r=[...rr(n),...sr(n)];for(let s of r)this.createProperty(s,n[s])}let e=this[Symbol.metadata];if(e!==null){let n=litPropertyMetadata.get(e);if(n!==void 0)for(let[r,s]of n)this.elementProperties.set(r,s)}this._$Eh=new Map;for(let[n,r]of this.elementProperties){let s=this._$Eu(n,r);s!==void 0&&this._$Eh.set(s,n)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let n=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let s of r)n.unshift(se(s))}else e!==void 0&&n.push(se(e));return n}static _$Eu(e,n){let r=n.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,n=this.constructor.elementProperties;for(let r of n.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Be(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,n,r){this._$AK(e,r)}_$ET(e,n){let r=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,r);if(s!==void 0&&r.reflect===!0){let i=(r.converter?.toAttribute!==void 0?r.converter:ie).toAttribute(n,r.type);this._$Em=e,i==null?this.removeAttribute(s):this.setAttribute(s,i),this._$Em=null}}_$AK(e,n){let r=this.constructor,s=r._$Eh.get(e);if(s!==void 0&&this._$Em!==s){let i=r.getPropertyOptions(s),a=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:ie;this._$Em=s;let l=a.fromAttribute(n,i.type);this[s]=l??this._$Ej?.get(s)??l,this._$Em=null}}requestUpdate(e,n,r,s=!1,i){if(e!==void 0){let a=this.constructor;if(s===!1&&(i=this[e]),r??=a.getPropertyOptions(e),!((r.hasChanged??Oe)(i,n)||r.useDefault&&r.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,r))))return;this.C(e,n,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,n,{useDefault:r,reflect:s,wrapped:i},a){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??n??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(n=void 0),this._$AL.set(e,n)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(n){Promise.reject(n)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,i]of this._$Ep)this[s]=i;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[s,i]of r){let{wrapped:a}=i,l=this[s];a!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,i,l)}}let e=!1,n=this._$AL;try{e=this.shouldUpdate(n),e?(this.willUpdate(n),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(n)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(n)}willUpdate(e){}_$AE(e){this._$EO?.forEach(n=>n.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(n=>this._$ET(n,this[n])),this._$EM()}updated(e){}firstUpdated(e){}};V.elementStyles=[],V.shadowRootOptions={mode:"open"},V[yt("elementProperties")]=new Map,V[yt("finalized")]=new Map,or?.({ReactiveElement:V}),(Ot.reactiveElementVersions??=[]).push("2.1.2");var oe=globalThis,We=t=>t,Wt=oe.trustedTypes,Ue=Wt?Wt.createPolicy("lit-html",{createHTML:t=>t}):void 0,le="$lit$",G=`lit$${Math.random().toFixed(9).slice(2)}$`,ue="?"+G,lr=`<${ue}>`,Q=document,wt=()=>Q.createComment(""),$t=t=>t===null||typeof t!="object"&&typeof t!="function",de=Array.isArray,qe=t=>de(t)||typeof t?.[Symbol.iterator]=="function",ae=`[ 	
\f\r]`,vt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ve=/-->/g,Ge=/>/g,X=RegExp(`>|${ae}(?:([^\\s"'>=/]+)(${ae}*=${ae}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ze=/'/g,je=/"/g,Ye=/^(?:script|style|textarea|title)$/i,ce=t=>(e,...n)=>({_$litType$:t,strings:e,values:n}),u=ce(1),T=ce(2),As=ce(3),tt=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Ke=new WeakMap,J=Q.createTreeWalker(Q,129);function Xe(t,e){if(!de(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ue!==void 0?Ue.createHTML(e):e}var Je=(t,e)=>{let n=t.length-1,r=[],s,i=e===2?"<svg>":e===3?"<math>":"",a=vt;for(let l=0;l<n;l++){let o=t[l],d,c,h=-1,m=0;for(;m<o.length&&(a.lastIndex=m,c=a.exec(o),c!==null);)m=a.lastIndex,a===vt?c[1]==="!--"?a=Ve:c[1]!==void 0?a=Ge:c[2]!==void 0?(Ye.test(c[2])&&(s=RegExp("</"+c[2],"g")),a=X):c[3]!==void 0&&(a=X):a===X?c[0]===">"?(a=s??vt,h=-1):c[1]===void 0?h=-2:(h=a.lastIndex-c[2].length,d=c[1],a=c[3]===void 0?X:c[3]==='"'?je:Ze):a===je||a===Ze?a=X:a===Ve||a===Ge?a=vt:(a=X,s=void 0);let f=a===X&&t[l+1].startsWith("/>")?" ":"";i+=a===vt?o+lr:h>=0?(r.push(d),o.slice(0,h)+le+o.slice(h)+G+f):o+G+(h===-2?l:f)}return[Xe(t,i+(t[n]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},xt=class t{constructor({strings:e,_$litType$:n},r){let s;this.parts=[];let i=0,a=0,l=e.length-1,o=this.parts,[d,c]=Je(e,n);if(this.el=t.createElement(d,r),J.currentNode=this.el.content,n===2||n===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(s=J.nextNode())!==null&&o.length<l;){if(s.nodeType===1){if(s.hasAttributes())for(let h of s.getAttributeNames())if(h.endsWith(le)){let m=c[a++],f=s.getAttribute(h).split(G),v=/([.?@])?(.*)/.exec(m);o.push({type:1,index:i,name:v[2],strings:f,ctor:v[1]==="."?Vt:v[1]==="?"?Gt:v[1]==="@"?Zt:nt}),s.removeAttribute(h)}else h.startsWith(G)&&(o.push({type:6,index:i}),s.removeAttribute(h));if(Ye.test(s.tagName)){let h=s.textContent.split(G),m=h.length-1;if(m>0){s.textContent=Wt?Wt.emptyScript:"";for(let f=0;f<m;f++)s.append(h[f],wt()),J.nextNode(),o.push({type:2,index:++i});s.append(h[m],wt())}}}else if(s.nodeType===8)if(s.data===ue)o.push({type:2,index:i});else{let h=-1;for(;(h=s.data.indexOf(G,h+1))!==-1;)o.push({type:7,index:i}),h+=G.length-1}i++}}static createElement(e,n){let r=Q.createElement("template");return r.innerHTML=e,r}};function et(t,e,n=t,r){if(e===tt)return e;let s=r!==void 0?n._$Co?.[r]:n._$Cl,i=$t(e)?void 0:e._$litDirective$;return s?.constructor!==i&&(s?._$AO?.(!1),i===void 0?s=void 0:(s=new i(t),s._$AT(t,n,r)),r!==void 0?(n._$Co??=[])[r]=s:n._$Cl=s),s!==void 0&&(e=et(t,s._$AS(t,e.values),s,r)),e}var Ut=class{constructor(e,n){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=n}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:n},parts:r}=this._$AD,s=(e?.creationScope??Q).importNode(n,!0);J.currentNode=s;let i=J.nextNode(),a=0,l=0,o=r[0];for(;o!==void 0;){if(a===o.index){let d;o.type===2?d=new lt(i,i.nextSibling,this,e):o.type===1?d=new o.ctor(i,o.name,o.strings,this,e):o.type===6&&(d=new jt(i,this,e)),this._$AV.push(d),o=r[++l]}a!==o?.index&&(i=J.nextNode(),a++)}return J.currentNode=Q,s}p(e){let n=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,n),n+=r.strings.length-2):r._$AI(e[n])),n++}},lt=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,n,r,s){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=e,this._$AB=n,this._$AM=r,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,n=this._$AM;return n!==void 0&&e?.nodeType===11&&(e=n.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,n=this){e=et(this,e,n),$t(e)?e===p||e==null||e===""?(this._$AH!==p&&this._$AR(),this._$AH=p):e!==this._$AH&&e!==tt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):qe(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==p&&$t(this._$AH)?this._$AA.nextSibling.data=e:this.T(Q.createTextNode(e)),this._$AH=e}$(e){let{values:n,_$litType$:r}=e,s=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=xt.createElement(Xe(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===s)this._$AH.p(n);else{let i=new Ut(s,this),a=i.u(this.options);i.p(n),this.T(a),this._$AH=i}}_$AC(e){let n=Ke.get(e.strings);return n===void 0&&Ke.set(e.strings,n=new xt(e)),n}k(e){de(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,s=0;for(let i of e)s===n.length?n.push(r=new t(this.O(wt()),this.O(wt()),this,this.options)):r=n[s],r._$AI(i),s++;s<n.length&&(this._$AR(r&&r._$AB.nextSibling,s),n.length=s)}_$AR(e=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);e!==this._$AB;){let r=We(e).nextSibling;We(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},nt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,n,r,s,i){this.type=1,this._$AH=p,this._$AN=void 0,this.element=e,this.name=n,this._$AM=s,this.options=i,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=p}_$AI(e,n=this,r,s){let i=this.strings,a=!1;if(i===void 0)e=et(this,e,n,0),a=!$t(e)||e!==this._$AH&&e!==tt,a&&(this._$AH=e);else{let l=e,o,d;for(e=i[0],o=0;o<i.length-1;o++)d=et(this,l[r+o],n,o),d===tt&&(d=this._$AH[o]),a||=!$t(d)||d!==this._$AH[o],d===p?e=p:e!==p&&(e+=(d??"")+i[o+1]),this._$AH[o]=d}a&&!s&&this.j(e)}j(e){e===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Vt=class extends nt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===p?void 0:e}},Gt=class extends nt{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==p)}},Zt=class extends nt{constructor(e,n,r,s,i){super(e,n,r,s,i),this.type=5}_$AI(e,n=this){if((e=et(this,e,n,0)??p)===tt)return;let r=this._$AH,s=e===p&&r!==p||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,i=e!==p&&(r===p||s);s&&this.element.removeEventListener(this.name,this,r),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},jt=class{constructor(e,n,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=n,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){et(this,e)}},Qe={M:le,P:G,A:ue,C:1,L:Je,R:Ut,D:qe,V:et,I:lt,H:nt,N:Gt,U:Zt,B:Vt,F:jt},ur=oe.litHtmlPolyfillSupport;ur?.(xt,lt),(oe.litHtmlVersions??=[]).push("3.3.3");var tn=(t,e,n)=>{let r=n?.renderBefore??e,s=r._$litPart$;if(s===void 0){let i=n?.renderBefore??null;r._$litPart$=s=new lt(e.insertBefore(wt(),i),i,void 0,n??{})}return s._$AI(t),s};var pe=globalThis,R=class extends V{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let n=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=tn(n,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return tt}};R._$litElement$=!0,R.finalized=!0,pe.litElementHydrateSupport?.({LitElement:R});var dr=pe.litElementPolyfillSupport;dr?.({LitElement:R});(pe.litElementVersions??=[]).push("4.2.2");var kt=600,rt=64,ut=3600*1e3,Kt=4,en=4,cr={"\xB0C":4,"%":10,kPa:.4,"mS/cm":.6,"":.6},St=class extends R{constructor(){super(...arguments);this.series=[];this.start=0;this.end=0;this.noData="No data";this.lang="en";this.target="";this._hover=null}_x(n){let r=Math.max(1,this.end-this.start);return Kt+(n-this.start)/r*(kt-Kt-en)}_range(n){let r=1/0,s=-1/0;for(let[,l]of n.points)isFinite(l)&&(l<r&&(r=l),l>s&&(s=l));if(n.band&&(r=Math.min(r,n.band[0]),s=Math.max(s,n.band[1])),!isFinite(r))return[0,1];let i=cr[n.unit]??0;if(s-r<i){let l=(r+s)/2;return[l-i/2,l+i/2]}if(s-r<1e-6)return[r-1,s+1];let a=(s-r)*.08;return[r-a,s+a]}_valueAt(n,r){let s=null;for(let[i,a]of n.points){if(i>r)break;s=isFinite(a)?a:null}return s}_onMove(n){let r=n.currentTarget.getBoundingClientRect(),s=(n.clientX-r.left)/r.width;this._hover=this.start+Math.min(1,Math.max(0,s))*(this.end-this.start)}_lane(n,r){let[s,i]=this._range(n),a=h=>rt-4-(h-s)/(i-s)*(rt-8),l=r*rt,o="",d=!1;n.points.forEach(([h,m],f)=>{let v=this._x(h).toFixed(1);if(!isFinite(m)){d&&(o+=`L${v},${(l+a(n.points[f-1][1])).toFixed(1)}`),d=!1;return}let w=(l+a(m)).toFixed(1);if(!d)o+=`M${v},${w}`;else{let $=(l+a(n.points[f-1][1])).toFixed(1);o+=`L${v},${$}L${v},${w}`}d=!0}),d&&(o+=`L${this._x(this.end).toFixed(1)},${(l+a(n.points[n.points.length-1][1])).toFixed(1)}`);let c=n.band?T`<rect class="band" x=${Kt} width=${kt-Kt-en}
          y=${l+a(n.band[1])} height=${Math.max(0,a(n.band[0])-a(n.band[1]))}></rect>`:p;return T`
      <line class="sep" x1="0" x2=${kt} y1=${l+rt} y2=${l+rt}></line>
      ${c}
      <path d=${o} stroke=${n.color} class="line"></path>`}render(){let n=this.series.filter(o=>o.points.length);if(!n.length)return u`<div class="empty">${this.noData}</div>`;let r=n.length*rt,s=this._hover!==null?this._x(this._hover):null,i=this._ticks(),a=o=>Math.min(96,Math.max(4,this._x(o)/kt*100)),l=o=>o.decimals??1;return u`
      <div class="wrap">
        <div class="labels">
          ${n.map(o=>{let d=this._hover!==null?this._valueAt(o,this._hover):this._valueAt(o,1/0);return u`<div class="label" style="height:${rt}px">
              <span class="dot" style="background:${o.color}"></span>
              <span class="name">${o.label}</span>
              <span class="val">${d===null?"\u2013":d.toLocaleString(this.lang,{minimumFractionDigits:l(o),maximumFractionDigits:l(o)})} ${o.unit}</span>
              ${o.band&&this.target?u`<span class="tgt">${this.target} ${o.band.map(c=>c.toLocaleString(this.lang,{minimumFractionDigits:l(o)>1?l(o):0,maximumFractionDigits:Math.max(1,l(o))})).join("\u2013")}</span>`:p}
            </div>`})}
        </div>
        <svg viewBox="0 0 ${kt} ${r}" preserveAspectRatio="none" style="height:${r}px"
          @pointermove=${this._onMove} @pointerleave=${()=>this._hover=null}>
          ${i.map(o=>T`<line class="vgrid" x1=${this._x(o)} x2=${this._x(o)} y1="0" y2=${r}></line>`)}
          ${n.map((o,d)=>this._lane(o,d))}
          ${s!==null?T`<line class="hover" x1=${s} x2=${s} y1="0" y2=${r}></line>`:p}
        </svg>
      </div>
      <div class="axis"><div class="ticks">
        ${this._hover!==null?u`<span class="cur" style="left:${a(this._hover)}%">${this._time(this._hover,!0)}</span>`:i.map(o=>u`<span style="left:${a(o)}%">${this._time(o)}</span>`)}
      </div></div>`}_ticks(){let n=this.end-this.start,r=[],s=new Date(this.start);if(s.setMinutes(0,0,0),n<=36*ut){let i=n>12*ut?6:n>4*ut?2:1;for(let a=s.getTime();a<=this.end;a+=ut)a>=this.start&&new Date(a).getHours()%i===0&&r.push(a)}else{let i=Math.max(1,Math.ceil(n/(24*ut)/7));for(s.setHours(24);s.getTime()<=this.end;s.setDate(s.getDate()+i))r.push(s.getTime())}return r.filter(i=>i-this.start>n*.04&&this.end-i>n*.04)}_time(n,r=!1){let s=new Date(n);return this.end-this.start>36*ut?s.toLocaleString(this.lang,{day:"2-digit",month:"2-digit",...r?{hour:"2-digit",minute:"2-digit"}:{}}):s.toLocaleTimeString(this.lang,{hour:"2-digit",minute:"2-digit"})}};St.properties={series:{attribute:!1},start:{type:Number},end:{type:Number},noData:{type:String,attribute:"no-data"},target:{type:String},lang:{type:String},_hover:{state:!0}},St.styles=I`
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
  `;customElements.get("pg-chart")||customElements.define("pg-chart",St);var z={l:44,r:10,t:20,b:22},Tt=3600*1e3,O=24*Tt;function pr(t){for(let e=0;e<3;e++)if(Math.abs(t*10**e-Math.round(t*10**e))<1e-6)return e;return 3}function hr(t){let e=Math.pow(10,Math.floor(Math.log10(t))),n=t/e;return(n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*e}var Ct=class extends R{constructor(){super(...arguments);this.series=[];this.areas=[];this.rules=[];this.spans=[];this.markers=[];this.start=0;this.end=0;this.height=200;this.unit="";this.decimals=1;this.lang="en";this.noData="No data";this.zero=!1;this.days=!1;this._w=0;this._hover=null}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(n=>{let r=Math.round(n[0].contentRect.width);r&&r!==this._w&&(this._w=r)}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}get _hasData(){return this.series.some(n=>n.points.length)}_yRange(){let n=1/0,r=-1/0,s=l=>{isFinite(l)&&(l<n&&(n=l),l>r&&(r=l))};for(let l of this.series)for(let[o,d]of l.points)o>=this.start-O&&o<=this.end+O&&s(d);for(let l of this.areas)for(let[,o,d]of l.points)s(o),s(d);for(let l of this.rules)s(l.y);if(this.zero&&s(0),!isFinite(n))return[0,1,.5];r-n<1e-6&&(n-=1,r+=1);let i=(r-n)*.08;n=n>=0?Math.max(0,this.zero?n:n-i):n-i,r+=i;let a=hr((r-n)/4);return[Math.floor(n/a)*a,Math.ceil(r/a)*a,a]}_fmt(n,r=this.decimals){return n.toLocaleString(this.lang,{minimumFractionDigits:r,maximumFractionDigits:r})}_time(n,r=!1){let s=new Date(n);return this.days||r?s.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit"}):s.toLocaleTimeString(this.lang,{hour:"2-digit",minute:"2-digit"})}_valueAt(n,r){if(!n.points.length)return null;if(n.kind==="bars"||n.kind==="dots"){let i=n.kind==="bars"?O/2:(this.end-this.start)/40,a=null;for(let l of n.points){if(!isFinite(l[1]))continue;let o=n.kind==="bars"?l[0]+O/2:l[0];Math.abs(o-r)<=i&&(!a||Math.abs(o-r)<Math.abs(a[0]-r))&&(a=[o,l[1]])}return a?a[1]:null}let s=null;for(let[i,a]of n.points){if(i>r)break;s=isFinite(a)?a:null}return s}_onMove(n){let r=n.currentTarget.getBoundingClientRect(),s=n.clientX-r.left-z.l,i=r.width-z.l-z.r,a=Math.min(1,Math.max(0,s/i));this._hover=this.start+a*(this.end-this.start)}_xTicks(n){let r=this.end-this.start,s=[];if(!this.days&&r<=50*Tt){let o=(n<420?6:3)*Tt,d=new Date(this.start);d.setMinutes(0,0,0);let c=d.getTime();for(;c<this.start||new Date(c).getHours()%(o/Tt)!==0;)c+=Tt;for(;c<=this.end;c+=o)s.push(c);return s}let i=Math.max(1,Math.round(r/O)),a=Math.max(1,Math.ceil(i/Math.max(2,Math.floor(n/64)))),l=new Date(this.start);l.setHours(0,0,0,0);for(let o=l.getTime()+(this.days?O/2:O),d=0;o<=this.end;o+=O,d++)d%a===0&&o>=this.start&&s.push(o);return s}render(){if(!this._hasData)return u`<div class="empty">${this.noData}</div>`;let n=this._w||600,r=this.height,s=Math.max(10,n-z.l-z.r),i=r-z.t-z.b,[a,l,o]=this._yRange(),d=Math.max(1,this.end-this.start),c=g=>z.l+(g-this.start)/d*s,h=g=>z.t+i-(g-a)/(l-a)*i,m=`c${Math.random().toString(36).slice(2,8)}`,f=[];for(let g=a;g<=l+o/2;g+=o)f.push(g);let v=pr(o),w=this.spans.map(g=>{let b=Math.max(z.l,c(g.start)),x=Math.min(z.l+s,c(g.end));if(x-b<1)return p;let L=x-b>22;return T`<g class="span s${g.shade} ${g.estimated?"est":""}">
        <rect x=${b} y=${z.t} width=${x-b} height=${i}><title>${g.title??g.label}</title></rect>
        <line x1=${b} x2=${b} y1=${z.t} y2=${z.t+i}></line>
        ${L?T`<text x=${(b+x)/2} y=${z.t-6} text-anchor="middle">${g.label}</text>`:p}
      </g>`}),$=this.areas.map(g=>{if(!g.points.length)return p;let b=g.points.map(([L,,H])=>`${c(L).toFixed(1)},${h(H).toFixed(1)}`),x=[...g.points].reverse().map(([L,H])=>`${c(L).toFixed(1)},${h(H).toFixed(1)}`);return T`<polygon class="area" points=${[...b,...x].join(" ")}></polygon>`}),y=[],S=[...this.rules].sort((g,b)=>b.y-g.y).map(g=>{let b=h(g.y),x=b-4;return y.some(L=>Math.abs(L-x)<11)&&(x=b+11),y.some(L=>Math.abs(L-x)<11)&&(x=NaN),isNaN(x)||y.push(x),T`<g class="rule ${g.tone??"neutral"}">
        <line x1=${z.l} x2=${z.l+s} y1=${b} y2=${b}></line>
        ${isNaN(x)?p:T`<text x=${z.l+s-2} y=${x} text-anchor="end">${g.label}</text>`}
      </g>`}),E=this.series.map(g=>{let b=g.points.filter(([H])=>H>=this.start-O&&H<=this.end+O);if(!b.length)return p;if(g.kind==="bars"){let H=Math.max(2,O/d*s-2);return b.map(([ot,gt])=>{let j=g.inBand?g.inBand(gt):!0,_t=c(ot)+1,Re=h(Math.max(gt,a)),Le=h(Math.max(0,a));return T`<rect class="bar ${j?"":"off"}" x=${_t} y=${Math.min(Re,Le)} width=${H}
            height=${Math.max(1,Math.abs(Le-Re))} rx=${Math.min(3,H/3)}
            style=${j?`fill:${g.color}`:""}></rect>`})}if(g.kind==="dots")return b.filter(([,H])=>isFinite(H)).map(([H,ot])=>T`<circle class="dot" cx=${c(H)} cy=${h(ot)} r="4" style="fill:${g.color}"></circle>`);let x="",L=!1;return b.forEach(([H,ot],gt)=>{let j=c(H).toFixed(1);if(!isFinite(ot)){L&&g.kind==="step"&&(x+=`L${j},${h(b[gt-1][1]).toFixed(1)}`),L=!1;return}let _t=h(ot).toFixed(1);L?g.kind==="step"?x+=`L${j},${h(b[gt-1][1]).toFixed(1)}L${j},${_t}`:x+=`L${j},${_t}`:x+=`M${j},${_t}`,L=!0}),T`<path class="line ${g.dashed?"dashed":""}" d=${x} style="stroke:${g.color}"></path>`}),N=this.markers.filter(g=>g.t>=this.start&&g.t<=this.end).map(g=>{let b=c(g.t),x=z.t+i;return T`<g class="marker"><line x1=${b} x2=${b} y1=${x-7} y2=${x}></line>
        <path d="M${b-4},${x-7} L${b+4},${x-7} L${b},${x-12} Z"></path></g>`}),k=this._hover!==null?c(this._hover):null,P=this._xTicks(s);return u`
      ${this._readout()}
      <svg width=${n} height=${r} viewBox="0 0 ${n} ${r}" role="img"
        @pointermove=${this._onMove} @pointerleave=${()=>this._hover=null}>
        <defs><clipPath id=${m}><rect x=${z.l} y=${z.t-1} width=${s} height=${i+2}></rect></clipPath></defs>
        ${w}
        ${f.map(g=>T`<line class="grid" x1=${z.l} x2=${z.l+s} y1=${h(g)} y2=${h(g)}></line>
          <text class="tick" x=${z.l-6} y=${h(g)+4} text-anchor="end">${g.toLocaleString(this.lang,{maximumFractionDigits:v,minimumFractionDigits:v})}</text>`)}
        <g clip-path="url(#${m})">${$}${S}${E}</g>
        ${N}
        ${P.map(g=>T`<text class="tick" x=${c(g)} y=${r-6} text-anchor="middle">${this._time(g)}</text>`)}
        ${k!==null?T`<line class="hover" x1=${k} x2=${k} y1=${z.t} y2=${z.t+i}></line>`:p}
      </svg>`}_readout(){let n=this._hover,r=this.series.filter(l=>l.legend!==!1&&l.points.length).map(l=>{let o=l.points[l.points.length-1][1],d=n!==null?this._valueAt(l,n):isFinite(o)?o:null,c=l.kind==="bars"?u`<span class="sw box" style="background:${l.color}"></span>`:l.kind==="dots"?u`<span class="sw round" style="background:${l.color}"></span>`:u`<span class="sw ln ${l.dashed?"dashed":""}" style="border-color:${l.color}"></span>`;return u`<span class="it">${c}${l.label}
        <b>${d===null?"\u2013":this._fmt(d)}${this.unit?u`&nbsp;${this.unit}`:p}</b></span>`}),s=this.rules.map(l=>u`<span class="it rl ${l.tone??"neutral"}"><span class="sw rule"></span>${l.label}
      <b>${this._fmt(l.y)}${this.unit?u`&nbsp;${this.unit}`:p}</b></span>`),i=this.areas.filter(l=>l.label).map(l=>u`<span class="it"><span class="sw area"></span>${l.label}</span>`),a=p;if(n!==null&&this.markers.length){let l=(this.end-this.start)/60,o=this.markers.find(d=>Math.abs(d.t-n)<=l);o&&(a=u`<span class="it mk"><span class="sw tri"></span>${o.label}</span>`)}return u`<div class="readout">
      <span class="when">${n!==null?this._time(n):""}</span>
      ${r}${a}${s}${i}
    </div>`}};Ct.properties={series:{attribute:!1},areas:{attribute:!1},rules:{attribute:!1},spans:{attribute:!1},markers:{attribute:!1},start:{type:Number},end:{type:Number},height:{type:Number},unit:{type:String},decimals:{type:Number},lang:{type:String},noData:{type:String,attribute:"no-data"},zero:{type:Boolean},days:{type:Boolean},_w:{state:!0},_hover:{state:!0}},Ct.styles=I`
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
  `;customElements.get("pg-plot")||customElements.define("pg-plot",Ct);function st(t,e){return t==null||!e?null:t>e[1]?"above":t<e[0]?"below":"in"}var mr={weight:["sensor_weight"],dryback_pct:["sensor_weight"],dryback_rate:["sensor_weight"],transpiration_rate:["sensor_weight"],temperature:["sensor_temp"],humidity:["sensor_humidity"],vpd:["sensor_temp","sensor_humidity"],lvpd:["sensor_temp","sensor_humidity"],co2:["sensor_co2"],ppfd:["sensor_ppfd"],ec:["sensor_ec"],ph:["sensor_ph"],water_temp:["sensor_water_temp"],reservoir_pct:["sensor_reservoir"]},qt=class{constructor(e,n,r,s,i){this.hass=e;this.grow=n;this.t=r;this.history=s;this.host=i}get lang(){return this.hass.locale?.language??this.hass.language}state(e){let n=this.grow.entities[e];return n?this.hass.states[n]:void 0}has(e){return!!this.state(e)}num(e){let n=this.state(e);if(!n)return null;let r=parseFloat(n.state);return isFinite(r)?r:null}number(e,n=1,r=!1){return e.toLocaleString(this.lang,{maximumFractionDigits:n,minimumFractionDigits:r?n:0})}money(e){return`${this.number(e,2,!0)} \u20AC`}duration(e){let n=Math.max(0,Math.round(e)),r=Math.floor(n/60);return r?`${r} h${n%60?` ${n%60} min`:""}`:`${n} min`}climateBand(e){let n=(this.state("climate_status")?.attributes.targets??{})[e];return Array.isArray(n)?[n[0],n[1]]:this.band(e==="temp"?"temp_day":"rh")}plant(e,n=""){return this.grow.runoff_slots?.find(r=>r.index===e)?.name??n}fmt(e,n=1,r=!1){let s=this.state(e);if(!s||s.state==="unknown"||s.state==="unavailable")return"\u2013";let i=parseFloat(s.state),a=s.attributes.unit_of_measurement??"";if(!isFinite(i))return s.state;let l=this.number(i,n,r);return a?`${l} ${a}`:l}status(e){return this.state(e)?.state}range(e,n){return!Array.isArray(e)||e[0]==null||e[1]==null?"":`${this.t.target} ${e[0]}\u2013${e[1]} ${n}`}band(e){let n=this.grow.targets[e];return Array.isArray(n)?[n[0],n[1]]:null}date(e){if(!e)return"\u2013";let n=new Date(e.length===10?`${e}T00:00:00`:e);return isNaN(n.getTime())?e:n.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit",year:"numeric"})}shortDate(e){let n=new Date(e);return isNaN(n.getTime())?e:n.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit"})}moreInfo(e){let n=this.grow.entities[e]??e;this.host.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:n},bubbles:!0,composed:!0}))}toast(e){this.host.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:e},bubbles:!0,composed:!0}))}async service(e,n){try{return await this.hass.callService("precision_grow",e,{entry_id:this.grow.entry_id,...n}),this.toast(this.t.saved),this.reload(),!0}catch(r){return this.toast(`${this.t.save_failed}: ${r?.message??r}`),!1}}silent(e){return(mr[e]??[]).some(n=>{let r=this.grow.sources?.[n];if(!r)return!1;let s=this.hass.states[r]?.state;return s===void 0||s==="unavailable"||s==="unknown"})}absent(e){return{title:this.silent(e)?this.t.ui.sensor_silent:this.t.ui.missing_sensor}}points(e,n=!0){let r=this.grow.entities[e],s=r?this.history[r]:void 0;if(!s)return[];let i=[];for(let l of s){let o=parseFloat(l.s);isFinite(o)?i.push([l.lu*1e3,o]):i.length&&isFinite(i[i.length-1][1])&&i.push([l.lu*1e3,NaN])}let a=this.num(e);return n&&i.length&&a!==null&&i.push([Date.now(),a]),i}refresh(){this.host.requestUpdate?.()}reload(){this.host.reload?.()}goTab(e){this.host.dispatchEvent(new CustomEvent("pg-tab",{detail:{tab:e}}))}val(e){return this.num(e)}unitOf(e){return this.state(e)?.attributes.unit_of_measurement??""}reading(e){let n=this.t,r=e.decimals??1,s=e.fixed??r>=2,i=()=>{e.missing?.tab?this.goTab(e.missing.tab):e.tab?this.goTab(e.tab):e.key&&this.moreInfo(e.key)};if(e.missing||e.value==null&&e.text==null){let w=e.missing??this.absent(e.key??"");return u`<button class="reading missing" @click=${i}>
        <span class="rhead"><span class="rlabel">${e.label}</span></span>
        <span class="rmiss">${w.title}</span>
        ${w.hint?u`<span class="rsub">${w.hint}</span>`:p}
      </button>`}let a=e.scaleValue!==void 0?e.scaleValue:e.value,l=st(a,e.band),o=e.neutral?null:l,d=e.neutral?e.status:e.status??(o==="in"?"ok":o?"warning":void 0),c=e.word??(d==="critical"?o==="below"?n.ui.below:o==="above"?n.ui.above:"":o==="in"?n.ui.in_band:o==="above"?n.ui.above:o==="below"?n.ui.below:""),h=e.unit??(e.key?this.unitOf(e.key):"");if(o&&o!=="in"&&e.band&&r<2&&a===e.value){let w=Number(e.value.toFixed(r));w>=e.band[0]&&w<=e.band[1]&&(r+=1)}let m=e.text??`${e.signed&&e.value>0?"+":""}${this.number(e.value,r,s)}`,f=p;if(e.meter!=null)f=u`<span class="scale meter" aria-hidden="true"><span class="fillbar" style="width:${Math.min(100,Math.max(0,e.meter))}%"></span></span>`;else if(e.band&&a!=null){let[w,$]=e.band,y=Math.max($-w,Math.abs($)*.1,.1),S=w===0&&a>=0?0:Math.min(w-y*.75,a-y*.1),E=Math.max($+y*.75,a+y*.1),N=k=>(k-S)/(E-S)*100;f=u`<span class="scale" aria-hidden="true">
        <span class="zone" style="left:${N(w)}%;width:${N($)-N(w)}%"></span>
        <span class="mark" style="left:${N(a)}%"></span>
      </span>`}let v=e.sub??(e.band?fr(n.ui.target_band,e.band,h,this,s?r:0):"");return u`<button class="reading ${d??""} ${o&&o!=="in"?"off":""} ${e.neutral?"neutral":""}" @click=${i}>
      <span class="rhead"><span class="rlabel">${e.label}</span>
        ${c?u`<span class="rstate">${c}</span>`:p}</span>
      <span class="rval ${typeof m=="string"&&m.length>12?"txt":""}">${m}${h&&!e.text?u`<small>${h}</small>`:p}</span>
      ${f}
      ${v?u`<span class="rsub">${v}</span>`:p}
    </button>`}tile(e,n,r={}){return this.grow.entities[e]?this.reading({key:e,label:n,text:r.value??this.fmt(e,r.decimals),sub:r.sub,status:r.status==="optimal"?"ok":r.status==="high"||r.status==="low"?"warning":r.status}):p}};function fr(t,e,n,r,s=0){let i=a=>r.number(a,s||2,s>0);return t.replace("{lo}",i(e[0])).replace("{hi}",i(e[1])).replace("{unit}",n).trim()}async function it(t,e,n,r,s={}){try{return await t.hass.callService(e,n,{entity_id:r,...s}),t.toast(t.t.saved),t.reload(),!0}catch(i){return t.toast(`${t.t.save_failed}: ${i?.message??i}`),!1}}function rn(t,e,n){return u`<div class="field">
    <label><span class="ftext">${t}</span>${e}</label>
    <div class="hint">${n??p}</div>
  </div>`}function nn(t){let e=parseFloat(t);return isFinite(e)?String(e):""}function M(t,e,n,r={}){let s=t.grow.entities[e],i=s?t.hass.states[s]:void 0;if(!s||!i)return p;let a=i.attributes,l=a.unit_of_measurement==="d"?t.t.days:a.unit_of_measurement,o=l?` (${l})`:"",d=c=>{let h=c.target,m=D(h.value);if(m===void 0||!h.checkValidity()){h.value=nn(i.state);return}it(t,"number","set_value",s,{value:m})};return rn(`${n}${o}`,u`<input type="number" inputmode="decimal"
    min=${a.min??""} max=${a.max??""} step=${a.step??"any"}
    .value=${nn(i.state)}
    @change=${d}>`,r.hint)}function sn(t,e,n,r={}){let s=t.grow.entities[e],i=s?t.hass.states[s]:void 0;if(!s||!i)return p;let a=l=>{let o=l.target.value;/^\d{2}:\d{2}$/.test(o)&&it(t,"time","set_value",s,{time:`${o}:00`})};return rn(n,u`<input type="time" .value=${i.state.slice(0,5)} @change=${a}>`,r.hint)}function C(t,e,n,r,s=!1){let i=t.grow.entities[e];if(!i)return p;let a=()=>it(t,"button","press",i);return r?u`<pg-confirm-button label=${n} confirm-label=${r} ?disabled=${s}
      @confirmed=${a}></pg-confirm-button>`:u`<button class="action primary" ?disabled=${s} @click=${a}>${n}</button>`}function an(t,e,n,r,s){let i=t.grow.entities[e],a=i?t.hass.states[i]:void 0;if(!i||!a)return p;let l=a.state,o=a.attributes.options??[];return u`<div class="field solo">
    <label>${n}
      <select class="input" @change=${d=>l=d.target.value}>
        ${o.map(d=>u`<option value=${d} ?selected=${d===a.state}>${r[d]??d}</option>`)}
      </select>
    </label>
    <pg-confirm-button label=${t.t.apply} confirm-label=${s}
      @confirmed=${()=>l!==a.state&&it(t,"select","select_option",i,{option:l})}></pg-confirm-button>
  </div>`}function B(t){let e={};return new FormData(t).forEach((n,r)=>{let s=String(n).trim();s!==""&&(e[r]=s)}),e}function D(t){if(t===void 0)return;let e=parseFloat(t.replace(",","."));return isFinite(e)?e:void 0}var gr={todo:"To do",todo_none:"Nothing to do right now.",todo_flower:"Switch to 12/12",todo_flower_why:"Veg time reached. A few more days at 18 h are fine.",todo_seedling:"Seedling ready: start veg",todo_phase:"Start the next phase: {to}",todo_phase_why:"{phase} has reached its planned length.",todo_flush:"Flush recommended",todo_runoff:"Measure runoff",todo_runoff_why:"The root zone estimate needs EC and pH of the runoff, one log per plant.",todo_fresh_runoff:"Measure fresh runoff",todo_fresh_runoff_why:"The last log stood in the saucer. Catch runoff right after a P2 shot.",todo_no_runoff:"No runoff for {days} days",todo_no_runoff_why:"Salts build up without runoff. The steering raises the runoff target.",todo_refill:"Refill the tank",todo_refill_mix:"{l} L: CalMag {c} \xB7 Micro {m} \xB7 Bloom {b} mL",todo_training:"{what} {when}",todo_calibrate:"Calibrate the pots",todo_calibrate_why:"The automation needs the empty pot and the substrate.",auto_full:"Full pot detection",auto_full_hint:"Waters until a shot no longer makes the pot heavier. Field capacity and plant weight follow by themselves. The runoff has to drip off beside the scale.",plant_est:"Plant since pot full",fc_learned:"measured at the next full pot",todo_wilting:"Wilting risk",todo_wilting_why:"The pot is below the emergency shot line. A shot is planned.",go_rootzone:"Log runoff",go_nutrients:"Open calculator",go_settings:"Calibrate",go_flush:"Open flush",details:"Details",week:"Week {n}",day_n:"day {n}",grow_day:"Grow day {n}",auto_on:"Automatic on",auto_off:"Automatic off",locked:"Irrigation locked",emergency_only:"Emergency shots only",paused:"Irrigation paused",work_start:"Start plant work",work_hint:'Before defoliating, tying or taking pots out, press "Start plant work" at the top, best after the morning refill when the pots are full. Irrigation pauses until you are done, at most until 2 hours after the last movement on the scales.',work_active:"Plant work: irrigation paused",work_running:"Plant work in progress",work_since:"Irrigation paused since {time}",work_end_hint:'Put all pots back, then press "Done".',work_wait:"Waiting until the scales are steady.",work_wait_pots:"Still missing on the scale: {pots}",work_finish:"Done",plant_est_hint:"Plant since pot full: growth minus cut leaves. A net or a clip that carries the plant counts as minus.",repot_title:"Repotting",repot_start_hint:'Moving to new pots? Irrigation pauses until you press "Repotting done".',repot_start_q:"Start? Watering stops.",repot_blocked:"End the plant work or the flush first.",repot_running:"Repotting in progress",repot_paused:"The plants get no water until you are done.",repot_next:"Next: {step}",repot_next_size:"enter the new pot size",repot_next_empty:"{pot}: weigh the empty pot",repot_next_substrate:"{pot}: enter the new coco and perlite",repot_next_full:'{pot}: plant, water, then "Pot is full"',repot_next_finish:'press "Repotting done"',repot_go:"Go to repotting",repot_finish:"Repotting done",repot_cancel:"Cancel",repot_size_title:"New pot size",repot_size:"Pot size (litres)",repot_size_saved:"Stored: {v} L",repot_size_invalid:"Enter a number from 0.1 to 50 litres, for example 11 or 6.5.",repot_empty_hint:"Put the new empty pot with saucer and feet on the scale.",repot_substrate_title:"New coco and perlite",repot_substrate_hint:"Weigh only the new coco and perlite that go into this pot.",repot_old:"{v} g from the old pot are added.",repot_old_none:"Nothing is stored for the old pot, so nothing is added.",repot_full_title:"Plant and water",repot_full_hint:'Put the plant in and water until it runs out at the bottom. Wait until it stops dripping, then press "Pot is full".',repot_full_wait:"First weigh the empty pot and enter coco and perlite.",repot_saved:"Stored",repot_pot_done:"done",repot_pot_open:"open",repot_no_value:"The scale of {pot} sends no value. If you finish without it, this pot has to be calibrated once the scale works again.",repot_no_scale:"Plants without a scale: just repot them, there is nothing to enter here.",cal_summary:"full {fc} \xB7 dry {dry}",cal_now:"On the scale now: {w}",cal_stored:"Stored: {v}",cal_stored_all:"Stored: {v}, same value for all pots",cal_open:"Not done yet",cal_empty_title:"Empty pot",cal_empty_hint:"Put the empty pot with saucer and feet on the scale. This starts a new pot: the full weight is measured again.",cal_empty_q:"{pot} empty, {w}?",cal_substrate_title:"Substrate",cal_substrate_hint:"Weigh what goes into this pot, straight from the bag. Moist is fine, do not dry anything.",coco:"Coco (g)",perlite:"Perlite (g)",cal_full_title:"Pot is full",cal_full_hint:"Plant, water until it runs out at the bottom, wait until it stops dripping.",cal_full_q:"{pot} full, {w}?",bucket_level:"about {p} % full ({l} L)",reset_dryback_hint:"Only needed after watering by hand: the dryback counts from the current weight again.",expert_limits:"Expert: safety limits",limit_auto:"automatic",limit_manual:"set by hand",limits_reset:"Back to automatic",ec_delta:"EC runoff \u2212 feed",ec_delta_sub:"Target +0.2 to +1.0, flush from +1.5",above_feed:"above feed",runoff_targets_offset:"Target: feed EC +{lo} to +{hi}, pH {p}",empty_pot:"Save empty pot",bucket:"Runoff bucket",bucket_size:"Bucket size",bucket_size_hint:"0 = no bucket. The level is estimated from the runoff of the weighed pots. From 75 % a warning, from 85 % a red one, from 95 % only emergency shots run.",bucket_emptied:"Bucket emptied",bucket_sub:"{l} L, estimate",pot_off:"Pot not on the scale",lights_on:"Lights on",lights_off:"Lights off",now:"now",night:"Night",p_desc:{P0:"Morning dryback until the first shot",P1:"Ramp up to field capacity",P2:"Hold the peak",P3:"Dryback until lights-on"},in_band:"in target",above:"above target",below:"below target",target_band:"Target {lo}\u2013{hi} {unit}",dryback_now:"Dryback now",substrate_ec:"Substrate EC (est.)",temp_rh:"Temperature / humidity",tank:"Tank",shots:"Shots",last_shot_at:"last {time}",no_shot_today:"no shot yet today",next_training:"Next training",in_days:"in {n} d",tomorrow:"tomorrow",flow_unlearned:"Not learned yet",flow_hint:"Learned from the weight gain of each shot.",planned_none:"Planned at lights-on",missing_runoff_today:"No runoff measured today",missing_runoff_today_hint:"Runoff counts after a shot with drainage.",missing_runoff_log:"No runoff log yet",missing_runoff_log_hint:"Log EC and pH under Root zone.",missing_dli:"No light reading",missing_dli_hint:"Add a PAR sensor or set PPFD at 100 % in Settings.",missing_calibration:"Pots not calibrated",missing_calibration_hint:"Calibrate the pot in the settings.",missing_sensor:"No sensor mapped",missing_training:"No training step planned",missing_history:"No history yet. Charts fill as Home Assistant records data.",missing_nights:"No night dryback recorded yet. It is measured at the first shot of each day.",missing_runoff_days:"No daily runoff recorded yet. Each day is stored at lights-on.",missing_rates:"No rates measured yet (needs a full day with automatic irrigation).",missing_runoff_chart:"No runoff logs yet. Log EC and pH of the runoff to draw this chart.",chart_weight:"Pot weight, last 24 h",fc:"Field capacity",peak_target:"Peak target",dryback_target:"Dryback target",wilt:"Emergency shot",yesterday:"Yesterday",today:"Today",shot:"Shot",pot:"Plant/pot",chart_nights:"Night dryback per night",chart_runoff_days:"Runoff per day (% of substrate)",chart_rates:"Dryback rate (3-day mean)",chart_rate_24h:"Dryback rate, last 24 h",rate_day:"Day (P2)",rate_night:"Night",rate_p0:"Morning (P0)",rates_hint:"Used to plan the last shot so the night dryback lands in target.",chart_ec:"EC: feed, runoff and substrate",chart_ph:"pH: feed vs. runoff",feed_ec:"Feed EC",feed_ph:"Feed pH",runoff_pot:"Runoff {pot}",substrate_est:"Substrate (est.)",ec_ratio:"EC ratio runoff/feed",ph_delta:"pH runoff \u2212 feed",days_no_runoff:"Days without runoff",bias:"Steering bias",neutral:"Neutral",rz_rec:"Next refill",rz_recs:{ok:"Keep as is",log_runoff:"Log runoff first",log_fresh_runoff:"Log fresh runoff",no_runoff:"Get runoff back",root_zone_wet:"Root zone too wet",feed_ec_lower:"Lower feed EC",feed_ec_higher:"Raise feed EC",feed_ph_lower:"Lower feed pH",feed_ph_higher:"Raise feed pH",flush:"Flush"},volume_optional:"mL (optional)",runoff_form_hint:"One row per plant, empty rows are skipped. The steering uses the middle value (median) of all plants, so a single outlier does not shift it. Plants off target are marked in the table.",fresh:"Fresh (caught right after a P2 shot)",vpd_map:"VPD map: temperature \xD7 humidity",vpd_zone:"Target zone",vpd_trail:"Last 24 h",too_humid:"too humid",too_dry:"too dry",chart_climate:"Temperature, humidity, VPD, last 24 h",chart_dli:"DLI today, cumulative",dli_pace:"Target pace",chart_transp:"Transpiration, last 24 h",costs:"Costs",dryback_day:"day",dryback_night:"night",day_target:"By day up to {hi} %",night_target:"Night target {lo}\u2013{hi} %",last_night:"last night {v} %",climate_auto:"Climate automation",climate_status:"Status",climate_temp_now:"Temperature target now",climate_rh_now:"Humidity target now",climate_day_night:"Day {d} \xB7 night {n}",climate_night_active:"night values active",climate_devices:"Devices",climate_no_devices:"No climate device mapped. Add heater, humidifier or exhaust under Settings \u2192 Devices & services \u2192 Precision Grow \u2192 Configure \u2192 Devices.",climate_boost:"heater +{b} \xB0C (VPD low)",climate_off_advice:"Off. It would now: {s}",climate_unavailable:"unavailable",todo_climate_why:"The climate automation cannot fix this with the mapped devices.",todo_water_less_why:"VPD stays low and the air cannot be dried further: P2 waters a little less (bounded).",go_climate:"Open climate",state_on:"on",state_off:"off",todo_auto:"The automation is on it",why:{vpd_high:"Raise the humidity or lower the temperature.",vpd_low:"Dry the air or raise the temperature.",dli_low:"Turn the lamp up or hang it lower.",dli_high:"Dim the lamp or hang it higher.",co2_low:"Check the CO\u2082 supply.",co2_high:"Vent the tent.",dryback_low:"The pot stayed too wet overnight: give the last shot earlier.",dryback_high:"The pot dried back too far overnight: give the last shot later.",peak_missed:"Check the calibration and the dripper flow. If both are right, the plant drinks more than P1 refills: larger pot or less dryback.",pot_off:"Put the pot back. Irrigation goes on 30 minutes after the last pot is back.",scale_missing:"Check the cable and the ESP. Until then the other scales steer, without any scale backup mode starts after an hour.",backup_mode:"Irrigation runs blind on yesterday's times. Check the scales.",bucket_high:'Empty the bucket and press "Bucket emptied".',bucket_critical:"From 95 % on only emergency shots run, at 45 % dryback at the latest.",bucket_full:'Empty the bucket and press "Bucket emptied", then the automation waters as usual.',shot_missing:"Check dripper, hose and pump. The other pots are still watered.",drain_blocked:"Check the drain hole of the saucer. The water has to drip off beside the scale.",pots_apart_thirst:"One pump waters both. Give the thirsty plant a stronger dripper or group similar plants.",pots_apart_dripper:"Clean or replace the dripper of this pot.",calibration_high:"The substrate cannot hold that much. Calibrate this pot again in the settings.",calibration_low:"That is too little for a full pot. Calibrate this pot again in the settings.",calibration_reversed:"Calibrate this pot again: empty pot, substrate, then full."},why_dryback_auto:"The next last shot is planned from the measured rate.",why_root_zone_wet:"The dryback target is raised until the pH recovers.",p_short:{P0:"Morning dryback",P1:"Ramp-up",P2:"Hold",P3:"Dry down"},planned_last:"Last shot planned {time}",shot_kinds:{p1:"P1 shot",p2:"P2 shot",manual:"Manual shot",emergency:"Emergency shot",flush:"Flush shot"},temp_short:"Temperature",rh_short:"Humidity",both_off:"both off target",runoff_target:"Target {lo}\u2013{hi} % of the substrate",substrate_target:"Target {lo}\u2013{hi}, from the feed EC",dli_today:"DLI today",dli_forecast:"forecast {v}",light_left:"{d} of light left",drain_today:"today {v} % of the shot volume",rate:"Rate",tank_low:"almost empty",tank_empty:"empty",per_pot:"per pot",runoff_day:"Runoff",auto_irrigation_hint:"Plans every shot from the pot weight.",irrigation_enabled_hint:"Off = emergency stop. No shot runs, not even a manual one.",plant:"Plant",measured_on:"Date",times_feed:"vs. feed",aged:"stood in the saucer",runoff_ec_target:"Runoff EC target",runoff_targets:"Target: {r} \xD7 feed EC, pH {p}",ph_delta_sub:"Clearly below 0 = root zone too wet",days_no_runoff_sub:"At most 1\u20132 days",climate_switch:"Switch the devices automatically",climate_blueprint:"Do not run it together with the blueprint \u201CVPD climate control\u201D.",light_switch:"Switch the light automatically",light_switch_hint:"Follows the light period, also after a power cut. Turn it off to work in the dark.",climate_waiting:"{what} waiting",climate_same:"Day and night {d}",climate_mode_auto:"automatic",lvpd_note:"For information, control uses the air VPD",co2_note:"Target {lo}\u2013{hi} only with CO\u2082 enrichment",sensor_silent:"Sensor sends no value",no_power:"No power meter mapped",no_power_hint:"Map it under Settings \u2192 Devices & services \u2192 Precision Grow \u2192 Configure \u2192 Power meters.",after_harvest:"Calculated after the harvest",par_mapped:"A PAR sensor is mapped, PPFD comes from there.",zero_off:"0 = not used",report_soon:"Planned, not built yet: a daily report with one card per day."},_r={todo:"Jetzt zu tun",todo_none:"Gerade nichts zu tun.",todo_flower:"Auf 12/12 umstellen",todo_flower_why:"Wachstumszeit erreicht. Ein paar Tage mehr bei 18 h sind kein Problem.",todo_seedling:"S\xE4mling bereit: Wachstum starten",todo_phase:"N\xE4chste Phase starten: {to}",todo_phase_why:"{phase} hat die geplante Dauer erreicht.",todo_flush:"Sp\xFClen empfohlen",todo_runoff:"Abfluss messen",todo_runoff_why:"Die Wurzelzonen-Sch\xE4tzung braucht EC und pH des Abflusses, ein Eintrag pro Pflanze.",todo_fresh_runoff:"Frischen Abfluss messen",todo_fresh_runoff_why:"Der letzte Abfluss stand im Untersetzer. Abfluss direkt nach einem P2-Shot auffangen.",todo_no_runoff:"Seit {days} Tagen kein Abfluss",todo_no_runoff_why:"Ohne Abfluss reichern sich Salze an. Die Steuerung hebt das Abflussziel an.",todo_refill:"Tank auff\xFCllen",todo_refill_mix:"{l} L: CalMag {c} \xB7 Micro {m} \xB7 Bloom {b} mL",todo_training:"{what} {when}",todo_calibrate:"T\xF6pfe kalibrieren",todo_calibrate_why:"Die Automatik braucht den leeren Topf und das Substrat.",auto_full:"Topf-voll-Erkennung",auto_full_hint:"Gie\xDFt, bis ein Shot den Topf nicht mehr schwerer macht. Feldkapazit\xE4t und Pflanzengewicht laufen von selbst mit. Der Abfluss muss neben der Waage abtropfen.",plant_est:"Pflanze seit Topf voll",fc_learned:"wird beim n\xE4chsten vollen Topf gemessen",todo_wilting:"Welkegefahr",todo_wilting_why:"Der Topf liegt unter der Notfall-Shot-Linie. Ein Shot ist eingeplant.",go_rootzone:"Abfluss eintragen",go_nutrients:"Rechner \xF6ffnen",go_settings:"Kalibrieren",go_flush:"Sp\xFClen \xF6ffnen",details:"Details",week:"Woche {n}",day_n:"Tag {n}",grow_day:"Growtag {n}",auto_on:"Automatik an",auto_off:"Automatik aus",locked:"Bew\xE4sserung gesperrt",emergency_only:"Nur Notfall-Shots",paused:"Bew\xE4sserung pausiert",work_start:"Pflanzenarbeit starten",work_hint:"Vor dem Entlauben, Binden oder Rausnehmen oben \u201EPflanzenarbeit starten\u201C dr\xFCcken, am besten nach dem Auff\xFCllen am Morgen, wenn die T\xF6pfe voll sind. Die Bew\xE4sserung pausiert, bis du fertig bist, h\xF6chstens bis 2 Stunden nach der letzten Bewegung auf den Waagen.",work_active:"Pflanzenarbeit: Bew\xE4sserung pausiert",work_running:"Pflanzenarbeit l\xE4uft",work_since:"Bew\xE4sserung pausiert seit {time}",work_end_hint:"Alle T\xF6pfe zur\xFCckstellen, dann \u201EFertig\u201C dr\xFCcken.",work_wait:"Wartet, bis die Waagen ruhig stehen.",work_wait_pots:"Fehlt noch auf der Waage: {pots}",work_finish:"Fertig",plant_est_hint:"Pflanze seit Topf voll: Zuwachs minus Entlaubtes. Tr\xE4gt ein Netz oder Clip die Pflanze mit, z\xE4hlt das als Minus.",repot_title:"Umtopfen",repot_start_hint:"Neue T\xF6pfe? Die Bew\xE4sserung pausiert, bis du \u201EUmtopfen fertig\u201C dr\xFCckst.",repot_start_q:"Starten? Gie\xDFen stoppt.",repot_blocked:"Erst die Pflanzenarbeit oder das Sp\xFClen beenden.",repot_running:"Umtopfen l\xE4uft",repot_paused:"Die Pflanzen bekommen kein Wasser, bis du fertig bist.",repot_next:"Als N\xE4chstes: {step}",repot_next_size:"neue Topfgr\xF6\xDFe eintragen",repot_next_empty:"{pot}: leeren Topf wiegen",repot_next_substrate:"{pot}: neues Coco und Perlite eintragen",repot_next_full:"{pot}: einpflanzen, gie\xDFen, dann \u201ETopf ist voll\u201C",repot_next_finish:"\u201EUmtopfen fertig\u201C dr\xFCcken",repot_go:"Weiter zum Umtopfen",repot_finish:"Umtopfen fertig",repot_cancel:"Abbrechen",repot_size_title:"Neue Topfgr\xF6\xDFe",repot_size:"Topfgr\xF6\xDFe (Liter)",repot_size_saved:"Gespeichert: {v} L",repot_size_invalid:"Bitte eine Zahl von 0,1 bis 50 Liter eintragen, zum Beispiel 11 oder 6,5.",repot_empty_hint:"Den neuen leeren Topf mit Untersetzer und F\xFC\xDFen auf die Waage stellen.",repot_substrate_title:"Neues Coco und Perlite",repot_substrate_hint:"Nur das neue Coco und Perlite wiegen, das in diesen Topf kommt.",repot_old:"Vom alten Topf kommen {v} g dazu.",repot_old_none:"Zum alten Topf ist nichts gespeichert, es kommt nichts dazu.",repot_full_title:"Einpflanzen und gie\xDFen",repot_full_hint:"Pflanze einsetzen und gie\xDFen, bis unten Wasser kommt. Warten, bis nichts mehr tropft, dann \u201ETopf ist voll\u201C dr\xFCcken.",repot_full_wait:"Erst den leeren Topf wiegen und Coco und Perlite eintragen.",repot_saved:"Gespeichert",repot_pot_done:"fertig",repot_pot_open:"offen",repot_no_value:"Die Waage von {pot} sendet keinen Wert. Beendest du das Umtopfen ohne sie, musst du diesen Topf kalibrieren, sobald die Waage wieder geht.",repot_no_scale:"Pflanzen ohne Waage: einfach umtopfen, hier ist nichts einzutragen.",cal_summary:"voll {fc} \xB7 trocken {dry}",cal_now:"Jetzt auf der Waage: {w}",cal_stored:"Gespeichert: {v}",cal_stored_all:"Gespeichert: {v}, gleicher Wert f\xFCr alle T\xF6pfe",cal_open:"Noch offen",cal_empty_title:"Leerer Topf",cal_empty_hint:"Leeren Topf mit Untersetzer und F\xFC\xDFen auf die Waage stellen. Damit beginnt ein neuer Topf: Das volle Gewicht wird neu gemessen.",cal_empty_q:"{pot} leer, {w}?",cal_substrate_title:"Substrat",cal_substrate_hint:"Abwiegen, was in diesen Topf kommt, so wie es aus dem Sack kommt. Feucht ist in Ordnung, nichts trocknen.",coco:"Coco (g)",perlite:"Perlite (g)",cal_full_title:"Topf ist voll",cal_full_hint:"Einpflanzen, gie\xDFen bis unten Wasser kommt, warten bis nichts mehr tropft.",cal_full_q:"{pot} voll, {w}?",bucket_level:"etwa {p} % voll ({l} L)",reset_dryback_hint:"Nur nach Gie\xDFen von Hand n\xF6tig: Der Dryback z\xE4hlt wieder ab dem jetzigen Gewicht.",expert_limits:"Experten: Sicherheitsgrenzen",limit_auto:"automatisch",limit_manual:"von Hand gesetzt",limits_reset:"Zur\xFCck auf automatisch",ec_delta:"EC Abfluss \u2212 Zulauf",ec_delta_sub:"Ziel +0,2 bis +1,0, sp\xFClen ab +1,5",above_feed:"\xFCber Zulauf",runoff_targets_offset:"Ziel: Zulauf-EC +{lo} bis +{hi}, pH {p}",empty_pot:"Leeren Topf speichern",bucket:"Abflusseimer",bucket_size:"Eimergr\xF6\xDFe",bucket_size_hint:"0 = kein Eimer. Der F\xFCllstand wird aus dem Abfluss der gewogenen T\xF6pfe gesch\xE4tzt. Ab 75 % Warnung, ab 85 % rote Warnung, ab 95 % nur noch Notfall-Shots.",bucket_emptied:"Eimer geleert",bucket_sub:"{l} L, gesch\xE4tzt",pot_off:"Topf nicht auf der Waage",lights_on:"Licht an",lights_off:"Licht aus",now:"jetzt",night:"Nacht",p_desc:{P0:"Morgen-Dryback bis zum ersten Shot",P1:"Auff\xFCllen bis Feldkapazit\xE4t",P2:"Peak halten",P3:"Dryback bis Licht an"},in_band:"im Ziel",above:"\xFCber Ziel",below:"unter Ziel",target_band:"Ziel {lo}\u2013{hi} {unit}",dryback_now:"Dryback jetzt",substrate_ec:"Substrat-EC (Sch\xE4tzung)",temp_rh:"Temperatur / Luftfeuchte",tank:"Tank",shots:"Shots",last_shot_at:"letzter {time}",no_shot_today:"heute noch kein Shot",next_training:"N\xE4chstes Training",in_days:"in {n} T",tomorrow:"morgen",flow_unlearned:"Noch nicht gelernt",flow_hint:"Lernt aus dem Gewichtsanstieg jedes Shots.",planned_none:"Wird bei Licht an geplant",missing_runoff_today:"Heute noch kein Abfluss gemessen",missing_runoff_today_hint:"Z\xE4hlt, sobald nach einem Shot Wasser unten herausl\xE4uft.",missing_runoff_log:"Noch kein Abfluss eingetragen",missing_runoff_log_hint:"EC und pH unter Wurzelzone eintragen.",missing_dli:"Kein Lichtwert",missing_dli_hint:"PAR-Sensor zuordnen oder PPFD bei 100 % in den Einstellungen setzen.",missing_calibration:"T\xF6pfe nicht kalibriert",missing_calibration_hint:"Topf in den Einstellungen kalibrieren.",missing_sensor:"Kein Sensor zugeordnet",missing_training:"Kein Trainingsschritt geplant",missing_history:"Noch kein Verlauf. Die Graphen f\xFCllen sich, sobald Home Assistant Daten aufzeichnet.",missing_nights:"Noch kein Nacht-Dryback aufgezeichnet. Er wird beim ersten Shot jedes Tages gemessen.",missing_runoff_days:"Noch kein Tagesabfluss aufgezeichnet. Der Tageswert wird um Mitternacht gespeichert.",missing_rates:"Noch keine Raten gemessen (braucht einen ganzen Tag mit Automatik).",missing_runoff_chart:"Noch kein Abfluss eingetragen. EC und pH des Abflusses eintragen, dann entsteht dieser Graph.",chart_weight:"Topfgewicht, letzte 24 h",fc:"Feldkapazit\xE4t",peak_target:"Peak-Ziel",dryback_target:"Dryback-Ziel",wilt:"Notfall-Shot",yesterday:"Vortag",today:"Heute",shot:"Shot",pot:"Pflanze",chart_nights:"Nacht-Dryback pro Nacht",chart_runoff_days:"Abfluss pro Tag (% vom Substrat)",chart_rates:"Dryback-Rate (3-Tage-Mittel)",chart_rate_24h:"Dryback-Rate, letzte 24 h",rate_day:"Tag (P2)",rate_night:"Nacht",rate_p0:"Morgen (P0)",rates_hint:"Damit wird der letzte Shot geplant, sodass der Nacht-Dryback im Ziel landet.",chart_ec:"EC: Zulauf, Abfluss und Substrat",chart_ph:"pH: Zulauf vs. Abfluss",feed_ec:"Zulauf-EC",feed_ph:"Zulauf-pH",runoff_pot:"Abfluss {pot}",substrate_est:"Substrat (Sch\xE4tzung)",ec_ratio:"EC-Verh\xE4ltnis Abfluss/Zulauf",ph_delta:"pH Abfluss \u2212 Zulauf",days_no_runoff:"Tage ohne Abfluss",bias:"Steuerungstendenz",neutral:"Neutral",rz_rec:"N\xE4chste Tankf\xFCllung",rz_recs:{ok:"So lassen",log_runoff:"Erst Abfluss eintragen",log_fresh_runoff:"Frischen Abfluss eintragen",no_runoff:"Wieder Abfluss erzeugen",root_zone_wet:"Wurzelzone zu nass",feed_ec_lower:"Zulauf-EC senken",feed_ec_higher:"Zulauf-EC erh\xF6hen",feed_ph_lower:"Zulauf-pH senken",feed_ph_higher:"Zulauf-pH erh\xF6hen",flush:"Sp\xFClen"},volume_optional:"mL (optional)",runoff_form_hint:"Eine Zeile pro Pflanze, leere Zeilen werden \xFCbersprungen. Die Steuerung rechnet mit dem mittleren Wert (Median) aller Pflanzen, ein einzelner Ausrei\xDFer verschiebt ihn kaum. Pflanzen neben dem Ziel sind in der Tabelle markiert.",fresh:"Frisch (direkt nach einem P2-Shot aufgefangen)",vpd_map:"VPD-Karte: Temperatur \xD7 Luftfeuchte",vpd_zone:"Zielzone",vpd_trail:"Letzte 24 h",too_humid:"zu feucht",too_dry:"zu trocken",chart_climate:"Temperatur, Luftfeuchte, VPD, letzte 24 h",chart_dli:"DLI heute, aufsummiert",dli_pace:"Ziel-Verlauf",chart_transp:"Transpiration, letzte 24 h",costs:"Kosten",dryback_day:"Tag",dryback_night:"Nacht",day_target:"Tags\xFCber bis {hi} %",night_target:"Nachtziel {lo}\u2013{hi} %",last_night:"letzte Nacht {v} %",climate_auto:"Klimaautomatik",climate_status:"Status",climate_temp_now:"Zieltemperatur jetzt",climate_rh_now:"Ziel-Luftfeuchte jetzt",climate_day_night:"Tag {d} \xB7 Nacht {n}",climate_night_active:"Nachtwerte aktiv",climate_devices:"Ger\xE4te",climate_no_devices:"Kein Klimager\xE4t zugeordnet. Heizung, Befeuchter oder Abluft unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow \u2192 Konfigurieren \u2192 Ger\xE4te zuordnen.",climate_boost:"Heizung +{b} \xB0C (VPD niedrig)",climate_off_advice:"Aus. W\xFCrde jetzt: {s}",climate_unavailable:"nicht erreichbar",todo_climate_why:"Die Klimaautomatik kann das mit den zugeordneten Ger\xE4ten nicht beheben.",todo_water_less_why:"Der VPD bleibt niedrig und die Luft l\xE4sst sich nicht weiter trocknen: P2 gie\xDFt etwas weniger (begrenzt).",go_climate:"Klima \xF6ffnen",state_on:"an",state_off:"aus",todo_auto:"Darum k\xFCmmert sich die Automatik",why:{vpd_high:"Luftfeuchte anheben oder Temperatur senken.",vpd_low:"Luft trocknen oder Temperatur anheben.",dli_low:"Lampe heller stellen oder tiefer h\xE4ngen.",dli_high:"Lampe dimmen oder h\xF6her h\xE4ngen.",co2_low:"CO\u2082-Zufuhr pr\xFCfen.",co2_high:"Zelt l\xFCften.",dryback_low:"Der Topf blieb nachts zu nass: letzten Shot fr\xFCher geben.",dryback_high:"Der Topf wurde nachts zu trocken: letzten Shot sp\xE4ter geben.",peak_missed:"Kalibrierung und Durchfluss pr\xFCfen. Stimmt beides, trinkt die Pflanze mehr, als P1 auff\xFCllt: gr\xF6\xDFerer Topf oder weniger Dryback.",pot_off:"Topf zur\xFCckstellen. 30 Minuten nachdem der letzte Topf wieder steht, geht es weiter.",scale_missing:"Kabel und ESP pr\xFCfen. Bis dahin steuern die anderen Waagen, ohne jede Waage startet nach einer Stunde der Notbetrieb.",backup_mode:"Gegossen wird blind nach den Zeiten von gestern. Waagen pr\xFCfen.",bucket_high:'Eimer leeren und "Eimer geleert" dr\xFCcken.',bucket_critical:"Ab 95 % laufen nur noch Notfall-Shots, sp\xE4testens bei 45 % Dryback.",bucket_full:"Eimer leeren und \u201EEimer geleert\u201C dr\xFCcken, dann gie\xDFt die Automatik normal weiter.",shot_missing:"Tropfer, Schlauch und Pumpe pr\xFCfen. Die anderen T\xF6pfe werden weiter gegossen.",drain_blocked:"Ablaufloch im Untersetzer pr\xFCfen. Das Wasser muss neben der Waage abtropfen.",pots_apart_thirst:"Eine Pumpe gie\xDFt beide. Durstige Pflanze an einen st\xE4rkeren Tropfer oder \xE4hnliche Pflanzen zusammenstellen.",pots_apart_dripper:"Tropfer an diesem Topf reinigen oder tauschen.",calibration_high:"So viel kann das Substrat nicht halten. Diesen Topf in den Einstellungen neu kalibrieren.",calibration_low:"Das ist zu wenig f\xFCr einen vollen Topf. Diesen Topf in den Einstellungen neu kalibrieren.",calibration_reversed:"Diesen Topf neu kalibrieren: leerer Topf, Substrat, dann voll."},why_dryback_auto:"Der n\xE4chste letzte Shot wird nach der gemessenen Rate geplant.",why_root_zone_wet:"Das Dryback-Ziel ist angehoben, bis der pH wieder stimmt.",p_short:{P0:"Morgen-Dryback",P1:"Auff\xFCllen",P2:"Halten",P3:"Abtrocknen"},planned_last:"Letzter Shot geplant {time}",shot_kinds:{p1:"P1-Shot",p2:"P2-Shot",manual:"Shot von Hand",emergency:"Notfall-Shot",flush:"Sp\xFCl-Shot"},temp_short:"Temperatur",rh_short:"Feuchte",both_off:"beides daneben",runoff_target:"Ziel {lo}\u2013{hi} % vom Substrat",substrate_target:"Ziel {lo}\u2013{hi}, aus der Zulauf-EC",dli_today:"DLI heute",dli_forecast:"Prognose {v}",light_left:"noch {d} Licht",drain_today:"heute {v} % der Shot-Menge",rate:"Rate",tank_low:"fast leer",tank_empty:"leer",per_pot:"pro Topf",runoff_day:"Abfluss",auto_irrigation_hint:"Plant jeden Shot nach dem Topfgewicht.",irrigation_enabled_hint:"Aus = Not-Aus. Dann l\xE4uft kein Shot, auch keiner von Hand.",plant:"Pflanze",measured_on:"Datum",times_feed:"zum Zulauf",aged:"stand im Untersetzer",runoff_ec_target:"Ziel Abfluss-EC",runoff_targets:"Ziel: {r} \xD7 Zulauf-EC, pH {p}",ph_delta_sub:"Deutlich unter 0 = Wurzelzone zu nass",days_no_runoff_sub:"H\xF6chstens 1\u20132 Tage",climate_switch:"Ger\xE4te automatisch schalten",climate_blueprint:"Nicht zusammen mit dem Blueprint \u201EVPD climate control\u201C betreiben.",light_switch:"Licht automatisch schalten",light_switch_hint:"Folgt der Lichtzeit, auch nach einem Stromausfall. Zum Arbeiten im Dunkeln ausschalten.",climate_waiting:"{what} wartet",climate_same:"Tag und Nacht {d}",climate_mode_auto:"Automatik",lvpd_note:"Nur zur Info, geregelt wird nach Luft-VPD",co2_note:"Ziel {lo}\u2013{hi} gilt nur mit CO\u2082-Zufuhr",sensor_silent:"Sensor liefert keinen Wert",no_power:"Kein Strommesser zugeordnet",no_power_hint:"Zuordnen unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow \u2192 Konfigurieren \u2192 Strommesser.",after_harvest:"Wird nach der Ernte berechnet",par_mapped:"Ein PAR-Sensor ist zugeordnet, PPFD kommt von dort.",zero_off:"0 = nicht verwendet",report_soon:"Geplant, noch nicht gebaut: ein Tagesbericht mit einer Karte pro Tag."},br={loading:"Loading\u2026",no_grow:"No grow configured. Add one under Settings \u2192 Devices & services \u2192 Precision Grow.",error:"Could not load grows",saved:"Saved",save_failed:"Saving failed",save:"Save",day:"Day",day_in_phase:"day in phase",tabs:{overview:"Overview",irrigation:"Irrigation",rootzone:"Root zone",climate:"Climate",nutrients:"Nutrients",log:"Grow log",reports:"Costs",settings:"Settings"},ui:gr,climate:"Climate",light:"Light",irrigation:"Irrigation",temperature:"Temperature",humidity:"Humidity",vpd:"VPD",lvpd:"Leaf VPD",dli:"DLI",brightness:"Brightness",weight:"Pot weight",dryback:"Dryback",shots_today:"Shots today",p_phase:"Day phase",water_temp:"Water temp",level:"Level",target:"target",chart_climate:"Climate 24 h",alerts:"Alerts",no_alerts:"No alerts",irrigation_locked:"Irrigation locked",irrigation_enabled:"Pump released",auto_irrigation:"Automatic irrigation",steering:"Steering",steering_mode:"Steering mode",steering_status:"Steering status",p3_dryback:"Night dryback (P3)",runoff_today:"Runoff today",next_shot:"Next shot",last_shot_planned:"Planned last shot",flow_learned:"Flow per pot",modes:{vegetative:"Vegetative",generative:"Generative",mixed:"EC veg. / dryback gen."},steering_states:{ok:"OK",peak_missed:"Pot not refilled",pot_off:"Paused: pot not on the scale",shot_missing:"Shot does not arrive",drain_blocked:"Check the drain",plant_work:"Plant work: paused",repot:"Repotting: paused",flush_pump:"Flush: move the pump",backup:"Backup mode",wilting:"Wilting risk",substrate_wet:"Substrate still wet",first_dryback:"First dryback",saturated:"Pot saturated",needs_calibration:"Calibrate the pots",inactive_phase:"Inactive in this phase",no_weight:"No weight sensor"},no_data:"No data",feed:"Feed",ec:"EC",ph:"pH",last_runoff:"Last runoff",target_ec:"Target EC",log_runoff:"Log runoff",runoff_ec:"Runoff EC (mS/cm)",runoff_ph:"Runoff pH",volume_ml:"Volume (mL)",ppm:"PPM",note:"Note",chart_feed:"Feed EC / pH 7 days",recommendations:{increase_ec:"Increase EC",keep_ec:"Keep EC",reduce_ec:"Reduce EC",flush:"Flush",check_roots:"Check roots"},mix_title:"Nutrient calculator (Ironhead)",mix_volume:"Litres to refill",mix_calculate:"Calculate",mix_stage:"Stage",mix_stages:{veg:"Veg",bloom:"Bloom",final_flush:"Final flush",seedling:"Seedling (CalMag only)"},mix_reasons:{hold:"hold last feed EC",raise:"raised by 0.2 (2 runoff logs)",lower:"lowered by 0.2 (2 runoff logs)",wait_second_log:"change waits for a 2nd runoff log",recipe:"recipe dose",final_flush:"final flush",seedling:"seedling, CalMag only",input:"entered",no_feed:"no feed"},mix_expected_ec:"Expected EC",mix_estimate:"Estimate: {v} mS/cm per mL/L",mix_dose:"dose",mix_amount:"Amount",mix_order:"Mixing order",mix_water:"Tap water",tap_ec:"Tap water EC",tap_hardness:"Tap hardness",tap_hardness_hint:"\xB0dH from your water supplier, 0 = unknown (full CalMag)",final_flush_days:"Final flush",mix_items:{calmag:"CalMag into the water first",micro:"Micro, stir",bloom:"Bloom, stir (never mix concentrates directly)",stir:"Stir the whole tank",measure_ec:"Measure EC",adjust_ph:"Adjust pH last to {low}\u2013{high}",check_ec:"Check EC again after the pH adjustment",tap_ec_high:"Tap EC {tap_ec} is high: little room for nutrients, consider mixing in RO water",target_unreachable:"Target EC needs {raw_pct} % dose: clamped to {dose_pct} %",dose_clamped:"Target EC needs only {raw_pct} % dose: clamped to {dose_pct} %",final_flush_ec_high:"Expected EC {expected_ec} above the final flush band 0\u20131 mS",hardness_unknown:"Tap hardness unknown: CalMag at full dose",hard_water_ca_mg:"Very hard water (~{ca_mg_l} mg/L Ca): no CalMag; watch Mg (Ca:Mg), add Mg only on symptoms",micro_hard_water:"Above ~70 mg/L Ca the 'Micro Hard Water' variant is meant (dealer info, unverified)",final_flush:"Final flush: no Micro/Bloom, CalMag by tap hardness only, feed EC 0\u20131 mS (Athena)",seedling:"Seedling: no Micro/Bloom yet, CalMag by tap hardness only",flush_rule:"Flush (CCI): 20\u201330 % runoff of the substrate volume with a solution about 0.5 mS below the feed EC",flush_not_water:"Not plain water: coco binds Ca/Mg, so CalMag stays in",flush_ph:"pH {low}\u2013{high}"},flush_title:"Flush",flush_recommended:"Flush recommended",flush_reasons:{ec_ratio_high:"runoff EC ratio far above the band on 2 logs",ph_lockout:"runoff pH outside 5.3\u20136.8 on 2 logs"},flush_status:"Status",flush_states:{idle:"Idle",running:"Running",complete:"Complete",stopped:"Stopped",saucer_full:"Saucer full",lights_off:"Ended: lights off",locked:"Ended: irrigation locked",max_shots:"Ended: shot limit",wait_pump:"Waiting for the pump",wait_tank:"Waiting for the pump",cancelled:"Cancelled"},flush_runoff:"Runoff per pot",flush_shots:"shots",flush_start:"Start flush",flush_move_title:"Put the pump into the flush solution",flush_move_done:"Pump is in the flush solution, start",flush_back_title:"Put the pump back into the tank",flush_back_done:"Pump is back in the tank",flush_paused:"Irrigation is paused until you confirm.",flush_cancel:"Cancel",flush_cancel_hint:"Cancel only while the pump is in the tank: normal irrigation goes on right away.",flush_check:"Check the drain container before flushing!",flush_stop:"Stop flush",flush_recipe:"Flush solution",flush_volume:"Flush volume per pot",flush_volume_hint:"Recommended now: {ml} mL. That refills the pot and gives about {p} % of the substrate as runoff.",flush_applied:"{ml} of {of} mL given",flush_after:{measure_direct:{title:"Measure the runoff right after flushing",why:"Best use the last runoff. It shows whether the flush worked."},direct_ok:{why:"Flush worked: runoff {runoff}, flush solution {given} mS/cm. Measure again tomorrow at the normal watering."},direct_high:{title:"Flush volume was not enough",why:"Runoff {runoff} mS/cm is far above the flush solution ({given}). Flush again or measure tomorrow."},measure_next:{title:"Measure the runoff the day after flushing",why:"At the normal watering. This value counts for the steering."},next_ok:{why:"Runoff after the flush on target: {runoff} mS/cm at feed {given}."},high_tank:{title:"Runoff too high again: dilute the tank",why:"Tank EC {tank} is above the target {target}. Dilute with water and set the pH again. Replace only if pH or mix are no longer right or the solution is old."},high_pot:{title:"Runoff too high again: salt builds up in the pot",why:"The tank EC {tank} is fine, do not replace the tank. More runoff per day helps, if needed a lower feed EC.",why_no_tank:"Measure the tank EC first. If it is fine, more runoff per day helps, if needed a lower feed EC."}},flush_after_title:"Measuring after the flush",tank:{title:"Log the tank",added:"Filled in (L)",added_hint:"0 = only measured or pH corrected",ec:"Measured EC (mS/cm)",ph:"Measured pH",optional:"optional",live:"sensor {v}",use:'Use in "Log the tank"',hint:"The EC you enter becomes the new starting value: the calculator holds it until the runoff suggests otherwise."},flush_after_guide:["Right after it, best the last runoff: it shows whether the flush worked. If the EC is still far above the flush solution, the volume was not enough.","The next day at the normal watering: this value counts for the steering.","Too high again? Do not replace the tank right away, measure the tank EC first.","Tank above the target: dilute with water and set the pH again. Replace only if pH or mix are no longer right or the solution is old.","Tank fine: then salt builds up in the pot. More runoff per day helps, if needed a lower feed EC."],cost_group_today:"Today",cost_group_total:"Whole grow",cost_group_other:"Other costs and result",energy_cost:"Energy cost",cost_avg:"{v} per day on average",cost_total:"Energy cost, total",kwh_total:"Energy used",cost_per_gram:"Cost per gram",extras:"Extra costs",kwh_per_device:"Energy per device, whole grow",chart_cost:"Energy cost, summed up",log_cost:"Log extra cost",amount:"Amount (\u20AC)",recent_costs:"Recent extra costs",harvest:"Harvest",wet_g:"Wet weight (g)",dry_g:"Dry weight (g)",extra_cost:"Extra costs (\u20AC)",drying_loss:"Drying loss",settings_light:"Light",lights_on:"Lights on",photoperiod:"Photoperiod veg",flower_photoperiod:"Photoperiod flower",ppfd_calibration:"PPFD estimate (without PAR sensor)",ppfd_at_full:"PPFD at 100 %",ppfd_ref_distance:"Distance at that measurement",light_distance:"Current lamp distance",ppfd_manual:"PPFD manual",ppfd_hint:"Measure PPFD once at 100 % brightness and note the distance; the panel estimates PPFD from brightness and distance.",settings_phase:"Phase",phase:"Phase",phase_now:"Current phase",apply:"Apply",confirm_phase:"Really change phase?",advance_phase:"Next phase",confirm_advance:"Really next phase?",flower_switch:"12/12 switch",flower_switch_due:"Switch to 12/12 possible (a few more days at 18 h are fine)",confirm_flower:"Switch to 12/12",confirm_flower_q:"Really switch to 12/12?",postpone_flower:"Postpone",postpone_days:"Postpone by",settings_calibration:"Calibration",cal_reservoir:"Reservoir",cal_res_hint:"Save once with an empty and once with a full tank. The distance measured right now is stored.",res_empty:"Empty",res_full:"Full",measured_now:"Measured now",stored:"stored",cal_pot:"Pot weight",reset_dryback:"Reset dryback",leaf_offset:"Leaf cooler than air by",leaf_hint:"Air minus leaf temperature (IR thermometer), for the leaf VPD.",max_shot_seconds:"Max shot duration",max_shots_per_day:"Max shots per day",max_daily_runtime:"Max pump runtime per day",max_saturation:"Max saturation",dripper_flow:"Flow per pot",dripper_flow_hint:"Measure with a measuring cup: run the pump for 60 s and enter the mL collected from one pot. Used to compute the drain per shot.",drain_last:"Runoff last shot",safety_hint:"Emergency brake, for example when a scale hangs and the pump would go on forever. The values come from pot size and flow; only enter something to override them. 0 = no limit where allowed.",settings_grow:"Grow data",container_size:"Container size",tank_volume:"Reservoir volume",power_price:"Power price",settings_tools:"Tools",test_setup:"Test setup",confirm_test_setup:"Really test? Devices switch on briefly",test_pump:"Test pump",confirm_test_pump:"Really run the pump?",no_pump:"No pump assigned",test_result:"Last test",export_csv:"Export CSV",archive_grow:"Archive grow",confirm_archive:"Really archive?",mute_alerts:"Mute alerts (1 h)",phase_timeline:"Phase timeline",flower_day:"Flower day",in_days:"in {n} days",today:"today",diary:"Diary",diary_today:"Today's entry",comment:"Comment",image:"Image (path or URL)",no_entries:"No diary entries yet",since:"since",training:{lollipopping:"Lollipopping",defoliation_1:"Defoliation 1",defoliation_2:"Defoliation 2",flush:"Flush",harvest_check:"Harvest check"},phases:{seedling:"Seedling",clone:"Clone",veg:"Veg",stretch:"Stretch",bulk:"Bulk",ripen:"Ripen",drying:"Drying"},climate_states:{off:"Off",ok:"OK",heating:"Heating",cooling:"Cooling",venting:"Venting",dehumidifying:"Dehumidifying",humidifying:"Humidifying",night_cooling:"Cooling down for the night",too_warm_no_cooling:"Too warm, no cooling device",too_cold_no_heater:"Too cold, no heater",too_humid_no_device:"Too humid, no device",too_dry_no_device:"Too dry, no humidifier",humidifier_tank_empty:"Humidifier tank empty",water_less:"VPD low: water less",sensor_error:"Sensor error"},climate_device_names:{heater:"Heater",cooler:"Cooler",humidifier:"Humidifier",dehumidifier:"Dehumidifier",exhaust:"Exhaust",humidifier_fan:"Humidifier fan"},climate_reasons:{to_center:"to the middle of the target",too_cold:"too cold",heater_boost:"heater target raised (VPD low)",too_warm:"too warm",in_band:"in target",too_humid:"too humid",vpd_low:"VPD low",too_dry:"too dry",vpd_high:"VPD high",tank_empty:"tank empty",dehumidifier_on:"dehumidifier running",lockout:"lock after dehumidifier",humidifier_on:"humidifier still on",min_off:"minimum pause",min_on:"minimum run time",unavailable:"unavailable",sensor_error:"sensor error",min_duty:"minimum air exchange",idle:"idle",run_on:"run-on",humidifier_on_fan:"with humidifier"},alert_text:{vpd_high:"VPD too high",vpd_low:"VPD too low",dli_high:"DLI too high",dli_low:"DLI too low",co2_high:"CO\u2082 too high",co2_low:"CO\u2082 too low",dryback_high:"Night dryback (P3) too high",dryback_low:"Night dryback (P3) too low",light_not_on:"Light is off or unreachable during the light period",circulation_off:"Circulation / carbon filter is off or unreachable",reservoir_low:"Reservoir low",reservoir_critical:"Reservoir critically low",irrigation_locked:"Irrigation locked ({reasons})",wilting:"Pot too dry: emergency shot",substrate_wet:"Substrate still wet: P1 delayed",no_runoff:"No runoff for {days} days",root_zone_wet:"Runoff pH below feed pH: root zone too wet",steering_needs_calibration:"Automatic irrigation needs calibration",peak_missed:"Pot not refilled: {ml} mL short",pot_off:"Irrigation paused: {pot} not on the scale",plant_work:"Plant work: irrigation paused",repot:"Repotting: irrigation paused",flush_wait_pump:"Irrigation paused: put the pump into the flush solution",flush_wait_tank:"Irrigation paused: put the pump back into the tank",scale_missing:"No reading from the scale of {pot}",backup_mode:"Backup mode: 70 % of yesterday's shots, no scale",bucket_high:"Runoff bucket about {pct} % full",bucket_critical:"Runoff bucket about {pct} % full: empty it now",bucket_full:"Runoff bucket full: emergency shots only",shot_missing:"No water arrives at {pot}",drain_blocked:"{pot} heavier than possible: runoff stays on the scale",pots_apart_thirst:"{pot} is thirstier than {other} ({points} points)",pots_apart_dripper:"{pot} gets less water than {other} ({points} points)",calibration_high:"Check calibration: {pot} holds {ml} mL water in a {size} mL pot",calibration_low:"Check calibration: {pot} holds only {ml} mL water in a {size} mL pot",calibration_reversed:"Check calibration: {pot} is heavier dry than wet",flower_switch_due:"Switch to 12/12 possible",short_day_detected:"12/12 detected ({hours} h) \u2013 flowering started? Confirm the switch",phase_switch_due:"Phase switch due: {phase} \u2192 {to}",climate_too_warm_no_cooling:"Too warm, no cooling device",climate_too_cold_no_heater:"Too cold, no heater",climate_too_humid_no_device:"Too humid, no dehumidifier or exhaust",climate_too_dry_no_device:"Too dry, no humidifier",climate_humidifier_tank_empty:"Humidifier tank empty",climate_water_less:"VPD low: watering a little less",climate_sensor_error:"Climate automation: temperature/humidity sensor unavailable"},lock_reasons:{kill_switch:"switched off",pot_off:"pot not on the scale",plant_work:"plant work",repot:"repotting",flush_pump:"pump is being moved",bucket_full:"runoff bucket full",daily_shot_cap:"daily shot limit",daily_runtime_cap:"daily runtime limit",pot_saturated:"pot saturated",substrate_saturated:"substrate saturated",reservoir_critical:"reservoir empty",reservoir_empty:"tank empty (float switch)",reservoir_sensor_unavailable:"tank float switch unavailable"},days:"days",one_day:"1 day",save_empty:"Save as empty",save_full:"Save as full",save_fc:"Pot is full",flush_need:"Needed",flush_need_value:"about {l} L for {n} plants, incl. 1 L reserve for the pump",flush_mix:"Mix",test_states:{pass:"Passed",warning:"Warning",fail:"Failed",running:"Running"},events:{climate_on:"Climate automation on",climate_off:"Climate automation off",light_on:"Light automation on",light_off:"Light automation off",climate_mode:"Climate: {from} \u2192 {to}",phase_auto:"Phase switched automatically: {from} \u2192 {to}",flush_started:"Flush started, target {ml} mL runoff per pot",flush_begun:"Flush started, {ml} mL per pot",flush_ended:"Flush ended ({status}): {shots} shots, runoff {ml} mL",transplanted:"Transplanted: first dryback 50 % before P1",repotted:"Repotted into {l} L pots",runoff:"Runoff {plant}: EC {ec}, pH {ph}",tank_measured:"Tank measured: EC {ec}, pH {ph}",tank_fill:"Tank fill {l} L: EC {ec}, pH {ph}",plant_cut:"{pot}: plant about {g} g lighter on the scale (leaves cut, net or clip)",plant_added:"{pot}: plant about {g} g heavier on the scale (support or clip added)",scale_lost:"Scale of {pot} sends no value",scale_back:"Scale of {pot} is back after {min} min",backup_started:"Backup mode started: 70 % of yesterday's shots"}},yr={loading:"Lade\u2026",no_grow:"Kein Grow eingerichtet. Unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow hinzuf\xFCgen.",error:"Grows konnten nicht geladen werden",saved:"Gespeichert",save_failed:"Speichern fehlgeschlagen",save:"Speichern",day:"Tag",day_in_phase:"Tag in der Phase",tabs:{overview:"\xDCbersicht",irrigation:"Bew\xE4sserung",rootzone:"Wurzelzone",climate:"Klima",nutrients:"N\xE4hrstoffe",log:"Grow-Log",reports:"Kosten",settings:"Einstellungen"},ui:_r,climate:"Klima",light:"Licht",irrigation:"Bew\xE4sserung",temperature:"Temperatur",humidity:"Luftfeuchte",vpd:"VPD",lvpd:"Blatt-VPD",dli:"DLI",brightness:"Helligkeit",weight:"Topfgewicht",dryback:"Dryback",shots_today:"Shots heute",p_phase:"Tagesphase",water_temp:"Wasser",level:"F\xFCllstand",target:"Ziel",chart_climate:"Klima 24 h",alerts:"Warnungen",no_alerts:"Keine Warnungen",irrigation_locked:"Bew\xE4sserung gesperrt",irrigation_enabled:"Pumpe freigegeben",auto_irrigation:"Automatische Bew\xE4sserung",steering:"Steuerung",steering_mode:"Steuerungsart",steering_status:"Steuerungsstatus",p3_dryback:"Nacht-Dryback (P3)",runoff_today:"Abfluss heute",next_shot:"N\xE4chster Shot",last_shot_planned:"Geplanter letzter Shot",flow_learned:"Durchfluss pro Topf",modes:{vegetative:"Vegetativ",generative:"Generativ",mixed:"EC veg. / Dryback gen."},steering_states:{ok:"OK",peak_missed:"Topf nicht voll",pot_off:"Pausiert: Topf nicht auf der Waage",shot_missing:"Shot kommt nicht an",drain_blocked:"Ablauf pr\xFCfen",plant_work:"Pflanzenarbeit: pausiert",repot:"Umtopfen: pausiert",flush_pump:"Sp\xFClen: Pumpe umstellen",backup:"Notbetrieb",wilting:"Welkegefahr",substrate_wet:"Substrat noch nass",first_dryback:"Erster Dryback",saturated:"Topf ges\xE4ttigt",needs_calibration:"T\xF6pfe kalibrieren",inactive_phase:"In dieser Phase inaktiv",no_weight:"Kein Gewichtssensor"},no_data:"Keine Daten",feed:"N\xE4hrl\xF6sung",ec:"EC",ph:"pH",last_runoff:"Letzter Abfluss",target_ec:"Ziel-EC",log_runoff:"Abfluss erfassen",runoff_ec:"Abfluss-EC (mS/cm)",runoff_ph:"Abfluss-pH",volume_ml:"Menge (mL)",ppm:"PPM",note:"Notiz",chart_feed:"EC / pH N\xE4hrl\xF6sung 7 Tage",recommendations:{increase_ec:"EC erh\xF6hen",keep_ec:"EC beibehalten",reduce_ec:"EC senken",flush:"Sp\xFClen",check_roots:"Wurzeln pr\xFCfen"},mix_title:"N\xE4hrstoffrechner (Ironhead)",mix_volume:"Liter zum Nachf\xFCllen",mix_calculate:"Berechnen",mix_stage:"Stufe",mix_stages:{veg:"Wachstum",bloom:"Bl\xFCte",final_flush:"Endsp\xFClung",seedling:"S\xE4mling (nur CalMag)"},mix_reasons:{hold:"wie letzte Tankf\xFCllung",raise:"um 0,2 erh\xF6ht nach 2 Abfluss-Messungen",lower:"um 0,2 gesenkt nach 2 Abfluss-Messungen",wait_second_log:"\xC4nderung wartet auf die 2. Abfluss-Messung",recipe:"Rezeptdosis",final_flush:"Endsp\xFClung",seedling:"S\xE4mling, nur CalMag",input:"eingegeben",no_feed:"keine D\xFCngung"},mix_expected_ec:"Erwartete EC",mix_estimate:"Sch\xE4tzung: {v} mS/cm je mL/L",mix_dose:"Dosis",mix_amount:"Menge",mix_order:"Mischreihenfolge",mix_water:"Leitungswasser",tap_ec:"Leitungswasser-EC",tap_hardness:"Wasserh\xE4rte",tap_hardness_hint:"Laut Wasserversorger. 0 = unbekannt, dann volle CalMag-Dosis.",final_flush_days:"Endsp\xFClung",mix_items:{calmag:"Zuerst CalMag ins Wasser",micro:"Micro, umr\xFChren",bloom:"Bloom, umr\xFChren (Konzentrate nie direkt mischen)",stir:"Ganzen Tank umr\xFChren",measure_ec:"EC messen",adjust_ph:"pH zuletzt auf {low}\u2013{high} einstellen",check_ec:"EC nach dem pH-Einstellen nochmal pr\xFCfen",tap_ec_high:"Leitungswasser-EC {tap_ec} ist hoch: wenig Spielraum, ggf. Osmosewasser beimischen",target_unreachable:"Ziel-EC braucht {raw_pct} % Dosis: auf {dose_pct} % begrenzt",dose_clamped:"Ziel-EC braucht nur {raw_pct} % Dosis: auf {dose_pct} % begrenzt",final_flush_ec_high:"Erwartete EC {expected_ec} \xFCber dem Endsp\xFCl-Band 0\u20131 mS",hardness_unknown:"Wasserh\xE4rte unbekannt: CalMag in voller Dosis",hard_water_ca_mg:"Sehr hartes Wasser (~{ca_mg_l} mg/L Ca): kein CalMag; auf Mg achten (Ca:Mg), Mg nur bei Mangelsymptomen",micro_hard_water:"\xDCber ~70 mg/L Ca ist 'Micro Hard Water' gedacht (H\xE4ndlerangabe, nicht gepr\xFCft)",final_flush:"Endsp\xFClung: kein Micro/Bloom, CalMag nur nach Wasserh\xE4rte, Zulauf-EC 0\u20131 mS/cm (Athena)",seedling:"S\xE4mling: noch kein Micro/Bloom, CalMag nur nach Wasserh\xE4rte",flush_rule:"Sp\xFClen (CCI): 20\u201330 % Abfluss des Substratvolumens mit einer L\xF6sung ca. 0,5 mS/cm unter der Zulauf-EC",flush_not_water:"Kein reines Wasser: Coco bindet Ca/Mg, CalMag bleibt drin",flush_ph:"pH {low}\u2013{high}"},flush_title:"Sp\xFClen",flush_recommended:"Sp\xFClen empfohlen",flush_reasons:{ec_ratio_high:"Abfluss-EC bei 2 Messungen weit \xFCber dem Ziel",ph_lockout:"Abfluss-pH bei 2 Messungen au\xDFerhalb 5,3\u20136,8"},flush_status:"Status",flush_states:{idle:"Inaktiv",running:"L\xE4uft",complete:"Fertig",stopped:"Gestoppt",saucer_full:"Untersetzer voll",lights_off:"Beendet: Licht aus",locked:"Beendet: Bew\xE4sserung gesperrt",max_shots:"Beendet: Shot-Limit",wait_pump:"Wartet auf die Pumpe",wait_tank:"Wartet auf die Pumpe",cancelled:"Abgebrochen"},flush_runoff:"Abfluss pro Topf",flush_shots:"Shots",flush_start:"Sp\xFClung starten",flush_move_title:"Pumpe in die Sp\xFCl-N\xE4hrl\xF6sung stellen",flush_move_done:"Pumpe steht in der Sp\xFCl-N\xE4hrl\xF6sung, starten",flush_back_title:"Pumpe zur\xFCck in den Tank stellen",flush_back_done:"Pumpe steht wieder im Tank",flush_paused:"Bew\xE4sserung pausiert, bis du best\xE4tigst.",flush_cancel:"Abbrechen",flush_cancel_hint:"Abbrechen nur, wenn die Pumpe im Tank steht: Die normale Bew\xE4sserung l\xE4uft sofort weiter.",flush_check:"Pr\xFCfe vor dem Sp\xFClen den Drain-Beh\xE4lter!",flush_stop:"Sp\xFClung stoppen",flush_recipe:"Sp\xFCl-N\xE4hrl\xF6sung",flush_volume:"Sp\xFClmenge pro Topf",flush_volume_hint:"Empfehlung gerade: {ml} mL. Das f\xFCllt den Topf auf und bringt etwa {p} % vom Substrat als Abfluss.",flush_applied:"{ml} von {of} mL gegeben",flush_after:{measure_direct:{title:"Abfluss direkt nach dem Sp\xFClen messen",why:"Am besten den letzten Abfluss. Er zeigt, ob das Sp\xFClen gewirkt hat."},direct_ok:{why:"Sp\xFClen hat gewirkt: Abfluss {runoff}, Sp\xFCl-N\xE4hrl\xF6sung {given} mS/cm. Morgen beim normalen Gie\xDFen noch einmal messen."},direct_high:{title:"Sp\xFClmenge hat nicht gereicht",why:"Abfluss {runoff} mS/cm liegt weit \xFCber der Sp\xFCl-N\xE4hrl\xF6sung ({given}). Noch einmal sp\xFClen oder morgen messen."},measure_next:{title:"Abfluss am Tag nach dem Sp\xFClen messen",why:"Beim normalen Gie\xDFen. Dieser Wert z\xE4hlt f\xFCr die Steuerung."},next_ok:{why:"Abfluss nach dem Sp\xFClen im Ziel: {runoff} mS/cm bei Zulauf {given}."},high_tank:{title:"Abfluss wieder zu hoch: Tank verd\xFCnnen",why:"Tank-EC {tank} liegt \xFCber dem Ziel {target}. Mit Wasser verd\xFCnnen und pH neu einstellen. Tauschen nur, wenn pH oder Mischung nicht mehr stimmen oder die L\xF6sung alt ist."},high_pot:{title:"Abfluss wieder zu hoch: Salz sammelt sich im Topf",why:"Die Tank-EC {tank} passt, den Tank nicht tauschen. Mehr Abfluss pro Tag hilft, notfalls eine niedrigere Zulauf-EC.",why_no_tank:"Miss zuerst die Tank-EC. Passt sie, hilft mehr Abfluss pro Tag, notfalls eine niedrigere Zulauf-EC."}},flush_after_title:"Nach dem Sp\xFClen messen",tank:{title:"Tank eintragen",added:"Nachgef\xFCllt (L)",added_hint:"0 = nur gemessen oder pH korrigiert",ec:"Gemessene EC (mS/cm)",ph:"Gemessener pH",optional:"optional",live:"Sensor {v}",use:"In \u201ETank eintragen\u201C \xFCbernehmen",hint:"Deine eingetragene EC wird zum neuen Ausgangswert: Der Rechner h\xE4lt sie, bis der Abfluss etwas anderes nahelegt."},flush_after_guide:["Direkt danach, am besten den letzten Abfluss: Er zeigt, ob das Sp\xFClen gewirkt hat. Ist die EC noch weit \xFCber der Sp\xFCl-N\xE4hrl\xF6sung, hat die Menge nicht gereicht.","Am n\xE4chsten Tag beim normalen Gie\xDFen: Dieser Wert z\xE4hlt f\xFCr die Steuerung.","Wieder zu hoch? Den Tank nicht sofort tauschen, zuerst die Tank-EC messen.","Tank \xFCber dem Ziel: mit Wasser verd\xFCnnen und pH neu einstellen. Tauschen nur, wenn pH oder Mischung nicht mehr stimmen oder die L\xF6sung alt ist.","Tank passt: Dann sammelt sich Salz im Topf. Dagegen hilft mehr Abfluss pro Tag, notfalls eine niedrigere Zulauf-EC."],cost_group_today:"Heute",cost_group_total:"Gesamter Grow",cost_group_other:"Sonstiges und Ergebnis",energy_cost:"Stromkosten",cost_avg:"im Schnitt {v} pro Tag",cost_total:"Stromkosten gesamt",kwh_total:"Stromverbrauch",cost_per_gram:"Kosten pro Gramm",extras:"Sonstige Kosten",kwh_per_device:"Stromverbrauch pro Ger\xE4t, gesamter Grow",chart_cost:"Stromkosten, aufsummiert",log_cost:"Kosten erfassen",amount:"Betrag (\u20AC)",recent_costs:"Letzte Kosten",harvest:"Ernte",wet_g:"Nass (g)",dry_g:"Trocken (g)",extra_cost:"Sonstige Kosten (\u20AC)",drying_loss:"Trocknungsverlust",settings_light:"Licht",lights_on:"Licht an",photoperiod:"Photoperiode Wachstum",flower_photoperiod:"Photoperiode Bl\xFCte",ppfd_calibration:"PPFD-Sch\xE4tzung (ohne PAR-Sensor)",ppfd_at_full:"PPFD bei 100 %",ppfd_ref_distance:"Abstand bei dieser Messung",light_distance:"Aktueller Lampenabstand",ppfd_manual:"PPFD manuell",ppfd_hint:"Einmal PPFD bei 100 % Helligkeit messen und den Abstand notieren; daraus sch\xE4tzt die Integration PPFD aus Helligkeit und Abstand.",settings_phase:"Phase",phase:"Phase",phase_now:"Aktuelle Phase",apply:"\xDCbernehmen",confirm_phase:"Phase wirklich \xE4ndern?",advance_phase:"N\xE4chste Phase",confirm_advance:"Wirklich n\xE4chste Phase?",flower_switch:"Umstellung 12/12",flower_switch_due:"Wechsel auf 12/12 m\xF6glich (ein paar Tage mehr mit 18 h sind kein Problem)",confirm_flower:"Auf 12/12 umstellen",confirm_flower_q:"Wirklich auf 12/12?",postpone_flower:"Verschieben",postpone_days:"Verschieben um",settings_calibration:"Kalibrieren",cal_reservoir:"Tank",cal_res_hint:"Einmal bei leerem und einmal bei vollem Tank speichern. \xDCbernommen wird der gerade gemessene Abstand.",res_empty:"Leer",res_full:"Voll",measured_now:"Jetzt gemessen",stored:"gespeichert",cal_pot:"Topfgewicht",reset_dryback:"Dryback zur\xFCcksetzen",leaf_offset:"Blatt k\xFChler als Luft um",leaf_hint:"Lufttemperatur minus Blatttemperatur, mit dem IR-Thermometer gemessen. F\xFCr den Blatt-VPD.",max_shot_seconds:"Max. Shot-Dauer",max_shots_per_day:"Max. Shots pro Tag",max_daily_runtime:"Max. Pumpenlaufzeit pro Tag",max_saturation:"Max. S\xE4ttigung",dripper_flow:"Durchfluss pro Topf",dripper_flow_hint:"Mit einem Messbecher messen: Pumpe 60 s laufen lassen und die Menge (mL) eines Topfes eintragen. Grundlage f\xFCr den Abfluss pro Shot.",drain_last:"Abfluss letzter Shot",safety_hint:"Notbremse, zum Beispiel wenn eine Waage h\xE4ngt und die Pumpe sonst endlos liefe. Die Werte ergeben sich aus Topfgr\xF6\xDFe und Durchfluss, eintragen musst du nur etwas, um sie zu \xFCberschreiben. 0 = unbegrenzt, wo erlaubt.",settings_grow:"Grow-Daten",container_size:"Topfgr\xF6\xDFe",tank_volume:"Tankvolumen",power_price:"Strompreis",settings_tools:"Werkzeuge",test_setup:"Setup testen",confirm_test_setup:"Wirklich testen? Ger\xE4te schalten kurz",test_pump:"Pumpe testen",confirm_test_pump:"Pumpe wirklich starten?",no_pump:"Keine Pumpe zugeordnet",test_result:"Letzter Test",export_csv:"CSV exportieren",archive_grow:"Grow archivieren",confirm_archive:"Wirklich archivieren?",mute_alerts:"Warnungen 1 h stumm",phase_timeline:"Phasenverlauf",flower_day:"Bl\xFCtetag",in_days:"in {n} Tagen",today:"heute",diary:"Tagebuch",diary_today:"Eintrag f\xFCr heute",comment:"Kommentar",image:"Bild (Pfad oder URL)",no_entries:"Noch keine Tagebucheintr\xE4ge",since:"seit",training:{lollipopping:"Lollipopping",defoliation_1:"Entlauben 1",defoliation_2:"Entlauben 2",flush:"Sp\xFClen",harvest_check:"Erntecheck"},phases:{seedling:"S\xE4mling",clone:"Steckling",veg:"Wachstum",stretch:"Stretch",bulk:"Bl\xFCte",ripen:"Reife",drying:"Trocknung"},climate_states:{off:"Aus",ok:"OK",heating:"Heizt",cooling:"K\xFChlt",venting:"L\xFCftet",dehumidifying:"Entfeuchtet",humidifying:"Befeuchtet",night_cooling:"K\xFChlt f\xFCr die Nacht ab",too_warm_no_cooling:"Zu warm, keine K\xFChlung",too_cold_no_heater:"Zu kalt, keine Heizung",too_humid_no_device:"Zu feucht, kein Ger\xE4t",too_dry_no_device:"Zu trocken, kein Befeuchter",humidifier_tank_empty:"Befeuchter-Tank leer",water_less:"VPD niedrig: weniger gie\xDFen",sensor_error:"Sensorfehler"},climate_device_names:{heater:"Heizung",cooler:"K\xFChlung",humidifier:"Befeuchter",dehumidifier:"Entfeuchter",exhaust:"Abluft",humidifier_fan:"Befeuchter-L\xFCfter"},climate_reasons:{to_center:"l\xE4uft bis zur Zielmitte",too_cold:"zu kalt",heater_boost:"Heizziel angehoben (VPD niedrig)",too_warm:"zu warm",in_band:"im Ziel",too_humid:"zu feucht",vpd_low:"VPD niedrig",too_dry:"zu trocken",vpd_high:"VPD hoch",tank_empty:"Tank leer",dehumidifier_on:"Entfeuchter l\xE4uft",lockout:"Sperre nach Entfeuchter",humidifier_on:"Befeuchter noch an",min_off:"Mindestpause",min_on:"Mindestlaufzeit",unavailable:"nicht erreichbar",sensor_error:"Sensorfehler",min_duty:"Mindest-Luftwechsel",idle:"Ruhe",run_on:"Nachlauf",humidifier_on_fan:"mit Befeuchter"},alert_text:{vpd_high:"VPD zu hoch",vpd_low:"VPD zu niedrig",dli_high:"DLI zu hoch",dli_low:"DLI zu niedrig",co2_high:"CO\u2082 zu hoch",co2_low:"CO\u2082 zu niedrig",dryback_high:"Nacht-Dryback (P3) zu hoch",dryback_low:"Nacht-Dryback (P3) zu niedrig",light_not_on:"Licht ist in der Lichtzeit aus oder nicht erreichbar",circulation_off:"Umluft / Filter ist aus oder nicht erreichbar",reservoir_low:"Tank fast leer",reservoir_critical:"Tank leer",irrigation_locked:"Bew\xE4sserung gesperrt ({reasons})",wilting:"Topf zu trocken: Notfall-Shot",substrate_wet:"Substrat noch nass: P1 verschoben",no_runoff:"Seit {days} Tagen kein Abfluss",root_zone_wet:"Abfluss-pH unter Zulauf-pH: Wurzelzone zu nass",steering_needs_calibration:"Automatik braucht Kalibrierung",peak_missed:"Topf wird nicht voll: es fehlen {ml} mL",pot_off:"Bew\xE4sserung pausiert: {pot} nicht auf der Waage",plant_work:"Pflanzenarbeit: Bew\xE4sserung pausiert",repot:"Umtopfen: Bew\xE4sserung pausiert",flush_wait_pump:"Bew\xE4sserung pausiert: Pumpe in die Sp\xFCl-N\xE4hrl\xF6sung stellen",flush_wait_tank:"Bew\xE4sserung pausiert: Pumpe zur\xFCck in den Tank stellen",scale_missing:"Keine Werte von der Waage {pot}",backup_mode:"Notbetrieb: 70 % der Shots von gestern, keine Waage",bucket_high:"Abflusseimer etwa {pct} % voll",bucket_critical:"Abflusseimer etwa {pct} % voll: jetzt leeren",bucket_full:"Abflusseimer voll: nur noch Notfall-Shots",shot_missing:"Bei {pot} kommt kein Wasser an",drain_blocked:"{pot} schwerer als m\xF6glich: Abfluss bleibt auf der Waage",pots_apart_thirst:"{pot} hat mehr Durst als {other} ({points} Punkte)",pots_apart_dripper:"{pot} bekommt weniger Wasser als {other} ({points} Punkte)",calibration_high:"Kalibrierung pr\xFCfen: {pot} fasst laut Werten {ml} mL Wasser bei {size} mL Topfgr\xF6\xDFe",calibration_low:"Kalibrierung pr\xFCfen: {pot} fasst laut Werten nur {ml} mL Wasser bei {size} mL Topfgr\xF6\xDFe",calibration_reversed:"Kalibrierung pr\xFCfen: {pot} ist trocken schwerer als nass",flower_switch_due:"Wechsel auf 12/12 m\xF6glich",short_day_detected:"12/12 erkannt ({hours} h) \u2013 Bl\xFCte gestartet? Umstellung best\xE4tigen",phase_switch_due:"Phasenwechsel f\xE4llig: {phase} \u2192 {to}",climate_too_warm_no_cooling:"Zu warm, keine K\xFChlung",climate_too_cold_no_heater:"Zu kalt, keine Heizung",climate_too_humid_no_device:"Zu feucht, kein Entfeuchter und keine Abluft",climate_too_dry_no_device:"Zu trocken, kein Befeuchter",climate_humidifier_tank_empty:"Befeuchter-Tank leer",climate_water_less:"VPD niedrig: es wird etwas weniger gegossen",climate_sensor_error:"Klimaautomatik: Temperatur-/Feuchtesensor nicht erreichbar"},lock_reasons:{kill_switch:"ausgeschaltet",pot_off:"Topf nicht auf der Waage",plant_work:"Pflanzenarbeit",repot:"Umtopfen",flush_pump:"Pumpe wird umgestellt",bucket_full:"Abflusseimer voll",daily_shot_cap:"Tageslimit Shots",daily_runtime_cap:"Tageslimit Laufzeit",pot_saturated:"Topf ges\xE4ttigt",substrate_saturated:"Substrat ges\xE4ttigt",reservoir_critical:"Tank leer",reservoir_empty:"Tank leer (Schwimmer)",reservoir_sensor_unavailable:"Tank-Schwimmer nicht erreichbar"},days:"Tage",one_day:"1 Tag",save_empty:"Als leer speichern",save_full:"Als voll speichern",save_fc:"Topf ist voll",flush_need:"Bedarf",flush_need_value:"ca. {l} L f\xFCr {n} Pflanzen, inkl. 1 L Reserve f\xFCr die Pumpe",flush_mix:"Mischung",test_states:{pass:"Bestanden",warning:"Warnung",fail:"Fehlgeschlagen",running:"L\xE4uft"},events:{climate_on:"Klimaautomatik an",climate_off:"Klimaautomatik aus",light_on:"Lichtautomatik an",light_off:"Lichtautomatik aus",climate_mode:"Klima: {from} \u2192 {to}",phase_auto:"Phase automatisch gewechselt: {from} \u2192 {to}",flush_started:"Sp\xFClung gestartet, Ziel {ml} mL Abfluss pro Topf",flush_begun:"Sp\xFClung gestartet, {ml} mL pro Topf",flush_ended:"Sp\xFClung beendet ({status}): {shots} Shots, Abfluss {ml} mL",transplanted:"Umgetopft: erster Dryback 50 % vor P1",repotted:"Umgetopft, neue Topfgr\xF6\xDFe {l} L",runoff:"Abfluss {plant}: EC {ec}, pH {ph}",tank_measured:"Tank gemessen: EC {ec}, pH {ph}",tank_fill:"Tankf\xFCllung {l} L: EC {ec}, pH {ph}",plant_cut:"{pot}: Pflanze etwa {g} g leichter auf der Waage (entlaubt, Netz oder Clip)",plant_added:"{pot}: Pflanze etwa {g} g schwerer auf der Waage (St\xFCtze oder Clip dazu)",scale_lost:"Waage {pot} liefert keinen Wert",scale_back:"Waage {pot} nach {min} min wieder da",backup_started:"Notbetrieb gestartet: 70 % der Shots von gestern"}};function on(t){return(t||"en").split("-")[0]==="de"?yr:br}function _(t,e){return t.replace(/\{(\w+)\}/g,(n,r)=>String(e[r]??""))}function ln(t,e){let n=e.key?t.alert_text[e.key]:void 0;if(!n)return e.message;let r=e.params??{};return _(n,{reasons:(r.reasons??[]).map(s=>t.lock_reasons[s]??s).join(", "),phase:t.phases[r.phase]??r.phase??"",to:r.to?t.phases[r.to]??r.to:"\u2013",days:r.days!=null?String(r.days):"",hours:r.hours!=null?String(r.hours):"",pot:r.pot??"",ml:r.ml!=null?String(r.ml):"",size:r.size!=null?String(r.size):"",other:r.other??"",points:r.points!=null?String(r.points):"",pct:r.pct!=null?String(r.pct):""})}var at=3600*1e3,W=24*at,he=60*1e3,A={s1:"var(--pg-s1)",s2:"var(--pg-s2)",s3:"var(--pg-s3)",s4:"var(--pg-s4)",s5:"var(--pg-s5)",s6:"var(--pg-s6)"},me=[A.s2,A.s3,A.s4,A.s5];function K(t){if(!t)return null;let e=Date.parse(t);return isNaN(e)?null:e}function Et(t,e=Date.now()){let n=K(t?.lights_on),r=K(t?.lights_off);if(!t||n===null||r===null||r<=n)return null;let s=t.phase_times??{},i=t.phase??"P3",a=K(s.P1)??K(t.first_shot_at)??(i==="P0"?Math.max(e+he,n+at):n+at),l=K(s.P2)??(i==="P1"?Math.max(e+he,a+at):a+2*at),o=K(s.P3)??K(t.planned_last_shot_at)??r-2*at;return i==="P2"&&K(s.P3)===null&&(o=Math.max(e+he,o)),a<n&&(a=n+at),a=Math.min(Math.max(a,n),r),l=Math.min(Math.max(l,a),r),o=Math.min(Math.max(o,l),r),{on:n,off:r,current:i,phases:[["P0",n,a],["P1",a,l],["P2",l,o],["P3",o,r]].filter(([,c,h])=>h>c).map(([c,h,m])=>({phase:c,start:h,end:m,future:h>e}))}}function vr(t,e,n){let r=`pot${e+1}_weight`;return n&&t.grow.entities[r]?r:"weight"}function un(t){let e=["weight"],n=t.grow.pots?.length??0;if(n>1)for(let r=1;r<=n;r++)e.push(`pot${r}_weight`);return e}function Yt(t,e=0,n=240,r=!1){let i=t.t.ui,a=Date.now(),l=a-W,o=vr(t,e,r),d=t.points(o),c=d.filter(([b])=>b>=l),h=d.filter(([b])=>b<l&&b>=l-W).map(([b,x])=>[b+W,x]),m=t.grow.pots?.[e],f=m?.field_capacity??(e===0?t.grow.calibration?.field_capacity??null:null),v=m?.dry_weight??(e===0?t.grow.calibration?.dry_weight??null:null),w=t.grow.history?.pot_targets?.[e],$=w?.w_peak_target??(t.grow.history?.day?.phase==="P1"?f??w?.w_peak:w?.w_peak??f),y=t.band("dryback_p3"),S=[{label:i.today,color:A.s1,points:c,kind:"line"}];h.length&&S.push({label:i.yesterday,color:A.s1,points:h,dashed:!0});let E=[],N=[];if(f!=null&&E.push({y:f,label:i.fc}),w?.w_peak_target!=null&&f!=null&&Math.abs(w.w_peak_target-f)>(v!=null?(f-v)*.06:5)&&E.push({y:w.w_peak_target,label:i.peak_target}),$!=null&&v!=null&&$>v&&y){let b=x=>$-($-v)*(x/100);N.push({label:`${i.dryback_target} ${t.number(y[0],0)}\u2013${t.number(y[1],0)} %`,points:[[l,b(y[1]),b(y[0])],[a,b(y[1]),b(y[0])]]}),E.push({y:b(t.grow.emergency_dryback??y[1]+10),label:i.wilt,tone:"critical"})}let k=[],P=Et(t.grow.history?.day,a);if(P){k.push({start:P.off-W,end:P.on,label:i.night,shade:3}),k.push({start:P.on-W,end:P.off-W,label:i.dryback_day,shade:0});for(let b of P.phases)k.push({start:b.start,end:b.end,label:b.phase,title:i.p_desc[b.phase],shade:b.phase==="P1"?1:0});k.push({start:P.off,end:P.on+W,label:i.night,shade:3})}let g=(t.grow.history?.shots??[]).map(b=>({t:Date.parse(b.ts),label:`${i.shot_kinds[b.kind]??i.shot} ${t.number(b.ml,0)} mL`}));return u`<pg-plot .series=${S} .areas=${N} .rules=${E} .spans=${k} .markers=${g}
    .start=${l} .end=${a} .height=${n} unit="g" .decimals=${0} .lang=${t.lang}
    no-data=${t.has(o)?i.missing_history:t.absent("weight").title}></pg-plot>`}function dn(t){return new Date(`${t}T00:00:00`).getTime()}function cn(t){let e=t.t.ui,n=(t.grow.history?.nights??[]).filter(l=>l.dryback!=null),r=t.band("dryback_p3");if(!n.length)return u`<div class="empty">${e.missing_nights}</div>`;let s=n.map(l=>[dn(l.date),l.dryback]),i=Math.min(s[0][0],Date.now()-14*W),a=s[s.length-1][0]+W;return u`<pg-plot days zero .series=${[{label:t.t.p3_dryback,color:A.s1,points:s,kind:"bars",inBand:l=>!r||l>=r[0]&&l<=r[1]}]} .areas=${r?[{label:t.t.ui.dryback_target,points:[[i,r[0],r[1]],[a,r[0],r[1]]]}]:[]}
    .start=${i} .end=${a} .height=${180} unit="%" .decimals=${1} .lang=${t.lang}></pg-plot>`}function pn(t){let e=t.t.ui,n=(t.grow.history?.runoff_days??[]).filter(l=>l.pct!=null),r=t.band("runoff_pct");if(!n.length)return u`<div class="empty">${e.missing_runoff_days}</div>`;let s=n.map(l=>[dn(l.date),l.pct]),i=Math.min(s[0][0],Date.now()-14*W),a=s[s.length-1][0]+W;return u`<pg-plot days zero .series=${[{label:e.runoff_day,color:A.s1,points:s,kind:"bars",inBand:l=>!r||l>=r[0]&&l<=r[1]}]} .areas=${r?[{label:t.t.target,points:[[i,r[0],r[1]],[a,r[0],r[1]]]}]:[]}
    .start=${i} .end=${a} .height=${170} unit="%" .decimals=${1} .lang=${t.lang}></pg-plot>`}var F={l:40,r:12,t:10,b:30};function hn(t){return .6108*Math.exp(17.27*t/(t+237.3))}function wr(t,e){return hn(t)*(1-e/100)}function $r(t,e){return 100*(1-e/hn(t))}var zt=class extends R{constructor(){super(...arguments);this.band=null;this.tempBand=null;this.current=null;this.trail=[];this.labels={zone:"Target",humid:"too humid",dry:"too dry",now:"Now",trail:"24 h"};this.lang="en";this._w=0}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(n=>{let r=Math.round(n[0].contentRect.width);r&&r!==this._w&&(this._w=r)}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}render(){let n=this._w||400,r=Math.round(Math.min(320,Math.max(220,n*.62))),s=n-F.l-F.r,i=r-F.t-F.b,a=[...this.trail.map(g=>g[0]),...this.current?[this.current.t]:[],...this.tempBand??[]],l=Math.floor(Math.min(18,...a)-1),o=Math.ceil(Math.max(32,...a)+1),d=30,c=90,h=g=>F.l+(g-l)/(o-l)*s,m=g=>F.t+i-(Math.min(c,Math.max(d,g))-d)/(c-d)*i,f=40,v=g=>Array.from({length:f+1},(b,x)=>{let L=l+(o-l)*x/f;return[h(L),m($r(L,g))]}),w=g=>g.map(([b,x])=>`${b.toFixed(1)},${x.toFixed(1)}`).join(" "),$=p,y=p,S=p;if(this.band){let g=v(this.band[0]),b=v(this.band[1]);$=T`<polygon class="zone" points=${w([...g,...[...b].reverse()])}></polygon>
        <polyline class="iso" points=${w(g)}></polyline><polyline class="iso" points=${w(b)}></polyline>`,y=T`<polygon class="humid" points=${w([...g,[h(o),m(c)],[h(l),m(c)]])}></polygon>`,S=T`<polygon class="dry" points=${w([...b,[h(o),m(d)],[h(l),m(d)]])}></polygon>`}let E=[];for(let g=Math.ceil(l/2)*2;g<=o;g+=n<420?4:2)E.push(g);let N=[30,45,60,75,90],k=this.current,P=k?wr(k.t,k.rh):null;return u`
      <svg width=${n} height=${r} viewBox="0 0 ${n} ${r}" role="img"
        aria-label=${k?`${this.labels.now}: ${k.t} \xB0C, ${k.rh} %, VPD ${P?.toFixed(2)} kPa`:this.labels.zone}>
        ${y}${S}${$}
        ${this.tempBand?T`<rect class="tband" x=${h(this.tempBand[0])} y=${F.t}
          width=${Math.max(0,h(this.tempBand[1])-h(this.tempBand[0]))} height=${i}></rect>`:p}
        ${N.map(g=>T`<line class="grid" x1=${F.l} x2=${F.l+s} y1=${m(g)} y2=${m(g)}></line>
          <text class="tick" x=${F.l-6} y=${m(g)+4} text-anchor="end">${g} %</text>`)}
        ${E.map(g=>T`<text class="tick" x=${h(g)} y=${r-12} text-anchor="middle">${g}°</text>`)}
        ${this.band?T`
          <text class="region" x=${F.l+8} y=${F.t+16}>${this.labels.humid}</text>
          <text class="region" x=${F.l+s-8} y=${F.t+i-8} text-anchor="end">${this.labels.dry}</text>`:p}
        ${this.trail.length>1?T`<polyline class="trail" points=${w(this.trail.map(([g,b])=>[h(g),m(b)]))}></polyline>`:p}
        ${k?T`<circle class="now-ring" cx=${h(k.t)} cy=${m(k.rh)} r="9"></circle>
          <circle class="now" cx=${h(k.t)} cy=${m(k.rh)} r="5"></circle>`:p}
      </svg>
      <div class="legend">
        ${this.band?u`<span><i class="sw zone"></i>${this.labels.zone} ${this._kpa(this.band[0])}–${this._kpa(this.band[1])} kPa</span>`:p}
        <span><i class="sw trail"></i>${this.labels.trail}</span>
        ${k?u`<span><i class="sw now"></i>${this.labels.now}
          <b>${k.t.toLocaleString(this.lang,{maximumFractionDigits:1})} °C · ${Math.round(k.rh)} % ·
          ${this._kpa(P)} kPa</b></span>`:p}
      </div>`}_kpa(n){return n.toLocaleString(this.lang,{minimumFractionDigits:2,maximumFractionDigits:2})}};zt.properties={band:{attribute:!1},tempBand:{attribute:!1},current:{attribute:!1},trail:{attribute:!1},labels:{attribute:!1},lang:{type:String},_w:{state:!0}},zt.styles=I`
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
  `;customElements.get("pg-vpd-map")||customElements.define("pg-vpd-map",zt);function dt(t,e){let n=Date.now(),r=n-e*3600*1e3,s=Math.min(...t.map(i=>i.points[0]?.[0]??1/0));return[isFinite(s)?Math.max(r,s):r,n]}function Z(t){return async e=>{e.preventDefault();let n=e.target,r=n.querySelector("button[type=submit]");r&&(r.disabled=!0);try{await t(n)&&n.reset()}finally{r&&(r.disabled=!1)}}}var xr=5e3,At=class extends R{constructor(){super(...arguments);this.label="";this.confirmLabel="";this.disabled=!1;this._armed=!1}disconnectedCallback(){super.disconnectedCallback(),this._timer&&window.clearTimeout(this._timer)}_click(){if(!this.disabled){if(!this._armed){this._armed=!0,this._timer=window.setTimeout(()=>this._armed=!1,xr);return}this._timer&&window.clearTimeout(this._timer),this._armed=!1,this.dispatchEvent(new CustomEvent("confirmed",{bubbles:!0,composed:!0}))}}render(){return u`<button class=${this._armed?"armed":""} ?disabled=${this.disabled}
      @click=${this._click}>${this._armed?this.confirmLabel:this.label}</button>`}};At.properties={label:{type:String},confirmLabel:{type:String,attribute:"confirm-label"},disabled:{type:Boolean},_armed:{state:!0}},At.styles=I`
    button { font: inherit; font-size: 14px; font-weight: 500; cursor: pointer; min-height: 40px; padding: 8px 18px;
      border-radius: 8px; border: none; background: var(--primary-color); color: var(--text-primary-color, #fff); }
    button:hover:not(:disabled) { background: color-mix(in srgb, var(--primary-color) 88%, var(--primary-text-color)); }
    button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    button.armed { background: var(--error-color, #db4437); color: #fff; }
    button.armed:hover:not(:disabled) { background: var(--error-color, #db4437); }
    button:disabled { opacity: 0.5; cursor: default; }
  `;customElements.get("pg-confirm-button")||customElements.define("pg-confirm-button",At);var mn={critical:0,warning:1,info:2};function Xt(t,e){return t.state(e)?.state==="on"}function U(t,e,n){return u`<button class="action" @click=${()=>t.goTab(e)}>${n}</button>`}function kr(t){let n=t.state("mix_micro_ml")?.attributes;if(n?.volume_l)return _(t.t.ui.todo_refill_mix,{l:t.number(n.volume_l,1),c:t.number(t.num("mix_calmag_ml")??0,1),m:t.number(t.num("mix_micro_ml")??0,1),b:t.number(t.num("mix_bloom_ml")??0,1)})}function q(t){let e=t.state("flush_status")?.state;return e==="wait_pump"||e==="wait_tank"?e:null}function Pt(t){return t.state("flush_status")?.attributes.check??null}function fe(t,e){let n=t.t.flush_after[e.step],r=e.step==="high_pot"&&e.tank_ec==null?t.t.flush_after.high_pot.why_no_tank:n.why,s=i=>i==null?"\u2013":t.number(i,2,!0);return{title:n.title,why:_(r,{runoff:s(e.runoff_ec),given:s(e.given_ec),tank:s(e.tank_ec),target:s(e.target_ec)})}}function Dt(t){let e=t.state("irrigation_locked")?.attributes.reasons??[];return e.length===1&&e[0]==="bucket_full"}function Mt(t){return!!t.grow.work||t.state("steering_status")?.state==="plant_work"}function ge(t){let e=t.t,n=e.ui,r=[],s=t.state("steering_status")?.state;s==="wilting"&&r.push({severity:"critical",title:n.todo_wilting,why:n.todo_wilting_why,covers:["wilting"],action:u`<button class="action" @click=${()=>t.goTab("irrigation")}>${n.details}</button>`});let i=t.state("irrigation_locked")?.attributes.reasons??[],a=i.filter(y=>y!=="pot_off"&&y!=="plant_work"&&y!=="repot"&&y!=="flush_pump");Xt(t,"irrigation_locked")&&(a.length||!i.length)&&!Dt(t)&&r.push({severity:"critical",title:n.locked,covers:["irrigation_locked"],why:a.map(y=>e.lock_reasons[y]??y).join(", "),action:u`<button class="action" @click=${()=>t.moreInfo("irrigation_locked")}>${n.details}</button>`});let l=(t.state("alert_level")?.attributes.items??[]).map(y=>y.key),o=l.includes("reservoir_critical")?"critical":l.includes("reservoir_low")?"low":void 0;if(o&&r.push({severity:o==="critical"?"critical":"warning",title:n.todo_refill,why:kr(t),covers:["reservoir_low","reservoir_critical"],action:U(t,"nutrients",n.go_nutrients)}),s==="needs_calibration"&&r.push({severity:"warning",title:n.todo_calibrate,why:n.todo_calibrate_why,covers:["steering_needs_calibration"],action:U(t,"settings",n.go_settings)}),Xt(t,"flush_recommended")&&!q(t)&&t.state("flush_status")?.state!=="running"){let y=t.state("flush_recommended")?.attributes.reason;r.push({severity:"warning",title:n.todo_flush,why:e.flush_reasons[y]??y,action:U(t,"nutrients",n.go_flush)})}if(Xt(t,"phase_switch_due")){let y=t.state("phase_switch_due")?.attributes??{},S=t.grow.phase==="seedling";r.push({severity:"info",title:S?n.todo_seedling:_(n.todo_phase,{to:e.phases[y.switch_to]??y.switch_to??""}),why:_(n.todo_phase_why,{phase:e.phases[t.grow.phase]??t.grow.phase}),covers:["phase_switch_due"],action:C(t,"advance_phase",e.advance_phase,e.confirm_advance)})}Xt(t,"flower_switch_due")&&r.push({severity:"info",title:n.todo_flower,why:n.todo_flower_why,covers:["flower_switch_due","short_day_detected"],action:u`${C(t,"confirm_flower",e.confirm_flower,e.confirm_flower_q)}
        ${C(t,"postpone_flower",e.postpone_flower)}`});let d=Pt(t),c=!!d&&["measure_direct","direct_ok","direct_high","measure_next"].includes(d.step);if(d){let{title:y,why:S}=fe(t,d);if(y){let E=d.step==="measure_direct"||d.step==="measure_next";r.push({severity:E?"info":"warning",title:y,why:S,action:E?U(t,"rootzone",n.go_rootzone):d.step==="high_pot"?U(t,"irrigation",n.details):U(t,"nutrients",n.go_nutrients)})}}let h=t.state("rootzone_recommendation")?.state;(h==="log_runoff"||h==="log_fresh_runoff")&&!c?r.push({severity:"info",title:h==="log_runoff"?n.todo_runoff:n.todo_fresh_runoff,why:h==="log_runoff"?n.todo_runoff_why:n.todo_fresh_runoff_why,action:U(t,"rootzone",n.go_rootzone)}):h==="no_runoff"&&r.push({severity:"warning",title:_(n.todo_no_runoff,{days:t.num("days_without_runoff")??""}),why:n.todo_no_runoff_why,covers:["no_runoff"],action:U(t,"irrigation",n.details)});let m=be(t);m&&r.push({severity:m==="sensor_error"?"critical":m==="water_less"?"info":"warning",title:e.climate_states[m]??m,why:m==="water_less"?n.todo_water_less_why:n.todo_climate_why,covers:[`climate_${m}`],action:U(t,"climate",n.go_climate)});let f=t.state("next_training_event"),v=f?.attributes.in_days;f&&f.state!=="unknown"&&f.state!=="unavailable"&&v!=null&&v<=1&&r.push({severity:"info",covers:[],title:_(n.todo_training,{what:e.training[f.state]??f.state,when:v<=0?e.today:n.tomorrow}),action:u`<button class="action" @click=${()=>t.goTab("log")}>${n.details}</button>`});let w=new Set([...r.flatMap(y=>y.covers??[]),"plant_work","repot","flush_wait_pump","flush_wait_tank",...t.grow.repot?["steering_needs_calibration"]:[]]),$=t.state("alert_level")?.attributes.items??[];for(let y of $)y.key&&w.has(y.key)||r.push({severity:y.severity==="critical"?"critical":y.severity==="warning"?"warning":"info",title:ln(e,y),...Sr(t,y.key??"")});return r.sort((y,S)=>mn[y.severity]-mn[S.severity])}function Sr(t,e){let r=t.t.ui,s=t.state("auto_irrigation")?.state==="on"&&t.state("irrigation_locked")?.state!=="on";if(e==="vpd_high"||e==="vpd_low"){let a=t.state("climate_status")?.state;if(a&&a!=="off"&&!be(t))return{auto:!0,why:`${r.climate_auto}: ${_e(t)}`}}if(s&&(e==="dryback_high"||e==="dryback_low"))return{auto:!0,why:r.why_dryback_auto};if(s&&e==="substrate_wet")return{auto:!0};if(e==="root_zone_wet")return{auto:s,why:r.why_root_zone_wet};let i=r.why[e];return e==="bucket_high"||e==="bucket_critical"||e==="bucket_full"?{why:i,action:C(t,"bucket_emptied",r.bucket_emptied)}:e==="peak_missed"||e.startsWith("calibration_")?{why:i,action:U(t,"settings",r.go_settings)}:{why:i}}function gn(t){let e=ge(t),n=t.t.ui;if(!e.length)return u`<section class="todo calm" aria-label=${n.todo}>
      <span class="sev ok"></span><span>${n.todo_none}</span>
    </section>`;let r=e.filter(i=>!i.auto),s=e.filter(i=>i.auto);return u`<section class="card todo" aria-label=${n.todo}>
    ${r.length?u`<h2>${n.todo} <span class="count">${r.length}</span></h2>${fn(r)}`:u`<h2><span class="sev ok"></span>${n.todo_none}</h2>`}
    ${s.length?u`<h3>${n.todo_auto}</h3>${fn(s)}`:p}
  </section>`}function fn(t){return u`<ul>
    ${t.map(e=>u`<li class=${e.severity}>
      <span class="sev ${e.auto?"info":e.severity}" aria-hidden="true"></span>
      <div class="what">
        <div class="ttl">${e.title}</div>
        ${e.why?u`<div class="why">${e.why}</div>`:p}
      </div>
      ${e.action?u`<div class="do">${e.action}</div>`:p}
    </li>`)}
  </ul>`}var _n={weight:48},Tr={optimal:"ok",ok:"ok",high:"warning",low:"warning",warning:"warning",critical:"critical"};function ct(t,e){let n=t.state(e)?.state;return n?Tr[n]:void 0}function ye(t,e){let n=t.state(e);if(!n||n.state==="unknown"||n.state==="unavailable")return null;let r=new Date(n.state);if(isNaN(r.getTime()))return null;let s=r.toLocaleTimeString(t.lang,{hour:"2-digit",minute:"2-digit"}),i=new Date;return i.setDate(i.getDate()+1),r.toDateString()===i.toDateString()?`${t.t.ui.tomorrow} ${s}`:s}function pt(t){return t.state("light_elapsed_pct")?.attributes.light_on}function Cr(t,e){if(!e)return null;let n=new Date(e);return isNaN(n.getTime())?null:n.toLocaleTimeString(t.lang,{hour:"2-digit",minute:"2-digit"})}function Er(t){return t.state("steering_status")?.state==="needs_calibration"||!t.grow.sources?.sensor_weight}var zr=1.5;function Ar(t){let e=t.state("p_phase")?.state,n=t.state("steering_bias")?.attributes.p2_trigger_pct;return(e==="P1"||e==="P2")&&typeof n=="number"?[0,n+zr]:null}function ve(t){let e=t.t.ui,n=t.band("dryback_p3"),r=Ar(t),s=r??n,i=t.grow.history?.day?.p3_dryback??t.num("p3_dryback"),a=t.state("p_phase")?.state,l=a==="P2"&&r!==null,o=pt(t),d=o===!1||o==null&&t.state("dryback_status")?.state==="waiting",c=t.state("steering_status")?.state,h=[r?_(e.day_target,{hi:t.number(r[1],1)}):"",n?_(e.night_target,{lo:t.number(n[0],0),hi:t.number(n[1],0)}):"",i!=null?_(e.last_night,{v:t.number(i,1)}):""].filter(Boolean).join(" \xB7 ");return t.reading({key:"dryback_pct",label:e.dryback_now,value:t.num("dryback_pct"),unit:"%",band:s,sub:h,neutral:!l,word:l?void 0:e.p_short[a??""]??(d?e.dryback_night:e.dryback_day),status:c==="wilting"?"critical":void 0,missing:c==="pot_off"||c==="plant_work"||c==="repot"||c==="flush_pump"?{title:c==="pot_off"?e.pot_off:c==="flush_pump"?t.t.flush_paused:c==="repot"?e.repot_running:e.work_active}:t.silent("weight")?t.absent("weight"):Er(t)||t.num("dryback_pct")===null?{title:e.missing_calibration,hint:e.missing_calibration_hint,tab:"settings"}:null})}function we(t){let e=t.band("runoff_pct");return e?_(t.t.ui.runoff_target,{lo:t.number(e[0],0),hi:t.number(e[1],0)}):void 0}function $e(t){let e=t.t.ui,n=t.num("runoff_today_pct");return t.reading({key:"runoff_today_pct",label:t.t.runoff_today,value:n,unit:"%",band:t.band("runoff_pct"),sub:we(t),missing:n===null?{title:e.missing_runoff_today,hint:e.missing_runoff_today_hint}:null})}function Jt(t){let e=t.state("ec_ratio")?.attributes.target_offset;return Array.isArray(e)?[e[0],e[1]]:null}function xe(t,e=t.num("feed_ec")){let n=Jt(t);if(n)return e?[e+n[0],e+n[1]]:null;let r=t.state("ec_ratio")?.attributes.target_band;return Array.isArray(r)&&e?[r[0]*e,r[1]*e]:null}function ke(t,e){let n=t.t.ui,r=t.num("substrate_ec_estimate"),s=t.num("feed_ec"),i=t.num("ec_ratio"),a=t.state("ec_ratio")?.attributes.delta,l=xe(t,r!==null&&typeof a=="number"?r-a:r!==null&&i?r/i:s);return t.reading({key:"substrate_ec_estimate",label:n.substrate_ec,value:r,unit:"mS/cm",decimals:2,band:l,tab:e,sub:l?_(n.substrate_target,{lo:t.number(l[0],1,!0),hi:t.number(l[1],1,!0)}):void 0,missing:r===null?{title:n.missing_runoff_log,hint:n.missing_runoff_log_hint,tab:"rootzone"}:null})}function Se(t){let e=t.band("vpd"),n=t.t.phases[t.state("steering_mode")?.attributes.climate_phase??t.grow.phase];return t.reading({key:"vpd",label:t.t.vpd,value:t.num("vpd"),unit:"kPa",decimals:2,band:e,sub:e?[`${t.t.target} ${t.number(e[0],1,!0)}\u2013${t.number(e[1],1,!0)} kPa`,n].filter(Boolean).join(" \xB7 "):void 0,status:ct(t,"vpd_status")})}function Pr(t){let e=t.t.ui,n=t.num("temperature"),r=t.num("humidity"),s=t.climateBand("temp"),i=t.climateBand("rh"),a=[[e.temp_short,st(n,s)],[e.rh_short,st(r,i)]].filter(([,d])=>d==="above"||d==="below").map(([d,c])=>`${d} ${c==="above"?e.above:e.below}`),l=!["in",null].includes(st(r,i)),o=[s?`${t.number(s[0],1)}\u2013${t.number(s[1],1)} \xB0C`:"",i?`${t.number(i[0],0)}\u2013${t.number(i[1],0)} %`:""].filter(Boolean).join(" \xB7 ");return t.reading({key:"temperature",label:e.temp_rh,value:n,band:s,tab:"climate",status:a.length?"warning":s||i?"ok":void 0,word:a.length>1?e.both_off:a[0]??(s||i?e.in_band:""),text:n===null?void 0:u`${t.number(n,1)}<small>°C</small> · ${r===null?"\u2013":t.number(r,l?1:0)}<small>%</small>`,sub:o?`${t.t.target} ${o}`:void 0,missing:n===null?t.absent("temperature"):null})}function Te(t){let e=t.t.ui,n=t.num("dli"),[r,s]=t.grow.dli_target,i=t.num("light_remaining"),a=r!=null&&s!=null?[r,s]:null,l=t.state("dli")?.attributes.projected??null,o=pt(t)===!0;return t.reading({key:"dli",label:e.dli_today,value:n,unit:"mol/m\xB2",band:a,scaleValue:l,neutral:l===null,status:l===null?void 0:ct(t,"dli_status"),sub:[a?`${t.t.target} ${t.number(r,0)}\u2013${t.number(s,0)}`:"",o&&l!==null?_(e.dli_forecast,{v:t.number(l,0)}):"",o&&i!=null&&i>0?_(e.light_left,{d:t.duration(i)}):""].filter(Boolean).join(" \xB7 "),missing:n===null?{title:e.missing_dli,hint:e.missing_dli_hint,tab:"settings"}:null})}function Dr(t){let e=t.t.ui,n=t.num("reservoir_pct"),r=t.num("reservoir_liters"),s=t.state("reservoir_status")?.state;return t.reading({key:"reservoir_pct",label:e.tank,value:n,meter:n,text:n===null?void 0:u`${t.number(n,0)}<small>%</small>${r!==null?u` · ${t.number(r,1)}<small>L</small>`:""}`,status:s==="critical"?"critical":s==="low"||s==="warning"?"warning":void 0,word:s==="critical"?e.tank_empty:s==="low"||s==="warning"?e.tank_low:void 0,sub:t.num("water_temp")!==null?`${t.t.water_temp} ${t.fmt("water_temp")}`:void 0,missing:n===null?t.absent("reservoir_pct"):null})}function Ce(t){let e=t.t.ui,n=t.state("auto_irrigation")?.state==="on",r=ye(t,"next_shot"),s=Cr(t,t.grow.history?.day?.last_shot_at),i=t.num("irrigation_shots_today"),a=t.grow.history?.shots?.some(l=>Date.parse(l.ts)>=Date.parse(t.grow.history?.day?.lights_on??""))??!1;return t.reading({key:"next_shot",label:t.t.next_shot,tab:"irrigation",text:r??(n?"\u2013":e.auto_off),sub:[a&&s?_(e.last_shot_at,{time:s}):e.no_shot_today,i!==null?`${t.number(i,0)} ${t.t.shots_today}`:""].filter(Boolean).join(" \xB7 ")})}function Mr(t){let e=t.t.ui,n=t.state("next_training_event");if(!n||n.state==="unknown"||n.state==="unavailable")return t.reading({label:e.next_training,missing:{title:e.missing_training,tab:"log"}});let r=n.attributes.in_days;return t.reading({key:"next_training_event",label:e.next_training,text:t.t.training[n.state]??n.state,sub:r==null?void 0:r<=0?t.t.today:r===1?e.tomorrow:_(t.t.in_days,{n:r})})}function bn(t){let e=t.t.ui,n=ge(t).length>0;return u`
    <div class="ov wide ${n?"":"calm"}">
    ${gn(t)}
    <section class="readings ov-read" aria-label=${t.t.tabs.overview}>
      ${ve(t)}
      ${$e(t)}
      ${ke(t,"rootzone")}
      ${Se(t)}
      ${Pr(t)}
      ${Te(t)}
      ${Dr(t)}
      ${Ce(t)}
      ${Mr(t)}
    </section>
    </div>
    <section class="card wide">
      <h2>${e.chart_weight}</h2>
      ${Yt(t,0,260)}
    </section>`}function yn(t){let e={dryback_rate:24};for(let n of un(t))e[n]=48;return e}var ht=0;function mt(t,e,n,r="",s=p){let i=t.grow.entities[e],a=i?t.hass.states[i]:void 0;return!i||!a?p:u`<div class="row">
    <span>${n}${r?u`<small>${r}</small>`:p}</span>${s}
    <ha-switch .checked=${a.state==="on"} aria-label=${n}
      @change=${()=>t.hass.callService("switch","toggle",{entity_id:i})}></ha-switch>
  </div>`}function Rr(t){let e=t.t,n=e.ui,r=t.state("irrigation_locked")?.state==="on",s=t.state("steering_mode")?.state,i=t.state("steering_status")?.state,a=pt(t)===!1?null:ye(t,"last_shot_planned"),l=t.num("flow_learned");return u`<section class="card wide">
    <h2>${e.steering}</h2>
    <div class="switches">
      ${mt(t,"auto_irrigation",e.auto_irrigation,n.auto_irrigation_hint)}
      ${mt(t,"auto_full",n.auto_full,n.auto_full_hint)}
      ${mt(t,"irrigation_enabled",e.irrigation_enabled,n.irrigation_enabled_hint,r?u`<span class="badge critical">${Dt(t)?n.emergency_only:e.irrigation_locked}</span>`:p)}
    </div>
    <p class="muted">${n.work_hint}</p>
    <div class="readings three">
      ${ve(t)}
      ${t.reading({key:"p3_dryback",label:e.p3_dryback,value:t.num("p3_dryback"),unit:"%",band:t.band("dryback_p3"),status:ct(t,"dryback_status"),missing:t.num("p3_dryback")===null?{title:n.missing_nights}:null})}
      ${$e(t)}
      ${Ce(t)}
      ${t.reading({key:"last_shot_planned",label:e.last_shot_planned,text:a??void 0,missing:a?null:{title:n.planned_none}})}
      ${t.reading({key:"drain_last",label:e.drain_last,value:t.num("drain_last"),decimals:0,sub:t.num("drain_today_pct")!==null?_(n.drain_today,{v:t.number(t.num("drain_today_pct"),0)}):void 0})}
      ${t.reading({key:"steering_mode",label:e.steering_mode,text:s?e.modes[s]??s:void 0})}
      ${t.reading({key:"steering_status",label:e.steering_status,text:i?e.steering_states[i]??i:void 0,status:i==="wilting"||i==="shot_missing"?"critical":i==="ok"?"ok":i?"warning":void 0})}
      ${t.reading({key:"flow_learned",label:e.flow_learned,value:l,decimals:0,missing:l===null?{title:n.flow_unlearned,hint:n.flow_hint}:null})}
      ${t.num("runoff_bucket")!==null?t.reading({key:"runoff_bucket",label:n.bucket,value:t.num("runoff_bucket"),unit:"%",decimals:0,band:[0,75],status:(t.num("runoff_bucket")??0)>=85?"critical":(t.num("runoff_bucket")??0)>=75?"warning":void 0,sub:_(n.bucket_sub,{l:t.number(t.state("runoff_bucket")?.attributes.liters??0,1)})}):p}
    </div>
    ${t.num("runoff_bucket")!==null?u`<div class="actions">${C(t,"bucket_emptied",n.bucket_emptied)}</div>`:p}
  </section>`}function Lr(t){let e=t.grow.pots??[];return e.length<2?p:(ht>=e.length&&(ht=0),u`<div class="potsel" role="tablist" aria-label=${t.t.ui.pot}>
    ${e.map((n,r)=>u`<button role="tab" aria-selected=${r===ht}
      class=${r===ht?"on":""} @click=${()=>{ht=r,t.refresh()}}>${n.name}</button>`)}
  </div>`)}function Nr(t){let e=t.grow.pots??[];if(e.length<2)return p;let n=t.t,r=(i,a=0,l="")=>i==null?"\u2013":`${t.number(i,a)}${l}`,s=i=>i==null?"\u2013":`${i>0?"+":""}${t.number(i,0)} g`;return u`<table class="tbl pots">
    <thead><tr><th>${n.ui.pot}</th><th>${n.weight}</th><th>${n.dryback}</th><th>${n.runoff_today}</th><th>${n.ui.fc}</th><th>${n.ui.plant_est}</th></tr></thead>
    <tbody>${e.map(i=>u`<tr>
      <td>${i.name}</td>
      <td data-label=${n.weight}>${i.on_scale===!1?n.ui.pot_off:r(i.weight,0," g")}</td>
      <td data-label=${n.dryback}>${r(i.dryback_pct,1," %")}</td>
      <td data-label=${n.runoff_today}>${r(i.runoff_today_pct,1," %")}</td>
      <td data-label=${n.ui.fc}>${r(i.field_capacity,0," g")}</td>
      <td data-label=${n.ui.plant_est}>${s(i.plant_g)}</td></tr>`)}</tbody>
  </table>
  ${e.some(i=>i.plant_g!=null)?u`<p class="muted">${n.ui.plant_est_hint}</p>`:p}`}function Hr(t){let e=t.t.ui,n=t.grow.dryback_rates??{},r=["day","night","p0"].some(l=>n[l]!=null),s=t.points("dryback_rate"),i=Date.now(),a=(l,o)=>t.reading({label:o,value:n[l]??null,unit:"%/h",decimals:1,fixed:!0,missing:n[l]==null?{title:e.missing_rates}:null});return u`<section class="card wide">
    <h2>${e.chart_rates}</h2>
    ${r?u`<div class="readings three">${a("day",e.rate_day)}${a("night",e.rate_night)}${a("p0",e.rate_p0)}</div>
      <p class="muted">${e.rates_hint}</p>`:u`<p class="empty">${e.missing_rates}</p>`}
    <h3>${e.chart_rate_24h}</h3>
    <pg-plot .series=${[{label:e.rate,color:A.s1,points:s,kind:"step"}]}
      .start=${i-24*3600*1e3} .end=${i} .height=${150} unit="%/h" .decimals=${1} .lang=${t.lang}
      no-data=${t.has("dryback_rate")?e.missing_history:t.absent("dryback_rate").title}></pg-plot>
  </section>`}function vn(t){let e=t.t.ui,n=t.grow.pots??[],r=n.length>1?Math.min(ht,n.length-1):0,s=t.band("dryback_p3"),i=we(t);return u`
    ${Rr(t)}
    <section class="card wide">
      <div class="cardhead"><h2>${e.chart_weight}</h2>${Lr(t)}</div>
      ${Yt(t,r,280,n.length>1)}
      ${Nr(t)}
    </section>
    <section class="card">
      <h2>${e.chart_nights}</h2>
      ${s?u`<p class="muted">${_(e.target_band,{lo:t.number(s[0],0),hi:t.number(s[1],0),unit:"%"})}</p>`:p}
      ${cn(t)}
    </section>
    <section class="card">
      <h2>${e.chart_runoff_days}</h2>
      ${i?u`<p class="muted">${i}</p>`:p}
      ${pn(t)}
    </section>
    ${Hr(t)}`}var $n=["sensor_error","too_warm_no_cooling","too_cold_no_heater","too_humid_no_device","humidifier_tank_empty","too_dry_no_device","water_less"];function wn(t,e,n,r=1){return Array.isArray(e)&&e.length===2?`${t.number(e[0],r)}\u2013${t.number(e[1],r)} ${n}`:"\u2013"}var Br={heating:"heater",cooling:"cooler",venting:"exhaust",dehumidifying:"dehumidifier",humidifying:"humidifier"};function xn(t){let e=t.state("climate_status"),n=e?Br[e.state]:void 0,r=n?e.attributes.devices?.[n]:void 0;return n&&r&&r.state==="off"&&r.desired!=="on"?{name:n,reason:r.reason}:null}function _e(t){let e=t.t,n=xn(t);if(n)return _(e.ui.climate_waiting,{what:e.climate_device_names[n.name]??n.name});let r=t.state("climate_status")?.state??"";return e.climate_states[r]??r}function Fr(t){let e=t.t,n=e.ui,r=t.state("climate_status");if(!r)return p;let s=r.attributes,i=r.state!=="off",a=i?r.state:s.advice,l=a?i?_e(t):e.climate_states[a]??a:void 0,o=i?xn(t):null,d=(S,E,N,k=1)=>{let[P,g]=[wn(t,S,N,k),wn(t,E,N,k)];return P===g?_(n.climate_same,{d:P}):_(n.climate_day_night,{d:P,n:g})},c=s.targets??{},h=s.devices??{},m=Object.keys(h),f=i?a==="sensor_error"?"critical":a&&$n.includes(a)?"warning":"ok":void 0,v=Array.isArray(c.temp)?c.temp:null,w=Array.isArray(c.rh)?c.rh:null,$=typeof c.heater_boost=="number"&&c.heater_boost>0?_(n.climate_boost,{b:t.number(c.heater_boost,1)}):"",y=S=>S==="on"?n.state_on:S==="off"?n.state_off:n.climate_unavailable;return u`<section class="card wide">
    <h2>${n.climate_auto}</h2>
    <div class="switches">${mt(t,"climate_automation",n.climate_switch,n.climate_blueprint)}
      ${mt(t,"light_automation",n.light_switch,n.light_switch_hint)}</div>
    <div class="readings three">
      ${t.reading({key:"climate_status",label:n.climate_status,text:i?l:_(n.climate_off_advice,{s:l??"\u2013"}),status:f,sub:o?.reason?e.climate_reasons[o.reason]??o.reason:void 0})}
      ${t.reading({key:"climate_temp_target",label:n.climate_temp_now,value:t.num("climate_temp_target"),unit:"\xB0C",band:v,neutral:!0,word:c.night?n.climate_night_active:void 0,sub:[d(c.temp_day,c.temp_night,"\xB0C"),$].filter(Boolean).join(" \xB7 ")})}
      ${t.reading({key:"climate_rh_target",label:n.climate_rh_now,value:t.num("climate_rh_target"),unit:"%",decimals:0,band:w,neutral:!0,word:c.night?n.climate_night_active:void 0,sub:d(c.rh_day,c.rh_night,"%",0)})}
    </div>
    ${m.length?u`<h3>${n.climate_devices}</h3>
      <div class="kv">
        ${m.map(S=>{let E=h[S],N=i&&E.desired&&E.state&&E.desired!==E.state?` \u2192 ${y(E.desired)}`:"",k=E.reason==="vpd_high"&&t.state("vpd_status")?.state==="optimal",P=S==="humidifier_fan"&&E.reason==="humidifier_on"?"humidifier_on_fan":k?"to_center":E.reason,g=P?` \xB7 ${e.climate_reasons[P]??P}`:"";return u`<span>${e.climate_device_names[S]??S}</span><b>${y(E.state)}${N}${g}</b>`})}
      </div>`:u`<p class="muted">${n.climate_no_devices}</p>`}
  </section>`}function be(t){let e=t.state("climate_status")?.state;return e&&$n.includes(e)?e:null}var kn={temperature:24,humidity:24,vpd:24,dli:24,transpiration_rate:24};function Ir(t){let e=t.points("temperature",!1),n=t.points("humidity",!1);if(!e.length||!n.length)return[];let r=[],s=0;for(let[i,a]of e){for(;s+1<n.length&&n[s+1][0]<=i;)s++;n[s][0]<=i&&isFinite(a)&&isFinite(n[s][1])&&r.push([a,n[s][1]])}return r}function Or(t){let e=t.t.ui,n=Et(t.grow.history?.day),[r,s]=t.grow.dli_target;if(!t.has("dli")||t.num("dli")===null)return u`<p class="empty">${e.missing_dli}. ${e.missing_dli_hint}</p>`;let i=Date.now(),a=n?n.on:i-24*3600*1e3,l=n?n.off:i,o=t.points("dli",pt(t)!==!1).filter(([c])=>c>=a&&c<=l),d=n&&r!=null&&s!=null?[{label:e.dli_pace,points:[[n.on,0,0],[n.off,r,s]]}]:[];return u`<pg-plot zero .series=${[{label:t.t.dli,color:A.s4,points:o,kind:"line"}]}
    .areas=${d} .start=${a} .end=${l} .height=${200} unit="mol/m²" .decimals=${1} .lang=${t.lang}
    no-data=${e.missing_history}></pg-plot>`}function Sn(t){let e=t.t,n=e.ui,r=t.grow.targets,s=[{label:e.temperature,unit:"\xB0C",color:A.s2,points:t.points("temperature"),band:t.band("temp_day")},{label:e.humidity,unit:"%",color:A.s3,points:t.points("humidity"),band:t.band("rh"),decimals:0},{label:e.vpd,unit:"kPa",color:A.s5,points:t.points("vpd"),band:t.band("vpd"),decimals:2}],[i,a]=dt(s,24),l=t.num("temperature"),o=t.num("humidity"),d=Date.now(),c=t.num("co2"),h=Array.isArray(r.co2)?[r.co2[0],r.co2[1]]:null,m=t.grow.co2_enriched===!0;return u`
    ${Fr(t)}
    <section class="readings wide four">
      ${t.reading({key:"temperature",label:e.temperature,value:l,unit:"\xB0C",band:t.climateBand("temp")})}
      ${t.reading({key:"humidity",label:e.humidity,value:o,unit:"%",decimals:0,band:t.climateBand("rh")})}
      ${Se(t)}
      ${t.reading({key:"lvpd",label:e.lvpd,value:t.num("lvpd"),unit:"kPa",decimals:2,sub:n.lvpd_note})}
      ${t.grow.sources?.sensor_co2?t.reading({key:"co2",label:"CO\u2082",value:c,unit:"ppm",decimals:0,band:m?h:null,status:ct(t,"co2_status"),sub:!m&&h?_(n.co2_note,{lo:t.number(h[0],0),hi:t.number(h[1],0)}):void 0,missing:c===null?{title:n.sensor_silent}:null}):p}
      ${Te(t)}
      ${t.reading({key:"brightness_pct",label:e.brightness,value:t.num("brightness_pct"),unit:"%",decimals:0,sub:t.grow.brightness_target!=null?`${e.target} ${t.grow.brightness_target} %`:void 0})}
      ${t.reading({key:"transpiration_rate",label:n.chart_transp.split(",")[0],value:t.num("transpiration_rate"),decimals:0,sub:n.per_pot,missing:t.num("transpiration_rate")!==null?null:t.silent("weight")?t.absent("weight"):{title:n.missing_calibration,hint:n.missing_calibration_hint,tab:"settings"}})}
    </section>
    <div class="cols wide"><div class="col">
    <section class="card">
      <h2>${n.vpd_map}</h2>
      <pg-vpd-map .band=${t.band("vpd")} .tempBand=${t.climateBand("temp")} .trail=${Ir(t)} .lang=${t.lang}
        .current=${l!==null&&o!==null?{t:l,rh:o}:null}
        .labels=${{zone:n.vpd_zone,humid:n.too_humid,dry:n.too_dry,now:n.now,trail:n.vpd_trail}}></pg-vpd-map>
    </section>
    <section class="card">
      <h2>${n.chart_dli}</h2>
      ${Or(t)}
    </section>
    </div><div class="col">
    <section class="card">
      <h2>${n.chart_climate}</h2>
      <pg-chart .series=${s} .start=${i} .end=${a} .lang=${t.lang} target=${e.target} no-data=${n.missing_history}></pg-chart>
    </section>
    <section class="card">
      <h2>${n.chart_transp}</h2>
      <pg-plot .series=${[{label:n.chart_transp.split(",")[0],color:A.s3,points:t.points("transpiration_rate"),kind:"step"}]}
        .start=${d-24*3600*1e3} .end=${d} .height=${170} unit="g/h" .decimals=${0} .lang=${t.lang}
        no-data=${t.has("transpiration_rate")?n.missing_history:n.missing_sensor}></pg-plot>
    </section>
    </div></div>`}var Tn=86400*1e3,Qt={seedling:"#b2dfdb",clone:"#90caf9",veg:"#81c784",stretch:"#fff176",bulk:"#ffb74d",ripen:"#e57373",drying:"#a1887f"};function Wr(t,e){return e===1?t.t.one_day:`${t.number(e,0)} ${t.t.days}`}function Rt(t){return new Date(`${t}T00:00:00`).getTime()}function Ur(t){let e=t.grow.phase_timeline??[];if(!e.length)return p;let n=t.grow.start_date&&t.grow.start_date<e[0].date?t.grow.start_date:e[0].date,r=Rt(n),s=Math.max(Date.now(),r+Tn),i=s-r,a=[];Rt(e[0].date)>r&&a.push({phase:null,from:r,to:Rt(e[0].date)}),e.forEach((o,d)=>{let c=d+1<e.length?Rt(e[d+1].date):s;a.push({phase:o.phase,from:Rt(o.date),to:c})});let l=o=>Math.max(1,Math.round(o/Tn));return u`
    <div class="timeline">
      ${a.map(o=>u`<div class="seg" title=${o.phase?t.t.phases[o.phase]??o.phase:"?"}
        style="flex:${(o.to-o.from)/i};background:${o.phase?Qt[o.phase]??"#bdbdbd":"var(--divider-color)"}"></div>`)}
    </div>
    <ul class="list">
      ${a.filter(o=>o.phase).map(o=>u`<li>
        <span class="swatch" style="background:${Qt[o.phase]??"#bdbdbd"}"></span>
        <span class="grow">${t.t.phases[o.phase]??o.phase}</span>
        <span>${t.t.since} ${t.date(new Date(o.from).toISOString())}</span>
        <span>${Wr(t,l(o.to-o.from))}</span></li>`)}
    </ul>`}function Vr(t){let e=t.state("next_training_event");if(!e||e.state==="unknown"||e.state==="unavailable")return p;let n=e.attributes.in_days,r=n==null?"":n<=0?t.t.today:n===1?t.t.ui.tomorrow:_(t.t.in_days,{n});return t.tile("next_training_event",t.t.ui.next_training,{value:t.t.training[e.state]??e.state,sub:r})}function Gr(t,e){let n=e.key?t.t.events[e.key]:void 0;if(!n)return e.text;let r=t.t,s=e.params??{},i=d=>r.phases[d]??(d==="auto"?r.ui.climate_mode_auto:r.climate_states[d])??String(d??""),a=(d,c)=>typeof d=="number"?t.number(d,c,c===2):"\u2013",l=[["CalMag",s.calmag_ml],["Micro",s.micro_ml],["Bloom",s.bloom_ml]].filter(([,d])=>d).map(([d,c])=>`${d} ${a(c,1)}`).join(" \xB7 "),o=[e.key==="runoff"&&s.volume_ml?`${a(s.volume_ml,0)} mL`:"",e.key==="tank_fill"&&l?`${l} mL`:"",e.key==="runoff"&&!s.fresh?r.ui.aged:"",s.note??""].filter(Boolean).join(", ");return _(n,{from:i(s.from),to:i(s.to),shots:s.shots??"",ml:s.ml??"",pot:s.pot??"",g:a(s.g,0),min:a(s.min,0),status:r.flush_states[s.status]??s.status??"",plant:t.plant(s.pot,s.name),l:a(s.added_l??s.volume_l,1),ec:a(s.ec,2),ph:a(s.ph,2)})+(o?` (${o})`:"")}function Zr(t,e){if(!e)return"";let n=[];return e.phase&&n.push(t.t.phases[e.phase]??String(e.phase)),e.day_total!=null&&n.push(`${t.t.day} ${e.day_total}`),typeof e.temp=="number"&&n.push(`${t.number(e.temp,1)} \xB0C`),typeof e.humidity=="number"&&n.push(`${t.number(e.humidity,0)} %`),typeof e.vpd=="number"&&n.push(`VPD ${t.number(e.vpd,2)}`),typeof e.dryback_pct=="number"&&n.push(`${t.t.dryback} ${t.number(e.dryback_pct,1)} %`),n.join(" \xB7 ")}function jr(t){let e=t.state("diary_count")?.attributes.entries??[];return e.length?u`<div class="diary">
    ${e.map(n=>u`<div class="entry">
      ${n.thumb?u`<img src=${n.thumb} alt="" loading="lazy">`:p}
      <div>
        <div class="edate">${t.date(n.date)}</div>
        ${n.comment?u`<div>${n.comment}</div>`:p}
        ${(n.events??[]).map(r=>u`<div class="ev"><span>${r.ts?.slice(11,16)??""}</span><span>${Gr(t,r)}</span></div>`)}
        <div class="muted small">${Zr(t,n.snapshot)}</div>
      </div>
    </div>`)}
  </div>`:u`<p class="muted">${t.t.no_entries}</p>`}function Cn(t){let e=t.t,n=Z(async r=>{let s=B(r);return!s.comment&&!s.image?!1:t.service("add_diary_entry",{comment:s.comment??"",image:s.image??""})});return u`
    <div class="card">
      <h2>${e.phase_timeline}</h2>
      ${Ur(t)}
      <div class="tiles two">
        ${Vr(t)}
        ${t.num("flower_day")!==null?t.tile("flower_day",t.t.flower_day,{value:t.number(t.num("flower_day"),0)}):p}
      </div>
    </div>

    <div class="card">
      <h2>${e.diary_today}</h2>
      <form @submit=${n}>
        <label class="wide">${e.comment}<textarea name="comment" rows="3" maxlength="1000"></textarea></label>
        <label class="wide">${e.image}<input name="image" maxlength="500" placeholder="/media/..."></label>
        <button type="submit">${e.save}</button>
      </form>
    </div>

    <div class="card wide">
      <h2>${e.diary}</h2>
      ${jr(t)}
    </div>`}var Kr="[0-9]+([.,][0-9]+)?",qr=["micro_ml","bloom_ml","calmag_ml"];function Ee(t){let e=(t.state("mix_micro_ml")?.attributes.order??[]).find(n=>n.key==="adjust_ph")?.params;return e?.low!=null&&e?.high!=null?[e.low,e.high]:null}function En(t,e,n){let r=t.querySelector("form.tankform");if(r){for(let[s,i]of Object.entries(e)){let a=r.querySelector(`input[name="${s}"]`);a.value=i.toLocaleString(n,{maximumFractionDigits:1,useGrouping:!1})}r.scrollIntoView?.({behavior:"smooth",block:"center"})}}function zn(t){let e=t.t,n=e.tank,r=t.num("mix_target_ec"),s=Ee(t),i=(c,h)=>[c?`${e.target} ${c}`:"",h!==null?_(n.live,{v:t.number(h,2,!0)}):""].filter(Boolean).join(" \xB7 "),a=i(r!==null?t.number(r,2,!0):void 0,t.num("ec")),l=i(s?`${t.number(s[0],1,!0)}\u2013${t.number(s[1],1,!0)}`:void 0,t.num("ph")),o=Z(async c=>{let h=B(c),m={added_l:D(h.added_l),ec:D(h.ec),ph:D(h.ph),note:h.note??""};if(m.added_l>0)for(let f of qr){let v=D(h[f]);v!==void 0&&(m[f]=v)}return t.service("log_tank_fill",m)}),d=(c,h,m,f)=>u`<label>${h}
    <input name=${c} inputmode="decimal" pattern=${Kr} ?required=${m}>
    ${f?u`<small>${f}</small>`:p}</label>`;return u`<div class="card">
    <h2>${n.title}</h2>
    <form class="tankform" @submit=${o}>
      ${d("added_l",n.added,!0,n.added_hint)}
      ${d("ec",n.ec,!0,a)}
      ${d("ph",n.ph,!0,l)}
      ${d("micro_ml",`Micro (mL, ${n.optional})`,!1)}
      ${d("bloom_ml",`Bloom (mL, ${n.optional})`,!1)}
      ${d("calmag_ml",`CalMag (mL, ${n.optional})`,!1)}
      <label class="wide">${e.note}<input name="note" maxlength="200"></label>
      <button type="submit">${e.save}</button>
    </form>
    <p class="muted">${n.hint}</p>
  </div>`}function Lt(t,e,n){let r=t.mix_items[e.key];if(!r)return e.text;let s=Object.fromEntries(Object.entries(e.params??{}).map(([i,a])=>[i,typeof a=="number"?a.toLocaleString(n,{maximumFractionDigits:2}):a]));return _(r,s)}var te=class extends R{constructor(){super(...arguments);this.entryId="";this.lang="en";this.initial=null;this._result=null;this._busy=!1;this._error=""}createRenderRoot(){return this}_n(n,r=1){return n==null?"\u2013":n.toLocaleString(this.lang,{maximumFractionDigits:r,minimumFractionDigits:r>1?r:0})}async _calc(n){n.preventDefault();let r=n.target,s=(new FormData(r).get("volume_l")??"").toString().replace(",","."),i=parseFloat(s);if(!(!isFinite(i)||i<=0)){this._busy=!0,this._error="";try{let a=await this.hass.callWS({type:"call_service",domain:"precision_grow",service:"calculate_mix",service_data:{entry_id:this.entryId,volume_l:i},return_response:!0});this._result=a.response}catch(a){this._error=a?.message??String(a)}finally{this._busy=!1}}}_use(n){En(this.getRootNode(),{added_l:n.volume_l,micro_ml:n.micro_ml,bloom_ml:n.bloom_ml,calmag_ml:n.calmag_ml},this.lang)}render(){let n=this.t,r=this._result??this.initial;if(!r)return u`<p class="muted">${n.no_data}</p>`;let s=r.target_reason?n.mix_reasons[r.target_reason]??r.target_reason:"";return u`
      <form @submit=${this._calc}>
        <label>${n.mix_volume}<input name="volume_l" inputmode="decimal" required
          pattern="[0-9]+([.,][0-9]+)?" .value=${this.initial?.volume_l==null?"":this._n(this.initial.volume_l)}></label>
        <button type="submit" ?disabled=${this._busy}>${n.mix_calculate}</button>
      </form>
      ${this._error?u`<div class="alert critical">${this._error}</div>`:p}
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
          <span class="tsub">${_(n.mix_estimate,{v:this._n(r.ec_per_mlpl,2)})}</span></div>
      </div>
      ${r.warnings.map(i=>u`<div class="alert warning">${Lt(n,i,this.lang)}</div>`)}
      <div class="actions"><button type="button" class="action" @click=${()=>this._use(r)}>${n.tank.use}</button></div>
      <h3>${n.mix_order}</h3>
      <ol>${r.order.map(i=>u`<li>${Lt(n,i,this.lang)}</li>`)}</ol>
      ${r.notes.map(i=>u`<p class="muted">${Lt(n,i,this.lang)}</p>`)}`}};te.properties={hass:{attribute:!1},t:{attribute:!1},entryId:{type:String,attribute:"entry-id"},initial:{attribute:!1},lang:{type:String},_result:{state:!0},_busy:{state:!0},_error:{state:!0}};customElements.get("pg-mix-calculator")||customElements.define("pg-mix-calculator",te);var An={ec:168,ph:168},Yr={running:"warning",wait_pump:"warning",wait_tank:"warning",complete:"optimal",saucer_full:"warning",locked:"critical",lights_off:"warning",max_shots:"warning"};function Xr(t){let e=t.t,n=t.state("mix_micro_ml");if(!n)return p;let r=n.attributes,s=t.state("mix_target_ec"),i=t.state("mix_expected_ec"),a=o=>t.num(o)??0,l=r.stage?{stage:r.stage,volume_l:r.volume_l,volume_source:r.volume_source,target_ec:a("mix_target_ec"),target_reason:s?.attributes.reason,expected_ec:a("mix_expected_ec"),dose_pct:r.dose_pct,micro_ml:a("mix_micro_ml"),bloom_ml:a("mix_bloom_ml"),calmag_ml:a("mix_calmag_ml"),ec_per_mlpl:i?.attributes.ec_per_mlpl,order:r.order??[],warnings:r.warnings??[],notes:r.notes??[]}:null;return u`<div class="card">
    <h2>${e.mix_title}</h2>
    <pg-mix-calculator .hass=${t.hass} .t=${e} entry-id=${t.grow.entry_id} lang=${t.lang}
      .initial=${l}></pg-mix-calculator>
    <h3>${e.mix_water}</h3>
    <div class="fields">
      ${M(t,"tap_water_ec",e.tap_ec)}
      ${M(t,"tap_hardness_dh",e.tap_hardness,{hint:e.tap_hardness_hint})}
      ${M(t,"final_flush_days",e.final_flush_days)}
    </div>
  </div>`}function ze(t){let e=Pt(t);if(!e)return p;let{title:n,why:r}=fe(t,e);return u`<p role="status">${n?u`<b>${n}.</b> `:p}${r}</p>`}function Ae(t,e=!1){return u`<details ?open=${e}>
    <summary>${t.t.flush_after_title}</summary>
    <ul>${t.t.flush_after_guide.map(n=>u`<li>${n}</li>`)}</ul>
  </details>`}function Jr(t){let e=t.t,n=t.state("flush_status");if(!n)return p;let r=n.attributes,s=!!r.active,i=q(t),a=r.recipe??{},l=t.state("flush_recommended")?.state==="on",o=t.state("flush_recommended")?.attributes.reason,d=r.runoff_ml??[];return u`<div class="card">
    <h2>${e.flush_title}</h2>
    ${l?u`<div class="alert critical">${e.flush_recommended}: ${e.flush_reasons[o]??o}</div>`:p}
    ${ze(t)}
    <div class="tiles">
      ${t.tile("flush_status",e.flush_status,{value:e.flush_states[n.state]??n.state,status:Yr[n.state]})}
      ${s||d.length?u`<div class="tile static"><span class="tlabel">${e.flush_runoff}</span>
        <span class="tval small">${d.map(c=>t.number(c??0,0)).join(" / ")} mL</span>
        <span class="tsub">${_(e.flush_applied,{ml:t.number(r.applied_ml??0,0),of:t.number(r.target_ml??0,0)})} · ${r.shots??0} ${e.flush_shots}</span></div>`:p}
    </div>
    ${s||i?p:u`<div class="fields">${M(t,"flush_volume_ml",e.flush_volume,{hint:a.recommended_ml?_(e.flush_volume_hint,{ml:t.number(a.recommended_ml,0),p:a.runoff_target_pct}):void 0})}</div>`}
    ${i?p:u`<div class="actions">
      ${s?C(t,"stop_flush",e.flush_stop):C(t,"start_flush",e.flush_start)}
    </div>`}
    ${a.target_ec!=null?u`
      <h3>${e.flush_recipe}</h3>
      <div class="kv">
        <span>${e.target_ec}</span><b>${t.number(a.target_ec,2,!0)} mS/cm (${e.feed} ${a.feed_ec!=null?t.number(a.feed_ec,2,!0):"\u2013"} − ${t.number(.5,1)})</b>
        <span>pH</span><b>${a.ph_band?`${t.number(a.ph_band[0],1,!0)}\u2013${t.number(a.ph_band[1],1,!0)}`:"\u2013"}</b>
        ${a.mix?u`<span>${e.flush_need}</span>
          <b>${_(e.flush_need_value,{l:t.number(a.mix.volume_l,1),n:t.grow.runoff_slots?.length??1})}</b>
          <span>${e.flush_mix}</span>
          <b>CalMag ${t.number(a.mix.calmag_ml)} · Micro ${t.number(a.mix.micro_ml)} · Bloom ${t.number(a.mix.bloom_ml)} mL</b>`:p}
      </div>
      ${(a.notes??[]).filter(c=>c.key!=="flush_ph").map(c=>u`<p class="muted">${Lt(e,c,t.lang)}</p>`)}`:p}
    ${Ae(t)}
  </div>`}function Pn(t){let e=t.t,n=[{label:e.ec,unit:"mS/cm",color:A.s1,points:t.points("ec"),decimals:2},{label:e.ph,unit:"",color:A.s2,points:t.points("ph"),decimals:2}],[r,s]=dt(n,168),i=t.num("mix_target_ec");return u`
    <div class="cols wide"><div class="col">
    <div class="card">
      <h2>${e.feed}</h2>
      <div class="readings">
        ${t.reading({key:"ec",label:e.ec,value:t.num("ec"),decimals:2,sub:i?`${e.target} ${t.number(i,2,!0)}`:void 0})}
        ${t.reading({key:"ph",label:e.ph,value:t.num("ph"),decimals:2,unit:"",band:Ee(t)})}
      </div>
      <h3>${e.chart_feed}</h3>
      <pg-chart .series=${n} .start=${r} .end=${s} .lang=${t.lang} no-data=${e.no_data}></pg-chart>
    </div>

    ${zn(t)}

    ${Jr(t)}
    </div><div class="col">
    ${Xr(t)}
    </div></div>`}var Dn={energy_cost_eur:720};function Mn(t){return`${t.t.ui.no_power}. ${t.t.ui.no_power_hint}`}function Qr(t){let e=t.state("energy_total_kwh")?.attributes??{},n=Object.entries(e).filter(([s,i])=>s.includes(".")&&typeof i=="number").map(([s,i])=>({id:s,name:t.hass.states[s]?.attributes.friendly_name??s,kwh:i})).sort((s,i)=>i.kwh-s.kwh);if(!n.length)return u`<p class="empty">${t.grow.power_mapped?t.t.no_data:Mn(t)}</p>`;let r=n[0].kwh||1;return u`<div class="bars">
    ${n.map(s=>u`
      <button class="bar" @click=${()=>t.moreInfo(s.id)}>
        <span class="bname">${s.name}</span>
        <span class="btrack"><span style="width:${s.kwh/r*100}%"></span></span>
        <span class="bval">${t.number(s.kwh,2)} kWh</span>
      </button>`)}
  </div>`}function ts(t){let e=t.state("extra_costs_total")?.attributes.entries??[];return e.length?u`<h3>${t.t.recent_costs}</h3>
    <ul class="list">
      ${[...e].reverse().slice(0,8).map(n=>u`
        <li><span>${t.date(n.date)}</span><span class="grow">${n.note||"\u2013"}</span>
          <span>${t.money(n.amount)}</span></li>`)}
    </ul>`:p}function es(t){let e=t.state("cost_per_gram")?.attributes??{};return e.dry_g==null?p:u`<div class="tiles">
    <div class="tile static"><span class="tlabel">${t.t.wet_g}</span><span class="tval">${t.number(e.wet_g,0)} g</span></div>
    <div class="tile static"><span class="tlabel">${t.t.dry_g}</span><span class="tval">${t.number(e.dry_g,0)} g</span></div>
    ${e.drying_loss_pct!=null?u`<div class="tile static"><span class="tlabel">${t.t.drying_loss}</span>
      <span class="tval">${t.number(e.drying_loss_pct,1)} %</span></div>`:p}
  </div>`}function Rn(t){let e=t.t,n=[{label:e.cost_total,unit:"\u20AC",color:A.s4,points:t.points("energy_cost_eur"),decimals:2}],[r,s]=dt(n,720),i=Z(async c=>{let h=B(c),m=D(h.amount);return m===void 0?!1:t.service("add_extra_cost",{amount:m,note:h.note??""})}),a=Z(async c=>{let h=B(c),m=D(h.wet_g),f=D(h.dry_g);return m===void 0||f===void 0?!1:t.service("set_harvest",{wet_g:m,dry_g:f,extra_cost:D(h.extra_cost)??0})}),l=t.grow.power_mapped!==!1||(t.num("energy_total_kwh")??0)>0,o=(c,h)=>t.reading({key:c,label:h,text:t.num(c)===null?void 0:t.money(t.num(c))}),d=c=>t.reading({key:c,label:e.kwh_total,value:t.num(c),unit:"kWh",decimals:2});return u`
    <div class="cols wide"><div class="col">
    <div class="card">
      <h2>${e.ui.costs}</h2>
      ${l?u`
        <h3>${e.cost_group_today}</h3>
        <div class="readings">
          ${d("energy_today_kwh")}
          ${o("energy_today_cost_eur",e.energy_cost)}
        </div>
        <h3>${e.cost_group_total}</h3>
        <div class="readings">
          ${d("energy_total_kwh")}
          ${t.reading({key:"energy_cost_eur",label:e.energy_cost,text:t.num("energy_cost_eur")===null?void 0:t.money(t.num("energy_cost_eur")),sub:t.num("daily_cost_eur")===null?void 0:_(e.cost_avg,{v:t.money(t.num("daily_cost_eur"))})})}
        </div>`:p}
      <h3>${e.cost_group_other}</h3>
      <div class="readings">
        ${o("extra_costs_total",e.extras)}
        ${t.num("cost_per_gram")===null?t.reading({label:e.cost_per_gram,missing:{title:e.ui.after_harvest}}):o("cost_per_gram",e.cost_per_gram)}
      </div>
      ${l?u`<h3>${e.chart_cost}</h3>
        <pg-chart .series=${n} .start=${r} .end=${s} .lang=${t.lang} no-data=${e.no_data}></pg-chart>`:u`<p class="empty">${Mn(t)}</p>`}
    </div>

    <div class="card">
      <h2>${e.log_cost}</h2>
      <form @submit=${i}>
        <label>${e.amount}<input name="amount" inputmode="decimal" required pattern="-?[0-9]+([.,][0-9]+)?"></label>
        <label class="wide">${e.note}<input name="note" maxlength="200"></label>
        <button type="submit">${e.save}</button>
      </form>
      ${ts(t)}
    </div>
    </div><div class="col">
    ${l?u`<div class="card">
      <h2>${e.kwh_per_device}</h2>
      ${Qr(t)}
    </div>`:p}

    <div class="card">
      <h2>${e.harvest}</h2>
      ${es(t)}
      <form @submit=${a}>
        <label>${e.wet_g}<input name="wet_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${e.dry_g}<input name="dry_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${e.extra_cost}<input name="extra_cost" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
        <button type="submit">${e.save}</button>
      </form>
    </div>
    </div></div>`}var Ln=Dn;function Nn(t){let e=t.t.ui;return u`${Rn(t)}
    <p class="note wide">${e.report_soon}</p>`}var Bn={ec:336,ph:336,substrate_ec_estimate:336},Hn=24*3600*1e3;function Fn(t){let e=Date.now(),n=t.grow.history?.runoff_log??[],r=n.length?Date.parse(n[0].ts):e;return[Math.min(e-14*Hn,r-Hn/2),e]}function In(t,e,n){let r=(t.grow.history?.tank_log??[]).filter(s=>s[e]!=null);if(r.length){let s=r.map(i=>[Date.parse(i.ts),i[e]]);return s.push([Date.now(),s[s.length-1][1]]),{label:n,color:A.s1,points:s,kind:"step"}}return{label:n,color:A.s1,points:t.points(e),kind:"step"}}function On(t,e){let n=t.grow.history?.runoff_log??[],r=new Map;for(let s of n){if(s[e]==null)continue;let i=r.get(s.pot)??{name:t.plant(s.pot,s.pot_name),pts:[]};i.pts.push([Date.parse(s.ts),s[e]]),r.set(s.pot,i)}return[...r.entries()].sort((s,i)=>s[0]-i[0]).map(([s,i])=>({label:_(t.t.ui.runoff_pot,{pot:i.name}),color:me[(s-1)%me.length],points:i.pts,kind:"dots"}))}function ns(t){let e=t.t.ui,[n,r]=Fn(t),s=On(t,"runoff_ec");if(!s.length)return u`<p class="empty">${e.missing_runoff_chart}</p>`;let i=[In(t,"ec",e.feed_ec),...s,{label:e.substrate_est,color:A.s6,points:t.points("substrate_ec_estimate"),kind:"step",dashed:!0}],a=(t.grow.history?.tank_log??[]).filter(d=>d.ec!=null),l=[];a.forEach((d,c)=>{let h=xe(t,d.ec),m=c+1<a.length?Date.parse(a[c+1].ts):r;h&&m>n&&l.push([Math.max(n,Date.parse(d.ts)),...h],[m,...h])});let o=l.length?[{label:e.runoff_ec_target,points:l}]:[];return u`<pg-plot .series=${i} .areas=${o} .start=${n} .end=${r} days
    .height=${220} unit="mS/cm" .decimals=${2} .lang=${t.lang}></pg-plot>`}function rs(t){let e=t.t.ui,[n,r]=Fn(t),s=On(t,"runoff_ph");if(!s.length)return u`<p class="empty">${e.missing_runoff_chart}</p>`;let i=t.state("runoff_ph_delta")?.attributes.runoff_ph_target,a=Array.isArray(i)?[{label:t.t.target,points:[[n,i[0],i[1]],[r,i[0],i[1]]]}]:[];return u`<pg-plot .series=${[In(t,"ph",e.feed_ph),...s]} .areas=${a}
    .start=${n} .end=${r} days .height=${200} unit="" .decimals=${2} .lang=${t.lang}></pg-plot>`}function ss(t){let e=t.t.ui,n=new Map;for(let o of t.grow.history?.runoff_log??[])o.runoff_ec!=null&&n.set(o.pot,o);if(!n.size)return u`<p class="empty">${e.missing_runoff_log}. ${e.todo_runoff_why}</p>`;let r=[...n.values()].sort((o,d)=>o.pot-d.pot),s=t.state("ec_ratio")?.attributes.target_band,i=t.state("runoff_ph_delta")?.attributes.runoff_ph_target,a=Jt(t),l=(o,d,c,h="",m=!1)=>{let f=st(o==null?o:Number(o.toFixed(2)),c??null),v=f==="above"?e.above:f==="below"?e.below:"";return u`<td class=${v?"off":""}>${o==null?"\u2013":`${m&&o>0?"+":""}${t.number(o,d,!0)}${h}`}
      ${v?u`<small>${v}</small>`:p}</td>`};return u`<table class="tbl">
    <thead><tr><th>${e.plant}</th><th>${e.measured_on}</th><th>EC</th><th>${a?e.above_feed:e.times_feed}</th><th>pH</th><th>mL</th></tr></thead>
    <tbody>${r.map(o=>u`<tr>
      <td>${t.plant(o.pot,o.pot_name)}</td>
      <td>${t.shortDate(o.ts)}${o.fresh?p:u`<small>${e.aged}</small>`}</td>
      ${l(o.runoff_ec,2,void 0)}
      ${a?l(o.input_ec?o.runoff_ec-o.input_ec:null,2,a,"",!0):l(o.ec_ratio,1,s," \xD7")}
      ${l(o.runoff_ph,2,i)}
      <td>${o.volume_ml==null?"\u2013":t.number(o.volume_ml,0)}</td></tr>`)}</tbody>
  </table>
  ${(a||s)&&i?u`<p class="muted">${_(a?e.runoff_targets_offset:e.runoff_targets,{lo:a?t.number(a[0],1,!0):"",hi:a?t.number(a[1],1,!0):"",r:s?`${t.number(s[0],1,!0)}\u2013${t.number(s[1],1,!0)}`:"",p:`${t.number(i[0],1,!0)}\u2013${t.number(i[1],1,!0)}`})}</p>`:p}`}var is="[0-9]+([.,][0-9]+)?";function as(t){let e=t.t,n=e.ui,r=t.grow.runoff_slots?.length?t.grow.runoff_slots:(t.grow.pots??[]).map(d=>({index:d.index,name:d.name})),s=r.length?r:[{index:1,name:""}],i=(d,c)=>d.querySelector(`input[name="${c}"]`),a=d=>{let c=d.currentTarget;s.forEach((h,m)=>{let f=["ec","ph","ml"].map($=>i(c,`${$}_${h.index}`)),v=f.some($=>$.value.trim()!==""),w=s.every($=>["ec","ph","ml"].every(y=>i(c,`${y}_${$.index}`).value.trim()===""));f[0].required=f[1].required=v||w&&m===0})},l=Z(async d=>{let c=B(d),h=i(d,"fresh").checked,m=0;for(let f of s){let v=D(c[`ec_${f.index}`]),w=D(c[`ph_${f.index}`]);if(v===void 0||w===void 0)continue;let $={runoff_ec:v,runoff_ph:w,note:c.note??"",pot:f.index,fresh:h},y=D(c[`ml_${f.index}`]);if(y!==void 0&&($.volume_ml=y),!await t.service("log_runoff",$))return!1;for(let S of["ec","ph","ml"])i(d,`${S}_${f.index}`).value="";m++}return m>0}),o=(d,c,h,m=!1)=>u`<td>
    <input name="${c}_${d.index}" inputmode="decimal" pattern=${is} ?required=${m}
      aria-label="${t.plant(d.index,d.name)}: ${h}"></td>`;return u`<form class="runoff" @submit=${l} @input=${a}>
    <table class="tbl inputs">
      <thead><tr><th>${n.plant}</th><th>EC (mS/cm)</th><th>pH</th><th>${n.volume_optional}</th></tr></thead>
      <tbody>${s.map((d,c)=>u`<tr><td>${t.plant(d.index,d.name)}</td>
        ${o(d,"ec",e.runoff_ec,c===0)}${o(d,"ph",e.runoff_ph,c===0)}${o(d,"ml",e.volume_ml)}</tr>`)}</tbody>
    </table>
    <label class="check wide"><input type="checkbox" name="fresh" value="1"> ${n.fresh}</label>
    <label class="wide">${e.note}<input name="note" maxlength="200"></label>
    <button type="submit">${e.save}</button>
  </form>
  <p class="muted">${n.runoff_form_hint}</p>`}function Wn(t){let e=t.t,n=e.ui,r=t.state("ec_ratio")?.attributes.target_band,s=t.state("steering_bias")?.state,i=t.state("rootzone_recommendation")?.state,a=t.num("days_without_runoff"),l=t.num("ec_ratio"),o=Jt(t),d=t.state("ec_ratio")?.attributes.delta??null,c=Pt(t)?.step,h=!!c&&c!=="direct_ok"&&c!=="next_ok";return u`
    <section class="readings wide">
      ${ke(t)}
      ${o?t.reading({key:"ec_ratio",label:n.ec_delta,value:d,decimals:2,unit:"mS/cm",signed:!0,band:o,sub:n.ec_delta_sub,missing:d===null?{title:n.missing_runoff_log,hint:n.missing_runoff_log_hint}:null}):t.reading({key:"ec_ratio",label:n.ec_ratio,value:l,decimals:2,unit:"",band:Array.isArray(r)?[r[0],r[1]]:null,missing:l===null?{title:n.missing_runoff_log,hint:n.missing_runoff_log_hint}:null})}
      ${t.reading({key:"runoff_ph_delta",label:n.ph_delta,value:t.num("runoff_ph_delta"),decimals:2,unit:"",sub:n.ph_delta_sub,signed:!0,status:t.state("runoff_ph_status")?.state==="too_wet"?"warning":void 0,missing:t.num("runoff_ph_delta")===null?{title:n.missing_runoff_log,hint:n.missing_runoff_log_hint}:null})}
      ${t.reading({key:"days_without_runoff",label:n.days_no_runoff,value:a,decimals:0,unit:"",sub:n.days_no_runoff_sub,status:a!==null&&a>=2?"warning":void 0})}
      ${t.reading({key:"steering_bias",label:n.bias,text:s?s==="neutral"?n.neutral:e.modes[s]??s:void 0})}
      ${t.reading({key:"rootzone_recommendation",label:n.rz_rec,text:i?n.rz_recs[i]??i:void 0,status:i==="flush"||i==="root_zone_wet"?"warning":void 0})}
    </section>
    <section class="card" id="log-runoff">
      <h2>${e.log_runoff}</h2>
      ${ze(t)}
      ${t.has("flush_status")?Ae(t,h):p}
      ${as(t)}
    </section>
    <section class="card">
      <h2>${e.last_runoff}</h2>
      ${ss(t)}
    </section>
    <section class="card wide">
      <h2>${n.chart_ec}</h2>
      ${ns(t)}
    </section>
    <section class="card wide">
      <h2>${n.chart_ph}</h2>
      ${rs(t)}
    </section>`}var Un=t=>(...e)=>({_$litDirective$:t,values:e}),ee=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,n,r){this._$Ct=e,this._$AM=n,this._$Ci=r}_$AS(e,n){return this.update(e,n)}update(e,n){return this.render(...n)}};var{I:Ca}=Qe;var os={},Vn=(t,e=os)=>t._$AH=e;var Nt=Un(class extends ee{constructor(){super(...arguments),this.key=p}render(t,e){return this.key=t,e}update(t,[e,n]){return e!==this.key&&(Vn(t),this.key=e),n}});var Ht=null,ne=!1;function ls(t,e){return e==null?"\u2013":`${t.number(e,0)} g`}function Gn(t,e){return t.grow.pots?.[e]?.name??String(e+1)}function us(t){let e=t.t.ui,n=t.grow.repot;if(!n.size)return e.repot_next_size;let r=n.pots.findIndex((a,l)=>!a.full&&n.missing.includes(Gn(t,l)));if(r<0)return e.repot_next_finish;let s=n.pots[r],i=s.empty?s.substrate?e.repot_next_full:e.repot_next_substrate:e.repot_next_empty;return _(i,{pot:Gn(t,r)})}function Pe(t){let e=t.t.ui,n=t.grow.repot;if(!n)return p;let r=n.pots.some(s=>s.empty||s.substrate);return u`<section class="status work wide" role="status">
    <div class="srow">
      <div class="wtext">
        <span class="pname">${e.repot_running}</span>
        <span>${_(e.repot_next,{step:us(t)})}</span>
        <span>${e.repot_paused}</span>
      </div>
      <div class="wbtns">
        <button class="action primary" ?disabled=${!n.size||n.missing.length>0}
          @click=${()=>t.service("repot",{action:"finish"})}>${e.repot_finish}</button>
        <button class="action" @click=${()=>t.goTab("settings")}>${e.repot_go}</button>
        ${r?p:u`<button class="action"
          @click=${()=>t.service("repot",{action:"cancel"})}>${e.repot_cancel}</button>`}
      </div>
    </div>
  </section>`}function Zn(t){let e=t.t.ui;if(t.grow.repot)return p;let n=!!q(t)||t.state("flush_status")?.state==="running",r=Mt(t)||n;return u`<h3>${e.repot_title}</h3>
    <p class="muted">${r?e.repot_blocked:e.repot_start_hint}</p>
    <div class="actions"><pg-confirm-button label=${e.repot_title} confirm-label=${e.repot_start_q} ?disabled=${r}
      @confirmed=${()=>{Ht=null,ne=!1,t.service("repot",{action:"start"})}}></pg-confirm-button></div>`}function ds(t){let e=t.t.ui,n=t.grow.repot,r=t.num("container_size_ml"),s=async i=>{i.preventDefault();let a=i.target,l=(B(a).litres??"").trim(),o=/^\d+([.,]\d+)?$/.test(l)?Math.round(Number(l.replace(",","."))*1e3):0;ne=!(o>=100&&o<=5e4),t.refresh(),!ne&&await t.service("repot",{action:"size",container_size_ml:o})&&a.reset()};return u`<h3>${e.repot_size_title}</h3>
    ${n.size&&r!==null?u`<p class="muted">${_(e.repot_size_saved,{v:t.number(r/1e3,2)})}</p>`:p}
    ${Nt(`${t.grow.entry_id} ${n.since}`,u`<form novalidate @submit=${s}>
      <label>${e.repot_size}<input name="litres" inputmode="decimal" autocomplete="off"></label>
      <button type="submit">${t.t.save}</button>
      ${ne?u`<div class="alert critical" role="alert" style="grid-column:1/-1">${e.repot_size_invalid}</div>`:p}
    </form>`)}`}function cs(t,e,n){let r=t.t,s=r.ui,i=t.grow.pots[e],a=i.raw_weight===null,l=ls(t,i.raw_weight),o=n.coco+n.perlite,d=f=>()=>{Ht=f==="full"?null:e,t.service("calibrate_pot",{pot:i.index,step:f})},c=async f=>{f.preventDefault();let v=f.target,w=B(v),$=D(w.coco_g);$!==void 0&&(Ht=e,await t.service("set_substrate",{pot:i.index,coco_g:$,perlite_g:D(w.perlite_g)??0})&&v.reset())},h="[0-9]+([.,][0-9]+)?",m=n.empty&&n.substrate;return u`
    ${a?u`<div class="alert warning">${_(s.repot_no_value,{pot:i.name})}</div>`:p}
    <p class="muted">${_(s.cal_now,{w:l})}</p>
    ${Nt(`${t.grow.entry_id} ${t.grow.repot.since} ${e}`,u`<ol class="steps">
      <li class=${n.empty?"done":""}>
        <span class="stitle">${s.cal_empty_title}</span>
        <p class="muted">${s.repot_empty_hint}</p>
        <span class="state">${n.empty?s.repot_saved:s.cal_open}</span>
        <div class="actions"><pg-confirm-button label=${s.empty_pot} confirm-label=${_(s.cal_empty_q,{pot:i.name,w:l})}
          ?disabled=${a} @confirmed=${d("empty")}></pg-confirm-button></div>
      </li>
      <li class=${n.substrate?"done":""}>
        <span class="stitle">${s.repot_substrate_title}</span>
        <p class="muted">${s.repot_substrate_hint}</p>
        <p class="muted">${o>0?_(s.repot_old,{v:t.number(o,0)}):s.repot_old_none}</p>
        <span class="state">${n.substrate?s.repot_saved:s.cal_open}</span>
        <form @submit=${c}>
          <label>${s.coco}<input name="coco_g" inputmode="decimal" autocomplete="off" required pattern=${h}></label>
          <label>${s.perlite}<input name="perlite_g" inputmode="decimal" autocomplete="off" pattern=${h}></label>
          <button type="submit">${r.save}</button>
        </form>
      </li>
      <li class=${n.full?"done":""}>
        <span class="stitle">${s.repot_full_title}</span>
        <p class="muted">${s.repot_full_hint}</p>
        <span class="state">${n.full?s.repot_saved:m?s.cal_open:s.repot_full_wait}</span>
        <div class="actions"><pg-confirm-button label=${r.save_fc} confirm-label=${_(s.cal_full_q,{pot:i.name,w:l})}
          ?disabled=${a||!m} @confirmed=${d("full")}></pg-confirm-button></div>
      </li>
    </ol>`)}`}function jn(t){let e=t.t.ui,n=t.grow.repot;if(!n)return p;let r=t.grow.pots??[],s=n.pots.findIndex(l=>!l.full),i=Math.max(0,Math.min(Ht??s,r.length-1)),a=(t.grow.runoff_slots?.length??0)>r.length;return u`<div class="card wide">
    <h2>${e.repot_title}</h2>
    ${ds(t)}
    ${r.length>1?u`<div class="potsel cal" role="tablist" aria-label=${t.t.cal_pot} style="margin-top:12px">
      ${r.map((l,o)=>u`<button role="tab" aria-selected=${o===i} class=${o===i?"on":""}
        @click=${()=>{Ht=o,t.refresh()}}>${l.name}
        <small>${n.pots[o]?.full?e.repot_pot_done:e.repot_pot_open}</small></button>`)}
    </div>`:p}
    ${r.length&&n.pots[i]?cs(t,i,n.pots[i]):p}
    ${a||!r.length?u`<p class="muted" style="margin-top:12px">${e.repot_no_scale}</p>`:p}
  </div>`}var ps=["seedling","clone","veg"];function De(t,e,n=0){let r=t.grow.sources?.[e],s=r?t.hass.states[r]:void 0;if(!s)return"\u2013";let i=parseFloat(s.state);if(!isFinite(i))return s.state;let a=s.attributes.unit_of_measurement??"";return`${t.number(i,n)} ${a}`.trim()}function Kn(t,e,n,r=0){let s=t.grow.calibration?.[e];return s==null?"\u2013":`${t.number(s,r)} ${n}`}function hs(t){let e=t.t;return u`<div class="card">
    <h2>${e.settings_light}</h2>
    <div class="fields">
      ${sn(t,"lights_on",e.lights_on)}
      ${M(t,"photoperiod_hours",e.photoperiod)}
      ${M(t,"flower_photoperiod",e.flower_photoperiod)}
    </div>
    ${t.grow.sources?.sensor_ppfd?u`<p class="muted">${e.ui.par_mapped}</p>`:u`
    <h3>${e.ppfd_calibration}</h3>
    <p class="muted">${e.ppfd_hint}</p>
    <div class="fields">
      ${M(t,"ppfd_at_full",e.ppfd_at_full)}
      ${M(t,"ppfd_ref_distance",e.ppfd_ref_distance)}
      ${M(t,"light_distance",e.light_distance)}
      ${M(t,"ppfd_manual",e.ppfd_manual,{hint:e.ui.zero_off})}
    </div>`}
  </div>`}function ms(t){let e=t.t,n=t.state("flower_switch_due")?.state==="on";return u`<div class="card">
    <h2>${e.settings_phase}</h2>
    ${an(t,"phase_select",e.phase_now,e.phases,e.confirm_phase)}
    <div class="actions">${C(t,"advance_phase",e.advance_phase,e.confirm_advance)}</div>
    ${ps.includes(t.grow.phase)?u`<h3>${e.flower_switch}</h3>
    ${n?u`<div class="alert info">${e.flower_switch_due}</div>`:p}
    <div class="actions">
      ${C(t,"confirm_flower",e.confirm_flower,e.confirm_flower_q)}
      ${C(t,"postpone_flower",e.postpone_flower)}
    </div>
    <div class="fields">${M(t,"flower_postpone_days",e.postpone_days)}</div>`:p}
  </div>`}var ft=0;function fs(t){let e=t.t,n=e.ui,r=t.grow.pots??[];if(!r.length)return p;ft>=r.length&&(ft=0);let s=r[ft],i=Y(t,s.raw_weight),a=(s.coco_g??0)+(s.perlite_g??0)>0,l=s.fc_measured===!0,o=t.state("auto_full")?.state==="on",d=m=>()=>t.service("calibrate_pot",{pot:s.index,step:m}),c=async m=>{m.preventDefault();let f=B(m.target),v=D(f.coco_g);v!==void 0&&await t.service("set_substrate",{pot:s.index,coco_g:v,perlite_g:D(f.perlite_g)??0})},h="[0-9]+([.,][0-9]+)?";return u`
    ${r.length>1?u`<div class="potsel cal" role="tablist" aria-label=${e.cal_pot}>
      ${r.map((m,f)=>u`<button role="tab" aria-selected=${f===ft} class=${f===ft?"on":""}
        @click=${()=>{ft=f,t.refresh()}}>${m.name}
        <small>${_(n.cal_summary,{fc:Y(t,m.field_capacity),dry:Y(t,m.dry_weight)})}</small></button>`)}
    </div>`:u`<p class="muted">${_(n.cal_summary,{fc:Y(t,s.field_capacity),dry:Y(t,s.dry_weight)})}</p>`}
    <p class="muted">${_(n.cal_now,{w:i})}</p>
    ${Nt(s.index,u`<ol class="steps">
      <li class=${s.empty_g!=null?"done":""}>
        <span class="stitle">${n.cal_empty_title}</span>
        <p class="muted">${n.cal_empty_hint}</p>
        <span class="state">${s.empty_g!=null?_(n.cal_stored,{v:Y(t,s.empty_g)}):n.cal_open}</span>
        <div class="actions"><pg-confirm-button label=${n.empty_pot} confirm-label=${_(n.cal_empty_q,{pot:s.name,w:i})}
          @confirmed=${d("empty")}></pg-confirm-button></div>
      </li>
      <li class=${s.substrate_g?"done":""}>
        <span class="stitle">${n.cal_substrate_title}</span>
        <p class="muted">${n.cal_substrate_hint}</p>
        <span class="state">${s.substrate_g?_(a?n.cal_stored:n.cal_stored_all,{v:Y(t,s.substrate_g)}):n.cal_open}</span>
        <form @submit=${c}>
          <label>${n.coco}<input name="coco_g" inputmode="decimal" required pattern=${h} value=${s.coco_g??""}></label>
          <label>${n.perlite}<input name="perlite_g" inputmode="decimal" pattern=${h} value=${s.perlite_g??""}></label>
          <button type="submit">${e.save}</button>
        </form>
      </li>
      <li class=${l?"done":""}>
        <span class="stitle">${n.cal_full_title}</span>
        <p class="muted">${n.cal_full_hint}</p>
        <span class="state">${l?_(n.cal_stored,{v:Y(t,s.field_capacity)}):o&&s.dry_weight!=null?n.fc_learned:n.cal_open}</span>
        <div class="actions"><pg-confirm-button label=${e.save_fc} confirm-label=${_(n.cal_full_q,{pot:s.name,w:i})}
          @confirmed=${d("full")}></pg-confirm-button></div>
      </li>
    </ol>`)}`}function Y(t,e){return e==null?"\u2013":`${t.number(e,0)} g`}function gs(t){let e=t.t.ui,n=t.num("runoff_bucket");return u`<div class="inline">
      ${M(t,"runoff_bucket_l",e.bucket_size)}
      ${n===null?p:u`<span class="state">${_(e.bucket_level,{p:t.number(n,0),l:t.number(t.state("runoff_bucket")?.attributes.liters??0,1)})}</span>
        ${C(t,"bucket_emptied",e.bucket_emptied)}`}
    </div>
    <p class="muted">${e.bucket_size_hint}</p>`}function _s(t){let e=t.t,n=!!t.grow.sources?.sensor_reservoir,r=!!t.grow.sources?.sensor_weight;return u`<div class="card">
    <h2>${e.settings_calibration}</h2>
    ${n?u`
      <h3>${e.cal_reservoir}</h3>
      <p class="muted">${e.cal_res_hint}</p>
      <div class="kv">
        <span>${e.measured_now}</span><b>${De(t,"sensor_reservoir")}</b>
        <span>${e.res_empty} ${e.stored}</span><b>${Kn(t,"res_dist_empty","mm")}</b>
        <span>${e.res_full} ${e.stored}</span><b>${Kn(t,"res_dist_full","mm")}</b>
      </div>
      <div class="actions">
        ${C(t,"cal_res_empty",e.save_empty,`${e.res_empty}: ${De(t,"sensor_reservoir")}?`)}
        ${C(t,"cal_res_full",e.save_full,`${e.res_full}: ${De(t,"sensor_reservoir")}?`)}
      </div>`:p}
    ${Zn(t)}
    ${r?u`${t.grow.repot?p:u`<h3>${e.cal_pot}</h3>${fs(t)}`}
      <h3>${e.ui.bucket}</h3>${gs(t)}`:p}
    <h3>${e.lvpd}</h3>
    <div class="fields">${M(t,"leaf_offset",e.leaf_offset,{hint:e.leaf_hint})}</div>
  </div>`}function bs(t){let e=t.t,n=e.ui,r=t.grow.safety_overrides??[],s=(i,a)=>M(t,i,a,{hint:r.includes(i)?n.limit_manual:n.limit_auto});return u`<div class="card">
    <h2>${e.irrigation}</h2>
    <div class="fields">
      ${M(t,"dripper_flow_ml_min",e.dripper_flow,{hint:e.dripper_flow_hint})}
    </div>
    <details>
      <summary>${n.expert_limits}</summary>
      <p class="muted">${e.safety_hint}</p>
      <div class="fields">
        ${s("max_shot_seconds",e.max_shot_seconds)}
        ${s("max_shots_per_day",e.max_shots_per_day)}
        ${s("max_daily_runtime_min",e.max_daily_runtime)}
        ${s("max_saturation_pct",e.max_saturation)}
      </div>
      ${r.length?u`<div class="actions"><button class="action primary"
        @click=${()=>t.service("reset_safety_limits",{})}>${n.limits_reset}</button></div>`:p}
    </details>
  </div>`}function ys(t){let e=t.t;return u`<div class="card">
    <h2>${e.settings_grow}</h2>
    <div class="fields">
      ${t.grow.repot?p:M(t,"container_size_ml",e.container_size)}
      ${M(t,"tank_volume_l",e.tank_volume)}
      ${M(t,"power_price",e.power_price)}
    </div>
  </div>`}function vs(t){let e=t.t,n=!!t.grow.sources?.device_pump,r=t.state("test_status");return u`<div class="card">
    <h2>${e.settings_tools}</h2>
    ${r&&r.state!=="unknown"?u`<div class="kv">
      <span>${e.test_result}</span><b>${e.test_states[r.state]??r.state}</b></div>`:p}
    <div class="actions">
      ${C(t,"test_setup",e.test_setup,e.confirm_test_setup)}
      ${C(t,"test_pump",e.test_pump,e.confirm_test_pump,!n)}
      ${n?p:u`<span class="muted">${e.no_pump}</span>`}
    </div>
    <div class="actions">
      ${C(t,"export_csv",e.export_csv)}
      ${C(t,"mute_alerts",e.mute_alerts)}
    </div>
    ${t.grow.sources?.sensor_weight||t.grow.sources?.sensor_vwc?u`<h3>${e.reset_dryback}</h3>
    <p class="muted">${e.ui.reset_dryback_hint}</p>
    <div class="actions">${C(t,"reset_dryback",e.reset_dryback,`${e.reset_dryback}?`)}</div>`:p}
    <div class="actions isolated">
      ${C(t,"archive_grow",e.archive_grow,e.confirm_archive)}
    </div>
  </div>`}function qn(t){return u`${jn(t)}<div class="cols wide">
    <div class="col">${hs(t)}${_s(t)}${ys(t)}</div>
    <div class="col">${ms(t)}${bs(t)}${vs(t)}</div>
  </div>`}var ws=300*1e3,$s=10*1e3,Yn=3600*1e3,Xn=216,Jn="precision_grow_panel_grow",Qn="precision_grow_panel_tab",Me=["overview","irrigation","rootzone","climate","nutrients","log","reports","settings"],xs={overview:()=>_n,irrigation:t=>yn({grow:t}),rootzone:()=>Bn,climate:()=>kn,nutrients:()=>An,log:()=>null,reports:()=>Ln,settings:()=>null},ks={energy:"reports"};function Ss(){let t=localStorage.getItem(Qn)??"",e=ks[t]??t;return Me.includes(e)?e:"overview"}var Bt=class extends R{constructor(){super();this.narrow=!1;this._grows=null;this._selected=localStorage.getItem(Jn);this._tab=Ss();this._error=null;this._history={};this.addEventListener("pg-tab",n=>{let r=n.detail?.tab;Me.includes(r)&&(this._setTab(r),this.renderRoot.querySelector(".content")?.scrollIntoView?.({block:"start"}))})}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>this._refresh(),ws),this._repotTimer=window.setInterval(()=>{this._tab==="settings"&&this._grow?.repot&&this._refresh()},$s)}disconnectedCallback(){super.disconnectedCallback(),this._timer&&window.clearInterval(this._timer),this._repotTimer&&window.clearInterval(this._repotTimer)}firstUpdated(){this._refresh()}updated(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let n=this.renderRoot.querySelector(".tabs button.active");if(n&&n!==this._shownTab){this._shownTab=n;let r=n.parentElement;r.scrollLeft=n.offsetLeft-(r.clientWidth-n.offsetWidth)/2}}get _t(){return on(this.hass?.locale?.language??this.hass?.language)}get _grow(){if(this._grows?.length)return this._grows.find(n=>n.entry_id===this._selected)??this._grows[0]}async _refresh(){if(this.hass){try{let n=await this.hass.callWS({type:"precision_grow/grows"});this._grows=n.grows,this._error=null}catch(n){this._error=`${this._t.error}: ${n?.message??n}`;return}await this._loadHistory()}}async _loadHistory(){let n=this._grow,r=n?xs[this._tab](n):null;if(!n||!r)return;let s=new Map;for(let[a,l]of Object.entries(r)){let o=n.entities[a];o&&s.set(l,[...s.get(l)??[],o])}if(!s.size){this._history={};return}let i=Date.now();try{let a=await Promise.all([...s.entries()].map(async([l,o])=>{let d=await this.hass.callWS({type:"history/history_during_period",start_time:new Date(i-Math.min(l,Xn)*Yn).toISOString(),end_time:new Date(i).toISOString(),entity_ids:o,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});return l>Xn?this._withStatistics(d,o,i-l*Yn):d}));this._history=Object.assign({},...a)}catch{this._history={}}}async _withStatistics(n,r,s){let i={};try{i=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(s).toISOString(),statistic_ids:r,period:"hour",types:["mean","state"]})}catch{return n}let a={...n};for(let l of r){let o=n[l]??[],d=o.length?o[0].lu:1/0,c=(i[l]??[]).map(m=>({s:String(m.mean??m.state??""),lu:m.start/1e3})).filter(m=>m.s!==""&&m.lu<d),h=c.flatMap((m,f)=>f&&m.lu-c[f-1].lu>1.5*3600?[{s:"unavailable",lu:c[f-1].lu+3600},m]:[m]);a[l]=[...h,...o]}return a}reload(){this._refresh()}_select(n){this._selected=n.target.value,localStorage.setItem(Jn,this._selected),this._refresh()}_setTab(n){n!==this._tab&&(this._tab=n,localStorage.setItem(Qn,n),this._history={},this._refresh())}_toolbar(n){let r=this._t;return u`
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <div class="title">Precision Grow</div>
        ${this._grows&&this._grows.length>1?u`<select class="growsel" @change=${this._select} aria-label="Grow">
              ${this._grows.map(s=>u`<option value=${s.entry_id}
                ?selected=${s.entry_id===n?.entry_id}>${s.title}</option>`)}
            </select>`:n?u`<div class="growname">${n.title}</div>`:p}
      </div>
      ${n?u`<nav class="tabs" role="tablist">
        ${Me.map(s=>u`<button role="tab" aria-selected=${s===this._tab}
          class=${s===this._tab?"active":""} @click=${()=>this._setTab(s)}>${r.tabs[s]}</button>`)}
      </nav>`:p}`}_status(n){let r=this._t,s=r.ui,i=n.grow;if(q(n))return u`${this._flushBanner(n)}${Pe(n)}${Mt(n)?this._workBanner(n):p}`;if(i.repot)return Pe(n);if(Mt(n))return this._workBanner(n);let a=n.num("week_in_phase"),l=n.num("day_in_phase"),o=n.num("day_total"),d=n.state("steering_mode")?.state,c=n.state("p_phase")?.state??i.history?.day?.phase??null,h=n.state("auto_irrigation"),m=n.state("irrigation_locked")?.state==="on",f=n.state("steering_status")?.state==="pot_off",v=n.state("alert_level"),w=v?.attributes.count??0,$=[a!==null?_(s.week,{n:a}):"",l!==null?_(s.day_n,{n:l}):""].filter(Boolean).join(", ");return u`<section class="status wide" style="--phase:${Qt[i.phase]??"var(--divider-color)"}">
      <div class="srow">
        <div class="sphase">
          <span class="pname">${r.phases[i.phase]??i.phase}</span>
          ${$?u`<span class="pweek">${$}</span>`:p}
          ${o!==null?u`<span class="pday">${_(s.grow_day,{n:o})}</span>`:p}
        </div>
        <div class="chips">
          ${d?u`<button class="chip" @click=${()=>n.moreInfo("steering_mode")}>${r.modes[d]??d}</button>`:p}
          ${c?u`<button class="chip" title=${s.p_desc[c]??""} @click=${()=>n.moreInfo("p_phase")}>${c} ${s.p_short[c]??""}</button>`:p}
          ${h?u`<button class="chip ${f?"warning":m?"critical":h.state==="on"?"on":""}"
            @click=${()=>n.goTab("irrigation")}><span class="led"></span>${f?s.paused:m?Dt(n)?s.emergency_only:s.locked:h.state==="on"?s.auto_on:s.auto_off}</button>`:p}
          ${v?u`<button class="chip ${v.state}" @click=${()=>n.moreInfo("alert_level")}>
            ${w?`${r.alerts}: ${w}`:r.no_alerts}</button>`:p}
          ${i.pots?.length?C(n,"work_start",s.work_start):p}
        </div>
      </div>
      ${this._tab==="overview"||this._tab==="irrigation"?this._dayStrip(n):p}
    </section>`}_workBanner(n){let r=this._t.ui,s=n.grow.work?.since?new Date(n.grow.work.since):null,i=s&&!isNaN(s.getTime())?s.toLocaleTimeString(n.lang,{hour:"2-digit",minute:"2-digit"}):null,a=(n.grow.pots??[]).filter(o=>o.on_scale===!1).map(o=>o.name),l=n.grow.work?.done===!0;return u`<section class="status work wide" role="status">
      <div class="srow">
        <div class="wtext">
          <span class="pname">${r.work_running}</span>
          <span>${i?_(r.work_since,{time:i}):r.paused}</span>
          <span>${l?a.length?_(r.work_wait_pots,{pots:a.join(", ")}):r.work_wait:r.work_end_hint}</span>
        </div>
        ${C(n,"work_done",r.work_finish,void 0,l)}
      </div>
    </section>`}_flushBanner(n){let r=this._t,s=q(n)==="wait_tank",i=n.state("flush_status")?.attributes??{},a=i.recipe?.mix,l=n.grow.runoff_slots?.length??1,o=n.grow.entities.stop_flush;return u`<section class="status work wide" role="status">
      <div class="srow">
        <div class="wtext">
          <span class="pname">${s?r.flush_back_title:r.flush_move_title}</span>
          ${s?u`<span>${r.flush_states[i.result]??""}</span>`:u`${a?u`<span>${r.flush_need}: ${_(r.flush_need_value,{l:n.number(a.volume_l,1),n:l})}</span>`:p}
              <span>${r.flush_check}</span>`}
          <span>${r.flush_paused}</span>
        </div>
        <div class="wbtns">
          ${C(n,"confirm_flush",s?r.flush_back_done:r.flush_move_done)}
          ${!s&&o?u`<button class="action" @click=${()=>it(n,"button","press",o)}>${r.flush_cancel}</button>`:p}
          ${n.num("runoff_bucket")!==null&&n.grow.entities.bucket_emptied?u`<button class="action" @click=${()=>it(n,"button","press",n.grow.entities.bucket_emptied)}>${r.ui.bucket_emptied}</button>`:p}
        </div>
        ${s?p:u`<span class="wnote">${r.flush_cancel_hint}</span>`}
      </div>
    </section>`}_dayStrip(n){let r=this._t.ui,s=Date.now(),i=Et(n.grow.history?.day,s);if(!i)return p;let a=i.off-i.on,l=f=>Math.min(100,Math.max(0,(f-i.on)/a*100)),o=f=>new Date(f).toLocaleTimeString(n.lang,{hour:"2-digit",minute:"2-digit"}),d=s>=i.off||s<i.on,c=n.grow.history?.day?.planned_last_shot_at,h=c?Date.parse(c):NaN,m=!d&&!isNaN(h)&&h>i.on&&h<i.off;return u`<div class="daystrip ${d?"night":""}">
      <div class="dbar">
        ${i.phases.map(f=>{let v=!d&&f.phase===i.current;return u`<div class="pseg ${f.end>=i.off?"last":""} ${v?"cur":""} ${f.future&&!d?"future":""} ${f.end<=s||d?"past":""}"
            style="left:${l(f.start)}%;width:calc(${l(f.end)-l(f.start)}% - ${f.end<i.off?2:0}px)" title=${`${f.phase}: ${r.p_desc[f.phase]}`}>
            ${l(f.end)-l(f.start)>6?u`<span>${f.phase}</span>`:p}</div>`})}
        ${m?u`<div class="plan" style="left:${l(h)}%"></div>`:p}
        ${d?p:u`<div class="now" style="left:${l(s)}%"><span>${r.now}</span></div>`}
      </div>
      <div class="times">
        <span>${r.lights_on} ${o(i.on)}</span>
        ${d?u`<span>${r.night}</span>`:p}
        <span>${r.lights_off} ${o(i.off)}</span>
      </div>
      ${m?u`<div class="planrow"><span style="left:clamp(84px, ${l(h)}%, calc(100% - 84px))">${_(r.planned_last,{time:o(h)})}</span></div>`:p}
    </div>`}_body(n){switch(this._tab){case"irrigation":return vn(n);case"rootzone":return Wn(n);case"climate":return Sn(n);case"nutrients":return Pn(n);case"log":return Cn(n);case"reports":return Nn(n);case"settings":return qn(n);default:return bn(n)}}render(){let n=this._t;if(this._error)return u`${this._toolbar(void 0)}<div class="msg">${this._error}</div>`;if(this._grows===null)return u`${this._toolbar(void 0)}<div class="msg">${n.loading}</div>`;let r=this._grow;if(!r)return u`${this._toolbar(void 0)}<div class="msg">${n.no_grow}</div>`;let s=new qt(this.hass,r,n,this._history,this);return u`${this._toolbar(r)}
      <div class="content">
        ${this._status(s)}
        ${this._body(s)}
      </div>`}};Bt.properties={hass:{attribute:!1},narrow:{type:Boolean},_grows:{state:!0},_selected:{state:!0},_tab:{state:!0},_error:{state:!0},_history:{state:!0}},Bt.styles=I`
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
    .chips { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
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
    form .tbl { grid-column: 1 / -1; }
    .tbl.inputs td { padding: 4px 8px 4px 0; border-top: none; vertical-align: middle; }
    .tbl.inputs td:last-child { padding-right: 0; }
    .tbl.inputs input { min-width: 0; }
    .tbl.inputs { table-layout: fixed; }
    .tbl.inputs th:first-child { width: 72px; }
    .tbl.inputs td:first-child { overflow: hidden; text-overflow: ellipsis; }
    form.runoff + .muted { margin: 12px 0 0; }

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
    form.tankform { align-items: start; }
    form.tankform button { grid-column: 1 / -1; }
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
    /* actions are filled like the submit buttons, links to another tab stay outlined */
    button.action { font: inherit; font-size: 14px; cursor: pointer; min-height: 40px; padding: 8px 18px; border-radius: 8px;
      border: 1px solid var(--divider-color); background: var(--card-background-color);
      color: var(--primary-color); font-weight: 500; }
    button.action.primary { border-color: transparent; background: var(--primary-color); color: var(--text-primary-color, #fff); }
    button.action.primary:hover:not(:disabled) { background: color-mix(in srgb, var(--primary-color) 88%, var(--primary-text-color)); }
    /* darker than the theme's red: white text needs the contrast */
    .status.work { --work: color-mix(in srgb, var(--error-color, #db4437) 68%, #000);
      background: var(--work); border-color: var(--work); color: #fff; }
    .status.work .wtext { display: grid; gap: 2px; flex: 1 1 260px; font-size: 14px; line-height: 1.4; }
    .status.work .pname { background: none; color: inherit; padding: 0; }
    .status.work button.action.primary, .status.work button.action.primary:hover:not(:disabled) {
      background: #fff; color: #8f1d12; min-height: 52px; padding: 10px 32px; font-size: 17px; }
    .status.work .wbtns { display: flex; flex-wrap: wrap; gap: 8px; }
    .status.work .wnote { flex: 1 1 100%; font-size: 13px; }
    .status.work button.action:not(.primary), .status.work button.action:not(.primary):hover {
      background: transparent; color: #fff; border-color: #fff; min-height: 52px; }
    .steps { list-style: none; counter-reset: step; margin: 12px 0 0; padding: 0; display: grid; gap: 16px; }
    .steps li { counter-increment: step; display: grid; grid-template-columns: 28px 1fr; gap: 4px 10px; }
    .steps li::before { content: counter(step); width: 24px; height: 24px; border-radius: 50%; box-sizing: border-box;
      display: grid; place-items: center; font-size: 13px; font-weight: 500; border: 1px solid var(--divider-color); }
    .steps li.done::before { background: var(--success-color, #43a047); border-color: transparent; color: var(--card-background-color); }
    .steps li > * { grid-column: 2; }
    .steps li > .stitle { font-size: 14px; font-weight: 500; align-self: center; }
    .steps .state { font-size: 13px; font-variant-numeric: tabular-nums; }
    .steps p, .steps .actions { margin: 0; }
    .potsel.cal { display: flex; }
    .potsel.cal button { flex: 1; min-width: 0; }
    .potsel.cal small { display: block; font-size: 11px; font-weight: 400; color: var(--secondary-text-color); }
    .inline { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; }
    .inline .field { display: flex; flex-direction: column; margin: 0; flex: 0 1 150px; }
    .inline .hint { display: none; }
    .inline .ftext { align-self: flex-start; }
    details > summary { cursor: pointer; font-size: 14px; font-weight: 500; padding: 8px 0; }
    details > summary:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    /* per-plant table: one block per plant instead of six squeezed columns */
    @container (max-width: 560px) {
      .tbl.pots thead { display: none; }
      .tbl.pots, .tbl.pots tbody { display: block; }
      .tbl.pots tr { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px 12px; padding: 10px 0;
        border-top: 1px solid var(--divider-color); }
      .tbl.pots td { border: none; padding: 0; }
      .tbl.pots td:first-child { grid-column: 1 / -1; font-weight: 500; }
      .tbl.pots td[data-label]::before { content: attr(data-label); display: block; font-size: 11px; color: var(--secondary-text-color); }
    }
    button.action:not(.primary):hover { background: color-mix(in srgb, var(--primary-color) 8%, transparent); }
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
  `;customElements.get("precision-grow-panel")||customElements.define("precision-grow-panel",Bt);
