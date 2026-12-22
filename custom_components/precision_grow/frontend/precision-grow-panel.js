var Rt=globalThis,Lt=Rt.ShadowRoot&&(Rt.ShadyCSS===void 0||Rt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Xt=Symbol(),Te=new WeakMap,_t=class{constructor(t,n,r){if(this._$cssResult$=!0,r!==Xt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=n}get styleSheet(){let t=this.o,n=this.t;if(Lt&&t===void 0){let r=n!==void 0&&n.length===1;r&&(t=Te.get(n)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&Te.set(n,t))}return t}toString(){return this.cssText}},Ce=e=>new _t(typeof e=="string"?e:e+"",void 0,Xt),F=(e,...t)=>{let n=e.length===1?e[0]:t.reduce((r,s,i)=>r+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[i+1],e[0]);return new _t(n,e,Xt)},Ae=(e,t)=>{if(Lt)e.adoptedStyleSheets=t.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(let n of t){let r=document.createElement("style"),s=Rt.litNonce;s!==void 0&&r.setAttribute("nonce",s),r.textContent=n.cssText,e.appendChild(r)}},Jt=Lt?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let n="";for(let r of t.cssRules)n+=r.cssText;return Ce(n)})(e):e;var{is:On,defineProperty:In,getOwnPropertyDescriptor:Wn,getOwnPropertyNames:Vn,getOwnPropertySymbols:Un,getPrototypeOf:jn}=Object,Nt=globalThis,Ee=Nt.trustedTypes,Zn=Ee?Ee.emptyScript:"",Gn=Nt.reactiveElementPolyfillSupport,bt=(e,t)=>e,Qt={toAttribute(e,t){switch(t){case Boolean:e=e?Zn:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ze=(e,t)=>!On(e,t),Pe={attribute:!0,type:String,converter:Qt,reflect:!1,useDefault:!1,hasChanged:ze};Symbol.metadata??=Symbol("metadata"),Nt.litPropertyMetadata??=new WeakMap;var W=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,n=Pe){if(n.state&&(n.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((n=Object.create(n)).wrapped=!0),this.elementProperties.set(t,n),!n.noAccessor){let r=Symbol(),s=this.getPropertyDescriptor(t,r,n);s!==void 0&&In(this.prototype,t,s)}}static getPropertyDescriptor(t,n,r){let{get:s,set:i}=Wn(this.prototype,t)??{get(){return this[n]},set(a){this[n]=a}};return{get:s,set(a){let l=s?.call(this);i?.call(this,a),this.requestUpdate(t,l,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Pe}static _$Ei(){if(this.hasOwnProperty(bt("elementProperties")))return;let t=jn(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(bt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(bt("properties"))){let n=this.properties,r=[...Vn(n),...Un(n)];for(let s of r)this.createProperty(s,n[s])}let t=this[Symbol.metadata];if(t!==null){let n=litPropertyMetadata.get(t);if(n!==void 0)for(let[r,s]of n)this.elementProperties.set(r,s)}this._$Eh=new Map;for(let[n,r]of this.elementProperties){let s=this._$Eu(n,r);s!==void 0&&this._$Eh.set(s,n)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let n=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let s of r)n.unshift(Jt(s))}else t!==void 0&&n.push(Jt(t));return n}static _$Eu(t,n){let r=n.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,n=this.constructor.elementProperties;for(let r of n.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ae(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,n,r){this._$AK(t,r)}_$ET(t,n){let r=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,r);if(s!==void 0&&r.reflect===!0){let i=(r.converter?.toAttribute!==void 0?r.converter:Qt).toAttribute(n,r.type);this._$Em=t,i==null?this.removeAttribute(s):this.setAttribute(s,i),this._$Em=null}}_$AK(t,n){let r=this.constructor,s=r._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let i=r.getPropertyOptions(s),a=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Qt;this._$Em=s;let l=a.fromAttribute(n,i.type);this[s]=l??this._$Ej?.get(s)??l,this._$Em=null}}requestUpdate(t,n,r,s=!1,i){if(t!==void 0){let a=this.constructor;if(s===!1&&(i=this[t]),r??=a.getPropertyOptions(t),!((r.hasChanged??ze)(i,n)||r.useDefault&&r.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,r))))return;this.C(t,n,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,n,{useDefault:r,reflect:s,wrapped:i},a){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??n??this[t]),i!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(n=void 0),this._$AL.set(t,n)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(n){Promise.reject(n)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,i]of this._$Ep)this[s]=i;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[s,i]of r){let{wrapped:a}=i,l=this[s];a!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,i,l)}}let t=!1,n=this._$AL;try{t=this.shouldUpdate(n),t?(this.willUpdate(n),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(n)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(n)}willUpdate(t){}_$AE(t){this._$EO?.forEach(n=>n.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(n=>this._$ET(n,this[n])),this._$EM()}updated(t){}firstUpdated(t){}};W.elementStyles=[],W.shadowRootOptions={mode:"open"},W[bt("elementProperties")]=new Map,W[bt("finalized")]=new Map,Gn?.({ReactiveElement:W}),(Nt.reactiveElementVersions??=[]).push("2.1.2");var ee=globalThis,De=e=>e,Ht=ee.trustedTypes,Me=Ht?Ht.createPolicy("lit-html",{createHTML:e=>e}):void 0,ne="$lit$",V=`lit$${Math.random().toFixed(9).slice(2)}$`,re="?"+V,Kn=`<${re}>`,Y=document,vt=()=>Y.createComment(""),wt=e=>e===null||typeof e!="object"&&typeof e!="function",se=Array.isArray,Fe=e=>se(e)||typeof e?.[Symbol.iterator]=="function",te=`[ 	
\f\r]`,yt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Re=/-->/g,Le=/>/g,K=RegExp(`>|${te}(?:([^\\s"'>=/]+)(${te}*=${te}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ne=/'/g,He=/"/g,Oe=/^(?:script|style|textarea|title)$/i,ie=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),u=ie(1),S=ie(2),us=ie(3),X=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Be=new WeakMap,q=Y.createTreeWalker(Y,129);function Ie(e,t){if(!se(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Me!==void 0?Me.createHTML(t):t}var We=(e,t)=>{let n=e.length-1,r=[],s,i=t===2?"<svg>":t===3?"<math>":"",a=yt;for(let l=0;l<n;l++){let o=e[l],d,c,h=-1,m=0;for(;m<o.length&&(a.lastIndex=m,c=a.exec(o),c!==null);)m=a.lastIndex,a===yt?c[1]==="!--"?a=Re:c[1]!==void 0?a=Le:c[2]!==void 0?(Oe.test(c[2])&&(s=RegExp("</"+c[2],"g")),a=K):c[3]!==void 0&&(a=K):a===K?c[0]===">"?(a=s??yt,h=-1):c[1]===void 0?h=-2:(h=a.lastIndex-c[2].length,d=c[1],a=c[3]===void 0?K:c[3]==='"'?He:Ne):a===He||a===Ne?a=K:a===Re||a===Le?a=yt:(a=K,s=void 0);let g=a===K&&e[l+1].startsWith("/>")?" ":"";i+=a===yt?o+Kn:h>=0?(r.push(d),o.slice(0,h)+ne+o.slice(h)+V+g):o+V+(h===-2?l:g)}return[Ie(e,i+(e[n]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},$t=class e{constructor({strings:t,_$litType$:n},r){let s;this.parts=[];let i=0,a=0,l=t.length-1,o=this.parts,[d,c]=We(t,n);if(this.el=e.createElement(d,r),q.currentNode=this.el.content,n===2||n===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(s=q.nextNode())!==null&&o.length<l;){if(s.nodeType===1){if(s.hasAttributes())for(let h of s.getAttributeNames())if(h.endsWith(ne)){let m=c[a++],g=s.getAttribute(h).split(V),v=/([.?@])?(.*)/.exec(m);o.push({type:1,index:i,name:v[2],strings:g,ctor:v[1]==="."?Ft:v[1]==="?"?Ot:v[1]==="@"?It:Q}),s.removeAttribute(h)}else h.startsWith(V)&&(o.push({type:6,index:i}),s.removeAttribute(h));if(Oe.test(s.tagName)){let h=s.textContent.split(V),m=h.length-1;if(m>0){s.textContent=Ht?Ht.emptyScript:"";for(let g=0;g<m;g++)s.append(h[g],vt()),q.nextNode(),o.push({type:2,index:++i});s.append(h[m],vt())}}}else if(s.nodeType===8)if(s.data===re)o.push({type:2,index:i});else{let h=-1;for(;(h=s.data.indexOf(V,h+1))!==-1;)o.push({type:7,index:i}),h+=V.length-1}i++}}static createElement(t,n){let r=Y.createElement("template");return r.innerHTML=t,r}};function J(e,t,n=e,r){if(t===X)return t;let s=r!==void 0?n._$Co?.[r]:n._$Cl,i=wt(t)?void 0:t._$litDirective$;return s?.constructor!==i&&(s?._$AO?.(!1),i===void 0?s=void 0:(s=new i(e),s._$AT(e,n,r)),r!==void 0?(n._$Co??=[])[r]=s:n._$Cl=s),s!==void 0&&(t=J(e,s._$AS(e,t.values),s,r)),t}var Bt=class{constructor(t,n){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=n}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:n},parts:r}=this._$AD,s=(t?.creationScope??Y).importNode(n,!0);q.currentNode=s;let i=q.nextNode(),a=0,l=0,o=r[0];for(;o!==void 0;){if(a===o.index){let d;o.type===2?d=new ot(i,i.nextSibling,this,t):o.type===1?d=new o.ctor(i,o.name,o.strings,this,t):o.type===6&&(d=new Wt(i,this,t)),this._$AV.push(d),o=r[++l]}a!==o?.index&&(i=q.nextNode(),a++)}return q.currentNode=Y,s}p(t){let n=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,n),n+=r.strings.length-2):r._$AI(t[n])),n++}},ot=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,n,r,s){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=t,this._$AB=n,this._$AM=r,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,n=this._$AM;return n!==void 0&&t?.nodeType===11&&(t=n.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,n=this){t=J(this,t,n),wt(t)?t===p||t==null||t===""?(this._$AH!==p&&this._$AR(),this._$AH=p):t!==this._$AH&&t!==X&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Fe(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==p&&wt(this._$AH)?this._$AA.nextSibling.data=t:this.T(Y.createTextNode(t)),this._$AH=t}$(t){let{values:n,_$litType$:r}=t,s=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=$t.createElement(Ie(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===s)this._$AH.p(n);else{let i=new Bt(s,this),a=i.u(this.options);i.p(n),this.T(a),this._$AH=i}}_$AC(t){let n=Be.get(t.strings);return n===void 0&&Be.set(t.strings,n=new $t(t)),n}k(t){se(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,s=0;for(let i of t)s===n.length?n.push(r=new e(this.O(vt()),this.O(vt()),this,this.options)):r=n[s],r._$AI(i),s++;s<n.length&&(this._$AR(r&&r._$AB.nextSibling,s),n.length=s)}_$AR(t=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);t!==this._$AB;){let r=De(t).nextSibling;De(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Q=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,n,r,s,i){this.type=1,this._$AH=p,this._$AN=void 0,this.element=t,this.name=n,this._$AM=s,this.options=i,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=p}_$AI(t,n=this,r,s){let i=this.strings,a=!1;if(i===void 0)t=J(this,t,n,0),a=!wt(t)||t!==this._$AH&&t!==X,a&&(this._$AH=t);else{let l=t,o,d;for(t=i[0],o=0;o<i.length-1;o++)d=J(this,l[r+o],n,o),d===X&&(d=this._$AH[o]),a||=!wt(d)||d!==this._$AH[o],d===p?t=p:t!==p&&(t+=(d??"")+i[o+1]),this._$AH[o]=d}a&&!s&&this.j(t)}j(t){t===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Ft=class extends Q{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===p?void 0:t}},Ot=class extends Q{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==p)}},It=class extends Q{constructor(t,n,r,s,i){super(t,n,r,s,i),this.type=5}_$AI(t,n=this){if((t=J(this,t,n,0)??p)===X)return;let r=this._$AH,s=t===p&&r!==p||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,i=t!==p&&(r===p||s);s&&this.element.removeEventListener(this.name,this,r),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Wt=class{constructor(t,n,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=n,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){J(this,t)}},Ve={M:ne,P:V,A:re,C:1,L:We,R:Bt,D:Fe,V:J,I:ot,H:Q,N:Ot,U:It,B:Ft,F:Wt},qn=ee.litHtmlPolyfillSupport;qn?.($t,ot),(ee.litHtmlVersions??=[]).push("3.3.3");var Ue=(e,t,n)=>{let r=n?.renderBefore??t,s=r._$litPart$;if(s===void 0){let i=n?.renderBefore??null;r._$litPart$=s=new ot(t.insertBefore(vt(),i),i,void 0,n??{})}return s._$AI(e),s};var ae=globalThis,R=class extends W{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let n=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ue(n,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return X}};R._$litElement$=!0,R.finalized=!0,ae.litElementHydrateSupport?.({LitElement:R});var Yn=ae.litElementPolyfillSupport;Yn?.({LitElement:R});(ae.litElementVersions??=[]).push("4.2.2");var xt=600,tt=64,lt=3600*1e3,Vt=4,je=4,Xn={"\xB0C":4,"%":10,kPa:.4,"mS/cm":.6,"":.6},kt=class extends R{constructor(){super(...arguments);this.series=[];this.start=0;this.end=0;this.noData="No data";this.lang="en";this.target="";this._hover=null}_x(n){let r=Math.max(1,this.end-this.start);return Vt+(n-this.start)/r*(xt-Vt-je)}_range(n){let r=1/0,s=-1/0;for(let[,l]of n.points)isFinite(l)&&(l<r&&(r=l),l>s&&(s=l));if(n.band&&(r=Math.min(r,n.band[0]),s=Math.max(s,n.band[1])),!isFinite(r))return[0,1];let i=Xn[n.unit]??0;if(s-r<i){let l=(r+s)/2;return[l-i/2,l+i/2]}if(s-r<1e-6)return[r-1,s+1];let a=(s-r)*.08;return[r-a,s+a]}_valueAt(n,r){let s=null;for(let[i,a]of n.points){if(i>r)break;s=isFinite(a)?a:null}return s}_onMove(n){let r=n.currentTarget.getBoundingClientRect(),s=(n.clientX-r.left)/r.width;this._hover=this.start+Math.min(1,Math.max(0,s))*(this.end-this.start)}_lane(n,r){let[s,i]=this._range(n),a=h=>tt-4-(h-s)/(i-s)*(tt-8),l=r*tt,o="",d=!1;n.points.forEach(([h,m],g)=>{let v=this._x(h).toFixed(1);if(!isFinite(m)){d&&(o+=`L${v},${(l+a(n.points[g-1][1])).toFixed(1)}`),d=!1;return}let _=(l+a(m)).toFixed(1);if(!d)o+=`M${v},${_}`;else{let $=(l+a(n.points[g-1][1])).toFixed(1);o+=`L${v},${$}L${v},${_}`}d=!0}),d&&(o+=`L${this._x(this.end).toFixed(1)},${(l+a(n.points[n.points.length-1][1])).toFixed(1)}`);let c=n.band?S`<rect class="band" x=${Vt} width=${xt-Vt-je}
          y=${l+a(n.band[1])} height=${Math.max(0,a(n.band[0])-a(n.band[1]))}></rect>`:p;return S`
      <line class="sep" x1="0" x2=${xt} y1=${l+tt} y2=${l+tt}></line>
      ${c}
      <path d=${o} stroke=${n.color} class="line"></path>`}render(){let n=this.series.filter(o=>o.points.length);if(!n.length)return u`<div class="empty">${this.noData}</div>`;let r=n.length*tt,s=this._hover!==null?this._x(this._hover):null,i=this._ticks(),a=o=>Math.min(96,Math.max(4,this._x(o)/xt*100)),l=o=>o.decimals??1;return u`
      <div class="wrap">
        <div class="labels">
          ${n.map(o=>{let d=this._hover!==null?this._valueAt(o,this._hover):this._valueAt(o,1/0);return u`<div class="label" style="height:${tt}px">
              <span class="dot" style="background:${o.color}"></span>
              <span class="name">${o.label}</span>
              <span class="val">${d===null?"\u2013":d.toLocaleString(this.lang,{minimumFractionDigits:l(o),maximumFractionDigits:l(o)})} ${o.unit}</span>
              ${o.band&&this.target?u`<span class="tgt">${this.target} ${o.band.map(c=>c.toLocaleString(this.lang,{minimumFractionDigits:l(o)>1?l(o):0,maximumFractionDigits:Math.max(1,l(o))})).join("\u2013")}</span>`:p}
            </div>`})}
        </div>
        <svg viewBox="0 0 ${xt} ${r}" preserveAspectRatio="none" style="height:${r}px"
          @pointermove=${this._onMove} @pointerleave=${()=>this._hover=null}>
          ${i.map(o=>S`<line class="vgrid" x1=${this._x(o)} x2=${this._x(o)} y1="0" y2=${r}></line>`)}
          ${n.map((o,d)=>this._lane(o,d))}
          ${s!==null?S`<line class="hover" x1=${s} x2=${s} y1="0" y2=${r}></line>`:p}
        </svg>
      </div>
      <div class="axis"><div class="ticks">
        ${this._hover!==null?u`<span class="cur" style="left:${a(this._hover)}%">${this._time(this._hover,!0)}</span>`:i.map(o=>u`<span style="left:${a(o)}%">${this._time(o)}</span>`)}
      </div></div>`}_ticks(){let n=this.end-this.start,r=[],s=new Date(this.start);if(s.setMinutes(0,0,0),n<=36*lt){let i=n>12*lt?6:n>4*lt?2:1;for(let a=s.getTime();a<=this.end;a+=lt)a>=this.start&&new Date(a).getHours()%i===0&&r.push(a)}else{let i=Math.max(1,Math.ceil(n/(24*lt)/7));for(s.setHours(24);s.getTime()<=this.end;s.setDate(s.getDate()+i))r.push(s.getTime())}return r.filter(i=>i-this.start>n*.04&&this.end-i>n*.04)}_time(n,r=!1){let s=new Date(n);return this.end-this.start>36*lt?s.toLocaleString(this.lang,{day:"2-digit",month:"2-digit",...r?{hour:"2-digit",minute:"2-digit"}:{}}):s.toLocaleTimeString(this.lang,{hour:"2-digit",minute:"2-digit"})}};kt.properties={series:{attribute:!1},start:{type:Number},end:{type:Number},noData:{type:String,attribute:"no-data"},target:{type:String},lang:{type:String},_hover:{state:!0}},kt.styles=F`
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
  `;customElements.get("pg-chart")||customElements.define("pg-chart",kt);var T={l:44,r:10,t:20,b:22},St=3600*1e3,O=24*St;function Jn(e){for(let t=0;t<3;t++)if(Math.abs(e*10**t-Math.round(e*10**t))<1e-6)return t;return 3}function Qn(e){let t=Math.pow(10,Math.floor(Math.log10(e))),n=e/t;return(n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*t}var Tt=class extends R{constructor(){super(...arguments);this.series=[];this.areas=[];this.rules=[];this.spans=[];this.markers=[];this.start=0;this.end=0;this.height=200;this.unit="";this.decimals=1;this.lang="en";this.noData="No data";this.zero=!1;this.days=!1;this._w=0;this._hover=null}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(n=>{let r=Math.round(n[0].contentRect.width);r&&r!==this._w&&(this._w=r)}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}get _hasData(){return this.series.some(n=>n.points.length)}_yRange(){let n=1/0,r=-1/0,s=l=>{isFinite(l)&&(l<n&&(n=l),l>r&&(r=l))};for(let l of this.series)for(let[o,d]of l.points)o>=this.start-O&&o<=this.end+O&&s(d);for(let l of this.areas)for(let[,o,d]of l.points)s(o),s(d);for(let l of this.rules)s(l.y);if(this.zero&&s(0),!isFinite(n))return[0,1,.5];r-n<1e-6&&(n-=1,r+=1);let i=(r-n)*.08;n=n>=0?Math.max(0,this.zero?n:n-i):n-i,r+=i;let a=Qn((r-n)/4);return[Math.floor(n/a)*a,Math.ceil(r/a)*a,a]}_fmt(n,r=this.decimals){return n.toLocaleString(this.lang,{minimumFractionDigits:r,maximumFractionDigits:r})}_time(n,r=!1){let s=new Date(n);return this.days||r?s.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit"}):s.toLocaleTimeString(this.lang,{hour:"2-digit",minute:"2-digit"})}_valueAt(n,r){if(!n.points.length)return null;if(n.kind==="bars"||n.kind==="dots"){let i=n.kind==="bars"?O/2:(this.end-this.start)/40,a=null;for(let l of n.points){if(!isFinite(l[1]))continue;let o=n.kind==="bars"?l[0]+O/2:l[0];Math.abs(o-r)<=i&&(!a||Math.abs(o-r)<Math.abs(a[0]-r))&&(a=[o,l[1]])}return a?a[1]:null}let s=null;for(let[i,a]of n.points){if(i>r)break;s=isFinite(a)?a:null}return s}_onMove(n){let r=n.currentTarget.getBoundingClientRect(),s=n.clientX-r.left-T.l,i=r.width-T.l-T.r,a=Math.min(1,Math.max(0,s/i));this._hover=this.start+a*(this.end-this.start)}_xTicks(n){let r=this.end-this.start,s=[];if(!this.days&&r<=50*St){let o=(n<420?6:3)*St,d=new Date(this.start);d.setMinutes(0,0,0);let c=d.getTime();for(;c<this.start||new Date(c).getHours()%(o/St)!==0;)c+=St;for(;c<=this.end;c+=o)s.push(c);return s}let i=Math.max(1,Math.round(r/O)),a=Math.max(1,Math.ceil(i/Math.max(2,Math.floor(n/64)))),l=new Date(this.start);l.setHours(0,0,0,0);for(let o=l.getTime()+(this.days?O/2:O),d=0;o<=this.end;o+=O,d++)d%a===0&&o>=this.start&&s.push(o);return s}render(){if(!this._hasData)return u`<div class="empty">${this.noData}</div>`;let n=this._w||600,r=this.height,s=Math.max(10,n-T.l-T.r),i=r-T.t-T.b,[a,l,o]=this._yRange(),d=Math.max(1,this.end-this.start),c=f=>T.l+(f-this.start)/d*s,h=f=>T.t+i-(f-a)/(l-a)*i,m=`c${Math.random().toString(36).slice(2,8)}`,g=[];for(let f=a;f<=l+o/2;f+=o)g.push(f);let v=Jn(o),_=this.spans.map(f=>{let b=Math.max(T.l,c(f.start)),w=Math.min(T.l+s,c(f.end));if(w-b<1)return p;let M=w-b>22;return S`<g class="span s${f.shade} ${f.estimated?"est":""}">
        <rect x=${b} y=${T.t} width=${w-b} height=${i}><title>${f.title??f.label}</title></rect>
        <line x1=${b} x2=${b} y1=${T.t} y2=${T.t+i}></line>
        ${M?S`<text x=${(b+w)/2} y=${T.t-6} text-anchor="middle">${f.label}</text>`:p}
      </g>`}),$=this.areas.map(f=>{if(!f.points.length)return p;let b=f.points.map(([M,,N])=>`${c(M).toFixed(1)},${h(N).toFixed(1)}`),w=[...f.points].reverse().map(([M,N])=>`${c(M).toFixed(1)},${h(N).toFixed(1)}`);return S`<polygon class="area" points=${[...b,...w].join(" ")}></polygon>`}),k=[],P=[...this.rules].sort((f,b)=>b.y-f.y).map(f=>{let b=h(f.y),w=b-4;return k.some(M=>Math.abs(M-w)<11)&&(w=b+11),k.some(M=>Math.abs(M-w)<11)&&(w=NaN),isNaN(w)||k.push(w),S`<g class="rule ${f.tone??"neutral"}">
        <line x1=${T.l} x2=${T.l+s} y1=${b} y2=${b}></line>
        ${isNaN(w)?p:S`<text x=${T.l+s-2} y=${w} text-anchor="end">${f.label}</text>`}
      </g>`}),E=this.series.map(f=>{let b=f.points.filter(([N])=>N>=this.start-O&&N<=this.end+O);if(!b.length)return p;if(f.kind==="bars"){let N=Math.max(2,O/d*s-2);return b.map(([at,ft])=>{let j=f.inBand?f.inBand(ft):!0,gt=c(at)+1,ke=h(Math.max(ft,a)),Se=h(Math.max(0,a));return S`<rect class="bar ${j?"":"off"}" x=${gt} y=${Math.min(ke,Se)} width=${N}
            height=${Math.max(1,Math.abs(Se-ke))} rx=${Math.min(3,N/3)}
            style=${j?`fill:${f.color}`:""}></rect>`})}if(f.kind==="dots")return b.filter(([,N])=>isFinite(N)).map(([N,at])=>S`<circle class="dot" cx=${c(N)} cy=${h(at)} r="4" style="fill:${f.color}"></circle>`);let w="",M=!1;return b.forEach(([N,at],ft)=>{let j=c(N).toFixed(1);if(!isFinite(at)){M&&f.kind==="step"&&(w+=`L${j},${h(b[ft-1][1]).toFixed(1)}`),M=!1;return}let gt=h(at).toFixed(1);M?f.kind==="step"?w+=`L${j},${h(b[ft-1][1]).toFixed(1)}L${j},${gt}`:w+=`L${j},${gt}`:w+=`M${j},${gt}`,M=!0}),S`<path class="line ${f.dashed?"dashed":""}" d=${w} style="stroke:${f.color}"></path>`}),L=this.markers.filter(f=>f.t>=this.start&&f.t<=this.end).map(f=>{let b=c(f.t),w=T.t+i;return S`<g class="marker"><line x1=${b} x2=${b} y1=${w-7} y2=${w}></line>
        <path d="M${b-4},${w-7} L${b+4},${w-7} L${b},${w-12} Z"></path></g>`}),x=this._hover!==null?c(this._hover):null,z=this._xTicks(s);return u`
      ${this._readout()}
      <svg width=${n} height=${r} viewBox="0 0 ${n} ${r}" role="img"
        @pointermove=${this._onMove} @pointerleave=${()=>this._hover=null}>
        <defs><clipPath id=${m}><rect x=${T.l} y=${T.t-1} width=${s} height=${i+2}></rect></clipPath></defs>
        ${_}
        ${g.map(f=>S`<line class="grid" x1=${T.l} x2=${T.l+s} y1=${h(f)} y2=${h(f)}></line>
          <text class="tick" x=${T.l-6} y=${h(f)+4} text-anchor="end">${f.toLocaleString(this.lang,{maximumFractionDigits:v,minimumFractionDigits:v})}</text>`)}
        <g clip-path="url(#${m})">${$}${P}${E}</g>
        ${L}
        ${z.map(f=>S`<text class="tick" x=${c(f)} y=${r-6} text-anchor="middle">${this._time(f)}</text>`)}
        ${x!==null?S`<line class="hover" x1=${x} x2=${x} y1=${T.t} y2=${T.t+i}></line>`:p}
      </svg>`}_readout(){let n=this._hover,r=this.series.filter(l=>l.legend!==!1&&l.points.length).map(l=>{let o=l.points[l.points.length-1][1],d=n!==null?this._valueAt(l,n):isFinite(o)?o:null,c=l.kind==="bars"?u`<span class="sw box" style="background:${l.color}"></span>`:l.kind==="dots"?u`<span class="sw round" style="background:${l.color}"></span>`:u`<span class="sw ln ${l.dashed?"dashed":""}" style="border-color:${l.color}"></span>`;return u`<span class="it">${c}${l.label}
        <b>${d===null?"\u2013":this._fmt(d)}${this.unit?u`&nbsp;${this.unit}`:p}</b></span>`}),s=this.rules.map(l=>u`<span class="it rl ${l.tone??"neutral"}"><span class="sw rule"></span>${l.label}
      <b>${this._fmt(l.y)}${this.unit?u`&nbsp;${this.unit}`:p}</b></span>`),i=this.areas.filter(l=>l.label).map(l=>u`<span class="it"><span class="sw area"></span>${l.label}</span>`),a=p;if(n!==null&&this.markers.length){let l=(this.end-this.start)/60,o=this.markers.find(d=>Math.abs(d.t-n)<=l);o&&(a=u`<span class="it mk"><span class="sw tri"></span>${o.label}</span>`)}return u`<div class="readout">
      <span class="when">${n!==null?this._time(n):""}</span>
      ${r}${a}${s}${i}
    </div>`}};Tt.properties={series:{attribute:!1},areas:{attribute:!1},rules:{attribute:!1},spans:{attribute:!1},markers:{attribute:!1},start:{type:Number},end:{type:Number},height:{type:Number},unit:{type:String},decimals:{type:Number},lang:{type:String},noData:{type:String,attribute:"no-data"},zero:{type:Boolean},days:{type:Boolean},_w:{state:!0},_hover:{state:!0}},Tt.styles=F`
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
  `;customElements.get("pg-plot")||customElements.define("pg-plot",Tt);function et(e,t){return e==null||!t?null:e>t[1]?"above":e<t[0]?"below":"in"}var tr={weight:["sensor_weight"],dryback_pct:["sensor_weight"],dryback_rate:["sensor_weight"],transpiration_rate:["sensor_weight"],temperature:["sensor_temp"],humidity:["sensor_humidity"],vpd:["sensor_temp","sensor_humidity"],lvpd:["sensor_temp","sensor_humidity"],co2:["sensor_co2"],ppfd:["sensor_ppfd"],ec:["sensor_ec"],ph:["sensor_ph"],water_temp:["sensor_water_temp"],reservoir_pct:["sensor_reservoir"]},Ut=class{constructor(t,n,r,s,i){this.hass=t;this.grow=n;this.t=r;this.history=s;this.host=i}get lang(){return this.hass.locale?.language??this.hass.language}state(t){let n=this.grow.entities[t];return n?this.hass.states[n]:void 0}has(t){return!!this.state(t)}num(t){let n=this.state(t);if(!n)return null;let r=parseFloat(n.state);return isFinite(r)?r:null}number(t,n=1,r=!1){return t.toLocaleString(this.lang,{maximumFractionDigits:n,minimumFractionDigits:r?n:0})}money(t){return`${this.number(t,2,!0)} \u20AC`}duration(t){let n=Math.max(0,Math.round(t)),r=Math.floor(n/60);return r?`${r} h${n%60?` ${n%60} min`:""}`:`${n} min`}climateBand(t){let n=(this.state("climate_status")?.attributes.targets??{})[t];return Array.isArray(n)?[n[0],n[1]]:this.band(t==="temp"?"temp_day":"rh")}plant(t,n=""){return this.grow.runoff_slots?.find(r=>r.index===t)?.name??n}fmt(t,n=1,r=!1){let s=this.state(t);if(!s||s.state==="unknown"||s.state==="unavailable")return"\u2013";let i=parseFloat(s.state),a=s.attributes.unit_of_measurement??"";if(!isFinite(i))return s.state;let l=this.number(i,n,r);return a?`${l} ${a}`:l}status(t){return this.state(t)?.state}range(t,n){return!Array.isArray(t)||t[0]==null||t[1]==null?"":`${this.t.target} ${t[0]}\u2013${t[1]} ${n}`}band(t){let n=this.grow.targets[t];return Array.isArray(n)?[n[0],n[1]]:null}date(t){if(!t)return"\u2013";let n=new Date(t.length===10?`${t}T00:00:00`:t);return isNaN(n.getTime())?t:n.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit",year:"numeric"})}shortDate(t){let n=new Date(t);return isNaN(n.getTime())?t:n.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit"})}moreInfo(t){let n=this.grow.entities[t]??t;this.host.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:n},bubbles:!0,composed:!0}))}toast(t){this.host.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}async service(t,n){try{return await this.hass.callService("precision_grow",t,{entry_id:this.grow.entry_id,...n}),this.toast(this.t.saved),this.reload(),!0}catch(r){return this.toast(`${this.t.save_failed}: ${r?.message??r}`),!1}}silent(t){return(tr[t]??[]).some(n=>{let r=this.grow.sources?.[n];if(!r)return!1;let s=this.hass.states[r]?.state;return s===void 0||s==="unavailable"||s==="unknown"})}absent(t){return{title:this.silent(t)?this.t.ui.sensor_silent:this.t.ui.missing_sensor}}points(t,n=!0){let r=this.grow.entities[t],s=r?this.history[r]:void 0;if(!s)return[];let i=[];for(let l of s){let o=parseFloat(l.s);isFinite(o)?i.push([l.lu*1e3,o]):i.length&&isFinite(i[i.length-1][1])&&i.push([l.lu*1e3,NaN])}let a=this.num(t);return n&&i.length&&a!==null&&i.push([Date.now(),a]),i}refresh(){this.host.requestUpdate?.()}reload(){this.host.reload?.()}goTab(t){this.host.dispatchEvent(new CustomEvent("pg-tab",{detail:{tab:t}}))}val(t){return this.num(t)}unitOf(t){return this.state(t)?.attributes.unit_of_measurement??""}reading(t){let n=this.t,r=t.decimals??1,s=t.fixed??r>=2,i=()=>{t.missing?.tab?this.goTab(t.missing.tab):t.tab?this.goTab(t.tab):t.key&&this.moreInfo(t.key)};if(t.missing||t.value==null&&t.text==null){let _=t.missing??this.absent(t.key??"");return u`<button class="reading missing" @click=${i}>
        <span class="rhead"><span class="rlabel">${t.label}</span></span>
        <span class="rmiss">${_.title}</span>
        ${_.hint?u`<span class="rsub">${_.hint}</span>`:p}
      </button>`}let a=t.scaleValue!==void 0?t.scaleValue:t.value,l=et(a,t.band),o=t.neutral?null:l,d=t.neutral?t.status:t.status??(o==="in"?"ok":o?"warning":void 0),c=t.word??(d==="critical"?o==="below"?n.ui.below:o==="above"?n.ui.above:"":o==="in"?n.ui.in_band:o==="above"?n.ui.above:o==="below"?n.ui.below:""),h=t.unit??(t.key?this.unitOf(t.key):"");if(o&&o!=="in"&&t.band&&r<2&&a===t.value){let _=Number(t.value.toFixed(r));_>=t.band[0]&&_<=t.band[1]&&(r+=1)}let m=t.text??`${t.signed&&t.value>0?"+":""}${this.number(t.value,r,s)}`,g=p;if(t.meter!=null)g=u`<span class="scale meter" aria-hidden="true"><span class="fillbar" style="width:${Math.min(100,Math.max(0,t.meter))}%"></span></span>`;else if(t.band&&a!=null){let[_,$]=t.band,k=Math.max($-_,Math.abs($)*.1,.1),P=_===0&&a>=0?0:Math.min(_-k*.75,a-k*.1),E=Math.max($+k*.75,a+k*.1),L=x=>(x-P)/(E-P)*100;g=u`<span class="scale" aria-hidden="true">
        <span class="zone" style="left:${L(_)}%;width:${L($)-L(_)}%"></span>
        <span class="mark" style="left:${L(a)}%"></span>
      </span>`}let v=t.sub??(t.band?er(n.ui.target_band,t.band,h,this,s?r:0):"");return u`<button class="reading ${d??""} ${o&&o!=="in"?"off":""} ${t.neutral?"neutral":""}" @click=${i}>
      <span class="rhead"><span class="rlabel">${t.label}</span>
        ${c?u`<span class="rstate">${c}</span>`:p}</span>
      <span class="rval ${typeof m=="string"&&m.length>12?"txt":""}">${m}${h&&!t.text?u`<small>${h}</small>`:p}</span>
      ${g}
      ${v?u`<span class="rsub">${v}</span>`:p}
    </button>`}tile(t,n,r={}){return this.grow.entities[t]?this.reading({key:t,label:n,text:r.value??this.fmt(t,r.decimals),sub:r.sub,status:r.status==="optimal"?"ok":r.status==="high"||r.status==="low"?"warning":r.status}):p}};function er(e,t,n,r,s=0){let i=a=>r.number(a,s||2,s>0);return e.replace("{lo}",i(t[0])).replace("{hi}",i(t[1])).replace("{unit}",n).trim()}async function nt(e,t,n,r,s={}){try{return await e.hass.callService(t,n,{entity_id:r,...s}),e.toast(e.t.saved),e.reload(),!0}catch(i){return e.toast(`${e.t.save_failed}: ${i?.message??i}`),!1}}function Ge(e,t,n){return u`<div class="field">
    <label><span class="ftext">${e}</span>${t}</label>
    <div class="hint">${n??p}</div>
  </div>`}function Ze(e){let t=parseFloat(e);return isFinite(t)?String(t):""}function D(e,t,n,r={}){let s=e.grow.entities[t],i=s?e.hass.states[s]:void 0;if(!s||!i)return p;let a=i.attributes,l=a.unit_of_measurement==="d"?e.t.days:a.unit_of_measurement,o=l?` (${l})`:"",d=c=>{let h=c.target,m=B(h.value);if(m===void 0||!h.checkValidity()){h.value=Ze(i.state);return}nt(e,"number","set_value",s,{value:m})};return Ge(`${n}${o}`,u`<input type="number" inputmode="decimal"
    min=${a.min??""} max=${a.max??""} step=${a.step??"any"}
    .value=${Ze(i.state)}
    @change=${d}>`,r.hint)}function Ke(e,t,n,r={}){let s=e.grow.entities[t],i=s?e.hass.states[s]:void 0;if(!s||!i)return p;let a=l=>{let o=l.target.value;/^\d{2}:\d{2}$/.test(o)&&nt(e,"time","set_value",s,{time:`${o}:00`})};return Ge(n,u`<input type="time" .value=${i.state.slice(0,5)} @change=${a}>`,r.hint)}function C(e,t,n,r,s=!1){let i=e.grow.entities[t];if(!i)return p;let a=()=>nt(e,"button","press",i);return r?u`<pg-confirm-button label=${n} confirm-label=${r} ?disabled=${s}
      @confirmed=${a}></pg-confirm-button>`:u`<button class="action primary" ?disabled=${s} @click=${a}>${n}</button>`}function qe(e,t,n,r,s){let i=e.grow.entities[t],a=i?e.hass.states[i]:void 0;if(!i||!a)return p;let l=a.state,o=a.attributes.options??[];return u`<div class="field solo">
    <label>${n}
      <select class="input" @change=${d=>l=d.target.value}>
        ${o.map(d=>u`<option value=${d} ?selected=${d===a.state}>${r[d]??d}</option>`)}
      </select>
    </label>
    <pg-confirm-button label=${e.t.apply} confirm-label=${s}
      @confirmed=${()=>l!==a.state&&nt(e,"select","select_option",i,{option:l})}></pg-confirm-button>
  </div>`}function U(e){let t={};return new FormData(e).forEach((n,r)=>{let s=String(n).trim();s!==""&&(t[r]=s)}),t}function B(e){if(e===void 0)return;let t=parseFloat(e.replace(",","."));return isFinite(t)?t:void 0}var nr={todo:"To do",todo_none:"Nothing to do right now.",todo_flower:"Switch to 12/12",todo_flower_why:"Veg time reached. A few more days at 18 h are fine.",todo_seedling:"Seedling ready: start veg",todo_phase:"Start the next phase: {to}",todo_phase_why:"{phase} has reached its planned length.",todo_flush:"Flush recommended",todo_runoff:"Measure runoff",todo_runoff_why:"The root zone estimate needs EC and pH of the runoff, one log per plant.",todo_fresh_runoff:"Measure fresh runoff",todo_fresh_runoff_why:"The last log stood in the saucer. Catch runoff right after a P2 shot.",todo_no_runoff:"No runoff for {days} days",todo_no_runoff_why:"Salts build up without runoff. The steering raises the runoff target.",todo_refill:"Refill the tank",todo_refill_mix:"{l} L: CalMag {c} \xB7 Micro {m} \xB7 Bloom {b} mL",todo_training:"{what} {when}",todo_calibrate:"Calibrate the pots",todo_calibrate_why:"The automation needs the empty pot and the substrate.",auto_full:"Full pot detection",auto_full_hint:"Waters until a shot no longer makes the pot heavier. Field capacity and plant weight follow by themselves. The runoff has to drip off beside the scale.",plant_est:"Plant since pot full",fc_learned:"measured at the next full pot",todo_wilting:"Wilting risk",todo_wilting_why:"The pot is below the emergency shot line. A shot is planned.",go_rootzone:"Log runoff",go_nutrients:"Open calculator",go_settings:"Calibrate",go_flush:"Open flush",details:"Details",week:"Week {n}",day_n:"day {n}",grow_day:"Grow day {n}",auto_on:"Automatic on",auto_off:"Automatic off",locked:"Irrigation locked",paused:"Irrigation paused",work_start:"Start plant work",work_hint:'Before defoliating, tying or taking pots out, press "Start plant work" at the top, best after the morning refill when the pots are full. Irrigation pauses until you are done, at most until 2 hours after the last movement on the scales.',work_active:"Plant work: irrigation paused",work_running:"Plant work in progress",work_since:"Irrigation paused since {time}",work_end_hint:'Put all pots back, then press "Done".',work_wait:"Waiting until the scales are steady.",work_wait_pots:"Still missing on the scale: {pots}",work_finish:"Done",plant_est_hint:"Plant since pot full: growth minus cut leaves. A net or a clip that carries the plant counts as minus.",cal_summary:"full {fc} \xB7 dry {dry}",cal_now:"On the scale now: {w}",cal_stored:"Stored: {v}",cal_stored_all:"Stored: {v}, same value for all pots",cal_open:"Not done yet",cal_empty_title:"Empty pot",cal_empty_hint:"Put the empty pot with saucer and feet on the scale. This starts a new pot: the full weight is measured again.",cal_empty_q:"{pot} empty, {w}?",cal_substrate_title:"Substrate",cal_substrate_hint:"Weigh what goes into this pot, straight from the bag. Moist is fine, do not dry anything.",coco:"Coco (g)",perlite:"Perlite (g)",cal_full_title:"Pot is full",cal_full_hint:"Plant, water until it runs out at the bottom, wait until it stops dripping.",cal_full_q:"{pot} full, {w}?",bucket_level:"about {p} % full ({l} L)",reset_dryback_hint:"Only needed after watering by hand: the dryback counts from the current weight again.",expert_limits:"Expert: safety limits",limit_auto:"automatic",limit_manual:"set by hand",limits_reset:"Back to automatic",ec_delta:"EC runoff \u2212 feed",ec_delta_sub:"Target +0.2 to +1.0, flush from +1.5",above_feed:"above feed",runoff_targets_offset:"Target: feed EC +{lo} to +{hi}, pH {p}",empty_pot:"Save empty pot",bucket:"Runoff bucket",bucket_size:"Bucket size",bucket_size_hint:"0 = no bucket. The level is estimated from the runoff of the weighed pots.",bucket_emptied:"Bucket emptied",bucket_sub:"{l} L, estimate",pot_off:"Pot not on the scale",lights_on:"Lights on",lights_off:"Lights off",now:"now",night:"Night",p_desc:{P0:"Morning dryback until the first shot",P1:"Ramp up to field capacity",P2:"Hold the peak",P3:"Dryback until lights-on"},in_band:"in target",above:"above target",below:"below target",target_band:"Target {lo}\u2013{hi} {unit}",dryback_now:"Dryback now",substrate_ec:"Substrate EC (est.)",temp_rh:"Temperature / humidity",tank:"Tank",shots:"Shots",last_shot_at:"last {time}",no_shot_today:"no shot yet today",next_training:"Next training",in_days:"in {n} d",tomorrow:"tomorrow",flow_unlearned:"Not learned yet",flow_hint:"Learned from the weight gain of each shot.",planned_none:"Planned at lights-on",missing_runoff_today:"No runoff measured today",missing_runoff_today_hint:"Runoff counts after a shot with drainage.",missing_runoff_log:"No runoff log yet",missing_runoff_log_hint:"Log EC and pH under Root zone.",missing_dli:"No light reading",missing_dli_hint:"Add a PAR sensor or set PPFD at 100 % in Settings.",missing_calibration:"Pots not calibrated",missing_calibration_hint:"Calibrate the pot in the settings.",missing_sensor:"No sensor mapped",missing_training:"No training step planned",missing_history:"No history yet. Charts fill as Home Assistant records data.",missing_nights:"No night dryback recorded yet. It is measured at the first shot of each day.",missing_runoff_days:"No daily runoff recorded yet. Each day is stored at lights-on.",missing_rates:"No rates measured yet (needs a full day with automatic irrigation).",missing_runoff_chart:"No runoff logs yet. Log EC and pH of the runoff to draw this chart.",chart_weight:"Pot weight, last 24 h",fc:"Field capacity",peak_target:"Peak target",dryback_target:"Dryback target",wilt:"Emergency shot",wilt_derived:"Emergency shot",yesterday:"Yesterday",today:"Today",shot:"Shot",pot:"Plant/pot",chart_nights:"Night dryback per night",chart_runoff_days:"Runoff per day (% of substrate)",chart_rates:"Dryback rate (3-day mean)",chart_rate_24h:"Dryback rate, last 24 h",rate_day:"Day (P2)",rate_night:"Night",rate_p0:"Morning (P0)",rates_hint:"Used to plan the last shot so the night dryback lands in target.",chart_ec:"EC: feed, runoff and substrate",chart_ph:"pH: feed vs. runoff",feed_ec:"Feed EC",feed_ph:"Feed pH",runoff_pot:"Runoff {pot}",substrate_est:"Substrate (est.)",ec_ratio:"EC ratio runoff/feed",ph_delta:"pH runoff \u2212 feed",days_no_runoff:"Days without runoff",bias:"Steering bias",neutral:"Neutral",rz_rec:"Next refill",rz_recs:{ok:"Keep as is",log_runoff:"Log runoff first",log_fresh_runoff:"Log fresh runoff",no_runoff:"Get runoff back",root_zone_wet:"Root zone too wet",feed_ec_lower:"Lower feed EC",feed_ec_higher:"Raise feed EC",feed_ph_lower:"Lower feed pH",feed_ph_higher:"Raise feed pH",flush:"Flush"},volume_optional:"mL (optional)",runoff_form_hint:"One row per plant, empty rows are skipped. The steering uses the middle value (median) of all plants, so a single outlier does not shift it. Plants off target are marked in the table.",fresh:"Fresh (caught right after a P2 shot)",vpd_map:"VPD map: temperature \xD7 humidity",vpd_zone:"Target zone",vpd_trail:"Last 24 h",too_humid:"too humid",too_dry:"too dry",chart_climate:"Temperature, humidity, VPD, last 24 h",chart_dli:"DLI today, cumulative",dli_pace:"Target pace",chart_transp:"Transpiration, last 24 h",costs:"Costs",dryback_day:"day",dryback_night:"night",day_target:"By day up to {hi} %",night_target:"Night target {lo}\u2013{hi} %",last_night:"last night {v} %",climate_auto:"Climate automation",climate_status:"Status",climate_temp_now:"Temperature target now",climate_rh_now:"Humidity target now",climate_day_night:"Day {d} \xB7 night {n}",climate_night_active:"night values active",climate_devices:"Devices",climate_no_devices:"No climate device mapped. Add heater, humidifier or exhaust under Settings \u2192 Devices & services \u2192 Precision Grow \u2192 Configure \u2192 Devices.",climate_boost:"heater +{b} \xB0C (VPD low)",climate_off_advice:"Off. It would now: {s}",climate_unavailable:"unavailable",todo_climate_why:"The climate automation cannot fix this with the mapped devices.",todo_water_less_why:"VPD stays low and the air cannot be dried further: P2 waters a little less (bounded).",go_climate:"Open climate",state_on:"on",state_off:"off",todo_auto:"The automation is on it",why:{vpd_high:"Raise the humidity or lower the temperature.",vpd_low:"Dry the air or raise the temperature.",dli_low:"Turn the lamp up or hang it lower.",dli_high:"Dim the lamp or hang it higher.",co2_low:"Check the CO\u2082 supply.",co2_high:"Vent the tent.",dryback_low:"The pot stayed too wet overnight: give the last shot earlier.",dryback_high:"The pot dried back too far overnight: give the last shot later.",peak_missed:"Check the calibration and the dripper flow. If both are right, the plant drinks more than P1 refills: larger pot or less dryback.",pot_off:"Put the pot back. Irrigation goes on 30 minutes after the last pot is back.",scale_missing:"Check the cable and the ESP. Until then the other scales steer, without any scale backup mode starts after an hour.",backup_mode:"Irrigation runs blind on yesterday's times. Check the scales.",bucket_high:'Empty the bucket and press "Bucket emptied".',bucket_full:"Empty the bucket. Irrigation goes on when the sensor clears.",shot_missing:"Check dripper, hose and pump. The other pots are still watered.",drain_blocked:"Check the drain hole of the saucer. The water has to drip off beside the scale.",pots_apart_thirst:"One pump waters both. Give the thirsty plant a stronger dripper or group similar plants.",pots_apart_dripper:"Clean or replace the dripper of this pot.",calibration_high:"The substrate cannot hold that much. Calibrate this pot again in the settings.",calibration_low:"That is too little for a full pot. Calibrate this pot again in the settings.",calibration_reversed:"Calibrate this pot again: empty pot, substrate, then full."},why_dryback_auto:"The next last shot is planned from the measured rate.",why_root_zone_wet:"The dryback target is raised until the pH recovers.",p_short:{P0:"Morning dryback",P1:"Ramp-up",P2:"Hold",P3:"Dry down"},planned_last:"Last shot planned {time}",shot_kinds:{p1:"P1 shot",p2:"P2 shot",manual:"Manual shot",emergency:"Emergency shot",flush:"Flush shot"},temp_short:"Temperature",rh_short:"Humidity",both_off:"both off target",runoff_target:"Target {lo}\u2013{hi} % of the substrate",substrate_target:"Target {lo}\u2013{hi}, from the feed EC",dli_today:"DLI today",dli_forecast:"forecast {v}",light_left:"{d} of light left",drain_today:"today {v} % of the shot volume",rate:"Rate",tank_low:"almost empty",tank_empty:"empty",per_pot:"per pot",runoff_day:"Runoff",auto_irrigation_hint:"Plans every shot from the pot weight.",irrigation_enabled_hint:"Off = emergency stop. No shot runs, not even a manual one.",plant:"Plant",measured_on:"Date",times_feed:"vs. feed",aged:"stood in the saucer",runoff_ec_target:"Runoff EC target",runoff_targets:"Target: {r} \xD7 feed EC, pH {p}",ph_delta_sub:"Clearly below 0 = root zone too wet",days_no_runoff_sub:"At most 1\u20132 days",climate_switch:"Switch the devices automatically",climate_blueprint:"Do not run it together with the blueprint \u201CVPD climate control\u201D.",climate_waiting:"{what} waiting",climate_same:"Day and night {d}",climate_mode_auto:"automatic",lvpd_note:"For information, control uses the air VPD",co2_note:"Target {lo}\u2013{hi} only with CO\u2082 enrichment",sensor_silent:"Sensor sends no value",no_power:"No power meter mapped",no_power_hint:"Map it under Settings \u2192 Devices & services \u2192 Precision Grow \u2192 Configure \u2192 Power meters.",after_harvest:"Calculated after the harvest",par_mapped:"A PAR sensor is mapped, PPFD comes from there.",zero_off:"0 = not used",report_soon:"Planned, not built yet: a daily report with one card per day."},rr={todo:"Jetzt zu tun",todo_none:"Gerade nichts zu tun.",todo_flower:"Auf 12/12 umstellen",todo_flower_why:"Wachstumszeit erreicht. Ein paar Tage mehr bei 18 h sind kein Problem.",todo_seedling:"S\xE4mling bereit: Wachstum starten",todo_phase:"N\xE4chste Phase starten: {to}",todo_phase_why:"{phase} hat die geplante Dauer erreicht.",todo_flush:"Sp\xFClen empfohlen",todo_runoff:"Abfluss messen",todo_runoff_why:"Die Wurzelzonen-Sch\xE4tzung braucht EC und pH des Abflusses, ein Eintrag pro Pflanze.",todo_fresh_runoff:"Frischen Abfluss messen",todo_fresh_runoff_why:"Der letzte Abfluss stand im Untersetzer. Abfluss direkt nach einem P2-Shot auffangen.",todo_no_runoff:"Seit {days} Tagen kein Abfluss",todo_no_runoff_why:"Ohne Abfluss reichern sich Salze an. Die Steuerung hebt das Abflussziel an.",todo_refill:"Tank auff\xFCllen",todo_refill_mix:"{l} L: CalMag {c} \xB7 Micro {m} \xB7 Bloom {b} mL",todo_training:"{what} {when}",todo_calibrate:"T\xF6pfe kalibrieren",todo_calibrate_why:"Die Automatik braucht den leeren Topf und das Substrat.",auto_full:"Topf-voll-Erkennung",auto_full_hint:"Gie\xDFt, bis ein Shot den Topf nicht mehr schwerer macht. Feldkapazit\xE4t und Pflanzengewicht laufen von selbst mit. Der Abfluss muss neben der Waage abtropfen.",plant_est:"Pflanze seit Topf voll",fc_learned:"wird beim n\xE4chsten vollen Topf gemessen",todo_wilting:"Welkegefahr",todo_wilting_why:"Der Topf liegt unter der Notfall-Shot-Linie. Ein Shot ist eingeplant.",go_rootzone:"Abfluss eintragen",go_nutrients:"Rechner \xF6ffnen",go_settings:"Kalibrieren",go_flush:"Sp\xFClen \xF6ffnen",details:"Details",week:"Woche {n}",day_n:"Tag {n}",grow_day:"Growtag {n}",auto_on:"Automatik an",auto_off:"Automatik aus",locked:"Bew\xE4sserung gesperrt",paused:"Bew\xE4sserung pausiert",work_start:"Pflanzenarbeit starten",work_hint:"Vor dem Entlauben, Binden oder Rausnehmen oben \u201EPflanzenarbeit starten\u201C dr\xFCcken, am besten nach dem Auff\xFCllen am Morgen, wenn die T\xF6pfe voll sind. Die Bew\xE4sserung pausiert, bis du fertig bist, h\xF6chstens bis 2 Stunden nach der letzten Bewegung auf den Waagen.",work_active:"Pflanzenarbeit: Bew\xE4sserung pausiert",work_running:"Pflanzenarbeit l\xE4uft",work_since:"Bew\xE4sserung pausiert seit {time}",work_end_hint:"Alle T\xF6pfe zur\xFCckstellen, dann \u201EFertig\u201C dr\xFCcken.",work_wait:"Wartet, bis die Waagen ruhig stehen.",work_wait_pots:"Fehlt noch auf der Waage: {pots}",work_finish:"Fertig",plant_est_hint:"Pflanze seit Topf voll: Zuwachs minus Entlaubtes. Tr\xE4gt ein Netz oder Clip die Pflanze mit, z\xE4hlt das als Minus.",cal_summary:"voll {fc} \xB7 trocken {dry}",cal_now:"Jetzt auf der Waage: {w}",cal_stored:"Gespeichert: {v}",cal_stored_all:"Gespeichert: {v}, gleicher Wert f\xFCr alle T\xF6pfe",cal_open:"Noch offen",cal_empty_title:"Leerer Topf",cal_empty_hint:"Leeren Topf mit Untersetzer und F\xFC\xDFen auf die Waage stellen. Damit beginnt ein neuer Topf: Das volle Gewicht wird neu gemessen.",cal_empty_q:"{pot} leer, {w}?",cal_substrate_title:"Substrat",cal_substrate_hint:"Abwiegen, was in diesen Topf kommt, so wie es aus dem Sack kommt. Feucht ist in Ordnung, nichts trocknen.",coco:"Coco (g)",perlite:"Perlit (g)",cal_full_title:"Topf ist voll",cal_full_hint:"Einpflanzen, gie\xDFen bis unten Wasser kommt, warten bis nichts mehr tropft.",cal_full_q:"{pot} voll, {w}?",bucket_level:"etwa {p} % voll ({l} L)",reset_dryback_hint:"Nur nach Gie\xDFen von Hand n\xF6tig: Der Dryback z\xE4hlt wieder ab dem jetzigen Gewicht.",expert_limits:"Experten: Sicherheitsgrenzen",limit_auto:"automatisch",limit_manual:"von Hand gesetzt",limits_reset:"Zur\xFCck auf automatisch",ec_delta:"EC Abfluss \u2212 Zulauf",ec_delta_sub:"Ziel +0,2 bis +1,0, sp\xFClen ab +1,5",above_feed:"\xFCber Zulauf",runoff_targets_offset:"Ziel: Zulauf-EC +{lo} bis +{hi}, pH {p}",empty_pot:"Leeren Topf speichern",bucket:"Abflusseimer",bucket_size:"Eimergr\xF6\xDFe",bucket_size_hint:"0 = kein Eimer. Der F\xFCllstand wird aus dem Abfluss der gewogenen T\xF6pfe gesch\xE4tzt.",bucket_emptied:"Eimer geleert",bucket_sub:"{l} L, gesch\xE4tzt",pot_off:"Topf nicht auf der Waage",lights_on:"Licht an",lights_off:"Licht aus",now:"jetzt",night:"Nacht",p_desc:{P0:"Morgen-Dryback bis zum ersten Shot",P1:"Auff\xFCllen bis Feldkapazit\xE4t",P2:"Peak halten",P3:"Dryback bis Licht an"},in_band:"im Ziel",above:"\xFCber Ziel",below:"unter Ziel",target_band:"Ziel {lo}\u2013{hi} {unit}",dryback_now:"Dryback jetzt",substrate_ec:"Substrat-EC (Sch\xE4tzung)",temp_rh:"Temperatur / Luftfeuchte",tank:"Tank",shots:"Shots",last_shot_at:"letzter {time}",no_shot_today:"heute noch kein Shot",next_training:"N\xE4chstes Training",in_days:"in {n} T",tomorrow:"morgen",flow_unlearned:"Noch nicht gelernt",flow_hint:"Lernt aus dem Gewichtsanstieg jedes Shots.",planned_none:"Wird bei Licht an geplant",missing_runoff_today:"Heute noch kein Abfluss gemessen",missing_runoff_today_hint:"Z\xE4hlt, sobald nach einem Shot Wasser unten herausl\xE4uft.",missing_runoff_log:"Noch kein Abfluss eingetragen",missing_runoff_log_hint:"EC und pH unter Wurzelzone eintragen.",missing_dli:"Kein Lichtwert",missing_dli_hint:"PAR-Sensor zuordnen oder PPFD bei 100 % in den Einstellungen setzen.",missing_calibration:"T\xF6pfe nicht kalibriert",missing_calibration_hint:"Topf in den Einstellungen kalibrieren.",missing_sensor:"Kein Sensor zugeordnet",missing_training:"Kein Trainingsschritt geplant",missing_history:"Noch kein Verlauf. Die Graphen f\xFCllen sich, sobald Home Assistant Daten aufzeichnet.",missing_nights:"Noch kein Nacht-Dryback aufgezeichnet. Er wird beim ersten Shot jedes Tages gemessen.",missing_runoff_days:"Noch kein Tagesabfluss aufgezeichnet. Der Tageswert wird um Mitternacht gespeichert.",missing_rates:"Noch keine Raten gemessen (braucht einen ganzen Tag mit Automatik).",missing_runoff_chart:"Noch kein Abfluss eingetragen. EC und pH des Abflusses eintragen, dann entsteht dieser Graph.",chart_weight:"Topfgewicht, letzte 24 h",fc:"Feldkapazit\xE4t",peak_target:"Peak-Ziel",dryback_target:"Dryback-Ziel",wilt:"Notfall-Shot",wilt_derived:"Notfall-Shot",yesterday:"Vortag",today:"Heute",shot:"Shot",pot:"Pflanze",chart_nights:"Nacht-Dryback pro Nacht",chart_runoff_days:"Abfluss pro Tag (% vom Substrat)",chart_rates:"Dryback-Rate (3-Tage-Mittel)",chart_rate_24h:"Dryback-Rate, letzte 24 h",rate_day:"Tag (P2)",rate_night:"Nacht",rate_p0:"Morgen (P0)",rates_hint:"Damit wird der letzte Shot geplant, sodass der Nacht-Dryback im Ziel landet.",chart_ec:"EC: Zulauf, Abfluss und Substrat",chart_ph:"pH: Zulauf vs. Abfluss",feed_ec:"Zulauf-EC",feed_ph:"Zulauf-pH",runoff_pot:"Abfluss {pot}",substrate_est:"Substrat (Sch\xE4tzung)",ec_ratio:"EC-Verh\xE4ltnis Abfluss/Zulauf",ph_delta:"pH Abfluss \u2212 Zulauf",days_no_runoff:"Tage ohne Abfluss",bias:"Steuerungstendenz",neutral:"Neutral",rz_rec:"N\xE4chste Tankf\xFCllung",rz_recs:{ok:"So lassen",log_runoff:"Erst Abfluss eintragen",log_fresh_runoff:"Frischen Abfluss eintragen",no_runoff:"Wieder Abfluss erzeugen",root_zone_wet:"Wurzelzone zu nass",feed_ec_lower:"Zulauf-EC senken",feed_ec_higher:"Zulauf-EC erh\xF6hen",feed_ph_lower:"Zulauf-pH senken",feed_ph_higher:"Zulauf-pH erh\xF6hen",flush:"Sp\xFClen"},volume_optional:"mL (optional)",runoff_form_hint:"Eine Zeile pro Pflanze, leere Zeilen werden \xFCbersprungen. Die Steuerung rechnet mit dem mittleren Wert (Median) aller Pflanzen, ein einzelner Ausrei\xDFer verschiebt ihn kaum. Pflanzen neben dem Ziel sind in der Tabelle markiert.",fresh:"Frisch (direkt nach einem P2-Shot aufgefangen)",vpd_map:"VPD-Karte: Temperatur \xD7 Luftfeuchte",vpd_zone:"Zielzone",vpd_trail:"Letzte 24 h",too_humid:"zu feucht",too_dry:"zu trocken",chart_climate:"Temperatur, Luftfeuchte, VPD, letzte 24 h",chart_dli:"DLI heute, aufsummiert",dli_pace:"Ziel-Verlauf",chart_transp:"Transpiration, letzte 24 h",costs:"Kosten",dryback_day:"Tag",dryback_night:"Nacht",day_target:"Tags\xFCber bis {hi} %",night_target:"Nachtziel {lo}\u2013{hi} %",last_night:"letzte Nacht {v} %",climate_auto:"Klimaautomatik",climate_status:"Status",climate_temp_now:"Zieltemperatur jetzt",climate_rh_now:"Ziel-Luftfeuchte jetzt",climate_day_night:"Tag {d} \xB7 Nacht {n}",climate_night_active:"Nachtwerte aktiv",climate_devices:"Ger\xE4te",climate_no_devices:"Kein Klimager\xE4t zugeordnet. Heizung, Befeuchter oder Abluft unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow \u2192 Konfigurieren \u2192 Ger\xE4te zuordnen.",climate_boost:"Heizung +{b} \xB0C (VPD niedrig)",climate_off_advice:"Aus. W\xFCrde jetzt: {s}",climate_unavailable:"nicht erreichbar",todo_climate_why:"Die Klimaautomatik kann das mit den zugeordneten Ger\xE4ten nicht beheben.",todo_water_less_why:"Der VPD bleibt niedrig und die Luft l\xE4sst sich nicht weiter trocknen: P2 gie\xDFt etwas weniger (begrenzt).",go_climate:"Klima \xF6ffnen",state_on:"an",state_off:"aus",todo_auto:"Darum k\xFCmmert sich die Automatik",why:{vpd_high:"Luftfeuchte anheben oder Temperatur senken.",vpd_low:"Luft trocknen oder Temperatur anheben.",dli_low:"Lampe heller stellen oder tiefer h\xE4ngen.",dli_high:"Lampe dimmen oder h\xF6her h\xE4ngen.",co2_low:"CO\u2082-Zufuhr pr\xFCfen.",co2_high:"Zelt l\xFCften.",dryback_low:"Der Topf blieb nachts zu nass: letzten Shot fr\xFCher geben.",dryback_high:"Der Topf wurde nachts zu trocken: letzten Shot sp\xE4ter geben.",peak_missed:"Kalibrierung und Durchfluss pr\xFCfen. Stimmt beides, trinkt die Pflanze mehr, als P1 auff\xFCllt: gr\xF6\xDFerer Topf oder weniger Dryback.",pot_off:"Topf zur\xFCckstellen. 30 Minuten nachdem der letzte Topf wieder steht, geht es weiter.",scale_missing:"Kabel und ESP pr\xFCfen. Bis dahin steuern die anderen Waagen, ohne jede Waage startet nach einer Stunde der Notbetrieb.",backup_mode:"Gegossen wird blind nach den Zeiten von gestern. Waagen pr\xFCfen.",bucket_high:'Eimer leeren und "Eimer geleert" dr\xFCcken.',bucket_full:"Eimer leeren. Danach geht es von selbst weiter.",shot_missing:"Tropfer, Schlauch und Pumpe pr\xFCfen. Die anderen T\xF6pfe werden weiter gegossen.",drain_blocked:"Ablaufloch im Untersetzer pr\xFCfen. Das Wasser muss neben der Waage abtropfen.",pots_apart_thirst:"Eine Pumpe gie\xDFt beide. Durstige Pflanze an einen st\xE4rkeren Tropfer oder \xE4hnliche Pflanzen zusammenstellen.",pots_apart_dripper:"Tropfer an diesem Topf reinigen oder tauschen.",calibration_high:"So viel kann das Substrat nicht halten. Diesen Topf in den Einstellungen neu kalibrieren.",calibration_low:"Das ist zu wenig f\xFCr einen vollen Topf. Diesen Topf in den Einstellungen neu kalibrieren.",calibration_reversed:"Diesen Topf neu kalibrieren: leerer Topf, Substrat, dann voll."},why_dryback_auto:"Der n\xE4chste letzte Shot wird nach der gemessenen Rate geplant.",why_root_zone_wet:"Das Dryback-Ziel ist angehoben, bis der pH wieder stimmt.",p_short:{P0:"Morgen-Dryback",P1:"Auff\xFCllen",P2:"Halten",P3:"Abtrocknen"},planned_last:"Letzter Shot geplant {time}",shot_kinds:{p1:"P1-Shot",p2:"P2-Shot",manual:"Shot von Hand",emergency:"Notfall-Shot",flush:"Sp\xFCl-Shot"},temp_short:"Temperatur",rh_short:"Feuchte",both_off:"beides daneben",runoff_target:"Ziel {lo}\u2013{hi} % vom Substrat",substrate_target:"Ziel {lo}\u2013{hi}, aus der Zulauf-EC",dli_today:"DLI heute",dli_forecast:"Prognose {v}",light_left:"noch {d} Licht",drain_today:"heute {v} % der Shot-Menge",rate:"Rate",tank_low:"fast leer",tank_empty:"leer",per_pot:"pro Topf",runoff_day:"Abfluss",auto_irrigation_hint:"Plant jeden Shot nach dem Topfgewicht.",irrigation_enabled_hint:"Aus = Not-Aus. Dann l\xE4uft kein Shot, auch keiner von Hand.",plant:"Pflanze",measured_on:"Datum",times_feed:"zum Zulauf",aged:"stand im Untersetzer",runoff_ec_target:"Ziel Abfluss-EC",runoff_targets:"Ziel: {r} \xD7 Zulauf-EC, pH {p}",ph_delta_sub:"Deutlich unter 0 = Wurzelzone zu nass",days_no_runoff_sub:"H\xF6chstens 1\u20132 Tage",climate_switch:"Ger\xE4te automatisch schalten",climate_blueprint:"Nicht zusammen mit dem Blueprint \u201EVPD climate control\u201C betreiben.",climate_waiting:"{what} wartet",climate_same:"Tag und Nacht {d}",climate_mode_auto:"Automatik",lvpd_note:"Nur zur Info, geregelt wird nach Luft-VPD",co2_note:"Ziel {lo}\u2013{hi} gilt nur mit CO\u2082-Zufuhr",sensor_silent:"Sensor liefert keinen Wert",no_power:"Kein Strommesser zugeordnet",no_power_hint:"Zuordnen unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow \u2192 Konfigurieren \u2192 Strommesser.",after_harvest:"Wird nach der Ernte berechnet",par_mapped:"Ein PAR-Sensor ist zugeordnet, PPFD kommt von dort.",zero_off:"0 = nicht verwendet",report_soon:"Geplant, noch nicht gebaut: ein Tagesbericht mit einer Karte pro Tag."},sr={loading:"Loading\u2026",no_grow:"No grow configured. Add one under Settings \u2192 Devices & services \u2192 Precision Grow.",error:"Could not load grows",saved:"Saved",save_failed:"Saving failed",save:"Save",day:"Day",day_in_phase:"day in phase",tabs:{overview:"Overview",irrigation:"Irrigation",rootzone:"Root zone",climate:"Climate",nutrients:"Nutrients",log:"Grow log",reports:"Costs",settings:"Settings"},ui:nr,climate:"Climate",light:"Light",irrigation:"Irrigation",temperature:"Temperature",humidity:"Humidity",vpd:"VPD",lvpd:"Leaf VPD",dli:"DLI",brightness:"Brightness",weight:"Pot weight",dryback:"Dryback",shots_today:"Shots today",p_phase:"Day phase",water_temp:"Water temp",level:"Level",target:"target",chart_climate:"Climate 24 h",alerts:"Alerts",no_alerts:"No alerts",irrigation_locked:"Irrigation locked",irrigation_enabled:"Pump released",auto_irrigation:"Automatic irrigation",steering:"Steering",steering_mode:"Steering mode",steering_status:"Steering status",p3_dryback:"Night dryback (P3)",runoff_today:"Runoff today",next_shot:"Next shot",last_shot_planned:"Planned last shot",flow_learned:"Flow per pot",modes:{vegetative:"Vegetative",generative:"Generative",mixed:"EC veg. / dryback gen."},steering_states:{ok:"OK",peak_missed:"Pot not refilled",pot_off:"Paused: pot not on the scale",shot_missing:"Shot does not arrive",drain_blocked:"Check the drain",plant_work:"Plant work: paused",flush_pump:"Flush: move the pump",backup:"Backup mode",wilting:"Wilting risk",substrate_wet:"Substrate still wet",first_dryback:"First dryback",saturated:"Pot saturated",needs_calibration:"Calibrate the pots",inactive_phase:"Inactive in this phase",no_weight:"No weight sensor"},no_data:"No data",feed:"Feed",ec:"EC",ph:"pH",last_runoff:"Last runoff",target_ec:"Target EC",log_runoff:"Log runoff",runoff_ec:"Runoff EC (mS/cm)",runoff_ph:"Runoff pH",volume_ml:"Volume (mL)",ppm:"PPM",note:"Note",chart_feed:"Feed EC / pH 7 days",recommendations:{increase_ec:"Increase EC",keep_ec:"Keep EC",reduce_ec:"Reduce EC",flush:"Flush",check_roots:"Check roots"},mix_title:"Nutrient calculator (Ironhead)",mix_volume:"Litres to refill",mix_calculate:"Calculate",mix_stage:"Stage",mix_stages:{veg:"Veg",bloom:"Bloom",final_flush:"Final flush",seedling:"Seedling (CalMag only)"},mix_reasons:{hold:"hold last feed EC",raise:"raised by 0.2 (2 runoff logs)",lower:"lowered by 0.2 (2 runoff logs)",wait_second_log:"change waits for a 2nd runoff log",recipe:"recipe dose",final_flush:"final flush",seedling:"seedling, CalMag only",input:"entered",no_feed:"no feed"},mix_expected_ec:"Expected EC",mix_estimate:"Estimate: {v} mS/cm per mL/L",mix_dose:"dose",mix_amount:"Amount",mix_order:"Mixing order",mix_water:"Tap water",tap_ec:"Tap water EC",tap_hardness:"Tap hardness",tap_hardness_hint:"\xB0dH from your water supplier, 0 = unknown (full CalMag)",final_flush_days:"Final flush",mix_items:{calmag:"CalMag into the water first",micro:"Micro, stir",bloom:"Bloom, stir (never mix concentrates directly)",stir:"Stir the whole tank",measure_ec:"Measure EC",adjust_ph:"Adjust pH last to {low}\u2013{high}",check_ec:"Check EC again after the pH adjustment",tap_ec_high:"Tap EC {tap_ec} is high: little room for nutrients, consider mixing in RO water",target_unreachable:"Target EC needs {raw_pct} % dose: clamped to {dose_pct} %",dose_clamped:"Target EC needs only {raw_pct} % dose: clamped to {dose_pct} %",final_flush_ec_high:"Expected EC {expected_ec} above the final flush band 0\u20131 mS",hardness_unknown:"Tap hardness unknown: CalMag at full dose",hard_water_ca_mg:"Very hard water (~{ca_mg_l} mg/L Ca): no CalMag; watch Mg (Ca:Mg), add Mg only on symptoms",micro_hard_water:"Above ~70 mg/L Ca the 'Micro Hard Water' variant is meant (dealer info, unverified)",final_flush:"Final flush: no Micro/Bloom, CalMag by tap hardness only, feed EC 0\u20131 mS (Athena)",seedling:"Seedling: no Micro/Bloom yet, CalMag by tap hardness only",flush_rule:"Flush (CCI): 20\u201330 % runoff of the substrate volume with a solution about 0.5 mS below the feed EC",flush_not_water:"Not plain water: coco binds Ca/Mg, so CalMag stays in",flush_ph:"pH {low}\u2013{high}"},flush_title:"Flush",flush_recommended:"Flush recommended",flush_reasons:{ec_ratio_high:"runoff EC ratio far above the band on 2 logs",ph_lockout:"runoff pH outside 5.3\u20136.8 on 2 logs"},flush_status:"Status",flush_states:{idle:"Idle",running:"Running",complete:"Complete",stopped:"Stopped",saucer_full:"Saucer full",lights_off:"Ended: lights off",locked:"Ended: irrigation locked",max_shots:"Ended: shot limit",wait_pump:"Waiting for the pump",wait_tank:"Waiting for the pump",cancelled:"Cancelled"},flush_runoff:"Runoff per pot",flush_shots:"shots",flush_start:"Start flush",flush_move_title:"Put the pump into the flush solution",flush_move_done:"Pump is in the flush solution, start",flush_back_title:"Put the pump back into the tank",flush_back_done:"Pump is back in the tank",flush_paused:"Irrigation is paused until you confirm.",flush_cancel:"Cancel",flush_cancel_hint:"Cancel only while the pump is in the tank: normal irrigation goes on right away.",flush_check:"Check the drain container before flushing!",flush_stop:"Stop flush",flush_recipe:"Flush solution",flush_volume:"Flush volume per pot",flush_volume_hint:"Recommended now: {ml} mL. That refills the pot and gives about {p} % of the substrate as runoff.",flush_applied:"{ml} of {of} mL given",cost_group_today:"Today",cost_group_total:"Whole grow",cost_group_other:"Other costs and result",energy_cost:"Energy cost",cost_avg:"{v} per day on average",cost_total:"Energy cost, total",kwh_total:"Energy used",cost_per_gram:"Cost per gram",extras:"Extra costs",kwh_per_device:"Energy per device, whole grow",chart_cost:"Energy cost, summed up",log_cost:"Log extra cost",amount:"Amount (\u20AC)",recent_costs:"Recent extra costs",harvest:"Harvest",wet_g:"Wet weight (g)",dry_g:"Dry weight (g)",extra_cost:"Extra costs (\u20AC)",drying_loss:"Drying loss",settings_light:"Light",lights_on:"Lights on",photoperiod:"Photoperiod veg",flower_photoperiod:"Photoperiod flower",ppfd_calibration:"PPFD estimate (without PAR sensor)",ppfd_at_full:"PPFD at 100 %",ppfd_ref_distance:"Distance at that measurement",light_distance:"Current lamp distance",ppfd_manual:"PPFD manual",ppfd_hint:"Measure PPFD once at 100 % brightness and note the distance; the panel estimates PPFD from brightness and distance.",settings_phase:"Phase",phase:"Phase",phase_now:"Current phase",apply:"Apply",confirm_phase:"Really change phase?",advance_phase:"Next phase",confirm_advance:"Really next phase?",flower_switch:"12/12 switch",flower_switch_due:"Switch to 12/12 possible (a few more days at 18 h are fine)",confirm_flower:"Switch to 12/12",confirm_flower_q:"Really switch to 12/12?",postpone_flower:"Postpone",postpone_days:"Postpone by",settings_calibration:"Calibration",cal_reservoir:"Reservoir",cal_res_hint:"Save once with an empty and once with a full tank. The distance measured right now is stored.",res_empty:"Empty",res_full:"Full",measured_now:"Measured now",stored:"stored",cal_pot:"Pot weight",reset_dryback:"Reset dryback",leaf_offset:"Leaf cooler than air by",leaf_hint:"Air minus leaf temperature (IR thermometer), for the leaf VPD.",max_shot_seconds:"Max shot duration",max_shots_per_day:"Max shots per day",max_daily_runtime:"Max pump runtime per day",max_saturation:"Max saturation",dripper_flow:"Flow per pot",dripper_flow_hint:"Measure with a measuring cup: run the pump for 60 s and enter the mL collected from one pot. Used to compute the drain per shot.",drain_last:"Runoff last shot",safety_hint:"Emergency brake, for example when a scale hangs and the pump would go on forever. The values come from pot size and flow; only enter something to override them. 0 = no limit where allowed.",settings_grow:"Grow data",container_size:"Container size",tank_volume:"Reservoir volume",power_price:"Power price",settings_tools:"Tools",test_setup:"Test setup",confirm_test_setup:"Really test? Devices switch on briefly",test_pump:"Test pump",confirm_test_pump:"Really run the pump?",no_pump:"No pump assigned",test_result:"Last test",export_csv:"Export CSV",archive_grow:"Archive grow",confirm_archive:"Really archive?",mute_alerts:"Mute alerts (1 h)",phase_timeline:"Phase timeline",flower_day:"Flower day",in_days:"in {n} days",today:"today",diary:"Diary",diary_today:"Today's entry",comment:"Comment",image:"Image (path or URL)",no_entries:"No diary entries yet",since:"since",training:{lollipopping:"Lollipopping",defoliation_1:"Defoliation 1",defoliation_2:"Defoliation 2",flush:"Flush",harvest_check:"Harvest check"},phases:{seedling:"Seedling",clone:"Clone",veg:"Veg",stretch:"Stretch",bulk:"Bulk",ripen:"Ripen",drying:"Drying"},climate_states:{off:"Off",ok:"OK",heating:"Heating",cooling:"Cooling",venting:"Venting",dehumidifying:"Dehumidifying",humidifying:"Humidifying",night_cooling:"Cooling down for the night",too_warm_no_cooling:"Too warm, no cooling device",too_cold_no_heater:"Too cold, no heater",too_humid_no_device:"Too humid, no device",too_dry_no_device:"Too dry, no humidifier",humidifier_tank_empty:"Humidifier tank empty",water_less:"VPD low: water less",sensor_error:"Sensor error"},climate_device_names:{heater:"Heater",cooler:"Cooler",humidifier:"Humidifier",dehumidifier:"Dehumidifier",exhaust:"Exhaust",humidifier_fan:"Humidifier fan"},climate_reasons:{to_center:"to the middle of the target",too_cold:"too cold",heater_boost:"heater target raised (VPD low)",too_warm:"too warm",in_band:"in target",too_humid:"too humid",vpd_low:"VPD low",too_dry:"too dry",vpd_high:"VPD high",tank_empty:"tank empty",dehumidifier_on:"dehumidifier running",lockout:"lock after dehumidifier",humidifier_on:"humidifier still on",min_off:"minimum pause",min_on:"minimum run time",unavailable:"unavailable",sensor_error:"sensor error",min_duty:"minimum air exchange",idle:"idle",run_on:"run-on",humidifier_on_fan:"with humidifier"},alert_text:{vpd_high:"VPD too high",vpd_low:"VPD too low",dli_high:"DLI too high",dli_low:"DLI too low",co2_high:"CO\u2082 too high",co2_low:"CO\u2082 too low",dryback_high:"Night dryback (P3) too high",dryback_low:"Night dryback (P3) too low",reservoir_low:"Reservoir low",reservoir_critical:"Reservoir critically low",irrigation_locked:"Irrigation locked ({reasons})",wilting:"Pot too dry: emergency shot",substrate_wet:"Substrate still wet: P1 delayed",no_runoff:"No runoff for {days} days",root_zone_wet:"Runoff pH below feed pH: root zone too wet",steering_needs_calibration:"Automatic irrigation needs calibration",peak_missed:"Pot not refilled: {ml} mL short",pot_off:"Irrigation paused: {pot} not on the scale",plant_work:"Plant work: irrigation paused",flush_wait_pump:"Irrigation paused: put the pump into the flush solution",flush_wait_tank:"Irrigation paused: put the pump back into the tank",scale_missing:"No reading from the scale of {pot}",backup_mode:"Backup mode: 70 % of yesterday's shots, no scale",bucket_high:"Runoff bucket about {pct} % full",bucket_full:"Runoff bucket full: irrigation stopped",shot_missing:"No water arrives at {pot}",drain_blocked:"{pot} heavier than possible: runoff stays on the scale",pots_apart_thirst:"{pot} is thirstier than {other} ({points} points)",pots_apart_dripper:"{pot} gets less water than {other} ({points} points)",calibration_high:"Check calibration: {pot} holds {ml} mL water in a {size} mL pot",calibration_low:"Check calibration: {pot} holds only {ml} mL water in a {size} mL pot",calibration_reversed:"Check calibration: {pot} is heavier dry than wet",flower_switch_due:"Switch to 12/12 possible",short_day_detected:"12/12 detected ({hours} h) \u2013 flowering started? Confirm the switch",phase_switch_due:"Phase switch due: {phase} \u2192 {to}",climate_too_warm_no_cooling:"Too warm, no cooling device",climate_too_cold_no_heater:"Too cold, no heater",climate_too_humid_no_device:"Too humid, no dehumidifier or exhaust",climate_too_dry_no_device:"Too dry, no humidifier",climate_humidifier_tank_empty:"Humidifier tank empty",climate_water_less:"VPD low: watering a little less",climate_sensor_error:"Climate automation: temperature/humidity sensor unavailable"},lock_reasons:{kill_switch:"switched off",pot_off:"pot not on the scale",plant_work:"plant work",flush_pump:"pump is being moved",bucket_full:"runoff bucket full",daily_shot_cap:"daily shot limit",daily_runtime_cap:"daily runtime limit",pot_saturated:"pot saturated",substrate_saturated:"substrate saturated",reservoir_critical:"reservoir empty",reservoir_empty:"tank empty (float switch)",reservoir_sensor_unavailable:"tank float switch unavailable"},days:"days",one_day:"1 day",save_empty:"Save as empty",save_full:"Save as full",save_fc:"Pot is full",flush_need:"Needed",flush_need_value:"about {l} L for {n} plants, incl. 1 L reserve for the pump",flush_mix:"Mix",test_states:{pass:"Passed",warning:"Warning",fail:"Failed",running:"Running"},events:{climate_on:"Climate automation on",climate_off:"Climate automation off",climate_mode:"Climate: {from} \u2192 {to}",phase_auto:"Phase switched automatically: {from} \u2192 {to}",flush_started:"Flush started, target {ml} mL runoff per pot",flush_begun:"Flush started, {ml} mL per pot",flush_ended:"Flush ended ({status}): {shots} shots, runoff {ml} mL",transplanted:"Transplanted: first dryback 50 % before P1",runoff:"Runoff {plant}: EC {ec}, pH {ph}",tank_fill:"Tank fill {l} L: EC {ec}, pH {ph}",plant_cut:"{pot}: plant about {g} g lighter on the scale (leaves cut, net or clip)",plant_added:"{pot}: plant about {g} g heavier on the scale (support or clip added)",scale_lost:"Scale of {pot} sends no value",scale_back:"Scale of {pot} is back after {min} min",backup_started:"Backup mode started: 70 % of yesterday's shots"}},ir={loading:"Lade\u2026",no_grow:"Kein Grow eingerichtet. Unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow hinzuf\xFCgen.",error:"Grows konnten nicht geladen werden",saved:"Gespeichert",save_failed:"Speichern fehlgeschlagen",save:"Speichern",day:"Tag",day_in_phase:"Tag in der Phase",tabs:{overview:"\xDCbersicht",irrigation:"Bew\xE4sserung",rootzone:"Wurzelzone",climate:"Klima",nutrients:"N\xE4hrstoffe",log:"Grow-Log",reports:"Kosten",settings:"Einstellungen"},ui:rr,climate:"Klima",light:"Licht",irrigation:"Bew\xE4sserung",temperature:"Temperatur",humidity:"Luftfeuchte",vpd:"VPD",lvpd:"Blatt-VPD",dli:"DLI",brightness:"Helligkeit",weight:"Topfgewicht",dryback:"Dryback",shots_today:"Shots heute",p_phase:"Tagesphase",water_temp:"Wasser",level:"F\xFCllstand",target:"Ziel",chart_climate:"Klima 24 h",alerts:"Warnungen",no_alerts:"Keine Warnungen",irrigation_locked:"Bew\xE4sserung gesperrt",irrigation_enabled:"Pumpe freigegeben",auto_irrigation:"Automatische Bew\xE4sserung",steering:"Steuerung",steering_mode:"Steuerungsart",steering_status:"Steuerungsstatus",p3_dryback:"Nacht-Dryback (P3)",runoff_today:"Abfluss heute",next_shot:"N\xE4chster Shot",last_shot_planned:"Geplanter letzter Shot",flow_learned:"Durchfluss pro Topf",modes:{vegetative:"Vegetativ",generative:"Generativ",mixed:"EC veg. / Dryback gen."},steering_states:{ok:"OK",peak_missed:"Topf nicht voll",pot_off:"Pausiert: Topf nicht auf der Waage",shot_missing:"Shot kommt nicht an",drain_blocked:"Ablauf pr\xFCfen",plant_work:"Pflanzenarbeit: pausiert",flush_pump:"Sp\xFClen: Pumpe umstellen",backup:"Notbetrieb",wilting:"Welkegefahr",substrate_wet:"Substrat noch nass",first_dryback:"Erster Dryback",saturated:"Topf ges\xE4ttigt",needs_calibration:"T\xF6pfe kalibrieren",inactive_phase:"In dieser Phase inaktiv",no_weight:"Kein Gewichtssensor"},no_data:"Keine Daten",feed:"N\xE4hrl\xF6sung",ec:"EC",ph:"pH",last_runoff:"Letzter Abfluss",target_ec:"Ziel-EC",log_runoff:"Abfluss erfassen",runoff_ec:"Abfluss-EC (mS/cm)",runoff_ph:"Abfluss-pH",volume_ml:"Menge (mL)",ppm:"PPM",note:"Notiz",chart_feed:"EC / pH N\xE4hrl\xF6sung 7 Tage",recommendations:{increase_ec:"EC erh\xF6hen",keep_ec:"EC beibehalten",reduce_ec:"EC senken",flush:"Sp\xFClen",check_roots:"Wurzeln pr\xFCfen"},mix_title:"N\xE4hrstoffrechner (Ironhead)",mix_volume:"Liter zum Nachf\xFCllen",mix_calculate:"Berechnen",mix_stage:"Stufe",mix_stages:{veg:"Wachstum",bloom:"Bl\xFCte",final_flush:"Endsp\xFClung",seedling:"S\xE4mling (nur CalMag)"},mix_reasons:{hold:"wie letzte Tankf\xFCllung",raise:"um 0,2 erh\xF6ht nach 2 Abfluss-Messungen",lower:"um 0,2 gesenkt nach 2 Abfluss-Messungen",wait_second_log:"\xC4nderung wartet auf die 2. Abfluss-Messung",recipe:"Rezeptdosis",final_flush:"Endsp\xFClung",seedling:"S\xE4mling, nur CalMag",input:"eingegeben",no_feed:"keine D\xFCngung"},mix_expected_ec:"Erwartete EC",mix_estimate:"Sch\xE4tzung: {v} mS/cm je mL/L",mix_dose:"Dosis",mix_amount:"Menge",mix_order:"Mischreihenfolge",mix_water:"Leitungswasser",tap_ec:"Leitungswasser-EC",tap_hardness:"Wasserh\xE4rte",tap_hardness_hint:"Laut Wasserversorger. 0 = unbekannt, dann volle CalMag-Dosis.",final_flush_days:"Endsp\xFClung",mix_items:{calmag:"Zuerst CalMag ins Wasser",micro:"Micro, umr\xFChren",bloom:"Bloom, umr\xFChren (Konzentrate nie direkt mischen)",stir:"Ganzen Tank umr\xFChren",measure_ec:"EC messen",adjust_ph:"pH zuletzt auf {low}\u2013{high} einstellen",check_ec:"EC nach dem pH-Einstellen nochmal pr\xFCfen",tap_ec_high:"Leitungswasser-EC {tap_ec} ist hoch: wenig Spielraum, ggf. Osmosewasser beimischen",target_unreachable:"Ziel-EC braucht {raw_pct} % Dosis: auf {dose_pct} % begrenzt",dose_clamped:"Ziel-EC braucht nur {raw_pct} % Dosis: auf {dose_pct} % begrenzt",final_flush_ec_high:"Erwartete EC {expected_ec} \xFCber dem Endsp\xFCl-Band 0\u20131 mS",hardness_unknown:"Wasserh\xE4rte unbekannt: CalMag in voller Dosis",hard_water_ca_mg:"Sehr hartes Wasser (~{ca_mg_l} mg/L Ca): kein CalMag; auf Mg achten (Ca:Mg), Mg nur bei Mangelsymptomen",micro_hard_water:"\xDCber ~70 mg/L Ca ist 'Micro Hard Water' gedacht (H\xE4ndlerangabe, nicht gepr\xFCft)",final_flush:"Endsp\xFClung: kein Micro/Bloom, CalMag nur nach Wasserh\xE4rte, Zulauf-EC 0\u20131 mS/cm (Athena)",seedling:"S\xE4mling: noch kein Micro/Bloom, CalMag nur nach Wasserh\xE4rte",flush_rule:"Sp\xFClen (CCI): 20\u201330 % Abfluss des Substratvolumens mit einer L\xF6sung ca. 0,5 mS/cm unter der Zulauf-EC",flush_not_water:"Kein reines Wasser: Coco bindet Ca/Mg, CalMag bleibt drin",flush_ph:"pH {low}\u2013{high}"},flush_title:"Sp\xFClen",flush_recommended:"Sp\xFClen empfohlen",flush_reasons:{ec_ratio_high:"Abfluss-EC bei 2 Messungen weit \xFCber dem Ziel",ph_lockout:"Abfluss-pH bei 2 Messungen au\xDFerhalb 5,3\u20136,8"},flush_status:"Status",flush_states:{idle:"Inaktiv",running:"L\xE4uft",complete:"Fertig",stopped:"Gestoppt",saucer_full:"Untersetzer voll",lights_off:"Beendet: Licht aus",locked:"Beendet: Bew\xE4sserung gesperrt",max_shots:"Beendet: Shot-Limit",wait_pump:"Wartet auf die Pumpe",wait_tank:"Wartet auf die Pumpe",cancelled:"Abgebrochen"},flush_runoff:"Abfluss pro Topf",flush_shots:"Shots",flush_start:"Sp\xFClung starten",flush_move_title:"Pumpe in die Sp\xFCl-N\xE4hrl\xF6sung stellen",flush_move_done:"Pumpe steht in der Sp\xFCl-N\xE4hrl\xF6sung, starten",flush_back_title:"Pumpe zur\xFCck in den Tank stellen",flush_back_done:"Pumpe steht wieder im Tank",flush_paused:"Bew\xE4sserung pausiert, bis du best\xE4tigst.",flush_cancel:"Abbrechen",flush_cancel_hint:"Abbrechen nur, wenn die Pumpe im Tank steht: Die normale Bew\xE4sserung l\xE4uft sofort weiter.",flush_check:"Pr\xFCfe vor dem Sp\xFClen den Drain-Beh\xE4lter!",flush_stop:"Sp\xFClung stoppen",flush_recipe:"Sp\xFCl-N\xE4hrl\xF6sung",flush_volume:"Sp\xFClmenge pro Topf",flush_volume_hint:"Empfehlung gerade: {ml} mL. Das f\xFCllt den Topf auf und bringt etwa {p} % vom Substrat als Abfluss.",flush_applied:"{ml} von {of} mL gegeben",cost_group_today:"Heute",cost_group_total:"Gesamter Grow",cost_group_other:"Sonstiges und Ergebnis",energy_cost:"Stromkosten",cost_avg:"im Schnitt {v} pro Tag",cost_total:"Stromkosten gesamt",kwh_total:"Stromverbrauch",cost_per_gram:"Kosten pro Gramm",extras:"Sonstige Kosten",kwh_per_device:"Stromverbrauch pro Ger\xE4t, gesamter Grow",chart_cost:"Stromkosten, aufsummiert",log_cost:"Kosten erfassen",amount:"Betrag (\u20AC)",recent_costs:"Letzte Kosten",harvest:"Ernte",wet_g:"Nass (g)",dry_g:"Trocken (g)",extra_cost:"Sonstige Kosten (\u20AC)",drying_loss:"Trocknungsverlust",settings_light:"Licht",lights_on:"Licht an",photoperiod:"Photoperiode Wachstum",flower_photoperiod:"Photoperiode Bl\xFCte",ppfd_calibration:"PPFD-Sch\xE4tzung (ohne PAR-Sensor)",ppfd_at_full:"PPFD bei 100 %",ppfd_ref_distance:"Abstand bei dieser Messung",light_distance:"Aktueller Lampenabstand",ppfd_manual:"PPFD manuell",ppfd_hint:"Einmal PPFD bei 100 % Helligkeit messen und den Abstand notieren; daraus sch\xE4tzt die Integration PPFD aus Helligkeit und Abstand.",settings_phase:"Phase",phase:"Phase",phase_now:"Aktuelle Phase",apply:"\xDCbernehmen",confirm_phase:"Phase wirklich \xE4ndern?",advance_phase:"N\xE4chste Phase",confirm_advance:"Wirklich n\xE4chste Phase?",flower_switch:"Umstellung 12/12",flower_switch_due:"Wechsel auf 12/12 m\xF6glich (ein paar Tage mehr mit 18 h sind kein Problem)",confirm_flower:"Auf 12/12 umstellen",confirm_flower_q:"Wirklich auf 12/12?",postpone_flower:"Verschieben",postpone_days:"Verschieben um",settings_calibration:"Kalibrieren",cal_reservoir:"Tank",cal_res_hint:"Einmal bei leerem und einmal bei vollem Tank speichern. \xDCbernommen wird der gerade gemessene Abstand.",res_empty:"Leer",res_full:"Voll",measured_now:"Jetzt gemessen",stored:"gespeichert",cal_pot:"Topfgewicht",reset_dryback:"Dryback zur\xFCcksetzen",leaf_offset:"Blatt k\xFChler als Luft um",leaf_hint:"Lufttemperatur minus Blatttemperatur, mit dem IR-Thermometer gemessen. F\xFCr den Blatt-VPD.",max_shot_seconds:"Max. Shot-Dauer",max_shots_per_day:"Max. Shots pro Tag",max_daily_runtime:"Max. Pumpenlaufzeit pro Tag",max_saturation:"Max. S\xE4ttigung",dripper_flow:"Durchfluss pro Topf",dripper_flow_hint:"Mit einem Messbecher messen: Pumpe 60 s laufen lassen und die Menge (mL) eines Topfes eintragen. Grundlage f\xFCr den Abfluss pro Shot.",drain_last:"Abfluss letzter Shot",safety_hint:"Notbremse, zum Beispiel wenn eine Waage h\xE4ngt und die Pumpe sonst endlos liefe. Die Werte ergeben sich aus Topfgr\xF6\xDFe und Durchfluss, eintragen musst du nur etwas, um sie zu \xFCberschreiben. 0 = unbegrenzt, wo erlaubt.",settings_grow:"Grow-Daten",container_size:"Topfgr\xF6\xDFe",tank_volume:"Tankvolumen",power_price:"Strompreis",settings_tools:"Werkzeuge",test_setup:"Setup testen",confirm_test_setup:"Wirklich testen? Ger\xE4te schalten kurz",test_pump:"Pumpe testen",confirm_test_pump:"Pumpe wirklich starten?",no_pump:"Keine Pumpe zugeordnet",test_result:"Letzter Test",export_csv:"CSV exportieren",archive_grow:"Grow archivieren",confirm_archive:"Wirklich archivieren?",mute_alerts:"Warnungen 1 h stumm",phase_timeline:"Phasenverlauf",flower_day:"Bl\xFCtetag",in_days:"in {n} Tagen",today:"heute",diary:"Tagebuch",diary_today:"Eintrag f\xFCr heute",comment:"Kommentar",image:"Bild (Pfad oder URL)",no_entries:"Noch keine Tagebucheintr\xE4ge",since:"seit",training:{lollipopping:"Lollipopping",defoliation_1:"Entlauben 1",defoliation_2:"Entlauben 2",flush:"Sp\xFClen",harvest_check:"Erntecheck"},phases:{seedling:"S\xE4mling",clone:"Steckling",veg:"Wachstum",stretch:"Stretch",bulk:"Bl\xFCte",ripen:"Reife",drying:"Trocknung"},climate_states:{off:"Aus",ok:"OK",heating:"Heizt",cooling:"K\xFChlt",venting:"L\xFCftet",dehumidifying:"Entfeuchtet",humidifying:"Befeuchtet",night_cooling:"K\xFChlt f\xFCr die Nacht ab",too_warm_no_cooling:"Zu warm, keine K\xFChlung",too_cold_no_heater:"Zu kalt, keine Heizung",too_humid_no_device:"Zu feucht, kein Ger\xE4t",too_dry_no_device:"Zu trocken, kein Befeuchter",humidifier_tank_empty:"Befeuchter-Tank leer",water_less:"VPD niedrig: weniger gie\xDFen",sensor_error:"Sensorfehler"},climate_device_names:{heater:"Heizung",cooler:"K\xFChlung",humidifier:"Befeuchter",dehumidifier:"Entfeuchter",exhaust:"Abluft",humidifier_fan:"Befeuchter-L\xFCfter"},climate_reasons:{to_center:"l\xE4uft bis zur Zielmitte",too_cold:"zu kalt",heater_boost:"Heizziel angehoben (VPD niedrig)",too_warm:"zu warm",in_band:"im Ziel",too_humid:"zu feucht",vpd_low:"VPD niedrig",too_dry:"zu trocken",vpd_high:"VPD hoch",tank_empty:"Tank leer",dehumidifier_on:"Entfeuchter l\xE4uft",lockout:"Sperre nach Entfeuchter",humidifier_on:"Befeuchter noch an",min_off:"Mindestpause",min_on:"Mindestlaufzeit",unavailable:"nicht erreichbar",sensor_error:"Sensorfehler",min_duty:"Mindest-Luftwechsel",idle:"Ruhe",run_on:"Nachlauf",humidifier_on_fan:"mit Befeuchter"},alert_text:{vpd_high:"VPD zu hoch",vpd_low:"VPD zu niedrig",dli_high:"DLI zu hoch",dli_low:"DLI zu niedrig",co2_high:"CO\u2082 zu hoch",co2_low:"CO\u2082 zu niedrig",dryback_high:"Nacht-Dryback (P3) zu hoch",dryback_low:"Nacht-Dryback (P3) zu niedrig",reservoir_low:"Tank fast leer",reservoir_critical:"Tank leer",irrigation_locked:"Bew\xE4sserung gesperrt ({reasons})",wilting:"Topf zu trocken: Notfall-Shot",substrate_wet:"Substrat noch nass: P1 verschoben",no_runoff:"Seit {days} Tagen kein Abfluss",root_zone_wet:"Abfluss-pH unter Zulauf-pH: Wurzelzone zu nass",steering_needs_calibration:"Automatik braucht Kalibrierung",peak_missed:"Topf wird nicht voll: es fehlen {ml} mL",pot_off:"Bew\xE4sserung pausiert: {pot} nicht auf der Waage",plant_work:"Pflanzenarbeit: Bew\xE4sserung pausiert",flush_wait_pump:"Bew\xE4sserung pausiert: Pumpe in die Sp\xFCl-N\xE4hrl\xF6sung stellen",flush_wait_tank:"Bew\xE4sserung pausiert: Pumpe zur\xFCck in den Tank stellen",scale_missing:"Keine Werte von der Waage {pot}",backup_mode:"Notbetrieb: 70 % der Shots von gestern, keine Waage",bucket_high:"Abflusseimer etwa {pct} % voll",bucket_full:"Abflusseimer voll: Bew\xE4sserung gestoppt",shot_missing:"Bei {pot} kommt kein Wasser an",drain_blocked:"{pot} schwerer als m\xF6glich: Abfluss bleibt auf der Waage",pots_apart_thirst:"{pot} hat mehr Durst als {other} ({points} Punkte)",pots_apart_dripper:"{pot} bekommt weniger Wasser als {other} ({points} Punkte)",calibration_high:"Kalibrierung pr\xFCfen: {pot} fasst laut Werten {ml} mL Wasser bei {size} mL Topfgr\xF6\xDFe",calibration_low:"Kalibrierung pr\xFCfen: {pot} fasst laut Werten nur {ml} mL Wasser bei {size} mL Topfgr\xF6\xDFe",calibration_reversed:"Kalibrierung pr\xFCfen: {pot} ist trocken schwerer als nass",flower_switch_due:"Wechsel auf 12/12 m\xF6glich",short_day_detected:"12/12 erkannt ({hours} h) \u2013 Bl\xFCte gestartet? Umstellung best\xE4tigen",phase_switch_due:"Phasenwechsel f\xE4llig: {phase} \u2192 {to}",climate_too_warm_no_cooling:"Zu warm, keine K\xFChlung",climate_too_cold_no_heater:"Zu kalt, keine Heizung",climate_too_humid_no_device:"Zu feucht, kein Entfeuchter und keine Abluft",climate_too_dry_no_device:"Zu trocken, kein Befeuchter",climate_humidifier_tank_empty:"Befeuchter-Tank leer",climate_water_less:"VPD niedrig: es wird etwas weniger gegossen",climate_sensor_error:"Klimaautomatik: Temperatur-/Feuchtesensor nicht erreichbar"},lock_reasons:{kill_switch:"ausgeschaltet",pot_off:"Topf nicht auf der Waage",plant_work:"Pflanzenarbeit",flush_pump:"Pumpe wird umgestellt",bucket_full:"Abflusseimer voll",daily_shot_cap:"Tageslimit Shots",daily_runtime_cap:"Tageslimit Laufzeit",pot_saturated:"Topf ges\xE4ttigt",substrate_saturated:"Substrat ges\xE4ttigt",reservoir_critical:"Tank leer",reservoir_empty:"Tank leer (Schwimmer)",reservoir_sensor_unavailable:"Tank-Schwimmer nicht erreichbar"},days:"Tage",one_day:"1 Tag",save_empty:"Als leer speichern",save_full:"Als voll speichern",save_fc:"Topf ist voll",flush_need:"Bedarf",flush_need_value:"ca. {l} L f\xFCr {n} Pflanzen, inkl. 1 L Reserve f\xFCr die Pumpe",flush_mix:"Mischung",test_states:{pass:"Bestanden",warning:"Warnung",fail:"Fehlgeschlagen",running:"L\xE4uft"},events:{climate_on:"Klimaautomatik an",climate_off:"Klimaautomatik aus",climate_mode:"Klima: {from} \u2192 {to}",phase_auto:"Phase automatisch gewechselt: {from} \u2192 {to}",flush_started:"Sp\xFClung gestartet, Ziel {ml} mL Abfluss pro Topf",flush_begun:"Sp\xFClung gestartet, {ml} mL pro Topf",flush_ended:"Sp\xFClung beendet ({status}): {shots} Shots, Abfluss {ml} mL",transplanted:"Umgetopft: erster Dryback 50 % vor P1",runoff:"Abfluss {plant}: EC {ec}, pH {ph}",tank_fill:"Tankf\xFCllung {l} L: EC {ec}, pH {ph}",plant_cut:"{pot}: Pflanze etwa {g} g leichter auf der Waage (entlaubt, Netz oder Clip)",plant_added:"{pot}: Pflanze etwa {g} g schwerer auf der Waage (St\xFCtze oder Clip dazu)",scale_lost:"Waage {pot} liefert keinen Wert",scale_back:"Waage {pot} nach {min} min wieder da",backup_started:"Notbetrieb gestartet: 70 % der Shots von gestern"}};function Ye(e){return(e||"en").split("-")[0]==="de"?ir:sr}function y(e,t){return e.replace(/\{(\w+)\}/g,(n,r)=>String(t[r]??""))}function Xe(e,t){let n=t.key?e.alert_text[t.key]:void 0;if(!n)return t.message;let r=t.params??{};return y(n,{reasons:(r.reasons??[]).map(s=>e.lock_reasons[s]??s).join(", "),phase:e.phases[r.phase]??r.phase??"",to:r.to?e.phases[r.to]??r.to:"\u2013",days:r.days!=null?String(r.days):"",hours:r.hours!=null?String(r.hours):"",pot:r.pot??"",ml:r.ml!=null?String(r.ml):"",size:r.size!=null?String(r.size):"",other:r.other??"",points:r.points!=null?String(r.points):"",pct:r.pct!=null?String(r.pct):""})}var rt=3600*1e3,I=24*rt,oe=60*1e3,A={s1:"var(--pg-s1)",s2:"var(--pg-s2)",s3:"var(--pg-s3)",s4:"var(--pg-s4)",s5:"var(--pg-s5)",s6:"var(--pg-s6)"},le=[A.s2,A.s3,A.s4,A.s5];function Z(e){if(!e)return null;let t=Date.parse(e);return isNaN(t)?null:t}function Ct(e,t=Date.now()){let n=Z(e?.lights_on),r=Z(e?.lights_off);if(!e||n===null||r===null||r<=n)return null;let s=e.phase_times??{},i=e.phase??"P3",a=Z(s.P1)??Z(e.first_shot_at)??(i==="P0"?Math.max(t+oe,n+rt):n+rt),l=Z(s.P2)??(i==="P1"?Math.max(t+oe,a+rt):a+2*rt),o=Z(s.P3)??Z(e.planned_last_shot_at)??r-2*rt;return i==="P2"&&Z(s.P3)===null&&(o=Math.max(t+oe,o)),a<n&&(a=n+rt),a=Math.min(Math.max(a,n),r),l=Math.min(Math.max(l,a),r),o=Math.min(Math.max(o,l),r),{on:n,off:r,current:i,phases:[["P0",n,a],["P1",a,l],["P2",l,o],["P3",o,r]].filter(([,c,h])=>h>c).map(([c,h,m])=>({phase:c,start:h,end:m,future:h>t}))}}function ar(e,t,n){let r=`pot${t+1}_weight`;return n&&e.grow.entities[r]?r:"weight"}function Je(e){let t=["weight"],n=e.grow.pots?.length??0;if(n>1)for(let r=1;r<=n;r++)t.push(`pot${r}_weight`);return t}function jt(e,t=0,n=240,r=!1){let i=e.t.ui,a=Date.now(),l=a-I,o=ar(e,t,r),d=e.points(o),c=d.filter(([b])=>b>=l),h=d.filter(([b])=>b<l&&b>=l-I).map(([b,w])=>[b+I,w]),m=e.grow.pots?.[t],g=m?.field_capacity??(t===0?e.grow.calibration?.field_capacity??null:null),v=m?.dry_weight??(t===0?e.grow.calibration?.dry_weight??null:null),_=e.grow.history?.pot_targets?.[t],$=_?.w_peak_target??(e.grow.history?.day?.phase==="P1"?g??_?.w_peak:_?.w_peak??g),k=e.band("dryback_p3"),P=[{label:i.today,color:A.s1,points:c,kind:"line"}];h.length&&P.push({label:i.yesterday,color:A.s1,points:h,dashed:!0});let E=[],L=[];if(g!=null&&E.push({y:g,label:i.fc}),_?.w_peak_target!=null&&g!=null&&Math.abs(_.w_peak_target-g)>(v!=null?(g-v)*.06:5)&&E.push({y:_.w_peak_target,label:i.peak_target}),$!=null&&v!=null&&$>v&&k){let b=M=>$-($-v)*(M/100);L.push({label:`${i.dryback_target} ${e.number(k[0],0)}\u2013${e.number(k[1],0)} %`,points:[[l,b(k[1]),b(k[0])],[a,b(k[1]),b(k[0])]]});let w=m?.wilt_weight??b(k[1]+10);E.push({y:w,label:m?.wilt_weight?i.wilt:i.wilt_derived,tone:"critical"})}else m?.wilt_weight&&E.push({y:m.wilt_weight,label:i.wilt,tone:"critical"});let x=[],z=Ct(e.grow.history?.day,a);if(z){x.push({start:z.off-I,end:z.on,label:i.night,shade:3}),x.push({start:z.on-I,end:z.off-I,label:i.dryback_day,shade:0});for(let b of z.phases)x.push({start:b.start,end:b.end,label:b.phase,title:i.p_desc[b.phase],shade:b.phase==="P1"?1:0});x.push({start:z.off,end:z.on+I,label:i.night,shade:3})}let f=(e.grow.history?.shots??[]).map(b=>({t:Date.parse(b.ts),label:`${i.shot_kinds[b.kind]??i.shot} ${e.number(b.ml,0)} mL`}));return u`<pg-plot .series=${P} .areas=${L} .rules=${E} .spans=${x} .markers=${f}
    .start=${l} .end=${a} .height=${n} unit="g" .decimals=${0} .lang=${e.lang}
    no-data=${e.has(o)?i.missing_history:e.absent("weight").title}></pg-plot>`}function Qe(e){return new Date(`${e}T00:00:00`).getTime()}function tn(e){let t=e.t.ui,n=(e.grow.history?.nights??[]).filter(l=>l.dryback!=null),r=e.band("dryback_p3");if(!n.length)return u`<div class="empty">${t.missing_nights}</div>`;let s=n.map(l=>[Qe(l.date),l.dryback]),i=Math.min(s[0][0],Date.now()-14*I),a=s[s.length-1][0]+I;return u`<pg-plot days zero .series=${[{label:e.t.p3_dryback,color:A.s1,points:s,kind:"bars",inBand:l=>!r||l>=r[0]&&l<=r[1]}]} .areas=${r?[{label:e.t.ui.dryback_target,points:[[i,r[0],r[1]],[a,r[0],r[1]]]}]:[]}
    .start=${i} .end=${a} .height=${180} unit="%" .decimals=${1} .lang=${e.lang}></pg-plot>`}function en(e){let t=e.t.ui,n=(e.grow.history?.runoff_days??[]).filter(l=>l.pct!=null),r=e.band("runoff_pct");if(!n.length)return u`<div class="empty">${t.missing_runoff_days}</div>`;let s=n.map(l=>[Qe(l.date),l.pct]),i=Math.min(s[0][0],Date.now()-14*I),a=s[s.length-1][0]+I;return u`<pg-plot days zero .series=${[{label:t.runoff_day,color:A.s1,points:s,kind:"bars",inBand:l=>!r||l>=r[0]&&l<=r[1]}]} .areas=${r?[{label:e.t.target,points:[[i,r[0],r[1]],[a,r[0],r[1]]]}]:[]}
    .start=${i} .end=${a} .height=${170} unit="%" .decimals=${1} .lang=${e.lang}></pg-plot>`}var H={l:40,r:12,t:10,b:30};function nn(e){return .6108*Math.exp(17.27*e/(e+237.3))}function or(e,t){return nn(e)*(1-t/100)}function lr(e,t){return 100*(1-t/nn(e))}var At=class extends R{constructor(){super(...arguments);this.band=null;this.tempBand=null;this.current=null;this.trail=[];this.labels={zone:"Target",humid:"too humid",dry:"too dry",now:"Now",trail:"24 h"};this.lang="en";this._w=0}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(n=>{let r=Math.round(n[0].contentRect.width);r&&r!==this._w&&(this._w=r)}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}render(){let n=this._w||400,r=Math.round(Math.min(320,Math.max(220,n*.62))),s=n-H.l-H.r,i=r-H.t-H.b,a=[...this.trail.map(f=>f[0]),...this.current?[this.current.t]:[],...this.tempBand??[]],l=Math.floor(Math.min(18,...a)-1),o=Math.ceil(Math.max(32,...a)+1),d=30,c=90,h=f=>H.l+(f-l)/(o-l)*s,m=f=>H.t+i-(Math.min(c,Math.max(d,f))-d)/(c-d)*i,g=40,v=f=>Array.from({length:g+1},(b,w)=>{let M=l+(o-l)*w/g;return[h(M),m(lr(M,f))]}),_=f=>f.map(([b,w])=>`${b.toFixed(1)},${w.toFixed(1)}`).join(" "),$=p,k=p,P=p;if(this.band){let f=v(this.band[0]),b=v(this.band[1]);$=S`<polygon class="zone" points=${_([...f,...[...b].reverse()])}></polygon>
        <polyline class="iso" points=${_(f)}></polyline><polyline class="iso" points=${_(b)}></polyline>`,k=S`<polygon class="humid" points=${_([...f,[h(o),m(c)],[h(l),m(c)]])}></polygon>`,P=S`<polygon class="dry" points=${_([...b,[h(o),m(d)],[h(l),m(d)]])}></polygon>`}let E=[];for(let f=Math.ceil(l/2)*2;f<=o;f+=n<420?4:2)E.push(f);let L=[30,45,60,75,90],x=this.current,z=x?or(x.t,x.rh):null;return u`
      <svg width=${n} height=${r} viewBox="0 0 ${n} ${r}" role="img"
        aria-label=${x?`${this.labels.now}: ${x.t} \xB0C, ${x.rh} %, VPD ${z?.toFixed(2)} kPa`:this.labels.zone}>
        ${k}${P}${$}
        ${this.tempBand?S`<rect class="tband" x=${h(this.tempBand[0])} y=${H.t}
          width=${Math.max(0,h(this.tempBand[1])-h(this.tempBand[0]))} height=${i}></rect>`:p}
        ${L.map(f=>S`<line class="grid" x1=${H.l} x2=${H.l+s} y1=${m(f)} y2=${m(f)}></line>
          <text class="tick" x=${H.l-6} y=${m(f)+4} text-anchor="end">${f} %</text>`)}
        ${E.map(f=>S`<text class="tick" x=${h(f)} y=${r-12} text-anchor="middle">${f}°</text>`)}
        ${this.band?S`
          <text class="region" x=${H.l+8} y=${H.t+16}>${this.labels.humid}</text>
          <text class="region" x=${H.l+s-8} y=${H.t+i-8} text-anchor="end">${this.labels.dry}</text>`:p}
        ${this.trail.length>1?S`<polyline class="trail" points=${_(this.trail.map(([f,b])=>[h(f),m(b)]))}></polyline>`:p}
        ${x?S`<circle class="now-ring" cx=${h(x.t)} cy=${m(x.rh)} r="9"></circle>
          <circle class="now" cx=${h(x.t)} cy=${m(x.rh)} r="5"></circle>`:p}
      </svg>
      <div class="legend">
        ${this.band?u`<span><i class="sw zone"></i>${this.labels.zone} ${this._kpa(this.band[0])}–${this._kpa(this.band[1])} kPa</span>`:p}
        <span><i class="sw trail"></i>${this.labels.trail}</span>
        ${x?u`<span><i class="sw now"></i>${this.labels.now}
          <b>${x.t.toLocaleString(this.lang,{maximumFractionDigits:1})} °C · ${Math.round(x.rh)} % ·
          ${this._kpa(z)} kPa</b></span>`:p}
      </div>`}_kpa(n){return n.toLocaleString(this.lang,{minimumFractionDigits:2,maximumFractionDigits:2})}};At.properties={band:{attribute:!1},tempBand:{attribute:!1},current:{attribute:!1},trail:{attribute:!1},labels:{attribute:!1},lang:{type:String},_w:{state:!0}},At.styles=F`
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
  `;customElements.get("pg-vpd-map")||customElements.define("pg-vpd-map",At);function ut(e,t){let n=Date.now(),r=n-t*3600*1e3,s=Math.min(...e.map(i=>i.points[0]?.[0]??1/0));return[isFinite(s)?Math.max(r,s):r,n]}function st(e){return async t=>{t.preventDefault();let n=t.target,r=n.querySelector("button[type=submit]");r&&(r.disabled=!0);try{await e(n)&&n.reset()}finally{r&&(r.disabled=!1)}}}var ur=5e3,Et=class extends R{constructor(){super(...arguments);this.label="";this.confirmLabel="";this.disabled=!1;this._armed=!1}disconnectedCallback(){super.disconnectedCallback(),this._timer&&window.clearTimeout(this._timer)}_click(){if(!this.disabled){if(!this._armed){this._armed=!0,this._timer=window.setTimeout(()=>this._armed=!1,ur);return}this._timer&&window.clearTimeout(this._timer),this._armed=!1,this.dispatchEvent(new CustomEvent("confirmed",{bubbles:!0,composed:!0}))}}render(){return u`<button class=${this._armed?"armed":""} ?disabled=${this.disabled}
      @click=${this._click}>${this._armed?this.confirmLabel:this.label}</button>`}};Et.properties={label:{type:String},confirmLabel:{type:String,attribute:"confirm-label"},disabled:{type:Boolean},_armed:{state:!0}},Et.styles=F`
    button { font: inherit; font-size: 14px; font-weight: 500; cursor: pointer; min-height: 40px; padding: 8px 18px;
      border-radius: 8px; border: none; background: var(--primary-color); color: var(--text-primary-color, #fff); }
    button:hover:not(:disabled) { background: color-mix(in srgb, var(--primary-color) 88%, var(--primary-text-color)); }
    button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    button.armed { background: var(--error-color, #db4437); color: #fff; }
    button.armed:hover:not(:disabled) { background: var(--error-color, #db4437); }
    button:disabled { opacity: 0.5; cursor: default; }
  `;customElements.get("pg-confirm-button")||customElements.define("pg-confirm-button",Et);var rn={critical:0,warning:1,info:2};function Zt(e,t){return e.state(t)?.state==="on"}function it(e,t,n){return u`<button class="action" @click=${()=>e.goTab(t)}>${n}</button>`}function dr(e){let n=e.state("mix_micro_ml")?.attributes;if(n?.volume_l)return y(e.t.ui.todo_refill_mix,{l:e.number(n.volume_l,1),c:e.number(e.num("mix_calmag_ml")??0,1),m:e.number(e.num("mix_micro_ml")??0,1),b:e.number(e.num("mix_bloom_ml")??0,1)})}function dt(e){let t=e.state("flush_status")?.state;return t==="wait_pump"||t==="wait_tank"?t:null}function ue(e){return!!e.grow.work||e.state("steering_status")?.state==="plant_work"}function de(e){let t=e.t,n=t.ui,r=[],s=e.state("steering_status")?.state;s==="wilting"&&r.push({severity:"critical",title:n.todo_wilting,why:n.todo_wilting_why,covers:["wilting"],action:u`<button class="action" @click=${()=>e.goTab("irrigation")}>${n.details}</button>`});let i=e.state("irrigation_locked")?.attributes.reasons??[],a=i.filter(_=>_!=="pot_off"&&_!=="plant_work"&&_!=="flush_pump");Zt(e,"irrigation_locked")&&(a.length||!i.length)&&r.push({severity:"critical",title:n.locked,covers:["irrigation_locked"],why:a.map(_=>t.lock_reasons[_]??_).join(", "),action:u`<button class="action" @click=${()=>e.moreInfo("irrigation_locked")}>${n.details}</button>`});let l=(e.state("alert_level")?.attributes.items??[]).map(_=>_.key),o=l.includes("reservoir_critical")?"critical":l.includes("reservoir_low")?"low":void 0;if(o&&r.push({severity:o==="critical"?"critical":"warning",title:n.todo_refill,why:dr(e),covers:["reservoir_low","reservoir_critical"],action:it(e,"nutrients",n.go_nutrients)}),s==="needs_calibration"&&r.push({severity:"warning",title:n.todo_calibrate,why:n.todo_calibrate_why,covers:["steering_needs_calibration"],action:it(e,"settings",n.go_settings)}),Zt(e,"flush_recommended")&&!dt(e)&&e.state("flush_status")?.state!=="running"){let _=e.state("flush_recommended")?.attributes.reason;r.push({severity:"warning",title:n.todo_flush,why:t.flush_reasons[_]??_,action:it(e,"nutrients",n.go_flush)})}if(Zt(e,"phase_switch_due")){let _=e.state("phase_switch_due")?.attributes??{},$=e.grow.phase==="seedling";r.push({severity:"info",title:$?n.todo_seedling:y(n.todo_phase,{to:t.phases[_.switch_to]??_.switch_to??""}),why:y(n.todo_phase_why,{phase:t.phases[e.grow.phase]??e.grow.phase}),covers:["phase_switch_due"],action:C(e,"advance_phase",t.advance_phase,t.confirm_advance)})}Zt(e,"flower_switch_due")&&r.push({severity:"info",title:n.todo_flower,why:n.todo_flower_why,covers:["flower_switch_due","short_day_detected"],action:u`${C(e,"confirm_flower",t.confirm_flower,t.confirm_flower_q)}
        ${C(e,"postpone_flower",t.postpone_flower)}`});let d=e.state("rootzone_recommendation")?.state;d==="log_runoff"||d==="log_fresh_runoff"?r.push({severity:"info",title:d==="log_runoff"?n.todo_runoff:n.todo_fresh_runoff,why:d==="log_runoff"?n.todo_runoff_why:n.todo_fresh_runoff_why,action:it(e,"rootzone",n.go_rootzone)}):d==="no_runoff"&&r.push({severity:"warning",title:y(n.todo_no_runoff,{days:e.num("days_without_runoff")??""}),why:n.todo_no_runoff_why,covers:["no_runoff"],action:it(e,"irrigation",n.details)});let c=pe(e);c&&r.push({severity:c==="sensor_error"?"critical":c==="water_less"?"info":"warning",title:t.climate_states[c]??c,why:c==="water_less"?n.todo_water_less_why:n.todo_climate_why,covers:[`climate_${c}`],action:it(e,"climate",n.go_climate)});let h=e.state("next_training_event"),m=h?.attributes.in_days;h&&h.state!=="unknown"&&h.state!=="unavailable"&&m!=null&&m<=1&&r.push({severity:"info",covers:[],title:y(n.todo_training,{what:t.training[h.state]??h.state,when:m<=0?t.today:n.tomorrow}),action:u`<button class="action" @click=${()=>e.goTab("log")}>${n.details}</button>`});let g=new Set([...r.flatMap(_=>_.covers??[]),"plant_work","flush_wait_pump","flush_wait_tank"]),v=e.state("alert_level")?.attributes.items??[];for(let _ of v)_.key&&g.has(_.key)||r.push({severity:_.severity==="critical"?"critical":_.severity==="warning"?"warning":"info",title:Xe(t,_),...cr(e,_.key??"")});return r.sort((_,$)=>rn[_.severity]-rn[$.severity])}function cr(e,t){let r=e.t.ui,s=e.state("auto_irrigation")?.state==="on"&&e.state("irrigation_locked")?.state!=="on";if(t==="vpd_high"||t==="vpd_low"){let a=e.state("climate_status")?.state;if(a&&a!=="off"&&!pe(e))return{auto:!0,why:`${r.climate_auto}: ${ce(e)}`}}if(s&&(t==="dryback_high"||t==="dryback_low"))return{auto:!0,why:r.why_dryback_auto};if(s&&t==="substrate_wet")return{auto:!0};if(t==="root_zone_wet")return{auto:s,why:r.why_root_zone_wet};let i=r.why[t];return t==="bucket_high"?{why:i,action:C(e,"bucket_emptied",r.bucket_emptied)}:t==="peak_missed"||t.startsWith("calibration_")?{why:i,action:it(e,"settings",r.go_settings)}:{why:i}}function an(e){let t=de(e),n=e.t.ui;if(!t.length)return u`<section class="todo calm" aria-label=${n.todo}>
      <span class="sev ok"></span><span>${n.todo_none}</span>
    </section>`;let r=t.filter(i=>!i.auto),s=t.filter(i=>i.auto);return u`<section class="card todo" aria-label=${n.todo}>
    ${r.length?u`<h2>${n.todo} <span class="count">${r.length}</span></h2>${sn(r)}`:u`<h2><span class="sev ok"></span>${n.todo_none}</h2>`}
    ${s.length?u`<h3>${n.todo_auto}</h3>${sn(s)}`:p}
  </section>`}function sn(e){return u`<ul>
    ${e.map(t=>u`<li class=${t.severity}>
      <span class="sev ${t.auto?"info":t.severity}" aria-hidden="true"></span>
      <div class="what">
        <div class="ttl">${t.title}</div>
        ${t.why?u`<div class="why">${t.why}</div>`:p}
      </div>
      ${t.action?u`<div class="do">${t.action}</div>`:p}
    </li>`)}
  </ul>`}var on={weight:48},pr={optimal:"ok",ok:"ok",high:"warning",low:"warning",warning:"warning",critical:"critical"};function ct(e,t){let n=e.state(t)?.state;return n?pr[n]:void 0}function he(e,t){let n=e.state(t);if(!n||n.state==="unknown"||n.state==="unavailable")return null;let r=new Date(n.state);if(isNaN(r.getTime()))return null;let s=r.toLocaleTimeString(e.lang,{hour:"2-digit",minute:"2-digit"}),i=new Date;return i.setDate(i.getDate()+1),r.toDateString()===i.toDateString()?`${e.t.ui.tomorrow} ${s}`:s}function pt(e){return e.state("light_elapsed_pct")?.attributes.light_on}function hr(e,t){if(!t)return null;let n=new Date(t);return isNaN(n.getTime())?null:n.toLocaleTimeString(e.lang,{hour:"2-digit",minute:"2-digit"})}function mr(e){return e.state("steering_status")?.state==="needs_calibration"||!e.grow.sources?.sensor_weight}var fr=1.5;function gr(e){let t=e.state("p_phase")?.state,n=e.state("steering_bias")?.attributes.p2_trigger_pct;return(t==="P1"||t==="P2")&&typeof n=="number"?[0,n+fr]:null}function me(e){let t=e.t.ui,n=e.band("dryback_p3"),r=gr(e),s=r??n,i=e.grow.history?.day?.p3_dryback??e.num("p3_dryback"),a=e.state("p_phase")?.state,l=a==="P2"&&r!==null,o=pt(e),d=o===!1||o==null&&e.state("dryback_status")?.state==="waiting",c=e.state("steering_status")?.state,h=[r?y(t.day_target,{hi:e.number(r[1],1)}):"",n?y(t.night_target,{lo:e.number(n[0],0),hi:e.number(n[1],0)}):"",i!=null?y(t.last_night,{v:e.number(i,1)}):""].filter(Boolean).join(" \xB7 ");return e.reading({key:"dryback_pct",label:t.dryback_now,value:e.num("dryback_pct"),unit:"%",band:s,sub:h,neutral:!l,word:l?void 0:t.p_short[a??""]??(d?t.dryback_night:t.dryback_day),status:c==="wilting"?"critical":void 0,missing:c==="pot_off"||c==="plant_work"||c==="flush_pump"?{title:c==="pot_off"?t.pot_off:c==="flush_pump"?e.t.flush_paused:t.work_active}:e.silent("weight")?e.absent("weight"):mr(e)||e.num("dryback_pct")===null?{title:t.missing_calibration,hint:t.missing_calibration_hint,tab:"settings"}:null})}function fe(e){let t=e.band("runoff_pct");return t?y(e.t.ui.runoff_target,{lo:e.number(t[0],0),hi:e.number(t[1],0)}):void 0}function ge(e){let t=e.t.ui,n=e.num("runoff_today_pct");return e.reading({key:"runoff_today_pct",label:e.t.runoff_today,value:n,unit:"%",band:e.band("runoff_pct"),sub:fe(e),missing:n===null?{title:t.missing_runoff_today,hint:t.missing_runoff_today_hint}:null})}function Gt(e){let t=e.state("ec_ratio")?.attributes.target_offset;return Array.isArray(t)?[t[0],t[1]]:null}function _e(e,t=e.num("feed_ec")){let n=Gt(e);if(n)return t?[t+n[0],t+n[1]]:null;let r=e.state("ec_ratio")?.attributes.target_band;return Array.isArray(r)&&t?[r[0]*t,r[1]*t]:null}function be(e,t){let n=e.t.ui,r=e.num("substrate_ec_estimate"),s=e.num("feed_ec"),i=e.num("ec_ratio"),a=e.state("ec_ratio")?.attributes.delta,l=_e(e,r!==null&&typeof a=="number"?r-a:r!==null&&i?r/i:s);return e.reading({key:"substrate_ec_estimate",label:n.substrate_ec,value:r,unit:"mS/cm",decimals:2,band:l,tab:t,sub:l?y(n.substrate_target,{lo:e.number(l[0],1,!0),hi:e.number(l[1],1,!0)}):void 0,missing:r===null?{title:n.missing_runoff_log,hint:n.missing_runoff_log_hint,tab:"rootzone"}:null})}function ye(e){let t=e.band("vpd"),n=e.t.phases[e.state("steering_mode")?.attributes.climate_phase??e.grow.phase];return e.reading({key:"vpd",label:e.t.vpd,value:e.num("vpd"),unit:"kPa",decimals:2,band:t,sub:t?[`${e.t.target} ${e.number(t[0],1,!0)}\u2013${e.number(t[1],1,!0)} kPa`,n].filter(Boolean).join(" \xB7 "):void 0,status:ct(e,"vpd_status")})}function _r(e){let t=e.t.ui,n=e.num("temperature"),r=e.num("humidity"),s=e.climateBand("temp"),i=e.climateBand("rh"),a=[[t.temp_short,et(n,s)],[t.rh_short,et(r,i)]].filter(([,d])=>d==="above"||d==="below").map(([d,c])=>`${d} ${c==="above"?t.above:t.below}`),l=!["in",null].includes(et(r,i)),o=[s?`${e.number(s[0],1)}\u2013${e.number(s[1],1)} \xB0C`:"",i?`${e.number(i[0],0)}\u2013${e.number(i[1],0)} %`:""].filter(Boolean).join(" \xB7 ");return e.reading({key:"temperature",label:t.temp_rh,value:n,band:s,tab:"climate",status:a.length?"warning":s||i?"ok":void 0,word:a.length>1?t.both_off:a[0]??(s||i?t.in_band:""),text:n===null?void 0:u`${e.number(n,1)}<small>°C</small> · ${r===null?"\u2013":e.number(r,l?1:0)}<small>%</small>`,sub:o?`${e.t.target} ${o}`:void 0,missing:n===null?e.absent("temperature"):null})}function ve(e){let t=e.t.ui,n=e.num("dli"),[r,s]=e.grow.dli_target,i=e.num("light_remaining"),a=r!=null&&s!=null?[r,s]:null,l=e.state("dli")?.attributes.projected??null,o=pt(e)===!0;return e.reading({key:"dli",label:t.dli_today,value:n,unit:"mol/m\xB2",band:a,scaleValue:l,neutral:l===null,status:l===null?void 0:ct(e,"dli_status"),sub:[a?`${e.t.target} ${e.number(r,0)}\u2013${e.number(s,0)}`:"",o&&l!==null?y(t.dli_forecast,{v:e.number(l,0)}):"",o&&i!=null&&i>0?y(t.light_left,{d:e.duration(i)}):""].filter(Boolean).join(" \xB7 "),missing:n===null?{title:t.missing_dli,hint:t.missing_dli_hint,tab:"settings"}:null})}function br(e){let t=e.t.ui,n=e.num("reservoir_pct"),r=e.num("reservoir_liters"),s=e.state("reservoir_status")?.state;return e.reading({key:"reservoir_pct",label:t.tank,value:n,meter:n,text:n===null?void 0:u`${e.number(n,0)}<small>%</small>${r!==null?u` · ${e.number(r,1)}<small>L</small>`:""}`,status:s==="critical"?"critical":s==="low"||s==="warning"?"warning":void 0,word:s==="critical"?t.tank_empty:s==="low"||s==="warning"?t.tank_low:void 0,sub:e.num("water_temp")!==null?`${e.t.water_temp} ${e.fmt("water_temp")}`:void 0,missing:n===null?e.absent("reservoir_pct"):null})}function we(e){let t=e.t.ui,n=e.state("auto_irrigation")?.state==="on",r=he(e,"next_shot"),s=hr(e,e.grow.history?.day?.last_shot_at),i=e.num("irrigation_shots_today"),a=e.grow.history?.shots?.some(l=>Date.parse(l.ts)>=Date.parse(e.grow.history?.day?.lights_on??""))??!1;return e.reading({key:"next_shot",label:e.t.next_shot,tab:"irrigation",text:r??(n?"\u2013":t.auto_off),sub:[a&&s?y(t.last_shot_at,{time:s}):t.no_shot_today,i!==null?`${e.number(i,0)} ${e.t.shots_today}`:""].filter(Boolean).join(" \xB7 ")})}function yr(e){let t=e.t.ui,n=e.state("next_training_event");if(!n||n.state==="unknown"||n.state==="unavailable")return e.reading({label:t.next_training,missing:{title:t.missing_training,tab:"log"}});let r=n.attributes.in_days;return e.reading({key:"next_training_event",label:t.next_training,text:e.t.training[n.state]??n.state,sub:r==null?void 0:r<=0?e.t.today:r===1?t.tomorrow:y(e.t.in_days,{n:r})})}function ln(e){let t=e.t.ui,n=de(e).length>0;return u`
    <div class="ov wide ${n?"":"calm"}">
    ${an(e)}
    <section class="readings ov-read" aria-label=${e.t.tabs.overview}>
      ${me(e)}
      ${ge(e)}
      ${be(e,"rootzone")}
      ${ye(e)}
      ${_r(e)}
      ${ve(e)}
      ${br(e)}
      ${we(e)}
      ${yr(e)}
    </section>
    </div>
    <section class="card wide">
      <h2>${t.chart_weight}</h2>
      ${jt(e,0,260)}
    </section>`}function un(e){let t={dryback_rate:24};for(let n of Je(e))t[n]=48;return t}var ht=0;function Pt(e,t,n,r="",s=p){let i=e.grow.entities[t],a=i?e.hass.states[i]:void 0;return!i||!a?p:u`<div class="row">
    <span>${n}${r?u`<small>${r}</small>`:p}</span>${s}
    <ha-switch .checked=${a.state==="on"} aria-label=${n}
      @change=${()=>e.hass.callService("switch","toggle",{entity_id:i})}></ha-switch>
  </div>`}function vr(e){let t=e.t,n=t.ui,r=e.state("irrigation_locked")?.state==="on",s=e.state("steering_mode")?.state,i=e.state("steering_status")?.state,a=pt(e)===!1?null:he(e,"last_shot_planned"),l=e.num("flow_learned");return u`<section class="card wide">
    <h2>${t.steering}</h2>
    <div class="switches">
      ${Pt(e,"auto_irrigation",t.auto_irrigation,n.auto_irrigation_hint)}
      ${Pt(e,"auto_full",n.auto_full,n.auto_full_hint)}
      ${Pt(e,"irrigation_enabled",t.irrigation_enabled,n.irrigation_enabled_hint,r?u`<span class="badge critical">${t.irrigation_locked}</span>`:p)}
    </div>
    <p class="muted">${n.work_hint}</p>
    <div class="readings three">
      ${me(e)}
      ${e.reading({key:"p3_dryback",label:t.p3_dryback,value:e.num("p3_dryback"),unit:"%",band:e.band("dryback_p3"),status:ct(e,"dryback_status"),missing:e.num("p3_dryback")===null?{title:n.missing_nights}:null})}
      ${ge(e)}
      ${we(e)}
      ${e.reading({key:"last_shot_planned",label:t.last_shot_planned,text:a??void 0,missing:a?null:{title:n.planned_none}})}
      ${e.reading({key:"drain_last",label:t.drain_last,value:e.num("drain_last"),decimals:0,sub:e.num("drain_today_pct")!==null?y(n.drain_today,{v:e.number(e.num("drain_today_pct"),0)}):void 0})}
      ${e.reading({key:"steering_mode",label:t.steering_mode,text:s?t.modes[s]??s:void 0})}
      ${e.reading({key:"steering_status",label:t.steering_status,text:i?t.steering_states[i]??i:void 0,status:i==="wilting"||i==="shot_missing"?"critical":i==="ok"?"ok":i?"warning":void 0})}
      ${e.reading({key:"flow_learned",label:t.flow_learned,value:l,decimals:0,missing:l===null?{title:n.flow_unlearned,hint:n.flow_hint}:null})}
      ${e.num("runoff_bucket")!==null?e.reading({key:"runoff_bucket",label:n.bucket,value:e.num("runoff_bucket"),unit:"%",decimals:0,band:[0,75],status:(e.num("runoff_bucket")??0)>=75?"warning":void 0,sub:y(n.bucket_sub,{l:e.number(e.state("runoff_bucket")?.attributes.liters??0,1)})}):p}
    </div>
  </section>`}function wr(e){let t=e.grow.pots??[];return t.length<2?p:(ht>=t.length&&(ht=0),u`<div class="potsel" role="tablist" aria-label=${e.t.ui.pot}>
    ${t.map((n,r)=>u`<button role="tab" aria-selected=${r===ht}
      class=${r===ht?"on":""} @click=${()=>{ht=r,e.refresh()}}>${n.name}</button>`)}
  </div>`)}function $r(e){let t=e.grow.pots??[];if(t.length<2)return p;let n=e.t,r=(i,a=0,l="")=>i==null?"\u2013":`${e.number(i,a)}${l}`,s=i=>i==null?"\u2013":`${i>0?"+":""}${e.number(i,0)} g`;return u`<table class="tbl pots">
    <thead><tr><th>${n.ui.pot}</th><th>${n.weight}</th><th>${n.dryback}</th><th>${n.runoff_today}</th><th>${n.ui.fc}</th><th>${n.ui.plant_est}</th></tr></thead>
    <tbody>${t.map(i=>u`<tr>
      <td>${i.name}</td>
      <td data-label=${n.weight}>${i.on_scale===!1?n.ui.pot_off:r(i.weight,0," g")}</td>
      <td data-label=${n.dryback}>${r(i.dryback_pct,1," %")}</td>
      <td data-label=${n.runoff_today}>${r(i.runoff_today_pct,1," %")}</td>
      <td data-label=${n.ui.fc}>${r(i.field_capacity,0," g")}</td>
      <td data-label=${n.ui.plant_est}>${s(i.plant_g)}</td></tr>`)}</tbody>
  </table>
  ${t.some(i=>i.plant_g!=null)?u`<p class="muted">${n.ui.plant_est_hint}</p>`:p}`}function xr(e){let t=e.t.ui,n=e.grow.dryback_rates??{},r=["day","night","p0"].some(l=>n[l]!=null),s=e.points("dryback_rate"),i=Date.now(),a=(l,o)=>e.reading({label:o,value:n[l]??null,unit:"%/h",decimals:1,fixed:!0,missing:n[l]==null?{title:t.missing_rates}:null});return u`<section class="card wide">
    <h2>${t.chart_rates}</h2>
    ${r?u`<div class="readings three">${a("day",t.rate_day)}${a("night",t.rate_night)}${a("p0",t.rate_p0)}</div>
      <p class="muted">${t.rates_hint}</p>`:u`<p class="empty">${t.missing_rates}</p>`}
    <h3>${t.chart_rate_24h}</h3>
    <pg-plot .series=${[{label:t.rate,color:A.s1,points:s,kind:"step"}]}
      .start=${i-24*3600*1e3} .end=${i} .height=${150} unit="%/h" .decimals=${1} .lang=${e.lang}
      no-data=${e.has("dryback_rate")?t.missing_history:e.absent("dryback_rate").title}></pg-plot>
  </section>`}function dn(e){let t=e.t.ui,n=e.grow.pots??[],r=n.length>1?Math.min(ht,n.length-1):0,s=e.band("dryback_p3"),i=fe(e);return u`
    ${vr(e)}
    <section class="card wide">
      <div class="cardhead"><h2>${t.chart_weight}</h2>${wr(e)}</div>
      ${jt(e,r,280,n.length>1)}
      ${$r(e)}
    </section>
    <section class="card">
      <h2>${t.chart_nights}</h2>
      ${s?u`<p class="muted">${y(t.target_band,{lo:e.number(s[0],0),hi:e.number(s[1],0),unit:"%"})}</p>`:p}
      ${tn(e)}
    </section>
    <section class="card">
      <h2>${t.chart_runoff_days}</h2>
      ${i?u`<p class="muted">${i}</p>`:p}
      ${en(e)}
    </section>
    ${xr(e)}`}var pn=["sensor_error","too_warm_no_cooling","too_cold_no_heater","too_humid_no_device","humidifier_tank_empty","too_dry_no_device","water_less"];function cn(e,t,n,r=1){return Array.isArray(t)&&t.length===2?`${e.number(t[0],r)}\u2013${e.number(t[1],r)} ${n}`:"\u2013"}var kr={heating:"heater",cooling:"cooler",venting:"exhaust",dehumidifying:"dehumidifier",humidifying:"humidifier"};function hn(e){let t=e.state("climate_status"),n=t?kr[t.state]:void 0,r=n?t.attributes.devices?.[n]:void 0;return n&&r&&r.state==="off"&&r.desired!=="on"?{name:n,reason:r.reason}:null}function ce(e){let t=e.t,n=hn(e);if(n)return y(t.ui.climate_waiting,{what:t.climate_device_names[n.name]??n.name});let r=e.state("climate_status")?.state??"";return t.climate_states[r]??r}function Sr(e){let t=e.t,n=t.ui,r=e.state("climate_status");if(!r)return p;let s=r.attributes,i=r.state!=="off",a=i?r.state:s.advice,l=a?i?ce(e):t.climate_states[a]??a:void 0,o=i?hn(e):null,d=(P,E,L,x=1)=>{let[z,f]=[cn(e,P,L,x),cn(e,E,L,x)];return z===f?y(n.climate_same,{d:z}):y(n.climate_day_night,{d:z,n:f})},c=s.targets??{},h=s.devices??{},m=Object.keys(h),g=i?a==="sensor_error"?"critical":a&&pn.includes(a)?"warning":"ok":void 0,v=Array.isArray(c.temp)?c.temp:null,_=Array.isArray(c.rh)?c.rh:null,$=typeof c.heater_boost=="number"&&c.heater_boost>0?y(n.climate_boost,{b:e.number(c.heater_boost,1)}):"",k=P=>P==="on"?n.state_on:P==="off"?n.state_off:n.climate_unavailable;return u`<section class="card wide">
    <h2>${n.climate_auto}</h2>
    <div class="switches">${Pt(e,"climate_automation",n.climate_switch,n.climate_blueprint)}</div>
    <div class="readings three">
      ${e.reading({key:"climate_status",label:n.climate_status,text:i?l:y(n.climate_off_advice,{s:l??"\u2013"}),status:g,sub:o?.reason?t.climate_reasons[o.reason]??o.reason:void 0})}
      ${e.reading({key:"climate_temp_target",label:n.climate_temp_now,value:e.num("climate_temp_target"),unit:"\xB0C",band:v,neutral:!0,word:c.night?n.climate_night_active:void 0,sub:[d(c.temp_day,c.temp_night,"\xB0C"),$].filter(Boolean).join(" \xB7 ")})}
      ${e.reading({key:"climate_rh_target",label:n.climate_rh_now,value:e.num("climate_rh_target"),unit:"%",decimals:0,band:_,neutral:!0,word:c.night?n.climate_night_active:void 0,sub:d(c.rh_day,c.rh_night,"%",0)})}
    </div>
    ${m.length?u`<h3>${n.climate_devices}</h3>
      <div class="kv">
        ${m.map(P=>{let E=h[P],L=i&&E.desired&&E.state&&E.desired!==E.state?` \u2192 ${k(E.desired)}`:"",x=E.reason==="vpd_high"&&e.state("vpd_status")?.state==="optimal",z=P==="humidifier_fan"&&E.reason==="humidifier_on"?"humidifier_on_fan":x?"to_center":E.reason,f=z?` \xB7 ${t.climate_reasons[z]??z}`:"";return u`<span>${t.climate_device_names[P]??P}</span><b>${k(E.state)}${L}${f}</b>`})}
      </div>`:u`<p class="muted">${n.climate_no_devices}</p>`}
  </section>`}function pe(e){let t=e.state("climate_status")?.state;return t&&pn.includes(t)?t:null}var mn={temperature:24,humidity:24,vpd:24,dli:24,transpiration_rate:24};function Tr(e){let t=e.points("temperature",!1),n=e.points("humidity",!1);if(!t.length||!n.length)return[];let r=[],s=0;for(let[i,a]of t){for(;s+1<n.length&&n[s+1][0]<=i;)s++;n[s][0]<=i&&isFinite(a)&&isFinite(n[s][1])&&r.push([a,n[s][1]])}return r}function Cr(e){let t=e.t.ui,n=Ct(e.grow.history?.day),[r,s]=e.grow.dli_target;if(!e.has("dli")||e.num("dli")===null)return u`<p class="empty">${t.missing_dli}. ${t.missing_dli_hint}</p>`;let i=Date.now(),a=n?n.on:i-24*3600*1e3,l=n?n.off:i,o=e.points("dli",pt(e)!==!1).filter(([c])=>c>=a&&c<=l),d=n&&r!=null&&s!=null?[{label:t.dli_pace,points:[[n.on,0,0],[n.off,r,s]]}]:[];return u`<pg-plot zero .series=${[{label:e.t.dli,color:A.s4,points:o,kind:"line"}]}
    .areas=${d} .start=${a} .end=${l} .height=${200} unit="mol/m²" .decimals=${1} .lang=${e.lang}
    no-data=${t.missing_history}></pg-plot>`}function fn(e){let t=e.t,n=t.ui,r=e.grow.targets,s=[{label:t.temperature,unit:"\xB0C",color:A.s2,points:e.points("temperature"),band:e.band("temp_day")},{label:t.humidity,unit:"%",color:A.s3,points:e.points("humidity"),band:e.band("rh"),decimals:0},{label:t.vpd,unit:"kPa",color:A.s5,points:e.points("vpd"),band:e.band("vpd"),decimals:2}],[i,a]=ut(s,24),l=e.num("temperature"),o=e.num("humidity"),d=Date.now(),c=e.num("co2"),h=Array.isArray(r.co2)?[r.co2[0],r.co2[1]]:null,m=e.grow.co2_enriched===!0;return u`
    ${Sr(e)}
    <section class="readings wide four">
      ${e.reading({key:"temperature",label:t.temperature,value:l,unit:"\xB0C",band:e.climateBand("temp")})}
      ${e.reading({key:"humidity",label:t.humidity,value:o,unit:"%",decimals:0,band:e.climateBand("rh")})}
      ${ye(e)}
      ${e.reading({key:"lvpd",label:t.lvpd,value:e.num("lvpd"),unit:"kPa",decimals:2,sub:n.lvpd_note})}
      ${e.grow.sources?.sensor_co2?e.reading({key:"co2",label:"CO\u2082",value:c,unit:"ppm",decimals:0,band:m?h:null,status:ct(e,"co2_status"),sub:!m&&h?y(n.co2_note,{lo:e.number(h[0],0),hi:e.number(h[1],0)}):void 0,missing:c===null?{title:n.sensor_silent}:null}):p}
      ${ve(e)}
      ${e.reading({key:"brightness_pct",label:t.brightness,value:e.num("brightness_pct"),unit:"%",decimals:0,sub:e.grow.brightness_target!=null?`${t.target} ${e.grow.brightness_target} %`:void 0})}
      ${e.reading({key:"transpiration_rate",label:n.chart_transp.split(",")[0],value:e.num("transpiration_rate"),decimals:0,sub:n.per_pot,missing:e.num("transpiration_rate")!==null?null:e.silent("weight")?e.absent("weight"):{title:n.missing_calibration,hint:n.missing_calibration_hint,tab:"settings"}})}
    </section>
    <div class="cols wide"><div class="col">
    <section class="card">
      <h2>${n.vpd_map}</h2>
      <pg-vpd-map .band=${e.band("vpd")} .tempBand=${e.climateBand("temp")} .trail=${Tr(e)} .lang=${e.lang}
        .current=${l!==null&&o!==null?{t:l,rh:o}:null}
        .labels=${{zone:n.vpd_zone,humid:n.too_humid,dry:n.too_dry,now:n.now,trail:n.vpd_trail}}></pg-vpd-map>
    </section>
    <section class="card">
      <h2>${n.chart_dli}</h2>
      ${Cr(e)}
    </section>
    </div><div class="col">
    <section class="card">
      <h2>${n.chart_climate}</h2>
      <pg-chart .series=${s} .start=${i} .end=${a} .lang=${e.lang} target=${t.target} no-data=${n.missing_history}></pg-chart>
    </section>
    <section class="card">
      <h2>${n.chart_transp}</h2>
      <pg-plot .series=${[{label:n.chart_transp.split(",")[0],color:A.s3,points:e.points("transpiration_rate"),kind:"step"}]}
        .start=${d-24*3600*1e3} .end=${d} .height=${170} unit="g/h" .decimals=${0} .lang=${e.lang}
        no-data=${e.has("transpiration_rate")?n.missing_history:n.missing_sensor}></pg-plot>
    </section>
    </div></div>`}var gn=86400*1e3,Kt={seedling:"#b2dfdb",clone:"#90caf9",veg:"#81c784",stretch:"#fff176",bulk:"#ffb74d",ripen:"#e57373",drying:"#a1887f"};function Ar(e,t){return t===1?e.t.one_day:`${e.number(t,0)} ${e.t.days}`}function zt(e){return new Date(`${e}T00:00:00`).getTime()}function Er(e){let t=e.grow.phase_timeline??[];if(!t.length)return p;let n=e.grow.start_date&&e.grow.start_date<t[0].date?e.grow.start_date:t[0].date,r=zt(n),s=Math.max(Date.now(),r+gn),i=s-r,a=[];zt(t[0].date)>r&&a.push({phase:null,from:r,to:zt(t[0].date)}),t.forEach((o,d)=>{let c=d+1<t.length?zt(t[d+1].date):s;a.push({phase:o.phase,from:zt(o.date),to:c})});let l=o=>Math.max(1,Math.round(o/gn));return u`
    <div class="timeline">
      ${a.map(o=>u`<div class="seg" title=${o.phase?e.t.phases[o.phase]??o.phase:"?"}
        style="flex:${(o.to-o.from)/i};background:${o.phase?Kt[o.phase]??"#bdbdbd":"var(--divider-color)"}"></div>`)}
    </div>
    <ul class="list">
      ${a.filter(o=>o.phase).map(o=>u`<li>
        <span class="swatch" style="background:${Kt[o.phase]??"#bdbdbd"}"></span>
        <span class="grow">${e.t.phases[o.phase]??o.phase}</span>
        <span>${e.t.since} ${e.date(new Date(o.from).toISOString())}</span>
        <span>${Ar(e,l(o.to-o.from))}</span></li>`)}
    </ul>`}function Pr(e){let t=e.state("next_training_event");if(!t||t.state==="unknown"||t.state==="unavailable")return p;let n=t.attributes.in_days,r=n==null?"":n<=0?e.t.today:n===1?e.t.ui.tomorrow:y(e.t.in_days,{n});return e.tile("next_training_event",e.t.ui.next_training,{value:e.t.training[t.state]??t.state,sub:r})}function zr(e,t){let n=t.key?e.t.events[t.key]:void 0;if(!n)return t.text;let r=e.t,s=t.params??{},i=d=>r.phases[d]??(d==="auto"?r.ui.climate_mode_auto:r.climate_states[d])??String(d??""),a=(d,c)=>typeof d=="number"?e.number(d,c,c===2):"\u2013",l=[["CalMag",s.calmag_ml],["Micro",s.micro_ml],["Bloom",s.bloom_ml]].filter(([,d])=>d).map(([d,c])=>`${d} ${a(c,1)}`).join(" \xB7 "),o=[t.key==="runoff"&&s.volume_ml?`${a(s.volume_ml,0)} mL`:"",t.key==="tank_fill"&&l?`${l} mL`:"",t.key==="runoff"&&!s.fresh?r.ui.aged:"",s.note??""].filter(Boolean).join(", ");return y(n,{from:i(s.from),to:i(s.to),shots:s.shots??"",ml:s.ml??"",pot:s.pot??"",g:a(s.g,0),min:a(s.min,0),status:r.flush_states[s.status]??s.status??"",plant:e.plant(s.pot,s.name),l:a(s.volume_l,1),ec:a(s.ec,2),ph:a(s.ph,2)})+(o?` (${o})`:"")}function Dr(e,t){if(!t)return"";let n=[];return t.phase&&n.push(e.t.phases[t.phase]??String(t.phase)),t.day_total!=null&&n.push(`${e.t.day} ${t.day_total}`),typeof t.temp=="number"&&n.push(`${e.number(t.temp,1)} \xB0C`),typeof t.humidity=="number"&&n.push(`${e.number(t.humidity,0)} %`),typeof t.vpd=="number"&&n.push(`VPD ${e.number(t.vpd,2)}`),typeof t.dryback_pct=="number"&&n.push(`${e.t.dryback} ${e.number(t.dryback_pct,1)} %`),n.join(" \xB7 ")}function Mr(e){let t=e.state("diary_count")?.attributes.entries??[];return t.length?u`<div class="diary">
    ${t.map(n=>u`<div class="entry">
      ${n.thumb?u`<img src=${n.thumb} alt="" loading="lazy">`:p}
      <div>
        <div class="edate">${e.date(n.date)}</div>
        ${n.comment?u`<div>${n.comment}</div>`:p}
        ${(n.events??[]).map(r=>u`<div class="ev"><span>${r.ts?.slice(11,16)??""}</span><span>${zr(e,r)}</span></div>`)}
        <div class="muted small">${Dr(e,n.snapshot)}</div>
      </div>
    </div>`)}
  </div>`:u`<p class="muted">${e.t.no_entries}</p>`}function _n(e){let t=e.t,n=st(async r=>{let s=U(r);return!s.comment&&!s.image?!1:e.service("add_diary_entry",{comment:s.comment??"",image:s.image??""})});return u`
    <div class="card">
      <h2>${t.phase_timeline}</h2>
      ${Er(e)}
      <div class="tiles two">
        ${Pr(e)}
        ${e.num("flower_day")!==null?e.tile("flower_day",e.t.flower_day,{value:e.number(e.num("flower_day"),0)}):p}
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
      ${Mr(e)}
    </div>`}function Dt(e,t,n){let r=e.mix_items[t.key];if(!r)return t.text;let s=Object.fromEntries(Object.entries(t.params??{}).map(([i,a])=>[i,typeof a=="number"?a.toLocaleString(n,{maximumFractionDigits:2}):a]));return y(r,s)}var qt=class extends R{constructor(){super(...arguments);this.entryId="";this.lang="en";this.initial=null;this._result=null;this._busy=!1;this._error=""}createRenderRoot(){return this}_n(n,r=1){return n==null?"\u2013":n.toLocaleString(this.lang,{maximumFractionDigits:r,minimumFractionDigits:r>1?r:0})}async _calc(n){n.preventDefault();let r=n.target,s=(new FormData(r).get("volume_l")??"").toString().replace(",","."),i=parseFloat(s);if(!(!isFinite(i)||i<=0)){this._busy=!0,this._error="";try{let a=await this.hass.callWS({type:"call_service",domain:"precision_grow",service:"calculate_mix",service_data:{entry_id:this.entryId,volume_l:i},return_response:!0});this._result=a.response}catch(a){this._error=a?.message??String(a)}finally{this._busy=!1}}}render(){let n=this.t,r=this._result??this.initial;if(!r)return u`<p class="muted">${n.no_data}</p>`;let s=r.target_reason?n.mix_reasons[r.target_reason]??r.target_reason:"";return u`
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
          <span class="tsub">${y(n.mix_estimate,{v:this._n(r.ec_per_mlpl,2)})}</span></div>
      </div>
      ${r.warnings.map(i=>u`<div class="alert warning">${Dt(n,i,this.lang)}</div>`)}
      <h3>${n.mix_order}</h3>
      <ol>${r.order.map(i=>u`<li>${Dt(n,i,this.lang)}</li>`)}</ol>
      ${r.notes.map(i=>u`<p class="muted">${Dt(n,i,this.lang)}</p>`)}`}};qt.properties={hass:{attribute:!1},t:{attribute:!1},entryId:{type:String,attribute:"entry-id"},initial:{attribute:!1},lang:{type:String},_result:{state:!0},_busy:{state:!0},_error:{state:!0}};customElements.get("pg-mix-calculator")||customElements.define("pg-mix-calculator",qt);var bn={ec:168,ph:168},Rr={running:"warning",wait_pump:"warning",wait_tank:"warning",complete:"optimal",saucer_full:"warning",locked:"critical",lights_off:"warning",max_shots:"warning"};function Lr(e){let t=e.t,n=e.state("mix_micro_ml");if(!n)return p;let r=n.attributes,s=e.state("mix_target_ec"),i=e.state("mix_expected_ec"),a=o=>e.num(o)??0,l=r.stage?{stage:r.stage,volume_l:r.volume_l,volume_source:r.volume_source,target_ec:a("mix_target_ec"),target_reason:s?.attributes.reason,expected_ec:a("mix_expected_ec"),dose_pct:r.dose_pct,micro_ml:a("mix_micro_ml"),bloom_ml:a("mix_bloom_ml"),calmag_ml:a("mix_calmag_ml"),ec_per_mlpl:i?.attributes.ec_per_mlpl,order:r.order??[],warnings:r.warnings??[],notes:r.notes??[]}:null;return u`<div class="card">
    <h2>${t.mix_title}</h2>
    <pg-mix-calculator .hass=${e.hass} .t=${t} entry-id=${e.grow.entry_id} lang=${e.lang}
      .initial=${l}></pg-mix-calculator>
    <h3>${t.mix_water}</h3>
    <div class="fields">
      ${D(e,"tap_water_ec",t.tap_ec)}
      ${D(e,"tap_hardness_dh",t.tap_hardness,{hint:t.tap_hardness_hint})}
      ${D(e,"final_flush_days",t.final_flush_days)}
    </div>
  </div>`}function Nr(e){let t=e.t,n=e.state("flush_status");if(!n)return p;let r=n.attributes,s=!!r.active,i=dt(e),a=r.recipe??{},l=e.state("flush_recommended")?.state==="on",o=e.state("flush_recommended")?.attributes.reason,d=r.runoff_ml??[];return u`<div class="card">
    <h2>${t.flush_title}</h2>
    ${l?u`<div class="alert critical">${t.flush_recommended}: ${t.flush_reasons[o]??o}</div>`:p}
    <div class="tiles">
      ${e.tile("flush_status",t.flush_status,{value:t.flush_states[n.state]??n.state,status:Rr[n.state]})}
      ${s||d.length?u`<div class="tile static"><span class="tlabel">${t.flush_runoff}</span>
        <span class="tval small">${d.map(c=>e.number(c??0,0)).join(" / ")} mL</span>
        <span class="tsub">${y(t.flush_applied,{ml:e.number(r.applied_ml??0,0),of:e.number(r.target_ml??0,0)})} · ${r.shots??0} ${t.flush_shots}</span></div>`:p}
    </div>
    ${s||i?p:u`<div class="fields">${D(e,"flush_volume_ml",t.flush_volume,{hint:a.recommended_ml?y(t.flush_volume_hint,{ml:e.number(a.recommended_ml,0),p:a.runoff_target_pct}):void 0})}</div>`}
    ${i?p:u`<div class="actions">
      ${s?C(e,"stop_flush",t.flush_stop):C(e,"start_flush",t.flush_start)}
    </div>`}
    ${a.target_ec!=null?u`
      <h3>${t.flush_recipe}</h3>
      <div class="kv">
        <span>${t.target_ec}</span><b>${e.number(a.target_ec,2,!0)} mS/cm (${t.feed} ${a.feed_ec!=null?e.number(a.feed_ec,2,!0):"\u2013"} − ${e.number(.5,1)})</b>
        <span>pH</span><b>${a.ph_band?`${e.number(a.ph_band[0],1,!0)}\u2013${e.number(a.ph_band[1],1,!0)}`:"\u2013"}</b>
        ${a.mix?u`<span>${t.flush_need}</span>
          <b>${y(t.flush_need_value,{l:e.number(a.mix.volume_l,1),n:e.grow.runoff_slots?.length??1})}</b>
          <span>${t.flush_mix}</span>
          <b>CalMag ${e.number(a.mix.calmag_ml)} · Micro ${e.number(a.mix.micro_ml)} · Bloom ${e.number(a.mix.bloom_ml)} mL</b>`:p}
      </div>
      ${(a.notes??[]).filter(c=>c.key!=="flush_ph").map(c=>u`<p class="muted">${Dt(t,c,e.lang)}</p>`)}`:p}
  </div>`}function yn(e){let t=e.t,n=[{label:t.ec,unit:"mS/cm",color:A.s1,points:e.points("ec"),decimals:2},{label:t.ph,unit:"",color:A.s2,points:e.points("ph"),decimals:2}],[r,s]=ut(n,168),i=e.num("mix_target_ec"),a=(e.state("mix_micro_ml")?.attributes.order??[]).find(l=>l.key==="adjust_ph")?.params;return u`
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

    ${Nr(e)}
    </div><div class="col">
    ${Lr(e)}
    </div></div>`}var vn={energy_cost_eur:720};function wn(e){return`${e.t.ui.no_power}. ${e.t.ui.no_power_hint}`}function Hr(e){let t=e.state("energy_total_kwh")?.attributes??{},n=Object.entries(t).filter(([s,i])=>s.includes(".")&&typeof i=="number").map(([s,i])=>({id:s,name:e.hass.states[s]?.attributes.friendly_name??s,kwh:i})).sort((s,i)=>i.kwh-s.kwh);if(!n.length)return u`<p class="empty">${e.grow.power_mapped?e.t.no_data:wn(e)}</p>`;let r=n[0].kwh||1;return u`<div class="bars">
    ${n.map(s=>u`
      <button class="bar" @click=${()=>e.moreInfo(s.id)}>
        <span class="bname">${s.name}</span>
        <span class="btrack"><span style="width:${s.kwh/r*100}%"></span></span>
        <span class="bval">${e.number(s.kwh,2)} kWh</span>
      </button>`)}
  </div>`}function Br(e){let t=e.state("extra_costs_total")?.attributes.entries??[];return t.length?u`<h3>${e.t.recent_costs}</h3>
    <ul class="list">
      ${[...t].reverse().slice(0,8).map(n=>u`
        <li><span>${e.date(n.date)}</span><span class="grow">${n.note||"\u2013"}</span>
          <span>${e.money(n.amount)}</span></li>`)}
    </ul>`:p}function Fr(e){let t=e.state("cost_per_gram")?.attributes??{};return t.dry_g==null?p:u`<div class="tiles">
    <div class="tile static"><span class="tlabel">${e.t.wet_g}</span><span class="tval">${e.number(t.wet_g,0)} g</span></div>
    <div class="tile static"><span class="tlabel">${e.t.dry_g}</span><span class="tval">${e.number(t.dry_g,0)} g</span></div>
    ${t.drying_loss_pct!=null?u`<div class="tile static"><span class="tlabel">${e.t.drying_loss}</span>
      <span class="tval">${e.number(t.drying_loss_pct,1)} %</span></div>`:p}
  </div>`}function $n(e){let t=e.t,n=[{label:t.cost_total,unit:"\u20AC",color:A.s4,points:e.points("energy_cost_eur"),decimals:2}],[r,s]=ut(n,720),i=st(async c=>{let h=U(c),m=B(h.amount);return m===void 0?!1:e.service("add_extra_cost",{amount:m,note:h.note??""})}),a=st(async c=>{let h=U(c),m=B(h.wet_g),g=B(h.dry_g);return m===void 0||g===void 0?!1:e.service("set_harvest",{wet_g:m,dry_g:g,extra_cost:B(h.extra_cost)??0})}),l=e.grow.power_mapped!==!1||(e.num("energy_total_kwh")??0)>0,o=(c,h)=>e.reading({key:c,label:h,text:e.num(c)===null?void 0:e.money(e.num(c))}),d=c=>e.reading({key:c,label:t.kwh_total,value:e.num(c),unit:"kWh",decimals:2});return u`
    <div class="cols wide"><div class="col">
    <div class="card">
      <h2>${t.ui.costs}</h2>
      ${l?u`
        <h3>${t.cost_group_today}</h3>
        <div class="readings">
          ${d("energy_today_kwh")}
          ${o("energy_today_cost_eur",t.energy_cost)}
        </div>
        <h3>${t.cost_group_total}</h3>
        <div class="readings">
          ${d("energy_total_kwh")}
          ${e.reading({key:"energy_cost_eur",label:t.energy_cost,text:e.num("energy_cost_eur")===null?void 0:e.money(e.num("energy_cost_eur")),sub:e.num("daily_cost_eur")===null?void 0:y(t.cost_avg,{v:e.money(e.num("daily_cost_eur"))})})}
        </div>`:p}
      <h3>${t.cost_group_other}</h3>
      <div class="readings">
        ${o("extra_costs_total",t.extras)}
        ${e.num("cost_per_gram")===null?e.reading({label:t.cost_per_gram,missing:{title:t.ui.after_harvest}}):o("cost_per_gram",t.cost_per_gram)}
      </div>
      ${l?u`<h3>${t.chart_cost}</h3>
        <pg-chart .series=${n} .start=${r} .end=${s} .lang=${e.lang} no-data=${t.no_data}></pg-chart>`:u`<p class="empty">${wn(e)}</p>`}
    </div>

    <div class="card">
      <h2>${t.log_cost}</h2>
      <form @submit=${i}>
        <label>${t.amount}<input name="amount" inputmode="decimal" required pattern="-?[0-9]+([.,][0-9]+)?"></label>
        <label class="wide">${t.note}<input name="note" maxlength="200"></label>
        <button type="submit">${t.save}</button>
      </form>
      ${Br(e)}
    </div>
    </div><div class="col">
    ${l?u`<div class="card">
      <h2>${t.kwh_per_device}</h2>
      ${Hr(e)}
    </div>`:p}

    <div class="card">
      <h2>${t.harvest}</h2>
      ${Fr(e)}
      <form @submit=${a}>
        <label>${t.wet_g}<input name="wet_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.dry_g}<input name="dry_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.extra_cost}<input name="extra_cost" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
        <button type="submit">${t.save}</button>
      </form>
    </div>
    </div></div>`}var xn=vn;function kn(e){let t=e.t.ui;return u`${$n(e)}
    <p class="note wide">${t.report_soon}</p>`}var Tn={ec:336,ph:336,substrate_ec_estimate:336},Sn=24*3600*1e3;function Cn(e){let t=Date.now(),n=e.grow.history?.runoff_log??[],r=n.length?Date.parse(n[0].ts):t;return[Math.min(t-14*Sn,r-Sn/2),t]}function An(e,t,n){let r=(e.grow.history?.tank_log??[]).filter(s=>s[t]!=null);if(r.length){let s=r.map(i=>[Date.parse(i.ts),i[t]]);return s.push([Date.now(),s[s.length-1][1]]),{label:n,color:A.s1,points:s,kind:"step"}}return{label:n,color:A.s1,points:e.points(t),kind:"step"}}function En(e,t){let n=e.grow.history?.runoff_log??[],r=new Map;for(let s of n){if(s[t]==null)continue;let i=r.get(s.pot)??{name:e.plant(s.pot,s.pot_name),pts:[]};i.pts.push([Date.parse(s.ts),s[t]]),r.set(s.pot,i)}return[...r.entries()].sort((s,i)=>s[0]-i[0]).map(([s,i])=>({label:y(e.t.ui.runoff_pot,{pot:i.name}),color:le[(s-1)%le.length],points:i.pts,kind:"dots"}))}function Or(e){let t=e.t.ui,[n,r]=Cn(e),s=En(e,"runoff_ec");if(!s.length)return u`<p class="empty">${t.missing_runoff_chart}</p>`;let i=[An(e,"ec",t.feed_ec),...s,{label:t.substrate_est,color:A.s6,points:e.points("substrate_ec_estimate"),kind:"step",dashed:!0}],a=(e.grow.history?.tank_log??[]).filter(d=>d.ec!=null),l=[];a.forEach((d,c)=>{let h=_e(e,d.ec),m=c+1<a.length?Date.parse(a[c+1].ts):r;h&&m>n&&l.push([Math.max(n,Date.parse(d.ts)),...h],[m,...h])});let o=l.length?[{label:t.runoff_ec_target,points:l}]:[];return u`<pg-plot .series=${i} .areas=${o} .start=${n} .end=${r} days
    .height=${220} unit="mS/cm" .decimals=${2} .lang=${e.lang}></pg-plot>`}function Ir(e){let t=e.t.ui,[n,r]=Cn(e),s=En(e,"runoff_ph");if(!s.length)return u`<p class="empty">${t.missing_runoff_chart}</p>`;let i=e.state("runoff_ph_delta")?.attributes.runoff_ph_target,a=Array.isArray(i)?[{label:e.t.target,points:[[n,i[0],i[1]],[r,i[0],i[1]]]}]:[];return u`<pg-plot .series=${[An(e,"ph",t.feed_ph),...s]} .areas=${a}
    .start=${n} .end=${r} days .height=${200} unit="" .decimals=${2} .lang=${e.lang}></pg-plot>`}function Wr(e){let t=e.t.ui,n=new Map;for(let o of e.grow.history?.runoff_log??[])o.runoff_ec!=null&&n.set(o.pot,o);if(!n.size)return u`<p class="empty">${t.missing_runoff_log}. ${t.todo_runoff_why}</p>`;let r=[...n.values()].sort((o,d)=>o.pot-d.pot),s=e.state("ec_ratio")?.attributes.target_band,i=e.state("runoff_ph_delta")?.attributes.runoff_ph_target,a=Gt(e),l=(o,d,c,h="",m=!1)=>{let g=et(o==null?o:Number(o.toFixed(2)),c??null),v=g==="above"?t.above:g==="below"?t.below:"";return u`<td class=${v?"off":""}>${o==null?"\u2013":`${m&&o>0?"+":""}${e.number(o,d,!0)}${h}`}
      ${v?u`<small>${v}</small>`:p}</td>`};return u`<table class="tbl">
    <thead><tr><th>${t.plant}</th><th>${t.measured_on}</th><th>EC</th><th>${a?t.above_feed:t.times_feed}</th><th>pH</th><th>mL</th></tr></thead>
    <tbody>${r.map(o=>u`<tr>
      <td>${e.plant(o.pot,o.pot_name)}</td>
      <td>${e.shortDate(o.ts)}${o.fresh?p:u`<small>${t.aged}</small>`}</td>
      ${l(o.runoff_ec,2,void 0)}
      ${a?l(o.input_ec?o.runoff_ec-o.input_ec:null,2,a,"",!0):l(o.ec_ratio,1,s," \xD7")}
      ${l(o.runoff_ph,2,i)}
      <td>${o.volume_ml==null?"\u2013":e.number(o.volume_ml,0)}</td></tr>`)}</tbody>
  </table>
  ${(a||s)&&i?u`<p class="muted">${y(a?t.runoff_targets_offset:t.runoff_targets,{lo:a?e.number(a[0],1,!0):"",hi:a?e.number(a[1],1,!0):"",r:s?`${e.number(s[0],1,!0)}\u2013${e.number(s[1],1,!0)}`:"",p:`${e.number(i[0],1,!0)}\u2013${e.number(i[1],1,!0)}`})}</p>`:p}`}var Vr="[0-9]+([.,][0-9]+)?";function Ur(e){let t=e.t,n=t.ui,r=e.grow.runoff_slots?.length?e.grow.runoff_slots:(e.grow.pots??[]).map(d=>({index:d.index,name:d.name})),s=r.length?r:[{index:1,name:""}],i=(d,c)=>d.querySelector(`input[name="${c}"]`),a=d=>{let c=d.currentTarget;s.forEach((h,m)=>{let g=["ec","ph","ml"].map($=>i(c,`${$}_${h.index}`)),v=g.some($=>$.value.trim()!==""),_=s.every($=>["ec","ph","ml"].every(k=>i(c,`${k}_${$.index}`).value.trim()===""));g[0].required=g[1].required=v||_&&m===0})},l=st(async d=>{let c=U(d),h=i(d,"fresh").checked,m=0;for(let g of s){let v=B(c[`ec_${g.index}`]),_=B(c[`ph_${g.index}`]);if(v===void 0||_===void 0)continue;let $={runoff_ec:v,runoff_ph:_,note:c.note??"",pot:g.index,fresh:h},k=B(c[`ml_${g.index}`]);if(k!==void 0&&($.volume_ml=k),!await e.service("log_runoff",$))return!1;for(let P of["ec","ph","ml"])i(d,`${P}_${g.index}`).value="";m++}return m>0}),o=(d,c,h,m=!1)=>u`<td>
    <input name="${c}_${d.index}" inputmode="decimal" pattern=${Vr} ?required=${m}
      aria-label="${e.plant(d.index,d.name)}: ${h}"></td>`;return u`<form class="runoff" @submit=${l} @input=${a}>
    <table class="tbl inputs">
      <thead><tr><th>${n.plant}</th><th>EC (mS/cm)</th><th>pH</th><th>${n.volume_optional}</th></tr></thead>
      <tbody>${s.map((d,c)=>u`<tr><td>${e.plant(d.index,d.name)}</td>
        ${o(d,"ec",t.runoff_ec,c===0)}${o(d,"ph",t.runoff_ph,c===0)}${o(d,"ml",t.volume_ml)}</tr>`)}</tbody>
    </table>
    <label class="check wide"><input type="checkbox" name="fresh" value="1"> ${n.fresh}</label>
    <label class="wide">${t.note}<input name="note" maxlength="200"></label>
    <button type="submit">${t.save}</button>
  </form>
  <p class="muted">${n.runoff_form_hint}</p>`}function Pn(e){let t=e.t,n=t.ui,r=e.state("ec_ratio")?.attributes.target_band,s=e.state("steering_bias")?.state,i=e.state("rootzone_recommendation")?.state,a=e.num("days_without_runoff"),l=e.num("ec_ratio"),o=Gt(e),d=e.state("ec_ratio")?.attributes.delta??null;return u`
    <section class="readings wide">
      ${be(e)}
      ${o?e.reading({key:"ec_ratio",label:n.ec_delta,value:d,decimals:2,unit:"mS/cm",signed:!0,band:o,sub:n.ec_delta_sub,missing:d===null?{title:n.missing_runoff_log,hint:n.missing_runoff_log_hint}:null}):e.reading({key:"ec_ratio",label:n.ec_ratio,value:l,decimals:2,unit:"",band:Array.isArray(r)?[r[0],r[1]]:null,missing:l===null?{title:n.missing_runoff_log,hint:n.missing_runoff_log_hint}:null})}
      ${e.reading({key:"runoff_ph_delta",label:n.ph_delta,value:e.num("runoff_ph_delta"),decimals:2,unit:"",sub:n.ph_delta_sub,signed:!0,status:e.state("runoff_ph_status")?.state==="too_wet"?"warning":void 0,missing:e.num("runoff_ph_delta")===null?{title:n.missing_runoff_log,hint:n.missing_runoff_log_hint}:null})}
      ${e.reading({key:"days_without_runoff",label:n.days_no_runoff,value:a,decimals:0,unit:"",sub:n.days_no_runoff_sub,status:a!==null&&a>=2?"warning":void 0})}
      ${e.reading({key:"steering_bias",label:n.bias,text:s?s==="neutral"?n.neutral:t.modes[s]??s:void 0})}
      ${e.reading({key:"rootzone_recommendation",label:n.rz_rec,text:i?n.rz_recs[i]??i:void 0,status:i==="flush"||i==="root_zone_wet"?"warning":void 0})}
    </section>
    <section class="card" id="log-runoff">
      <h2>${t.log_runoff}</h2>
      ${Ur(e)}
    </section>
    <section class="card">
      <h2>${t.last_runoff}</h2>
      ${Wr(e)}
    </section>
    <section class="card wide">
      <h2>${n.chart_ec}</h2>
      ${Or(e)}
    </section>
    <section class="card wide">
      <h2>${n.chart_ph}</h2>
      ${Ir(e)}
    </section>`}var zn=e=>(...t)=>({_$litDirective$:e,values:t}),Yt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,n,r){this._$Ct=t,this._$AM=n,this._$Ci=r}_$AS(t,n){return this.update(t,n)}update(t,n){return this.render(...n)}};var{I:qi}=Ve;var jr={},Dn=(e,t=jr)=>e._$AH=t;var Mn=zn(class extends Yt{constructor(){super(...arguments),this.key=p}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(Dn(e),this.key=t),n}});var Zr=["seedling","clone","veg"];function $e(e,t,n=0){let r=e.grow.sources?.[t],s=r?e.hass.states[r]:void 0;if(!s)return"\u2013";let i=parseFloat(s.state);if(!isFinite(i))return s.state;let a=s.attributes.unit_of_measurement??"";return`${e.number(i,n)} ${a}`.trim()}function Rn(e,t,n,r=0){let s=e.grow.calibration?.[t];return s==null?"\u2013":`${e.number(s,r)} ${n}`}function Gr(e){let t=e.t;return u`<div class="card">
    <h2>${t.settings_light}</h2>
    <div class="fields">
      ${Ke(e,"lights_on",t.lights_on)}
      ${D(e,"photoperiod_hours",t.photoperiod)}
      ${D(e,"flower_photoperiod",t.flower_photoperiod)}
    </div>
    ${e.grow.sources?.sensor_ppfd?u`<p class="muted">${t.ui.par_mapped}</p>`:u`
    <h3>${t.ppfd_calibration}</h3>
    <p class="muted">${t.ppfd_hint}</p>
    <div class="fields">
      ${D(e,"ppfd_at_full",t.ppfd_at_full)}
      ${D(e,"ppfd_ref_distance",t.ppfd_ref_distance)}
      ${D(e,"light_distance",t.light_distance)}
      ${D(e,"ppfd_manual",t.ppfd_manual,{hint:t.ui.zero_off})}
    </div>`}
  </div>`}function Kr(e){let t=e.t,n=e.state("flower_switch_due")?.state==="on";return u`<div class="card">
    <h2>${t.settings_phase}</h2>
    ${qe(e,"phase_select",t.phase_now,t.phases,t.confirm_phase)}
    <div class="actions">${C(e,"advance_phase",t.advance_phase,t.confirm_advance)}</div>
    ${Zr.includes(e.grow.phase)?u`<h3>${t.flower_switch}</h3>
    ${n?u`<div class="alert info">${t.flower_switch_due}</div>`:p}
    <div class="actions">
      ${C(e,"confirm_flower",t.confirm_flower,t.confirm_flower_q)}
      ${C(e,"postpone_flower",t.postpone_flower)}
    </div>
    <div class="fields">${D(e,"flower_postpone_days",t.postpone_days)}</div>`:p}
  </div>`}var mt=0;function qr(e){let t=e.t,n=t.ui,r=e.grow.pots??[];if(!r.length)return p;mt>=r.length&&(mt=0);let s=r[mt],i=G(e,s.raw_weight),a=(s.coco_g??0)+(s.perlite_g??0)>0,l=s.fc_measured===!0,o=e.state("auto_full")?.state==="on",d=m=>()=>e.service("calibrate_pot",{pot:s.index,step:m}),c=async m=>{m.preventDefault();let g=U(m.target),v=B(g.coco_g);v!==void 0&&await e.service("set_substrate",{pot:s.index,coco_g:v,perlite_g:B(g.perlite_g)??0})},h="[0-9]+([.,][0-9]+)?";return u`
    ${r.length>1?u`<div class="potsel cal" role="tablist" aria-label=${t.cal_pot}>
      ${r.map((m,g)=>u`<button role="tab" aria-selected=${g===mt} class=${g===mt?"on":""}
        @click=${()=>{mt=g,e.refresh()}}>${m.name}
        <small>${y(n.cal_summary,{fc:G(e,m.field_capacity),dry:G(e,m.dry_weight)})}</small></button>`)}
    </div>`:u`<p class="muted">${y(n.cal_summary,{fc:G(e,s.field_capacity),dry:G(e,s.dry_weight)})}</p>`}
    <p class="muted">${y(n.cal_now,{w:i})}</p>
    ${Mn(s.index,u`<ol class="steps">
      <li class=${s.empty_g!=null?"done":""}>
        <span class="stitle">${n.cal_empty_title}</span>
        <p class="muted">${n.cal_empty_hint}</p>
        <span class="state">${s.empty_g!=null?y(n.cal_stored,{v:G(e,s.empty_g)}):n.cal_open}</span>
        <div class="actions"><pg-confirm-button label=${n.empty_pot} confirm-label=${y(n.cal_empty_q,{pot:s.name,w:i})}
          @confirmed=${d("empty")}></pg-confirm-button></div>
      </li>
      <li class=${s.substrate_g?"done":""}>
        <span class="stitle">${n.cal_substrate_title}</span>
        <p class="muted">${n.cal_substrate_hint}</p>
        <span class="state">${s.substrate_g?y(a?n.cal_stored:n.cal_stored_all,{v:G(e,s.substrate_g)}):n.cal_open}</span>
        <form @submit=${c}>
          <label>${n.coco}<input name="coco_g" inputmode="decimal" required pattern=${h} value=${s.coco_g??""}></label>
          <label>${n.perlite}<input name="perlite_g" inputmode="decimal" pattern=${h} value=${s.perlite_g??""}></label>
          <button type="submit">${t.save}</button>
        </form>
      </li>
      <li class=${l?"done":""}>
        <span class="stitle">${n.cal_full_title}</span>
        <p class="muted">${n.cal_full_hint}</p>
        <span class="state">${l?y(n.cal_stored,{v:G(e,s.field_capacity)}):o&&s.dry_weight!=null?n.fc_learned:n.cal_open}</span>
        <div class="actions"><pg-confirm-button label=${t.save_fc} confirm-label=${y(n.cal_full_q,{pot:s.name,w:i})}
          @confirmed=${d("full")}></pg-confirm-button></div>
      </li>
    </ol>`)}`}function G(e,t){return t==null?"\u2013":`${e.number(t,0)} g`}function Yr(e){let t=e.t.ui,n=e.num("runoff_bucket");return u`<div class="inline">
      ${D(e,"runoff_bucket_l",t.bucket_size)}
      ${n===null?p:u`<span class="state">${y(t.bucket_level,{p:e.number(n,0),l:e.number(e.state("runoff_bucket")?.attributes.liters??0,1)})}</span>
        ${C(e,"bucket_emptied",t.bucket_emptied)}`}
    </div>
    <p class="muted">${t.bucket_size_hint}</p>`}function Xr(e){let t=e.t,n=!!e.grow.sources?.sensor_reservoir,r=!!e.grow.sources?.sensor_weight;return u`<div class="card">
    <h2>${t.settings_calibration}</h2>
    ${n?u`
      <h3>${t.cal_reservoir}</h3>
      <p class="muted">${t.cal_res_hint}</p>
      <div class="kv">
        <span>${t.measured_now}</span><b>${$e(e,"sensor_reservoir")}</b>
        <span>${t.res_empty} ${t.stored}</span><b>${Rn(e,"res_dist_empty","mm")}</b>
        <span>${t.res_full} ${t.stored}</span><b>${Rn(e,"res_dist_full","mm")}</b>
      </div>
      <div class="actions">
        ${C(e,"cal_res_empty",t.save_empty,`${t.res_empty}: ${$e(e,"sensor_reservoir")}?`)}
        ${C(e,"cal_res_full",t.save_full,`${t.res_full}: ${$e(e,"sensor_reservoir")}?`)}
      </div>`:p}
    ${r?u`<h3>${t.cal_pot}</h3>${qr(e)}
      <h3>${t.ui.bucket}</h3>${Yr(e)}`:p}
    <h3>${t.lvpd}</h3>
    <div class="fields">${D(e,"leaf_offset",t.leaf_offset,{hint:t.leaf_hint})}</div>
  </div>`}function Jr(e){let t=e.t,n=t.ui,r=e.grow.safety_overrides??[],s=(i,a)=>D(e,i,a,{hint:r.includes(i)?n.limit_manual:n.limit_auto});return u`<div class="card">
    <h2>${t.irrigation}</h2>
    <div class="fields">
      ${D(e,"dripper_flow_ml_min",t.dripper_flow,{hint:t.dripper_flow_hint})}
    </div>
    <details>
      <summary>${n.expert_limits}</summary>
      <p class="muted">${t.safety_hint}</p>
      <div class="fields">
        ${s("max_shot_seconds",t.max_shot_seconds)}
        ${s("max_shots_per_day",t.max_shots_per_day)}
        ${s("max_daily_runtime_min",t.max_daily_runtime)}
        ${s("max_saturation_pct",t.max_saturation)}
      </div>
      ${r.length?u`<div class="actions"><button class="action primary"
        @click=${()=>e.service("reset_safety_limits",{})}>${n.limits_reset}</button></div>`:p}
    </details>
  </div>`}function Qr(e){let t=e.t;return u`<div class="card">
    <h2>${t.settings_grow}</h2>
    <div class="fields">
      ${D(e,"container_size_ml",t.container_size)}
      ${D(e,"tank_volume_l",t.tank_volume)}
      ${D(e,"power_price",t.power_price)}
    </div>
  </div>`}function ts(e){let t=e.t,n=!!e.grow.sources?.device_pump,r=e.state("test_status");return u`<div class="card">
    <h2>${t.settings_tools}</h2>
    ${r&&r.state!=="unknown"?u`<div class="kv">
      <span>${t.test_result}</span><b>${t.test_states[r.state]??r.state}</b></div>`:p}
    <div class="actions">
      ${C(e,"test_setup",t.test_setup,t.confirm_test_setup)}
      ${C(e,"test_pump",t.test_pump,t.confirm_test_pump,!n)}
      ${n?p:u`<span class="muted">${t.no_pump}</span>`}
    </div>
    <div class="actions">
      ${C(e,"export_csv",t.export_csv)}
      ${C(e,"mute_alerts",t.mute_alerts)}
    </div>
    ${e.grow.sources?.sensor_weight||e.grow.sources?.sensor_vwc?u`<h3>${t.reset_dryback}</h3>
    <p class="muted">${t.ui.reset_dryback_hint}</p>
    <div class="actions">${C(e,"reset_dryback",t.reset_dryback,`${t.reset_dryback}?`)}</div>`:p}
    <div class="actions isolated">
      ${C(e,"archive_grow",t.archive_grow,t.confirm_archive)}
    </div>
  </div>`}function Ln(e){return u`<div class="cols wide">
    <div class="col">${Gr(e)}${Xr(e)}${Qr(e)}</div>
    <div class="col">${Kr(e)}${Jr(e)}${ts(e)}</div>
  </div>`}var es=300*1e3,Nn=3600*1e3,Hn=216,Bn="precision_grow_panel_grow",Fn="precision_grow_panel_tab",xe=["overview","irrigation","rootzone","climate","nutrients","log","reports","settings"],ns={overview:()=>on,irrigation:e=>un({grow:e}),rootzone:()=>Tn,climate:()=>mn,nutrients:()=>bn,log:()=>null,reports:()=>xn,settings:()=>null},rs={energy:"reports"};function ss(){let e=localStorage.getItem(Fn)??"",t=rs[e]??e;return xe.includes(t)?t:"overview"}var Mt=class extends R{constructor(){super();this.narrow=!1;this._grows=null;this._selected=localStorage.getItem(Bn);this._tab=ss();this._error=null;this._history={};this.addEventListener("pg-tab",n=>{let r=n.detail?.tab;xe.includes(r)&&(this._setTab(r),this.renderRoot.querySelector(".content")?.scrollIntoView?.({block:"start"}))})}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>this._refresh(),es)}disconnectedCallback(){super.disconnectedCallback(),this._timer&&window.clearInterval(this._timer)}firstUpdated(){this._refresh()}updated(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let n=this.renderRoot.querySelector(".tabs button.active");if(n&&n!==this._shownTab){this._shownTab=n;let r=n.parentElement;r.scrollLeft=n.offsetLeft-(r.clientWidth-n.offsetWidth)/2}}get _t(){return Ye(this.hass?.locale?.language??this.hass?.language)}get _grow(){if(this._grows?.length)return this._grows.find(n=>n.entry_id===this._selected)??this._grows[0]}async _refresh(){if(this.hass){try{let n=await this.hass.callWS({type:"precision_grow/grows"});this._grows=n.grows,this._error=null}catch(n){this._error=`${this._t.error}: ${n?.message??n}`;return}await this._loadHistory()}}async _loadHistory(){let n=this._grow,r=n?ns[this._tab](n):null;if(!n||!r)return;let s=new Map;for(let[a,l]of Object.entries(r)){let o=n.entities[a];o&&s.set(l,[...s.get(l)??[],o])}if(!s.size){this._history={};return}let i=Date.now();try{let a=await Promise.all([...s.entries()].map(async([l,o])=>{let d=await this.hass.callWS({type:"history/history_during_period",start_time:new Date(i-Math.min(l,Hn)*Nn).toISOString(),end_time:new Date(i).toISOString(),entity_ids:o,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});return l>Hn?this._withStatistics(d,o,i-l*Nn):d}));this._history=Object.assign({},...a)}catch{this._history={}}}async _withStatistics(n,r,s){let i={};try{i=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(s).toISOString(),statistic_ids:r,period:"hour",types:["mean","state"]})}catch{return n}let a={...n};for(let l of r){let o=n[l]??[],d=o.length?o[0].lu:1/0,c=(i[l]??[]).map(m=>({s:String(m.mean??m.state??""),lu:m.start/1e3})).filter(m=>m.s!==""&&m.lu<d),h=c.flatMap((m,g)=>g&&m.lu-c[g-1].lu>1.5*3600?[{s:"unavailable",lu:c[g-1].lu+3600},m]:[m]);a[l]=[...h,...o]}return a}reload(){this._refresh()}_select(n){this._selected=n.target.value,localStorage.setItem(Bn,this._selected),this._refresh()}_setTab(n){n!==this._tab&&(this._tab=n,localStorage.setItem(Fn,n),this._history={},this._refresh())}_toolbar(n){let r=this._t;return u`
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <div class="title">Precision Grow</div>
        ${this._grows&&this._grows.length>1?u`<select class="growsel" @change=${this._select} aria-label="Grow">
              ${this._grows.map(s=>u`<option value=${s.entry_id}
                ?selected=${s.entry_id===n?.entry_id}>${s.title}</option>`)}
            </select>`:n?u`<div class="growname">${n.title}</div>`:p}
      </div>
      ${n?u`<nav class="tabs" role="tablist">
        ${xe.map(s=>u`<button role="tab" aria-selected=${s===this._tab}
          class=${s===this._tab?"active":""} @click=${()=>this._setTab(s)}>${r.tabs[s]}</button>`)}
      </nav>`:p}`}_status(n){let r=this._t,s=r.ui,i=n.grow;if(dt(n))return u`${this._flushBanner(n)}${ue(n)?this._workBanner(n):p}`;if(ue(n))return this._workBanner(n);let a=n.num("week_in_phase"),l=n.num("day_in_phase"),o=n.num("day_total"),d=n.state("steering_mode")?.state,c=n.state("p_phase")?.state??i.history?.day?.phase??null,h=n.state("auto_irrigation"),m=n.state("irrigation_locked")?.state==="on",g=n.state("steering_status")?.state==="pot_off",v=n.state("alert_level"),_=v?.attributes.count??0,$=[a!==null?y(s.week,{n:a}):"",l!==null?y(s.day_n,{n:l}):""].filter(Boolean).join(", ");return u`<section class="status wide" style="--phase:${Kt[i.phase]??"var(--divider-color)"}">
      <div class="srow">
        <div class="sphase">
          <span class="pname">${r.phases[i.phase]??i.phase}</span>
          ${$?u`<span class="pweek">${$}</span>`:p}
          ${o!==null?u`<span class="pday">${y(s.grow_day,{n:o})}</span>`:p}
        </div>
        <div class="chips">
          ${d?u`<button class="chip" @click=${()=>n.moreInfo("steering_mode")}>${r.modes[d]??d}</button>`:p}
          ${c?u`<button class="chip" title=${s.p_desc[c]??""} @click=${()=>n.moreInfo("p_phase")}>${c} ${s.p_short[c]??""}</button>`:p}
          ${h?u`<button class="chip ${g?"warning":m?"critical":h.state==="on"?"on":""}"
            @click=${()=>n.goTab("irrigation")}><span class="led"></span>${g?s.paused:m?s.locked:h.state==="on"?s.auto_on:s.auto_off}</button>`:p}
          ${v?u`<button class="chip ${v.state}" @click=${()=>n.moreInfo("alert_level")}>
            ${_?`${r.alerts}: ${_}`:r.no_alerts}</button>`:p}
          ${i.pots?.length?C(n,"work_start",s.work_start):p}
        </div>
      </div>
      ${this._tab==="overview"||this._tab==="irrigation"?this._dayStrip(n):p}
    </section>`}_workBanner(n){let r=this._t.ui,s=n.grow.work?.since?new Date(n.grow.work.since):null,i=s&&!isNaN(s.getTime())?s.toLocaleTimeString(n.lang,{hour:"2-digit",minute:"2-digit"}):null,a=(n.grow.pots??[]).filter(o=>o.on_scale===!1).map(o=>o.name),l=n.grow.work?.done===!0;return u`<section class="status work wide" role="status">
      <div class="srow">
        <div class="wtext">
          <span class="pname">${r.work_running}</span>
          <span>${i?y(r.work_since,{time:i}):r.paused}</span>
          <span>${l?a.length?y(r.work_wait_pots,{pots:a.join(", ")}):r.work_wait:r.work_end_hint}</span>
        </div>
        ${C(n,"work_done",r.work_finish,void 0,l)}
      </div>
    </section>`}_flushBanner(n){let r=this._t,s=dt(n)==="wait_tank",i=n.state("flush_status")?.attributes??{},a=i.recipe?.mix,l=n.grow.runoff_slots?.length??1,o=n.grow.entities.stop_flush;return u`<section class="status work wide" role="status">
      <div class="srow">
        <div class="wtext">
          <span class="pname">${s?r.flush_back_title:r.flush_move_title}</span>
          ${s?u`<span>${r.flush_states[i.result]??""}</span>`:u`${a?u`<span>${r.flush_need}: ${y(r.flush_need_value,{l:n.number(a.volume_l,1),n:l})}</span>`:p}
              <span>${r.flush_check}</span>`}
          <span>${r.flush_paused}</span>
        </div>
        <div class="wbtns">
          ${C(n,"confirm_flush",s?r.flush_back_done:r.flush_move_done)}
          ${!s&&o?u`<button class="action" @click=${()=>nt(n,"button","press",o)}>${r.flush_cancel}</button>`:p}
          ${n.num("runoff_bucket")!==null&&n.grow.entities.bucket_emptied?u`<button class="action" @click=${()=>nt(n,"button","press",n.grow.entities.bucket_emptied)}>${r.ui.bucket_emptied}</button>`:p}
        </div>
        ${s?p:u`<span class="wnote">${r.flush_cancel_hint}</span>`}
      </div>
    </section>`}_dayStrip(n){let r=this._t.ui,s=Date.now(),i=Ct(n.grow.history?.day,s);if(!i)return p;let a=i.off-i.on,l=g=>Math.min(100,Math.max(0,(g-i.on)/a*100)),o=g=>new Date(g).toLocaleTimeString(n.lang,{hour:"2-digit",minute:"2-digit"}),d=s>=i.off||s<i.on,c=n.grow.history?.day?.planned_last_shot_at,h=c?Date.parse(c):NaN,m=!d&&!isNaN(h)&&h>i.on&&h<i.off;return u`<div class="daystrip ${d?"night":""}">
      <div class="dbar">
        ${i.phases.map(g=>{let v=!d&&g.phase===i.current;return u`<div class="pseg ${g.end>=i.off?"last":""} ${v?"cur":""} ${g.future&&!d?"future":""} ${g.end<=s||d?"past":""}"
            style="left:${l(g.start)}%;width:calc(${l(g.end)-l(g.start)}% - ${g.end<i.off?2:0}px)" title=${`${g.phase}: ${r.p_desc[g.phase]}`}>
            ${l(g.end)-l(g.start)>6?u`<span>${g.phase}</span>`:p}</div>`})}
        ${m?u`<div class="plan" style="left:${l(h)}%"></div>`:p}
        ${d?p:u`<div class="now" style="left:${l(s)}%"><span>${r.now}</span></div>`}
      </div>
      <div class="times">
        <span>${r.lights_on} ${o(i.on)}</span>
        ${d?u`<span>${r.night}</span>`:p}
        <span>${r.lights_off} ${o(i.off)}</span>
      </div>
      ${m?u`<div class="planrow"><span style="left:clamp(84px, ${l(h)}%, calc(100% - 84px))">${y(r.planned_last,{time:o(h)})}</span></div>`:p}
    </div>`}_body(n){switch(this._tab){case"irrigation":return dn(n);case"rootzone":return Pn(n);case"climate":return fn(n);case"nutrients":return yn(n);case"log":return _n(n);case"reports":return kn(n);case"settings":return Ln(n);default:return ln(n)}}render(){let n=this._t;if(this._error)return u`${this._toolbar(void 0)}<div class="msg">${this._error}</div>`;if(this._grows===null)return u`${this._toolbar(void 0)}<div class="msg">${n.loading}</div>`;let r=this._grow;if(!r)return u`${this._toolbar(void 0)}<div class="msg">${n.no_grow}</div>`;let s=new Ut(this.hass,r,n,this._history,this);return u`${this._toolbar(r)}
      <div class="content">
        ${this._status(s)}
        ${this._body(s)}
      </div>`}};Mt.properties={hass:{attribute:!1},narrow:{type:Boolean},_grows:{state:!0},_selected:{state:!0},_tab:{state:!0},_error:{state:!0},_history:{state:!0}},Mt.styles=F`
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
  `;customElements.get("precision-grow-panel")||customElements.define("precision-grow-panel",Mt);
