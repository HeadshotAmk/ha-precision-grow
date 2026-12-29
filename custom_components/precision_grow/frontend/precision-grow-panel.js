var Ot=globalThis,It=Ot.ShadowRoot&&(Ot.ShadyCSS===void 0||Ot.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,le=Symbol(),Ve=new WeakMap,yt=class{constructor(e,n,r){if(this._$cssResult$=!0,r!==le)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=n}get styleSheet(){let e=this.o,n=this.t;if(It&&e===void 0){let r=n!==void 0&&n.length===1;r&&(e=Ve.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&Ve.set(n,e))}return e}toString(){return this.cssText}},Ge=t=>new yt(typeof t=="string"?t:t+"",void 0,le),I=(t,...e)=>{let n=t.length===1?t[0]:e.reduce((r,s,i)=>r+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new yt(n,t,le)},je=(t,e)=>{if(It)t.adoptedStyleSheets=e.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(let n of e){let r=document.createElement("style"),s=Ot.litNonce;s!==void 0&&r.setAttribute("nonce",s),r.textContent=n.cssText,t.appendChild(r)}},ue=It?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let n="";for(let r of e.cssRules)n+=r.cssText;return Ge(n)})(t):t;var{is:pr,defineProperty:cr,getOwnPropertyDescriptor:hr,getOwnPropertyNames:mr,getOwnPropertySymbols:fr,getPrototypeOf:gr}=Object,Wt=globalThis,Ze=Wt.trustedTypes,_r=Ze?Ze.emptyScript:"",br=Wt.reactiveElementPolyfillSupport,vt=(t,e)=>t,de={toAttribute(t,e){switch(e){case Boolean:t=t?_r:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let n=t;switch(e){case Boolean:n=t!==null;break;case Number:n=t===null?null:Number(t);break;case Object:case Array:try{n=JSON.parse(t)}catch{n=null}}return n}},qe=(t,e)=>!pr(t,e),Ke={attribute:!0,type:String,converter:de,reflect:!1,useDefault:!1,hasChanged:qe};Symbol.metadata??=Symbol("metadata"),Wt.litPropertyMetadata??=new WeakMap;var G=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,n=Ke){if(n.state&&(n.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((n=Object.create(n)).wrapped=!0),this.elementProperties.set(e,n),!n.noAccessor){let r=Symbol(),s=this.getPropertyDescriptor(e,r,n);s!==void 0&&cr(this.prototype,e,s)}}static getPropertyDescriptor(e,n,r){let{get:s,set:i}=hr(this.prototype,e)??{get(){return this[n]},set(o){this[n]=o}};return{get:s,set(o){let u=s?.call(this);i?.call(this,o),this.requestUpdate(e,u,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ke}static _$Ei(){if(this.hasOwnProperty(vt("elementProperties")))return;let e=gr(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(vt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(vt("properties"))){let n=this.properties,r=[...mr(n),...fr(n)];for(let s of r)this.createProperty(s,n[s])}let e=this[Symbol.metadata];if(e!==null){let n=litPropertyMetadata.get(e);if(n!==void 0)for(let[r,s]of n)this.elementProperties.set(r,s)}this._$Eh=new Map;for(let[n,r]of this.elementProperties){let s=this._$Eu(n,r);s!==void 0&&this._$Eh.set(s,n)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let n=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let s of r)n.unshift(ue(s))}else e!==void 0&&n.push(ue(e));return n}static _$Eu(e,n){let r=n.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,n=this.constructor.elementProperties;for(let r of n.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return je(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,n,r){this._$AK(e,r)}_$ET(e,n){let r=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,r);if(s!==void 0&&r.reflect===!0){let i=(r.converter?.toAttribute!==void 0?r.converter:de).toAttribute(n,r.type);this._$Em=e,i==null?this.removeAttribute(s):this.setAttribute(s,i),this._$Em=null}}_$AK(e,n){let r=this.constructor,s=r._$Eh.get(e);if(s!==void 0&&this._$Em!==s){let i=r.getPropertyOptions(s),o=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:de;this._$Em=s;let u=o.fromAttribute(n,i.type);this[s]=u??this._$Ej?.get(s)??u,this._$Em=null}}requestUpdate(e,n,r,s=!1,i){if(e!==void 0){let o=this.constructor;if(s===!1&&(i=this[e]),r??=o.getPropertyOptions(e),!((r.hasChanged??qe)(i,n)||r.useDefault&&r.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,r))))return;this.C(e,n,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,n,{useDefault:r,reflect:s,wrapped:i},o){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??n??this[e]),i!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(n=void 0),this._$AL.set(e,n)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(n){Promise.reject(n)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,i]of this._$Ep)this[s]=i;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[s,i]of r){let{wrapped:o}=i,u=this[s];o!==!0||this._$AL.has(s)||u===void 0||this.C(s,void 0,i,u)}}let e=!1,n=this._$AL;try{e=this.shouldUpdate(n),e?(this.willUpdate(n),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(n)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(n)}willUpdate(e){}_$AE(e){this._$EO?.forEach(n=>n.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(n=>this._$ET(n,this[n])),this._$EM()}updated(e){}firstUpdated(e){}};G.elementStyles=[],G.shadowRootOptions={mode:"open"},G[vt("elementProperties")]=new Map,G[vt("finalized")]=new Map,br?.({ReactiveElement:G}),(Wt.reactiveElementVersions??=[]).push("2.1.2");var ce=globalThis,Ye=t=>t,Ut=ce.trustedTypes,Xe=Ut?Ut.createPolicy("lit-html",{createHTML:t=>t}):void 0,he="$lit$",j=`lit$${Math.random().toFixed(9).slice(2)}$`,me="?"+j,yr=`<${me}>`,tt=document,$t=()=>tt.createComment(""),xt=t=>t===null||typeof t!="object"&&typeof t!="function",fe=Array.isArray,rn=t=>fe(t)||typeof t?.[Symbol.iterator]=="function",pe=`[ 	
\f\r]`,wt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Je=/-->/g,Qe=/>/g,J=RegExp(`>|${pe}(?:([^\\s"'>=/]+)(${pe}*=${pe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),tn=/'/g,en=/"/g,sn=/^(?:script|style|textarea|title)$/i,ge=t=>(e,...n)=>({_$litType$:t,strings:e,values:n}),a=ge(1),T=ge(2),ni=ge(3),et=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),nn=new WeakMap,Q=tt.createTreeWalker(tt,129);function on(t,e){if(!fe(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Xe!==void 0?Xe.createHTML(e):e}var an=(t,e)=>{let n=t.length-1,r=[],s,i=e===2?"<svg>":e===3?"<math>":"",o=wt;for(let u=0;u<n;u++){let l=t[u],d,p,h=-1,m=0;for(;m<l.length&&(o.lastIndex=m,p=o.exec(l),p!==null);)m=o.lastIndex,o===wt?p[1]==="!--"?o=Je:p[1]!==void 0?o=Qe:p[2]!==void 0?(sn.test(p[2])&&(s=RegExp("</"+p[2],"g")),o=J):p[3]!==void 0&&(o=J):o===J?p[0]===">"?(o=s??wt,h=-1):p[1]===void 0?h=-2:(h=o.lastIndex-p[2].length,d=p[1],o=p[3]===void 0?J:p[3]==='"'?en:tn):o===en||o===tn?o=J:o===Je||o===Qe?o=wt:(o=J,s=void 0);let f=o===J&&t[u+1].startsWith("/>")?" ":"";i+=o===wt?l+yr:h>=0?(r.push(d),l.slice(0,h)+he+l.slice(h)+j+f):l+j+(h===-2?u:f)}return[on(t,i+(t[n]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},kt=class t{constructor({strings:e,_$litType$:n},r){let s;this.parts=[];let i=0,o=0,u=e.length-1,l=this.parts,[d,p]=an(e,n);if(this.el=t.createElement(d,r),Q.currentNode=this.el.content,n===2||n===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(s=Q.nextNode())!==null&&l.length<u;){if(s.nodeType===1){if(s.hasAttributes())for(let h of s.getAttributeNames())if(h.endsWith(he)){let m=p[o++],f=s.getAttribute(h).split(j),v=/([.?@])?(.*)/.exec(m);l.push({type:1,index:i,name:v[2],strings:f,ctor:v[1]==="."?Gt:v[1]==="?"?jt:v[1]==="@"?Zt:rt}),s.removeAttribute(h)}else h.startsWith(j)&&(l.push({type:6,index:i}),s.removeAttribute(h));if(sn.test(s.tagName)){let h=s.textContent.split(j),m=h.length-1;if(m>0){s.textContent=Ut?Ut.emptyScript:"";for(let f=0;f<m;f++)s.append(h[f],$t()),Q.nextNode(),l.push({type:2,index:++i});s.append(h[m],$t())}}}else if(s.nodeType===8)if(s.data===me)l.push({type:2,index:i});else{let h=-1;for(;(h=s.data.indexOf(j,h+1))!==-1;)l.push({type:7,index:i}),h+=j.length-1}i++}}static createElement(e,n){let r=tt.createElement("template");return r.innerHTML=e,r}};function nt(t,e,n=t,r){if(e===et)return e;let s=r!==void 0?n._$Co?.[r]:n._$Cl,i=xt(e)?void 0:e._$litDirective$;return s?.constructor!==i&&(s?._$AO?.(!1),i===void 0?s=void 0:(s=new i(t),s._$AT(t,n,r)),r!==void 0?(n._$Co??=[])[r]=s:n._$Cl=s),s!==void 0&&(e=nt(t,s._$AS(t,e.values),s,r)),e}var Vt=class{constructor(e,n){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=n}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:n},parts:r}=this._$AD,s=(e?.creationScope??tt).importNode(n,!0);Q.currentNode=s;let i=Q.nextNode(),o=0,u=0,l=r[0];for(;l!==void 0;){if(o===l.index){let d;l.type===2?d=new ut(i,i.nextSibling,this,e):l.type===1?d=new l.ctor(i,l.name,l.strings,this,e):l.type===6&&(d=new Kt(i,this,e)),this._$AV.push(d),l=r[++u]}o!==l?.index&&(i=Q.nextNode(),o++)}return Q.currentNode=tt,s}p(e){let n=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,n),n+=r.strings.length-2):r._$AI(e[n])),n++}},ut=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,n,r,s){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=e,this._$AB=n,this._$AM=r,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,n=this._$AM;return n!==void 0&&e?.nodeType===11&&(e=n.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,n=this){e=nt(this,e,n),xt(e)?e===c||e==null||e===""?(this._$AH!==c&&this._$AR(),this._$AH=c):e!==this._$AH&&e!==et&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):rn(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==c&&xt(this._$AH)?this._$AA.nextSibling.data=e:this.T(tt.createTextNode(e)),this._$AH=e}$(e){let{values:n,_$litType$:r}=e,s=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=kt.createElement(on(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===s)this._$AH.p(n);else{let i=new Vt(s,this),o=i.u(this.options);i.p(n),this.T(o),this._$AH=i}}_$AC(e){let n=nn.get(e.strings);return n===void 0&&nn.set(e.strings,n=new kt(e)),n}k(e){fe(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,s=0;for(let i of e)s===n.length?n.push(r=new t(this.O($t()),this.O($t()),this,this.options)):r=n[s],r._$AI(i),s++;s<n.length&&(this._$AR(r&&r._$AB.nextSibling,s),n.length=s)}_$AR(e=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);e!==this._$AB;){let r=Ye(e).nextSibling;Ye(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},rt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,n,r,s,i){this.type=1,this._$AH=c,this._$AN=void 0,this.element=e,this.name=n,this._$AM=s,this.options=i,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=c}_$AI(e,n=this,r,s){let i=this.strings,o=!1;if(i===void 0)e=nt(this,e,n,0),o=!xt(e)||e!==this._$AH&&e!==et,o&&(this._$AH=e);else{let u=e,l,d;for(e=i[0],l=0;l<i.length-1;l++)d=nt(this,u[r+l],n,l),d===et&&(d=this._$AH[l]),o||=!xt(d)||d!==this._$AH[l],d===c?e=c:e!==c&&(e+=(d??"")+i[l+1]),this._$AH[l]=d}o&&!s&&this.j(e)}j(e){e===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Gt=class extends rt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===c?void 0:e}},jt=class extends rt{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==c)}},Zt=class extends rt{constructor(e,n,r,s,i){super(e,n,r,s,i),this.type=5}_$AI(e,n=this){if((e=nt(this,e,n,0)??c)===et)return;let r=this._$AH,s=e===c&&r!==c||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,i=e!==c&&(r===c||s);s&&this.element.removeEventListener(this.name,this,r),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Kt=class{constructor(e,n,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=n,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){nt(this,e)}},ln={M:he,P:j,A:me,C:1,L:an,R:Vt,D:rn,V:nt,I:ut,H:rt,N:jt,U:Zt,B:Gt,F:Kt},vr=ce.litHtmlPolyfillSupport;vr?.(kt,ut),(ce.litHtmlVersions??=[]).push("3.3.3");var un=(t,e,n)=>{let r=n?.renderBefore??e,s=r._$litPart$;if(s===void 0){let i=n?.renderBefore??null;r._$litPart$=s=new ut(e.insertBefore($t(),i),i,void 0,n??{})}return s._$AI(t),s};var _e=globalThis,M=class extends G{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let n=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=un(n,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return et}};M._$litElement$=!0,M.finalized=!0,_e.litElementHydrateSupport?.({LitElement:M});var wr=_e.litElementPolyfillSupport;wr?.({LitElement:M});(_e.litElementVersions??=[]).push("4.2.2");var St=600,st=64,dt=3600*1e3,qt=4,dn=4,$r={"\xB0C":4,"%":10,kPa:.4,"mS/cm":.6,"":.6},Tt=class extends M{constructor(){super(...arguments);this.series=[];this.start=0;this.end=0;this.noData="No data";this.lang="en";this.target="";this._hover=null}_x(n){let r=Math.max(1,this.end-this.start);return qt+(n-this.start)/r*(St-qt-dn)}_range(n){let r=1/0,s=-1/0;for(let[,u]of n.points)isFinite(u)&&(u<r&&(r=u),u>s&&(s=u));if(n.band&&(r=Math.min(r,n.band[0]),s=Math.max(s,n.band[1])),!isFinite(r))return[0,1];let i=$r[n.unit]??0;if(s-r<i){let u=(r+s)/2;return[u-i/2,u+i/2]}if(s-r<1e-6)return[r-1,s+1];let o=(s-r)*.08;return[r-o,s+o]}_valueAt(n,r){let s=null;for(let[i,o]of n.points){if(i>r)break;s=isFinite(o)?o:null}return s}_onMove(n){let r=n.currentTarget.getBoundingClientRect(),s=(n.clientX-r.left)/r.width;this._hover=this.start+Math.min(1,Math.max(0,s))*(this.end-this.start)}_lane(n,r){let[s,i]=this._range(n),o=h=>st-4-(h-s)/(i-s)*(st-8),u=r*st,l="",d=!1;n.points.forEach(([h,m],f)=>{let v=this._x(h).toFixed(1);if(!isFinite(m)){d&&(l+=`L${v},${(u+o(n.points[f-1][1])).toFixed(1)}`),d=!1;return}let w=(u+o(m)).toFixed(1);if(!d)l+=`M${v},${w}`;else{let $=(u+o(n.points[f-1][1])).toFixed(1);l+=`L${v},${$}L${v},${w}`}d=!0}),d&&(l+=`L${this._x(this.end).toFixed(1)},${(u+o(n.points[n.points.length-1][1])).toFixed(1)}`);let p=n.band?T`<rect class="band" x=${qt} width=${St-qt-dn}
          y=${u+o(n.band[1])} height=${Math.max(0,o(n.band[0])-o(n.band[1]))}></rect>`:c;return T`
      <line class="sep" x1="0" x2=${St} y1=${u+st} y2=${u+st}></line>
      ${p}
      <path d=${l} stroke=${n.color} class="line"></path>`}render(){let n=this.series.filter(l=>l.points.length);if(!n.length)return a`<div class="empty">${this.noData}</div>`;let r=n.length*st,s=this._hover!==null?this._x(this._hover):null,i=this._ticks(),o=l=>Math.min(96,Math.max(4,this._x(l)/St*100)),u=l=>l.decimals??1;return a`
      <div class="wrap">
        <div class="labels">
          ${n.map(l=>{let d=this._hover!==null?this._valueAt(l,this._hover):this._valueAt(l,1/0);return a`<div class="label" style="height:${st}px">
              <span class="dot" style="background:${l.color}"></span>
              <span class="name">${l.label}</span>
              <span class="val">${d===null?"\u2013":d.toLocaleString(this.lang,{minimumFractionDigits:u(l),maximumFractionDigits:u(l)})} ${l.unit}</span>
              ${l.band&&this.target?a`<span class="tgt">${this.target} ${l.band.map(p=>p.toLocaleString(this.lang,{minimumFractionDigits:u(l)>1?u(l):0,maximumFractionDigits:Math.max(1,u(l))})).join("\u2013")}</span>`:c}
            </div>`})}
        </div>
        <svg viewBox="0 0 ${St} ${r}" preserveAspectRatio="none" style="height:${r}px"
          @pointermove=${this._onMove} @pointerleave=${()=>this._hover=null}>
          ${i.map(l=>T`<line class="vgrid" x1=${this._x(l)} x2=${this._x(l)} y1="0" y2=${r}></line>`)}
          ${n.map((l,d)=>this._lane(l,d))}
          ${s!==null?T`<line class="hover" x1=${s} x2=${s} y1="0" y2=${r}></line>`:c}
        </svg>
      </div>
      <div class="axis"><div class="ticks">
        ${this._hover!==null?a`<span class="cur" style="left:${o(this._hover)}%">${this._time(this._hover,!0)}</span>`:i.map(l=>a`<span style="left:${o(l)}%">${this._time(l)}</span>`)}
      </div></div>`}_ticks(){let n=this.end-this.start,r=[],s=new Date(this.start);if(s.setMinutes(0,0,0),n<=36*dt){let i=n>12*dt?6:n>4*dt?2:1;for(let o=s.getTime();o<=this.end;o+=dt)o>=this.start&&new Date(o).getHours()%i===0&&r.push(o)}else{let i=Math.max(1,Math.ceil(n/(24*dt)/7));for(s.setHours(24);s.getTime()<=this.end;s.setDate(s.getDate()+i))r.push(s.getTime())}return r.filter(i=>i-this.start>n*.04&&this.end-i>n*.04)}_time(n,r=!1){let s=new Date(n);return this.end-this.start>36*dt?s.toLocaleString(this.lang,{day:"2-digit",month:"2-digit",...r?{hour:"2-digit",minute:"2-digit"}:{}}):s.toLocaleTimeString(this.lang,{hour:"2-digit",minute:"2-digit"})}};Tt.properties={series:{attribute:!1},start:{type:Number},end:{type:Number},noData:{type:String,attribute:"no-data"},target:{type:String},lang:{type:String},_hover:{state:!0}},Tt.styles=I`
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
  `;customElements.get("pg-chart")||customElements.define("pg-chart",Tt);var E={l:44,r:10,t:20,b:22},Ct=3600*1e3,W=24*Ct;function xr(t){for(let e=0;e<3;e++)if(Math.abs(t*10**e-Math.round(t*10**e))<1e-6)return e;return 3}function kr(t){let e=Math.pow(10,Math.floor(Math.log10(t))),n=t/e;return(n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*e}var Pt=class extends M{constructor(){super(...arguments);this.series=[];this.areas=[];this.rules=[];this.spans=[];this.markers=[];this.start=0;this.end=0;this.height=200;this.unit="";this.decimals=1;this.lang="en";this.noData="No data";this.zero=!1;this.days=!1;this._w=0;this._hover=null}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(n=>{let r=Math.round(n[0].contentRect.width);r&&r!==this._w&&(this._w=r)}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}get _hasData(){return this.series.some(n=>n.points.length)}_yRange(){let n=1/0,r=-1/0,s=u=>{isFinite(u)&&(u<n&&(n=u),u>r&&(r=u))};for(let u of this.series)for(let[l,d]of u.points)l>=this.start-W&&l<=this.end+W&&s(d);for(let u of this.areas)for(let[,l,d]of u.points)s(l),s(d);for(let u of this.rules)s(u.y);if(this.zero&&s(0),!isFinite(n))return[0,1,.5];r-n<1e-6&&(n-=1,r+=1);let i=(r-n)*.08;n=n>=0?Math.max(0,this.zero?n:n-i):n-i,r+=i;let o=kr((r-n)/4);return[Math.floor(n/o)*o,Math.ceil(r/o)*o,o]}_fmt(n,r=this.decimals){return n.toLocaleString(this.lang,{minimumFractionDigits:r,maximumFractionDigits:r})}_time(n,r=!1){let s=new Date(n);return this.days||r?s.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit"}):s.toLocaleTimeString(this.lang,{hour:"2-digit",minute:"2-digit"})}_valueAt(n,r){if(!n.points.length)return null;if(n.kind==="bars"||n.kind==="dots"){let i=n.kind==="bars"?W/2:(this.end-this.start)/40,o=null;for(let u of n.points){if(!isFinite(u[1]))continue;let l=n.kind==="bars"?u[0]+W/2:u[0];Math.abs(l-r)<=i&&(!o||Math.abs(l-r)<Math.abs(o[0]-r))&&(o=[l,u[1]])}return o?o[1]:null}let s=null;for(let[i,o]of n.points){if(i>r)break;s=isFinite(o)?o:null}return s}_onMove(n){let r=n.currentTarget.getBoundingClientRect(),s=n.clientX-r.left-E.l,i=r.width-E.l-E.r,o=Math.min(1,Math.max(0,s/i));this._hover=this.start+o*(this.end-this.start)}_xTicks(n){let r=this.end-this.start,s=[];if(!this.days&&r<=50*Ct){let l=(n<420?6:3)*Ct,d=new Date(this.start);d.setMinutes(0,0,0);let p=d.getTime();for(;p<this.start||new Date(p).getHours()%(l/Ct)!==0;)p+=Ct;for(;p<=this.end;p+=l)s.push(p);return s}let i=Math.max(1,Math.round(r/W)),o=Math.max(1,Math.ceil(i/Math.max(2,Math.floor(n/64)))),u=new Date(this.start);u.setHours(0,0,0,0);for(let l=u.getTime()+(this.days?W/2:W),d=0;l<=this.end;l+=W,d++)d%o===0&&l>=this.start&&s.push(l);return s}render(){if(!this._hasData)return a`<div class="empty">${this.noData}</div>`;let n=this._w||600,r=this.height,s=Math.max(10,n-E.l-E.r),i=r-E.t-E.b,[o,u,l]=this._yRange(),d=Math.max(1,this.end-this.start),p=g=>E.l+(g-this.start)/d*s,h=g=>E.t+i-(g-o)/(u-o)*i,m=`c${Math.random().toString(36).slice(2,8)}`,f=[];for(let g=o;g<=u+l/2;g+=l)f.push(g);let v=xr(l),w=this.spans.map(g=>{let b=Math.max(E.l,p(g.start)),x=Math.min(E.l+s,p(g.end));if(x-b<1)return c;let L=x-b>22;return T`<g class="span s${g.shade} ${g.estimated?"est":""}">
        <rect x=${b} y=${E.t} width=${x-b} height=${i}><title>${g.title??g.label}</title></rect>
        <line x1=${b} x2=${b} y1=${E.t} y2=${E.t+i}></line>
        ${L?T`<text x=${(b+x)/2} y=${E.t-6} text-anchor="middle">${g.label}</text>`:c}
      </g>`}),$=this.areas.map(g=>{if(!g.points.length)return c;let b=g.points.map(([L,,B])=>`${p(L).toFixed(1)},${h(B).toFixed(1)}`),x=[...g.points].reverse().map(([L,B])=>`${p(L).toFixed(1)},${h(B).toFixed(1)}`);return T`<polygon class="area" points=${[...b,...x].join(" ")}></polygon>`}),y=[],S=[...this.rules].sort((g,b)=>b.y-g.y).map(g=>{let b=h(g.y),x=b-4;return y.some(L=>Math.abs(L-x)<11)&&(x=b+11),y.some(L=>Math.abs(L-x)<11)&&(x=NaN),isNaN(x)||y.push(x),T`<g class="rule ${g.tone??"neutral"}">
        <line x1=${E.l} x2=${E.l+s} y1=${b} y2=${b}></line>
        ${isNaN(x)?c:T`<text x=${E.l+s-2} y=${x} text-anchor="end">${g.label}</text>`}
      </g>`}),P=this.series.map(g=>{let b=g.points.filter(([B])=>B>=this.start-W&&B<=this.end+W);if(!b.length)return c;if(g.kind==="bars"){let B=Math.max(2,W/d*s-2);return b.map(([lt,_t])=>{let K=g.inBand?g.inBand(_t):!0,bt=p(lt)+1,We=h(Math.max(_t,o)),Ue=h(Math.max(0,o));return T`<rect class="bar ${K?"":"off"}" x=${bt} y=${Math.min(We,Ue)} width=${B}
            height=${Math.max(1,Math.abs(Ue-We))} rx=${Math.min(3,B/3)}
            style=${K?`fill:${g.color}`:""}></rect>`})}if(g.kind==="dots")return b.filter(([,B])=>isFinite(B)).map(([B,lt])=>T`<circle class="dot" cx=${p(B)} cy=${h(lt)} r="4" style="fill:${g.color}"></circle>`);let x="",L=!1;return b.forEach(([B,lt],_t)=>{let K=p(B).toFixed(1);if(!isFinite(lt)){L&&g.kind==="step"&&(x+=`L${K},${h(b[_t-1][1]).toFixed(1)}`),L=!1;return}let bt=h(lt).toFixed(1);L?g.kind==="step"?x+=`L${K},${h(b[_t-1][1]).toFixed(1)}L${K},${bt}`:x+=`L${K},${bt}`:x+=`M${K},${bt}`,L=!0}),T`<path class="line ${g.dashed?"dashed":""}" d=${x} style="stroke:${g.color}"></path>`}),H=this.markers.filter(g=>g.t>=this.start&&g.t<=this.end).map(g=>{let b=p(g.t),x=E.t+i;return T`<g class="marker"><line x1=${b} x2=${b} y1=${x-7} y2=${x}></line>
        <path d="M${b-4},${x-7} L${b+4},${x-7} L${b},${x-12} Z"></path></g>`}),k=this._hover!==null?p(this._hover):null,A=this._xTicks(s);return a`
      ${this._readout()}
      <svg width=${n} height=${r} viewBox="0 0 ${n} ${r}" role="img"
        @pointermove=${this._onMove} @pointerleave=${()=>this._hover=null}>
        <defs><clipPath id=${m}><rect x=${E.l} y=${E.t-1} width=${s} height=${i+2}></rect></clipPath></defs>
        ${w}
        ${f.map(g=>T`<line class="grid" x1=${E.l} x2=${E.l+s} y1=${h(g)} y2=${h(g)}></line>
          <text class="tick" x=${E.l-6} y=${h(g)+4} text-anchor="end">${g.toLocaleString(this.lang,{maximumFractionDigits:v,minimumFractionDigits:v})}</text>`)}
        <g clip-path="url(#${m})">${$}${S}${P}</g>
        ${H}
        ${A.map(g=>T`<text class="tick" x=${p(g)} y=${r-6} text-anchor="middle">${this._time(g)}</text>`)}
        ${k!==null?T`<line class="hover" x1=${k} x2=${k} y1=${E.t} y2=${E.t+i}></line>`:c}
      </svg>`}_readout(){let n=this._hover,r=this.series.filter(u=>u.legend!==!1&&u.points.length).map(u=>{let l=u.points[u.points.length-1][1],d=n!==null?this._valueAt(u,n):isFinite(l)?l:null,p=u.kind==="bars"?a`<span class="sw box" style="background:${u.color}"></span>`:u.kind==="dots"?a`<span class="sw round" style="background:${u.color}"></span>`:a`<span class="sw ln ${u.dashed?"dashed":""}" style="border-color:${u.color}"></span>`;return a`<span class="it">${p}${u.label}
        <b>${d===null?"\u2013":this._fmt(d)}${this.unit?a`&nbsp;${this.unit}`:c}</b></span>`}),s=this.rules.map(u=>a`<span class="it rl ${u.tone??"neutral"}"><span class="sw rule"></span>${u.label}
      <b>${this._fmt(u.y)}${this.unit?a`&nbsp;${this.unit}`:c}</b></span>`),i=this.areas.filter(u=>u.label).map(u=>a`<span class="it"><span class="sw area"></span>${u.label}</span>`),o=c;if(n!==null&&this.markers.length){let u=(this.end-this.start)/60,l=this.markers.find(d=>Math.abs(d.t-n)<=u);l&&(o=a`<span class="it mk"><span class="sw tri"></span>${l.label}</span>`)}return a`<div class="readout">
      <span class="when">${n!==null?this._time(n):""}</span>
      ${r}${o}${s}${i}
    </div>`}};Pt.properties={series:{attribute:!1},areas:{attribute:!1},rules:{attribute:!1},spans:{attribute:!1},markers:{attribute:!1},start:{type:Number},end:{type:Number},height:{type:Number},unit:{type:String},decimals:{type:Number},lang:{type:String},noData:{type:String,attribute:"no-data"},zero:{type:Boolean},days:{type:Boolean},_w:{state:!0},_hover:{state:!0}},Pt.styles=I`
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
  `;customElements.get("pg-plot")||customElements.define("pg-plot",Pt);function it(t,e){return t==null||!e?null:t>e[1]?"above":t<e[0]?"below":"in"}var Sr={weight:["sensor_weight"],dryback_pct:["sensor_weight"],dryback_rate:["sensor_weight"],transpiration_rate:["sensor_weight"],temperature:["sensor_temp"],humidity:["sensor_humidity"],vpd:["sensor_temp","sensor_humidity"],lvpd:["sensor_temp","sensor_humidity"],co2:["sensor_co2"],ppfd:["sensor_ppfd"],ec:["sensor_ec"],ph:["sensor_ph"],water_temp:["sensor_water_temp"],reservoir_pct:["sensor_reservoir"]},Yt=class{constructor(e,n,r,s,i){this.hass=e;this.grow=n;this.t=r;this.history=s;this.host=i}get lang(){return this.hass.locale?.language??this.hass.language}state(e){let n=this.grow.entities[e];return n?this.hass.states[n]:void 0}has(e){return!!this.state(e)}num(e){let n=this.state(e);if(!n)return null;let r=parseFloat(n.state);return isFinite(r)?r:null}number(e,n=1,r=!1){return e.toLocaleString(this.lang,{maximumFractionDigits:n,minimumFractionDigits:r?n:0})}money(e){return`${this.number(e,2,!0)} \u20AC`}duration(e){let n=Math.max(0,Math.round(e)),r=Math.floor(n/60);return r?`${r} h${n%60?` ${n%60} min`:""}`:`${n} min`}climateBand(e){let n=(this.state("climate_status")?.attributes.targets??{})[e];return Array.isArray(n)?[n[0],n[1]]:this.band(e==="temp"?"temp_day":"rh")}plant(e,n=""){return this.grow.runoff_slots?.find(r=>r.index===e)?.name??n}fmt(e,n=1,r=!1){let s=this.state(e);if(!s||s.state==="unknown"||s.state==="unavailable")return"\u2013";let i=parseFloat(s.state),o=s.attributes.unit_of_measurement??"";if(!isFinite(i))return s.state;let u=this.number(i,n,r);return o?`${u} ${o}`:u}status(e){return this.state(e)?.state}range(e,n){return!Array.isArray(e)||e[0]==null||e[1]==null?"":`${this.t.target} ${e[0]}\u2013${e[1]} ${n}`}band(e){let n=this.grow.targets[e];return Array.isArray(n)?[n[0],n[1]]:null}date(e){if(!e)return"\u2013";let n=new Date(e.length===10?`${e}T00:00:00`:e);return isNaN(n.getTime())?e:n.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit",year:"numeric"})}shortDate(e){let n=new Date(e);return isNaN(n.getTime())?e:n.toLocaleDateString(this.lang,{day:"2-digit",month:"2-digit"})}moreInfo(e){let n=this.grow.entities[e]??e;this.host.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:n},bubbles:!0,composed:!0}))}toast(e){this.host.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:e},bubbles:!0,composed:!0}))}async service(e,n){try{return await this.hass.callService("precision_grow",e,{entry_id:this.grow.entry_id,...n}),this.toast(this.t.saved),this.reload(),!0}catch(r){return this.toast(`${this.t.save_failed}: ${r?.message??r}`),!1}}silent(e){return(Sr[e]??[]).some(n=>{let r=this.grow.sources?.[n];if(!r)return!1;let s=this.hass.states[r]?.state;return s===void 0||s==="unavailable"||s==="unknown"})}absent(e){return{title:this.silent(e)?this.t.ui.sensor_silent:this.t.ui.missing_sensor}}points(e,n=!0){let r=this.grow.entities[e],s=r?this.history[r]:void 0;if(!s)return[];let i=[];for(let u of s){let l=parseFloat(u.s);isFinite(l)?i.push([u.lu*1e3,l]):i.length&&isFinite(i[i.length-1][1])&&i.push([u.lu*1e3,NaN])}let o=this.num(e);return n&&i.length&&o!==null&&i.push([Date.now(),o]),i}refresh(){this.host.requestUpdate?.()}reload(){this.host.reload?.()}goTab(e){this.host.dispatchEvent(new CustomEvent("pg-tab",{detail:{tab:e}}))}val(e){return this.num(e)}unitOf(e){return this.state(e)?.attributes.unit_of_measurement??""}reading(e){let n=this.t,r=e.decimals??1,s=e.fixed??r>=2,i=()=>{e.missing?.tab?this.goTab(e.missing.tab):e.tab?this.goTab(e.tab):e.key&&this.moreInfo(e.key)};if(e.missing||e.value==null&&e.text==null){let w=e.missing??this.absent(e.key??"");return a`<button class="reading missing" @click=${i}>
        <span class="rhead"><span class="rlabel">${e.label}</span></span>
        <span class="rmiss">${w.title}</span>
        ${w.hint?a`<span class="rsub">${w.hint}</span>`:c}
      </button>`}let o=e.scaleValue!==void 0?e.scaleValue:e.value,u=it(o,e.band),l=e.neutral?null:u,d=e.neutral?e.status:e.status??(l==="in"?"ok":l?"warning":void 0),p=e.word??(d==="critical"?l==="below"?n.ui.below:l==="above"?n.ui.above:"":l==="in"?n.ui.in_band:l==="above"?n.ui.above:l==="below"?n.ui.below:""),h=e.unit??(e.key?this.unitOf(e.key):"");if(l&&l!=="in"&&e.band&&r<2&&o===e.value){let w=Number(e.value.toFixed(r));w>=e.band[0]&&w<=e.band[1]&&(r+=1)}let m=e.text??`${e.signed&&e.value>0?"+":""}${this.number(e.value,r,s)}`,f=c;if(e.meter!=null)f=a`<span class="scale meter" aria-hidden="true"><span class="fillbar" style="width:${Math.min(100,Math.max(0,e.meter))}%"></span></span>`;else if(e.band&&o!=null){let[w,$]=e.band,y=Math.max($-w,Math.abs($)*.1,.1),S=w===0&&o>=0?0:Math.min(w-y*.75,o-y*.1),P=Math.max($+y*.75,o+y*.1),H=k=>(k-S)/(P-S)*100;f=a`<span class="scale" aria-hidden="true">
        <span class="zone" style="left:${H(w)}%;width:${H($)-H(w)}%"></span>
        <span class="mark" style="left:${H(o)}%"></span>
      </span>`}let v=e.sub??(e.band?Tr(n.ui.target_band,e.band,h,this,s?r:0):"");return a`<button class="reading ${d??""} ${l&&l!=="in"?"off":""} ${e.neutral?"neutral":""}" @click=${i}>
      <span class="rhead"><span class="rlabel">${e.label}</span>
        ${p?a`<span class="rstate">${p}</span>`:c}</span>
      <span class="rval ${typeof m=="string"&&m.length>12?"txt":""}">${m}${h&&!e.text?a`<small>${h}</small>`:c}</span>
      ${f}
      ${v?a`<span class="rsub">${v}</span>`:c}
    </button>`}tile(e,n,r={}){return this.grow.entities[e]?this.reading({key:e,label:n,text:r.value??this.fmt(e,r.decimals),sub:r.sub,status:r.status==="optimal"?"ok":r.status==="high"||r.status==="low"?"warning":r.status}):c}};function Tr(t,e,n,r,s=0){let i=o=>r.number(o,s||2,s>0);return t.replace("{lo}",i(e[0])).replace("{hi}",i(e[1])).replace("{unit}",n).trim()}async function ot(t,e,n,r,s={}){try{return await t.hass.callService(e,n,{entity_id:r,...s}),t.toast(t.t.saved),t.reload(),!0}catch(i){return t.toast(`${t.t.save_failed}: ${i?.message??i}`),!1}}function cn(t,e,n){return a`<div class="field">
    <label><span class="ftext">${t}</span>${e}</label>
    <div class="hint">${n??c}</div>
  </div>`}function pn(t){let e=parseFloat(t);return isFinite(e)?String(e):""}function R(t,e,n,r={}){let s=t.grow.entities[e],i=s?t.hass.states[s]:void 0;if(!s||!i)return c;let o=i.attributes,u=o.unit_of_measurement==="d"?t.t.days:o.unit_of_measurement,l=u?` (${u})`:"",d=p=>{let h=p.target,m=D(h.value);if(m===void 0||!h.checkValidity()){h.value=pn(i.state);return}ot(t,"number","set_value",s,{value:m})};return cn(`${n}${l}`,a`<input type="number" inputmode="decimal"
    min=${o.min??""} max=${o.max??""} step=${o.step??"any"}
    .value=${pn(i.state)}
    @change=${d}>`,r.hint)}function hn(t,e,n,r={}){let s=t.grow.entities[e],i=s?t.hass.states[s]:void 0;if(!s||!i)return c;let o=u=>{let l=u.target.value;/^\d{2}:\d{2}$/.test(l)&&ot(t,"time","set_value",s,{time:`${l}:00`})};return cn(n,a`<input type="time" .value=${i.state.slice(0,5)} @change=${o}>`,r.hint)}function C(t,e,n,r,s=!1){let i=t.grow.entities[e];if(!i)return c;let o=()=>ot(t,"button","press",i);return r?a`<pg-confirm-button label=${n} confirm-label=${r} ?disabled=${s}
      @confirmed=${o}></pg-confirm-button>`:a`<button class="action primary" ?disabled=${s} @click=${o}>${n}</button>`}function mn(t,e,n,r,s){let i=t.grow.entities[e],o=i?t.hass.states[i]:void 0;if(!i||!o)return c;let u=o.state,l=o.attributes.options??[];return a`<div class="field solo">
    <label>${n}
      <select class="input" @change=${d=>u=d.target.value}>
        ${l.map(d=>a`<option value=${d} ?selected=${d===o.state}>${r[d]??d}</option>`)}
      </select>
    </label>
    <pg-confirm-button label=${t.t.apply} confirm-label=${s}
      @confirmed=${()=>u!==o.state&&ot(t,"select","select_option",i,{option:u})}></pg-confirm-button>
  </div>`}function F(t){let e={};return new FormData(t).forEach((n,r)=>{let s=String(n).trim();s!==""&&(e[r]=s)}),e}function D(t){if(t===void 0)return;let e=parseFloat(t.replace(",","."));return isFinite(e)?e:void 0}var Cr={todo:"To do",todo_none:"Nothing to do right now.",todo_flower:"Switch to 12/12",todo_flower_why:"Veg time reached. A few more days at 18 h are fine.",todo_seedling:"Seedling ready: start veg",todo_phase:"Start the next phase: {to}",todo_phase_why:"{phase} has reached its planned length.",todo_flush:"Flush recommended",todo_runoff:"Measure runoff",todo_runoff_why:"The root zone estimate needs EC and pH of the runoff, one log per plant.",todo_fresh_runoff:"Measure fresh runoff",todo_fresh_runoff_why:"The last log stood in the saucer. Catch runoff right after a P2 shot.",todo_no_runoff:"No runoff for {days} days",todo_no_runoff_why:"Salts build up without runoff. The steering raises the runoff target.",todo_refill:"Refill the tank",todo_refill_mix:"{l} L: CalMag {c} \xB7 Micro {m} \xB7 Bloom {b} mL",todo_training:"{what} {when}",todo_calibrate:"Calibrate the pots",todo_calibrate_why:"The automation needs the empty pot and the substrate.",auto_full:"Full pot detection",auto_full_hint:"Waters until a shot no longer makes the pot heavier. Field capacity and plant weight follow by themselves. The runoff has to drip off beside the scale.",plant_est:"Plant since pot full",fc_learned:"measured at the next full pot",todo_wilting:"Wilting risk",todo_wilting_why:"The pot is below the emergency shot line. A shot is planned.",go_rootzone:"Log runoff",go_nutrients:"Open calculator",go_settings:"Calibrate",go_flush:"Open flush",details:"Details",week:"Week {n}",day_n:"day {n}",grow_day:"Grow day {n}",auto_on:"Automatic on",auto_off:"Automatic off",locked:"Irrigation locked",emergency_only:"Emergency shots only",paused:"Irrigation paused",work_start:"Start plant work",work_hint:'Before defoliating, tying or taking pots out, press "Start plant work" at the top, best after the morning refill when the pots are full. Irrigation pauses until you are done, at most until 2 hours after the last movement on the scales.',work_active:"Plant work: irrigation paused",work_running:"Plant work in progress",work_since:"Irrigation paused since {time}",work_end_hint:'Put all pots back, then press "Done".',work_wait:"Waiting until the scales are steady.",work_wait_pots:"Still missing on the scale: {pots}",work_finish:"Done",plant_est_hint:"Plant since pot full: growth minus cut leaves. A net or a clip that carries the plant counts as minus.",repot_title:"Repotting",repot_start_hint:'Moving to new pots? Irrigation pauses until you press "Repotting done".',repot_start_q:"Start? Watering stops.",repot_blocked:"End the plant work or the flush first.",repot_running:"Repotting in progress",repot_paused:"The plants get no water until you are done.",repot_next:"Next: {step}",repot_next_size:"enter the new pot size",repot_next_empty:"{pot}: weigh the empty pot",repot_next_substrate:"{pot}: enter the new coco and perlite",repot_next_full:'{pot}: plant, water, then "Pot is full"',repot_next_finish:'press "Repotting done"',repot_go:"Go to repotting",repot_finish:"Repotting done",repot_cancel:"Cancel",repot_size_title:"New pot size",repot_size:"Pot size (litres)",repot_size_saved:"Stored: {v} L",repot_size_invalid:"Enter a number from 0.1 to 50 litres, for example 11 or 6.5.",repot_empty_hint:"Put the new empty pot with saucer and feet on the scale.",repot_substrate_title:"New coco and perlite",repot_substrate_hint:"Weigh only the new coco and perlite that go into this pot.",repot_old:"{v} g from the old pot are added.",repot_old_none:"Nothing is stored for the old pot, so nothing is added.",repot_full_title:"Plant and water",repot_full_hint:'Put the plant in and water until it runs out at the bottom. Wait until it stops dripping, then press "Pot is full".',repot_full_wait:"First weigh the empty pot and enter coco and perlite.",repot_saved:"Stored",repot_pot_done:"done",repot_pot_open:"open",repot_no_value:"The scale of {pot} sends no value. If you finish without it, this pot has to be calibrated once the scale works again.",repot_no_scale:"Plants without a scale: just repot them, there is nothing to enter here.",cal_summary:"full {fc} \xB7 dry {dry}",cal_now:"On the scale now: {w}",cal_stored:"Stored: {v}",cal_stored_all:"Stored: {v}, same value for all pots",cal_open:"Not done yet",cal_empty_title:"Empty pot",cal_empty_hint:"Put the empty pot with saucer and feet on the scale. This starts a new pot: the full weight is measured again.",cal_empty_q:"{pot} empty, {w}?",cal_substrate_title:"Substrate",cal_substrate_hint:"Weigh what goes into this pot, straight from the bag. Moist is fine, do not dry anything.",coco:"Coco (g)",perlite:"Perlite (g)",cal_full_title:"Pot is full",cal_full_hint:"Plant, water until it runs out at the bottom, wait until it stops dripping.",cal_full_q:"{pot} full, {w}?",bucket_level:"about {p} % full ({l} L)",reset_dryback_hint:"Only needed after watering by hand: the dryback counts from the current weight again.",expert_limits:"Expert: safety limits",limit_auto:"automatic",limit_manual:"set by hand",limits_reset:"Back to automatic",ec_delta:"EC runoff \u2212 feed",ec_delta_sub:"Target +0.2 to +1.0, flush from +1.5",above_feed:"above feed",runoff_targets_offset:"Target: feed EC +{lo} to +{hi}, pH {p}",empty_pot:"Save empty pot",bucket:"Runoff bucket",bucket_size:"Bucket size",bucket_size_hint:"0 = no bucket. The level is estimated from the runoff of the weighed pots. From 75 % a warning, from 85 % a red one, from 95 % only emergency shots run.",bucket_emptied:"Bucket emptied",bucket_sub:"{l} L, estimate",pot_off:"Pot not on the scale",lights_on:"Lights on",lights_off:"Lights off",now:"now",night:"Night",p_desc:{P0:"Morning dryback until the first shot",P1:"Ramp up to field capacity",P2:"Hold the peak",P3:"Dryback until lights-on"},in_band:"in target",above:"above target",below:"below target",target_band:"Target {lo}\u2013{hi} {unit}",dryback_now:"Dryback now",substrate_ec:"Substrate EC (est.)",temp_rh:"Temperature / humidity",tank:"Tank",shots:"Shots",last_shot_at:"last {time}",no_shot_today:"no shot yet today",next_training:"Next training",in_days:"in {n} d",tomorrow:"tomorrow",flow_unlearned:"Not learned yet",flow_hint:"Learned from the weight gain of each shot.",planned_none:"Planned at lights-on",missing_runoff_today:"No runoff measured today",missing_runoff_today_hint:"Runoff counts after a shot with drainage.",missing_runoff_log:"No runoff log yet",missing_runoff_log_hint:"Log EC and pH under Root zone.",missing_dli:"No light reading",missing_dli_hint:"Add a PAR sensor or set PPFD at 100 % in Settings.",missing_calibration:"Pots not calibrated",missing_calibration_hint:"Calibrate the pot in the settings.",missing_sensor:"No sensor mapped",missing_training:"No training step planned",missing_history:"No history yet. Charts fill as Home Assistant records data.",missing_nights:"No night dryback recorded yet. It is measured at the first shot of each day.",missing_runoff_days:"No daily runoff recorded yet. Each day is stored at lights-on.",missing_rates:"No rates measured yet (needs a full day with automatic irrigation).",missing_runoff_chart:"No runoff logs yet. Log EC and pH of the runoff to draw this chart.",chart_weight:"Pot weight, last 24 h",fc:"Field capacity",peak_target:"Peak target",dryback_target:"Dryback target",wilt:"Emergency shot",yesterday:"Yesterday",today:"Today",shot:"Shot",pot:"Plant/pot",chart_nights:"Night dryback per night",chart_runoff_days:"Runoff per day (% of substrate)",chart_rates:"Dryback rate (3-day mean)",chart_rate_24h:"Dryback rate, last 24 h",rate_day:"Day (P2)",rate_night:"Night",rate_p0:"Morning (P0)",rates_hint:"Used to plan the last shot so the night dryback lands in target.",chart_ec:"EC: feed, runoff and substrate",chart_ph:"pH: feed vs. runoff",feed_ec:"Feed EC",feed_ph:"Feed pH",runoff_pot:"Runoff {pot}",substrate_est:"Substrate (est.)",ec_ratio:"EC ratio runoff/feed",ph_delta:"pH runoff \u2212 feed",days_no_runoff:"Days without runoff",bias:"Steering bias",neutral:"Neutral",rz_rec:"Next refill",rz_recs:{ok:"Keep as is",log_runoff:"Log runoff first",log_fresh_runoff:"Log fresh runoff",no_runoff:"Get runoff back",root_zone_wet:"Root zone too wet",feed_ec_lower:"Lower feed EC",feed_ec_higher:"Raise feed EC",feed_ph_lower:"Lower feed pH",feed_ph_higher:"Raise feed pH",flush:"Flush"},volume_optional:"mL (optional)",runoff_form_hint:"One row per plant, empty rows are skipped. The steering uses the middle value (median) of all plants, so a single outlier does not shift it. Plants off target are marked in the table.",fresh:"Fresh (caught right after a P2 shot)",vpd_map:"VPD map: temperature \xD7 humidity",vpd_zone:"Target zone",vpd_trail:"Last 24 h",too_humid:"too humid",too_dry:"too dry",chart_climate:"Temperature, humidity, VPD, last 24 h",chart_dli:"DLI today, cumulative",dli_pace:"Target pace",chart_transp:"Transpiration, last 24 h",costs:"Costs",dryback_day:"day",dryback_night:"night",day_target:"By day up to {hi} %",night_target:"Night target {lo}\u2013{hi} %",last_night:"last night {v} %",climate_auto:"Climate automation",climate_status:"Status",climate_temp_now:"Temperature target now",climate_rh_now:"Humidity target now",climate_day_night:"Day {d} \xB7 night {n}",climate_night_active:"night values active",climate_devices:"Devices",climate_no_devices:"No climate device mapped. Add heater, humidifier or exhaust under Settings \u2192 Devices & services \u2192 Precision Grow \u2192 Configure \u2192 Devices.",climate_boost:"heater +{b} \xB0C (VPD low)",climate_off_advice:"Off. It would now: {s}",climate_unavailable:"unavailable",todo_climate_why:"The climate automation cannot fix this with the mapped devices.",todo_water_less_why:"VPD stays low and the air cannot be dried further: P2 waters a little less (bounded).",go_climate:"Open climate",state_on:"on",state_off:"off",todo_auto:"The automation is on it",why:{vpd_high:"Raise the humidity or lower the temperature.",vpd_low:"Dry the air or raise the temperature.",dli_low:"Turn the lamp up or hang it lower.",dli_high:"Dim the lamp or hang it higher.",co2_low:"Check the CO\u2082 supply.",co2_high:"Vent the tent.",dryback_low:"The pot stayed too wet overnight: give the last shot earlier.",dryback_high:"The pot dried back too far overnight: give the last shot later.",peak_missed:"Check the calibration and the dripper flow. If both are right, the plant drinks more than P1 refills: larger pot or less dryback.",pot_off:"Put the pot back. Irrigation goes on 30 minutes after the last pot is back.",scale_missing:"Check the cable and the ESP. Until then the other scales steer, without any scale backup mode starts after an hour.",backup_mode:"Irrigation runs blind on yesterday's times. Check the scales.",bucket_high:'Empty the bucket and press "Bucket emptied".',bucket_critical:"From 95 % on only emergency shots run, at 45 % dryback at the latest.",bucket_full:'Empty the bucket and press "Bucket emptied", then the automation waters as usual.',shot_missing:"Check dripper, hose and pump. The other pots are still watered.",drain_blocked:"Check the drain hole of the saucer. The water has to drip off beside the scale.",pots_apart_thirst:"One pump waters both. Give the thirsty plant a stronger dripper or group similar plants.",pots_apart_dripper:"Clean or replace the dripper of this pot.",calibration_high:"The substrate cannot hold that much. Calibrate this pot again in the settings.",calibration_low:"That is too little for a full pot. Calibrate this pot again in the settings.",calibration_reversed:"Calibrate this pot again: empty pot, substrate, then full."},why_dryback_auto:"The next last shot is planned from the measured rate.",why_root_zone_wet:"The dryback target is raised until the pH recovers.",p_short:{P0:"Morning dryback",P1:"Ramp-up",P2:"Hold",P3:"Dry down"},planned_last:"Last shot planned {time}",shot_kinds:{p1:"P1 shot",p2:"P2 shot",manual:"Manual shot",emergency:"Emergency shot",flush:"Flush shot"},temp_short:"Temperature",rh_short:"Humidity",both_off:"both off target",runoff_target:"Target {lo}\u2013{hi} % of the substrate",substrate_target:"Target {lo}\u2013{hi}, from the feed EC",dli_today:"DLI today",dli_forecast:"forecast {v}",light_left:"{d} of light left",drain_today:"today {v} % of the shot volume",rate:"Rate",tank_low:"almost empty",tank_empty:"empty",per_pot:"per pot",runoff_day:"Runoff",auto_irrigation_hint:"Plans every shot from the pot weight.",irrigation_enabled_hint:"Off = emergency stop. No shot runs, not even a manual one.",plant:"Plant",measured_on:"Date",times_feed:"vs. feed",aged:"stood in the saucer",runoff_ec_target:"Runoff EC target",runoff_targets:"Target: {r} \xD7 feed EC, pH {p}",ph_delta_sub:"Clearly below 0 = root zone too wet",days_no_runoff_sub:"At most 1\u20132 days",climate_switch:"Switch the devices automatically",climate_blueprint:"Do not run it together with the blueprint \u201CVPD climate control\u201D.",light_switch:"Switch the light automatically",light_switch_hint:"Follows the light period, also after a power cut. Turn it off to work in the dark.",climate_waiting:"{what} waiting",climate_same:"Day and night {d}",climate_mode_auto:"automatic",lvpd_note:"For information, control uses the air VPD",co2_note:"Target {lo}\u2013{hi} only with CO\u2082 enrichment",sensor_silent:"Sensor sends no value",no_power:"No power meter mapped",no_power_hint:"Map it under Settings \u2192 Devices & services \u2192 Precision Grow \u2192 Configure \u2192 Power meters.",after_harvest:"Calculated after the harvest",par_mapped:"A PAR sensor is mapped, PPFD comes from there.",zero_off:"0 = not used",report:{title:"Daily report",empty:"The first report arrives the next time the lights go off.",prev:"Previous day",next:"Next day",grow_day:"Grow day {n}",flower_day:"Flower day {n}",partial:"Incomplete: about {h} h without data.",none:"not measured",irrigation:"Irrigation",shots:"Shots",per_plant:"Per plant",total:"Total",runoff:"Runoff",target:"target",root:"Root zone",night_dryback:"Night dryback",pore_ec:"Substrate EC",measurements:"Runoff measurement",plants:"Plants",plant:"Plant",dryback_off:"Dryback at lights-off",climate:"Climate",lights_on:"Lights on",night:"Night",goal:"Target",in_range:"{p} % of light time in range",climate_hint:"Average, below it min to max.",supply:"Light, tank, power",dli:"DLI",tank_left:"Tank left at lights-off",fill:"Tank fill",power:"Power",power_cost:"Power cost",alerts:"Alerts",no_alerts:"No alerts",events:"Events"}},Pr={todo:"Jetzt zu tun",todo_none:"Gerade nichts zu tun.",todo_flower:"Auf 12/12 umstellen",todo_flower_why:"Wachstumszeit erreicht. Ein paar Tage mehr bei 18 h sind kein Problem.",todo_seedling:"S\xE4mling bereit: Wachstum starten",todo_phase:"N\xE4chste Phase starten: {to}",todo_phase_why:"{phase} hat die geplante Dauer erreicht.",todo_flush:"Sp\xFClen empfohlen",todo_runoff:"Abfluss messen",todo_runoff_why:"Die Wurzelzonen-Sch\xE4tzung braucht EC und pH des Abflusses, ein Eintrag pro Pflanze.",todo_fresh_runoff:"Frischen Abfluss messen",todo_fresh_runoff_why:"Der letzte Abfluss stand im Untersetzer. Abfluss direkt nach einem P2-Shot auffangen.",todo_no_runoff:"Seit {days} Tagen kein Abfluss",todo_no_runoff_why:"Ohne Abfluss reichern sich Salze an. Die Steuerung hebt das Abflussziel an.",todo_refill:"Tank auff\xFCllen",todo_refill_mix:"{l} L: CalMag {c} \xB7 Micro {m} \xB7 Bloom {b} mL",todo_training:"{what} {when}",todo_calibrate:"T\xF6pfe kalibrieren",todo_calibrate_why:"Die Automatik braucht den leeren Topf und das Substrat.",auto_full:"Topf-voll-Erkennung",auto_full_hint:"Gie\xDFt, bis ein Shot den Topf nicht mehr schwerer macht. Feldkapazit\xE4t und Pflanzengewicht laufen von selbst mit. Der Abfluss muss neben der Waage abtropfen.",plant_est:"Pflanze seit Topf voll",fc_learned:"wird beim n\xE4chsten vollen Topf gemessen",todo_wilting:"Welkegefahr",todo_wilting_why:"Der Topf liegt unter der Notfall-Shot-Linie. Ein Shot ist eingeplant.",go_rootzone:"Abfluss eintragen",go_nutrients:"Rechner \xF6ffnen",go_settings:"Kalibrieren",go_flush:"Sp\xFClen \xF6ffnen",details:"Details",week:"Woche {n}",day_n:"Tag {n}",grow_day:"Growtag {n}",auto_on:"Automatik an",auto_off:"Automatik aus",locked:"Bew\xE4sserung gesperrt",emergency_only:"Nur Notfall-Shots",paused:"Bew\xE4sserung pausiert",work_start:"Pflanzenarbeit starten",work_hint:"Vor dem Entlauben, Binden oder Rausnehmen oben \u201EPflanzenarbeit starten\u201C dr\xFCcken, am besten nach dem Auff\xFCllen am Morgen, wenn die T\xF6pfe voll sind. Die Bew\xE4sserung pausiert, bis du fertig bist, h\xF6chstens bis 2 Stunden nach der letzten Bewegung auf den Waagen.",work_active:"Pflanzenarbeit: Bew\xE4sserung pausiert",work_running:"Pflanzenarbeit l\xE4uft",work_since:"Bew\xE4sserung pausiert seit {time}",work_end_hint:"Alle T\xF6pfe zur\xFCckstellen, dann \u201EFertig\u201C dr\xFCcken.",work_wait:"Wartet, bis die Waagen ruhig stehen.",work_wait_pots:"Fehlt noch auf der Waage: {pots}",work_finish:"Fertig",plant_est_hint:"Pflanze seit Topf voll: Zuwachs minus Entlaubtes. Tr\xE4gt ein Netz oder Clip die Pflanze mit, z\xE4hlt das als Minus.",repot_title:"Umtopfen",repot_start_hint:"Neue T\xF6pfe? Die Bew\xE4sserung pausiert, bis du \u201EUmtopfen fertig\u201C dr\xFCckst.",repot_start_q:"Starten? Gie\xDFen stoppt.",repot_blocked:"Erst die Pflanzenarbeit oder das Sp\xFClen beenden.",repot_running:"Umtopfen l\xE4uft",repot_paused:"Die Pflanzen bekommen kein Wasser, bis du fertig bist.",repot_next:"Als N\xE4chstes: {step}",repot_next_size:"neue Topfgr\xF6\xDFe eintragen",repot_next_empty:"{pot}: leeren Topf wiegen",repot_next_substrate:"{pot}: neues Coco und Perlite eintragen",repot_next_full:"{pot}: einpflanzen, gie\xDFen, dann \u201ETopf ist voll\u201C",repot_next_finish:"\u201EUmtopfen fertig\u201C dr\xFCcken",repot_go:"Weiter zum Umtopfen",repot_finish:"Umtopfen fertig",repot_cancel:"Abbrechen",repot_size_title:"Neue Topfgr\xF6\xDFe",repot_size:"Topfgr\xF6\xDFe (Liter)",repot_size_saved:"Gespeichert: {v} L",repot_size_invalid:"Bitte eine Zahl von 0,1 bis 50 Liter eintragen, zum Beispiel 11 oder 6,5.",repot_empty_hint:"Den neuen leeren Topf mit Untersetzer und F\xFC\xDFen auf die Waage stellen.",repot_substrate_title:"Neues Coco und Perlite",repot_substrate_hint:"Nur das neue Coco und Perlite wiegen, das in diesen Topf kommt.",repot_old:"Vom alten Topf kommen {v} g dazu.",repot_old_none:"Zum alten Topf ist nichts gespeichert, es kommt nichts dazu.",repot_full_title:"Einpflanzen und gie\xDFen",repot_full_hint:"Pflanze einsetzen und gie\xDFen, bis unten Wasser kommt. Warten, bis nichts mehr tropft, dann \u201ETopf ist voll\u201C dr\xFCcken.",repot_full_wait:"Erst den leeren Topf wiegen und Coco und Perlite eintragen.",repot_saved:"Gespeichert",repot_pot_done:"fertig",repot_pot_open:"offen",repot_no_value:"Die Waage von {pot} sendet keinen Wert. Beendest du das Umtopfen ohne sie, musst du diesen Topf kalibrieren, sobald die Waage wieder geht.",repot_no_scale:"Pflanzen ohne Waage: einfach umtopfen, hier ist nichts einzutragen.",cal_summary:"voll {fc} \xB7 trocken {dry}",cal_now:"Jetzt auf der Waage: {w}",cal_stored:"Gespeichert: {v}",cal_stored_all:"Gespeichert: {v}, gleicher Wert f\xFCr alle T\xF6pfe",cal_open:"Noch offen",cal_empty_title:"Leerer Topf",cal_empty_hint:"Leeren Topf mit Untersetzer und F\xFC\xDFen auf die Waage stellen. Damit beginnt ein neuer Topf: Das volle Gewicht wird neu gemessen.",cal_empty_q:"{pot} leer, {w}?",cal_substrate_title:"Substrat",cal_substrate_hint:"Abwiegen, was in diesen Topf kommt, so wie es aus dem Sack kommt. Feucht ist in Ordnung, nichts trocknen.",coco:"Coco (g)",perlite:"Perlite (g)",cal_full_title:"Topf ist voll",cal_full_hint:"Einpflanzen, gie\xDFen bis unten Wasser kommt, warten bis nichts mehr tropft.",cal_full_q:"{pot} voll, {w}?",bucket_level:"etwa {p} % voll ({l} L)",reset_dryback_hint:"Nur nach Gie\xDFen von Hand n\xF6tig: Der Dryback z\xE4hlt wieder ab dem jetzigen Gewicht.",expert_limits:"Experten: Sicherheitsgrenzen",limit_auto:"automatisch",limit_manual:"von Hand gesetzt",limits_reset:"Zur\xFCck auf automatisch",ec_delta:"EC Abfluss \u2212 Zulauf",ec_delta_sub:"Ziel +0,2 bis +1,0, sp\xFClen ab +1,5",above_feed:"\xFCber Zulauf",runoff_targets_offset:"Ziel: Zulauf-EC +{lo} bis +{hi}, pH {p}",empty_pot:"Leeren Topf speichern",bucket:"Abflusseimer",bucket_size:"Eimergr\xF6\xDFe",bucket_size_hint:"0 = kein Eimer. Der F\xFCllstand wird aus dem Abfluss der gewogenen T\xF6pfe gesch\xE4tzt. Ab 75 % Warnung, ab 85 % rote Warnung, ab 95 % nur noch Notfall-Shots.",bucket_emptied:"Eimer geleert",bucket_sub:"{l} L, gesch\xE4tzt",pot_off:"Topf nicht auf der Waage",lights_on:"Licht an",lights_off:"Licht aus",now:"jetzt",night:"Nacht",p_desc:{P0:"Morgen-Dryback bis zum ersten Shot",P1:"Auff\xFCllen bis Feldkapazit\xE4t",P2:"Peak halten",P3:"Dryback bis Licht an"},in_band:"im Ziel",above:"\xFCber Ziel",below:"unter Ziel",target_band:"Ziel {lo}\u2013{hi} {unit}",dryback_now:"Dryback jetzt",substrate_ec:"Substrat-EC (Sch\xE4tzung)",temp_rh:"Temperatur / Luftfeuchte",tank:"Tank",shots:"Shots",last_shot_at:"letzter {time}",no_shot_today:"heute noch kein Shot",next_training:"N\xE4chstes Training",in_days:"in {n} T",tomorrow:"morgen",flow_unlearned:"Noch nicht gelernt",flow_hint:"Lernt aus dem Gewichtsanstieg jedes Shots.",planned_none:"Wird bei Licht an geplant",missing_runoff_today:"Heute noch kein Abfluss gemessen",missing_runoff_today_hint:"Z\xE4hlt, sobald nach einem Shot Wasser unten herausl\xE4uft.",missing_runoff_log:"Noch kein Abfluss eingetragen",missing_runoff_log_hint:"EC und pH unter Wurzelzone eintragen.",missing_dli:"Kein Lichtwert",missing_dli_hint:"PAR-Sensor zuordnen oder PPFD bei 100 % in den Einstellungen setzen.",missing_calibration:"T\xF6pfe nicht kalibriert",missing_calibration_hint:"Topf in den Einstellungen kalibrieren.",missing_sensor:"Kein Sensor zugeordnet",missing_training:"Kein Trainingsschritt geplant",missing_history:"Noch kein Verlauf. Die Graphen f\xFCllen sich, sobald Home Assistant Daten aufzeichnet.",missing_nights:"Noch kein Nacht-Dryback aufgezeichnet. Er wird beim ersten Shot jedes Tages gemessen.",missing_runoff_days:"Noch kein Tagesabfluss aufgezeichnet. Der Tageswert wird um Mitternacht gespeichert.",missing_rates:"Noch keine Raten gemessen (braucht einen ganzen Tag mit Automatik).",missing_runoff_chart:"Noch kein Abfluss eingetragen. EC und pH des Abflusses eintragen, dann entsteht dieser Graph.",chart_weight:"Topfgewicht, letzte 24 h",fc:"Feldkapazit\xE4t",peak_target:"Peak-Ziel",dryback_target:"Dryback-Ziel",wilt:"Notfall-Shot",yesterday:"Vortag",today:"Heute",shot:"Shot",pot:"Pflanze",chart_nights:"Nacht-Dryback pro Nacht",chart_runoff_days:"Abfluss pro Tag (% vom Substrat)",chart_rates:"Dryback-Rate (3-Tage-Mittel)",chart_rate_24h:"Dryback-Rate, letzte 24 h",rate_day:"Tag (P2)",rate_night:"Nacht",rate_p0:"Morgen (P0)",rates_hint:"Damit wird der letzte Shot geplant, sodass der Nacht-Dryback im Ziel landet.",chart_ec:"EC: Zulauf, Abfluss und Substrat",chart_ph:"pH: Zulauf vs. Abfluss",feed_ec:"Zulauf-EC",feed_ph:"Zulauf-pH",runoff_pot:"Abfluss {pot}",substrate_est:"Substrat (Sch\xE4tzung)",ec_ratio:"EC-Verh\xE4ltnis Abfluss/Zulauf",ph_delta:"pH Abfluss \u2212 Zulauf",days_no_runoff:"Tage ohne Abfluss",bias:"Steuerungstendenz",neutral:"Neutral",rz_rec:"N\xE4chste Tankf\xFCllung",rz_recs:{ok:"So lassen",log_runoff:"Erst Abfluss eintragen",log_fresh_runoff:"Frischen Abfluss eintragen",no_runoff:"Wieder Abfluss erzeugen",root_zone_wet:"Wurzelzone zu nass",feed_ec_lower:"Zulauf-EC senken",feed_ec_higher:"Zulauf-EC erh\xF6hen",feed_ph_lower:"Zulauf-pH senken",feed_ph_higher:"Zulauf-pH erh\xF6hen",flush:"Sp\xFClen"},volume_optional:"mL (optional)",runoff_form_hint:"Eine Zeile pro Pflanze, leere Zeilen werden \xFCbersprungen. Die Steuerung rechnet mit dem mittleren Wert (Median) aller Pflanzen, ein einzelner Ausrei\xDFer verschiebt ihn kaum. Pflanzen neben dem Ziel sind in der Tabelle markiert.",fresh:"Frisch (direkt nach einem P2-Shot aufgefangen)",vpd_map:"VPD-Karte: Temperatur \xD7 Luftfeuchte",vpd_zone:"Zielzone",vpd_trail:"Letzte 24 h",too_humid:"zu feucht",too_dry:"zu trocken",chart_climate:"Temperatur, Luftfeuchte, VPD, letzte 24 h",chart_dli:"DLI heute, aufsummiert",dli_pace:"Ziel-Verlauf",chart_transp:"Transpiration, letzte 24 h",costs:"Kosten",dryback_day:"Tag",dryback_night:"Nacht",day_target:"Tags\xFCber bis {hi} %",night_target:"Nachtziel {lo}\u2013{hi} %",last_night:"letzte Nacht {v} %",climate_auto:"Klimaautomatik",climate_status:"Status",climate_temp_now:"Zieltemperatur jetzt",climate_rh_now:"Ziel-Luftfeuchte jetzt",climate_day_night:"Tag {d} \xB7 Nacht {n}",climate_night_active:"Nachtwerte aktiv",climate_devices:"Ger\xE4te",climate_no_devices:"Kein Klimager\xE4t zugeordnet. Heizung, Befeuchter oder Abluft unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow \u2192 Konfigurieren \u2192 Ger\xE4te zuordnen.",climate_boost:"Heizung +{b} \xB0C (VPD niedrig)",climate_off_advice:"Aus. W\xFCrde jetzt: {s}",climate_unavailable:"nicht erreichbar",todo_climate_why:"Die Klimaautomatik kann das mit den zugeordneten Ger\xE4ten nicht beheben.",todo_water_less_why:"Der VPD bleibt niedrig und die Luft l\xE4sst sich nicht weiter trocknen: P2 gie\xDFt etwas weniger (begrenzt).",go_climate:"Klima \xF6ffnen",state_on:"an",state_off:"aus",todo_auto:"Darum k\xFCmmert sich die Automatik",why:{vpd_high:"Luftfeuchte anheben oder Temperatur senken.",vpd_low:"Luft trocknen oder Temperatur anheben.",dli_low:"Lampe heller stellen oder tiefer h\xE4ngen.",dli_high:"Lampe dimmen oder h\xF6her h\xE4ngen.",co2_low:"CO\u2082-Zufuhr pr\xFCfen.",co2_high:"Zelt l\xFCften.",dryback_low:"Der Topf blieb nachts zu nass: letzten Shot fr\xFCher geben.",dryback_high:"Der Topf wurde nachts zu trocken: letzten Shot sp\xE4ter geben.",peak_missed:"Kalibrierung und Durchfluss pr\xFCfen. Stimmt beides, trinkt die Pflanze mehr, als P1 auff\xFCllt: gr\xF6\xDFerer Topf oder weniger Dryback.",pot_off:"Topf zur\xFCckstellen. 30 Minuten nachdem der letzte Topf wieder steht, geht es weiter.",scale_missing:"Kabel und ESP pr\xFCfen. Bis dahin steuern die anderen Waagen, ohne jede Waage startet nach einer Stunde der Notbetrieb.",backup_mode:"Gegossen wird blind nach den Zeiten von gestern. Waagen pr\xFCfen.",bucket_high:'Eimer leeren und "Eimer geleert" dr\xFCcken.',bucket_critical:"Ab 95 % laufen nur noch Notfall-Shots, sp\xE4testens bei 45 % Dryback.",bucket_full:"Eimer leeren und \u201EEimer geleert\u201C dr\xFCcken, dann gie\xDFt die Automatik normal weiter.",shot_missing:"Tropfer, Schlauch und Pumpe pr\xFCfen. Die anderen T\xF6pfe werden weiter gegossen.",drain_blocked:"Ablaufloch im Untersetzer pr\xFCfen. Das Wasser muss neben der Waage abtropfen.",pots_apart_thirst:"Eine Pumpe gie\xDFt beide. Durstige Pflanze an einen st\xE4rkeren Tropfer oder \xE4hnliche Pflanzen zusammenstellen.",pots_apart_dripper:"Tropfer an diesem Topf reinigen oder tauschen.",calibration_high:"So viel kann das Substrat nicht halten. Diesen Topf in den Einstellungen neu kalibrieren.",calibration_low:"Das ist zu wenig f\xFCr einen vollen Topf. Diesen Topf in den Einstellungen neu kalibrieren.",calibration_reversed:"Diesen Topf neu kalibrieren: leerer Topf, Substrat, dann voll."},why_dryback_auto:"Der n\xE4chste letzte Shot wird nach der gemessenen Rate geplant.",why_root_zone_wet:"Das Dryback-Ziel ist angehoben, bis der pH wieder stimmt.",p_short:{P0:"Morgen-Dryback",P1:"Auff\xFCllen",P2:"Halten",P3:"Abtrocknen"},planned_last:"Letzter Shot geplant {time}",shot_kinds:{p1:"P1-Shot",p2:"P2-Shot",manual:"Shot von Hand",emergency:"Notfall-Shot",flush:"Sp\xFCl-Shot"},temp_short:"Temperatur",rh_short:"Feuchte",both_off:"beides daneben",runoff_target:"Ziel {lo}\u2013{hi} % vom Substrat",substrate_target:"Ziel {lo}\u2013{hi}, aus der Zulauf-EC",dli_today:"DLI heute",dli_forecast:"Prognose {v}",light_left:"noch {d} Licht",drain_today:"heute {v} % der Shot-Menge",rate:"Rate",tank_low:"fast leer",tank_empty:"leer",per_pot:"pro Topf",runoff_day:"Abfluss",auto_irrigation_hint:"Plant jeden Shot nach dem Topfgewicht.",irrigation_enabled_hint:"Aus = Not-Aus. Dann l\xE4uft kein Shot, auch keiner von Hand.",plant:"Pflanze",measured_on:"Datum",times_feed:"zum Zulauf",aged:"stand im Untersetzer",runoff_ec_target:"Ziel Abfluss-EC",runoff_targets:"Ziel: {r} \xD7 Zulauf-EC, pH {p}",ph_delta_sub:"Deutlich unter 0 = Wurzelzone zu nass",days_no_runoff_sub:"H\xF6chstens 1\u20132 Tage",climate_switch:"Ger\xE4te automatisch schalten",climate_blueprint:"Nicht zusammen mit dem Blueprint \u201EVPD climate control\u201C betreiben.",light_switch:"Licht automatisch schalten",light_switch_hint:"Folgt der Lichtzeit, auch nach einem Stromausfall. Zum Arbeiten im Dunkeln ausschalten.",climate_waiting:"{what} wartet",climate_same:"Tag und Nacht {d}",climate_mode_auto:"Automatik",lvpd_note:"Nur zur Info, geregelt wird nach Luft-VPD",co2_note:"Ziel {lo}\u2013{hi} gilt nur mit CO\u2082-Zufuhr",sensor_silent:"Sensor liefert keinen Wert",no_power:"Kein Strommesser zugeordnet",no_power_hint:"Zuordnen unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow \u2192 Konfigurieren \u2192 Strommesser.",after_harvest:"Wird nach der Ernte berechnet",par_mapped:"Ein PAR-Sensor ist zugeordnet, PPFD kommt von dort.",zero_off:"0 = nicht verwendet",report:{title:"Tagesbericht",empty:"Der erste Bericht kommt, wenn das Licht das n\xE4chste Mal ausgeht.",prev:"Vorheriger Tag",next:"N\xE4chster Tag",grow_day:"Grow-Tag {n}",flower_day:"Bl\xFCtetag {n}",partial:"Unvollst\xE4ndig: etwa {h} h ohne Daten.",none:"nicht gemessen",irrigation:"Bew\xE4sserung",shots:"Shots",per_plant:"Pro Pflanze",total:"Gesamt",runoff:"Abfluss",target:"Ziel",root:"Wurzelzone",night_dryback:"Nacht-Dryback",pore_ec:"Substrat-EC",measurements:"Abflussmessung",plants:"Pflanzen",plant:"Pflanze",dryback_off:"Dryback bei Licht aus",climate:"Klima",lights_on:"Licht an",night:"Nacht",goal:"Ziel",in_range:"{p} % der Lichtzeit im Ziel",climate_hint:"Mittel, darunter min bis max.",supply:"Licht, Tank, Strom",dli:"DLI",tank_left:"Tankrest bei Licht aus",fill:"Tankf\xFCllung",power:"Strom",power_cost:"Stromkosten",alerts:"Warnungen",no_alerts:"Keine Warnungen",events:"Ereignisse"}},Er={loading:"Loading\u2026",no_grow:"No grow configured. Add one under Settings \u2192 Devices & services \u2192 Precision Grow.",error:"Could not load grows",saved:"Saved",save_failed:"Saving failed",save:"Save",day:"Day",day_in_phase:"day in phase",tabs:{overview:"Overview",irrigation:"Irrigation",rootzone:"Root zone",climate:"Climate",nutrients:"Nutrients",log:"Grow log",reports:"Reports",settings:"Settings"},ui:Cr,climate:"Climate",light:"Light",irrigation:"Irrigation",temperature:"Temperature",humidity:"Humidity",vpd:"VPD",lvpd:"Leaf VPD",dli:"DLI",brightness:"Brightness",weight:"Pot weight",dryback:"Dryback",shots_today:"Shots today",p_phase:"Day phase",water_temp:"Water temp",level:"Level",target:"target",chart_climate:"Climate 24 h",alerts:"Alerts",no_alerts:"No alerts",irrigation_locked:"Irrigation locked",irrigation_enabled:"Pump released",auto_irrigation:"Automatic irrigation",steering:"Steering",steering_mode:"Steering mode",steering_status:"Steering status",p3_dryback:"Night dryback (P3)",runoff_today:"Runoff today",next_shot:"Next shot",last_shot_planned:"Planned last shot",flow_learned:"Flow per pot",modes:{vegetative:"Vegetative",generative:"Generative",mixed:"EC veg. / dryback gen."},steering_states:{ok:"OK",peak_missed:"Pot not refilled",pot_off:"Paused: pot not on the scale",shot_missing:"Shot does not arrive",drain_blocked:"Check the drain",plant_work:"Plant work: paused",repot:"Repotting: paused",flush_pump:"Flush: move the pump",backup:"Backup mode",wilting:"Wilting risk",substrate_wet:"Substrate still wet",first_dryback:"First dryback",saturated:"Pot saturated",needs_calibration:"Calibrate the pots",inactive_phase:"Inactive in this phase",no_weight:"No weight sensor"},no_data:"No data",feed:"Feed",ec:"EC",ph:"pH",last_runoff:"Last runoff",target_ec:"Target EC",log_runoff:"Log runoff",runoff_ec:"Runoff EC (mS/cm)",runoff_ph:"Runoff pH",volume_ml:"Volume (mL)",ppm:"PPM",note:"Note",chart_feed:"Feed EC / pH 7 days",recommendations:{increase_ec:"Increase EC",keep_ec:"Keep EC",reduce_ec:"Reduce EC",flush:"Flush",check_roots:"Check roots"},mix_title:"Nutrient calculator (Ironhead)",mix_volume:"Litres to refill",mix_calculate:"Calculate",mix_stage:"Stage",mix_stages:{veg:"Veg",bloom:"Bloom",final_flush:"Final flush",seedling:"Seedling (CalMag only)"},mix_reasons:{hold:"hold last feed EC",raise:"raised by 0.2 (2 runoff logs)",lower:"lowered by 0.2 (2 runoff logs)",wait_second_log:"change waits for a 2nd runoff log",recipe:"recipe dose",final_flush:"final flush",seedling:"seedling, CalMag only",input:"entered",no_feed:"no feed"},mix_expected_ec:"Expected EC",mix_estimate:"Estimate: {v} mS/cm per mL/L",mix_dose:"dose",mix_amount:"Amount",mix_order:"Mixing order",mix_water:"Tap water",tap_ec:"Tap water EC",tap_hardness:"Tap hardness",tap_hardness_hint:"\xB0dH from your water supplier, 0 = unknown (full CalMag)",final_flush_days:"Final flush",mix_items:{calmag:"CalMag into the water first",micro:"Micro, stir",bloom:"Bloom, stir (never mix concentrates directly)",stir:"Stir the whole tank",measure_ec:"Measure EC",adjust_ph:"Adjust pH last to {low}\u2013{high}",check_ec:"Check EC again after the pH adjustment",tap_ec_high:"Tap EC {tap_ec} is high: little room for nutrients, consider mixing in RO water",target_unreachable:"Target EC needs {raw_pct} % dose: clamped to {dose_pct} %",dose_clamped:"Target EC needs only {raw_pct} % dose: clamped to {dose_pct} %",final_flush_ec_high:"Expected EC {expected_ec} above the final flush band 0\u20131 mS",hardness_unknown:"Tap hardness unknown: CalMag at full dose",hard_water_ca_mg:"Very hard water (~{ca_mg_l} mg/L Ca): no CalMag; watch Mg (Ca:Mg), add Mg only on symptoms",micro_hard_water:"Above ~70 mg/L Ca the 'Micro Hard Water' variant is meant (dealer info, unverified)",final_flush:"Final flush: no Micro/Bloom, CalMag by tap hardness only, feed EC 0\u20131 mS (Athena)",seedling:"Seedling: no Micro/Bloom yet, CalMag by tap hardness only",flush_rule:"Flush (CCI): 20\u201330 % runoff of the substrate volume with a solution about 0.5 mS below the feed EC",flush_not_water:"Not plain water: coco binds Ca/Mg, so CalMag stays in",flush_ph:"pH {low}\u2013{high}"},flush_title:"Flush",flush_recommended:"Flush recommended",flush_reasons:{ec_ratio_high:"runoff EC ratio far above the band on 2 logs",ph_lockout:"runoff pH outside 5.3\u20136.8 on 2 logs"},flush_status:"Status",flush_states:{idle:"Idle",running:"Running",complete:"Complete",stopped:"Stopped",saucer_full:"Saucer full",lights_off:"Ended: lights off",locked:"Ended: irrigation locked",max_shots:"Ended: shot limit",wait_pump:"Waiting for the pump",wait_tank:"Waiting for the pump",cancelled:"Cancelled"},flush_runoff:"Runoff per pot",flush_shots:"shots",flush_start:"Start flush",flush_move_title:"Put the pump into the flush solution",flush_move_done:"Pump is in the flush solution, start",flush_back_title:"Put the pump back into the tank",flush_back_done:"Pump is back in the tank",flush_paused:"Irrigation is paused until you confirm.",flush_cancel:"Cancel",flush_cancel_hint:"Cancel only while the pump is in the tank: normal irrigation goes on right away.",flush_check:"Check the drain container before flushing!",flush_stop:"Stop flush",flush_recipe:"Flush solution",flush_volume:"Flush volume per pot",flush_volume_hint:"Recommended now: {ml} mL. That refills the pot and gives about {p} % of the substrate as runoff.",flush_applied:"{ml} of {of} mL given",flush_after:{measure_direct:{title:"Measure the runoff right after flushing",why:"Best use the last runoff. It shows whether the flush worked."},direct_ok:{why:"Flush worked: runoff {runoff}, flush solution {given} mS/cm. Measure again tomorrow at the normal watering."},direct_high:{title:"Flush volume was not enough",why:"Runoff {runoff} mS/cm is far above the flush solution ({given}). Flush again or measure tomorrow."},measure_next:{title:"Measure the runoff the day after flushing",why:"At the normal watering. This value counts for the steering."},next_ok:{why:"Runoff after the flush on target: {runoff} mS/cm at feed {given}."},high_tank:{title:"Runoff too high again: dilute the tank",why:"Tank EC {tank} is above the target {target}. Dilute with water and set the pH again. Replace only if pH or mix are no longer right or the solution is old."},high_pot:{title:"Runoff too high again: salt builds up in the pot",why:"The tank EC {tank} is fine, do not replace the tank. More runoff per day helps, if needed a lower feed EC.",why_no_tank:"Measure the tank EC first. If it is fine, more runoff per day helps, if needed a lower feed EC."}},flush_after_title:"Measuring after the flush",tank:{title:"Log the tank",added:"Filled in (L)",added_hint:"0 = only measured or pH corrected",ec:"Measured EC (mS/cm)",ph:"Measured pH",optional:"optional",live:"sensor {v}",use:'Use in "Log the tank"',hint:"The EC you enter becomes the new starting value: the calculator holds it until the runoff suggests otherwise."},flush_after_guide:["Right after it, best the last runoff: it shows whether the flush worked. If the EC is still far above the flush solution, the volume was not enough.","The next day at the normal watering: this value counts for the steering.","Too high again? Do not replace the tank right away, measure the tank EC first.","Tank above the target: dilute with water and set the pH again. Replace only if pH or mix are no longer right or the solution is old.","Tank fine: then salt builds up in the pot. More runoff per day helps, if needed a lower feed EC."],cost_group_today:"Today",cost_group_total:"Whole grow",cost_group_other:"Other costs and result",energy_cost:"Energy cost",cost_avg:"{v} per day on average",cost_total:"Energy cost, total",kwh_total:"Energy used",cost_per_gram:"Cost per gram",extras:"Extra costs",kwh_per_device:"Energy per device, whole grow",chart_cost:"Energy cost, summed up",log_cost:"Log extra cost",amount:"Amount (\u20AC)",recent_costs:"Recent extra costs",harvest:"Harvest",wet_g:"Wet weight (g)",dry_g:"Dry weight (g)",extra_cost:"Extra costs (\u20AC)",drying_loss:"Drying loss",settings_light:"Light",lights_on:"Lights on",photoperiod:"Photoperiod veg",flower_photoperiod:"Photoperiod flower",ppfd_calibration:"PPFD estimate (without PAR sensor)",ppfd_at_full:"PPFD at 100 %",ppfd_ref_distance:"Distance at that measurement",light_distance:"Current lamp distance",ppfd_manual:"PPFD manual",ppfd_hint:"Measure PPFD once at 100 % brightness and note the distance; the panel estimates PPFD from brightness and distance.",settings_phase:"Phase",phase:"Phase",phase_now:"Current phase",apply:"Apply",confirm_phase:"Really change phase?",advance_phase:"Next phase",confirm_advance:"Really next phase?",flower_switch:"12/12 switch",flower_switch_due:"Switch to 12/12 possible (a few more days at 18 h are fine)",confirm_flower:"Switch to 12/12",confirm_flower_q:"Really switch to 12/12?",postpone_flower:"Postpone",postpone_days:"Postpone by",settings_calibration:"Calibration",cal_reservoir:"Reservoir",cal_res_hint:"Save once with an empty and once with a full tank. The distance measured right now is stored.",res_empty:"Empty",res_full:"Full",measured_now:"Measured now",stored:"stored",cal_pot:"Pot weight",reset_dryback:"Reset dryback",leaf_offset:"Leaf cooler than air by",leaf_hint:"Air minus leaf temperature (IR thermometer), for the leaf VPD.",max_shot_seconds:"Max shot duration",max_shots_per_day:"Max shots per day",max_daily_runtime:"Max pump runtime per day",max_saturation:"Max saturation",dripper_flow:"Flow per pot",dripper_flow_hint:"Measure with a measuring cup: run the pump for 60 s and enter the mL collected from one pot. Used to compute the drain per shot.",drain_last:"Runoff last shot",safety_hint:"Emergency brake, for example when a scale hangs and the pump would go on forever. The values come from pot size and flow; only enter something to override them. 0 = no limit where allowed.",settings_grow:"Grow data",container_size:"Container size",tank_volume:"Reservoir volume",power_price:"Power price",settings_tools:"Tools",test_setup:"Test setup",confirm_test_setup:"Really test? Devices switch on briefly",test_pump:"Test pump",confirm_test_pump:"Really run the pump?",no_pump:"No pump assigned",test_result:"Last test",export_csv:"Export CSV",archive_grow:"Archive grow",confirm_archive:"Really archive?",mute_alerts:"Mute alerts (1 h)",phase_timeline:"Phase timeline",flower_day:"Flower day",in_days:"in {n} days",today:"today",diary:"Diary",diary_today:"Today's entry",comment:"Comment",photos:{title:"Photos",add:"Add photos",take:"Take photo",uploading:"Uploading {n} of {total}",uploaded:"Photos uploaded: {n}.",uploaded_local:"Some are kept locally and follow once the storage is reachable.",errors:{too_large:"Too large, the limit is 20 MB",not_an_image:"Not a JPEG, PNG or WebP image",storage:"Could not be saved, check the storage",not_found:"Upload is not available for this grow",failed:"Upload failed, please try again"},empty:"No photos yet. Add the first one in today's entry.",more:"Show more",away:"The storage is not reachable. New photos are kept locally and follow later.",pending:"Photos still waiting for the storage: {n}",alt:"Grow photo from {date}",close:"Close",prev:"Previous",next:"Next",original:"Open original"},no_entries:"No diary entries yet",since:"since",training:{lollipopping:"Lollipopping",defoliation_1:"Defoliation 1",defoliation_2:"Defoliation 2",flush:"Flush",harvest_check:"Harvest check"},phases:{seedling:"Seedling",clone:"Clone",veg:"Veg",stretch:"Stretch",bulk:"Bulk",ripen:"Ripen",drying:"Drying"},climate_states:{off:"Off",ok:"OK",heating:"Heating",cooling:"Cooling",venting:"Venting",dehumidifying:"Dehumidifying",humidifying:"Humidifying",night_cooling:"Cooling down for the night",too_warm_no_cooling:"Too warm, no cooling device",too_cold_no_heater:"Too cold, no heater",too_humid_no_device:"Too humid, no device",too_dry_no_device:"Too dry, no humidifier",humidifier_tank_empty:"Humidifier tank empty",water_less:"VPD low: water less",sensor_error:"Sensor error"},climate_device_names:{heater:"Heater",cooler:"Cooler",humidifier:"Humidifier",dehumidifier:"Dehumidifier",exhaust:"Exhaust",humidifier_fan:"Humidifier fan"},climate_reasons:{to_center:"to the middle of the target",too_cold:"too cold",heater_boost:"heater target raised (VPD low)",too_warm:"too warm",in_band:"in target",too_humid:"too humid",vpd_low:"VPD low",too_dry:"too dry",vpd_high:"VPD high",tank_empty:"tank empty",dehumidifier_on:"dehumidifier running",lockout:"lock after dehumidifier",humidifier_on:"humidifier still on",min_off:"minimum pause",min_on:"minimum run time",unavailable:"unavailable",sensor_error:"sensor error",min_duty:"minimum air exchange",idle:"idle",run_on:"run-on",humidifier_on_fan:"with humidifier"},alert_text:{vpd_high:"VPD too high",vpd_low:"VPD too low",dli_high:"DLI too high",dli_low:"DLI too low",co2_high:"CO\u2082 too high",co2_low:"CO\u2082 too low",dryback_high:"Night dryback (P3) too high",dryback_low:"Night dryback (P3) too low",light_not_on:"Light is off or unreachable during the light period",circulation_off:"Circulation / carbon filter is off or unreachable",reservoir_low:"Reservoir low",reservoir_critical:"Reservoir critically low",irrigation_locked:"Irrigation locked ({reasons})",wilting:"Pot too dry: emergency shot",substrate_wet:"Substrate still wet: P1 delayed",no_runoff:"No runoff for {days} days",root_zone_wet:"Runoff pH below feed pH: root zone too wet",steering_needs_calibration:"Automatic irrigation needs calibration",peak_missed:"Pot not refilled: {ml} mL short",pot_off:"Irrigation paused: {pot} not on the scale",plant_work:"Plant work: irrigation paused",repot:"Repotting: irrigation paused",flush_wait_pump:"Irrigation paused: put the pump into the flush solution",flush_wait_tank:"Irrigation paused: put the pump back into the tank",scale_missing:"No reading from the scale of {pot}",backup_mode:"Backup mode: 70 % of yesterday's shots, no scale",bucket_high:"Runoff bucket about {pct} % full",bucket_critical:"Runoff bucket about {pct} % full: empty it now",bucket_full:"Runoff bucket full: emergency shots only",shot_missing:"No water arrives at {pot}",drain_blocked:"{pot} heavier than possible: runoff stays on the scale",pots_apart_thirst:"{pot} is thirstier than {other} ({points} points)",pots_apart_dripper:"{pot} gets less water than {other} ({points} points)",calibration_high:"Check calibration: {pot} holds {ml} mL water in a {size} mL pot",calibration_low:"Check calibration: {pot} holds only {ml} mL water in a {size} mL pot",calibration_reversed:"Check calibration: {pot} is heavier dry than wet",flower_switch_due:"Switch to 12/12 possible",short_day_detected:"12/12 detected ({hours} h) \u2013 flowering started? Confirm the switch",phase_switch_due:"Phase switch due: {phase} \u2192 {to}",climate_too_warm_no_cooling:"Too warm, no cooling device",climate_too_cold_no_heater:"Too cold, no heater",climate_too_humid_no_device:"Too humid, no dehumidifier or exhaust",climate_too_dry_no_device:"Too dry, no humidifier",climate_humidifier_tank_empty:"Humidifier tank empty",climate_water_less:"VPD low: watering a little less",climate_sensor_error:"Climate automation: temperature/humidity sensor unavailable",pump_stuck_on:"Pump does not switch off: pull the plug",pump_no_start:"Pump does not start: check plug and power",pump_unavailable:"Pump unreachable: no irrigation",emergency_reserve:"Pump time per day used up: emergency shots run on the reserve",emergency_reserve_empty:"Emergency reserve used up: no more water until lights-on"},lock_reasons:{kill_switch:"switched off",pot_off:"pot not on the scale",plant_work:"plant work",repot:"repotting",flush_pump:"pump is being moved",bucket_full:"runoff bucket full",daily_shot_cap:"daily shot limit",daily_runtime_cap:"daily runtime limit",pot_saturated:"pot saturated",substrate_saturated:"substrate saturated",reservoir_critical:"reservoir empty",reservoir_empty:"tank empty (float switch)",reservoir_sensor_unavailable:"tank float switch unavailable"},days:"days",one_day:"1 day",save_empty:"Save as empty",save_full:"Save as full",save_fc:"Pot is full",flush_need:"Needed",flush_need_value:"about {l} L for {n} plants, incl. 1 L reserve for the pump",flush_mix:"Mix",test_states:{pass:"Passed",warning:"Warning",fail:"Failed",running:"Running"},events:{climate_on:"Climate automation on",climate_off:"Climate automation off",light_on:"Light automation on",light_off:"Light automation off",climate_mode:"Climate: {from} \u2192 {to}",phase_auto:"Phase switched automatically: {from} \u2192 {to}",flush_started:"Flush started, target {ml} mL runoff per pot",flush_begun:"Flush started, {ml} mL per pot",flush_ended:"Flush ended ({status}): {shots} shots, runoff {ml} mL",transplanted:"Transplanted: first dryback 50 % before P1",repotted:"Repotted into {l} L pots",runoff:"Runoff {plant}: EC {ec}, pH {ph}",tank_measured:"Tank measured: EC {ec}, pH {ph}",tank_fill:"Tank fill {l} L: EC {ec}, pH {ph}",plant_cut:"{pot}: plant about {g} g lighter on the scale (leaves cut, net or clip)",plant_added:"{pot}: plant about {g} g heavier on the scale (support or clip added)",scale_lost:"Scale of {pot} sends no value",scale_back:"Scale of {pot} is back after {min} min",backup_started:"Backup mode started: 70 % of yesterday's shots",pump_forced_off:"Pump ran too long and was switched off",pump_no_start:"Pump does not start"}},zr={loading:"Lade\u2026",no_grow:"Kein Grow eingerichtet. Unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Precision Grow hinzuf\xFCgen.",error:"Grows konnten nicht geladen werden",saved:"Gespeichert",save_failed:"Speichern fehlgeschlagen",save:"Speichern",day:"Tag",day_in_phase:"Tag in der Phase",tabs:{overview:"\xDCbersicht",irrigation:"Bew\xE4sserung",rootzone:"Wurzelzone",climate:"Klima",nutrients:"N\xE4hrstoffe",log:"Grow-Log",reports:"Berichte",settings:"Einstellungen"},ui:Pr,climate:"Klima",light:"Licht",irrigation:"Bew\xE4sserung",temperature:"Temperatur",humidity:"Luftfeuchte",vpd:"VPD",lvpd:"Blatt-VPD",dli:"DLI",brightness:"Helligkeit",weight:"Topfgewicht",dryback:"Dryback",shots_today:"Shots heute",p_phase:"Tagesphase",water_temp:"Wasser",level:"F\xFCllstand",target:"Ziel",chart_climate:"Klima 24 h",alerts:"Warnungen",no_alerts:"Keine Warnungen",irrigation_locked:"Bew\xE4sserung gesperrt",irrigation_enabled:"Pumpe freigegeben",auto_irrigation:"Automatische Bew\xE4sserung",steering:"Steuerung",steering_mode:"Steuerungsart",steering_status:"Steuerungsstatus",p3_dryback:"Nacht-Dryback (P3)",runoff_today:"Abfluss heute",next_shot:"N\xE4chster Shot",last_shot_planned:"Geplanter letzter Shot",flow_learned:"Durchfluss pro Topf",modes:{vegetative:"Vegetativ",generative:"Generativ",mixed:"EC veg. / Dryback gen."},steering_states:{ok:"OK",peak_missed:"Topf nicht voll",pot_off:"Pausiert: Topf nicht auf der Waage",shot_missing:"Shot kommt nicht an",drain_blocked:"Ablauf pr\xFCfen",plant_work:"Pflanzenarbeit: pausiert",repot:"Umtopfen: pausiert",flush_pump:"Sp\xFClen: Pumpe umstellen",backup:"Notbetrieb",wilting:"Welkegefahr",substrate_wet:"Substrat noch nass",first_dryback:"Erster Dryback",saturated:"Topf ges\xE4ttigt",needs_calibration:"T\xF6pfe kalibrieren",inactive_phase:"In dieser Phase inaktiv",no_weight:"Kein Gewichtssensor"},no_data:"Keine Daten",feed:"N\xE4hrl\xF6sung",ec:"EC",ph:"pH",last_runoff:"Letzter Abfluss",target_ec:"Ziel-EC",log_runoff:"Abfluss erfassen",runoff_ec:"Abfluss-EC (mS/cm)",runoff_ph:"Abfluss-pH",volume_ml:"Menge (mL)",ppm:"PPM",note:"Notiz",chart_feed:"EC / pH N\xE4hrl\xF6sung 7 Tage",recommendations:{increase_ec:"EC erh\xF6hen",keep_ec:"EC beibehalten",reduce_ec:"EC senken",flush:"Sp\xFClen",check_roots:"Wurzeln pr\xFCfen"},mix_title:"N\xE4hrstoffrechner (Ironhead)",mix_volume:"Liter zum Nachf\xFCllen",mix_calculate:"Berechnen",mix_stage:"Stufe",mix_stages:{veg:"Wachstum",bloom:"Bl\xFCte",final_flush:"Endsp\xFClung",seedling:"S\xE4mling (nur CalMag)"},mix_reasons:{hold:"wie letzte Tankf\xFCllung",raise:"um 0,2 erh\xF6ht nach 2 Abfluss-Messungen",lower:"um 0,2 gesenkt nach 2 Abfluss-Messungen",wait_second_log:"\xC4nderung wartet auf die 2. Abfluss-Messung",recipe:"Rezeptdosis",final_flush:"Endsp\xFClung",seedling:"S\xE4mling, nur CalMag",input:"eingegeben",no_feed:"keine D\xFCngung"},mix_expected_ec:"Erwartete EC",mix_estimate:"Sch\xE4tzung: {v} mS/cm je mL/L",mix_dose:"Dosis",mix_amount:"Menge",mix_order:"Mischreihenfolge",mix_water:"Leitungswasser",tap_ec:"Leitungswasser-EC",tap_hardness:"Wasserh\xE4rte",tap_hardness_hint:"Laut Wasserversorger. 0 = unbekannt, dann volle CalMag-Dosis.",final_flush_days:"Endsp\xFClung",mix_items:{calmag:"Zuerst CalMag ins Wasser",micro:"Micro, umr\xFChren",bloom:"Bloom, umr\xFChren (Konzentrate nie direkt mischen)",stir:"Ganzen Tank umr\xFChren",measure_ec:"EC messen",adjust_ph:"pH zuletzt auf {low}\u2013{high} einstellen",check_ec:"EC nach dem pH-Einstellen nochmal pr\xFCfen",tap_ec_high:"Leitungswasser-EC {tap_ec} ist hoch: wenig Spielraum, ggf. Osmosewasser beimischen",target_unreachable:"Ziel-EC braucht {raw_pct} % Dosis: auf {dose_pct} % begrenzt",dose_clamped:"Ziel-EC braucht nur {raw_pct} % Dosis: auf {dose_pct} % begrenzt",final_flush_ec_high:"Erwartete EC {expected_ec} \xFCber dem Endsp\xFCl-Band 0\u20131 mS",hardness_unknown:"Wasserh\xE4rte unbekannt: CalMag in voller Dosis",hard_water_ca_mg:"Sehr hartes Wasser (~{ca_mg_l} mg/L Ca): kein CalMag; auf Mg achten (Ca:Mg), Mg nur bei Mangelsymptomen",micro_hard_water:"\xDCber ~70 mg/L Ca ist 'Micro Hard Water' gedacht (H\xE4ndlerangabe, nicht gepr\xFCft)",final_flush:"Endsp\xFClung: kein Micro/Bloom, CalMag nur nach Wasserh\xE4rte, Zulauf-EC 0\u20131 mS/cm (Athena)",seedling:"S\xE4mling: noch kein Micro/Bloom, CalMag nur nach Wasserh\xE4rte",flush_rule:"Sp\xFClen (CCI): 20\u201330 % Abfluss des Substratvolumens mit einer L\xF6sung ca. 0,5 mS/cm unter der Zulauf-EC",flush_not_water:"Kein reines Wasser: Coco bindet Ca/Mg, CalMag bleibt drin",flush_ph:"pH {low}\u2013{high}"},flush_title:"Sp\xFClen",flush_recommended:"Sp\xFClen empfohlen",flush_reasons:{ec_ratio_high:"Abfluss-EC bei 2 Messungen weit \xFCber dem Ziel",ph_lockout:"Abfluss-pH bei 2 Messungen au\xDFerhalb 5,3\u20136,8"},flush_status:"Status",flush_states:{idle:"Inaktiv",running:"L\xE4uft",complete:"Fertig",stopped:"Gestoppt",saucer_full:"Untersetzer voll",lights_off:"Beendet: Licht aus",locked:"Beendet: Bew\xE4sserung gesperrt",max_shots:"Beendet: Shot-Limit",wait_pump:"Wartet auf die Pumpe",wait_tank:"Wartet auf die Pumpe",cancelled:"Abgebrochen"},flush_runoff:"Abfluss pro Topf",flush_shots:"Shots",flush_start:"Sp\xFClung starten",flush_move_title:"Pumpe in die Sp\xFCl-N\xE4hrl\xF6sung stellen",flush_move_done:"Pumpe steht in der Sp\xFCl-N\xE4hrl\xF6sung, starten",flush_back_title:"Pumpe zur\xFCck in den Tank stellen",flush_back_done:"Pumpe steht wieder im Tank",flush_paused:"Bew\xE4sserung pausiert, bis du best\xE4tigst.",flush_cancel:"Abbrechen",flush_cancel_hint:"Abbrechen nur, wenn die Pumpe im Tank steht: Die normale Bew\xE4sserung l\xE4uft sofort weiter.",flush_check:"Pr\xFCfe vor dem Sp\xFClen den Drain-Beh\xE4lter!",flush_stop:"Sp\xFClung stoppen",flush_recipe:"Sp\xFCl-N\xE4hrl\xF6sung",flush_volume:"Sp\xFClmenge pro Topf",flush_volume_hint:"Empfehlung gerade: {ml} mL. Das f\xFCllt den Topf auf und bringt etwa {p} % vom Substrat als Abfluss.",flush_applied:"{ml} von {of} mL gegeben",flush_after:{measure_direct:{title:"Abfluss direkt nach dem Sp\xFClen messen",why:"Am besten den letzten Abfluss. Er zeigt, ob das Sp\xFClen gewirkt hat."},direct_ok:{why:"Sp\xFClen hat gewirkt: Abfluss {runoff}, Sp\xFCl-N\xE4hrl\xF6sung {given} mS/cm. Morgen beim normalen Gie\xDFen noch einmal messen."},direct_high:{title:"Sp\xFClmenge hat nicht gereicht",why:"Abfluss {runoff} mS/cm liegt weit \xFCber der Sp\xFCl-N\xE4hrl\xF6sung ({given}). Noch einmal sp\xFClen oder morgen messen."},measure_next:{title:"Abfluss am Tag nach dem Sp\xFClen messen",why:"Beim normalen Gie\xDFen. Dieser Wert z\xE4hlt f\xFCr die Steuerung."},next_ok:{why:"Abfluss nach dem Sp\xFClen im Ziel: {runoff} mS/cm bei Zulauf {given}."},high_tank:{title:"Abfluss wieder zu hoch: Tank verd\xFCnnen",why:"Tank-EC {tank} liegt \xFCber dem Ziel {target}. Mit Wasser verd\xFCnnen und pH neu einstellen. Tauschen nur, wenn pH oder Mischung nicht mehr stimmen oder die L\xF6sung alt ist."},high_pot:{title:"Abfluss wieder zu hoch: Salz sammelt sich im Topf",why:"Die Tank-EC {tank} passt, den Tank nicht tauschen. Mehr Abfluss pro Tag hilft, notfalls eine niedrigere Zulauf-EC.",why_no_tank:"Miss zuerst die Tank-EC. Passt sie, hilft mehr Abfluss pro Tag, notfalls eine niedrigere Zulauf-EC."}},flush_after_title:"Nach dem Sp\xFClen messen",tank:{title:"Tank eintragen",added:"Nachgef\xFCllt (L)",added_hint:"0 = nur gemessen oder pH korrigiert",ec:"Gemessene EC (mS/cm)",ph:"Gemessener pH",optional:"optional",live:"Sensor {v}",use:"In \u201ETank eintragen\u201C \xFCbernehmen",hint:"Deine eingetragene EC wird zum neuen Ausgangswert: Der Rechner h\xE4lt sie, bis der Abfluss etwas anderes nahelegt."},flush_after_guide:["Direkt danach, am besten den letzten Abfluss: Er zeigt, ob das Sp\xFClen gewirkt hat. Ist die EC noch weit \xFCber der Sp\xFCl-N\xE4hrl\xF6sung, hat die Menge nicht gereicht.","Am n\xE4chsten Tag beim normalen Gie\xDFen: Dieser Wert z\xE4hlt f\xFCr die Steuerung.","Wieder zu hoch? Den Tank nicht sofort tauschen, zuerst die Tank-EC messen.","Tank \xFCber dem Ziel: mit Wasser verd\xFCnnen und pH neu einstellen. Tauschen nur, wenn pH oder Mischung nicht mehr stimmen oder die L\xF6sung alt ist.","Tank passt: Dann sammelt sich Salz im Topf. Dagegen hilft mehr Abfluss pro Tag, notfalls eine niedrigere Zulauf-EC."],cost_group_today:"Heute",cost_group_total:"Gesamter Grow",cost_group_other:"Sonstiges und Ergebnis",energy_cost:"Stromkosten",cost_avg:"im Schnitt {v} pro Tag",cost_total:"Stromkosten gesamt",kwh_total:"Stromverbrauch",cost_per_gram:"Kosten pro Gramm",extras:"Sonstige Kosten",kwh_per_device:"Stromverbrauch pro Ger\xE4t, gesamter Grow",chart_cost:"Stromkosten, aufsummiert",log_cost:"Kosten erfassen",amount:"Betrag (\u20AC)",recent_costs:"Letzte Kosten",harvest:"Ernte",wet_g:"Nass (g)",dry_g:"Trocken (g)",extra_cost:"Sonstige Kosten (\u20AC)",drying_loss:"Trocknungsverlust",settings_light:"Licht",lights_on:"Licht an",photoperiod:"Photoperiode Wachstum",flower_photoperiod:"Photoperiode Bl\xFCte",ppfd_calibration:"PPFD-Sch\xE4tzung (ohne PAR-Sensor)",ppfd_at_full:"PPFD bei 100 %",ppfd_ref_distance:"Abstand bei dieser Messung",light_distance:"Aktueller Lampenabstand",ppfd_manual:"PPFD manuell",ppfd_hint:"Einmal PPFD bei 100 % Helligkeit messen und den Abstand notieren; daraus sch\xE4tzt die Integration PPFD aus Helligkeit und Abstand.",settings_phase:"Phase",phase:"Phase",phase_now:"Aktuelle Phase",apply:"\xDCbernehmen",confirm_phase:"Phase wirklich \xE4ndern?",advance_phase:"N\xE4chste Phase",confirm_advance:"Wirklich n\xE4chste Phase?",flower_switch:"Umstellung 12/12",flower_switch_due:"Wechsel auf 12/12 m\xF6glich (ein paar Tage mehr mit 18 h sind kein Problem)",confirm_flower:"Auf 12/12 umstellen",confirm_flower_q:"Wirklich auf 12/12?",postpone_flower:"Verschieben",postpone_days:"Verschieben um",settings_calibration:"Kalibrieren",cal_reservoir:"Tank",cal_res_hint:"Einmal bei leerem und einmal bei vollem Tank speichern. \xDCbernommen wird der gerade gemessene Abstand.",res_empty:"Leer",res_full:"Voll",measured_now:"Jetzt gemessen",stored:"gespeichert",cal_pot:"Topfgewicht",reset_dryback:"Dryback zur\xFCcksetzen",leaf_offset:"Blatt k\xFChler als Luft um",leaf_hint:"Lufttemperatur minus Blatttemperatur, mit dem IR-Thermometer gemessen. F\xFCr den Blatt-VPD.",max_shot_seconds:"Max. Shot-Dauer",max_shots_per_day:"Max. Shots pro Tag",max_daily_runtime:"Max. Pumpenlaufzeit pro Tag",max_saturation:"Max. S\xE4ttigung",dripper_flow:"Durchfluss pro Topf",dripper_flow_hint:"Mit einem Messbecher messen: Pumpe 60 s laufen lassen und die Menge (mL) eines Topfes eintragen. Grundlage f\xFCr den Abfluss pro Shot.",drain_last:"Abfluss letzter Shot",safety_hint:"Notbremse, zum Beispiel wenn eine Waage h\xE4ngt und die Pumpe sonst endlos liefe. Die Werte ergeben sich aus Topfgr\xF6\xDFe und Durchfluss, eintragen musst du nur etwas, um sie zu \xFCberschreiben. 0 = unbegrenzt, wo erlaubt.",settings_grow:"Grow-Daten",container_size:"Topfgr\xF6\xDFe",tank_volume:"Tankvolumen",power_price:"Strompreis",settings_tools:"Werkzeuge",test_setup:"Setup testen",confirm_test_setup:"Wirklich testen? Ger\xE4te schalten kurz",test_pump:"Pumpe testen",confirm_test_pump:"Pumpe wirklich starten?",no_pump:"Keine Pumpe zugeordnet",test_result:"Letzter Test",export_csv:"CSV exportieren",archive_grow:"Grow archivieren",confirm_archive:"Wirklich archivieren?",mute_alerts:"Warnungen 1 h stumm",phase_timeline:"Phasenverlauf",flower_day:"Bl\xFCtetag",in_days:"in {n} Tagen",today:"heute",diary:"Tagebuch",diary_today:"Eintrag f\xFCr heute",comment:"Kommentar",photos:{title:"Fotos",add:"Fotos hinzuf\xFCgen",take:"Foto aufnehmen",uploading:"Lade {n} von {total} hoch",uploaded:"Hochgeladene Fotos: {n}.",uploaded_local:"Manche liegen noch lokal. Sie folgen, sobald der Speicher erreichbar ist.",errors:{too_large:"Zu gro\xDF, h\xF6chstens 20 MB",not_an_image:"Kein Bild im Format JPEG, PNG oder WebP",storage:"Konnte nicht gespeichert werden. Pr\xFCf den Speicher",not_found:"F\xFCr diesen Grow ist kein Upload m\xF6glich",failed:"Upload fehlgeschlagen. Versuch es noch mal"},empty:"Noch keine Fotos. F\xFCg das erste beim Eintrag f\xFCr heute hinzu.",more:"Mehr anzeigen",away:"Der Speicher ist nicht erreichbar. Neue Fotos bleiben lokal und folgen sp\xE4ter.",pending:"Fotos, die noch auf den Speicher warten: {n}",alt:"Grow-Foto vom {date}",close:"Schlie\xDFen",prev:"Zur\xFCck",next:"Weiter",original:"Original \xF6ffnen"},no_entries:"Noch keine Tagebucheintr\xE4ge",since:"seit",training:{lollipopping:"Lollipopping",defoliation_1:"Entlauben 1",defoliation_2:"Entlauben 2",flush:"Sp\xFClen",harvest_check:"Erntecheck"},phases:{seedling:"S\xE4mling",clone:"Steckling",veg:"Wachstum",stretch:"Stretch",bulk:"Bl\xFCte",ripen:"Reife",drying:"Trocknung"},climate_states:{off:"Aus",ok:"OK",heating:"Heizt",cooling:"K\xFChlt",venting:"L\xFCftet",dehumidifying:"Entfeuchtet",humidifying:"Befeuchtet",night_cooling:"K\xFChlt f\xFCr die Nacht ab",too_warm_no_cooling:"Zu warm, keine K\xFChlung",too_cold_no_heater:"Zu kalt, keine Heizung",too_humid_no_device:"Zu feucht, kein Ger\xE4t",too_dry_no_device:"Zu trocken, kein Befeuchter",humidifier_tank_empty:"Befeuchter-Tank leer",water_less:"VPD niedrig: weniger gie\xDFen",sensor_error:"Sensorfehler"},climate_device_names:{heater:"Heizung",cooler:"K\xFChlung",humidifier:"Befeuchter",dehumidifier:"Entfeuchter",exhaust:"Abluft",humidifier_fan:"Befeuchter-L\xFCfter"},climate_reasons:{to_center:"l\xE4uft bis zur Zielmitte",too_cold:"zu kalt",heater_boost:"Heizziel angehoben (VPD niedrig)",too_warm:"zu warm",in_band:"im Ziel",too_humid:"zu feucht",vpd_low:"VPD niedrig",too_dry:"zu trocken",vpd_high:"VPD hoch",tank_empty:"Tank leer",dehumidifier_on:"Entfeuchter l\xE4uft",lockout:"Sperre nach Entfeuchter",humidifier_on:"Befeuchter noch an",min_off:"Mindestpause",min_on:"Mindestlaufzeit",unavailable:"nicht erreichbar",sensor_error:"Sensorfehler",min_duty:"Mindest-Luftwechsel",idle:"Ruhe",run_on:"Nachlauf",humidifier_on_fan:"mit Befeuchter"},alert_text:{vpd_high:"VPD zu hoch",vpd_low:"VPD zu niedrig",dli_high:"DLI zu hoch",dli_low:"DLI zu niedrig",co2_high:"CO\u2082 zu hoch",co2_low:"CO\u2082 zu niedrig",dryback_high:"Nacht-Dryback (P3) zu hoch",dryback_low:"Nacht-Dryback (P3) zu niedrig",light_not_on:"Licht ist in der Lichtzeit aus oder nicht erreichbar",circulation_off:"Umluft / Filter ist aus oder nicht erreichbar",reservoir_low:"Tank fast leer",reservoir_critical:"Tank leer",irrigation_locked:"Bew\xE4sserung gesperrt ({reasons})",wilting:"Topf zu trocken: Notfall-Shot",substrate_wet:"Substrat noch nass: P1 verschoben",no_runoff:"Seit {days} Tagen kein Abfluss",root_zone_wet:"Abfluss-pH unter Zulauf-pH: Wurzelzone zu nass",steering_needs_calibration:"Automatik braucht Kalibrierung",peak_missed:"Topf wird nicht voll: es fehlen {ml} mL",pot_off:"Bew\xE4sserung pausiert: {pot} nicht auf der Waage",plant_work:"Pflanzenarbeit: Bew\xE4sserung pausiert",repot:"Umtopfen: Bew\xE4sserung pausiert",flush_wait_pump:"Bew\xE4sserung pausiert: Pumpe in die Sp\xFCl-N\xE4hrl\xF6sung stellen",flush_wait_tank:"Bew\xE4sserung pausiert: Pumpe zur\xFCck in den Tank stellen",scale_missing:"Keine Werte von der Waage {pot}",backup_mode:"Notbetrieb: 70 % der Shots von gestern, keine Waage",bucket_high:"Abflusseimer etwa {pct} % voll",bucket_critical:"Abflusseimer etwa {pct} % voll: jetzt leeren",bucket_full:"Abflusseimer voll: nur noch Notfall-Shots",shot_missing:"Bei {pot} kommt kein Wasser an",drain_blocked:"{pot} schwerer als m\xF6glich: Abfluss bleibt auf der Waage",pots_apart_thirst:"{pot} hat mehr Durst als {other} ({points} Punkte)",pots_apart_dripper:"{pot} bekommt weniger Wasser als {other} ({points} Punkte)",calibration_high:"Kalibrierung pr\xFCfen: {pot} fasst laut Werten {ml} mL Wasser bei {size} mL Topfgr\xF6\xDFe",calibration_low:"Kalibrierung pr\xFCfen: {pot} fasst laut Werten nur {ml} mL Wasser bei {size} mL Topfgr\xF6\xDFe",calibration_reversed:"Kalibrierung pr\xFCfen: {pot} ist trocken schwerer als nass",flower_switch_due:"Wechsel auf 12/12 m\xF6glich",short_day_detected:"12/12 erkannt ({hours} h) \u2013 Bl\xFCte gestartet? Umstellung best\xE4tigen",phase_switch_due:"Phasenwechsel f\xE4llig: {phase} \u2192 {to}",climate_too_warm_no_cooling:"Zu warm, keine K\xFChlung",climate_too_cold_no_heater:"Zu kalt, keine Heizung",climate_too_humid_no_device:"Zu feucht, kein Entfeuchter und keine Abluft",climate_too_dry_no_device:"Zu trocken, kein Befeuchter",climate_humidifier_tank_empty:"Befeuchter-Tank leer",climate_water_less:"VPD niedrig: es wird etwas weniger gegossen",climate_sensor_error:"Klimaautomatik: Temperatur-/Feuchtesensor nicht erreichbar",pump_stuck_on:"Pumpe geht nicht aus: Stecker ziehen",pump_no_start:"Pumpe geht nicht an: Steckdose und Strom pr\xFCfen",pump_unavailable:"Pumpe nicht erreichbar: es wird nicht gegossen",emergency_reserve:"Pumpenzeit f\xFCr heute verbraucht: Notfall-Shots laufen aus der Reserve",emergency_reserve_empty:"Notfall-Reserve verbraucht: kein Wasser mehr bis Licht an"},lock_reasons:{kill_switch:"ausgeschaltet",pot_off:"Topf nicht auf der Waage",plant_work:"Pflanzenarbeit",repot:"Umtopfen",flush_pump:"Pumpe wird umgestellt",bucket_full:"Abflusseimer voll",daily_shot_cap:"Tageslimit Shots",daily_runtime_cap:"Tageslimit Laufzeit",pot_saturated:"Topf ges\xE4ttigt",substrate_saturated:"Substrat ges\xE4ttigt",reservoir_critical:"Tank leer",reservoir_empty:"Tank leer (Schwimmer)",reservoir_sensor_unavailable:"Tank-Schwimmer nicht erreichbar"},days:"Tage",one_day:"1 Tag",save_empty:"Als leer speichern",save_full:"Als voll speichern",save_fc:"Topf ist voll",flush_need:"Bedarf",flush_need_value:"ca. {l} L f\xFCr {n} Pflanzen, inkl. 1 L Reserve f\xFCr die Pumpe",flush_mix:"Mischung",test_states:{pass:"Bestanden",warning:"Warnung",fail:"Fehlgeschlagen",running:"L\xE4uft"},events:{climate_on:"Klimaautomatik an",climate_off:"Klimaautomatik aus",light_on:"Lichtautomatik an",light_off:"Lichtautomatik aus",climate_mode:"Klima: {from} \u2192 {to}",phase_auto:"Phase automatisch gewechselt: {from} \u2192 {to}",flush_started:"Sp\xFClung gestartet, Ziel {ml} mL Abfluss pro Topf",flush_begun:"Sp\xFClung gestartet, {ml} mL pro Topf",flush_ended:"Sp\xFClung beendet ({status}): {shots} Shots, Abfluss {ml} mL",transplanted:"Umgetopft: erster Dryback 50 % vor P1",repotted:"Umgetopft, neue Topfgr\xF6\xDFe {l} L",runoff:"Abfluss {plant}: EC {ec}, pH {ph}",tank_measured:"Tank gemessen: EC {ec}, pH {ph}",tank_fill:"Tankf\xFCllung {l} L: EC {ec}, pH {ph}",plant_cut:"{pot}: Pflanze etwa {g} g leichter auf der Waage (entlaubt, Netz oder Clip)",plant_added:"{pot}: Pflanze etwa {g} g schwerer auf der Waage (St\xFCtze oder Clip dazu)",scale_lost:"Waage {pot} liefert keinen Wert",scale_back:"Waage {pot} nach {min} min wieder da",backup_started:"Notbetrieb gestartet: 70 % der Shots von gestern",pump_forced_off:"Pumpe lief zu lange und wurde abgeschaltet",pump_no_start:"Pumpe geht nicht an"}};function fn(t){return(t||"en").split("-")[0]==="de"?zr:Er}function _(t,e){return t.replace(/\{(\w+)\}/g,(n,r)=>String(e[r]??""))}function Xt(t,e){let n=e.key?t.alert_text[e.key]:void 0;if(!n)return e.message;let r=e.params??{};return _(n,{reasons:(r.reasons??[]).map(s=>t.lock_reasons[s]??s).join(", "),phase:t.phases[r.phase]??r.phase??"",to:r.to?t.phases[r.to]??r.to:"\u2013",days:r.days!=null?String(r.days):"",hours:r.hours!=null?String(r.hours):"",pot:r.pot??"",ml:r.ml!=null?String(r.ml):"",size:r.size!=null?String(r.size):"",other:r.other??"",points:r.points!=null?String(r.points):"",pct:r.pct!=null?String(r.pct):""})}var at=3600*1e3,U=24*at,be=60*1e3,z={s1:"var(--pg-s1)",s2:"var(--pg-s2)",s3:"var(--pg-s3)",s4:"var(--pg-s4)",s5:"var(--pg-s5)",s6:"var(--pg-s6)"},ye=[z.s2,z.s3,z.s4,z.s5];function q(t){if(!t)return null;let e=Date.parse(t);return isNaN(e)?null:e}function Et(t,e=Date.now()){let n=q(t?.lights_on),r=q(t?.lights_off);if(!t||n===null||r===null||r<=n)return null;let s=t.phase_times??{},i=t.phase??"P3",o=q(s.P1)??q(t.first_shot_at)??(i==="P0"?Math.max(e+be,n+at):n+at),u=q(s.P2)??(i==="P1"?Math.max(e+be,o+at):o+2*at),l=q(s.P3)??q(t.planned_last_shot_at)??r-2*at;return i==="P2"&&q(s.P3)===null&&(l=Math.max(e+be,l)),o<n&&(o=n+at),o=Math.min(Math.max(o,n),r),u=Math.min(Math.max(u,o),r),l=Math.min(Math.max(l,u),r),{on:n,off:r,current:i,phases:[["P0",n,o],["P1",o,u],["P2",u,l],["P3",l,r]].filter(([,p,h])=>h>p).map(([p,h,m])=>({phase:p,start:h,end:m,future:h>e}))}}function Ar(t,e,n){let r=`pot${e+1}_weight`;return n&&t.grow.entities[r]?r:"weight"}function gn(t){let e=["weight"],n=t.grow.pots?.length??0;if(n>1)for(let r=1;r<=n;r++)e.push(`pot${r}_weight`);return e}function Jt(t,e=0,n=240,r=!1){let i=t.t.ui,o=Date.now(),u=o-U,l=Ar(t,e,r),d=t.points(l),p=d.filter(([b])=>b>=u),h=d.filter(([b])=>b<u&&b>=u-U).map(([b,x])=>[b+U,x]),m=t.grow.pots?.[e],f=m?.field_capacity??(e===0?t.grow.calibration?.field_capacity??null:null),v=m?.dry_weight??(e===0?t.grow.calibration?.dry_weight??null:null),w=t.grow.history?.pot_targets?.[e],$=w?.w_peak_target??(t.grow.history?.day?.phase==="P1"?f??w?.w_peak:w?.w_peak??f),y=t.band("dryback_p3"),S=[{label:i.today,color:z.s1,points:p,kind:"line"}];h.length&&S.push({label:i.yesterday,color:z.s1,points:h,dashed:!0});let P=[],H=[];if(f!=null&&P.push({y:f,label:i.fc}),w?.w_peak_target!=null&&f!=null&&Math.abs(w.w_peak_target-f)>(v!=null?(f-v)*.06:5)&&P.push({y:w.w_peak_target,label:i.peak_target}),$!=null&&v!=null&&$>v&&y){let b=x=>$-($-v)*(x/100);H.push({label:`${i.dryback_target} ${t.number(y[0],0)}\u2013${t.number(y[1],0)} %`,points:[[u,b(y[1]),b(y[0])],[o,b(y[1]),b(y[0])]]}),P.push({y:b(t.grow.emergency_dryback??y[1]+10),label:i.wilt,tone:"critical"})}let k=[],A=Et(t.grow.history?.day,o);if(A){k.push({start:A.off-U,end:A.on,label:i.night,shade:3}),k.push({start:A.on-U,end:A.off-U,label:i.dryback_day,shade:0});for(let b of A.phases)k.push({start:b.start,end:b.end,label:b.phase,title:i.p_desc[b.phase],shade:b.phase==="P1"?1:0});k.push({start:A.off,end:A.on+U,label:i.night,shade:3})}let g=(t.grow.history?.shots??[]).map(b=>({t:Date.parse(b.ts),label:`${i.shot_kinds[b.kind]??i.shot} ${t.number(b.ml,0)} mL`}));return a`<pg-plot .series=${S} .areas=${H} .rules=${P} .spans=${k} .markers=${g}
    .start=${u} .end=${o} .height=${n} unit="g" .decimals=${0} .lang=${t.lang}
    no-data=${t.has(l)?i.missing_history:t.absent("weight").title}></pg-plot>`}function _n(t){return new Date(`${t}T00:00:00`).getTime()}function bn(t){let e=t.t.ui,n=(t.grow.history?.nights??[]).filter(u=>u.dryback!=null),r=t.band("dryback_p3");if(!n.length)return a`<div class="empty">${e.missing_nights}</div>`;let s=n.map(u=>[_n(u.date),u.dryback]),i=Math.min(s[0][0],Date.now()-14*U),o=s[s.length-1][0]+U;return a`<pg-plot days zero .series=${[{label:t.t.p3_dryback,color:z.s1,points:s,kind:"bars",inBand:u=>!r||u>=r[0]&&u<=r[1]}]} .areas=${r?[{label:t.t.ui.dryback_target,points:[[i,r[0],r[1]],[o,r[0],r[1]]]}]:[]}
    .start=${i} .end=${o} .height=${180} unit="%" .decimals=${1} .lang=${t.lang}></pg-plot>`}function yn(t){let e=t.t.ui,n=(t.grow.history?.runoff_days??[]).filter(u=>u.pct!=null),r=t.band("runoff_pct");if(!n.length)return a`<div class="empty">${e.missing_runoff_days}</div>`;let s=n.map(u=>[_n(u.date),u.pct]),i=Math.min(s[0][0],Date.now()-14*U),o=s[s.length-1][0]+U;return a`<pg-plot days zero .series=${[{label:e.runoff_day,color:z.s1,points:s,kind:"bars",inBand:u=>!r||u>=r[0]&&u<=r[1]}]} .areas=${r?[{label:t.t.target,points:[[i,r[0],r[1]],[o,r[0],r[1]]]}]:[]}
    .start=${i} .end=${o} .height=${170} unit="%" .decimals=${1} .lang=${t.lang}></pg-plot>`}var O={l:40,r:12,t:10,b:30};function vn(t){return .6108*Math.exp(17.27*t/(t+237.3))}function Dr(t,e){return vn(t)*(1-e/100)}function Rr(t,e){return 100*(1-e/vn(t))}var zt=class extends M{constructor(){super(...arguments);this.band=null;this.tempBand=null;this.current=null;this.trail=[];this.labels={zone:"Target",humid:"too humid",dry:"too dry",now:"Now",trail:"24 h"};this.lang="en";this._w=0}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(n=>{let r=Math.round(n[0].contentRect.width);r&&r!==this._w&&(this._w=r)}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}render(){let n=this._w||400,r=Math.round(Math.min(320,Math.max(220,n*.62))),s=n-O.l-O.r,i=r-O.t-O.b,o=[...this.trail.map(g=>g[0]),...this.current?[this.current.t]:[],...this.tempBand??[]],u=Math.floor(Math.min(18,...o)-1),l=Math.ceil(Math.max(32,...o)+1),d=30,p=90,h=g=>O.l+(g-u)/(l-u)*s,m=g=>O.t+i-(Math.min(p,Math.max(d,g))-d)/(p-d)*i,f=40,v=g=>Array.from({length:f+1},(b,x)=>{let L=u+(l-u)*x/f;return[h(L),m(Rr(L,g))]}),w=g=>g.map(([b,x])=>`${b.toFixed(1)},${x.toFixed(1)}`).join(" "),$=c,y=c,S=c;if(this.band){let g=v(this.band[0]),b=v(this.band[1]);$=T`<polygon class="zone" points=${w([...g,...[...b].reverse()])}></polygon>
        <polyline class="iso" points=${w(g)}></polyline><polyline class="iso" points=${w(b)}></polyline>`,y=T`<polygon class="humid" points=${w([...g,[h(l),m(p)],[h(u),m(p)]])}></polygon>`,S=T`<polygon class="dry" points=${w([...b,[h(l),m(d)],[h(u),m(d)]])}></polygon>`}let P=[];for(let g=Math.ceil(u/2)*2;g<=l;g+=n<420?4:2)P.push(g);let H=[30,45,60,75,90],k=this.current,A=k?Dr(k.t,k.rh):null;return a`
      <svg width=${n} height=${r} viewBox="0 0 ${n} ${r}" role="img"
        aria-label=${k?`${this.labels.now}: ${k.t} \xB0C, ${k.rh} %, VPD ${A?.toFixed(2)} kPa`:this.labels.zone}>
        ${y}${S}${$}
        ${this.tempBand?T`<rect class="tband" x=${h(this.tempBand[0])} y=${O.t}
          width=${Math.max(0,h(this.tempBand[1])-h(this.tempBand[0]))} height=${i}></rect>`:c}
        ${H.map(g=>T`<line class="grid" x1=${O.l} x2=${O.l+s} y1=${m(g)} y2=${m(g)}></line>
          <text class="tick" x=${O.l-6} y=${m(g)+4} text-anchor="end">${g} %</text>`)}
        ${P.map(g=>T`<text class="tick" x=${h(g)} y=${r-12} text-anchor="middle">${g}°</text>`)}
        ${this.band?T`
          <text class="region" x=${O.l+8} y=${O.t+16}>${this.labels.humid}</text>
          <text class="region" x=${O.l+s-8} y=${O.t+i-8} text-anchor="end">${this.labels.dry}</text>`:c}
        ${this.trail.length>1?T`<polyline class="trail" points=${w(this.trail.map(([g,b])=>[h(g),m(b)]))}></polyline>`:c}
        ${k?T`<circle class="now-ring" cx=${h(k.t)} cy=${m(k.rh)} r="9"></circle>
          <circle class="now" cx=${h(k.t)} cy=${m(k.rh)} r="5"></circle>`:c}
      </svg>
      <div class="legend">
        ${this.band?a`<span><i class="sw zone"></i>${this.labels.zone} ${this._kpa(this.band[0])}–${this._kpa(this.band[1])} kPa</span>`:c}
        <span><i class="sw trail"></i>${this.labels.trail}</span>
        ${k?a`<span><i class="sw now"></i>${this.labels.now}
          <b>${k.t.toLocaleString(this.lang,{maximumFractionDigits:1})} °C · ${Math.round(k.rh)} % ·
          ${this._kpa(A)} kPa</b></span>`:c}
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
  `;customElements.get("pg-vpd-map")||customElements.define("pg-vpd-map",zt);function pt(t,e){let n=Date.now(),r=n-e*3600*1e3,s=Math.min(...t.map(i=>i.points[0]?.[0]??1/0));return[isFinite(s)?Math.max(r,s):r,n]}function Z(t){return async e=>{e.preventDefault();let n=e.target,r=n.querySelector("button[type=submit]");r&&(r.disabled=!0);try{await t(n)&&n.reset()}finally{r&&(r.disabled=!1)}}}var Mr=5e3,At=class extends M{constructor(){super(...arguments);this.label="";this.confirmLabel="";this.disabled=!1;this._armed=!1}disconnectedCallback(){super.disconnectedCallback(),this._timer&&window.clearTimeout(this._timer)}_click(){if(!this.disabled){if(!this._armed){this._armed=!0,this._timer=window.setTimeout(()=>this._armed=!1,Mr);return}this._timer&&window.clearTimeout(this._timer),this._armed=!1,this.dispatchEvent(new CustomEvent("confirmed",{bubbles:!0,composed:!0}))}}render(){return a`<button class=${this._armed?"armed":""} ?disabled=${this.disabled}
      @click=${this._click}>${this._armed?this.confirmLabel:this.label}</button>`}};At.properties={label:{type:String},confirmLabel:{type:String,attribute:"confirm-label"},disabled:{type:Boolean},_armed:{state:!0}},At.styles=I`
    button { font: inherit; font-size: 14px; font-weight: 500; cursor: pointer; min-height: 40px; padding: 8px 18px;
      border-radius: 8px; border: none; background: var(--primary-color); color: var(--text-primary-color, #fff); }
    button:hover:not(:disabled) { background: color-mix(in srgb, var(--primary-color) 88%, var(--primary-text-color)); }
    button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    button.armed { background: var(--error-color, #db4437); color: #fff; }
    button.armed:hover:not(:disabled) { background: var(--error-color, #db4437); }
    button:disabled { opacity: 0.5; cursor: default; }
  `;customElements.get("pg-confirm-button")||customElements.define("pg-confirm-button",At);var wn={critical:0,warning:1,info:2};function Qt(t,e){return t.state(e)?.state==="on"}function V(t,e,n){return a`<button class="action" @click=${()=>t.goTab(e)}>${n}</button>`}function Lr(t){let n=t.state("mix_micro_ml")?.attributes;if(n?.volume_l)return _(t.t.ui.todo_refill_mix,{l:t.number(n.volume_l,1),c:t.number(t.num("mix_calmag_ml")??0,1),m:t.number(t.num("mix_micro_ml")??0,1),b:t.number(t.num("mix_bloom_ml")??0,1)})}function Y(t){let e=t.state("flush_status")?.state;return e==="wait_pump"||e==="wait_tank"?e:null}function Dt(t){return t.state("flush_status")?.attributes.check??null}function ve(t,e){let n=t.t.flush_after[e.step],r=e.step==="high_pot"&&e.tank_ec==null?t.t.flush_after.high_pot.why_no_tank:n.why,s=i=>i==null?"\u2013":t.number(i,2,!0);return{title:n.title,why:_(r,{runoff:s(e.runoff_ec),given:s(e.given_ec),tank:s(e.tank_ec),target:s(e.target_ec)})}}function Rt(t){let e=t.state("irrigation_locked")?.attributes.reasons??[];return e.length===1&&e[0]==="bucket_full"}function Mt(t){return!!t.grow.work||t.state("steering_status")?.state==="plant_work"}function we(t){let e=t.t,n=e.ui,r=[],s=t.state("steering_status")?.state;s==="wilting"&&r.push({severity:"critical",title:n.todo_wilting,why:n.todo_wilting_why,covers:["wilting"],action:a`<button class="action" @click=${()=>t.goTab("irrigation")}>${n.details}</button>`});let i=t.state("irrigation_locked")?.attributes.reasons??[],o=i.filter(y=>y!=="pot_off"&&y!=="plant_work"&&y!=="repot"&&y!=="flush_pump");Qt(t,"irrigation_locked")&&(o.length||!i.length)&&!Rt(t)&&r.push({severity:"critical",title:n.locked,covers:["irrigation_locked"],why:o.map(y=>e.lock_reasons[y]??y).join(", "),action:a`<button class="action" @click=${()=>t.moreInfo("irrigation_locked")}>${n.details}</button>`});let u=(t.state("alert_level")?.attributes.items??[]).map(y=>y.key),l=u.includes("reservoir_critical")?"critical":u.includes("reservoir_low")?"low":void 0;if(l&&r.push({severity:l==="critical"?"critical":"warning",title:n.todo_refill,why:Lr(t),covers:["reservoir_low","reservoir_critical"],action:V(t,"nutrients",n.go_nutrients)}),s==="needs_calibration"&&r.push({severity:"warning",title:n.todo_calibrate,why:n.todo_calibrate_why,covers:["steering_needs_calibration"],action:V(t,"settings",n.go_settings)}),Qt(t,"flush_recommended")&&!Y(t)&&t.state("flush_status")?.state!=="running"){let y=t.state("flush_recommended")?.attributes.reason;r.push({severity:"warning",title:n.todo_flush,why:e.flush_reasons[y]??y,action:V(t,"nutrients",n.go_flush)})}if(Qt(t,"phase_switch_due")){let y=t.state("phase_switch_due")?.attributes??{},S=t.grow.phase==="seedling";r.push({severity:"info",title:S?n.todo_seedling:_(n.todo_phase,{to:e.phases[y.switch_to]??y.switch_to??""}),why:_(n.todo_phase_why,{phase:e.phases[t.grow.phase]??t.grow.phase}),covers:["phase_switch_due"],action:C(t,"advance_phase",e.advance_phase,e.confirm_advance)})}Qt(t,"flower_switch_due")&&r.push({severity:"info",title:n.todo_flower,why:n.todo_flower_why,covers:["flower_switch_due","short_day_detected"],action:a`${C(t,"confirm_flower",e.confirm_flower,e.confirm_flower_q)}
        ${C(t,"postpone_flower",e.postpone_flower)}`});let d=Dt(t),p=!!d&&["measure_direct","direct_ok","direct_high","measure_next"].includes(d.step);if(d){let{title:y,why:S}=ve(t,d);if(y){let P=d.step==="measure_direct"||d.step==="measure_next";r.push({severity:P?"info":"warning",title:y,why:S,action:P?V(t,"rootzone",n.go_rootzone):d.step==="high_pot"?V(t,"irrigation",n.details):V(t,"nutrients",n.go_nutrients)})}}let h=t.state("rootzone_recommendation")?.state;(h==="log_runoff"||h==="log_fresh_runoff")&&!p?r.push({severity:"info",title:h==="log_runoff"?n.todo_runoff:n.todo_fresh_runoff,why:h==="log_runoff"?n.todo_runoff_why:n.todo_fresh_runoff_why,action:V(t,"rootzone",n.go_rootzone)}):h==="no_runoff"&&r.push({severity:"warning",title:_(n.todo_no_runoff,{days:t.num("days_without_runoff")??""}),why:n.todo_no_runoff_why,covers:["no_runoff"],action:V(t,"irrigation",n.details)});let m=xe(t);m&&r.push({severity:m==="sensor_error"?"critical":m==="water_less"?"info":"warning",title:e.climate_states[m]??m,why:m==="water_less"?n.todo_water_less_why:n.todo_climate_why,covers:[`climate_${m}`],action:V(t,"climate",n.go_climate)});let f=t.state("next_training_event"),v=f?.attributes.in_days;f&&f.state!=="unknown"&&f.state!=="unavailable"&&v!=null&&v<=1&&r.push({severity:"info",covers:[],title:_(n.todo_training,{what:e.training[f.state]??f.state,when:v<=0?e.today:n.tomorrow}),action:a`<button class="action" @click=${()=>t.goTab("log")}>${n.details}</button>`});let w=new Set([...r.flatMap(y=>y.covers??[]),"plant_work","repot","flush_wait_pump","flush_wait_tank",...t.grow.repot?["steering_needs_calibration"]:[]]),$=t.state("alert_level")?.attributes.items??[];for(let y of $)y.key&&w.has(y.key)||r.push({severity:y.severity==="critical"?"critical":y.severity==="warning"?"warning":"info",title:Xt(e,y),...Nr(t,y.key??"")});return r.sort((y,S)=>wn[y.severity]-wn[S.severity])}function Nr(t,e){let r=t.t.ui,s=t.state("auto_irrigation")?.state==="on"&&t.state("irrigation_locked")?.state!=="on";if(e==="vpd_high"||e==="vpd_low"){let o=t.state("climate_status")?.state;if(o&&o!=="off"&&!xe(t))return{auto:!0,why:`${r.climate_auto}: ${$e(t)}`}}if(s&&(e==="dryback_high"||e==="dryback_low"))return{auto:!0,why:r.why_dryback_auto};if(s&&e==="substrate_wet")return{auto:!0};if(e==="root_zone_wet")return{auto:s,why:r.why_root_zone_wet};let i=r.why[e];return e==="bucket_high"||e==="bucket_critical"||e==="bucket_full"?{why:i,action:C(t,"bucket_emptied",r.bucket_emptied)}:e==="peak_missed"||e.startsWith("calibration_")?{why:i,action:V(t,"settings",r.go_settings)}:{why:i}}function xn(t){let e=we(t),n=t.t.ui;if(!e.length)return a`<section class="todo calm" aria-label=${n.todo}>
      <span class="sev ok"></span><span>${n.todo_none}</span>
    </section>`;let r=e.filter(i=>!i.auto),s=e.filter(i=>i.auto);return a`<section class="card todo" aria-label=${n.todo}>
    ${r.length?a`<h2>${n.todo} <span class="count">${r.length}</span></h2>${$n(r)}`:a`<h2><span class="sev ok"></span>${n.todo_none}</h2>`}
    ${s.length?a`<h3>${n.todo_auto}</h3>${$n(s)}`:c}
  </section>`}function $n(t){return a`<ul>
    ${t.map(e=>a`<li class=${e.severity}>
      <span class="sev ${e.auto?"info":e.severity}" aria-hidden="true"></span>
      <div class="what">
        <div class="ttl">${e.title}</div>
        ${e.why?a`<div class="why">${e.why}</div>`:c}
      </div>
      ${e.action?a`<div class="do">${e.action}</div>`:c}
    </li>`)}
  </ul>`}var kn={weight:48},Hr={optimal:"ok",ok:"ok",high:"warning",low:"warning",warning:"warning",critical:"critical"};function ct(t,e){let n=t.state(e)?.state;return n?Hr[n]:void 0}function ke(t,e){let n=t.state(e);if(!n||n.state==="unknown"||n.state==="unavailable")return null;let r=new Date(n.state);if(isNaN(r.getTime()))return null;let s=r.toLocaleTimeString(t.lang,{hour:"2-digit",minute:"2-digit"}),i=new Date;return i.setDate(i.getDate()+1),r.toDateString()===i.toDateString()?`${t.t.ui.tomorrow} ${s}`:s}function ht(t){return t.state("light_elapsed_pct")?.attributes.light_on}function Br(t,e){if(!e)return null;let n=new Date(e);return isNaN(n.getTime())?null:n.toLocaleTimeString(t.lang,{hour:"2-digit",minute:"2-digit"})}function Fr(t){return t.state("steering_status")?.state==="needs_calibration"||!t.grow.sources?.sensor_weight}var Or=1.5;function Ir(t){let e=t.state("p_phase")?.state,n=t.state("steering_bias")?.attributes.p2_trigger_pct;return(e==="P1"||e==="P2")&&typeof n=="number"?[0,n+Or]:null}function Se(t){let e=t.t.ui,n=t.band("dryback_p3"),r=Ir(t),s=r??n,i=t.grow.history?.day?.p3_dryback??t.num("p3_dryback"),o=t.state("p_phase")?.state,u=o==="P2"&&r!==null,l=ht(t),d=l===!1||l==null&&t.state("dryback_status")?.state==="waiting",p=t.state("steering_status")?.state,h=[r?_(e.day_target,{hi:t.number(r[1],1)}):"",n?_(e.night_target,{lo:t.number(n[0],0),hi:t.number(n[1],0)}):"",i!=null?_(e.last_night,{v:t.number(i,1)}):""].filter(Boolean).join(" \xB7 ");return t.reading({key:"dryback_pct",label:e.dryback_now,value:t.num("dryback_pct"),unit:"%",band:s,sub:h,neutral:!u,word:u?void 0:e.p_short[o??""]??(d?e.dryback_night:e.dryback_day),status:p==="wilting"?"critical":void 0,missing:p==="pot_off"||p==="plant_work"||p==="repot"||p==="flush_pump"?{title:p==="pot_off"?e.pot_off:p==="flush_pump"?t.t.flush_paused:p==="repot"?e.repot_running:e.work_active}:t.silent("weight")?t.absent("weight"):Fr(t)||t.num("dryback_pct")===null?{title:e.missing_calibration,hint:e.missing_calibration_hint,tab:"settings"}:null})}function Te(t){let e=t.band("runoff_pct");return e?_(t.t.ui.runoff_target,{lo:t.number(e[0],0),hi:t.number(e[1],0)}):void 0}function Ce(t){let e=t.t.ui,n=t.num("runoff_today_pct");return t.reading({key:"runoff_today_pct",label:t.t.runoff_today,value:n,unit:"%",band:t.band("runoff_pct"),sub:Te(t),missing:n===null?{title:e.missing_runoff_today,hint:e.missing_runoff_today_hint}:null})}function te(t){let e=t.state("ec_ratio")?.attributes.target_offset;return Array.isArray(e)?[e[0],e[1]]:null}function Pe(t,e=t.num("feed_ec")){let n=te(t);if(n)return e?[e+n[0],e+n[1]]:null;let r=t.state("ec_ratio")?.attributes.target_band;return Array.isArray(r)&&e?[r[0]*e,r[1]*e]:null}function Ee(t,e){let n=t.t.ui,r=t.num("substrate_ec_estimate"),s=t.num("feed_ec"),i=t.num("ec_ratio"),o=t.state("ec_ratio")?.attributes.delta,u=Pe(t,r!==null&&typeof o=="number"?r-o:r!==null&&i?r/i:s);return t.reading({key:"substrate_ec_estimate",label:n.substrate_ec,value:r,unit:"mS/cm",decimals:2,band:u,tab:e,sub:u?_(n.substrate_target,{lo:t.number(u[0],1,!0),hi:t.number(u[1],1,!0)}):void 0,missing:r===null?{title:n.missing_runoff_log,hint:n.missing_runoff_log_hint,tab:"rootzone"}:null})}function ze(t){let e=t.band("vpd"),n=t.t.phases[t.state("steering_mode")?.attributes.climate_phase??t.grow.phase];return t.reading({key:"vpd",label:t.t.vpd,value:t.num("vpd"),unit:"kPa",decimals:2,band:e,sub:e?[`${t.t.target} ${t.number(e[0],1,!0)}\u2013${t.number(e[1],1,!0)} kPa`,n].filter(Boolean).join(" \xB7 "):void 0,status:ct(t,"vpd_status")})}function Wr(t){let e=t.t.ui,n=t.num("temperature"),r=t.num("humidity"),s=t.climateBand("temp"),i=t.climateBand("rh"),o=[[e.temp_short,it(n,s)],[e.rh_short,it(r,i)]].filter(([,d])=>d==="above"||d==="below").map(([d,p])=>`${d} ${p==="above"?e.above:e.below}`),u=!["in",null].includes(it(r,i)),l=[s?`${t.number(s[0],1)}\u2013${t.number(s[1],1)} \xB0C`:"",i?`${t.number(i[0],0)}\u2013${t.number(i[1],0)} %`:""].filter(Boolean).join(" \xB7 ");return t.reading({key:"temperature",label:e.temp_rh,value:n,band:s,tab:"climate",status:o.length?"warning":s||i?"ok":void 0,word:o.length>1?e.both_off:o[0]??(s||i?e.in_band:""),text:n===null?void 0:a`${t.number(n,1)}<small>°C</small> · ${r===null?"\u2013":t.number(r,u?1:0)}<small>%</small>`,sub:l?`${t.t.target} ${l}`:void 0,missing:n===null?t.absent("temperature"):null})}function Ae(t){let e=t.t.ui,n=t.num("dli"),[r,s]=t.grow.dli_target,i=t.num("light_remaining"),o=r!=null&&s!=null?[r,s]:null,u=t.state("dli")?.attributes.projected??null,l=ht(t)===!0;return t.reading({key:"dli",label:e.dli_today,value:n,unit:"mol/m\xB2",band:o,scaleValue:u,neutral:u===null,status:u===null?void 0:ct(t,"dli_status"),sub:[o?`${t.t.target} ${t.number(r,0)}\u2013${t.number(s,0)}`:"",l&&u!==null?_(e.dli_forecast,{v:t.number(u,0)}):"",l&&i!=null&&i>0?_(e.light_left,{d:t.duration(i)}):""].filter(Boolean).join(" \xB7 "),missing:n===null?{title:e.missing_dli,hint:e.missing_dli_hint,tab:"settings"}:null})}function Ur(t){let e=t.t.ui,n=t.num("reservoir_pct"),r=t.num("reservoir_liters"),s=t.state("reservoir_status")?.state;return t.reading({key:"reservoir_pct",label:e.tank,value:n,meter:n,text:n===null?void 0:a`${t.number(n,0)}<small>%</small>${r!==null?a` · ${t.number(r,1)}<small>L</small>`:""}`,status:s==="critical"?"critical":s==="low"||s==="warning"?"warning":void 0,word:s==="critical"?e.tank_empty:s==="low"||s==="warning"?e.tank_low:void 0,sub:t.num("water_temp")!==null?`${t.t.water_temp} ${t.fmt("water_temp")}`:void 0,missing:n===null?t.absent("reservoir_pct"):null})}function De(t){let e=t.t.ui,n=t.state("auto_irrigation")?.state==="on",r=ke(t,"next_shot"),s=Br(t,t.grow.history?.day?.last_shot_at),i=t.num("irrigation_shots_today"),o=t.grow.history?.shots?.some(u=>Date.parse(u.ts)>=Date.parse(t.grow.history?.day?.lights_on??""))??!1;return t.reading({key:"next_shot",label:t.t.next_shot,tab:"irrigation",text:r??(n?"\u2013":e.auto_off),sub:[o&&s?_(e.last_shot_at,{time:s}):e.no_shot_today,i!==null?`${t.number(i,0)} ${t.t.shots_today}`:""].filter(Boolean).join(" \xB7 ")})}function Vr(t){let e=t.t.ui,n=t.state("next_training_event");if(!n||n.state==="unknown"||n.state==="unavailable")return t.reading({label:e.next_training,missing:{title:e.missing_training,tab:"log"}});let r=n.attributes.in_days;return t.reading({key:"next_training_event",label:e.next_training,text:t.t.training[n.state]??n.state,sub:r==null?void 0:r<=0?t.t.today:r===1?e.tomorrow:_(t.t.in_days,{n:r})})}function Sn(t){let e=t.t.ui,n=we(t).length>0;return a`
    <div class="ov wide ${n?"":"calm"}">
    ${xn(t)}
    <section class="readings ov-read" aria-label=${t.t.tabs.overview}>
      ${Se(t)}
      ${Ce(t)}
      ${Ee(t,"rootzone")}
      ${ze(t)}
      ${Wr(t)}
      ${Ae(t)}
      ${Ur(t)}
      ${De(t)}
      ${Vr(t)}
    </section>
    </div>
    <section class="card wide">
      <h2>${e.chart_weight}</h2>
      ${Jt(t,0,260)}
    </section>`}function Tn(t){let e={dryback_rate:24};for(let n of gn(t))e[n]=48;return e}var mt=0;function ft(t,e,n,r="",s=c){let i=t.grow.entities[e],o=i?t.hass.states[i]:void 0;return!i||!o?c:a`<div class="row">
    <span>${n}${r?a`<small>${r}</small>`:c}</span>${s}
    <ha-switch .checked=${o.state==="on"} aria-label=${n}
      @change=${()=>t.hass.callService("switch","toggle",{entity_id:i})}></ha-switch>
  </div>`}function Gr(t){let e=t.t,n=e.ui,r=t.state("irrigation_locked")?.state==="on",s=t.state("steering_mode")?.state,i=t.state("steering_status")?.state,o=ht(t)===!1?null:ke(t,"last_shot_planned"),u=t.num("flow_learned");return a`<section class="card wide">
    <h2>${e.steering}</h2>
    <div class="switches">
      ${ft(t,"auto_irrigation",e.auto_irrigation,n.auto_irrigation_hint)}
      ${ft(t,"auto_full",n.auto_full,n.auto_full_hint)}
      ${ft(t,"irrigation_enabled",e.irrigation_enabled,n.irrigation_enabled_hint,r?a`<span class="badge critical">${Rt(t)?n.emergency_only:e.irrigation_locked}</span>`:c)}
    </div>
    <p class="muted">${n.work_hint}</p>
    <div class="readings three">
      ${Se(t)}
      ${t.reading({key:"p3_dryback",label:e.p3_dryback,value:t.num("p3_dryback"),unit:"%",band:t.band("dryback_p3"),status:ct(t,"dryback_status"),missing:t.num("p3_dryback")===null?{title:n.missing_nights}:null})}
      ${Ce(t)}
      ${De(t)}
      ${t.reading({key:"last_shot_planned",label:e.last_shot_planned,text:o??void 0,missing:o?null:{title:n.planned_none}})}
      ${t.reading({key:"drain_last",label:e.drain_last,value:t.num("drain_last"),decimals:0,sub:t.num("drain_today_pct")!==null?_(n.drain_today,{v:t.number(t.num("drain_today_pct"),0)}):void 0})}
      ${t.reading({key:"steering_mode",label:e.steering_mode,text:s?e.modes[s]??s:void 0})}
      ${t.reading({key:"steering_status",label:e.steering_status,text:i?e.steering_states[i]??i:void 0,status:i==="wilting"||i==="shot_missing"?"critical":i==="ok"?"ok":i?"warning":void 0})}
      ${t.reading({key:"flow_learned",label:e.flow_learned,value:u,decimals:0,missing:u===null?{title:n.flow_unlearned,hint:n.flow_hint}:null})}
      ${t.num("runoff_bucket")!==null?t.reading({key:"runoff_bucket",label:n.bucket,value:t.num("runoff_bucket"),unit:"%",decimals:0,band:[0,75],status:(t.num("runoff_bucket")??0)>=85?"critical":(t.num("runoff_bucket")??0)>=75?"warning":void 0,sub:_(n.bucket_sub,{l:t.number(t.state("runoff_bucket")?.attributes.liters??0,1)})}):c}
    </div>
    ${t.num("runoff_bucket")!==null?a`<div class="actions">${C(t,"bucket_emptied",n.bucket_emptied)}</div>`:c}
  </section>`}function jr(t){let e=t.grow.pots??[];return e.length<2?c:(mt>=e.length&&(mt=0),a`<div class="potsel" role="tablist" aria-label=${t.t.ui.pot}>
    ${e.map((n,r)=>a`<button role="tab" aria-selected=${r===mt}
      class=${r===mt?"on":""} @click=${()=>{mt=r,t.refresh()}}>${n.name}</button>`)}
  </div>`)}function Zr(t){let e=t.grow.pots??[];if(e.length<2)return c;let n=t.t,r=(i,o=0,u="")=>i==null?"\u2013":`${t.number(i,o)}${u}`,s=i=>i==null?"\u2013":`${i>0?"+":""}${t.number(i,0)} g`;return a`<table class="tbl pots">
    <thead><tr><th>${n.ui.pot}</th><th>${n.weight}</th><th>${n.dryback}</th><th>${n.runoff_today}</th><th>${n.ui.fc}</th><th>${n.ui.plant_est}</th></tr></thead>
    <tbody>${e.map(i=>a`<tr>
      <td>${i.name}</td>
      <td data-label=${n.weight}>${i.on_scale===!1?n.ui.pot_off:r(i.weight,0," g")}</td>
      <td data-label=${n.dryback}>${r(i.dryback_pct,1," %")}</td>
      <td data-label=${n.runoff_today}>${r(i.runoff_today_pct,1," %")}</td>
      <td data-label=${n.ui.fc}>${r(i.field_capacity,0," g")}</td>
      <td data-label=${n.ui.plant_est}>${s(i.plant_g)}</td></tr>`)}</tbody>
  </table>
  ${e.some(i=>i.plant_g!=null)?a`<p class="muted">${n.ui.plant_est_hint}</p>`:c}`}function Kr(t){let e=t.t.ui,n=t.grow.dryback_rates??{},r=["day","night","p0"].some(u=>n[u]!=null),s=t.points("dryback_rate"),i=Date.now(),o=(u,l)=>t.reading({label:l,value:n[u]??null,unit:"%/h",decimals:1,fixed:!0,missing:n[u]==null?{title:e.missing_rates}:null});return a`<section class="card wide">
    <h2>${e.chart_rates}</h2>
    ${r?a`<div class="readings three">${o("day",e.rate_day)}${o("night",e.rate_night)}${o("p0",e.rate_p0)}</div>
      <p class="muted">${e.rates_hint}</p>`:a`<p class="empty">${e.missing_rates}</p>`}
    <h3>${e.chart_rate_24h}</h3>
    <pg-plot .series=${[{label:e.rate,color:z.s1,points:s,kind:"step"}]}
      .start=${i-24*3600*1e3} .end=${i} .height=${150} unit="%/h" .decimals=${1} .lang=${t.lang}
      no-data=${t.has("dryback_rate")?e.missing_history:t.absent("dryback_rate").title}></pg-plot>
  </section>`}function Cn(t){let e=t.t.ui,n=t.grow.pots??[],r=n.length>1?Math.min(mt,n.length-1):0,s=t.band("dryback_p3"),i=Te(t);return a`
    ${Gr(t)}
    <section class="card wide">
      <div class="cardhead"><h2>${e.chart_weight}</h2>${jr(t)}</div>
      ${Jt(t,r,280,n.length>1)}
      ${Zr(t)}
    </section>
    <section class="card">
      <h2>${e.chart_nights}</h2>
      ${s?a`<p class="muted">${_(e.target_band,{lo:t.number(s[0],0),hi:t.number(s[1],0),unit:"%"})}</p>`:c}
      ${bn(t)}
    </section>
    <section class="card">
      <h2>${e.chart_runoff_days}</h2>
      ${i?a`<p class="muted">${i}</p>`:c}
      ${yn(t)}
    </section>
    ${Kr(t)}`}var En=["sensor_error","too_warm_no_cooling","too_cold_no_heater","too_humid_no_device","humidifier_tank_empty","too_dry_no_device","water_less"];function Pn(t,e,n,r=1){return Array.isArray(e)&&e.length===2?`${t.number(e[0],r)}\u2013${t.number(e[1],r)} ${n}`:"\u2013"}var qr={heating:"heater",cooling:"cooler",venting:"exhaust",dehumidifying:"dehumidifier",humidifying:"humidifier"};function zn(t){let e=t.state("climate_status"),n=e?qr[e.state]:void 0,r=n?e.attributes.devices?.[n]:void 0;return n&&r&&r.state==="off"&&r.desired!=="on"?{name:n,reason:r.reason}:null}function $e(t){let e=t.t,n=zn(t);if(n)return _(e.ui.climate_waiting,{what:e.climate_device_names[n.name]??n.name});let r=t.state("climate_status")?.state??"";return e.climate_states[r]??r}function Yr(t){let e=t.t,n=e.ui,r=t.state("climate_status");if(!r)return c;let s=r.attributes,i=r.state!=="off",o=i?r.state:s.advice,u=o?i?$e(t):e.climate_states[o]??o:void 0,l=i?zn(t):null,d=(S,P,H,k=1)=>{let[A,g]=[Pn(t,S,H,k),Pn(t,P,H,k)];return A===g?_(n.climate_same,{d:A}):_(n.climate_day_night,{d:A,n:g})},p=s.targets??{},h=s.devices??{},m=Object.keys(h),f=i?o==="sensor_error"?"critical":o&&En.includes(o)?"warning":"ok":void 0,v=Array.isArray(p.temp)?p.temp:null,w=Array.isArray(p.rh)?p.rh:null,$=typeof p.heater_boost=="number"&&p.heater_boost>0?_(n.climate_boost,{b:t.number(p.heater_boost,1)}):"",y=S=>S==="on"?n.state_on:S==="off"?n.state_off:n.climate_unavailable;return a`<section class="card wide">
    <h2>${n.climate_auto}</h2>
    <div class="switches">${ft(t,"climate_automation",n.climate_switch,n.climate_blueprint)}
      ${ft(t,"light_automation",n.light_switch,n.light_switch_hint)}</div>
    <div class="readings three">
      ${t.reading({key:"climate_status",label:n.climate_status,text:i?u:_(n.climate_off_advice,{s:u??"\u2013"}),status:f,sub:l?.reason?e.climate_reasons[l.reason]??l.reason:void 0})}
      ${t.reading({key:"climate_temp_target",label:n.climate_temp_now,value:t.num("climate_temp_target"),unit:"\xB0C",band:v,neutral:!0,word:p.night?n.climate_night_active:void 0,sub:[d(p.temp_day,p.temp_night,"\xB0C"),$].filter(Boolean).join(" \xB7 ")})}
      ${t.reading({key:"climate_rh_target",label:n.climate_rh_now,value:t.num("climate_rh_target"),unit:"%",decimals:0,band:w,neutral:!0,word:p.night?n.climate_night_active:void 0,sub:d(p.rh_day,p.rh_night,"%",0)})}
    </div>
    ${m.length?a`<h3>${n.climate_devices}</h3>
      <div class="kv">
        ${m.map(S=>{let P=h[S],H=i&&P.desired&&P.state&&P.desired!==P.state?` \u2192 ${y(P.desired)}`:"",k=P.reason==="vpd_high"&&t.state("vpd_status")?.state==="optimal",A=S==="humidifier_fan"&&P.reason==="humidifier_on"?"humidifier_on_fan":k?"to_center":P.reason,g=A?` \xB7 ${e.climate_reasons[A]??A}`:"";return a`<span>${e.climate_device_names[S]??S}</span><b>${y(P.state)}${H}${g}</b>`})}
      </div>`:a`<p class="muted">${n.climate_no_devices}</p>`}
  </section>`}function xe(t){let e=t.state("climate_status")?.state;return e&&En.includes(e)?e:null}var An={temperature:24,humidity:24,vpd:24,dli:24,transpiration_rate:24};function Xr(t){let e=t.points("temperature",!1),n=t.points("humidity",!1);if(!e.length||!n.length)return[];let r=[],s=0;for(let[i,o]of e){for(;s+1<n.length&&n[s+1][0]<=i;)s++;n[s][0]<=i&&isFinite(o)&&isFinite(n[s][1])&&r.push([o,n[s][1]])}return r}function Jr(t){let e=t.t.ui,n=Et(t.grow.history?.day),[r,s]=t.grow.dli_target;if(!t.has("dli")||t.num("dli")===null)return a`<p class="empty">${e.missing_dli}. ${e.missing_dli_hint}</p>`;let i=Date.now(),o=n?n.on:i-24*3600*1e3,u=n?n.off:i,l=t.points("dli",ht(t)!==!1).filter(([p])=>p>=o&&p<=u),d=n&&r!=null&&s!=null?[{label:e.dli_pace,points:[[n.on,0,0],[n.off,r,s]]}]:[];return a`<pg-plot zero .series=${[{label:t.t.dli,color:z.s4,points:l,kind:"line"}]}
    .areas=${d} .start=${o} .end=${u} .height=${200} unit="mol/m²" .decimals=${1} .lang=${t.lang}
    no-data=${e.missing_history}></pg-plot>`}function Dn(t){let e=t.t,n=e.ui,r=t.grow.targets,s=[{label:e.temperature,unit:"\xB0C",color:z.s2,points:t.points("temperature"),band:t.band("temp_day")},{label:e.humidity,unit:"%",color:z.s3,points:t.points("humidity"),band:t.band("rh"),decimals:0},{label:e.vpd,unit:"kPa",color:z.s5,points:t.points("vpd"),band:t.band("vpd"),decimals:2}],[i,o]=pt(s,24),u=t.num("temperature"),l=t.num("humidity"),d=Date.now(),p=t.num("co2"),h=Array.isArray(r.co2)?[r.co2[0],r.co2[1]]:null,m=t.grow.co2_enriched===!0;return a`
    ${Yr(t)}
    <section class="readings wide four">
      ${t.reading({key:"temperature",label:e.temperature,value:u,unit:"\xB0C",band:t.climateBand("temp")})}
      ${t.reading({key:"humidity",label:e.humidity,value:l,unit:"%",decimals:0,band:t.climateBand("rh")})}
      ${ze(t)}
      ${t.reading({key:"lvpd",label:e.lvpd,value:t.num("lvpd"),unit:"kPa",decimals:2,sub:n.lvpd_note})}
      ${t.grow.sources?.sensor_co2?t.reading({key:"co2",label:"CO\u2082",value:p,unit:"ppm",decimals:0,band:m?h:null,status:ct(t,"co2_status"),sub:!m&&h?_(n.co2_note,{lo:t.number(h[0],0),hi:t.number(h[1],0)}):void 0,missing:p===null?{title:n.sensor_silent}:null}):c}
      ${Ae(t)}
      ${t.reading({key:"brightness_pct",label:e.brightness,value:t.num("brightness_pct"),unit:"%",decimals:0,sub:t.grow.brightness_target!=null?`${e.target} ${t.grow.brightness_target} %`:void 0})}
      ${t.reading({key:"transpiration_rate",label:n.chart_transp.split(",")[0],value:t.num("transpiration_rate"),decimals:0,sub:n.per_pot,missing:t.num("transpiration_rate")!==null?null:t.silent("weight")?t.absent("weight"):{title:n.missing_calibration,hint:n.missing_calibration_hint,tab:"settings"}})}
    </section>
    <div class="cols wide"><div class="col">
    <section class="card">
      <h2>${n.vpd_map}</h2>
      <pg-vpd-map .band=${t.band("vpd")} .tempBand=${t.climateBand("temp")} .trail=${Xr(t)} .lang=${t.lang}
        .current=${u!==null&&l!==null?{t:u,rh:l}:null}
        .labels=${{zone:n.vpd_zone,humid:n.too_humid,dry:n.too_dry,now:n.now,trail:n.vpd_trail}}></pg-vpd-map>
    </section>
    <section class="card">
      <h2>${n.chart_dli}</h2>
      ${Jr(t)}
    </section>
    </div><div class="col">
    <section class="card">
      <h2>${n.chart_climate}</h2>
      <pg-chart .series=${s} .start=${i} .end=${o} .lang=${t.lang} target=${e.target} no-data=${n.missing_history}></pg-chart>
    </section>
    <section class="card">
      <h2>${n.chart_transp}</h2>
      <pg-plot .series=${[{label:n.chart_transp.split(",")[0],color:z.s3,points:t.points("transpiration_rate"),kind:"step"}]}
        .start=${d-24*3600*1e3} .end=${d} .height=${170} unit="g/h" .decimals=${0} .lang=${t.lang}
        no-data=${t.has("transpiration_rate")?n.missing_history:n.missing_sensor}></pg-plot>
    </section>
    </div></div>`}var Rn=86400*1e3,Qr=20*1024*1024,ne=24,ee={seedling:"#b2dfdb",clone:"#90caf9",veg:"#81c784",stretch:"#fff176",bulk:"#ffb74d",ripen:"#e57373",drying:"#a1887f"};function ts(t,e){return e===1?t.t.one_day:`${t.number(e,0)} ${t.t.days}`}function Lt(t){return new Date(`${t}T00:00:00`).getTime()}function es(t){let e=t.grow.phase_timeline??[];if(!e.length)return c;let n=t.grow.start_date&&t.grow.start_date<e[0].date?t.grow.start_date:e[0].date,r=Lt(n),s=Math.max(Date.now(),r+Rn),i=s-r,o=[];Lt(e[0].date)>r&&o.push({phase:null,from:r,to:Lt(e[0].date)}),e.forEach((l,d)=>{let p=d+1<e.length?Lt(e[d+1].date):s;o.push({phase:l.phase,from:Lt(l.date),to:p})});let u=l=>Math.max(1,Math.round(l/Rn));return a`
    <div class="timeline">
      ${o.map(l=>a`<div class="seg" title=${l.phase?t.t.phases[l.phase]??l.phase:"?"}
        style="flex:${(l.to-l.from)/i};background:${l.phase?ee[l.phase]??"#bdbdbd":"var(--divider-color)"}"></div>`)}
    </div>
    <ul class="list">
      ${o.filter(l=>l.phase).map(l=>a`<li>
        <span class="swatch" style="background:${ee[l.phase]??"#bdbdbd"}"></span>
        <span class="grow">${t.t.phases[l.phase]??l.phase}</span>
        <span>${t.t.since} ${t.date(new Date(l.from).toISOString())}</span>
        <span>${ts(t,u(l.to-l.from))}</span></li>`)}
    </ul>`}function ns(t){let e=t.state("next_training_event");if(!e||e.state==="unknown"||e.state==="unavailable")return c;let n=e.attributes.in_days,r=n==null?"":n<=0?t.t.today:n===1?t.t.ui.tomorrow:_(t.t.in_days,{n});return t.tile("next_training_event",t.t.ui.next_training,{value:t.t.training[e.state]??e.state,sub:r})}function Me(t,e){let n=e.key?t.t.events[e.key]:void 0;if(!n)return e.text;let r=t.t,s=e.params??{},i=d=>r.phases[d]??(d==="auto"?r.ui.climate_mode_auto:r.climate_states[d])??String(d??""),o=(d,p)=>typeof d=="number"?t.number(d,p,p===2):"\u2013",u=[["CalMag",s.calmag_ml],["Micro",s.micro_ml],["Bloom",s.bloom_ml]].filter(([,d])=>d).map(([d,p])=>`${d} ${o(p,1)}`).join(" \xB7 "),l=[e.key==="runoff"&&s.volume_ml?`${o(s.volume_ml,0)} mL`:"",e.key==="tank_fill"&&u?`${u} mL`:"",e.key==="runoff"&&!s.fresh?r.ui.aged:"",s.note??""].filter(Boolean).join(", ");return _(n,{from:i(s.from),to:i(s.to),shots:s.shots??"",ml:s.ml??"",pot:s.pot??"",g:o(s.g,0),min:o(s.min,0),status:r.flush_states[s.status]??s.status??"",plant:t.plant(s.pot,s.name),l:o(s.added_l??s.volume_l,1),ec:o(s.ec,2),ph:o(s.ph,2)})+(l?` (${l})`:"")}function rs(t,e){if(!e)return"";let n=[];return e.phase&&n.push(t.t.phases[e.phase]??String(e.phase)),e.day_total!=null&&n.push(`${t.t.day} ${e.day_total}`),typeof e.temp=="number"&&n.push(`${t.number(e.temp,1)} \xB0C`),typeof e.humidity=="number"&&n.push(`${t.number(e.humidity,0)} %`),typeof e.vpd=="number"&&n.push(`VPD ${t.number(e.vpd,2)}`),typeof e.dryback_pct=="number"&&n.push(`${t.t.dryback} ${t.number(e.dryback_pct,1)} %`),n.join(" \xB7 ")}async function ss(t,e,n){if(n.size>Qr)return{error:"too_large"};let r=new FormData;r.append("file",n);try{let s=await t.fetchWithAuth(`/api/precision_grow/photo/${e}`,{method:"POST",body:r});if(s.ok)return{pending:!!(await s.json()).pending};let i={404:"not_found",413:"too_large",415:"not_an_image",507:"storage"},o=(await s.json().catch(()=>null))?.error;return{error:o&&Object.values(i).includes(o)?o:i[s.status]??"failed"}}catch{return{error:"failed"}}}async function Mn(t,e,n,r){let s={done:0,pending:!1,errors:{}};for(let[i,o]of n.entries()){r({...s,busy:{n:i+1,total:n.length}});let u=await ss(t,e,o);u.error?s.errors[u.error]=[...s.errors[u.error]??[],o.name]:(s.done++,s.pending||=!!u.pending)}r({...s})}function Re(t,e){return[t.date(e.date),e.day!=null?`${t.t.day} ${e.day}`:""].filter(Boolean).join(", ")}function Ln(t,e,n,r=!1){let s=`${_(t.t.photos.alt,{date:Re(t,n)})}${n.comment?`: ${n.comment}`:""}`;return a`<button type="button" class="thumb" @click=${()=>e.show(n.name)}>
    <img src=${n.thumb} alt=${s} loading="lazy">
    ${r?a`<span>${t.date(n.date)}</span>${n.day!=null?a`<span>${t.t.day} ${n.day}</span>`:c}`:c}
  </button>`}function is(t,e){let n=t.t.photos,r=e.upload,s=r?.busy,i=Object.entries(r?.errors??{}),o=u=>{let l=u.target,d=Array.from(l.files??[]);l.value="",d.length&&e.add(d)};return a`<div class="upload">
    <input id="pg-photo-camera" class="filein camera" type="file" accept="image/jpeg,image/png,image/webp" capture="environment"
      ?disabled=${!!s} @change=${o}>
    <label class="filebtn camera" for="pg-photo-camera">${n.take}</label>
    <input id="pg-photo-file" class="filein" type="file" accept="image/jpeg,image/png,image/webp" multiple
      ?disabled=${!!s} @change=${o}>
    <label class="filebtn" for="pg-photo-file">${s?_(n.uploading,{n:s.n,total:s.total}):n.add}</label>
    <div class="upstate" role="status">
      ${s?a`<span class="vh">${_(n.uploading,{n:s.n,total:s.total})}</span>`:r?.done?a`<div class="alert">${_(n.uploaded,{n:r.done})}${r.pending?` ${n.uploaded_local}`:""}</div>`:c}
    </div>
    ${!s&&i.length?a`<div class="upstate" role="alert">
      ${i.map(([u,l])=>a`<div class="alert critical">${n.errors[u]} (${l.join(", ")})</div>`)}
    </div>`:c}
  </div>`}function os(t,e){let n=t.t.photos,r=e.photos?.photos??[],s=r.findIndex(p=>p.name===e.open),i=r[s],o=p=>e.show(r[(s+p+r.length)%r.length].name),u=p=>p.target.closest("dialog").close(),l=p=>{p.target===p.currentTarget&&p.target.close()},d=p=>{i&&r.length>1&&(p.key==="ArrowLeft"||p.key==="ArrowRight")&&o(p.key==="ArrowLeft"?-1:1)};return a`<dialog class="lightbox" aria-label=${n.title} @click=${l} @keydown=${d} @close=${()=>e.show(null)}>
    ${i?a`<div class="lbox">
      <div class="cardhead">
        <div class="edate">${Re(t,i)}</div>
        <button type="button" class="action" autofocus @click=${u}>${n.close}</button>
      </div>
      <img src=${i.full} alt=${i.comment||_(n.alt,{date:Re(t,i)})}>
      ${i.comment?a`<div>${i.comment}</div>`:c}
      <div class="actions">
        ${r.length>1?a`
          <button type="button" class="action" @click=${()=>o(-1)}>${n.prev}</button>
          <button type="button" class="action" @click=${()=>o(1)}>${n.next}</button>`:c}
        <a href=${i.full} target="_blank" rel="noopener">${n.original}</a>
      </div>
    </div>`:c}
  </dialog>`}function as(t,e){let n=t.t.photos,r=e.photos?.photos,s=e.photos?.storage;return a`<div class="card wide">
    <h2>${n.title}</h2>
    ${s?.away?a`<div class="alert warning photonote">${n.away}</div>`:s&&s.pending>0?a`<div class="alert photonote">${_(n.pending,{n:s.pending})}</div>`:c}
    ${r?r.length?a`<div class="photos">${r.slice(0,e.limit).map(i=>Ln(t,e,i,!0))}</div>`:a`<p class="empty">${n.empty}</p>`:a`<p class="muted">${t.t.loading}</p>`}
    ${r&&r.length>e.limit?a`<div class="actions"><button type="button" class="action" @click=${e.more}>${n.more}</button></div>`:c}
    ${os(t,e)}
  </div>`}function ls(t,e){let n=t.state("diary_count")?.attributes.entries??[];return n.length?a`<div class="diary">
    ${n.map(r=>{let s=(e.photos?.photos??[]).filter(i=>i.date===r.date);return a`<div class="entry">
      <div>
        <div class="edate">${t.date(r.date)}</div>
        ${r.comment?a`<div>${r.comment}</div>`:c}
        ${(r.events??[]).map(i=>a`<div class="ev"><span>${i.ts?.slice(11,16)??""}</span><span>${Me(t,i)}</span></div>`)}
        ${s.length?a`<div class="ethumbs">${s.map(i=>Ln(t,e,i))}</div>`:c}
        <div class="muted small">${rs(t,r.snapshot)}</div>
      </div>
    </div>`})}
  </div>`:a`<p class="muted">${t.t.no_entries}</p>`}function Nn(t,e){let n=t.t,r=Z(async s=>{let i=F(s);return i.comment?t.service("add_diary_entry",{comment:i.comment}):!1});return a`
    <div class="card">
      <h2>${n.phase_timeline}</h2>
      ${es(t)}
      <div class="tiles two">
        ${ns(t)}
        ${t.num("flower_day")!==null?t.tile("flower_day",t.t.flower_day,{value:t.number(t.num("flower_day"),0)}):c}
      </div>
    </div>

    <div class="card">
      <h2>${n.diary_today}</h2>
      <form @submit=${r}>
        <label class="wide">${n.comment}<textarea name="comment" rows="3" maxlength="1000"></textarea></label>
        <button type="submit">${n.save}</button>
      </form>
      ${is(t,e)}
    </div>

    ${as(t,e)}

    <div class="card wide">
      <h2>${n.diary}</h2>
      ${ls(t,e)}
    </div>`}var us="[0-9]+([.,][0-9]+)?",ds=["micro_ml","bloom_ml","calmag_ml"];function Le(t){let e=(t.state("mix_micro_ml")?.attributes.order??[]).find(n=>n.key==="adjust_ph")?.params;return e?.low!=null&&e?.high!=null?[e.low,e.high]:null}function Hn(t,e,n){let r=t.querySelector("form.tankform");if(r){for(let[s,i]of Object.entries(e)){let o=r.querySelector(`input[name="${s}"]`);o.value=i.toLocaleString(n,{maximumFractionDigits:1,useGrouping:!1})}r.scrollIntoView?.({behavior:"smooth",block:"center"})}}function Bn(t){let e=t.t,n=e.tank,r=t.num("mix_target_ec"),s=Le(t),i=(p,h)=>[p?`${e.target} ${p}`:"",h!==null?_(n.live,{v:t.number(h,2,!0)}):""].filter(Boolean).join(" \xB7 "),o=i(r!==null?t.number(r,2,!0):void 0,t.num("ec")),u=i(s?`${t.number(s[0],1,!0)}\u2013${t.number(s[1],1,!0)}`:void 0,t.num("ph")),l=Z(async p=>{let h=F(p),m={added_l:D(h.added_l),ec:D(h.ec),ph:D(h.ph),note:h.note??""};if(m.added_l>0)for(let f of ds){let v=D(h[f]);v!==void 0&&(m[f]=v)}return t.service("log_tank_fill",m)}),d=(p,h,m,f)=>a`<label>${h}
    <input name=${p} inputmode="decimal" pattern=${us} ?required=${m}>
    ${f?a`<small>${f}</small>`:c}</label>`;return a`<div class="card">
    <h2>${n.title}</h2>
    <form class="tankform" @submit=${l}>
      ${d("added_l",n.added,!0,n.added_hint)}
      ${d("ec",n.ec,!0,o)}
      ${d("ph",n.ph,!0,u)}
      ${d("micro_ml",`Micro (mL, ${n.optional})`,!1)}
      ${d("bloom_ml",`Bloom (mL, ${n.optional})`,!1)}
      ${d("calmag_ml",`CalMag (mL, ${n.optional})`,!1)}
      <label class="wide">${e.note}<input name="note" maxlength="200"></label>
      <button type="submit">${e.save}</button>
    </form>
    <p class="muted">${n.hint}</p>
  </div>`}function Nt(t,e,n){let r=t.mix_items[e.key];if(!r)return e.text;let s=Object.fromEntries(Object.entries(e.params??{}).map(([i,o])=>[i,typeof o=="number"?o.toLocaleString(n,{maximumFractionDigits:2}):o]));return _(r,s)}var re=class extends M{constructor(){super(...arguments);this.entryId="";this.lang="en";this.initial=null;this._result=null;this._busy=!1;this._error=""}createRenderRoot(){return this}_n(n,r=1){return n==null?"\u2013":n.toLocaleString(this.lang,{maximumFractionDigits:r,minimumFractionDigits:r>1?r:0})}async _calc(n){n.preventDefault();let r=n.target,s=(new FormData(r).get("volume_l")??"").toString().replace(",","."),i=parseFloat(s);if(!(!isFinite(i)||i<=0)){this._busy=!0,this._error="";try{let o=await this.hass.callWS({type:"call_service",domain:"precision_grow",service:"calculate_mix",service_data:{entry_id:this.entryId,volume_l:i},return_response:!0});this._result=o.response}catch(o){this._error=o?.message??String(o)}finally{this._busy=!1}}}_use(n){Hn(this.getRootNode(),{added_l:n.volume_l,micro_ml:n.micro_ml,bloom_ml:n.bloom_ml,calmag_ml:n.calmag_ml},this.lang)}render(){let n=this.t,r=this._result??this.initial;if(!r)return a`<p class="muted">${n.no_data}</p>`;let s=r.target_reason?n.mix_reasons[r.target_reason]??r.target_reason:"";return a`
      <form @submit=${this._calc}>
        <label>${n.mix_volume}<input name="volume_l" inputmode="decimal" required
          pattern="[0-9]+([.,][0-9]+)?" .value=${this.initial?.volume_l==null?"":this._n(this.initial.volume_l)}></label>
        <button type="submit" ?disabled=${this._busy}>${n.mix_calculate}</button>
      </form>
      ${this._error?a`<div class="alert critical">${this._error}</div>`:c}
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
      ${r.warnings.map(i=>a`<div class="alert warning">${Nt(n,i,this.lang)}</div>`)}
      <div class="actions"><button type="button" class="action" @click=${()=>this._use(r)}>${n.tank.use}</button></div>
      <h3>${n.mix_order}</h3>
      <ol>${r.order.map(i=>a`<li>${Nt(n,i,this.lang)}</li>`)}</ol>
      ${r.notes.map(i=>a`<p class="muted">${Nt(n,i,this.lang)}</p>`)}`}};re.properties={hass:{attribute:!1},t:{attribute:!1},entryId:{type:String,attribute:"entry-id"},initial:{attribute:!1},lang:{type:String},_result:{state:!0},_busy:{state:!0},_error:{state:!0}};customElements.get("pg-mix-calculator")||customElements.define("pg-mix-calculator",re);var Fn={ec:168,ph:168},ps={running:"warning",wait_pump:"warning",wait_tank:"warning",complete:"optimal",saucer_full:"warning",locked:"critical",lights_off:"warning",max_shots:"warning"};function cs(t){let e=t.t,n=t.state("mix_micro_ml");if(!n)return c;let r=n.attributes,s=t.state("mix_target_ec"),i=t.state("mix_expected_ec"),o=l=>t.num(l)??0,u=r.stage?{stage:r.stage,volume_l:r.volume_l,volume_source:r.volume_source,target_ec:o("mix_target_ec"),target_reason:s?.attributes.reason,expected_ec:o("mix_expected_ec"),dose_pct:r.dose_pct,micro_ml:o("mix_micro_ml"),bloom_ml:o("mix_bloom_ml"),calmag_ml:o("mix_calmag_ml"),ec_per_mlpl:i?.attributes.ec_per_mlpl,order:r.order??[],warnings:r.warnings??[],notes:r.notes??[]}:null;return a`<div class="card">
    <h2>${e.mix_title}</h2>
    <pg-mix-calculator .hass=${t.hass} .t=${e} entry-id=${t.grow.entry_id} lang=${t.lang}
      .initial=${u}></pg-mix-calculator>
    <h3>${e.mix_water}</h3>
    <div class="fields">
      ${R(t,"tap_water_ec",e.tap_ec)}
      ${R(t,"tap_hardness_dh",e.tap_hardness,{hint:e.tap_hardness_hint})}
      ${R(t,"final_flush_days",e.final_flush_days)}
    </div>
  </div>`}function Ne(t){let e=Dt(t);if(!e)return c;let{title:n,why:r}=ve(t,e);return a`<p role="status">${n?a`<b>${n}.</b> `:c}${r}</p>`}function He(t,e=!1){return a`<details ?open=${e}>
    <summary>${t.t.flush_after_title}</summary>
    <ul>${t.t.flush_after_guide.map(n=>a`<li>${n}</li>`)}</ul>
  </details>`}function hs(t){let e=t.t,n=t.state("flush_status");if(!n)return c;let r=n.attributes,s=!!r.active,i=Y(t),o=r.recipe??{},u=t.state("flush_recommended")?.state==="on",l=t.state("flush_recommended")?.attributes.reason,d=r.runoff_ml??[];return a`<div class="card">
    <h2>${e.flush_title}</h2>
    ${u?a`<div class="alert critical">${e.flush_recommended}: ${e.flush_reasons[l]??l}</div>`:c}
    ${Ne(t)}
    <div class="tiles">
      ${t.tile("flush_status",e.flush_status,{value:e.flush_states[n.state]??n.state,status:ps[n.state]})}
      ${s||d.length?a`<div class="tile static"><span class="tlabel">${e.flush_runoff}</span>
        <span class="tval small">${d.map(p=>t.number(p??0,0)).join(" / ")} mL</span>
        <span class="tsub">${_(e.flush_applied,{ml:t.number(r.applied_ml??0,0),of:t.number(r.target_ml??0,0)})} · ${r.shots??0} ${e.flush_shots}</span></div>`:c}
    </div>
    ${s||i?c:a`<div class="fields">${R(t,"flush_volume_ml",e.flush_volume,{hint:o.recommended_ml?_(e.flush_volume_hint,{ml:t.number(o.recommended_ml,0),p:o.runoff_target_pct}):void 0})}</div>`}
    ${i?c:a`<div class="actions">
      ${s?C(t,"stop_flush",e.flush_stop):C(t,"start_flush",e.flush_start)}
    </div>`}
    ${o.target_ec!=null?a`
      <h3>${e.flush_recipe}</h3>
      <div class="kv">
        <span>${e.target_ec}</span><b>${t.number(o.target_ec,2,!0)} mS/cm (${e.feed} ${o.feed_ec!=null?t.number(o.feed_ec,2,!0):"\u2013"} − ${t.number(.5,1)})</b>
        <span>pH</span><b>${o.ph_band?`${t.number(o.ph_band[0],1,!0)}\u2013${t.number(o.ph_band[1],1,!0)}`:"\u2013"}</b>
        ${o.mix?a`<span>${e.flush_need}</span>
          <b>${_(e.flush_need_value,{l:t.number(o.mix.volume_l,1),n:t.grow.runoff_slots?.length??1})}</b>
          <span>${e.flush_mix}</span>
          <b>CalMag ${t.number(o.mix.calmag_ml)} · Micro ${t.number(o.mix.micro_ml)} · Bloom ${t.number(o.mix.bloom_ml)} mL</b>`:c}
      </div>
      ${(o.notes??[]).filter(p=>p.key!=="flush_ph").map(p=>a`<p class="muted">${Nt(e,p,t.lang)}</p>`)}`:c}
    ${He(t)}
  </div>`}function On(t){let e=t.t,n=[{label:e.ec,unit:"mS/cm",color:z.s1,points:t.points("ec"),decimals:2},{label:e.ph,unit:"",color:z.s2,points:t.points("ph"),decimals:2}],[r,s]=pt(n,168),i=t.num("mix_target_ec");return a`
    <div class="cols wide"><div class="col">
    <div class="card">
      <h2>${e.feed}</h2>
      <div class="readings">
        ${t.reading({key:"ec",label:e.ec,value:t.num("ec"),decimals:2,sub:i?`${e.target} ${t.number(i,2,!0)}`:void 0})}
        ${t.reading({key:"ph",label:e.ph,value:t.num("ph"),decimals:2,unit:"",band:Le(t)})}
      </div>
      <h3>${e.chart_feed}</h3>
      <pg-chart .series=${n} .start=${r} .end=${s} .lang=${t.lang} no-data=${e.no_data}></pg-chart>
    </div>

    ${Bn(t)}

    ${hs(t)}
    </div><div class="col">
    ${cs(t)}
    </div></div>`}var In={energy_cost_eur:720};function Wn(t){return`${t.t.ui.no_power}. ${t.t.ui.no_power_hint}`}function ms(t){let e=t.state("energy_total_kwh")?.attributes??{},n=Object.entries(e).filter(([s,i])=>s.includes(".")&&typeof i=="number").map(([s,i])=>({id:s,name:t.hass.states[s]?.attributes.friendly_name??s,kwh:i})).sort((s,i)=>i.kwh-s.kwh);if(!n.length)return a`<p class="empty">${t.grow.power_mapped?t.t.no_data:Wn(t)}</p>`;let r=n[0].kwh||1;return a`<div class="bars">
    ${n.map(s=>a`
      <button class="bar" @click=${()=>t.moreInfo(s.id)}>
        <span class="bname">${s.name}</span>
        <span class="btrack"><span style="width:${s.kwh/r*100}%"></span></span>
        <span class="bval">${t.number(s.kwh,2)} kWh</span>
      </button>`)}
  </div>`}function fs(t){let e=t.state("extra_costs_total")?.attributes.entries??[];return e.length?a`<h3>${t.t.recent_costs}</h3>
    <ul class="list">
      ${[...e].reverse().slice(0,8).map(n=>a`
        <li><span>${t.date(n.date)}</span><span class="grow">${n.note||"\u2013"}</span>
          <span>${t.money(n.amount)}</span></li>`)}
    </ul>`:c}function gs(t){let e=t.state("cost_per_gram")?.attributes??{};return e.dry_g==null?c:a`<div class="tiles">
    <div class="tile static"><span class="tlabel">${t.t.wet_g}</span><span class="tval">${t.number(e.wet_g,0)} g</span></div>
    <div class="tile static"><span class="tlabel">${t.t.dry_g}</span><span class="tval">${t.number(e.dry_g,0)} g</span></div>
    ${e.drying_loss_pct!=null?a`<div class="tile static"><span class="tlabel">${t.t.drying_loss}</span>
      <span class="tval">${t.number(e.drying_loss_pct,1)} %</span></div>`:c}
  </div>`}function Un(t){let e=t.t,n=[{label:e.cost_total,unit:"\u20AC",color:z.s4,points:t.points("energy_cost_eur"),decimals:2}],[r,s]=pt(n,720),i=Z(async p=>{let h=F(p),m=D(h.amount);return m===void 0?!1:t.service("add_extra_cost",{amount:m,note:h.note??""})}),o=Z(async p=>{let h=F(p),m=D(h.wet_g),f=D(h.dry_g);return m===void 0||f===void 0?!1:t.service("set_harvest",{wet_g:m,dry_g:f,extra_cost:D(h.extra_cost)??0})}),u=t.grow.power_mapped!==!1||(t.num("energy_total_kwh")??0)>0,l=(p,h)=>t.reading({key:p,label:h,text:t.num(p)===null?void 0:t.money(t.num(p))}),d=p=>t.reading({key:p,label:e.kwh_total,value:t.num(p),unit:"kWh",decimals:2});return a`
    <div class="cols wide"><div class="col">
    <div class="card">
      <h2>${e.ui.costs}</h2>
      ${u?a`
        <h3>${e.cost_group_today}</h3>
        <div class="readings">
          ${d("energy_today_kwh")}
          ${l("energy_today_cost_eur",e.energy_cost)}
        </div>
        <h3>${e.cost_group_total}</h3>
        <div class="readings">
          ${d("energy_total_kwh")}
          ${t.reading({key:"energy_cost_eur",label:e.energy_cost,text:t.num("energy_cost_eur")===null?void 0:t.money(t.num("energy_cost_eur")),sub:t.num("daily_cost_eur")===null?void 0:_(e.cost_avg,{v:t.money(t.num("daily_cost_eur"))})})}
        </div>`:c}
      <h3>${e.cost_group_other}</h3>
      <div class="readings">
        ${l("extra_costs_total",e.extras)}
        ${t.num("cost_per_gram")===null?t.reading({label:e.cost_per_gram,missing:{title:e.ui.after_harvest}}):l("cost_per_gram",e.cost_per_gram)}
      </div>
      ${u?a`<h3>${e.chart_cost}</h3>
        <pg-chart .series=${n} .start=${r} .end=${s} .lang=${t.lang} no-data=${e.no_data}></pg-chart>`:a`<p class="empty">${Wn(t)}</p>`}
    </div>

    <div class="card">
      <h2>${e.log_cost}</h2>
      <form @submit=${i}>
        <label>${e.amount}<input name="amount" inputmode="decimal" required pattern="-?[0-9]+([.,][0-9]+)?"></label>
        <label class="wide">${e.note}<input name="note" maxlength="200"></label>
        <button type="submit">${e.save}</button>
      </form>
      ${fs(t)}
    </div>
    </div><div class="col">
    ${u?a`<div class="card">
      <h2>${e.kwh_per_device}</h2>
      ${ms(t)}
    </div>`:c}

    <div class="card">
      <h2>${e.harvest}</h2>
      ${gs(t)}
      <form @submit=${o}>
        <label>${e.wet_g}<input name="wet_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${e.dry_g}<input name="dry_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${e.extra_cost}<input name="extra_cost" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
        <button type="submit">${e.save}</button>
      </form>
    </div>
    </div></div>`}var Gn=In,_s=[{key:"temp",unit:"\xB0C",digits:1},{key:"humidity",unit:"%",digits:1},{key:"vpd",unit:"kPa",digits:2}],se=t=>t?.slice(11,16)??"";function N(t,e,n,r=""){return e==null?t.t.ui.report.none:`${t.number(e,n,!0)} ${r}`.trim()}function jn(t,e,n,r){return`${t.number(e[0],n)}\u2013${t.number(e[1],n)} ${r}`.trim()}function Be(t,e,n){return e?` (${t.t.ui.report.target} ${jn(t,e,1,n)})`:""}function Fe(t){return a`<div class="kv">${t.map(([e,n])=>a`<span>${e}</span><b>${n}</b>`)}</div>`}function bs(t,e){let n=t.t.ui.report,r=e.irrigation;return a`<section>
    <h3>${n.irrigation}</h3>
    ${Fe([[n.shots,N(t,r.shots,0)],[n.per_plant,N(t,r.ml_per_plant,0,"mL")],[n.total,N(t,r.total_l,2,"L")],[n.runoff,N(t,r.runoff_pct,1,"%")+Be(t,r.runoff_target,"%")]])}
  </section>`}function ys(t,e){let n=t.t.ui.report,r=e.root,s=[[n.night_dryback,N(t,r.night_dryback,1,"%")+Be(t,r.dryback_target,"%")]];return r.pore_ec!=null&&s.push([n.pore_ec,N(t,r.pore_ec,2)]),r.runoff.length||s.push([n.measurements,n.none]),a`<section>
    <h3>${n.root}</h3>
    ${Fe(s)}
    ${r.runoff.length?a`<ul class="list">
      ${r.runoff.map(i=>a`<li>
        <span>${se(i.ts)}</span>
        <span class="grow">${n.runoff} ${i.pot_name||`${n.plant} ${i.pot||1}`}</span>
        <span>EC ${N(t,i.runoff_ec,2)}<br>pH ${N(t,i.runoff_ph,2)}</span>
      </li>`)}
    </ul>`:c}
  </section>`}function vs(t,e){let n=t.t.ui.report;return e.pots.length?a`<section>
    <h3>${n.plants}</h3>
    <div class="scroll"><table class="tbl">
      <thead><tr><th>${n.plant}</th><th>${n.runoff}</th><th>${n.dryback_off}</th></tr></thead>
      <tbody>${e.pots.map(r=>a`<tr>
        <td>${r.name}</td><td>${N(t,r.runoff_pct,1,"%")}</td><td>${N(t,r.dryback_pct,1,"%")}</td>
      </tr>`)}</tbody>
    </table></div>
  </section>`:c}function Vn(t,e,n,r){return e?a`${N(t,e.avg,n,r)}<small>${t.number(e.min,n,!0)}–${t.number(e.max,n,!0)}</small>`:a`${t.t.ui.report.none}`}function ws(t,e,n,r){if(!e?.band)return a`–`;let s=t.t.ui.report;return a`${jn(t,e.band,n,r)}<small>${e.in_range_pct==null?s.none:_(s.in_range,{p:e.in_range_pct})}</small>`}function $s(t,e){let n=t.t.ui.report,r={temp:t.t.ui.temp_short,humidity:t.t.ui.rh_short,vpd:"VPD"};return a`<section class="wide">
    <h3>${n.climate}</h3>
    <div class="scroll"><table class="tbl">
      <thead><tr><th></th><th>${n.lights_on}</th><th>${n.night}</th><th>${n.goal}</th></tr></thead>
      <tbody>${_s.map(({key:s,unit:i,digits:o})=>{let u=e.climate[s];return a`<tr><td>${r[s]}</td><td>${Vn(t,u?.day,o,i)}</td>
          <td>${Vn(t,u?.night,o,i)}</td><td>${ws(t,u,o,i)}</td></tr>`})}</tbody>
    </table></div>
    <p class="muted small">${n.climate_hint}</p>
  </section>`}function xs(t,e){let n=t.t.ui.report,r=[[n.dli,N(t,e.light.dli,1,"mol/m\xB2")+Be(t,e.light.target,"mol/m\xB2")],[n.tank_left,N(t,e.tank.left_l,1,"L")],...e.tank.fills.map(s=>[`${n.fill} ${se(s.ts)}`,`${N(t,s.volume_l,1,"L")}, EC ${N(t,s.ec,2)}, pH ${N(t,s.ph,2)}`]),[n.power,N(t,e.energy.kwh,2,"kWh")],[n.power_cost,e.energy.eur==null?n.none:t.money(e.energy.eur)]];return a`<section>
    <h3>${n.supply}</h3>
    ${Fe(r)}
  </section>`}function ks(t,e){let n=t.t.ui.report;return a`<section class="wide">
    <h3>${n.alerts}</h3>
    ${e.alerts.length?a`<ul class="list">
      ${e.alerts.map(r=>a`<li>
        <span class="sev ${r.severity}"></span>
        <span>${se(r.first)}</span>
        <span class="grow">${Xt(t.t,{severity:r.severity,message:r.message,key:r.key??void 0,params:r.params??void 0})}</span>
        <span>${t.duration(r.minutes)}</span>
      </li>`)}
    </ul>`:a`<p class="muted">${n.no_alerts}</p>`}
  </section>`}function Ss(t,e){return e.events.length?a`<section class="wide">
    <h3>${t.t.ui.report.events}</h3>
    <ul class="list">
      ${e.events.map(n=>a`<li><span>${se(n.ts)}</span><span class="grow">${Me(t,n)}</span></li>`)}
    </ul>
  </section>`:c}function Ts(t,e){let n=t.t.ui.report,r=e.reports;if(!r?.length)return a`<div class="card wide">
      <h2>${n.title}</h2>
      <p class="${r?"empty":"muted"}">${r?n.empty:t.t.loading}</p>
    </div>`;let s=Math.max(0,r.findIndex(l=>l.date===e.date)),i=r[s],o=l=>e.select(l===0?null:r[l].date),u=[i.phase?t.t.phases[i.phase]??i.phase:"",i.day_total!=null?_(n.grow_day,{n:i.day_total}):"",i.flower_day!=null?_(n.flower_day,{n:i.flower_day}):""].filter(Boolean).join(" \xB7 ");return a`<div class="card wide">
    <div class="cardhead">
      <h2>${n.title}</h2>
      <div class="daynav">
        <button class="action" aria-label=${n.prev} title=${n.prev} ?disabled=${s>=r.length-1}
          @click=${()=>o(s+1)}>‹</button>
        <span aria-live="polite">${t.date(i.date)}</span>
        <button class="action" aria-label=${n.next} title=${n.next} ?disabled=${s===0}
          @click=${()=>o(s-1)}>›</button>
      </div>
    </div>
    ${u?a`<p class="muted">${u}</p>`:c}
    ${i.partial?a`<p class="alert warning">${_(n.partial,{h:t.number(i.gap_min/60,0)})}</p>`:c}
    <div class="rsections">
      ${bs(t,i)}
      ${ys(t,i)}
      ${vs(t,i)}
      ${$s(t,i)}
      ${xs(t,i)}
      ${ks(t,i)}
      ${Ss(t,i)}
    </div>
  </div>`}function Zn(t,e){return a`${Ts(t,e)}
    ${Un(t)}`}var qn={ec:336,ph:336,substrate_ec_estimate:336},Kn=24*3600*1e3;function Yn(t){let e=Date.now(),n=t.grow.history?.runoff_log??[],r=n.length?Date.parse(n[0].ts):e;return[Math.min(e-14*Kn,r-Kn/2),e]}function Xn(t,e,n){let r=(t.grow.history?.tank_log??[]).filter(s=>s[e]!=null);if(r.length){let s=r.map(i=>[Date.parse(i.ts),i[e]]);return s.push([Date.now(),s[s.length-1][1]]),{label:n,color:z.s1,points:s,kind:"step"}}return{label:n,color:z.s1,points:t.points(e),kind:"step"}}function Jn(t,e){let n=t.grow.history?.runoff_log??[],r=new Map;for(let s of n){if(s[e]==null)continue;let i=r.get(s.pot)??{name:t.plant(s.pot,s.pot_name),pts:[]};i.pts.push([Date.parse(s.ts),s[e]]),r.set(s.pot,i)}return[...r.entries()].sort((s,i)=>s[0]-i[0]).map(([s,i])=>({label:_(t.t.ui.runoff_pot,{pot:i.name}),color:ye[(s-1)%ye.length],points:i.pts,kind:"dots"}))}function Cs(t){let e=t.t.ui,[n,r]=Yn(t),s=Jn(t,"runoff_ec");if(!s.length)return a`<p class="empty">${e.missing_runoff_chart}</p>`;let i=[Xn(t,"ec",e.feed_ec),...s,{label:e.substrate_est,color:z.s6,points:t.points("substrate_ec_estimate"),kind:"step",dashed:!0}],o=(t.grow.history?.tank_log??[]).filter(d=>d.ec!=null),u=[];o.forEach((d,p)=>{let h=Pe(t,d.ec),m=p+1<o.length?Date.parse(o[p+1].ts):r;h&&m>n&&u.push([Math.max(n,Date.parse(d.ts)),...h],[m,...h])});let l=u.length?[{label:e.runoff_ec_target,points:u}]:[];return a`<pg-plot .series=${i} .areas=${l} .start=${n} .end=${r} days
    .height=${220} unit="mS/cm" .decimals=${2} .lang=${t.lang}></pg-plot>`}function Ps(t){let e=t.t.ui,[n,r]=Yn(t),s=Jn(t,"runoff_ph");if(!s.length)return a`<p class="empty">${e.missing_runoff_chart}</p>`;let i=t.state("runoff_ph_delta")?.attributes.runoff_ph_target,o=Array.isArray(i)?[{label:t.t.target,points:[[n,i[0],i[1]],[r,i[0],i[1]]]}]:[];return a`<pg-plot .series=${[Xn(t,"ph",e.feed_ph),...s]} .areas=${o}
    .start=${n} .end=${r} days .height=${200} unit="" .decimals=${2} .lang=${t.lang}></pg-plot>`}function Es(t){let e=t.t.ui,n=new Map;for(let l of t.grow.history?.runoff_log??[])l.runoff_ec!=null&&n.set(l.pot,l);if(!n.size)return a`<p class="empty">${e.missing_runoff_log}. ${e.todo_runoff_why}</p>`;let r=[...n.values()].sort((l,d)=>l.pot-d.pot),s=t.state("ec_ratio")?.attributes.target_band,i=t.state("runoff_ph_delta")?.attributes.runoff_ph_target,o=te(t),u=(l,d,p,h="",m=!1)=>{let f=it(l==null?l:Number(l.toFixed(2)),p??null),v=f==="above"?e.above:f==="below"?e.below:"";return a`<td class=${v?"off":""}>${l==null?"\u2013":`${m&&l>0?"+":""}${t.number(l,d,!0)}${h}`}
      ${v?a`<small>${v}</small>`:c}</td>`};return a`<table class="tbl">
    <thead><tr><th>${e.plant}</th><th>${e.measured_on}</th><th>EC</th><th>${o?e.above_feed:e.times_feed}</th><th>pH</th><th>mL</th></tr></thead>
    <tbody>${r.map(l=>a`<tr>
      <td>${t.plant(l.pot,l.pot_name)}</td>
      <td>${t.shortDate(l.ts)}${l.fresh?c:a`<small>${e.aged}</small>`}</td>
      ${u(l.runoff_ec,2,void 0)}
      ${o?u(l.input_ec?l.runoff_ec-l.input_ec:null,2,o,"",!0):u(l.ec_ratio,1,s," \xD7")}
      ${u(l.runoff_ph,2,i)}
      <td>${l.volume_ml==null?"\u2013":t.number(l.volume_ml,0)}</td></tr>`)}</tbody>
  </table>
  ${(o||s)&&i?a`<p class="muted">${_(o?e.runoff_targets_offset:e.runoff_targets,{lo:o?t.number(o[0],1,!0):"",hi:o?t.number(o[1],1,!0):"",r:s?`${t.number(s[0],1,!0)}\u2013${t.number(s[1],1,!0)}`:"",p:`${t.number(i[0],1,!0)}\u2013${t.number(i[1],1,!0)}`})}</p>`:c}`}var zs="[0-9]+([.,][0-9]+)?";function As(t){let e=t.t,n=e.ui,r=t.grow.runoff_slots?.length?t.grow.runoff_slots:(t.grow.pots??[]).map(d=>({index:d.index,name:d.name})),s=r.length?r:[{index:1,name:""}],i=(d,p)=>d.querySelector(`input[name="${p}"]`),o=d=>{let p=d.currentTarget;s.forEach((h,m)=>{let f=["ec","ph","ml"].map($=>i(p,`${$}_${h.index}`)),v=f.some($=>$.value.trim()!==""),w=s.every($=>["ec","ph","ml"].every(y=>i(p,`${y}_${$.index}`).value.trim()===""));f[0].required=f[1].required=v||w&&m===0})},u=Z(async d=>{let p=F(d),h=i(d,"fresh").checked,m=0;for(let f of s){let v=D(p[`ec_${f.index}`]),w=D(p[`ph_${f.index}`]);if(v===void 0||w===void 0)continue;let $={runoff_ec:v,runoff_ph:w,note:p.note??"",pot:f.index,fresh:h},y=D(p[`ml_${f.index}`]);if(y!==void 0&&($.volume_ml=y),!await t.service("log_runoff",$))return!1;for(let S of["ec","ph","ml"])i(d,`${S}_${f.index}`).value="";m++}return m>0}),l=(d,p,h,m=!1)=>a`<td>
    <input name="${p}_${d.index}" inputmode="decimal" pattern=${zs} ?required=${m}
      aria-label="${t.plant(d.index,d.name)}: ${h}"></td>`;return a`<form class="runoff" @submit=${u} @input=${o}>
    <table class="tbl inputs">
      <thead><tr><th>${n.plant}</th><th>EC (mS/cm)</th><th>pH</th><th>${n.volume_optional}</th></tr></thead>
      <tbody>${s.map((d,p)=>a`<tr><td>${t.plant(d.index,d.name)}</td>
        ${l(d,"ec",e.runoff_ec,p===0)}${l(d,"ph",e.runoff_ph,p===0)}${l(d,"ml",e.volume_ml)}</tr>`)}</tbody>
    </table>
    <label class="check wide"><input type="checkbox" name="fresh" value="1"> ${n.fresh}</label>
    <label class="wide">${e.note}<input name="note" maxlength="200"></label>
    <button type="submit">${e.save}</button>
  </form>
  <p class="muted">${n.runoff_form_hint}</p>`}function Qn(t){let e=t.t,n=e.ui,r=t.state("ec_ratio")?.attributes.target_band,s=t.state("steering_bias")?.state,i=t.state("rootzone_recommendation")?.state,o=t.num("days_without_runoff"),u=t.num("ec_ratio"),l=te(t),d=t.state("ec_ratio")?.attributes.delta??null,p=Dt(t)?.step,h=!!p&&p!=="direct_ok"&&p!=="next_ok";return a`
    <section class="readings wide">
      ${Ee(t)}
      ${l?t.reading({key:"ec_ratio",label:n.ec_delta,value:d,decimals:2,unit:"mS/cm",signed:!0,band:l,sub:n.ec_delta_sub,missing:d===null?{title:n.missing_runoff_log,hint:n.missing_runoff_log_hint}:null}):t.reading({key:"ec_ratio",label:n.ec_ratio,value:u,decimals:2,unit:"",band:Array.isArray(r)?[r[0],r[1]]:null,missing:u===null?{title:n.missing_runoff_log,hint:n.missing_runoff_log_hint}:null})}
      ${t.reading({key:"runoff_ph_delta",label:n.ph_delta,value:t.num("runoff_ph_delta"),decimals:2,unit:"",sub:n.ph_delta_sub,signed:!0,status:t.state("runoff_ph_status")?.state==="too_wet"?"warning":void 0,missing:t.num("runoff_ph_delta")===null?{title:n.missing_runoff_log,hint:n.missing_runoff_log_hint}:null})}
      ${t.reading({key:"days_without_runoff",label:n.days_no_runoff,value:o,decimals:0,unit:"",sub:n.days_no_runoff_sub,status:o!==null&&o>=2?"warning":void 0})}
      ${t.reading({key:"steering_bias",label:n.bias,text:s?s==="neutral"?n.neutral:e.modes[s]??s:void 0})}
      ${t.reading({key:"rootzone_recommendation",label:n.rz_rec,text:i?n.rz_recs[i]??i:void 0,status:i==="flush"||i==="root_zone_wet"?"warning":void 0})}
    </section>
    <section class="card" id="log-runoff">
      <h2>${e.log_runoff}</h2>
      ${Ne(t)}
      ${t.has("flush_status")?He(t,h):c}
      ${As(t)}
    </section>
    <section class="card">
      <h2>${e.last_runoff}</h2>
      ${Es(t)}
    </section>
    <section class="card wide">
      <h2>${n.chart_ec}</h2>
      ${Cs(t)}
    </section>
    <section class="card wide">
      <h2>${n.chart_ph}</h2>
      ${Ps(t)}
    </section>`}var tr=t=>(...e)=>({_$litDirective$:t,values:e}),ie=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,n,r){this._$Ct=e,this._$AM=n,this._$Ci=r}_$AS(e,n){return this.update(e,n)}update(e,n){return this.render(...n)}};var{I:na}=ln;var Ds={},er=(t,e=Ds)=>t._$AH=e;var Ht=tr(class extends ie{constructor(){super(...arguments),this.key=c}render(t,e){return this.key=t,e}update(t,[e,n]){return e!==this.key&&(er(t),this.key=e),n}});var Bt=null,oe=!1;function Rs(t,e){return e==null?"\u2013":`${t.number(e,0)} g`}function nr(t,e){return t.grow.pots?.[e]?.name??String(e+1)}function Ms(t){let e=t.t.ui,n=t.grow.repot;if(!n.size)return e.repot_next_size;let r=n.pots.findIndex((o,u)=>!o.full&&n.missing.includes(nr(t,u)));if(r<0)return e.repot_next_finish;let s=n.pots[r],i=s.empty?s.substrate?e.repot_next_full:e.repot_next_substrate:e.repot_next_empty;return _(i,{pot:nr(t,r)})}function Oe(t){let e=t.t.ui,n=t.grow.repot;if(!n)return c;let r=n.pots.some(s=>s.empty||s.substrate);return a`<section class="status work wide" role="status">
    <div class="srow">
      <div class="wtext">
        <span class="pname">${e.repot_running}</span>
        <span>${_(e.repot_next,{step:Ms(t)})}</span>
        <span>${e.repot_paused}</span>
      </div>
      <div class="wbtns">
        <button class="action primary" ?disabled=${!n.size||n.missing.length>0}
          @click=${()=>t.service("repot",{action:"finish"})}>${e.repot_finish}</button>
        <button class="action" @click=${()=>t.goTab("settings")}>${e.repot_go}</button>
        ${r?c:a`<button class="action"
          @click=${()=>t.service("repot",{action:"cancel"})}>${e.repot_cancel}</button>`}
      </div>
    </div>
  </section>`}function rr(t){let e=t.t.ui;if(t.grow.repot)return c;let n=!!Y(t)||t.state("flush_status")?.state==="running",r=Mt(t)||n;return a`<h3>${e.repot_title}</h3>
    <p class="muted">${r?e.repot_blocked:e.repot_start_hint}</p>
    <div class="actions"><pg-confirm-button label=${e.repot_title} confirm-label=${e.repot_start_q} ?disabled=${r}
      @confirmed=${()=>{Bt=null,oe=!1,t.service("repot",{action:"start"})}}></pg-confirm-button></div>`}function Ls(t){let e=t.t.ui,n=t.grow.repot,r=t.num("container_size_ml"),s=async i=>{i.preventDefault();let o=i.target,u=(F(o).litres??"").trim(),l=/^\d+([.,]\d+)?$/.test(u)?Math.round(Number(u.replace(",","."))*1e3):0;oe=!(l>=100&&l<=5e4),t.refresh(),!oe&&await t.service("repot",{action:"size",container_size_ml:l})&&o.reset()};return a`<h3>${e.repot_size_title}</h3>
    ${n.size&&r!==null?a`<p class="muted">${_(e.repot_size_saved,{v:t.number(r/1e3,2)})}</p>`:c}
    ${Ht(`${t.grow.entry_id} ${n.since}`,a`<form novalidate @submit=${s}>
      <label>${e.repot_size}<input name="litres" inputmode="decimal" autocomplete="off"></label>
      <button type="submit">${t.t.save}</button>
      ${oe?a`<div class="alert critical" role="alert" style="grid-column:1/-1">${e.repot_size_invalid}</div>`:c}
    </form>`)}`}function Ns(t,e,n){let r=t.t,s=r.ui,i=t.grow.pots[e],o=i.raw_weight===null,u=Rs(t,i.raw_weight),l=n.coco+n.perlite,d=f=>()=>{Bt=f==="full"?null:e,t.service("calibrate_pot",{pot:i.index,step:f})},p=async f=>{f.preventDefault();let v=f.target,w=F(v),$=D(w.coco_g);$!==void 0&&(Bt=e,await t.service("set_substrate",{pot:i.index,coco_g:$,perlite_g:D(w.perlite_g)??0})&&v.reset())},h="[0-9]+([.,][0-9]+)?",m=n.empty&&n.substrate;return a`
    ${o?a`<div class="alert warning">${_(s.repot_no_value,{pot:i.name})}</div>`:c}
    <p class="muted">${_(s.cal_now,{w:u})}</p>
    ${Ht(`${t.grow.entry_id} ${t.grow.repot.since} ${e}`,a`<ol class="steps">
      <li class=${n.empty?"done":""}>
        <span class="stitle">${s.cal_empty_title}</span>
        <p class="muted">${s.repot_empty_hint}</p>
        <span class="state">${n.empty?s.repot_saved:s.cal_open}</span>
        <div class="actions"><pg-confirm-button label=${s.empty_pot} confirm-label=${_(s.cal_empty_q,{pot:i.name,w:u})}
          ?disabled=${o} @confirmed=${d("empty")}></pg-confirm-button></div>
      </li>
      <li class=${n.substrate?"done":""}>
        <span class="stitle">${s.repot_substrate_title}</span>
        <p class="muted">${s.repot_substrate_hint}</p>
        <p class="muted">${l>0?_(s.repot_old,{v:t.number(l,0)}):s.repot_old_none}</p>
        <span class="state">${n.substrate?s.repot_saved:s.cal_open}</span>
        <form @submit=${p}>
          <label>${s.coco}<input name="coco_g" inputmode="decimal" autocomplete="off" required pattern=${h}></label>
          <label>${s.perlite}<input name="perlite_g" inputmode="decimal" autocomplete="off" pattern=${h}></label>
          <button type="submit">${r.save}</button>
        </form>
      </li>
      <li class=${n.full?"done":""}>
        <span class="stitle">${s.repot_full_title}</span>
        <p class="muted">${s.repot_full_hint}</p>
        <span class="state">${n.full?s.repot_saved:m?s.cal_open:s.repot_full_wait}</span>
        <div class="actions"><pg-confirm-button label=${r.save_fc} confirm-label=${_(s.cal_full_q,{pot:i.name,w:u})}
          ?disabled=${o||!m} @confirmed=${d("full")}></pg-confirm-button></div>
      </li>
    </ol>`)}`}function sr(t){let e=t.t.ui,n=t.grow.repot;if(!n)return c;let r=t.grow.pots??[],s=n.pots.findIndex(u=>!u.full),i=Math.max(0,Math.min(Bt??s,r.length-1)),o=(t.grow.runoff_slots?.length??0)>r.length;return a`<div class="card wide">
    <h2>${e.repot_title}</h2>
    ${Ls(t)}
    ${r.length>1?a`<div class="potsel cal" role="tablist" aria-label=${t.t.cal_pot} style="margin-top:12px">
      ${r.map((u,l)=>a`<button role="tab" aria-selected=${l===i} class=${l===i?"on":""}
        @click=${()=>{Bt=l,t.refresh()}}>${u.name}
        <small>${n.pots[l]?.full?e.repot_pot_done:e.repot_pot_open}</small></button>`)}
    </div>`:c}
    ${r.length&&n.pots[i]?Ns(t,i,n.pots[i]):c}
    ${o||!r.length?a`<p class="muted" style="margin-top:12px">${e.repot_no_scale}</p>`:c}
  </div>`}var Hs=["seedling","clone","veg"];function Ie(t,e,n=0){let r=t.grow.sources?.[e],s=r?t.hass.states[r]:void 0;if(!s)return"\u2013";let i=parseFloat(s.state);if(!isFinite(i))return s.state;let o=s.attributes.unit_of_measurement??"";return`${t.number(i,n)} ${o}`.trim()}function ir(t,e,n,r=0){let s=t.grow.calibration?.[e];return s==null?"\u2013":`${t.number(s,r)} ${n}`}function Bs(t){let e=t.t;return a`<div class="card">
    <h2>${e.settings_light}</h2>
    <div class="fields">
      ${hn(t,"lights_on",e.lights_on)}
      ${R(t,"photoperiod_hours",e.photoperiod)}
      ${R(t,"flower_photoperiod",e.flower_photoperiod)}
    </div>
    ${t.grow.sources?.sensor_ppfd?a`<p class="muted">${e.ui.par_mapped}</p>`:a`
    <h3>${e.ppfd_calibration}</h3>
    <p class="muted">${e.ppfd_hint}</p>
    <div class="fields">
      ${R(t,"ppfd_at_full",e.ppfd_at_full)}
      ${R(t,"ppfd_ref_distance",e.ppfd_ref_distance)}
      ${R(t,"light_distance",e.light_distance)}
      ${R(t,"ppfd_manual",e.ppfd_manual,{hint:e.ui.zero_off})}
    </div>`}
  </div>`}function Fs(t){let e=t.t,n=t.state("flower_switch_due")?.state==="on";return a`<div class="card">
    <h2>${e.settings_phase}</h2>
    ${mn(t,"phase_select",e.phase_now,e.phases,e.confirm_phase)}
    <div class="actions">${C(t,"advance_phase",e.advance_phase,e.confirm_advance)}</div>
    ${Hs.includes(t.grow.phase)?a`<h3>${e.flower_switch}</h3>
    ${n?a`<div class="alert info">${e.flower_switch_due}</div>`:c}
    <div class="actions">
      ${C(t,"confirm_flower",e.confirm_flower,e.confirm_flower_q)}
      ${C(t,"postpone_flower",e.postpone_flower)}
    </div>
    <div class="fields">${R(t,"flower_postpone_days",e.postpone_days)}</div>`:c}
  </div>`}var gt=0;function Os(t){let e=t.t,n=e.ui,r=t.grow.pots??[];if(!r.length)return c;gt>=r.length&&(gt=0);let s=r[gt],i=X(t,s.raw_weight),o=(s.coco_g??0)+(s.perlite_g??0)>0,u=s.fc_measured===!0,l=t.state("auto_full")?.state==="on",d=m=>()=>t.service("calibrate_pot",{pot:s.index,step:m}),p=async m=>{m.preventDefault();let f=F(m.target),v=D(f.coco_g);v!==void 0&&await t.service("set_substrate",{pot:s.index,coco_g:v,perlite_g:D(f.perlite_g)??0})},h="[0-9]+([.,][0-9]+)?";return a`
    ${r.length>1?a`<div class="potsel cal" role="tablist" aria-label=${e.cal_pot}>
      ${r.map((m,f)=>a`<button role="tab" aria-selected=${f===gt} class=${f===gt?"on":""}
        @click=${()=>{gt=f,t.refresh()}}>${m.name}
        <small>${_(n.cal_summary,{fc:X(t,m.field_capacity),dry:X(t,m.dry_weight)})}</small></button>`)}
    </div>`:a`<p class="muted">${_(n.cal_summary,{fc:X(t,s.field_capacity),dry:X(t,s.dry_weight)})}</p>`}
    <p class="muted">${_(n.cal_now,{w:i})}</p>
    ${Ht(s.index,a`<ol class="steps">
      <li class=${s.empty_g!=null?"done":""}>
        <span class="stitle">${n.cal_empty_title}</span>
        <p class="muted">${n.cal_empty_hint}</p>
        <span class="state">${s.empty_g!=null?_(n.cal_stored,{v:X(t,s.empty_g)}):n.cal_open}</span>
        <div class="actions"><pg-confirm-button label=${n.empty_pot} confirm-label=${_(n.cal_empty_q,{pot:s.name,w:i})}
          @confirmed=${d("empty")}></pg-confirm-button></div>
      </li>
      <li class=${s.substrate_g?"done":""}>
        <span class="stitle">${n.cal_substrate_title}</span>
        <p class="muted">${n.cal_substrate_hint}</p>
        <span class="state">${s.substrate_g?_(o?n.cal_stored:n.cal_stored_all,{v:X(t,s.substrate_g)}):n.cal_open}</span>
        <form @submit=${p}>
          <label>${n.coco}<input name="coco_g" inputmode="decimal" required pattern=${h} value=${s.coco_g??""}></label>
          <label>${n.perlite}<input name="perlite_g" inputmode="decimal" pattern=${h} value=${s.perlite_g??""}></label>
          <button type="submit">${e.save}</button>
        </form>
      </li>
      <li class=${u?"done":""}>
        <span class="stitle">${n.cal_full_title}</span>
        <p class="muted">${n.cal_full_hint}</p>
        <span class="state">${u?_(n.cal_stored,{v:X(t,s.field_capacity)}):l&&s.dry_weight!=null?n.fc_learned:n.cal_open}</span>
        <div class="actions"><pg-confirm-button label=${e.save_fc} confirm-label=${_(n.cal_full_q,{pot:s.name,w:i})}
          @confirmed=${d("full")}></pg-confirm-button></div>
      </li>
    </ol>`)}`}function X(t,e){return e==null?"\u2013":`${t.number(e,0)} g`}function Is(t){let e=t.t.ui,n=t.num("runoff_bucket");return a`<div class="inline">
      ${R(t,"runoff_bucket_l",e.bucket_size)}
      ${n===null?c:a`<span class="state">${_(e.bucket_level,{p:t.number(n,0),l:t.number(t.state("runoff_bucket")?.attributes.liters??0,1)})}</span>
        ${C(t,"bucket_emptied",e.bucket_emptied)}`}
    </div>
    <p class="muted">${e.bucket_size_hint}</p>`}function Ws(t){let e=t.t,n=!!t.grow.sources?.sensor_reservoir,r=!!t.grow.sources?.sensor_weight;return a`<div class="card">
    <h2>${e.settings_calibration}</h2>
    ${n?a`
      <h3>${e.cal_reservoir}</h3>
      <p class="muted">${e.cal_res_hint}</p>
      <div class="kv">
        <span>${e.measured_now}</span><b>${Ie(t,"sensor_reservoir")}</b>
        <span>${e.res_empty} ${e.stored}</span><b>${ir(t,"res_dist_empty","mm")}</b>
        <span>${e.res_full} ${e.stored}</span><b>${ir(t,"res_dist_full","mm")}</b>
      </div>
      <div class="actions">
        ${C(t,"cal_res_empty",e.save_empty,`${e.res_empty}: ${Ie(t,"sensor_reservoir")}?`)}
        ${C(t,"cal_res_full",e.save_full,`${e.res_full}: ${Ie(t,"sensor_reservoir")}?`)}
      </div>`:c}
    ${rr(t)}
    ${r?a`${t.grow.repot?c:a`<h3>${e.cal_pot}</h3>${Os(t)}`}
      <h3>${e.ui.bucket}</h3>${Is(t)}`:c}
    <h3>${e.lvpd}</h3>
    <div class="fields">${R(t,"leaf_offset",e.leaf_offset,{hint:e.leaf_hint})}</div>
  </div>`}function Us(t){let e=t.t,n=e.ui,r=t.grow.safety_overrides??[],s=(i,o)=>R(t,i,o,{hint:r.includes(i)?n.limit_manual:n.limit_auto});return a`<div class="card">
    <h2>${e.irrigation}</h2>
    <div class="fields">
      ${R(t,"dripper_flow_ml_min",e.dripper_flow,{hint:e.dripper_flow_hint})}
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
      ${r.length?a`<div class="actions"><button class="action primary"
        @click=${()=>t.service("reset_safety_limits",{})}>${n.limits_reset}</button></div>`:c}
    </details>
  </div>`}function Vs(t){let e=t.t;return a`<div class="card">
    <h2>${e.settings_grow}</h2>
    <div class="fields">
      ${t.grow.repot?c:R(t,"container_size_ml",e.container_size)}
      ${R(t,"tank_volume_l",e.tank_volume)}
      ${R(t,"power_price",e.power_price)}
    </div>
  </div>`}function Gs(t){let e=t.t,n=!!t.grow.sources?.device_pump,r=t.state("test_status");return a`<div class="card">
    <h2>${e.settings_tools}</h2>
    ${r&&r.state!=="unknown"?a`<div class="kv">
      <span>${e.test_result}</span><b>${e.test_states[r.state]??r.state}</b></div>`:c}
    <div class="actions">
      ${C(t,"test_setup",e.test_setup,e.confirm_test_setup)}
      ${C(t,"test_pump",e.test_pump,e.confirm_test_pump,!n)}
      ${n?c:a`<span class="muted">${e.no_pump}</span>`}
    </div>
    <div class="actions">
      ${C(t,"export_csv",e.export_csv)}
      ${C(t,"mute_alerts",e.mute_alerts)}
    </div>
    ${t.grow.sources?.sensor_weight||t.grow.sources?.sensor_vwc?a`<h3>${e.reset_dryback}</h3>
    <p class="muted">${e.ui.reset_dryback_hint}</p>
    <div class="actions">${C(t,"reset_dryback",e.reset_dryback,`${e.reset_dryback}?`)}</div>`:c}
    <div class="actions isolated">
      ${C(t,"archive_grow",e.archive_grow,e.confirm_archive)}
    </div>
  </div>`}function or(t){return a`${sr(t)}<div class="cols wide">
    <div class="col">${Bs(t)}${Ws(t)}${Vs(t)}</div>
    <div class="col">${Fs(t)}${Us(t)}${Gs(t)}</div>
  </div>`}var js=300*1e3,Zs=10*1e3,ar=3600*1e3,lr=216,ur="precision_grow_panel_grow",dr="precision_grow_panel_tab",Ks=6*3600*1e3,ae=["overview","irrigation","rootzone","climate","nutrients","log","reports","settings"],qs={overview:()=>kn,irrigation:t=>Tn({grow:t}),rootzone:()=>qn,climate:()=>An,nutrients:()=>Fn,log:()=>null,reports:()=>Gn,settings:()=>null},Ys={energy:"reports"};function Xs(){let t=localStorage.getItem(dr)??"",e=Ys[t]??t;return ae.includes(e)?e:"overview"}var Ft=class extends M{constructor(){super();this.narrow=!1;this._grows=null;this._selected=localStorage.getItem(ur);this._tab=Xs();this._error=null;this._history={};this._reports={};this._reportDate=null;this._photos={};this._photoLinks=new Map;this._uploads={};this._photoOpen=null;this._photoLimit=ne;this._onLocation=()=>{this._applyLink()&&this._refresh()};this.addEventListener("pg-tab",n=>{let r=n.detail?.tab;ae.includes(r)&&(this._setTab(r),this.renderRoot.querySelector(".content")?.scrollIntoView?.({block:"start"}))})}_applyLink(){if(!this._grows||!location.pathname.startsWith("/precision-grow"))return!1;let n=new URLSearchParams(location.search),r=n.get("tab"),s=n.get("grow");return r===null&&s===null?!1:(r&&ae.includes(r)&&(r!==this._tab&&(this._history={}),this._tab=r),s&&this._grows.some(i=>i.entry_id===s)&&(this._selected=s),this._reportDate=null,this._resetPhotos(),history.replaceState(history.state,"",location.pathname),!0)}connectedCallback(){super.connectedCallback(),window.addEventListener("location-changed",this._onLocation),this._onLocation(),this._timer=window.setInterval(()=>this._refresh(),js),this._repotTimer=window.setInterval(()=>{this._tab==="settings"&&this._grow?.repot&&this._refresh()},Zs)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("location-changed",this._onLocation),this._timer&&window.clearInterval(this._timer),this._repotTimer&&window.clearInterval(this._repotTimer)}firstUpdated(){this._refresh()}updated(){let n=this.renderRoot.querySelector("dialog.lightbox");n?.open&&!n.firstElementChild&&n.close(),this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let r=this.renderRoot.querySelector(".tabs button.active");if(r&&r!==this._shownTab){this._shownTab=r;let s=r.parentElement;s.scrollLeft=r.offsetLeft-(s.clientWidth-r.offsetWidth)/2}}get _t(){return fn(this.hass?.locale?.language??this.hass?.language)}get _grow(){if(this._grows?.length)return this._grows.find(n=>n.entry_id===this._selected)??this._grows[0]}async _refresh(){if(this.hass){try{let n=await this.hass.callWS({type:"precision_grow/grows"});this._grows=n.grows,this._error=null}catch(n){this._error=`${this._t.error}: ${n?.message??n}`;return}this._applyLink(),await Promise.all([this._loadHistory(),this._loadReports(),this._loadPhotos()])}}async _loadReports(){let n=this._grow?.entry_id;if(!n||this._tab!=="reports")return;let r;try{r=(await this.hass.callWS({type:"precision_grow/reports",entry_id:n})).reports}catch{r=this._reports[n]??[]}this._reports={...this._reports,[n]:r}}async _loadPhotos(n=this._tab==="log"?this._grow?.entry_id:void 0){if(!n)return;let r;try{r=await this.hass.callWS({type:"precision_grow/photos",entry_id:n}),r.photos=r.photos.map(s=>this._keepLinks(`${n}/${s.name}`,s))}catch{r=this._photos[n]??{photos:[],storage:{path:"",away:!1,pending:0}}}this._photos={...this._photos,[n]:r}}_keepLinks(n,r){let s=this._photoLinks.get(n);return(!s||Date.now()-s.at>Ks)&&(s={at:Date.now(),thumb:r.thumb,full:r.full},this._photoLinks.set(n,s)),{...r,thumb:s.thumb,full:s.full}}async _addPhotos(n,r){await Mn(this.hass,n,r,s=>this._uploads={...this._uploads,[n]:s}),await this._loadPhotos(n)}async _showPhoto(n){if(this._photoOpen=n,n===null)return;await this.updateComplete;let r=this.renderRoot.querySelector("dialog.lightbox");r&&!r.open&&r.showModal()}_resetPhotos(){this._photoOpen=null,this._photoLimit=ne}async _loadHistory(){let n=this._grow,r=n?qs[this._tab](n):null;if(!n||!r)return;let s=new Map;for(let[o,u]of Object.entries(r)){let l=n.entities[o];l&&s.set(u,[...s.get(u)??[],l])}if(!s.size){this._history={};return}let i=Date.now();try{let o=await Promise.all([...s.entries()].map(async([u,l])=>{let d=await this.hass.callWS({type:"history/history_during_period",start_time:new Date(i-Math.min(u,lr)*ar).toISOString(),end_time:new Date(i).toISOString(),entity_ids:l,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});return u>lr?this._withStatistics(d,l,i-u*ar):d}));this._history=Object.assign({},...o)}catch{this._history={}}}async _withStatistics(n,r,s){let i={};try{i=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(s).toISOString(),statistic_ids:r,period:"hour",types:["mean","state"]})}catch{return n}let o={...n};for(let u of r){let l=n[u]??[],d=l.length?l[0].lu:1/0,p=(i[u]??[]).map(m=>({s:String(m.mean??m.state??""),lu:m.start/1e3})).filter(m=>m.s!==""&&m.lu<d),h=p.flatMap((m,f)=>f&&m.lu-p[f-1].lu>1.5*3600?[{s:"unavailable",lu:p[f-1].lu+3600},m]:[m]);o[u]=[...h,...l]}return o}reload(){this._refresh()}_select(n){this._selected=n.target.value,localStorage.setItem(ur,this._selected),this._reportDate=null,this._resetPhotos(),this._refresh()}_setTab(n){n!==this._tab&&(this._tab=n,localStorage.setItem(dr,n),this._history={},this._resetPhotos(),this._uploads=Object.fromEntries(Object.entries(this._uploads).filter(([,r])=>r.busy)),this._refresh())}_toolbar(n){let r=this._t;return a`
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <div class="title">Precision Grow</div>
        ${this._grows&&this._grows.length>1?a`<select class="growsel" @change=${this._select} aria-label="Grow">
              ${this._grows.map(s=>a`<option value=${s.entry_id}
                ?selected=${s.entry_id===n?.entry_id}>${s.title}</option>`)}
            </select>`:n?a`<div class="growname">${n.title}</div>`:c}
      </div>
      ${n?a`<nav class="tabs" role="tablist">
        ${ae.map(s=>a`<button role="tab" aria-selected=${s===this._tab}
          class=${s===this._tab?"active":""} @click=${()=>this._setTab(s)}>${r.tabs[s]}</button>`)}
      </nav>`:c}`}_status(n){let r=this._t,s=r.ui,i=n.grow;if(Y(n))return a`${this._flushBanner(n)}${Oe(n)}${Mt(n)?this._workBanner(n):c}`;if(i.repot)return Oe(n);if(Mt(n))return this._workBanner(n);let o=n.num("week_in_phase"),u=n.num("day_in_phase"),l=n.num("day_total"),d=n.state("steering_mode")?.state,p=n.state("p_phase")?.state??i.history?.day?.phase??null,h=n.state("auto_irrigation"),m=n.state("irrigation_locked")?.state==="on",f=n.state("steering_status")?.state==="pot_off",v=n.state("alert_level"),w=v?.attributes.count??0,$=[o!==null?_(s.week,{n:o}):"",u!==null?_(s.day_n,{n:u}):""].filter(Boolean).join(", ");return a`<section class="status wide" style="--phase:${ee[i.phase]??"var(--divider-color)"}">
      <div class="srow">
        <div class="sphase">
          <span class="pname">${r.phases[i.phase]??i.phase}</span>
          ${$?a`<span class="pweek">${$}</span>`:c}
          ${l!==null?a`<span class="pday">${_(s.grow_day,{n:l})}</span>`:c}
        </div>
        <div class="chips">
          ${d?a`<button class="chip" @click=${()=>n.moreInfo("steering_mode")}>${r.modes[d]??d}</button>`:c}
          ${p?a`<button class="chip" title=${s.p_desc[p]??""} @click=${()=>n.moreInfo("p_phase")}>${p} ${s.p_short[p]??""}</button>`:c}
          ${h?a`<button class="chip ${f?"warning":m?"critical":h.state==="on"?"on":""}"
            @click=${()=>n.goTab("irrigation")}><span class="led"></span>${f?s.paused:m?Rt(n)?s.emergency_only:s.locked:h.state==="on"?s.auto_on:s.auto_off}</button>`:c}
          ${v?a`<button class="chip ${v.state}" @click=${()=>n.moreInfo("alert_level")}>
            ${w?`${r.alerts}: ${w}`:r.no_alerts}</button>`:c}
          ${i.pots?.length?C(n,"work_start",s.work_start):c}
        </div>
      </div>
      ${this._tab==="overview"||this._tab==="irrigation"?this._dayStrip(n):c}
    </section>`}_workBanner(n){let r=this._t.ui,s=n.grow.work?.since?new Date(n.grow.work.since):null,i=s&&!isNaN(s.getTime())?s.toLocaleTimeString(n.lang,{hour:"2-digit",minute:"2-digit"}):null,o=(n.grow.pots??[]).filter(l=>l.on_scale===!1).map(l=>l.name),u=n.grow.work?.done===!0;return a`<section class="status work wide" role="status">
      <div class="srow">
        <div class="wtext">
          <span class="pname">${r.work_running}</span>
          <span>${i?_(r.work_since,{time:i}):r.paused}</span>
          <span>${u?o.length?_(r.work_wait_pots,{pots:o.join(", ")}):r.work_wait:r.work_end_hint}</span>
        </div>
        ${C(n,"work_done",r.work_finish,void 0,u)}
      </div>
    </section>`}_flushBanner(n){let r=this._t,s=Y(n)==="wait_tank",i=n.state("flush_status")?.attributes??{},o=i.recipe?.mix,u=n.grow.runoff_slots?.length??1,l=n.grow.entities.stop_flush;return a`<section class="status work wide" role="status">
      <div class="srow">
        <div class="wtext">
          <span class="pname">${s?r.flush_back_title:r.flush_move_title}</span>
          ${s?a`<span>${r.flush_states[i.result]??""}</span>`:a`${o?a`<span>${r.flush_need}: ${_(r.flush_need_value,{l:n.number(o.volume_l,1),n:u})}</span>`:c}
              <span>${r.flush_check}</span>`}
          <span>${r.flush_paused}</span>
        </div>
        <div class="wbtns">
          ${C(n,"confirm_flush",s?r.flush_back_done:r.flush_move_done)}
          ${!s&&l?a`<button class="action" @click=${()=>ot(n,"button","press",l)}>${r.flush_cancel}</button>`:c}
          ${n.num("runoff_bucket")!==null&&n.grow.entities.bucket_emptied?a`<button class="action" @click=${()=>ot(n,"button","press",n.grow.entities.bucket_emptied)}>${r.ui.bucket_emptied}</button>`:c}
        </div>
        ${s?c:a`<span class="wnote">${r.flush_cancel_hint}</span>`}
      </div>
    </section>`}_dayStrip(n){let r=this._t.ui,s=Date.now(),i=Et(n.grow.history?.day,s);if(!i)return c;let o=i.off-i.on,u=f=>Math.min(100,Math.max(0,(f-i.on)/o*100)),l=f=>new Date(f).toLocaleTimeString(n.lang,{hour:"2-digit",minute:"2-digit"}),d=s>=i.off||s<i.on,p=n.grow.history?.day?.planned_last_shot_at,h=p?Date.parse(p):NaN,m=!d&&!isNaN(h)&&h>i.on&&h<i.off;return a`<div class="daystrip ${d?"night":""}">
      <div class="dbar">
        ${i.phases.map(f=>{let v=!d&&f.phase===i.current;return a`<div class="pseg ${f.end>=i.off?"last":""} ${v?"cur":""} ${f.future&&!d?"future":""} ${f.end<=s||d?"past":""}"
            style="left:${u(f.start)}%;width:calc(${u(f.end)-u(f.start)}% - ${f.end<i.off?2:0}px)" title=${`${f.phase}: ${r.p_desc[f.phase]}`}>
            ${u(f.end)-u(f.start)>6?a`<span>${f.phase}</span>`:c}</div>`})}
        ${m?a`<div class="plan" style="left:${u(h)}%"></div>`:c}
        ${d?c:a`<div class="now" style="left:${u(s)}%"><span>${r.now}</span></div>`}
      </div>
      <div class="times">
        <span>${r.lights_on} ${l(i.on)}</span>
        ${d?a`<span>${r.night}</span>`:c}
        <span>${r.lights_off} ${l(i.off)}</span>
      </div>
      ${m?a`<div class="planrow"><span style="left:clamp(84px, ${u(h)}%, calc(100% - 84px))">${_(r.planned_last,{time:l(h)})}</span></div>`:c}
    </div>`}_body(n){switch(this._tab){case"irrigation":return Cn(n);case"rootzone":return Qn(n);case"climate":return Dn(n);case"nutrients":return On(n);case"log":return Nn(n,{photos:this._photos[n.grow.entry_id],upload:this._uploads[n.grow.entry_id],limit:this._photoLimit,open:this._photoOpen,show:r=>this._showPhoto(r),more:()=>this._photoLimit+=ne,add:r=>this._addPhotos(n.grow.entry_id,r)});case"reports":return Zn(n,{reports:this._reports[n.grow.entry_id],date:this._reportDate,select:r=>this._reportDate=r});case"settings":return or(n);default:return Sn(n)}}render(){let n=this._t;if(this._error)return a`${this._toolbar(void 0)}<div class="msg">${this._error}</div>`;if(this._grows===null)return a`${this._toolbar(void 0)}<div class="msg">${n.loading}</div>`;let r=this._grow;if(!r)return a`${this._toolbar(void 0)}<div class="msg">${n.no_grow}</div>`;let s=new Yt(this.hass,r,n,this._history,this);return a`${this._toolbar(r)}
      <div class="content">
        ${this._status(s)}
        ${this._body(s)}
      </div>`}};Ft.properties={hass:{attribute:!1},narrow:{type:Boolean},_grows:{state:!0},_selected:{state:!0},_tab:{state:!0},_error:{state:!0},_history:{state:!0},_reports:{state:!0},_reportDate:{state:!0},_photos:{state:!0},_uploads:{state:!0},_photoOpen:{state:!0},_photoLimit:{state:!0}},Ft.styles=I`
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

    /* daily report */
    .daynav { display: flex; align-items: center; gap: 8px; font-size: 14px; font-variant-numeric: tabular-nums; }
    .daynav button.action { min-width: 44px; min-height: 44px; padding: 0; font-size: 20px; line-height: 1; }
    .rsections { display: grid; gap: 0 32px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
      align-items: start; }
    .rsections > section { min-width: 0; }
    .rsections > .wide { grid-column: 1 / -1; }
    .rsections .list .grow { min-width: 0; overflow-wrap: anywhere; }
    .rsections .list li > span:not(.grow) { font-variant-numeric: tabular-nums; }
    .rsections .sev { flex: none; align-self: center; margin: 0; }
    .scroll { overflow-x: auto; }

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
    .ethumbs { display: flex; flex-wrap: wrap; gap: 8px; margin: 6px 0; }
    .ethumbs .thumb { width: 72px; flex: none; }
    .edate { font-weight: 500; }

    /* grow log photos */
    .upload { margin-top: 12px; display: flex; flex-wrap: wrap; gap: 0 8px; }
    .upstate { flex: 1 0 100%; }
    @media not all and (any-pointer: coarse) { .upload .camera { display: none; } }
    .vh, input.filein { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden;
      clip-path: inset(50%); white-space: nowrap; border: 0; opacity: 0; }
    label.filebtn { display: inline-flex; flex-direction: row; align-items: center; justify-content: center; box-sizing: border-box;
      min-height: 44px; padding: 8px 18px; border-radius: 8px; border: 1px solid var(--divider-color); cursor: pointer;
      font-size: 14px; font-weight: 500; color: var(--primary-color); }
    label.filebtn:hover { background: color-mix(in srgb, var(--primary-color) 8%, transparent); }
    input.filein:focus-visible + label.filebtn { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    input.filein:disabled + label.filebtn { opacity: 0.5; cursor: default; background: none; }
    .photonote { margin: 0 0 12px; }
    .photos { display: grid; gap: 8px; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); }
    @container (min-width: 600px) { .photos { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); } }
    .thumb { all: unset; cursor: pointer; display: flex; flex-direction: column; min-width: 0; border-radius: 8px;
      font-size: 12px; line-height: 1.35; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .thumb img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 8px;
      background: var(--secondary-background-color); }
    .thumb img + span { margin-top: 4px; }
    .thumb:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    dialog.lightbox { box-sizing: border-box; width: min(96vw, 960px); max-width: none; max-height: 94vh; padding: 0;
      border: 1px solid var(--divider-color); border-radius: var(--pg-radius);
      background: var(--card-background-color); color: var(--primary-text-color); }
    dialog.lightbox::backdrop { background: rgba(0, 0, 0, 0.75); }
    .lbox { padding: 16px; font-size: 14px; line-height: 1.45; }
    .lbox img { display: block; width: 100%; max-height: 64vh; object-fit: contain; margin-bottom: 8px; }
    .lbox .actions { margin-bottom: 0; }
    .lbox .actions button.action { min-height: 44px; }
    .lbox .cardhead button.action { min-height: 44px; }
    .lbox a { color: var(--primary-color); margin-left: auto; padding: 12px 0; }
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
  `;customElements.get("precision-grow-panel")||customElements.define("precision-grow-panel",Ft);
