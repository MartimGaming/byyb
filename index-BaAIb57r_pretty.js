const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/404-CT34TdDs.js","assets/SEOHelmet-D6sDsFDs.js","assets/useApps-ByknQz10.js","assets/404-C8mpA6-L.css","assets/PrivacyPolicy-B-UqL9Vw.js","assets/TOS-D7-myEA7.js","assets/AuthMain-CZJedy9g.js","assets/loginregSlice-ArL5kg6M.js","assets/Segment-CqJIbpGw.js","assets/Icon-BeqeNi02.js","assets/Button-WRU5uxW7.js","assets/Form-BytEvbLU.js","assets/reduce-BQ5AynIq.js","assets/Message-D_RTVCbj.js","assets/Divider-DTQa0U6b.js","assets/Grid--pT9IM-h.js","assets/Chat-D18GElnz.js","assets/Container-CAXMgBj8.js","assets/Footer-CPjbCazA.js","assets/Footer-MSYhkWbt.css","assets/AuthCallback-VJOzq9m_.js","assets/Streak-B56hoePy.js","assets/SetupRequired-BlVrh2pK.js","assets/LoginRequired-Dfxz7pjC.js","assets/LoginRequired-CcXDily9.css","assets/BottomMarkdown-Bu-gBACX.js","assets/BottomMarkdown-CMgcS0vD.css","assets/Progress-0rlhb-PU.js","assets/Streak-DPGaBdm7.css","assets/semantic-BN-2OnR3.css","assets/Profile-C2XSOyUy.js","assets/Badges-CW3c6uIl.js","assets/Popup-B9a-k4Gr.js","assets/useCurUser-DMOqe8Ct.js","assets/Card-rF1naGVk.js","assets/Profile-Cd7Ieidg.css","assets/page-B4RVRJQx.js","assets/Accordion-ZFo5wy0k.js","assets/page-BJy63TV7.css","assets/page-7njS3bSE.js","assets/LeaderboardInit-BXe2YGwp.js","assets/LeaderboardInit-CxW6wLEe.css","assets/page-CXBLb2DJ.js","assets/page-CN55NL6v.js","assets/page-B2oUz0uf.js","assets/page-BMw3fWJC.css","assets/page-CT6a5NdP.js","assets/MainGrid-CrCIrvN3.js","assets/RelatedCategories-CKKBcTrK.js","assets/RelatedCategories-4J-qTSeD.css","assets/LoadMainGrid-B9uI9SOL.js","assets/MainGrid-BxSbj-_o.css","assets/CategoryGrid-Dl8TUnDi.js","assets/GameGrid-BOmcfruN.js","assets/setAppPlayed-DRfteRr2.js","assets/setAppPlayed-CYc5KYBI.css","assets/TopBanner-BPBZRLlT.js","assets/TopBanner-BPLtdiXd.css","assets/page-0dB9nMFe.js","assets/page-DvAINq4e.css","assets/page-BorQm0sc.js","assets/page--eS4XyfV.css","assets/page-CutmOC_I.js","assets/page-BNXFAVC6.css","assets/page-DNbKVJif.js","assets/page-pcd8e5e8.css","assets/page-CTNzdKv_.js","assets/page-b-hT3dSk.css","assets/COPYGameGrid-CTsyosN3.js"])))=>i.map(i=>d[i]);

var Bb=Object.defineProperty;
var zb=(r,e,t)=>e in r?Bb(r,e,{
enumerable:!0,configurable:!0,writable:!0,value:t}
):r[e]=t;
var kr=(r,e,t)=>zb(r,typeof e!="symbol"?e+"":e,t);
(function(){
const e=document.createElement("link").relList;
if(e&&e.supports&&e.supports("modulepreload"))return;
for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);
new MutationObserver(o=>{
for(const a of o)if(a.type==="childList")for(const u of a.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&i(u)}
).observe(document,{
childList:!0,subtree:!0}
);
function t(o){
const a={
}
;
return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}
function i(o){
if(o.ep)return;
o.ep=!0;
const a=t(o);
fetch(o.href,a)}
}
)();
function Mo(r){
return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}
function y_(r){
if(Object.prototype.hasOwnProperty.call(r,"__esModule"))return r;
var e=r.default;
if(typeof e=="function"){
var t=function i(){
return this instanceof i?Reflect.construct(e,arguments,this.constructor):e.apply(this,arguments)}
;
t.prototype=e.prototype}
else t={
}
;
return Object.defineProperty(t,"__esModule",{
value:!0}
),Object.keys(r).forEach(function(i){
var o=Object.getOwnPropertyDescriptor(r,i);
Object.defineProperty(t,i,o.get?o:{
enumerable:!0,get:function(){
return r[i]}
}
)}
),t}
var td={
exports:{
}
}
,to={
}
,rd={
exports:{
}
}
,be={
}
;
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gv;
function Hb(){
if(gv)return be;
gv=1;
var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),u=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),m=Symbol.iterator;
function y(R){
return R===null||typeof R!="object"?null:(R=m&&R[m]||R["@@iterator"],typeof R=="function"?R:null)}
var w={
isMounted:function(){
return!1}
,enqueueForceUpdate:function(){
}
,enqueueReplaceState:function(){
}
,enqueueSetState:function(){
}
}
,E=Object.assign,b={
}
;
function A(R,N,ue){
this.props=R,this.context=N,this.refs=b,this.updater=ue||w}
A.prototype.isReactComponent={
}
,A.prototype.setState=function(R,N){
if(typeof R!="object"&&typeof R!="function"&&R!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
this.updater.enqueueSetState(this,R,N,"setState")}
,A.prototype.forceUpdate=function(R){
this.updater.enqueueForceUpdate(this,R,"forceUpdate")}
;
function C(){
}
C.prototype=A.prototype;
function P(R,N,ue){
this.props=R,this.context=N,this.refs=b,this.updater=ue||w}
var S=P.prototype=new C;
S.constructor=P,E(S,A.prototype),S.isPureReactComponent=!0;
var $=Array.isArray,F=Object.prototype.hasOwnProperty,H={
current:null}
,V={
key:!0,ref:!0,__self:!0,__source:!0}
;
function G(R,N,ue){
var he,ye={
}
,me=null,$e=null;
if(N!=null)for(he in N.ref!==void 0&&($e=N.ref),N.key!==void 0&&(me=""+N.key),N)F.call(N,he)&&!V.hasOwnProperty(he)&&(ye[he]=N[he]);
var Oe=arguments.length-2;
if(Oe===1)ye.children=ue;
else if(1<Oe){
for(var Ne=Array(Oe),rt=0;
rt<Oe;
rt++)Ne[rt]=arguments[rt+2];
ye.children=Ne}
if(R&&R.defaultProps)for(he in Oe=R.defaultProps,Oe)ye[he]===void 0&&(ye[he]=Oe[he]);
return{
$$typeof:r,type:R,key:me,ref:$e,props:ye,_owner:H.current}
}
function le(R,N){
return{
$$typeof:r,type:R.type,key:N,ref:R.ref,props:R.props,_owner:R._owner}
}
function _e(R){
return typeof R=="object"&&R!==null&&R.$$typeof===r}
function xe(R){
var N={
"=":"=0",":":"=2"}
;
return"$"+R.replace(/[=:]/g,function(ue){
return N[ue]}
)}
var Pe=/\/+/g;
function je(R,N){
return typeof R=="object"&&R!==null&&R.key!=null?xe(""+R.key):N.toString(36)}
function Ge(R,N,ue,he,ye){
var me=typeof R;
(me==="undefined"||me==="boolean")&&(R=null);
var $e=!1;
if(R===null)$e=!0;
else switch(me){
case"string":case"number":$e=!0;
break;
case"object":switch(R.$$typeof){
case r:case e:$e=!0}
}
if($e)return $e=R,ye=ye($e),R=he===""?"."+je($e,0):he,$(ye)?(ue="",R!=null&&(ue=R.replace(Pe,"$&/")+"/"),Ge(ye,N,ue,"",function(rt){
return rt}
)):ye!=null&&(_e(ye)&&(ye=le(ye,ue+(!ye.key||$e&&$e.key===ye.key?"":(""+ye.key).replace(Pe,"$&/")+"/")+R)),N.push(ye)),1;
if($e=0,he=he===""?".":he+":",$(R))for(var Oe=0;
Oe<R.length;
Oe++){
me=R[Oe];
var Ne=he+je(me,Oe);
$e+=Ge(me,N,ue,Ne,ye)}
else if(Ne=y(R),typeof Ne=="function")for(R=Ne.call(R),Oe=0;
!(me=R.next()).done;
)me=me.value,Ne=he+je(me,Oe++),$e+=Ge(me,N,ue,Ne,ye);
else if(me==="object")throw N=String(R),Error("Objects are not valid as a React child (found: "+(N==="[object Object]"?"object with keys {
"+Object.keys(R).join(", ")+"}
":N)+"). If you meant to render a collection of children, use an array instead.");
return $e}
function Ke(R,N,ue){
if(R==null)return R;
var he=[],ye=0;
return Ge(R,he,"","",function(me){
return N.call(ue,me,ye++)}
),he}
function Je(R){
if(R._status===-1){
var N=R._result;
N=N(),N.then(function(ue){
(R._status===0||R._status===-1)&&(R._status=1,R._result=ue)}
,function(ue){
(R._status===0||R._status===-1)&&(R._status=2,R._result=ue)}
),R._status===-1&&(R._status=0,R._result=N)}
if(R._status===1)return R._result.default;
throw R._result}
var ke={
current:null}
,K={
transition:null}
,oe={
ReactCurrentDispatcher:ke,ReactCurrentBatchConfig:K,ReactCurrentOwner:H}
;
function J(){
throw Error("act(...) is not supported in production builds of React.")}
return be.Children={
map:Ke,forEach:function(R,N,ue){
Ke(R,function(){
N.apply(this,arguments)}
,ue)}
,count:function(R){
var N=0;
return Ke(R,function(){
N++}
),N}
,toArray:function(R){
return Ke(R,function(N){
return N}
)||[]}
,only:function(R){
if(!_e(R))throw Error("React.Children.only expected to receive a single React element child.");
return R}
}
,be.Component=A,be.Fragment=t,be.Profiler=o,be.PureComponent=P,be.StrictMode=i,be.Suspense=f,be.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=oe,be.act=J,be.cloneElement=function(R,N,ue){
if(R==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+R+".");
var he=E({
}
,R.props),ye=R.key,me=R.ref,$e=R._owner;
if(N!=null){
if(N.ref!==void 0&&(me=N.ref,$e=H.current),N.key!==void 0&&(ye=""+N.key),R.type&&R.type.defaultProps)var Oe=R.type.defaultProps;
for(Ne in N)F.call(N,Ne)&&!V.hasOwnProperty(Ne)&&(he[Ne]=N[Ne]===void 0&&Oe!==void 0?Oe[Ne]:N[Ne])}
var Ne=arguments.length-2;
if(Ne===1)he.children=ue;
else if(1<Ne){
Oe=Array(Ne);
for(var rt=0;
rt<Ne;
rt++)Oe[rt]=arguments[rt+2];
he.children=Oe}
return{
$$typeof:r,type:R.type,key:ye,ref:me,props:he,_owner:$e}
}
,be.createContext=function(R){
return R={
$$typeof:u,_currentValue:R,_currentValue2:R,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null}
,R.Provider={
$$typeof:a,_context:R}
,R.Consumer=R}
,be.createElement=G,be.createFactory=function(R){
var N=G.bind(null,R);
return N.type=R,N}
,be.createRef=function(){
return{
current:null}
}
,be.forwardRef=function(R){
return{
$$typeof:c,render:R}
}
,be.isValidElement=_e,be.lazy=function(R){
return{
$$typeof:g,_payload:{
_status:-1,_result:R}
,_init:Je}
}
,be.memo=function(R,N){
return{
$$typeof:h,type:R,compare:N===void 0?null:N}
}
,be.startTransition=function(R){
var N=K.transition;
K.transition={
}
;
try{
R()}
finally{
K.transition=N}
}
,be.unstable_act=J,be.useCallback=function(R,N){
return ke.current.useCallback(R,N)}
,be.useContext=function(R){
return ke.current.useContext(R)}
,be.useDebugValue=function(){
}
,be.useDeferredValue=function(R){
return ke.current.useDeferredValue(R)}
,be.useEffect=function(R,N){
return ke.current.useEffect(R,N)}
,be.useId=function(){
return ke.current.useId()}
,be.useImperativeHandle=function(R,N,ue){
return ke.current.useImperativeHandle(R,N,ue)}
,be.useInsertionEffect=function(R,N){
return ke.current.useInsertionEffect(R,N)}
,be.useLayoutEffect=function(R,N){
return ke.current.useLayoutEffect(R,N)}
,be.useMemo=function(R,N){
return ke.current.useMemo(R,N)}
,be.useReducer=function(R,N,ue){
return ke.current.useReducer(R,N,ue)}
,be.useRef=function(R){
return ke.current.useRef(R)}
,be.useState=function(R){
return ke.current.useState(R)}
,be.useSyncExternalStore=function(R,N,ue){
return ke.current.useSyncExternalStore(R,N,ue)}
,be.useTransition=function(){
return ke.current.useTransition()}
,be.version="18.3.1",be}
var vv;
function Jl(){
return vv||(vv=1,rd.exports=Hb()),rd.exports}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mv;
function qb(){
if(mv)return to;
mv=1;
var r=Jl(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={
key:!0,ref:!0,__self:!0,__source:!0}
;
function u(c,f,h){
var g,m={
}
,y=null,w=null;
h!==void 0&&(y=""+h),f.key!==void 0&&(y=""+f.key),f.ref!==void 0&&(w=f.ref);
for(g in f)i.call(f,g)&&!a.hasOwnProperty(g)&&(m[g]=f[g]);
if(c&&c.defaultProps)for(g in f=c.defaultProps,f)m[g]===void 0&&(m[g]=f[g]);
return{
$$typeof:e,type:c,key:y,ref:w,props:m,_owner:o.current}
}
return to.Fragment=t,to.jsx=u,to.jsxs=u,to}
var _v;
function Vb(){
return _v||(_v=1,td.exports=qb()),td.exports}
var Q=Vb(),rl={
}
,nd={
exports:{
}
}
,Mt={
}
,id={
exports:{
}
}
,sd={
}
;
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yv;
function Wb(){
return yv||(yv=1,(function(r){
function e(K,oe){
var J=K.length;
K.push(oe);
e:for(;
0<J;
){
var R=J-1>>>1,N=K[R];
if(0<o(N,oe))K[R]=oe,K[J]=N,J=R;
else break e}
}
function t(K){
return K.length===0?null:K[0]}
function i(K){
if(K.length===0)return null;
var oe=K[0],J=K.pop();
if(J!==oe){
K[0]=J;
e:for(var R=0,N=K.length,ue=N>>>1;
R<ue;
){
var he=2*(R+1)-1,ye=K[he],me=he+1,$e=K[me];
if(0>o(ye,J))me<N&&0>o($e,ye)?(K[R]=$e,K[me]=J,R=me):(K[R]=ye,K[he]=J,R=he);
else if(me<N&&0>o($e,J))K[R]=$e,K[me]=J,R=me;
else break e}
}
return oe}
function o(K,oe){
var J=K.sortIndex-oe.sortIndex;
return J!==0?J:K.id-oe.id}
if(typeof performance=="object"&&typeof performance.now=="function"){
var a=performance;
r.unstable_now=function(){
return a.now()}
}
else{
var u=Date,c=u.now();
r.unstable_now=function(){
return u.now()-c}
}
var f=[],h=[],g=1,m=null,y=3,w=!1,E=!1,b=!1,A=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;
typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);
function S(K){
for(var oe=t(h);
oe!==null;
){
if(oe.callback===null)i(h);
else if(oe.startTime<=K)i(h),oe.sortIndex=oe.expirationTime,e(f,oe);
else break;
oe=t(h)}
}
function $(K){
if(b=!1,S(K),!E)if(t(f)!==null)E=!0,Je(F);
else{
var oe=t(h);
oe!==null&&ke($,oe.startTime-K)}
}
function F(K,oe){
E=!1,b&&(b=!1,C(G),G=-1),w=!0;
var J=y;
try{
for(S(oe),m=t(f);
m!==null&&(!(m.expirationTime>oe)||K&&!xe());
){
var R=m.callback;
if(typeof R=="function"){
m.callback=null,y=m.priorityLevel;
var N=R(m.expirationTime<=oe);
oe=r.unstable_now(),typeof N=="function"?m.callback=N:m===t(f)&&i(f),S(oe)}
else i(f);
m=t(f)}
if(m!==null)var ue=!0;
else{
var he=t(h);
he!==null&&ke($,he.startTime-oe),ue=!1}
return ue}
finally{
m=null,y=J,w=!1}
}
var H=!1,V=null,G=-1,le=5,_e=-1;
function xe(){
return!(r.unstable_now()-_e<le)}
function Pe(){
if(V!==null){
var K=r.unstable_now();
_e=K;
var oe=!0;
try{
oe=V(!0,K)}
finally{
oe?je():(H=!1,V=null)}
}
else H=!1}
var je;
if(typeof P=="function")je=function(){
P(Pe)}
;
else if(typeof MessageChannel<"u"){
var Ge=new MessageChannel,Ke=Ge.port2;
Ge.port1.onmessage=Pe,je=function(){
Ke.postMessage(null)}
}
else je=function(){
A(Pe,0)}
;
function Je(K){
V=K,H||(H=!0,je())}
function ke(K,oe){
G=A(function(){
K(r.unstable_now())}
,oe)}
r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(K){
K.callback=null}
,r.unstable_continueExecution=function(){
E||w||(E=!0,Je(F))}
,r.unstable_forceFrameRate=function(K){
0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):le=0<K?Math.floor(1e3/K):5}
,r.unstable_getCurrentPriorityLevel=function(){
return y}
,r.unstable_getFirstCallbackNode=function(){
return t(f)}
,r.unstable_next=function(K){
switch(y){
case 1:case 2:case 3:var oe=3;
break;
default:oe=y}
var J=y;
y=oe;
try{
return K()}
finally{
y=J}
}
,r.unstable_pauseExecution=function(){
}
,r.unstable_requestPaint=function(){
}
,r.unstable_runWithPriority=function(K,oe){
switch(K){
case 1:case 2:case 3:case 4:case 5:break;
default:K=3}
var J=y;
y=K;
try{
return oe()}
finally{
y=J}
}
,r.unstable_scheduleCallback=function(K,oe,J){
var R=r.unstable_now();
switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?R+J:R):J=R,K){
case 1:var N=-1;
break;
case 2:N=250;
break;
case 5:N=1073741823;
break;
case 4:N=1e4;
break;
default:N=5e3}
return N=J+N,K={
id:g++,callback:oe,priorityLevel:K,startTime:J,expirationTime:N,sortIndex:-1}
,J>R?(K.sortIndex=J,e(h,K),t(f)===null&&K===t(h)&&(b?(C(G),G=-1):b=!0,ke($,J-R))):(K.sortIndex=N,e(f,K),E||w||(E=!0,Je(F))),K}
,r.unstable_shouldYield=xe,r.unstable_wrapCallback=function(K){
var oe=y;
return function(){
var J=y;
y=oe;
try{
return K.apply(this,arguments)}
finally{
y=J}
}
}
}
)(sd)),sd}
var wv;
function Gb(){
return wv||(wv=1,id.exports=Wb()),id.exports}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Av;
function Kb(){
if(Av)return Mt;
Av=1;
var r=Jl(),e=Gb();
function t(n){
for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;
l<arguments.length;
l++)s+="&args[]="+encodeURIComponent(arguments[l]);
return"Minified React error #"+n+";
 visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}
var i=new Set,o={
}
;
function a(n,s){
u(n,s),u(n+"Capture",s)}
function u(n,s){
for(o[n]=s,n=0;
n<s.length;
n++)i.add(s[n])}
var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={
}
,m={
}
;
function y(n){
return f.call(m,n)?!0:f.call(g,n)?!1:h.test(n)?m[n]=!0:(g[n]=!0,!1)}
function w(n,s,l,d){
if(l!==null&&l.type===0)return!1;
switch(typeof s){
case"function":case"symbol":return!0;
case"boolean":return d?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");
default:return!1}
}
function E(n,s,l,d){
if(s===null||typeof s>"u"||w(n,s,l,d))return!0;
if(d)return!1;
if(l!==null)switch(l.type){
case 3:return!s;
case 4:return s===!1;
case 5:return isNaN(s);
case 6:return isNaN(s)||1>s}
return!1}
function b(n,s,l,d,p,v,_){
this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=d,this.attributeNamespace=p,this.mustUseProperty=l,this.propertyName=n,this.type=s,this.sanitizeURL=v,this.removeEmptyString=_}
var A={
}
;
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){
A[n]=new b(n,0,!1,n,null,!1,!1)}
),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){
var s=n[0];
A[s]=new b(s,1,!1,n[1],null,!1,!1)}
),["contentEditable","draggable","spellCheck","value"].forEach(function(n){
A[n]=new b(n,2,!1,n.toLowerCase(),null,!1,!1)}
),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){
A[n]=new b(n,2,!1,n,null,!1,!1)}
),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){
A[n]=new b(n,3,!1,n.toLowerCase(),null,!1,!1)}
),["checked","multiple","muted","selected"].forEach(function(n){
A[n]=new b(n,3,!0,n,null,!1,!1)}
),["capture","download"].forEach(function(n){
A[n]=new b(n,4,!1,n,null,!1,!1)}
),["cols","rows","size","span"].forEach(function(n){
A[n]=new b(n,6,!1,n,null,!1,!1)}
),["rowSpan","start"].forEach(function(n){
A[n]=new b(n,5,!1,n.toLowerCase(),null,!1,!1)}
);
var C=/[\-:]([a-z])/g;
function P(n){
return n[1].toUpperCase()}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){
var s=n.replace(C,P);
A[s]=new b(s,1,!1,n,null,!1,!1)}
),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){
var s=n.replace(C,P);
A[s]=new b(s,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}
),["xml:base","xml:lang","xml:space"].forEach(function(n){
var s=n.replace(C,P);
A[s]=new b(s,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}
),["tabIndex","crossOrigin"].forEach(function(n){
A[n]=new b(n,1,!1,n.toLowerCase(),null,!1,!1)}
),A.xlinkHref=new b("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){
A[n]=new b(n,1,!1,n.toLowerCase(),null,!0,!0)}
);
function S(n,s,l,d){
var p=A.hasOwnProperty(s)?A[s]:null;
(p!==null?p.type!==0:d||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(E(s,l,p,d)&&(l=null),d||p===null?y(s)&&(l===null?n.removeAttribute(s):n.setAttribute(s,""+l)):p.mustUseProperty?n[p.propertyName]=l===null?p.type===3?!1:"":l:(s=p.attributeName,d=p.attributeNamespace,l===null?n.removeAttribute(s):(p=p.type,l=p===3||p===4&&l===!0?"":""+l,d?n.setAttributeNS(d,s,l):n.setAttribute(s,l))))}
var $=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,F=Symbol.for("react.element"),H=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),le=Symbol.for("react.profiler"),_e=Symbol.for("react.provider"),xe=Symbol.for("react.context"),Pe=Symbol.for("react.forward_ref"),je=Symbol.for("react.suspense"),Ge=Symbol.for("react.suspense_list"),Ke=Symbol.for("react.memo"),Je=Symbol.for("react.lazy"),ke=Symbol.for("react.offscreen"),K=Symbol.iterator;
function oe(n){
return n===null||typeof n!="object"?null:(n=K&&n[K]||n["@@iterator"],typeof n=="function"?n:null)}
var J=Object.assign,R;
function N(n){
if(R===void 0)try{
throw Error()}
catch(l){
var s=l.stack.trim().match(/\n( *(at )?)/);
R=s&&s[1]||""}
return`
`+R+n}
var ue=!1;
function he(n,s){
if(!n||ue)return"";
ue=!0;
var l=Error.prepareStackTrace;
Error.prepareStackTrace=void 0;
try{
if(s)if(s=function(){
throw Error()}
,Object.defineProperty(s.prototype,"props",{
set:function(){
throw Error()}
}
),typeof Reflect=="object"&&Reflect.construct){
try{
Reflect.construct(s,[])}
catch(L){
var d=L}
Reflect.construct(n,[],s)}
else{
try{
s.call()}
catch(L){
d=L}
n.call(s.prototype)}
else{
try{
throw Error()}
catch(L){
d=L}
n()}
}
catch(L){
if(L&&d&&typeof L.stack=="string"){
for(var p=L.stack.split(`
`),v=d.stack.split(`
`),_=p.length-1,k=v.length-1;
1<=_&&0<=k&&p[_]!==v[k];
)k--;
for(;
1<=_&&0<=k;
_--,k--)if(p[_]!==v[k]){
if(_!==1||k!==1)do if(_--,k--,0>k||p[_]!==v[k]){
var T=`
`+p[_].replace(" at new "," at ");
return n.displayName&&T.includes("<anonymous>")&&(T=T.replace("<anonymous>",n.displayName)),T}
while(1<=_&&0<=k);
break}
}
}
finally{
ue=!1,Error.prepareStackTrace=l}
return(n=n?n.displayName||n.name:"")?N(n):""}
function ye(n){
switch(n.tag){
case 5:return N(n.type);
case 16:return N("Lazy");
case 13:return N("Suspense");
case 19:return N("SuspenseList");
case 0:case 2:case 15:return n=he(n.type,!1),n;
case 11:return n=he(n.type.render,!1),n;
case 1:return n=he(n.type,!0),n;
default:return""}
}
function me(n){
if(n==null)return null;
if(typeof n=="function")return n.displayName||n.name||null;
if(typeof n=="string")return n;
switch(n){
case V:return"Fragment";
case H:return"Portal";
case le:return"Profiler";
case G:return"StrictMode";
case je:return"Suspense";
case Ge:return"SuspenseList"}
if(typeof n=="object")switch(n.$$typeof){
case xe:return(n.displayName||"Context")+".Consumer";
case _e:return(n._context.displayName||"Context")+".Provider";
case Pe:var s=n.render;
return n=n.displayName,n||(n=s.displayName||s.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;
case Ke:return s=n.displayName||null,s!==null?s:me(n.type)||"Memo";
case Je:s=n._payload,n=n._init;
try{
return me(n(s))}
catch{
}
}
return null}
function $e(n){
var s=n.type;
switch(n.tag){
case 24:return"Cache";
case 9:return(s.displayName||"Context")+".Consumer";
case 10:return(s._context.displayName||"Context")+".Provider";
case 18:return"DehydratedFragment";
case 11:return n=s.render,n=n.displayName||n.name||"",s.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");
case 7:return"Fragment";
case 5:return s;
case 4:return"Portal";
case 3:return"Root";
case 6:return"Text";
case 16:return me(s);
case 8:return s===G?"StrictMode":"Mode";
case 22:return"Offscreen";
case 12:return"Profiler";
case 21:return"Scope";
case 13:return"Suspense";
case 19:return"SuspenseList";
case 25:return"TracingMarker";
case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;
if(typeof s=="string")return s}
return null}
function Oe(n){
switch(typeof n){
case"boolean":case"number":case"string":case"undefined":return n;
case"object":return n;
default:return""}
}
function Ne(n){
var s=n.type;
return(n=n.nodeName)&&n.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}
function rt(n){
var s=Ne(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,s),d=""+n[s];
if(!n.hasOwnProperty(s)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){
var p=l.get,v=l.set;
return Object.defineProperty(n,s,{
configurable:!0,get:function(){
return p.call(this)}
,set:function(_){
d=""+_,v.call(this,_)}
}
),Object.defineProperty(n,s,{
enumerable:l.enumerable}
),{
getValue:function(){
return d}
,setValue:function(_){
d=""+_}
,stopTracking:function(){
n._valueTracker=null,delete n[s]}
}
}
}
function di(n){
n._valueTracker||(n._valueTracker=rt(n))}
function hs(n){
if(!n)return!1;
var s=n._valueTracker;
if(!s)return!0;
var l=s.getValue(),d="";
return n&&(d=Ne(n)?n.checked?"true":"false":n.value),n=d,n!==l?(s.setValue(n),!0):!1}
function Yr(n){
if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;
try{
return n.activeElement||n.body}
catch{
return n.body}
}
function fi(n,s){
var l=s.checked;
return J({
}
,s,{
defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked}
)}
function ps(n,s){
var l=s.defaultValue==null?"":s.defaultValue,d=s.checked!=null?s.checked:s.defaultChecked;
l=Oe(s.value!=null?s.value:l),n._wrapperState={
initialChecked:d,initialValue:l,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}
}
function gs(n,s){
s=s.checked,s!=null&&S(n,"checked",s,!1)}
function Rn(n,s){
gs(n,s);
var l=Oe(s.value),d=s.type;
if(l!=null)d==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);
else if(d==="submit"||d==="reset"){
n.removeAttribute("value");
return}
s.hasOwnProperty("value")?cu(n,s.type,l):s.hasOwnProperty("defaultValue")&&cu(n,s.type,Oe(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(n.defaultChecked=!!s.defaultChecked)}
function kh(n,s,l){
if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){
var d=s.type;
if(!(d!=="submit"&&d!=="reset"||s.value!==void 0&&s.value!==null))return;
s=""+n._wrapperState.initialValue,l||s===n.value||(n.value=s),n.defaultValue=s}
l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}
function cu(n,s,l){
(s!=="number"||Yr(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}
var vs=Array.isArray;
function hi(n,s,l,d){
if(n=n.options,s){
s={
}
;
for(var p=0;
p<l.length;
p++)s["$"+l[p]]=!0;
for(l=0;
l<n.length;
l++)p=s.hasOwnProperty("$"+n[l].value),n[l].selected!==p&&(n[l].selected=p),p&&d&&(n[l].defaultSelected=!0)}
else{
for(l=""+Oe(l),s=null,p=0;
p<n.length;
p++){
if(n[p].value===l){
n[p].selected=!0,d&&(n[p].defaultSelected=!0);
return}
s!==null||n[p].disabled||(s=n[p])}
s!==null&&(s.selected=!0)}
}
function du(n,s){
if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));
return J({
}
,s,{
value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue}
)}
function Sh(n,s){
var l=s.value;
if(l==null){
if(l=s.children,s=s.defaultValue,l!=null){
if(s!=null)throw Error(t(92));
if(vs(l)){
if(1<l.length)throw Error(t(93));
l=l[0]}
s=l}
s==null&&(s=""),l=s}
n._wrapperState={
initialValue:Oe(l)}
}
function Th(n,s){
var l=Oe(s.value),d=Oe(s.defaultValue);
l!=null&&(l=""+l,l!==n.value&&(n.value=l),s.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),d!=null&&(n.defaultValue=""+d)}
function xh(n){
var s=n.textContent;
s===n._wrapperState.initialValue&&s!==""&&s!==null&&(n.value=s)}
function Ch(n){
switch(n){
case"svg":return"http://www.w3.org/2000/svg";
case"math":return"http://www.w3.org/1998/Math/MathML";
default:return"http://www.w3.org/1999/xhtml"}
}
function fu(n,s){
return n==null||n==="http://www.w3.org/1999/xhtml"?Ch(s):n==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":n}
var Ko,Ph=(function(n){
return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,l,d,p){
MSApp.execUnsafeLocalFunction(function(){
return n(s,l,d,p)}
)}
:n}
)(function(n,s){
if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=s;
else{
for(Ko=Ko||document.createElement("div"),Ko.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=Ko.firstChild;
n.firstChild;
)n.removeChild(n.firstChild);
for(;
s.firstChild;
)n.appendChild(s.firstChild)}
}
);
function ms(n,s){
if(s){
var l=n.firstChild;
if(l&&l===n.lastChild&&l.nodeType===3){
l.nodeValue=s;
return}
}
n.textContent=s}
var _s={
animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0}
,Vw=["Webkit","ms","Moz","O"];
Object.keys(_s).forEach(function(n){
Vw.forEach(function(s){
s=s+n.charAt(0).toUpperCase()+n.substring(1),_s[s]=_s[n]}
)}
);
function Oh(n,s,l){
return s==null||typeof s=="boolean"||s===""?"":l||typeof s!="number"||s===0||_s.hasOwnProperty(n)&&_s[n]?(""+s).trim():s+"px"}
function Rh(n,s){
n=n.style;
for(var l in s)if(s.hasOwnProperty(l)){
var d=l.indexOf("--")===0,p=Oh(l,s[l],d);
l==="float"&&(l="cssFloat"),d?n.setProperty(l,p):n[l]=p}
}
var Ww=J({
menuitem:!0}
,{
area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0}
);
function hu(n,s){
if(s){
if(Ww[n]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,n));
if(s.dangerouslySetInnerHTML!=null){
if(s.children!=null)throw Error(t(60));
if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}
if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}
}
function pu(n,s){
if(n.indexOf("-")===-1)return typeof s.is=="string";
switch(n){
case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;
default:return!0}
}
var gu=null;
function vu(n){
return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}
var mu=null,pi=null,gi=null;
function Ih(n){
if(n=Us(n)){
if(typeof mu!="function")throw Error(t(280));
var s=n.stateNode;
s&&(s=ma(s),mu(n.stateNode,n.type,s))}
}
function jh(n){
pi?gi?gi.push(n):gi=[n]:pi=n}
function $h(){
if(pi){
var n=pi,s=gi;
if(gi=pi=null,Ih(n),s)for(n=0;
n<s.length;
n++)Ih(s[n])}
}
function Lh(n,s){
return n(s)}
function Dh(){
}
var _u=!1;
function Nh(n,s,l){
if(_u)return n(s,l);
_u=!0;
try{
return Lh(n,s,l)}
finally{
_u=!1,(pi!==null||gi!==null)&&(Dh(),$h())}
}
function ys(n,s){
var l=n.stateNode;
if(l===null)return null;
var d=ma(l);
if(d===null)return null;
l=d[s];
e:switch(s){
case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(d=!d.disabled)||(n=n.type,d=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!d;
break e;
default:n=!1}
if(n)return null;
if(l&&typeof l!="function")throw Error(t(231,s,typeof l));
return l}
var yu=!1;
if(c)try{
var ws={
}
;
Object.defineProperty(ws,"passive",{
get:function(){
yu=!0}
}
),window.addEventListener("test",ws,ws),window.removeEventListener("test",ws,ws)}
catch{
yu=!1}
function Gw(n,s,l,d,p,v,_,k,T){
var L=Array.prototype.slice.call(arguments,3);
try{
s.apply(l,L)}
catch(U){
this.onError(U)}
}
var As=!1,Jo=null,Yo=!1,wu=null,Kw={
onError:function(n){
As=!0,Jo=n}
}
;
function Jw(n,s,l,d,p,v,_,k,T){
As=!1,Jo=null,Gw.apply(Kw,arguments)}
function Yw(n,s,l,d,p,v,_,k,T){
if(Jw.apply(this,arguments),As){
if(As){
var L=Jo;
As=!1,Jo=null}
else throw Error(t(198));
Yo||(Yo=!0,wu=L)}
}
function In(n){
var s=n,l=n;
if(n.alternate)for(;
s.return;
)s=s.return;
else{
n=s;
do s=n,(s.flags&4098)!==0&&(l=s.return),n=s.return;
while(n)}
return s.tag===3?l:null}
function Mh(n){
if(n.tag===13){
var s=n.memoizedState;
if(s===null&&(n=n.alternate,n!==null&&(s=n.memoizedState)),s!==null)return s.dehydrated}
return null}
function Fh(n){
if(In(n)!==n)throw Error(t(188))}
function Qw(n){
var s=n.alternate;
if(!s){
if(s=In(n),s===null)throw Error(t(188));
return s!==n?null:n}
for(var l=n,d=s;
;
){
var p=l.return;
if(p===null)break;
var v=p.alternate;
if(v===null){
if(d=p.return,d!==null){
l=d;
continue}
break}
if(p.child===v.child){
for(v=p.child;
v;
){
if(v===l)return Fh(p),n;
if(v===d)return Fh(p),s;
v=v.sibling}
throw Error(t(188))}
if(l.return!==d.return)l=p,d=v;
else{
for(var _=!1,k=p.child;
k;
){
if(k===l){
_=!0,l=p,d=v;
break}
if(k===d){
_=!0,d=p,l=v;
break}
k=k.sibling}
if(!_){
for(k=v.child;
k;
){
if(k===l){
_=!0,l=v,d=p;
break}
if(k===d){
_=!0,d=v,l=p;
break}
k=k.sibling}
if(!_)throw Error(t(189))}
}
if(l.alternate!==d)throw Error(t(190))}
if(l.tag!==3)throw Error(t(188));
return l.stateNode.current===l?n:s}
function Uh(n){
return n=Qw(n),n!==null?Bh(n):null}
function Bh(n){
if(n.tag===5||n.tag===6)return n;
for(n=n.child;
n!==null;
){
var s=Bh(n);
if(s!==null)return s;
n=n.sibling}
return null}
var zh=e.unstable_scheduleCallback,Hh=e.unstable_cancelCallback,Xw=e.unstable_shouldYield,Zw=e.unstable_requestPaint,it=e.unstable_now,eA=e.unstable_getCurrentPriorityLevel,Au=e.unstable_ImmediatePriority,qh=e.unstable_UserBlockingPriority,Qo=e.unstable_NormalPriority,tA=e.unstable_LowPriority,Vh=e.unstable_IdlePriority,Xo=null,yr=null;
function rA(n){
if(yr&&typeof yr.onCommitFiberRoot=="function")try{
yr.onCommitFiberRoot(Xo,n,void 0,(n.current.flags&128)===128)}
catch{
}
}
var or=Math.clz32?Math.clz32:sA,nA=Math.log,iA=Math.LN2;
function sA(n){
return n>>>=0,n===0?32:31-(nA(n)/iA|0)|0}
var Zo=64,ea=4194304;
function bs(n){
switch(n&-n){
case 1:return 1;
case 2:return 2;
case 4:return 4;
case 8:return 8;
case 16:return 16;
case 32:return 32;
case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;
case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;
case 134217728:return 134217728;
case 268435456:return 268435456;
case 536870912:return 536870912;
case 1073741824:return 1073741824;
default:return n}
}
function ta(n,s){
var l=n.pendingLanes;
if(l===0)return 0;
var d=0,p=n.suspendedLanes,v=n.pingedLanes,_=l&268435455;
if(_!==0){
var k=_&~p;
k!==0?d=bs(k):(v&=_,v!==0&&(d=bs(v)))}
else _=l&~p,_!==0?d=bs(_):v!==0&&(d=bs(v));
if(d===0)return 0;
if(s!==0&&s!==d&&(s&p)===0&&(p=d&-d,v=s&-s,p>=v||p===16&&(v&4194240)!==0))return s;
if((d&4)!==0&&(d|=l&16),s=n.entangledLanes,s!==0)for(n=n.entanglements,s&=d;
0<s;
)l=31-or(s),p=1<<l,d|=n[l],s&=~p;
return d}
function oA(n,s){
switch(n){
case 1:case 2:case 4:return s+250;
case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;
case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;
case 134217728:case 268435456:case 536870912:case 1073741824:return-1;
default:return-1}
}
function aA(n,s){
for(var l=n.suspendedLanes,d=n.pingedLanes,p=n.expirationTimes,v=n.pendingLanes;
0<v;
){
var _=31-or(v),k=1<<_,T=p[_];
T===-1?((k&l)===0||(k&d)!==0)&&(p[_]=oA(k,s)):T<=s&&(n.expiredLanes|=k),v&=~k}
}
function bu(n){
return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}
function Wh(){
var n=Zo;
return Zo<<=1,(Zo&4194240)===0&&(Zo=64),n}
function Eu(n){
for(var s=[],l=0;
31>l;
l++)s.push(n);
return s}
function Es(n,s,l){
n.pendingLanes|=s,s!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,s=31-or(s),n[s]=l}
function lA(n,s){
var l=n.pendingLanes&~s;
n.pendingLanes=s,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=s,n.mutableReadLanes&=s,n.entangledLanes&=s,s=n.entanglements;
var d=n.eventTimes;
for(n=n.expirationTimes;
0<l;
){
var p=31-or(l),v=1<<p;
s[p]=0,d[p]=-1,n[p]=-1,l&=~v}
}
function ku(n,s){
var l=n.entangledLanes|=s;
for(n=n.entanglements;
l;
){
var d=31-or(l),p=1<<d;
p&s|n[d]&s&&(n[d]|=s),l&=~p}
}
var Ie=0;
function Gh(n){
return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}
var Kh,Su,Jh,Yh,Qh,Tu=!1,ra=[],Qr=null,Xr=null,Zr=null,ks=new Map,Ss=new Map,en=[],uA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Xh(n,s){
switch(n){
case"focusin":case"focusout":Qr=null;
break;
case"dragenter":case"dragleave":Xr=null;
break;
case"mouseover":case"mouseout":Zr=null;
break;
case"pointerover":case"pointerout":ks.delete(s.pointerId);
break;
case"gotpointercapture":case"lostpointercapture":Ss.delete(s.pointerId)}
}
function Ts(n,s,l,d,p,v){
return n===null||n.nativeEvent!==v?(n={
blockedOn:s,domEventName:l,eventSystemFlags:d,nativeEvent:v,targetContainers:[p]}
,s!==null&&(s=Us(s),s!==null&&Su(s)),n):(n.eventSystemFlags|=d,s=n.targetContainers,p!==null&&s.indexOf(p)===-1&&s.push(p),n)}
function cA(n,s,l,d,p){
switch(s){
case"focusin":return Qr=Ts(Qr,n,s,l,d,p),!0;
case"dragenter":return Xr=Ts(Xr,n,s,l,d,p),!0;
case"mouseover":return Zr=Ts(Zr,n,s,l,d,p),!0;
case"pointerover":var v=p.pointerId;
return ks.set(v,Ts(ks.get(v)||null,n,s,l,d,p)),!0;
case"gotpointercapture":return v=p.pointerId,Ss.set(v,Ts(Ss.get(v)||null,n,s,l,d,p)),!0}
return!1}
function Zh(n){
var s=jn(n.target);
if(s!==null){
var l=In(s);
if(l!==null){
if(s=l.tag,s===13){
if(s=Mh(l),s!==null){
n.blockedOn=s,Qh(n.priority,function(){
Jh(l)}
);
return}
}
else if(s===3&&l.stateNode.current.memoizedState.isDehydrated){
n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;
return}
}
}
n.blockedOn=null}
function na(n){
if(n.blockedOn!==null)return!1;
for(var s=n.targetContainers;
0<s.length;
){
var l=Cu(n.domEventName,n.eventSystemFlags,s[0],n.nativeEvent);
if(l===null){
l=n.nativeEvent;
var d=new l.constructor(l.type,l);
gu=d,l.target.dispatchEvent(d),gu=null}
else return s=Us(l),s!==null&&Su(s),n.blockedOn=l,!1;
s.shift()}
return!0}
function ep(n,s,l){
na(n)&&l.delete(s)}
function dA(){
Tu=!1,Qr!==null&&na(Qr)&&(Qr=null),Xr!==null&&na(Xr)&&(Xr=null),Zr!==null&&na(Zr)&&(Zr=null),ks.forEach(ep),Ss.forEach(ep)}
function xs(n,s){
n.blockedOn===s&&(n.blockedOn=null,Tu||(Tu=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,dA)))}
function Cs(n){
function s(p){
return xs(p,n)}
if(0<ra.length){
xs(ra[0],n);
for(var l=1;
l<ra.length;
l++){
var d=ra[l];
d.blockedOn===n&&(d.blockedOn=null)}
}
for(Qr!==null&&xs(Qr,n),Xr!==null&&xs(Xr,n),Zr!==null&&xs(Zr,n),ks.forEach(s),Ss.forEach(s),l=0;
l<en.length;
l++)d=en[l],d.blockedOn===n&&(d.blockedOn=null);
for(;
0<en.length&&(l=en[0],l.blockedOn===null);
)Zh(l),l.blockedOn===null&&en.shift()}
var vi=$.ReactCurrentBatchConfig,ia=!0;
function fA(n,s,l,d){
var p=Ie,v=vi.transition;
vi.transition=null;
try{
Ie=1,xu(n,s,l,d)}
finally{
Ie=p,vi.transition=v}
}
function hA(n,s,l,d){
var p=Ie,v=vi.transition;
vi.transition=null;
try{
Ie=4,xu(n,s,l,d)}
finally{
Ie=p,vi.transition=v}
}
function xu(n,s,l,d){
if(ia){
var p=Cu(n,s,l,d);
if(p===null)Vu(n,s,d,sa,l),Xh(n,d);
else if(cA(p,n,s,l,d))d.stopPropagation();
else if(Xh(n,d),s&4&&-1<uA.indexOf(n)){
for(;
p!==null;
){
var v=Us(p);
if(v!==null&&Kh(v),v=Cu(n,s,l,d),v===null&&Vu(n,s,d,sa,l),v===p)break;
p=v}
p!==null&&d.stopPropagation()}
else Vu(n,s,d,null,l)}
}
var sa=null;
function Cu(n,s,l,d){
if(sa=null,n=vu(d),n=jn(n),n!==null)if(s=In(n),s===null)n=null;
else if(l=s.tag,l===13){
if(n=Mh(s),n!==null)return n;
n=null}
else if(l===3){
if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;
n=null}
else s!==n&&(n=null);
return sa=n,null}
function tp(n){
switch(n){
case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;
case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;
case"message":switch(eA()){
case Au:return 1;
case qh:return 4;
case Qo:case tA:return 16;
case Vh:return 536870912;
default:return 16}
default:return 16}
}
var tn=null,Pu=null,oa=null;
function rp(){
if(oa)return oa;
var n,s=Pu,l=s.length,d,p="value"in tn?tn.value:tn.textContent,v=p.length;
for(n=0;
n<l&&s[n]===p[n];
n++);
var _=l-n;
for(d=1;
d<=_&&s[l-d]===p[v-d];
d++);
return oa=p.slice(n,1<d?1-d:void 0)}
function aa(n){
var s=n.keyCode;
return"charCode"in n?(n=n.charCode,n===0&&s===13&&(n=13)):n=s,n===10&&(n=13),32<=n||n===13?n:0}
function la(){
return!0}
function np(){
return!1}
function Ht(n){
function s(l,d,p,v,_){
this._reactName=l,this._targetInst=p,this.type=d,this.nativeEvent=v,this.target=_,this.currentTarget=null;
for(var k in n)n.hasOwnProperty(k)&&(l=n[k],this[k]=l?l(v):v[k]);
return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?la:np,this.isPropagationStopped=np,this}
return J(s.prototype,{
preventDefault:function(){
this.defaultPrevented=!0;
var l=this.nativeEvent;
l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=la)}
,stopPropagation:function(){
var l=this.nativeEvent;
l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=la)}
,persist:function(){
}
,isPersistent:la}
),s}
var mi={
eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){
return n.timeStamp||Date.now()}
,defaultPrevented:0,isTrusted:0}
,Ou=Ht(mi),Ps=J({
}
,mi,{
view:0,detail:0}
),pA=Ht(Ps),Ru,Iu,Os,ua=J({
}
,Ps,{
screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$u,button:0,buttons:0,relatedTarget:function(n){
return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget}
,movementX:function(n){
return"movementX"in n?n.movementX:(n!==Os&&(Os&&n.type==="mousemove"?(Ru=n.screenX-Os.screenX,Iu=n.screenY-Os.screenY):Iu=Ru=0,Os=n),Ru)}
,movementY:function(n){
return"movementY"in n?n.movementY:Iu}
}
),ip=Ht(ua),gA=J({
}
,ua,{
dataTransfer:0}
),vA=Ht(gA),mA=J({
}
,Ps,{
relatedTarget:0}
),ju=Ht(mA),_A=J({
}
,mi,{
animationName:0,elapsedTime:0,pseudoElement:0}
),yA=Ht(_A),wA=J({
}
,mi,{
clipboardData:function(n){
return"clipboardData"in n?n.clipboardData:window.clipboardData}
}
),AA=Ht(wA),bA=J({
}
,mi,{
data:0}
),sp=Ht(bA),EA={
Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"}
,kA={
8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"}
,SA={
Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"}
;
function TA(n){
var s=this.nativeEvent;
return s.getModifierState?s.getModifierState(n):(n=SA[n])?!!s[n]:!1}
function $u(){
return TA}
var xA=J({
}
,Ps,{
key:function(n){
if(n.key){
var s=EA[n.key]||n.key;
if(s!=="Unidentified")return s}
return n.type==="keypress"?(n=aa(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?kA[n.keyCode]||"Unidentified":""}
,code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$u,charCode:function(n){
return n.type==="keypress"?aa(n):0}
,keyCode:function(n){
return n.type==="keydown"||n.type==="keyup"?n.keyCode:0}
,which:function(n){
return n.type==="keypress"?aa(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}
}
),CA=Ht(xA),PA=J({
}
,ua,{
pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}
),op=Ht(PA),OA=J({
}
,Ps,{
touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$u}
),RA=Ht(OA),IA=J({
}
,mi,{
propertyName:0,elapsedTime:0,pseudoElement:0}
),jA=Ht(IA),$A=J({
}
,ua,{
deltaX:function(n){
return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0}
,deltaY:function(n){
return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0}
,deltaZ:0,deltaMode:0}
),LA=Ht($A),DA=[9,13,27,32],Lu=c&&"CompositionEvent"in window,Rs=null;
c&&"documentMode"in document&&(Rs=document.documentMode);
var NA=c&&"TextEvent"in window&&!Rs,ap=c&&(!Lu||Rs&&8<Rs&&11>=Rs),lp=" ",up=!1;
function cp(n,s){
switch(n){
case"keyup":return DA.indexOf(s.keyCode)!==-1;
case"keydown":return s.keyCode!==229;
case"keypress":case"mousedown":case"focusout":return!0;
default:return!1}
}
function dp(n){
return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}
var _i=!1;
function MA(n,s){
switch(n){
case"compositionend":return dp(s);
case"keypress":return s.which!==32?null:(up=!0,lp);
case"textInput":return n=s.data,n===lp&&up?null:n;
default:return null}
}
function FA(n,s){
if(_i)return n==="compositionend"||!Lu&&cp(n,s)?(n=rp(),oa=Pu=tn=null,_i=!1,n):null;
switch(n){
case"paste":return null;
case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){
if(s.char&&1<s.char.length)return s.char;
if(s.which)return String.fromCharCode(s.which)}
return null;
case"compositionend":return ap&&s.locale!=="ko"?null:s.data;
default:return null}
}
var UA={
color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0}
;
function fp(n){
var s=n&&n.nodeName&&n.nodeName.toLowerCase();
return s==="input"?!!UA[n.type]:s==="textarea"}
function hp(n,s,l,d){
jh(d),s=pa(s,"onChange"),0<s.length&&(l=new Ou("onChange","change",null,l,d),n.push({
event:l,listeners:s}
))}
var Is=null,js=null;
function BA(n){
Rp(n,0)}
function ca(n){
var s=Ei(n);
if(hs(s))return n}
function zA(n,s){
if(n==="change")return s}
var pp=!1;
if(c){
var Du;
if(c){
var Nu="oninput"in document;
if(!Nu){
var gp=document.createElement("div");
gp.setAttribute("oninput","return;
"),Nu=typeof gp.oninput=="function"}
Du=Nu}
else Du=!1;
pp=Du&&(!document.documentMode||9<document.documentMode)}
function vp(){
Is&&(Is.detachEvent("onpropertychange",mp),js=Is=null)}
function mp(n){
if(n.propertyName==="value"&&ca(js)){
var s=[];
hp(s,js,n,vu(n)),Nh(BA,s)}
}
function HA(n,s,l){
n==="focusin"?(vp(),Is=s,js=l,Is.attachEvent("onpropertychange",mp)):n==="focusout"&&vp()}
function qA(n){
if(n==="selectionchange"||n==="keyup"||n==="keydown")return ca(js)}
function VA(n,s){
if(n==="click")return ca(s)}
function WA(n,s){
if(n==="input"||n==="change")return ca(s)}
function GA(n,s){
return n===s&&(n!==0||1/n===1/s)||n!==n&&s!==s}
var ar=typeof Object.is=="function"?Object.is:GA;
function $s(n,s){
if(ar(n,s))return!0;
if(typeof n!="object"||n===null||typeof s!="object"||s===null)return!1;
var l=Object.keys(n),d=Object.keys(s);
if(l.length!==d.length)return!1;
for(d=0;
d<l.length;
d++){
var p=l[d];
if(!f.call(s,p)||!ar(n[p],s[p]))return!1}
return!0}
function _p(n){
for(;
n&&n.firstChild;
)n=n.firstChild;
return n}
function yp(n,s){
var l=_p(n);
n=0;
for(var d;
l;
){
if(l.nodeType===3){
if(d=n+l.textContent.length,n<=s&&d>=s)return{
node:l,offset:s-n}
;
n=d}
e:{
for(;
l;
){
if(l.nextSibling){
l=l.nextSibling;
break e}
l=l.parentNode}
l=void 0}
l=_p(l)}
}
function wp(n,s){
return n&&s?n===s?!0:n&&n.nodeType===3?!1:s&&s.nodeType===3?wp(n,s.parentNode):"contains"in n?n.contains(s):n.compareDocumentPosition?!!(n.compareDocumentPosition(s)&16):!1:!1}
function Ap(){
for(var n=window,s=Yr();
s instanceof n.HTMLIFrameElement;
){
try{
var l=typeof s.contentWindow.location.href=="string"}
catch{
l=!1}
if(l)n=s.contentWindow;
else break;
s=Yr(n.document)}
return s}
function Mu(n){
var s=n&&n.nodeName&&n.nodeName.toLowerCase();
return s&&(s==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||s==="textarea"||n.contentEditable==="true")}
function KA(n){
var s=Ap(),l=n.focusedElem,d=n.selectionRange;
if(s!==l&&l&&l.ownerDocument&&wp(l.ownerDocument.documentElement,l)){
if(d!==null&&Mu(l)){
if(s=d.start,n=d.end,n===void 0&&(n=s),"selectionStart"in l)l.selectionStart=s,l.selectionEnd=Math.min(n,l.value.length);
else if(n=(s=l.ownerDocument||document)&&s.defaultView||window,n.getSelection){
n=n.getSelection();
var p=l.textContent.length,v=Math.min(d.start,p);
d=d.end===void 0?v:Math.min(d.end,p),!n.extend&&v>d&&(p=d,d=v,v=p),p=yp(l,v);
var _=yp(l,d);
p&&_&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==_.node||n.focusOffset!==_.offset)&&(s=s.createRange(),s.setStart(p.node,p.offset),n.removeAllRanges(),v>d?(n.addRange(s),n.extend(_.node,_.offset)):(s.setEnd(_.node,_.offset),n.addRange(s)))}
}
for(s=[],n=l;
n=n.parentNode;
)n.nodeType===1&&s.push({
element:n,left:n.scrollLeft,top:n.scrollTop}
);
for(typeof l.focus=="function"&&l.focus(),l=0;
l<s.length;
l++)n=s[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}
}
var JA=c&&"documentMode"in document&&11>=document.documentMode,yi=null,Fu=null,Ls=null,Uu=!1;
function bp(n,s,l){
var d=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;
Uu||yi==null||yi!==Yr(d)||(d=yi,"selectionStart"in d&&Mu(d)?d={
start:d.selectionStart,end:d.selectionEnd}
:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={
anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}
),Ls&&$s(Ls,d)||(Ls=d,d=pa(Fu,"onSelect"),0<d.length&&(s=new Ou("onSelect","select",null,s,l),n.push({
event:s,listeners:d}
),s.target=yi)))}
function da(n,s){
var l={
}
;
return l[n.toLowerCase()]=s.toLowerCase(),l["Webkit"+n]="webkit"+s,l["Moz"+n]="moz"+s,l}
var wi={
animationend:da("Animation","AnimationEnd"),animationiteration:da("Animation","AnimationIteration"),animationstart:da("Animation","AnimationStart"),transitionend:da("Transition","TransitionEnd")}
,Bu={
}
,Ep={
}
;
c&&(Ep=document.createElement("div").style,"AnimationEvent"in window||(delete wi.animationend.animation,delete wi.animationiteration.animation,delete wi.animationstart.animation),"TransitionEvent"in window||delete wi.transitionend.transition);
function fa(n){
if(Bu[n])return Bu[n];
if(!wi[n])return n;
var s=wi[n],l;
for(l in s)if(s.hasOwnProperty(l)&&l in Ep)return Bu[n]=s[l];
return n}
var kp=fa("animationend"),Sp=fa("animationiteration"),Tp=fa("animationstart"),xp=fa("transitionend"),Cp=new Map,Pp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function rn(n,s){
Cp.set(n,s),a(s,[n])}
for(var zu=0;
zu<Pp.length;
zu++){
var Hu=Pp[zu],YA=Hu.toLowerCase(),QA=Hu[0].toUpperCase()+Hu.slice(1);
rn(YA,"on"+QA)}
rn(kp,"onAnimationEnd"),rn(Sp,"onAnimationIteration"),rn(Tp,"onAnimationStart"),rn("dblclick","onDoubleClick"),rn("focusin","onFocus"),rn("focusout","onBlur"),rn(xp,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Ds="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),XA=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ds));
function Op(n,s,l){
var d=n.type||"unknown-event";
n.currentTarget=l,Yw(d,s,void 0,n),n.currentTarget=null}
function Rp(n,s){
s=(s&4)!==0;
for(var l=0;
l<n.length;
l++){
var d=n[l],p=d.event;
d=d.listeners;
e:{
var v=void 0;
if(s)for(var _=d.length-1;
0<=_;
_--){
var k=d[_],T=k.instance,L=k.currentTarget;
if(k=k.listener,T!==v&&p.isPropagationStopped())break e;
Op(p,k,L),v=T}
else for(_=0;
_<d.length;
_++){
if(k=d[_],T=k.instance,L=k.currentTarget,k=k.listener,T!==v&&p.isPropagationStopped())break e;
Op(p,k,L),v=T}
}
}
if(Yo)throw n=wu,Yo=!1,wu=null,n}
function ze(n,s){
var l=s[Qu];
l===void 0&&(l=s[Qu]=new Set);
var d=n+"__bubble";
l.has(d)||(Ip(s,n,2,!1),l.add(d))}
function qu(n,s,l){
var d=0;
s&&(d|=4),Ip(l,n,d,s)}
var ha="_reactListening"+Math.random().toString(36).slice(2);
function Ns(n){
if(!n[ha]){
n[ha]=!0,i.forEach(function(l){
l!=="selectionchange"&&(XA.has(l)||qu(l,!1,n),qu(l,!0,n))}
);
var s=n.nodeType===9?n:n.ownerDocument;
s===null||s[ha]||(s[ha]=!0,qu("selectionchange",!1,s))}
}
function Ip(n,s,l,d){
switch(tp(s)){
case 1:var p=fA;
break;
case 4:p=hA;
break;
default:p=xu}
l=p.bind(null,s,l,n),p=void 0,!yu||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(p=!0),d?p!==void 0?n.addEventListener(s,l,{
capture:!0,passive:p}
):n.addEventListener(s,l,!0):p!==void 0?n.addEventListener(s,l,{
passive:p}
):n.addEventListener(s,l,!1)}
function Vu(n,s,l,d,p){
var v=d;
if((s&1)===0&&(s&2)===0&&d!==null)e:for(;
;
){
if(d===null)return;
var _=d.tag;
if(_===3||_===4){
var k=d.stateNode.containerInfo;
if(k===p||k.nodeType===8&&k.parentNode===p)break;
if(_===4)for(_=d.return;
_!==null;
){
var T=_.tag;
if((T===3||T===4)&&(T=_.stateNode.containerInfo,T===p||T.nodeType===8&&T.parentNode===p))return;
_=_.return}
for(;
k!==null;
){
if(_=jn(k),_===null)return;
if(T=_.tag,T===5||T===6){
d=v=_;
continue e}
k=k.parentNode}
}
d=d.return}
Nh(function(){
var L=v,U=vu(l),B=[];
e:{
var M=Cp.get(n);
if(M!==void 0){
var Z=Ou,ne=n;
switch(n){
case"keypress":if(aa(l)===0)break e;
case"keydown":case"keyup":Z=CA;
break;
case"focusin":ne="focus",Z=ju;
break;
case"focusout":ne="blur",Z=ju;
break;
case"beforeblur":case"afterblur":Z=ju;
break;
case"click":if(l.button===2)break e;
case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Z=ip;
break;
case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Z=vA;
break;
case"touchcancel":case"touchend":case"touchmove":case"touchstart":Z=RA;
break;
case kp:case Sp:case Tp:Z=yA;
break;
case xp:Z=jA;
break;
case"scroll":Z=pA;
break;
case"wheel":Z=LA;
break;
case"copy":case"cut":case"paste":Z=AA;
break;
case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Z=op}
var ie=(s&4)!==0,st=!ie&&n==="scroll",I=ie?M!==null?M+"Capture":null:M;
ie=[];
for(var O=L,j;
O!==null;
){
j=O;
var q=j.stateNode;
if(j.tag===5&&q!==null&&(j=q,I!==null&&(q=ys(O,I),q!=null&&ie.push(Ms(O,q,j)))),st)break;
O=O.return}
0<ie.length&&(M=new Z(M,ne,null,l,U),B.push({
event:M,listeners:ie}
))}
}
if((s&7)===0){
e:{
if(M=n==="mouseover"||n==="pointerover",Z=n==="mouseout"||n==="pointerout",M&&l!==gu&&(ne=l.relatedTarget||l.fromElement)&&(jn(ne)||ne[Ir]))break e;
if((Z||M)&&(M=U.window===U?U:(M=U.ownerDocument)?M.defaultView||M.parentWindow:window,Z?(ne=l.relatedTarget||l.toElement,Z=L,ne=ne?jn(ne):null,ne!==null&&(st=In(ne),ne!==st||ne.tag!==5&&ne.tag!==6)&&(ne=null)):(Z=null,ne=L),Z!==ne)){
if(ie=ip,q="onMouseLeave",I="onMouseEnter",O="mouse",(n==="pointerout"||n==="pointerover")&&(ie=op,q="onPointerLeave",I="onPointerEnter",O="pointer"),st=Z==null?M:Ei(Z),j=ne==null?M:Ei(ne),M=new ie(q,O+"leave",Z,l,U),M.target=st,M.relatedTarget=j,q=null,jn(U)===L&&(ie=new ie(I,O+"enter",ne,l,U),ie.target=j,ie.relatedTarget=st,q=ie),st=q,Z&&ne)t:{
for(ie=Z,I=ne,O=0,j=ie;
j;
j=Ai(j))O++;
for(j=0,q=I;
q;
q=Ai(q))j++;
for(;
0<O-j;
)ie=Ai(ie),O--;
for(;
0<j-O;
)I=Ai(I),j--;
for(;
O--;
){
if(ie===I||I!==null&&ie===I.alternate)break t;
ie=Ai(ie),I=Ai(I)}
ie=null}
else ie=null;
Z!==null&&jp(B,M,Z,ie,!1),ne!==null&&st!==null&&jp(B,st,ne,ie,!0)}
}
e:{
if(M=L?Ei(L):window,Z=M.nodeName&&M.nodeName.toLowerCase(),Z==="select"||Z==="input"&&M.type==="file")var ae=zA;
else if(fp(M))if(pp)ae=WA;
else{
ae=qA;
var ce=HA}
else(Z=M.nodeName)&&Z.toLowerCase()==="input"&&(M.type==="checkbox"||M.type==="radio")&&(ae=VA);
if(ae&&(ae=ae(n,L))){
hp(B,ae,l,U);
break e}
ce&&ce(n,M,L),n==="focusout"&&(ce=M._wrapperState)&&ce.controlled&&M.type==="number"&&cu(M,"number",M.value)}
switch(ce=L?Ei(L):window,n){
case"focusin":(fp(ce)||ce.contentEditable==="true")&&(yi=ce,Fu=L,Ls=null);
break;
case"focusout":Ls=Fu=yi=null;
break;
case"mousedown":Uu=!0;
break;
case"contextmenu":case"mouseup":case"dragend":Uu=!1,bp(B,l,U);
break;
case"selectionchange":if(JA)break;
case"keydown":case"keyup":bp(B,l,U)}
var de;
if(Lu)e:{
switch(n){
case"compositionstart":var pe="onCompositionStart";
break e;
case"compositionend":pe="onCompositionEnd";
break e;
case"compositionupdate":pe="onCompositionUpdate";
break e}
pe=void 0}
else _i?cp(n,l)&&(pe="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(pe="onCompositionStart");
pe&&(ap&&l.locale!=="ko"&&(_i||pe!=="onCompositionStart"?pe==="onCompositionEnd"&&_i&&(de=rp()):(tn=U,Pu="value"in tn?tn.value:tn.textContent,_i=!0)),ce=pa(L,pe),0<ce.length&&(pe=new sp(pe,n,null,l,U),B.push({
event:pe,listeners:ce}
),de?pe.data=de:(de=dp(l),de!==null&&(pe.data=de)))),(de=NA?MA(n,l):FA(n,l))&&(L=pa(L,"onBeforeInput"),0<L.length&&(U=new sp("onBeforeInput","beforeinput",null,l,U),B.push({
event:U,listeners:L}
),U.data=de))}
Rp(B,s)}
)}
function Ms(n,s,l){
return{
instance:n,listener:s,currentTarget:l}
}
function pa(n,s){
for(var l=s+"Capture",d=[];
n!==null;
){
var p=n,v=p.stateNode;
p.tag===5&&v!==null&&(p=v,v=ys(n,l),v!=null&&d.unshift(Ms(n,v,p)),v=ys(n,s),v!=null&&d.push(Ms(n,v,p))),n=n.return}
return d}
function Ai(n){
if(n===null)return null;
do n=n.return;
while(n&&n.tag!==5);
return n||null}
function jp(n,s,l,d,p){
for(var v=s._reactName,_=[];
l!==null&&l!==d;
){
var k=l,T=k.alternate,L=k.stateNode;
if(T!==null&&T===d)break;
k.tag===5&&L!==null&&(k=L,p?(T=ys(l,v),T!=null&&_.unshift(Ms(l,T,k))):p||(T=ys(l,v),T!=null&&_.push(Ms(l,T,k)))),l=l.return}
_.length!==0&&n.push({
event:s,listeners:_}
)}
var ZA=/\r\n?/g,eb=/\u0000|\uFFFD/g;
function $p(n){
return(typeof n=="string"?n:""+n).replace(ZA,`
`).replace(eb,"")}
function ga(n,s,l){
if(s=$p(s),$p(n)!==s&&l)throw Error(t(425))}
function va(){
}
var Wu=null,Gu=null;
function Ku(n,s){
return n==="textarea"||n==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}
var Ju=typeof setTimeout=="function"?setTimeout:void 0,tb=typeof clearTimeout=="function"?clearTimeout:void 0,Lp=typeof Promise=="function"?Promise:void 0,rb=typeof queueMicrotask=="function"?queueMicrotask:typeof Lp<"u"?function(n){
return Lp.resolve(null).then(n).catch(nb)}
:Ju;
function nb(n){
setTimeout(function(){
throw n}
)}
function Yu(n,s){
var l=s,d=0;
do{
var p=l.nextSibling;
if(n.removeChild(l),p&&p.nodeType===8)if(l=p.data,l==="/$"){
if(d===0){
n.removeChild(p),Cs(s);
return}
d--}
else l!=="$"&&l!=="$?"&&l!=="$!"||d++;
l=p}
while(l);
Cs(s)}
function nn(n){
for(;
n!=null;
n=n.nextSibling){
var s=n.nodeType;
if(s===1||s===3)break;
if(s===8){
if(s=n.data,s==="$"||s==="$!"||s==="$?")break;
if(s==="/$")return null}
}
return n}
function Dp(n){
n=n.previousSibling;
for(var s=0;
n;
){
if(n.nodeType===8){
var l=n.data;
if(l==="$"||l==="$!"||l==="$?"){
if(s===0)return n;
s--}
else l==="/$"&&s++}
n=n.previousSibling}
return null}
var bi=Math.random().toString(36).slice(2),wr="__reactFiber$"+bi,Fs="__reactProps$"+bi,Ir="__reactContainer$"+bi,Qu="__reactEvents$"+bi,ib="__reactListeners$"+bi,sb="__reactHandles$"+bi;
function jn(n){
var s=n[wr];
if(s)return s;
for(var l=n.parentNode;
l;
){
if(s=l[Ir]||l[wr]){
if(l=s.alternate,s.child!==null||l!==null&&l.child!==null)for(n=Dp(n);
n!==null;
){
if(l=n[wr])return l;
n=Dp(n)}
return s}
n=l,l=n.parentNode}
return null}
function Us(n){
return n=n[wr]||n[Ir],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}
function Ei(n){
if(n.tag===5||n.tag===6)return n.stateNode;
throw Error(t(33))}
function ma(n){
return n[Fs]||null}
var Xu=[],ki=-1;
function sn(n){
return{
current:n}
}
function He(n){
0>ki||(n.current=Xu[ki],Xu[ki]=null,ki--)}
function Me(n,s){
ki++,Xu[ki]=n.current,n.current=s}
var on={
}
,bt=sn(on),jt=sn(!1),$n=on;
function Si(n,s){
var l=n.type.contextTypes;
if(!l)return on;
var d=n.stateNode;
if(d&&d.__reactInternalMemoizedUnmaskedChildContext===s)return d.__reactInternalMemoizedMaskedChildContext;
var p={
}
,v;
for(v in l)p[v]=s[v];
return d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=s,n.__reactInternalMemoizedMaskedChildContext=p),p}
function $t(n){
return n=n.childContextTypes,n!=null}
function _a(){
He(jt),He(bt)}
function Np(n,s,l){
if(bt.current!==on)throw Error(t(168));
Me(bt,s),Me(jt,l)}
function Mp(n,s,l){
var d=n.stateNode;
if(s=s.childContextTypes,typeof d.getChildContext!="function")return l;
d=d.getChildContext();
for(var p in d)if(!(p in s))throw Error(t(108,$e(n)||"Unknown",p));
return J({
}
,l,d)}
function ya(n){
return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||on,$n=bt.current,Me(bt,n),Me(jt,jt.current),!0}
function Fp(n,s,l){
var d=n.stateNode;
if(!d)throw Error(t(169));
l?(n=Mp(n,s,$n),d.__reactInternalMemoizedMergedChildContext=n,He(jt),He(bt),Me(bt,n)):He(jt),Me(jt,l)}
var jr=null,wa=!1,Zu=!1;
function Up(n){
jr===null?jr=[n]:jr.push(n)}
function ob(n){
wa=!0,Up(n)}
function an(){
if(!Zu&&jr!==null){
Zu=!0;
var n=0,s=Ie;
try{
var l=jr;
for(Ie=1;
n<l.length;
n++){
var d=l[n];
do d=d(!0);
while(d!==null)}
jr=null,wa=!1}
catch(p){
throw jr!==null&&(jr=jr.slice(n+1)),zh(Au,an),p}
finally{
Ie=s,Zu=!1}
}
return null}
var Ti=[],xi=0,Aa=null,ba=0,Qt=[],Xt=0,Ln=null,$r=1,Lr="";
function Dn(n,s){
Ti[xi++]=ba,Ti[xi++]=Aa,Aa=n,ba=s}
function Bp(n,s,l){
Qt[Xt++]=$r,Qt[Xt++]=Lr,Qt[Xt++]=Ln,Ln=n;
var d=$r;
n=Lr;
var p=32-or(d)-1;
d&=~(1<<p),l+=1;
var v=32-or(s)+p;
if(30<v){
var _=p-p%5;
v=(d&(1<<_)-1).toString(32),d>>=_,p-=_,$r=1<<32-or(s)+p|l<<p|d,Lr=v+n}
else $r=1<<v|l<<p|d,Lr=n}
function ec(n){
n.return!==null&&(Dn(n,1),Bp(n,1,0))}
function tc(n){
for(;
n===Aa;
)Aa=Ti[--xi],Ti[xi]=null,ba=Ti[--xi],Ti[xi]=null;
for(;
n===Ln;
)Ln=Qt[--Xt],Qt[Xt]=null,Lr=Qt[--Xt],Qt[Xt]=null,$r=Qt[--Xt],Qt[Xt]=null}
var qt=null,Vt=null,Ye=!1,lr=null;
function zp(n,s){
var l=rr(5,null,null,0);
l.elementType="DELETED",l.stateNode=s,l.return=n,s=n.deletions,s===null?(n.deletions=[l],n.flags|=16):s.push(l)}
function Hp(n,s){
switch(n.tag){
case 5:var l=n.type;
return s=s.nodeType!==1||l.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(n.stateNode=s,qt=n,Vt=nn(s.firstChild),!0):!1;
case 6:return s=n.pendingProps===""||s.nodeType!==3?null:s,s!==null?(n.stateNode=s,qt=n,Vt=null,!0):!1;
case 13:return s=s.nodeType!==8?null:s,s!==null?(l=Ln!==null?{
id:$r,overflow:Lr}
:null,n.memoizedState={
dehydrated:s,treeContext:l,retryLane:1073741824}
,l=rr(18,null,null,0),l.stateNode=s,l.return=n,n.child=l,qt=n,Vt=null,!0):!1;
default:return!1}
}
function rc(n){
return(n.mode&1)!==0&&(n.flags&128)===0}
function nc(n){
if(Ye){
var s=Vt;
if(s){
var l=s;
if(!Hp(n,s)){
if(rc(n))throw Error(t(418));
s=nn(l.nextSibling);
var d=qt;
s&&Hp(n,s)?zp(d,l):(n.flags=n.flags&-4097|2,Ye=!1,qt=n)}
}
else{
if(rc(n))throw Error(t(418));
n.flags=n.flags&-4097|2,Ye=!1,qt=n}
}
}
function qp(n){
for(n=n.return;
n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;
)n=n.return;
qt=n}
function Ea(n){
if(n!==qt)return!1;
if(!Ye)return qp(n),Ye=!0,!1;
var s;
if((s=n.tag!==3)&&!(s=n.tag!==5)&&(s=n.type,s=s!=="head"&&s!=="body"&&!Ku(n.type,n.memoizedProps)),s&&(s=Vt)){
if(rc(n))throw Vp(),Error(t(418));
for(;
s;
)zp(n,s),s=nn(s.nextSibling)}
if(qp(n),n.tag===13){
if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));
e:{
for(n=n.nextSibling,s=0;
n;
){
if(n.nodeType===8){
var l=n.data;
if(l==="/$"){
if(s===0){
Vt=nn(n.nextSibling);
break e}
s--}
else l!=="$"&&l!=="$!"&&l!=="$?"||s++}
n=n.nextSibling}
Vt=null}
}
else Vt=qt?nn(n.stateNode.nextSibling):null;
return!0}
function Vp(){
for(var n=Vt;
n;
)n=nn(n.nextSibling)}
function Ci(){
Vt=qt=null,Ye=!1}
function ic(n){
lr===null?lr=[n]:lr.push(n)}
var ab=$.ReactCurrentBatchConfig;
function Bs(n,s,l){
if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){
if(l._owner){
if(l=l._owner,l){
if(l.tag!==1)throw Error(t(309));
var d=l.stateNode}
if(!d)throw Error(t(147,n));
var p=d,v=""+n;
return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===v?s.ref:(s=function(_){
var k=p.refs;
_===null?delete k[v]:k[v]=_}
,s._stringRef=v,s)}
if(typeof n!="string")throw Error(t(284));
if(!l._owner)throw Error(t(290,n))}
return n}
function ka(n,s){
throw n=Object.prototype.toString.call(s),Error(t(31,n==="[object Object]"?"object with keys {
"+Object.keys(s).join(", ")+"}
":n))}
function Wp(n){
var s=n._init;
return s(n._payload)}
function Gp(n){
function s(I,O){
if(n){
var j=I.deletions;
j===null?(I.deletions=[O],I.flags|=16):j.push(O)}
}
function l(I,O){
if(!n)return null;
for(;
O!==null;
)s(I,O),O=O.sibling;
return null}
function d(I,O){
for(I=new Map;
O!==null;
)O.key!==null?I.set(O.key,O):I.set(O.index,O),O=O.sibling;
return I}
function p(I,O){
return I=gn(I,O),I.index=0,I.sibling=null,I}
function v(I,O,j){
return I.index=j,n?(j=I.alternate,j!==null?(j=j.index,j<O?(I.flags|=2,O):j):(I.flags|=2,O)):(I.flags|=1048576,O)}
function _(I){
return n&&I.alternate===null&&(I.flags|=2),I}
function k(I,O,j,q){
return O===null||O.tag!==6?(O=Jc(j,I.mode,q),O.return=I,O):(O=p(O,j),O.return=I,O)}
function T(I,O,j,q){
var ae=j.type;
return ae===V?U(I,O,j.props.children,q,j.key):O!==null&&(O.elementType===ae||typeof ae=="object"&&ae!==null&&ae.$$typeof===Je&&Wp(ae)===O.type)?(q=p(O,j.props),q.ref=Bs(I,O,j),q.return=I,q):(q=Ka(j.type,j.key,j.props,null,I.mode,q),q.ref=Bs(I,O,j),q.return=I,q)}
function L(I,O,j,q){
return O===null||O.tag!==4||O.stateNode.containerInfo!==j.containerInfo||O.stateNode.implementation!==j.implementation?(O=Yc(j,I.mode,q),O.return=I,O):(O=p(O,j.children||[]),O.return=I,O)}
function U(I,O,j,q,ae){
return O===null||O.tag!==7?(O=qn(j,I.mode,q,ae),O.return=I,O):(O=p(O,j),O.return=I,O)}
function B(I,O,j){
if(typeof O=="string"&&O!==""||typeof O=="number")return O=Jc(""+O,I.mode,j),O.return=I,O;
if(typeof O=="object"&&O!==null){
switch(O.$$typeof){
case F:return j=Ka(O.type,O.key,O.props,null,I.mode,j),j.ref=Bs(I,null,O),j.return=I,j;
case H:return O=Yc(O,I.mode,j),O.return=I,O;
case Je:var q=O._init;
return B(I,q(O._payload),j)}
if(vs(O)||oe(O))return O=qn(O,I.mode,j,null),O.return=I,O;
ka(I,O)}
return null}
function M(I,O,j,q){
var ae=O!==null?O.key:null;
if(typeof j=="string"&&j!==""||typeof j=="number")return ae!==null?null:k(I,O,""+j,q);
if(typeof j=="object"&&j!==null){
switch(j.$$typeof){
case F:return j.key===ae?T(I,O,j,q):null;
case H:return j.key===ae?L(I,O,j,q):null;
case Je:return ae=j._init,M(I,O,ae(j._payload),q)}
if(vs(j)||oe(j))return ae!==null?null:U(I,O,j,q,null);
ka(I,j)}
return null}
function Z(I,O,j,q,ae){
if(typeof q=="string"&&q!==""||typeof q=="number")return I=I.get(j)||null,k(O,I,""+q,ae);
if(typeof q=="object"&&q!==null){
switch(q.$$typeof){
case F:return I=I.get(q.key===null?j:q.key)||null,T(O,I,q,ae);
case H:return I=I.get(q.key===null?j:q.key)||null,L(O,I,q,ae);
case Je:var ce=q._init;
return Z(I,O,j,ce(q._payload),ae)}
if(vs(q)||oe(q))return I=I.get(j)||null,U(O,I,q,ae,null);
ka(O,q)}
return null}
function ne(I,O,j,q){
for(var ae=null,ce=null,de=O,pe=O=0,vt=null;
de!==null&&pe<j.length;
pe++){
de.index>pe?(vt=de,de=null):vt=de.sibling;
var Ce=M(I,de,j[pe],q);
if(Ce===null){
de===null&&(de=vt);
break}
n&&de&&Ce.alternate===null&&s(I,de),O=v(Ce,O,pe),ce===null?ae=Ce:ce.sibling=Ce,ce=Ce,de=vt}
if(pe===j.length)return l(I,de),Ye&&Dn(I,pe),ae;
if(de===null){
for(;
pe<j.length;
pe++)de=B(I,j[pe],q),de!==null&&(O=v(de,O,pe),ce===null?ae=de:ce.sibling=de,ce=de);
return Ye&&Dn(I,pe),ae}
for(de=d(I,de);
pe<j.length;
pe++)vt=Z(de,I,pe,j[pe],q),vt!==null&&(n&&vt.alternate!==null&&de.delete(vt.key===null?pe:vt.key),O=v(vt,O,pe),ce===null?ae=vt:ce.sibling=vt,ce=vt);
return n&&de.forEach(function(vn){
return s(I,vn)}
),Ye&&Dn(I,pe),ae}
function ie(I,O,j,q){
var ae=oe(j);
if(typeof ae!="function")throw Error(t(150));
if(j=ae.call(j),j==null)throw Error(t(151));
for(var ce=ae=null,de=O,pe=O=0,vt=null,Ce=j.next();
de!==null&&!Ce.done;
pe++,Ce=j.next()){
de.index>pe?(vt=de,de=null):vt=de.sibling;
var vn=M(I,de,Ce.value,q);
if(vn===null){
de===null&&(de=vt);
break}
n&&de&&vn.alternate===null&&s(I,de),O=v(vn,O,pe),ce===null?ae=vn:ce.sibling=vn,ce=vn,de=vt}
if(Ce.done)return l(I,de),Ye&&Dn(I,pe),ae;
if(de===null){
for(;
!Ce.done;
pe++,Ce=j.next())Ce=B(I,Ce.value,q),Ce!==null&&(O=v(Ce,O,pe),ce===null?ae=Ce:ce.sibling=Ce,ce=Ce);
return Ye&&Dn(I,pe),ae}
for(de=d(I,de);
!Ce.done;
pe++,Ce=j.next())Ce=Z(de,I,pe,Ce.value,q),Ce!==null&&(n&&Ce.alternate!==null&&de.delete(Ce.key===null?pe:Ce.key),O=v(Ce,O,pe),ce===null?ae=Ce:ce.sibling=Ce,ce=Ce);
return n&&de.forEach(function(Ub){
return s(I,Ub)}
),Ye&&Dn(I,pe),ae}
function st(I,O,j,q){
if(typeof j=="object"&&j!==null&&j.type===V&&j.key===null&&(j=j.props.children),typeof j=="object"&&j!==null){
switch(j.$$typeof){
case F:e:{
for(var ae=j.key,ce=O;
ce!==null;
){
if(ce.key===ae){
if(ae=j.type,ae===V){
if(ce.tag===7){
l(I,ce.sibling),O=p(ce,j.props.children),O.return=I,I=O;
break e}
}
else if(ce.elementType===ae||typeof ae=="object"&&ae!==null&&ae.$$typeof===Je&&Wp(ae)===ce.type){
l(I,ce.sibling),O=p(ce,j.props),O.ref=Bs(I,ce,j),O.return=I,I=O;
break e}
l(I,ce);
break}
else s(I,ce);
ce=ce.sibling}
j.type===V?(O=qn(j.props.children,I.mode,q,j.key),O.return=I,I=O):(q=Ka(j.type,j.key,j.props,null,I.mode,q),q.ref=Bs(I,O,j),q.return=I,I=q)}
return _(I);
case H:e:{
for(ce=j.key;
O!==null;
){
if(O.key===ce)if(O.tag===4&&O.stateNode.containerInfo===j.containerInfo&&O.stateNode.implementation===j.implementation){
l(I,O.sibling),O=p(O,j.children||[]),O.return=I,I=O;
break e}
else{
l(I,O);
break}
else s(I,O);
O=O.sibling}
O=Yc(j,I.mode,q),O.return=I,I=O}
return _(I);
case Je:return ce=j._init,st(I,O,ce(j._payload),q)}
if(vs(j))return ne(I,O,j,q);
if(oe(j))return ie(I,O,j,q);
ka(I,j)}
return typeof j=="string"&&j!==""||typeof j=="number"?(j=""+j,O!==null&&O.tag===6?(l(I,O.sibling),O=p(O,j),O.return=I,I=O):(l(I,O),O=Jc(j,I.mode,q),O.return=I,I=O),_(I)):l(I,O)}
return st}
var Pi=Gp(!0),Kp=Gp(!1),Sa=sn(null),Ta=null,Oi=null,sc=null;
function oc(){
sc=Oi=Ta=null}
function ac(n){
var s=Sa.current;
He(Sa),n._currentValue=s}
function lc(n,s,l){
for(;
n!==null;
){
var d=n.alternate;
if((n.childLanes&s)!==s?(n.childLanes|=s,d!==null&&(d.childLanes|=s)):d!==null&&(d.childLanes&s)!==s&&(d.childLanes|=s),n===l)break;
n=n.return}
}
function Ri(n,s){
Ta=n,sc=Oi=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&s)!==0&&(Lt=!0),n.firstContext=null)}
function Zt(n){
var s=n._currentValue;
if(sc!==n)if(n={
context:n,memoizedValue:s,next:null}
,Oi===null){
if(Ta===null)throw Error(t(308));
Oi=n,Ta.dependencies={
lanes:0,firstContext:n}
}
else Oi=Oi.next=n;
return s}
var Nn=null;
function uc(n){
Nn===null?Nn=[n]:Nn.push(n)}
function Jp(n,s,l,d){
var p=s.interleaved;
return p===null?(l.next=l,uc(s)):(l.next=p.next,p.next=l),s.interleaved=l,Dr(n,d)}
function Dr(n,s){
n.lanes|=s;
var l=n.alternate;
for(l!==null&&(l.lanes|=s),l=n,n=n.return;
n!==null;
)n.childLanes|=s,l=n.alternate,l!==null&&(l.childLanes|=s),l=n,n=n.return;
return l.tag===3?l.stateNode:null}
var ln=!1;
function cc(n){
n.updateQueue={
baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{
pending:null,interleaved:null,lanes:0}
,effects:null}
}
function Yp(n,s){
n=n.updateQueue,s.updateQueue===n&&(s.updateQueue={
baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects}
)}
function Nr(n,s){
return{
eventTime:n,lane:s,tag:0,payload:null,callback:null,next:null}
}
function un(n,s,l){
var d=n.updateQueue;
if(d===null)return null;
if(d=d.shared,(Se&2)!==0){
var p=d.pending;
return p===null?s.next=s:(s.next=p.next,p.next=s),d.pending=s,Dr(n,l)}
return p=d.interleaved,p===null?(s.next=s,uc(d)):(s.next=p.next,p.next=s),d.interleaved=s,Dr(n,l)}
function xa(n,s,l){
if(s=s.updateQueue,s!==null&&(s=s.shared,(l&4194240)!==0)){
var d=s.lanes;
d&=n.pendingLanes,l|=d,s.lanes=l,ku(n,l)}
}
function Qp(n,s){
var l=n.updateQueue,d=n.alternate;
if(d!==null&&(d=d.updateQueue,l===d)){
var p=null,v=null;
if(l=l.firstBaseUpdate,l!==null){
do{
var _={
eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null}
;
v===null?p=v=_:v=v.next=_,l=l.next}
while(l!==null);
v===null?p=v=s:v=v.next=s}
else p=v=s;
l={
baseState:d.baseState,firstBaseUpdate:p,lastBaseUpdate:v,shared:d.shared,effects:d.effects}
,n.updateQueue=l;
return}
n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=s:n.next=s,l.lastBaseUpdate=s}
function Ca(n,s,l,d){
var p=n.updateQueue;
ln=!1;
var v=p.firstBaseUpdate,_=p.lastBaseUpdate,k=p.shared.pending;
if(k!==null){
p.shared.pending=null;
var T=k,L=T.next;
T.next=null,_===null?v=L:_.next=L,_=T;
var U=n.alternate;
U!==null&&(U=U.updateQueue,k=U.lastBaseUpdate,k!==_&&(k===null?U.firstBaseUpdate=L:k.next=L,U.lastBaseUpdate=T))}
if(v!==null){
var B=p.baseState;
_=0,U=L=T=null,k=v;
do{
var M=k.lane,Z=k.eventTime;
if((d&M)===M){
U!==null&&(U=U.next={
eventTime:Z,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null}
);
e:{
var ne=n,ie=k;
switch(M=s,Z=l,ie.tag){
case 1:if(ne=ie.payload,typeof ne=="function"){
B=ne.call(Z,B,M);
break e}
B=ne;
break e;
case 3:ne.flags=ne.flags&-65537|128;
case 0:if(ne=ie.payload,M=typeof ne=="function"?ne.call(Z,B,M):ne,M==null)break e;
B=J({
}
,B,M);
break e;
case 2:ln=!0}
}
k.callback!==null&&k.lane!==0&&(n.flags|=64,M=p.effects,M===null?p.effects=[k]:M.push(k))}
else Z={
eventTime:Z,lane:M,tag:k.tag,payload:k.payload,callback:k.callback,next:null}
,U===null?(L=U=Z,T=B):U=U.next=Z,_|=M;
if(k=k.next,k===null){
if(k=p.shared.pending,k===null)break;
M=k,k=M.next,M.next=null,p.lastBaseUpdate=M,p.shared.pending=null}
}
while(!0);
if(U===null&&(T=B),p.baseState=T,p.firstBaseUpdate=L,p.lastBaseUpdate=U,s=p.shared.interleaved,s!==null){
p=s;
do _|=p.lane,p=p.next;
while(p!==s)}
else v===null&&(p.shared.lanes=0);
Un|=_,n.lanes=_,n.memoizedState=B}
}
function Xp(n,s,l){
if(n=s.effects,s.effects=null,n!==null)for(s=0;
s<n.length;
s++){
var d=n[s],p=d.callback;
if(p!==null){
if(d.callback=null,d=l,typeof p!="function")throw Error(t(191,p));
p.call(d)}
}
}
var zs={
}
,Ar=sn(zs),Hs=sn(zs),qs=sn(zs);
function Mn(n){
if(n===zs)throw Error(t(174));
return n}
function dc(n,s){
switch(Me(qs,s),Me(Hs,n),Me(Ar,zs),n=s.nodeType,n){
case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:fu(null,"");
break;
default:n=n===8?s.parentNode:s,s=n.namespaceURI||null,n=n.tagName,s=fu(s,n)}
He(Ar),Me(Ar,s)}
function Ii(){
He(Ar),He(Hs),He(qs)}
function Zp(n){
Mn(qs.current);
var s=Mn(Ar.current),l=fu(s,n.type);
s!==l&&(Me(Hs,n),Me(Ar,l))}
function fc(n){
Hs.current===n&&(He(Ar),He(Hs))}
var Qe=sn(0);
function Pa(n){
for(var s=n;
s!==null;
){
if(s.tag===13){
var l=s.memoizedState;
if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return s}
else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){
if((s.flags&128)!==0)return s}
else if(s.child!==null){
s.child.return=s,s=s.child;
continue}
if(s===n)break;
for(;
s.sibling===null;
){
if(s.return===null||s.return===n)return null;
s=s.return}
s.sibling.return=s.return,s=s.sibling}
return null}
var hc=[];
function pc(){
for(var n=0;
n<hc.length;
n++)hc[n]._workInProgressVersionPrimary=null;
hc.length=0}
var Oa=$.ReactCurrentDispatcher,gc=$.ReactCurrentBatchConfig,Fn=0,Xe=null,ct=null,pt=null,Ra=!1,Vs=!1,Ws=0,lb=0;
function Et(){
throw Error(t(321))}
function vc(n,s){
if(s===null)return!1;
for(var l=0;
l<s.length&&l<n.length;
l++)if(!ar(n[l],s[l]))return!1;
return!0}
function mc(n,s,l,d,p,v){
if(Fn=v,Xe=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,Oa.current=n===null||n.memoizedState===null?fb:hb,n=l(d,p),Vs){
v=0;
do{
if(Vs=!1,Ws=0,25<=v)throw Error(t(301));
v+=1,pt=ct=null,s.updateQueue=null,Oa.current=pb,n=l(d,p)}
while(Vs)}
if(Oa.current=$a,s=ct!==null&&ct.next!==null,Fn=0,pt=ct=Xe=null,Ra=!1,s)throw Error(t(300));
return n}
function _c(){
var n=Ws!==0;
return Ws=0,n}
function br(){
var n={
memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null}
;
return pt===null?Xe.memoizedState=pt=n:pt=pt.next=n,pt}
function er(){
if(ct===null){
var n=Xe.alternate;
n=n!==null?n.memoizedState:null}
else n=ct.next;
var s=pt===null?Xe.memoizedState:pt.next;
if(s!==null)pt=s,ct=n;
else{
if(n===null)throw Error(t(310));
ct=n,n={
memoizedState:ct.memoizedState,baseState:ct.baseState,baseQueue:ct.baseQueue,queue:ct.queue,next:null}
,pt===null?Xe.memoizedState=pt=n:pt=pt.next=n}
return pt}
function Gs(n,s){
return typeof s=="function"?s(n):s}
function yc(n){
var s=er(),l=s.queue;
if(l===null)throw Error(t(311));
l.lastRenderedReducer=n;
var d=ct,p=d.baseQueue,v=l.pending;
if(v!==null){
if(p!==null){
var _=p.next;
p.next=v.next,v.next=_}
d.baseQueue=p=v,l.pending=null}
if(p!==null){
v=p.next,d=d.baseState;
var k=_=null,T=null,L=v;
do{
var U=L.lane;
if((Fn&U)===U)T!==null&&(T=T.next={
lane:0,action:L.action,hasEagerState:L.hasEagerState,eagerState:L.eagerState,next:null}
),d=L.hasEagerState?L.eagerState:n(d,L.action);
else{
var B={
lane:U,action:L.action,hasEagerState:L.hasEagerState,eagerState:L.eagerState,next:null}
;
T===null?(k=T=B,_=d):T=T.next=B,Xe.lanes|=U,Un|=U}
L=L.next}
while(L!==null&&L!==v);
T===null?_=d:T.next=k,ar(d,s.memoizedState)||(Lt=!0),s.memoizedState=d,s.baseState=_,s.baseQueue=T,l.lastRenderedState=d}
if(n=l.interleaved,n!==null){
p=n;
do v=p.lane,Xe.lanes|=v,Un|=v,p=p.next;
while(p!==n)}
else p===null&&(l.lanes=0);
return[s.memoizedState,l.dispatch]}
function wc(n){
var s=er(),l=s.queue;
if(l===null)throw Error(t(311));
l.lastRenderedReducer=n;
var d=l.dispatch,p=l.pending,v=s.memoizedState;
if(p!==null){
l.pending=null;
var _=p=p.next;
do v=n(v,_.action),_=_.next;
while(_!==p);
ar(v,s.memoizedState)||(Lt=!0),s.memoizedState=v,s.baseQueue===null&&(s.baseState=v),l.lastRenderedState=v}
return[v,d]}
function eg(){
}
function tg(n,s){
var l=Xe,d=er(),p=s(),v=!ar(d.memoizedState,p);
if(v&&(d.memoizedState=p,Lt=!0),d=d.queue,Ac(ig.bind(null,l,d,n),[n]),d.getSnapshot!==s||v||pt!==null&&pt.memoizedState.tag&1){
if(l.flags|=2048,Ks(9,ng.bind(null,l,d,p,s),void 0,null),gt===null)throw Error(t(349));
(Fn&30)!==0||rg(l,s,p)}
return p}
function rg(n,s,l){
n.flags|=16384,n={
getSnapshot:s,value:l}
,s=Xe.updateQueue,s===null?(s={
lastEffect:null,stores:null}
,Xe.updateQueue=s,s.stores=[n]):(l=s.stores,l===null?s.stores=[n]:l.push(n))}
function ng(n,s,l,d){
s.value=l,s.getSnapshot=d,sg(s)&&og(n)}
function ig(n,s,l){
return l(function(){
sg(s)&&og(n)}
)}
function sg(n){
var s=n.getSnapshot;
n=n.value;
try{
var l=s();
return!ar(n,l)}
catch{
return!0}
}
function og(n){
var s=Dr(n,1);
s!==null&&fr(s,n,1,-1)}
function ag(n){
var s=br();
return typeof n=="function"&&(n=n()),s.memoizedState=s.baseState=n,n={
pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Gs,lastRenderedState:n}
,s.queue=n,n=n.dispatch=db.bind(null,Xe,n),[s.memoizedState,n]}
function Ks(n,s,l,d){
return n={
tag:n,create:s,destroy:l,deps:d,next:null}
,s=Xe.updateQueue,s===null?(s={
lastEffect:null,stores:null}
,Xe.updateQueue=s,s.lastEffect=n.next=n):(l=s.lastEffect,l===null?s.lastEffect=n.next=n:(d=l.next,l.next=n,n.next=d,s.lastEffect=n)),n}
function lg(){
return er().memoizedState}
function Ia(n,s,l,d){
var p=br();
Xe.flags|=n,p.memoizedState=Ks(1|s,l,void 0,d===void 0?null:d)}
function ja(n,s,l,d){
var p=er();
d=d===void 0?null:d;
var v=void 0;
if(ct!==null){
var _=ct.memoizedState;
if(v=_.destroy,d!==null&&vc(d,_.deps)){
p.memoizedState=Ks(s,l,v,d);
return}
}
Xe.flags|=n,p.memoizedState=Ks(1|s,l,v,d)}
function ug(n,s){
return Ia(8390656,8,n,s)}
function Ac(n,s){
return ja(2048,8,n,s)}
function cg(n,s){
return ja(4,2,n,s)}
function dg(n,s){
return ja(4,4,n,s)}
function fg(n,s){
if(typeof s=="function")return n=n(),s(n),function(){
s(null)}
;
if(s!=null)return n=n(),s.current=n,function(){
s.current=null}
}
function hg(n,s,l){
return l=l!=null?l.concat([n]):null,ja(4,4,fg.bind(null,s,n),l)}
function bc(){
}
function pg(n,s){
var l=er();
s=s===void 0?null:s;
var d=l.memoizedState;
return d!==null&&s!==null&&vc(s,d[1])?d[0]:(l.memoizedState=[n,s],n)}
function gg(n,s){
var l=er();
s=s===void 0?null:s;
var d=l.memoizedState;
return d!==null&&s!==null&&vc(s,d[1])?d[0]:(n=n(),l.memoizedState=[n,s],n)}
function vg(n,s,l){
return(Fn&21)===0?(n.baseState&&(n.baseState=!1,Lt=!0),n.memoizedState=l):(ar(l,s)||(l=Wh(),Xe.lanes|=l,Un|=l,n.baseState=!0),s)}
function ub(n,s){
var l=Ie;
Ie=l!==0&&4>l?l:4,n(!0);
var d=gc.transition;
gc.transition={
}
;
try{
n(!1),s()}
finally{
Ie=l,gc.transition=d}
}
function mg(){
return er().memoizedState}
function cb(n,s,l){
var d=hn(n);
if(l={
lane:d,action:l,hasEagerState:!1,eagerState:null,next:null}
,_g(n))yg(s,l);
else if(l=Jp(n,s,l,d),l!==null){
var p=Ot();
fr(l,n,d,p),wg(l,s,d)}
}
function db(n,s,l){
var d=hn(n),p={
lane:d,action:l,hasEagerState:!1,eagerState:null,next:null}
;
if(_g(n))yg(s,p);
else{
var v=n.alternate;
if(n.lanes===0&&(v===null||v.lanes===0)&&(v=s.lastRenderedReducer,v!==null))try{
var _=s.lastRenderedState,k=v(_,l);
if(p.hasEagerState=!0,p.eagerState=k,ar(k,_)){
var T=s.interleaved;
T===null?(p.next=p,uc(s)):(p.next=T.next,T.next=p),s.interleaved=p;
return}
}
catch{
}
finally{
}
l=Jp(n,s,p,d),l!==null&&(p=Ot(),fr(l,n,d,p),wg(l,s,d))}
}
function _g(n){
var s=n.alternate;
return n===Xe||s!==null&&s===Xe}
function yg(n,s){
Vs=Ra=!0;
var l=n.pending;
l===null?s.next=s:(s.next=l.next,l.next=s),n.pending=s}
function wg(n,s,l){
if((l&4194240)!==0){
var d=s.lanes;
d&=n.pendingLanes,l|=d,s.lanes=l,ku(n,l)}
}
var $a={
readContext:Zt,useCallback:Et,useContext:Et,useEffect:Et,useImperativeHandle:Et,useInsertionEffect:Et,useLayoutEffect:Et,useMemo:Et,useReducer:Et,useRef:Et,useState:Et,useDebugValue:Et,useDeferredValue:Et,useTransition:Et,useMutableSource:Et,useSyncExternalStore:Et,useId:Et,unstable_isNewReconciler:!1}
,fb={
readContext:Zt,useCallback:function(n,s){
return br().memoizedState=[n,s===void 0?null:s],n}
,useContext:Zt,useEffect:ug,useImperativeHandle:function(n,s,l){
return l=l!=null?l.concat([n]):null,Ia(4194308,4,fg.bind(null,s,n),l)}
,useLayoutEffect:function(n,s){
return Ia(4194308,4,n,s)}
,useInsertionEffect:function(n,s){
return Ia(4,2,n,s)}
,useMemo:function(n,s){
var l=br();
return s=s===void 0?null:s,n=n(),l.memoizedState=[n,s],n}
,useReducer:function(n,s,l){
var d=br();
return s=l!==void 0?l(s):s,d.memoizedState=d.baseState=s,n={
pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:s}
,d.queue=n,n=n.dispatch=cb.bind(null,Xe,n),[d.memoizedState,n]}
,useRef:function(n){
var s=br();
return n={
current:n}
,s.memoizedState=n}
,useState:ag,useDebugValue:bc,useDeferredValue:function(n){
return br().memoizedState=n}
,useTransition:function(){
var n=ag(!1),s=n[0];
return n=ub.bind(null,n[1]),br().memoizedState=n,[s,n]}
,useMutableSource:function(){
}
,useSyncExternalStore:function(n,s,l){
var d=Xe,p=br();
if(Ye){
if(l===void 0)throw Error(t(407));
l=l()}
else{
if(l=s(),gt===null)throw Error(t(349));
(Fn&30)!==0||rg(d,s,l)}
p.memoizedState=l;
var v={
value:l,getSnapshot:s}
;
return p.queue=v,ug(ig.bind(null,d,v,n),[n]),d.flags|=2048,Ks(9,ng.bind(null,d,v,l,s),void 0,null),l}
,useId:function(){
var n=br(),s=gt.identifierPrefix;
if(Ye){
var l=Lr,d=$r;
l=(d&~(1<<32-or(d)-1)).toString(32)+l,s=":"+s+"R"+l,l=Ws++,0<l&&(s+="H"+l.toString(32)),s+=":"}
else l=lb++,s=":"+s+"r"+l.toString(32)+":";
return n.memoizedState=s}
,unstable_isNewReconciler:!1}
,hb={
readContext:Zt,useCallback:pg,useContext:Zt,useEffect:Ac,useImperativeHandle:hg,useInsertionEffect:cg,useLayoutEffect:dg,useMemo:gg,useReducer:yc,useRef:lg,useState:function(){
return yc(Gs)}
,useDebugValue:bc,useDeferredValue:function(n){
var s=er();
return vg(s,ct.memoizedState,n)}
,useTransition:function(){
var n=yc(Gs)[0],s=er().memoizedState;
return[n,s]}
,useMutableSource:eg,useSyncExternalStore:tg,useId:mg,unstable_isNewReconciler:!1}
,pb={
readContext:Zt,useCallback:pg,useContext:Zt,useEffect:Ac,useImperativeHandle:hg,useInsertionEffect:cg,useLayoutEffect:dg,useMemo:gg,useReducer:wc,useRef:lg,useState:function(){
return wc(Gs)}
,useDebugValue:bc,useDeferredValue:function(n){
var s=er();
return ct===null?s.memoizedState=n:vg(s,ct.memoizedState,n)}
,useTransition:function(){
var n=wc(Gs)[0],s=er().memoizedState;
return[n,s]}
,useMutableSource:eg,useSyncExternalStore:tg,useId:mg,unstable_isNewReconciler:!1}
;
function ur(n,s){
if(n&&n.defaultProps){
s=J({
}
,s),n=n.defaultProps;
for(var l in n)s[l]===void 0&&(s[l]=n[l]);
return s}
return s}
function Ec(n,s,l,d){
s=n.memoizedState,l=l(d,s),l=l==null?s:J({
}
,s,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}
var La={
isMounted:function(n){
return(n=n._reactInternals)?In(n)===n:!1}
,enqueueSetState:function(n,s,l){
n=n._reactInternals;
var d=Ot(),p=hn(n),v=Nr(d,p);
v.payload=s,l!=null&&(v.callback=l),s=un(n,v,p),s!==null&&(fr(s,n,p,d),xa(s,n,p))}
,enqueueReplaceState:function(n,s,l){
n=n._reactInternals;
var d=Ot(),p=hn(n),v=Nr(d,p);
v.tag=1,v.payload=s,l!=null&&(v.callback=l),s=un(n,v,p),s!==null&&(fr(s,n,p,d),xa(s,n,p))}
,enqueueForceUpdate:function(n,s){
n=n._reactInternals;
var l=Ot(),d=hn(n),p=Nr(l,d);
p.tag=2,s!=null&&(p.callback=s),s=un(n,p,d),s!==null&&(fr(s,n,d,l),xa(s,n,d))}
}
;
function Ag(n,s,l,d,p,v,_){
return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(d,v,_):s.prototype&&s.prototype.isPureReactComponent?!$s(l,d)||!$s(p,v):!0}
function bg(n,s,l){
var d=!1,p=on,v=s.contextType;
return typeof v=="object"&&v!==null?v=Zt(v):(p=$t(s)?$n:bt.current,d=s.contextTypes,v=(d=d!=null)?Si(n,p):on),s=new s(l,v),n.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=La,n.stateNode=s,s._reactInternals=n,d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=v),s}
function Eg(n,s,l,d){
n=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(l,d),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(l,d),s.state!==n&&La.enqueueReplaceState(s,s.state,null)}
function kc(n,s,l,d){
var p=n.stateNode;
p.props=l,p.state=n.memoizedState,p.refs={
}
,cc(n);
var v=s.contextType;
typeof v=="object"&&v!==null?p.context=Zt(v):(v=$t(s)?$n:bt.current,p.context=Si(n,v)),p.state=n.memoizedState,v=s.getDerivedStateFromProps,typeof v=="function"&&(Ec(n,s,v,l),p.state=n.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(s=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),s!==p.state&&La.enqueueReplaceState(p,p.state,null),Ca(n,l,p,d),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}
function ji(n,s){
try{
var l="",d=s;
do l+=ye(d),d=d.return;
while(d);
var p=l}
catch(v){
p=`
Error generating stack: `+v.message+`
`+v.stack}
return{
value:n,source:s,stack:p,digest:null}
}
function Sc(n,s,l){
return{
value:n,source:null,stack:l??null,digest:s??null}
}
function Tc(n,s){
try{
console.error(s.value)}
catch(l){
setTimeout(function(){
throw l}
)}
}
var gb=typeof WeakMap=="function"?WeakMap:Map;
function kg(n,s,l){
l=Nr(-1,l),l.tag=3,l.payload={
element:null}
;
var d=s.value;
return l.callback=function(){
za||(za=!0,Bc=d),Tc(n,s)}
,l}
function Sg(n,s,l){
l=Nr(-1,l),l.tag=3;
var d=n.type.getDerivedStateFromError;
if(typeof d=="function"){
var p=s.value;
l.payload=function(){
return d(p)}
,l.callback=function(){
Tc(n,s)}
}
var v=n.stateNode;
return v!==null&&typeof v.componentDidCatch=="function"&&(l.callback=function(){
Tc(n,s),typeof d!="function"&&(dn===null?dn=new Set([this]):dn.add(this));
var _=s.stack;
this.componentDidCatch(s.value,{
componentStack:_!==null?_:""}
)}
),l}
function Tg(n,s,l){
var d=n.pingCache;
if(d===null){
d=n.pingCache=new gb;
var p=new Set;
d.set(s,p)}
else p=d.get(s),p===void 0&&(p=new Set,d.set(s,p));
p.has(l)||(p.add(l),n=Pb.bind(null,n,s,l),s.then(n,n))}
function xg(n){
do{
var s;
if((s=n.tag===13)&&(s=n.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return n;
n=n.return}
while(n!==null);
return null}
function Cg(n,s,l,d,p){
return(n.mode&1)===0?(n===s?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(s=Nr(-1,1),s.tag=2,un(l,s,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}
var vb=$.ReactCurrentOwner,Lt=!1;
function Pt(n,s,l,d){
s.child=n===null?Kp(s,null,l,d):Pi(s,n.child,l,d)}
function Pg(n,s,l,d,p){
l=l.render;
var v=s.ref;
return Ri(s,p),d=mc(n,s,l,d,v,p),l=_c(),n!==null&&!Lt?(s.updateQueue=n.updateQueue,s.flags&=-2053,n.lanes&=~p,Mr(n,s,p)):(Ye&&l&&ec(s),s.flags|=1,Pt(n,s,d,p),s.child)}
function Og(n,s,l,d,p){
if(n===null){
var v=l.type;
return typeof v=="function"&&!Kc(v)&&v.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(s.tag=15,s.type=v,Rg(n,s,v,d,p)):(n=Ka(l.type,null,d,s,s.mode,p),n.ref=s.ref,n.return=s,s.child=n)}
if(v=n.child,(n.lanes&p)===0){
var _=v.memoizedProps;
if(l=l.compare,l=l!==null?l:$s,l(_,d)&&n.ref===s.ref)return Mr(n,s,p)}
return s.flags|=1,n=gn(v,d),n.ref=s.ref,n.return=s,s.child=n}
function Rg(n,s,l,d,p){
if(n!==null){
var v=n.memoizedProps;
if($s(v,d)&&n.ref===s.ref)if(Lt=!1,s.pendingProps=d=v,(n.lanes&p)!==0)(n.flags&131072)!==0&&(Lt=!0);
else return s.lanes=n.lanes,Mr(n,s,p)}
return xc(n,s,l,d,p)}
function Ig(n,s,l){
var d=s.pendingProps,p=d.children,v=n!==null?n.memoizedState:null;
if(d.mode==="hidden")if((s.mode&1)===0)s.memoizedState={
baseLanes:0,cachePool:null,transitions:null}
,Me(Li,Wt),Wt|=l;
else{
if((l&1073741824)===0)return n=v!==null?v.baseLanes|l:l,s.lanes=s.childLanes=1073741824,s.memoizedState={
baseLanes:n,cachePool:null,transitions:null}
,s.updateQueue=null,Me(Li,Wt),Wt|=n,null;
s.memoizedState={
baseLanes:0,cachePool:null,transitions:null}
,d=v!==null?v.baseLanes:l,Me(Li,Wt),Wt|=d}
else v!==null?(d=v.baseLanes|l,s.memoizedState=null):d=l,Me(Li,Wt),Wt|=d;
return Pt(n,s,p,l),s.child}
function jg(n,s){
var l=s.ref;
(n===null&&l!==null||n!==null&&n.ref!==l)&&(s.flags|=512,s.flags|=2097152)}
function xc(n,s,l,d,p){
var v=$t(l)?$n:bt.current;
return v=Si(s,v),Ri(s,p),l=mc(n,s,l,d,v,p),d=_c(),n!==null&&!Lt?(s.updateQueue=n.updateQueue,s.flags&=-2053,n.lanes&=~p,Mr(n,s,p)):(Ye&&d&&ec(s),s.flags|=1,Pt(n,s,l,p),s.child)}
function $g(n,s,l,d,p){
if($t(l)){
var v=!0;
ya(s)}
else v=!1;
if(Ri(s,p),s.stateNode===null)Na(n,s),bg(s,l,d),kc(s,l,d,p),d=!0;
else if(n===null){
var _=s.stateNode,k=s.memoizedProps;
_.props=k;
var T=_.context,L=l.contextType;
typeof L=="object"&&L!==null?L=Zt(L):(L=$t(l)?$n:bt.current,L=Si(s,L));
var U=l.getDerivedStateFromProps,B=typeof U=="function"||typeof _.getSnapshotBeforeUpdate=="function";
B||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(k!==d||T!==L)&&Eg(s,_,d,L),ln=!1;
var M=s.memoizedState;
_.state=M,Ca(s,d,_,p),T=s.memoizedState,k!==d||M!==T||jt.current||ln?(typeof U=="function"&&(Ec(s,l,U,d),T=s.memoizedState),(k=ln||Ag(s,l,k,d,M,T,L))?(B||typeof _.UNSAFE_componentWillMount!="function"&&typeof _.componentWillMount!="function"||(typeof _.componentWillMount=="function"&&_.componentWillMount(),typeof _.UNSAFE_componentWillMount=="function"&&_.UNSAFE_componentWillMount()),typeof _.componentDidMount=="function"&&(s.flags|=4194308)):(typeof _.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=d,s.memoizedState=T),_.props=d,_.state=T,_.context=L,d=k):(typeof _.componentDidMount=="function"&&(s.flags|=4194308),d=!1)}
else{
_=s.stateNode,Yp(n,s),k=s.memoizedProps,L=s.type===s.elementType?k:ur(s.type,k),_.props=L,B=s.pendingProps,M=_.context,T=l.contextType,typeof T=="object"&&T!==null?T=Zt(T):(T=$t(l)?$n:bt.current,T=Si(s,T));
var Z=l.getDerivedStateFromProps;
(U=typeof Z=="function"||typeof _.getSnapshotBeforeUpdate=="function")||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(k!==B||M!==T)&&Eg(s,_,d,T),ln=!1,M=s.memoizedState,_.state=M,Ca(s,d,_,p);
var ne=s.memoizedState;
k!==B||M!==ne||jt.current||ln?(typeof Z=="function"&&(Ec(s,l,Z,d),ne=s.memoizedState),(L=ln||Ag(s,l,L,d,M,ne,T)||!1)?(U||typeof _.UNSAFE_componentWillUpdate!="function"&&typeof _.componentWillUpdate!="function"||(typeof _.componentWillUpdate=="function"&&_.componentWillUpdate(d,ne,T),typeof _.UNSAFE_componentWillUpdate=="function"&&_.UNSAFE_componentWillUpdate(d,ne,T)),typeof _.componentDidUpdate=="function"&&(s.flags|=4),typeof _.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof _.componentDidUpdate!="function"||k===n.memoizedProps&&M===n.memoizedState||(s.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&M===n.memoizedState||(s.flags|=1024),s.memoizedProps=d,s.memoizedState=ne),_.props=d,_.state=ne,_.context=T,d=L):(typeof _.componentDidUpdate!="function"||k===n.memoizedProps&&M===n.memoizedState||(s.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&M===n.memoizedState||(s.flags|=1024),d=!1)}
return Cc(n,s,l,d,v,p)}
function Cc(n,s,l,d,p,v){
jg(n,s);
var _=(s.flags&128)!==0;
if(!d&&!_)return p&&Fp(s,l,!1),Mr(n,s,v);
d=s.stateNode,vb.current=s;
var k=_&&typeof l.getDerivedStateFromError!="function"?null:d.render();
return s.flags|=1,n!==null&&_?(s.child=Pi(s,n.child,null,v),s.child=Pi(s,null,k,v)):Pt(n,s,k,v),s.memoizedState=d.state,p&&Fp(s,l,!0),s.child}
function Lg(n){
var s=n.stateNode;
s.pendingContext?Np(n,s.pendingContext,s.pendingContext!==s.context):s.context&&Np(n,s.context,!1),dc(n,s.containerInfo)}
function Dg(n,s,l,d,p){
return Ci(),ic(p),s.flags|=256,Pt(n,s,l,d),s.child}
var Pc={
dehydrated:null,treeContext:null,retryLane:0}
;
function Oc(n){
return{
baseLanes:n,cachePool:null,transitions:null}
}
function Ng(n,s,l){
var d=s.pendingProps,p=Qe.current,v=!1,_=(s.flags&128)!==0,k;
if((k=_)||(k=n!==null&&n.memoizedState===null?!1:(p&2)!==0),k?(v=!0,s.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),Me(Qe,p&1),n===null)return nc(s),n=s.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((s.mode&1)===0?s.lanes=1:n.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(_=d.children,n=d.fallback,v?(d=s.mode,v=s.child,_={
mode:"hidden",children:_}
,(d&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=_):v=Ja(_,d,0,null),n=qn(n,d,l,null),v.return=s,n.return=s,v.sibling=n,s.child=v,s.child.memoizedState=Oc(l),s.memoizedState=Pc,n):Rc(s,_));
if(p=n.memoizedState,p!==null&&(k=p.dehydrated,k!==null))return mb(n,s,_,d,k,p,l);
if(v){
v=d.fallback,_=s.mode,p=n.child,k=p.sibling;
var T={
mode:"hidden",children:d.children}
;
return(_&1)===0&&s.child!==p?(d=s.child,d.childLanes=0,d.pendingProps=T,s.deletions=null):(d=gn(p,T),d.subtreeFlags=p.subtreeFlags&14680064),k!==null?v=gn(k,v):(v=qn(v,_,l,null),v.flags|=2),v.return=s,d.return=s,d.sibling=v,s.child=d,d=v,v=s.child,_=n.child.memoizedState,_=_===null?Oc(l):{
baseLanes:_.baseLanes|l,cachePool:null,transitions:_.transitions}
,v.memoizedState=_,v.childLanes=n.childLanes&~l,s.memoizedState=Pc,d}
return v=n.child,n=v.sibling,d=gn(v,{
mode:"visible",children:d.children}
),(s.mode&1)===0&&(d.lanes=l),d.return=s,d.sibling=null,n!==null&&(l=s.deletions,l===null?(s.deletions=[n],s.flags|=16):l.push(n)),s.child=d,s.memoizedState=null,d}
function Rc(n,s){
return s=Ja({
mode:"visible",children:s}
,n.mode,0,null),s.return=n,n.child=s}
function Da(n,s,l,d){
return d!==null&&ic(d),Pi(s,n.child,null,l),n=Rc(s,s.pendingProps.children),n.flags|=2,s.memoizedState=null,n}
function mb(n,s,l,d,p,v,_){
if(l)return s.flags&256?(s.flags&=-257,d=Sc(Error(t(422))),Da(n,s,_,d)):s.memoizedState!==null?(s.child=n.child,s.flags|=128,null):(v=d.fallback,p=s.mode,d=Ja({
mode:"visible",children:d.children}
,p,0,null),v=qn(v,p,_,null),v.flags|=2,d.return=s,v.return=s,d.sibling=v,s.child=d,(s.mode&1)!==0&&Pi(s,n.child,null,_),s.child.memoizedState=Oc(_),s.memoizedState=Pc,v);
if((s.mode&1)===0)return Da(n,s,_,null);
if(p.data==="$!"){
if(d=p.nextSibling&&p.nextSibling.dataset,d)var k=d.dgst;
return d=k,v=Error(t(419)),d=Sc(v,d,void 0),Da(n,s,_,d)}
if(k=(_&n.childLanes)!==0,Lt||k){
if(d=gt,d!==null){
switch(_&-_){
case 4:p=2;
break;
case 16:p=8;
break;
case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;
break;
case 536870912:p=268435456;
break;
default:p=0}
p=(p&(d.suspendedLanes|_))!==0?0:p,p!==0&&p!==v.retryLane&&(v.retryLane=p,Dr(n,p),fr(d,n,p,-1))}
return Gc(),d=Sc(Error(t(421))),Da(n,s,_,d)}
return p.data==="$?"?(s.flags|=128,s.child=n.child,s=Ob.bind(null,n),p._reactRetry=s,null):(n=v.treeContext,Vt=nn(p.nextSibling),qt=s,Ye=!0,lr=null,n!==null&&(Qt[Xt++]=$r,Qt[Xt++]=Lr,Qt[Xt++]=Ln,$r=n.id,Lr=n.overflow,Ln=s),s=Rc(s,d.children),s.flags|=4096,s)}
function Mg(n,s,l){
n.lanes|=s;
var d=n.alternate;
d!==null&&(d.lanes|=s),lc(n.return,s,l)}
function Ic(n,s,l,d,p){
var v=n.memoizedState;
v===null?n.memoizedState={
isBackwards:s,rendering:null,renderingStartTime:0,last:d,tail:l,tailMode:p}
:(v.isBackwards=s,v.rendering=null,v.renderingStartTime=0,v.last=d,v.tail=l,v.tailMode=p)}
function Fg(n,s,l){
var d=s.pendingProps,p=d.revealOrder,v=d.tail;
if(Pt(n,s,d.children,l),d=Qe.current,(d&2)!==0)d=d&1|2,s.flags|=128;
else{
if(n!==null&&(n.flags&128)!==0)e:for(n=s.child;
n!==null;
){
if(n.tag===13)n.memoizedState!==null&&Mg(n,l,s);
else if(n.tag===19)Mg(n,l,s);
else if(n.child!==null){
n.child.return=n,n=n.child;
continue}
if(n===s)break e;
for(;
n.sibling===null;
){
if(n.return===null||n.return===s)break e;
n=n.return}
n.sibling.return=n.return,n=n.sibling}
d&=1}
if(Me(Qe,d),(s.mode&1)===0)s.memoizedState=null;
else switch(p){
case"forwards":for(l=s.child,p=null;
l!==null;
)n=l.alternate,n!==null&&Pa(n)===null&&(p=l),l=l.sibling;
l=p,l===null?(p=s.child,s.child=null):(p=l.sibling,l.sibling=null),Ic(s,!1,p,l,v);
break;
case"backwards":for(l=null,p=s.child,s.child=null;
p!==null;
){
if(n=p.alternate,n!==null&&Pa(n)===null){
s.child=p;
break}
n=p.sibling,p.sibling=l,l=p,p=n}
Ic(s,!0,l,null,v);
break;
case"together":Ic(s,!1,null,null,void 0);
break;
default:s.memoizedState=null}
return s.child}
function Na(n,s){
(s.mode&1)===0&&n!==null&&(n.alternate=null,s.alternate=null,s.flags|=2)}
function Mr(n,s,l){
if(n!==null&&(s.dependencies=n.dependencies),Un|=s.lanes,(l&s.childLanes)===0)return null;
if(n!==null&&s.child!==n.child)throw Error(t(153));
if(s.child!==null){
for(n=s.child,l=gn(n,n.pendingProps),s.child=l,l.return=s;
n.sibling!==null;
)n=n.sibling,l=l.sibling=gn(n,n.pendingProps),l.return=s;
l.sibling=null}
return s.child}
function _b(n,s,l){
switch(s.tag){
case 3:Lg(s),Ci();
break;
case 5:Zp(s);
break;
case 1:$t(s.type)&&ya(s);
break;
case 4:dc(s,s.stateNode.containerInfo);
break;
case 10:var d=s.type._context,p=s.memoizedProps.value;
Me(Sa,d._currentValue),d._currentValue=p;
break;
case 13:if(d=s.memoizedState,d!==null)return d.dehydrated!==null?(Me(Qe,Qe.current&1),s.flags|=128,null):(l&s.child.childLanes)!==0?Ng(n,s,l):(Me(Qe,Qe.current&1),n=Mr(n,s,l),n!==null?n.sibling:null);
Me(Qe,Qe.current&1);
break;
case 19:if(d=(l&s.childLanes)!==0,(n.flags&128)!==0){
if(d)return Fg(n,s,l);
s.flags|=128}
if(p=s.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Me(Qe,Qe.current),d)break;
return null;
case 22:case 23:return s.lanes=0,Ig(n,s,l)}
return Mr(n,s,l)}
var Ug,jc,Bg,zg;
Ug=function(n,s){
for(var l=s.child;
l!==null;
){
if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);
else if(l.tag!==4&&l.child!==null){
l.child.return=l,l=l.child;
continue}
if(l===s)break;
for(;
l.sibling===null;
){
if(l.return===null||l.return===s)return;
l=l.return}
l.sibling.return=l.return,l=l.sibling}
}
,jc=function(){
}
,Bg=function(n,s,l,d){
var p=n.memoizedProps;
if(p!==d){
n=s.stateNode,Mn(Ar.current);
var v=null;
switch(l){
case"input":p=fi(n,p),d=fi(n,d),v=[];
break;
case"select":p=J({
}
,p,{
value:void 0}
),d=J({
}
,d,{
value:void 0}
),v=[];
break;
case"textarea":p=du(n,p),d=du(n,d),v=[];
break;
default:typeof p.onClick!="function"&&typeof d.onClick=="function"&&(n.onclick=va)}
hu(l,d);
var _;
l=null;
for(L in p)if(!d.hasOwnProperty(L)&&p.hasOwnProperty(L)&&p[L]!=null)if(L==="style"){
var k=p[L];
for(_ in k)k.hasOwnProperty(_)&&(l||(l={
}
),l[_]="")}
else L!=="dangerouslySetInnerHTML"&&L!=="children"&&L!=="suppressContentEditableWarning"&&L!=="suppressHydrationWarning"&&L!=="autoFocus"&&(o.hasOwnProperty(L)?v||(v=[]):(v=v||[]).push(L,null));
for(L in d){
var T=d[L];
if(k=p!=null?p[L]:void 0,d.hasOwnProperty(L)&&T!==k&&(T!=null||k!=null))if(L==="style")if(k){
for(_ in k)!k.hasOwnProperty(_)||T&&T.hasOwnProperty(_)||(l||(l={
}
),l[_]="");
for(_ in T)T.hasOwnProperty(_)&&k[_]!==T[_]&&(l||(l={
}
),l[_]=T[_])}
else l||(v||(v=[]),v.push(L,l)),l=T;
else L==="dangerouslySetInnerHTML"?(T=T?T.__html:void 0,k=k?k.__html:void 0,T!=null&&k!==T&&(v=v||[]).push(L,T)):L==="children"?typeof T!="string"&&typeof T!="number"||(v=v||[]).push(L,""+T):L!=="suppressContentEditableWarning"&&L!=="suppressHydrationWarning"&&(o.hasOwnProperty(L)?(T!=null&&L==="onScroll"&&ze("scroll",n),v||k===T||(v=[])):(v=v||[]).push(L,T))}
l&&(v=v||[]).push("style",l);
var L=v;
(s.updateQueue=L)&&(s.flags|=4)}
}
,zg=function(n,s,l,d){
l!==d&&(s.flags|=4)}
;
function Js(n,s){
if(!Ye)switch(n.tailMode){
case"hidden":s=n.tail;
for(var l=null;
s!==null;
)s.alternate!==null&&(l=s),s=s.sibling;
l===null?n.tail=null:l.sibling=null;
break;
case"collapsed":l=n.tail;
for(var d=null;
l!==null;
)l.alternate!==null&&(d=l),l=l.sibling;
d===null?s||n.tail===null?n.tail=null:n.tail.sibling=null:d.sibling=null}
}
function kt(n){
var s=n.alternate!==null&&n.alternate.child===n.child,l=0,d=0;
if(s)for(var p=n.child;
p!==null;
)l|=p.lanes|p.childLanes,d|=p.subtreeFlags&14680064,d|=p.flags&14680064,p.return=n,p=p.sibling;
else for(p=n.child;
p!==null;
)l|=p.lanes|p.childLanes,d|=p.subtreeFlags,d|=p.flags,p.return=n,p=p.sibling;
return n.subtreeFlags|=d,n.childLanes=l,s}
function yb(n,s,l){
var d=s.pendingProps;
switch(tc(s),s.tag){
case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return kt(s),null;
case 1:return $t(s.type)&&_a(),kt(s),null;
case 3:return d=s.stateNode,Ii(),He(jt),He(bt),pc(),d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null),(n===null||n.child===null)&&(Ea(s)?s.flags|=4:n===null||n.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,lr!==null&&(qc(lr),lr=null))),jc(n,s),kt(s),null;
case 5:fc(s);
var p=Mn(qs.current);
if(l=s.type,n!==null&&s.stateNode!=null)Bg(n,s,l,d,p),n.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);
else{
if(!d){
if(s.stateNode===null)throw Error(t(166));
return kt(s),null}
if(n=Mn(Ar.current),Ea(s)){
d=s.stateNode,l=s.type;
var v=s.memoizedProps;
switch(d[wr]=s,d[Fs]=v,n=(s.mode&1)!==0,l){
case"dialog":ze("cancel",d),ze("close",d);
break;
case"iframe":case"object":case"embed":ze("load",d);
break;
case"video":case"audio":for(p=0;
p<Ds.length;
p++)ze(Ds[p],d);
break;
case"source":ze("error",d);
break;
case"img":case"image":case"link":ze("error",d),ze("load",d);
break;
case"details":ze("toggle",d);
break;
case"input":ps(d,v),ze("invalid",d);
break;
case"select":d._wrapperState={
wasMultiple:!!v.multiple}
,ze("invalid",d);
break;
case"textarea":Sh(d,v),ze("invalid",d)}
hu(l,v),p=null;
for(var _ in v)if(v.hasOwnProperty(_)){
var k=v[_];
_==="children"?typeof k=="string"?d.textContent!==k&&(v.suppressHydrationWarning!==!0&&ga(d.textContent,k,n),p=["children",k]):typeof k=="number"&&d.textContent!==""+k&&(v.suppressHydrationWarning!==!0&&ga(d.textContent,k,n),p=["children",""+k]):o.hasOwnProperty(_)&&k!=null&&_==="onScroll"&&ze("scroll",d)}
switch(l){
case"input":di(d),kh(d,v,!0);
break;
case"textarea":di(d),xh(d);
break;
case"select":case"option":break;
default:typeof v.onClick=="function"&&(d.onclick=va)}
d=p,s.updateQueue=d,d!==null&&(s.flags|=4)}
else{
_=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Ch(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=_.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof d.is=="string"?n=_.createElement(l,{
is:d.is}
):(n=_.createElement(l),l==="select"&&(_=n,d.multiple?_.multiple=!0:d.size&&(_.size=d.size))):n=_.createElementNS(n,l),n[wr]=s,n[Fs]=d,Ug(n,s,!1,!1),s.stateNode=n;
e:{
switch(_=pu(l,d),l){
case"dialog":ze("cancel",n),ze("close",n),p=d;
break;
case"iframe":case"object":case"embed":ze("load",n),p=d;
break;
case"video":case"audio":for(p=0;
p<Ds.length;
p++)ze(Ds[p],n);
p=d;
break;
case"source":ze("error",n),p=d;
break;
case"img":case"image":case"link":ze("error",n),ze("load",n),p=d;
break;
case"details":ze("toggle",n),p=d;
break;
case"input":ps(n,d),p=fi(n,d),ze("invalid",n);
break;
case"option":p=d;
break;
case"select":n._wrapperState={
wasMultiple:!!d.multiple}
,p=J({
}
,d,{
value:void 0}
),ze("invalid",n);
break;
case"textarea":Sh(n,d),p=du(n,d),ze("invalid",n);
break;
default:p=d}
hu(l,p),k=p;
for(v in k)if(k.hasOwnProperty(v)){
var T=k[v];
v==="style"?Rh(n,T):v==="dangerouslySetInnerHTML"?(T=T?T.__html:void 0,T!=null&&Ph(n,T)):v==="children"?typeof T=="string"?(l!=="textarea"||T!=="")&&ms(n,T):typeof T=="number"&&ms(n,""+T):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(o.hasOwnProperty(v)?T!=null&&v==="onScroll"&&ze("scroll",n):T!=null&&S(n,v,T,_))}
switch(l){
case"input":di(n),kh(n,d,!1);
break;
case"textarea":di(n),xh(n);
break;
case"option":d.value!=null&&n.setAttribute("value",""+Oe(d.value));
break;
case"select":n.multiple=!!d.multiple,v=d.value,v!=null?hi(n,!!d.multiple,v,!1):d.defaultValue!=null&&hi(n,!!d.multiple,d.defaultValue,!0);
break;
default:typeof p.onClick=="function"&&(n.onclick=va)}
switch(l){
case"button":case"input":case"select":case"textarea":d=!!d.autoFocus;
break e;
case"img":d=!0;
break e;
default:d=!1}
}
d&&(s.flags|=4)}
s.ref!==null&&(s.flags|=512,s.flags|=2097152)}
return kt(s),null;
case 6:if(n&&s.stateNode!=null)zg(n,s,n.memoizedProps,d);
else{
if(typeof d!="string"&&s.stateNode===null)throw Error(t(166));
if(l=Mn(qs.current),Mn(Ar.current),Ea(s)){
if(d=s.stateNode,l=s.memoizedProps,d[wr]=s,(v=d.nodeValue!==l)&&(n=qt,n!==null))switch(n.tag){
case 3:ga(d.nodeValue,l,(n.mode&1)!==0);
break;
case 5:n.memoizedProps.suppressHydrationWarning!==!0&&ga(d.nodeValue,l,(n.mode&1)!==0)}
v&&(s.flags|=4)}
else d=(l.nodeType===9?l:l.ownerDocument).createTextNode(d),d[wr]=s,s.stateNode=d}
return kt(s),null;
case 13:if(He(Qe),d=s.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){
if(Ye&&Vt!==null&&(s.mode&1)!==0&&(s.flags&128)===0)Vp(),Ci(),s.flags|=98560,v=!1;
else if(v=Ea(s),d!==null&&d.dehydrated!==null){
if(n===null){
if(!v)throw Error(t(318));
if(v=s.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));
v[wr]=s}
else Ci(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;
kt(s),v=!1}
else lr!==null&&(qc(lr),lr=null),v=!0;
if(!v)return s.flags&65536?s:null}
return(s.flags&128)!==0?(s.lanes=l,s):(d=d!==null,d!==(n!==null&&n.memoizedState!==null)&&d&&(s.child.flags|=8192,(s.mode&1)!==0&&(n===null||(Qe.current&1)!==0?dt===0&&(dt=3):Gc())),s.updateQueue!==null&&(s.flags|=4),kt(s),null);
case 4:return Ii(),jc(n,s),n===null&&Ns(s.stateNode.containerInfo),kt(s),null;
case 10:return ac(s.type._context),kt(s),null;
case 17:return $t(s.type)&&_a(),kt(s),null;
case 19:if(He(Qe),v=s.memoizedState,v===null)return kt(s),null;
if(d=(s.flags&128)!==0,_=v.rendering,_===null)if(d)Js(v,!1);
else{
if(dt!==0||n!==null&&(n.flags&128)!==0)for(n=s.child;
n!==null;
){
if(_=Pa(n),_!==null){
for(s.flags|=128,Js(v,!1),d=_.updateQueue,d!==null&&(s.updateQueue=d,s.flags|=4),s.subtreeFlags=0,d=l,l=s.child;
l!==null;
)v=l,n=d,v.flags&=14680066,_=v.alternate,_===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=_.childLanes,v.lanes=_.lanes,v.child=_.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=_.memoizedProps,v.memoizedState=_.memoizedState,v.updateQueue=_.updateQueue,v.type=_.type,n=_.dependencies,v.dependencies=n===null?null:{
lanes:n.lanes,firstContext:n.firstContext}
),l=l.sibling;
return Me(Qe,Qe.current&1|2),s.child}
n=n.sibling}
v.tail!==null&&it()>Di&&(s.flags|=128,d=!0,Js(v,!1),s.lanes=4194304)}
else{
if(!d)if(n=Pa(_),n!==null){
if(s.flags|=128,d=!0,l=n.updateQueue,l!==null&&(s.updateQueue=l,s.flags|=4),Js(v,!0),v.tail===null&&v.tailMode==="hidden"&&!_.alternate&&!Ye)return kt(s),null}
else 2*it()-v.renderingStartTime>Di&&l!==1073741824&&(s.flags|=128,d=!0,Js(v,!1),s.lanes=4194304);
v.isBackwards?(_.sibling=s.child,s.child=_):(l=v.last,l!==null?l.sibling=_:s.child=_,v.last=_)}
return v.tail!==null?(s=v.tail,v.rendering=s,v.tail=s.sibling,v.renderingStartTime=it(),s.sibling=null,l=Qe.current,Me(Qe,d?l&1|2:l&1),s):(kt(s),null);
case 22:case 23:return Wc(),d=s.memoizedState!==null,n!==null&&n.memoizedState!==null!==d&&(s.flags|=8192),d&&(s.mode&1)!==0?(Wt&1073741824)!==0&&(kt(s),s.subtreeFlags&6&&(s.flags|=8192)):kt(s),null;
case 24:return null;
case 25:return null}
throw Error(t(156,s.tag))}
function wb(n,s){
switch(tc(s),s.tag){
case 1:return $t(s.type)&&_a(),n=s.flags,n&65536?(s.flags=n&-65537|128,s):null;
case 3:return Ii(),He(jt),He(bt),pc(),n=s.flags,(n&65536)!==0&&(n&128)===0?(s.flags=n&-65537|128,s):null;
case 5:return fc(s),null;
case 13:if(He(Qe),n=s.memoizedState,n!==null&&n.dehydrated!==null){
if(s.alternate===null)throw Error(t(340));
Ci()}
return n=s.flags,n&65536?(s.flags=n&-65537|128,s):null;
case 19:return He(Qe),null;
case 4:return Ii(),null;
case 10:return ac(s.type._context),null;
case 22:case 23:return Wc(),null;
case 24:return null;
default:return null}
}
var Ma=!1,St=!1,Ab=typeof WeakSet=="function"?WeakSet:Set,te=null;
function $i(n,s){
var l=n.ref;
if(l!==null)if(typeof l=="function")try{
l(null)}
catch(d){
nt(n,s,d)}
else l.current=null}
function $c(n,s,l){
try{
l()}
catch(d){
nt(n,s,d)}
}
var Hg=!1;
function bb(n,s){
if(Wu=ia,n=Ap(),Mu(n)){
if("selectionStart"in n)var l={
start:n.selectionStart,end:n.selectionEnd}
;
else e:{
l=(l=n.ownerDocument)&&l.defaultView||window;
var d=l.getSelection&&l.getSelection();
if(d&&d.rangeCount!==0){
l=d.anchorNode;
var p=d.anchorOffset,v=d.focusNode;
d=d.focusOffset;
try{
l.nodeType,v.nodeType}
catch{
l=null;
break e}
var _=0,k=-1,T=-1,L=0,U=0,B=n,M=null;
t:for(;
;
){
for(var Z;
B!==l||p!==0&&B.nodeType!==3||(k=_+p),B!==v||d!==0&&B.nodeType!==3||(T=_+d),B.nodeType===3&&(_+=B.nodeValue.length),(Z=B.firstChild)!==null;
)M=B,B=Z;
for(;
;
){
if(B===n)break t;
if(M===l&&++L===p&&(k=_),M===v&&++U===d&&(T=_),(Z=B.nextSibling)!==null)break;
B=M,M=B.parentNode}
B=Z}
l=k===-1||T===-1?null:{
start:k,end:T}
}
else l=null}
l=l||{
start:0,end:0}
}
else l=null;
for(Gu={
focusedElem:n,selectionRange:l}
,ia=!1,te=s;
te!==null;
)if(s=te,n=s.child,(s.subtreeFlags&1028)!==0&&n!==null)n.return=s,te=n;
else for(;
te!==null;
){
s=te;
try{
var ne=s.alternate;
if((s.flags&1024)!==0)switch(s.tag){
case 0:case 11:case 15:break;
case 1:if(ne!==null){
var ie=ne.memoizedProps,st=ne.memoizedState,I=s.stateNode,O=I.getSnapshotBeforeUpdate(s.elementType===s.type?ie:ur(s.type,ie),st);
I.__reactInternalSnapshotBeforeUpdate=O}
break;
case 3:var j=s.stateNode.containerInfo;
j.nodeType===1?j.textContent="":j.nodeType===9&&j.documentElement&&j.removeChild(j.documentElement);
break;
case 5:case 6:case 4:case 17:break;
default:throw Error(t(163))}
}
catch(q){
nt(s,s.return,q)}
if(n=s.sibling,n!==null){
n.return=s.return,te=n;
break}
te=s.return}
return ne=Hg,Hg=!1,ne}
function Ys(n,s,l){
var d=s.updateQueue;
if(d=d!==null?d.lastEffect:null,d!==null){
var p=d=d.next;
do{
if((p.tag&n)===n){
var v=p.destroy;
p.destroy=void 0,v!==void 0&&$c(s,l,v)}
p=p.next}
while(p!==d)}
}
function Fa(n,s){
if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){
var l=s=s.next;
do{
if((l.tag&n)===n){
var d=l.create;
l.destroy=d()}
l=l.next}
while(l!==s)}
}
function Lc(n){
var s=n.ref;
if(s!==null){
var l=n.stateNode;
switch(n.tag){
case 5:n=l;
break;
default:n=l}
typeof s=="function"?s(n):s.current=n}
}
function qg(n){
var s=n.alternate;
s!==null&&(n.alternate=null,qg(s)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(s=n.stateNode,s!==null&&(delete s[wr],delete s[Fs],delete s[Qu],delete s[ib],delete s[sb])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}
function Vg(n){
return n.tag===5||n.tag===3||n.tag===4}
function Wg(n){
e:for(;
;
){
for(;
n.sibling===null;
){
if(n.return===null||Vg(n.return))return null;
n=n.return}
for(n.sibling.return=n.return,n=n.sibling;
n.tag!==5&&n.tag!==6&&n.tag!==18;
){
if(n.flags&2||n.child===null||n.tag===4)continue e;
n.child.return=n,n=n.child}
if(!(n.flags&2))return n.stateNode}
}
function Dc(n,s,l){
var d=n.tag;
if(d===5||d===6)n=n.stateNode,s?l.nodeType===8?l.parentNode.insertBefore(n,s):l.insertBefore(n,s):(l.nodeType===8?(s=l.parentNode,s.insertBefore(n,l)):(s=l,s.appendChild(n)),l=l._reactRootContainer,l!=null||s.onclick!==null||(s.onclick=va));
else if(d!==4&&(n=n.child,n!==null))for(Dc(n,s,l),n=n.sibling;
n!==null;
)Dc(n,s,l),n=n.sibling}
function Nc(n,s,l){
var d=n.tag;
if(d===5||d===6)n=n.stateNode,s?l.insertBefore(n,s):l.appendChild(n);
else if(d!==4&&(n=n.child,n!==null))for(Nc(n,s,l),n=n.sibling;
n!==null;
)Nc(n,s,l),n=n.sibling}
var _t=null,cr=!1;
function cn(n,s,l){
for(l=l.child;
l!==null;
)Gg(n,s,l),l=l.sibling}
function Gg(n,s,l){
if(yr&&typeof yr.onCommitFiberUnmount=="function")try{
yr.onCommitFiberUnmount(Xo,l)}
catch{
}
switch(l.tag){
case 5:St||$i(l,s);
case 6:var d=_t,p=cr;
_t=null,cn(n,s,l),_t=d,cr=p,_t!==null&&(cr?(n=_t,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):_t.removeChild(l.stateNode));
break;
case 18:_t!==null&&(cr?(n=_t,l=l.stateNode,n.nodeType===8?Yu(n.parentNode,l):n.nodeType===1&&Yu(n,l),Cs(n)):Yu(_t,l.stateNode));
break;
case 4:d=_t,p=cr,_t=l.stateNode.containerInfo,cr=!0,cn(n,s,l),_t=d,cr=p;
break;
case 0:case 11:case 14:case 15:if(!St&&(d=l.updateQueue,d!==null&&(d=d.lastEffect,d!==null))){
p=d=d.next;
do{
var v=p,_=v.destroy;
v=v.tag,_!==void 0&&((v&2)!==0||(v&4)!==0)&&$c(l,s,_),p=p.next}
while(p!==d)}
cn(n,s,l);
break;
case 1:if(!St&&($i(l,s),d=l.stateNode,typeof d.componentWillUnmount=="function"))try{
d.props=l.memoizedProps,d.state=l.memoizedState,d.componentWillUnmount()}
catch(k){
nt(l,s,k)}
cn(n,s,l);
break;
case 21:cn(n,s,l);
break;
case 22:l.mode&1?(St=(d=St)||l.memoizedState!==null,cn(n,s,l),St=d):cn(n,s,l);
break;
default:cn(n,s,l)}
}
function Kg(n){
var s=n.updateQueue;
if(s!==null){
n.updateQueue=null;
var l=n.stateNode;
l===null&&(l=n.stateNode=new Ab),s.forEach(function(d){
var p=Rb.bind(null,n,d);
l.has(d)||(l.add(d),d.then(p,p))}
)}
}
function dr(n,s){
var l=s.deletions;
if(l!==null)for(var d=0;
d<l.length;
d++){
var p=l[d];
try{
var v=n,_=s,k=_;
e:for(;
k!==null;
){
switch(k.tag){
case 5:_t=k.stateNode,cr=!1;
break e;
case 3:_t=k.stateNode.containerInfo,cr=!0;
break e;
case 4:_t=k.stateNode.containerInfo,cr=!0;
break e}
k=k.return}
if(_t===null)throw Error(t(160));
Gg(v,_,p),_t=null,cr=!1;
var T=p.alternate;
T!==null&&(T.return=null),p.return=null}
catch(L){
nt(p,s,L)}
}
if(s.subtreeFlags&12854)for(s=s.child;
s!==null;
)Jg(s,n),s=s.sibling}
function Jg(n,s){
var l=n.alternate,d=n.flags;
switch(n.tag){
case 0:case 11:case 14:case 15:if(dr(s,n),Er(n),d&4){
try{
Ys(3,n,n.return),Fa(3,n)}
catch(ie){
nt(n,n.return,ie)}
try{
Ys(5,n,n.return)}
catch(ie){
nt(n,n.return,ie)}
}
break;
case 1:dr(s,n),Er(n),d&512&&l!==null&&$i(l,l.return);
break;
case 5:if(dr(s,n),Er(n),d&512&&l!==null&&$i(l,l.return),n.flags&32){
var p=n.stateNode;
try{
ms(p,"")}
catch(ie){
nt(n,n.return,ie)}
}
if(d&4&&(p=n.stateNode,p!=null)){
var v=n.memoizedProps,_=l!==null?l.memoizedProps:v,k=n.type,T=n.updateQueue;
if(n.updateQueue=null,T!==null)try{
k==="input"&&v.type==="radio"&&v.name!=null&&gs(p,v),pu(k,_);
var L=pu(k,v);
for(_=0;
_<T.length;
_+=2){
var U=T[_],B=T[_+1];
U==="style"?Rh(p,B):U==="dangerouslySetInnerHTML"?Ph(p,B):U==="children"?ms(p,B):S(p,U,B,L)}
switch(k){
case"input":Rn(p,v);
break;
case"textarea":Th(p,v);
break;
case"select":var M=p._wrapperState.wasMultiple;
p._wrapperState.wasMultiple=!!v.multiple;
var Z=v.value;
Z!=null?hi(p,!!v.multiple,Z,!1):M!==!!v.multiple&&(v.defaultValue!=null?hi(p,!!v.multiple,v.defaultValue,!0):hi(p,!!v.multiple,v.multiple?[]:"",!1))}
p[Fs]=v}
catch(ie){
nt(n,n.return,ie)}
}
break;
case 6:if(dr(s,n),Er(n),d&4){
if(n.stateNode===null)throw Error(t(162));
p=n.stateNode,v=n.memoizedProps;
try{
p.nodeValue=v}
catch(ie){
nt(n,n.return,ie)}
}
break;
case 3:if(dr(s,n),Er(n),d&4&&l!==null&&l.memoizedState.isDehydrated)try{
Cs(s.containerInfo)}
catch(ie){
nt(n,n.return,ie)}
break;
case 4:dr(s,n),Er(n);
break;
case 13:dr(s,n),Er(n),p=n.child,p.flags&8192&&(v=p.memoizedState!==null,p.stateNode.isHidden=v,!v||p.alternate!==null&&p.alternate.memoizedState!==null||(Uc=it())),d&4&&Kg(n);
break;
case 22:if(U=l!==null&&l.memoizedState!==null,n.mode&1?(St=(L=St)||U,dr(s,n),St=L):dr(s,n),Er(n),d&8192){
if(L=n.memoizedState!==null,(n.stateNode.isHidden=L)&&!U&&(n.mode&1)!==0)for(te=n,U=n.child;
U!==null;
){
for(B=te=U;
te!==null;
){
switch(M=te,Z=M.child,M.tag){
case 0:case 11:case 14:case 15:Ys(4,M,M.return);
break;
case 1:$i(M,M.return);
var ne=M.stateNode;
if(typeof ne.componentWillUnmount=="function"){
d=M,l=M.return;
try{
s=d,ne.props=s.memoizedProps,ne.state=s.memoizedState,ne.componentWillUnmount()}
catch(ie){
nt(d,l,ie)}
}
break;
case 5:$i(M,M.return);
break;
case 22:if(M.memoizedState!==null){
Xg(B);
continue}
}
Z!==null?(Z.return=M,te=Z):Xg(B)}
U=U.sibling}
e:for(U=null,B=n;
;
){
if(B.tag===5){
if(U===null){
U=B;
try{
p=B.stateNode,L?(v=p.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(k=B.stateNode,T=B.memoizedProps.style,_=T!=null&&T.hasOwnProperty("display")?T.display:null,k.style.display=Oh("display",_))}
catch(ie){
nt(n,n.return,ie)}
}
}
else if(B.tag===6){
if(U===null)try{
B.stateNode.nodeValue=L?"":B.memoizedProps}
catch(ie){
nt(n,n.return,ie)}
}
else if((B.tag!==22&&B.tag!==23||B.memoizedState===null||B===n)&&B.child!==null){
B.child.return=B,B=B.child;
continue}
if(B===n)break e;
for(;
B.sibling===null;
){
if(B.return===null||B.return===n)break e;
U===B&&(U=null),B=B.return}
U===B&&(U=null),B.sibling.return=B.return,B=B.sibling}
}
break;
case 19:dr(s,n),Er(n),d&4&&Kg(n);
break;
case 21:break;
default:dr(s,n),Er(n)}
}
function Er(n){
var s=n.flags;
if(s&2){
try{
e:{
for(var l=n.return;
l!==null;
){
if(Vg(l)){
var d=l;
break e}
l=l.return}
throw Error(t(160))}
switch(d.tag){
case 5:var p=d.stateNode;
d.flags&32&&(ms(p,""),d.flags&=-33);
var v=Wg(n);
Nc(n,v,p);
break;
case 3:case 4:var _=d.stateNode.containerInfo,k=Wg(n);
Dc(n,k,_);
break;
default:throw Error(t(161))}
}
catch(T){
nt(n,n.return,T)}
n.flags&=-3}
s&4096&&(n.flags&=-4097)}
function Eb(n,s,l){
te=n,Yg(n)}
function Yg(n,s,l){
for(var d=(n.mode&1)!==0;
te!==null;
){
var p=te,v=p.child;
if(p.tag===22&&d){
var _=p.memoizedState!==null||Ma;
if(!_){
var k=p.alternate,T=k!==null&&k.memoizedState!==null||St;
k=Ma;
var L=St;
if(Ma=_,(St=T)&&!L)for(te=p;
te!==null;
)_=te,T=_.child,_.tag===22&&_.memoizedState!==null?Zg(p):T!==null?(T.return=_,te=T):Zg(p);
for(;
v!==null;
)te=v,Yg(v),v=v.sibling;
te=p,Ma=k,St=L}
Qg(n)}
else(p.subtreeFlags&8772)!==0&&v!==null?(v.return=p,te=v):Qg(n)}
}
function Qg(n){
for(;
te!==null;
){
var s=te;
if((s.flags&8772)!==0){
var l=s.alternate;
try{
if((s.flags&8772)!==0)switch(s.tag){
case 0:case 11:case 15:St||Fa(5,s);
break;
case 1:var d=s.stateNode;
if(s.flags&4&&!St)if(l===null)d.componentDidMount();
else{
var p=s.elementType===s.type?l.memoizedProps:ur(s.type,l.memoizedProps);
d.componentDidUpdate(p,l.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}
var v=s.updateQueue;
v!==null&&Xp(s,v,d);
break;
case 3:var _=s.updateQueue;
if(_!==null){
if(l=null,s.child!==null)switch(s.child.tag){
case 5:l=s.child.stateNode;
break;
case 1:l=s.child.stateNode}
Xp(s,_,l)}
break;
case 5:var k=s.stateNode;
if(l===null&&s.flags&4){
l=k;
var T=s.memoizedProps;
switch(s.type){
case"button":case"input":case"select":case"textarea":T.autoFocus&&l.focus();
break;
case"img":T.src&&(l.src=T.src)}
}
break;
case 6:break;
case 4:break;
case 12:break;
case 13:if(s.memoizedState===null){
var L=s.alternate;
if(L!==null){
var U=L.memoizedState;
if(U!==null){
var B=U.dehydrated;
B!==null&&Cs(B)}
}
}
break;
case 19:case 17:case 21:case 22:case 23:case 25:break;
default:throw Error(t(163))}
St||s.flags&512&&Lc(s)}
catch(M){
nt(s,s.return,M)}
}
if(s===n){
te=null;
break}
if(l=s.sibling,l!==null){
l.return=s.return,te=l;
break}
te=s.return}
}
function Xg(n){
for(;
te!==null;
){
var s=te;
if(s===n){
te=null;
break}
var l=s.sibling;
if(l!==null){
l.return=s.return,te=l;
break}
te=s.return}
}
function Zg(n){
for(;
te!==null;
){
var s=te;
try{
switch(s.tag){
case 0:case 11:case 15:var l=s.return;
try{
Fa(4,s)}
catch(T){
nt(s,l,T)}
break;
case 1:var d=s.stateNode;
if(typeof d.componentDidMount=="function"){
var p=s.return;
try{
d.componentDidMount()}
catch(T){
nt(s,p,T)}
}
var v=s.return;
try{
Lc(s)}
catch(T){
nt(s,v,T)}
break;
case 5:var _=s.return;
try{
Lc(s)}
catch(T){
nt(s,_,T)}
}
}
catch(T){
nt(s,s.return,T)}
if(s===n){
te=null;
break}
var k=s.sibling;
if(k!==null){
k.return=s.return,te=k;
break}
te=s.return}
}
var kb=Math.ceil,Ua=$.ReactCurrentDispatcher,Mc=$.ReactCurrentOwner,tr=$.ReactCurrentBatchConfig,Se=0,gt=null,at=null,yt=0,Wt=0,Li=sn(0),dt=0,Qs=null,Un=0,Ba=0,Fc=0,Xs=null,Dt=null,Uc=0,Di=1/0,Fr=null,za=!1,Bc=null,dn=null,Ha=!1,fn=null,qa=0,Zs=0,zc=null,Va=-1,Wa=0;
function Ot(){
return(Se&6)!==0?it():Va!==-1?Va:Va=it()}
function hn(n){
return(n.mode&1)===0?1:(Se&2)!==0&&yt!==0?yt&-yt:ab.transition!==null?(Wa===0&&(Wa=Wh()),Wa):(n=Ie,n!==0||(n=window.event,n=n===void 0?16:tp(n.type)),n)}
function fr(n,s,l,d){
if(50<Zs)throw Zs=0,zc=null,Error(t(185));
Es(n,l,d),((Se&2)===0||n!==gt)&&(n===gt&&((Se&2)===0&&(Ba|=l),dt===4&&pn(n,yt)),Nt(n,d),l===1&&Se===0&&(s.mode&1)===0&&(Di=it()+500,wa&&an()))}
function Nt(n,s){
var l=n.callbackNode;
aA(n,s);
var d=ta(n,n===gt?yt:0);
if(d===0)l!==null&&Hh(l),n.callbackNode=null,n.callbackPriority=0;
else if(s=d&-d,n.callbackPriority!==s){
if(l!=null&&Hh(l),s===1)n.tag===0?ob(tv.bind(null,n)):Up(tv.bind(null,n)),rb(function(){
(Se&6)===0&&an()}
),l=null;
else{
switch(Gh(d)){
case 1:l=Au;
break;
case 4:l=qh;
break;
case 16:l=Qo;
break;
case 536870912:l=Vh;
break;
default:l=Qo}
l=uv(l,ev.bind(null,n))}
n.callbackPriority=s,n.callbackNode=l}
}
function ev(n,s){
if(Va=-1,Wa=0,(Se&6)!==0)throw Error(t(327));
var l=n.callbackNode;
if(Ni()&&n.callbackNode!==l)return null;
var d=ta(n,n===gt?yt:0);
if(d===0)return null;
if((d&30)!==0||(d&n.expiredLanes)!==0||s)s=Ga(n,d);
else{
s=d;
var p=Se;
Se|=2;
var v=nv();
(gt!==n||yt!==s)&&(Fr=null,Di=it()+500,zn(n,s));
do try{
xb();
break}
catch(k){
rv(n,k)}
while(!0);
oc(),Ua.current=v,Se=p,at!==null?s=0:(gt=null,yt=0,s=dt)}
if(s!==0){
if(s===2&&(p=bu(n),p!==0&&(d=p,s=Hc(n,p))),s===1)throw l=Qs,zn(n,0),pn(n,d),Nt(n,it()),l;
if(s===6)pn(n,d);
else{
if(p=n.current.alternate,(d&30)===0&&!Sb(p)&&(s=Ga(n,d),s===2&&(v=bu(n),v!==0&&(d=v,s=Hc(n,v))),s===1))throw l=Qs,zn(n,0),pn(n,d),Nt(n,it()),l;
switch(n.finishedWork=p,n.finishedLanes=d,s){
case 0:case 1:throw Error(t(345));
case 2:Hn(n,Dt,Fr);
break;
case 3:if(pn(n,d),(d&130023424)===d&&(s=Uc+500-it(),10<s)){
if(ta(n,0)!==0)break;
if(p=n.suspendedLanes,(p&d)!==d){
Ot(),n.pingedLanes|=n.suspendedLanes&p;
break}
n.timeoutHandle=Ju(Hn.bind(null,n,Dt,Fr),s);
break}
Hn(n,Dt,Fr);
break;
case 4:if(pn(n,d),(d&4194240)===d)break;
for(s=n.eventTimes,p=-1;
0<d;
){
var _=31-or(d);
v=1<<_,_=s[_],_>p&&(p=_),d&=~v}
if(d=p,d=it()-d,d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3e3>d?3e3:4320>d?4320:1960*kb(d/1960))-d,10<d){
n.timeoutHandle=Ju(Hn.bind(null,n,Dt,Fr),d);
break}
Hn(n,Dt,Fr);
break;
case 5:Hn(n,Dt,Fr);
break;
default:throw Error(t(329))}
}
}
return Nt(n,it()),n.callbackNode===l?ev.bind(null,n):null}
function Hc(n,s){
var l=Xs;
return n.current.memoizedState.isDehydrated&&(zn(n,s).flags|=256),n=Ga(n,s),n!==2&&(s=Dt,Dt=l,s!==null&&qc(s)),n}
function qc(n){
Dt===null?Dt=n:Dt.push.apply(Dt,n)}
function Sb(n){
for(var s=n;
;
){
if(s.flags&16384){
var l=s.updateQueue;
if(l!==null&&(l=l.stores,l!==null))for(var d=0;
d<l.length;
d++){
var p=l[d],v=p.getSnapshot;
p=p.value;
try{
if(!ar(v(),p))return!1}
catch{
return!1}
}
}
if(l=s.child,s.subtreeFlags&16384&&l!==null)l.return=s,s=l;
else{
if(s===n)break;
for(;
s.sibling===null;
){
if(s.return===null||s.return===n)return!0;
s=s.return}
s.sibling.return=s.return,s=s.sibling}
}
return!0}
function pn(n,s){
for(s&=~Fc,s&=~Ba,n.suspendedLanes|=s,n.pingedLanes&=~s,n=n.expirationTimes;
0<s;
){
var l=31-or(s),d=1<<l;
n[l]=-1,s&=~d}
}
function tv(n){
if((Se&6)!==0)throw Error(t(327));
Ni();
var s=ta(n,0);
if((s&1)===0)return Nt(n,it()),null;
var l=Ga(n,s);
if(n.tag!==0&&l===2){
var d=bu(n);
d!==0&&(s=d,l=Hc(n,d))}
if(l===1)throw l=Qs,zn(n,0),pn(n,s),Nt(n,it()),l;
if(l===6)throw Error(t(345));
return n.finishedWork=n.current.alternate,n.finishedLanes=s,Hn(n,Dt,Fr),Nt(n,it()),null}
function Vc(n,s){
var l=Se;
Se|=1;
try{
return n(s)}
finally{
Se=l,Se===0&&(Di=it()+500,wa&&an())}
}
function Bn(n){
fn!==null&&fn.tag===0&&(Se&6)===0&&Ni();
var s=Se;
Se|=1;
var l=tr.transition,d=Ie;
try{
if(tr.transition=null,Ie=1,n)return n()}
finally{
Ie=d,tr.transition=l,Se=s,(Se&6)===0&&an()}
}
function Wc(){
Wt=Li.current,He(Li)}
function zn(n,s){
n.finishedWork=null,n.finishedLanes=0;
var l=n.timeoutHandle;
if(l!==-1&&(n.timeoutHandle=-1,tb(l)),at!==null)for(l=at.return;
l!==null;
){
var d=l;
switch(tc(d),d.tag){
case 1:d=d.type.childContextTypes,d!=null&&_a();
break;
case 3:Ii(),He(jt),He(bt),pc();
break;
case 5:fc(d);
break;
case 4:Ii();
break;
case 13:He(Qe);
break;
case 19:He(Qe);
break;
case 10:ac(d.type._context);
break;
case 22:case 23:Wc()}
l=l.return}
if(gt=n,at=n=gn(n.current,null),yt=Wt=s,dt=0,Qs=null,Fc=Ba=Un=0,Dt=Xs=null,Nn!==null){
for(s=0;
s<Nn.length;
s++)if(l=Nn[s],d=l.interleaved,d!==null){
l.interleaved=null;
var p=d.next,v=l.pending;
if(v!==null){
var _=v.next;
v.next=p,d.next=_}
l.pending=d}
Nn=null}
return n}
function rv(n,s){
do{
var l=at;
try{
if(oc(),Oa.current=$a,Ra){
for(var d=Xe.memoizedState;
d!==null;
){
var p=d.queue;
p!==null&&(p.pending=null),d=d.next}
Ra=!1}
if(Fn=0,pt=ct=Xe=null,Vs=!1,Ws=0,Mc.current=null,l===null||l.return===null){
dt=1,Qs=s,at=null;
break}
e:{
var v=n,_=l.return,k=l,T=s;
if(s=yt,k.flags|=32768,T!==null&&typeof T=="object"&&typeof T.then=="function"){
var L=T,U=k,B=U.tag;
if((U.mode&1)===0&&(B===0||B===11||B===15)){
var M=U.alternate;
M?(U.updateQueue=M.updateQueue,U.memoizedState=M.memoizedState,U.lanes=M.lanes):(U.updateQueue=null,U.memoizedState=null)}
var Z=xg(_);
if(Z!==null){
Z.flags&=-257,Cg(Z,_,k,v,s),Z.mode&1&&Tg(v,L,s),s=Z,T=L;
var ne=s.updateQueue;
if(ne===null){
var ie=new Set;
ie.add(T),s.updateQueue=ie}
else ne.add(T);
break e}
else{
if((s&1)===0){
Tg(v,L,s),Gc();
break e}
T=Error(t(426))}
}
else if(Ye&&k.mode&1){
var st=xg(_);
if(st!==null){
(st.flags&65536)===0&&(st.flags|=256),Cg(st,_,k,v,s),ic(ji(T,k));
break e}
}
v=T=ji(T,k),dt!==4&&(dt=2),Xs===null?Xs=[v]:Xs.push(v),v=_;
do{
switch(v.tag){
case 3:v.flags|=65536,s&=-s,v.lanes|=s;
var I=kg(v,T,s);
Qp(v,I);
break e;
case 1:k=T;
var O=v.type,j=v.stateNode;
if((v.flags&128)===0&&(typeof O.getDerivedStateFromError=="function"||j!==null&&typeof j.componentDidCatch=="function"&&(dn===null||!dn.has(j)))){
v.flags|=65536,s&=-s,v.lanes|=s;
var q=Sg(v,k,s);
Qp(v,q);
break e}
}
v=v.return}
while(v!==null)}
sv(l)}
catch(ae){
s=ae,at===l&&l!==null&&(at=l=l.return);
continue}
break}
while(!0)}
function nv(){
var n=Ua.current;
return Ua.current=$a,n===null?$a:n}
function Gc(){
(dt===0||dt===3||dt===2)&&(dt=4),gt===null||(Un&268435455)===0&&(Ba&268435455)===0||pn(gt,yt)}
function Ga(n,s){
var l=Se;
Se|=2;
var d=nv();
(gt!==n||yt!==s)&&(Fr=null,zn(n,s));
do try{
Tb();
break}
catch(p){
rv(n,p)}
while(!0);
if(oc(),Se=l,Ua.current=d,at!==null)throw Error(t(261));
return gt=null,yt=0,dt}
function Tb(){
for(;
at!==null;
)iv(at)}
function xb(){
for(;
at!==null&&!Xw();
)iv(at)}
function iv(n){
var s=lv(n.alternate,n,Wt);
n.memoizedProps=n.pendingProps,s===null?sv(n):at=s,Mc.current=null}
function sv(n){
var s=n;
do{
var l=s.alternate;
if(n=s.return,(s.flags&32768)===0){
if(l=yb(l,s,Wt),l!==null){
at=l;
return}
}
else{
if(l=wb(l,s),l!==null){
l.flags&=32767,at=l;
return}
if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;
else{
dt=6,at=null;
return}
}
if(s=s.sibling,s!==null){
at=s;
return}
at=s=n}
while(s!==null);
dt===0&&(dt=5)}
function Hn(n,s,l){
var d=Ie,p=tr.transition;
try{
tr.transition=null,Ie=1,Cb(n,s,l,d)}
finally{
tr.transition=p,Ie=d}
return null}
function Cb(n,s,l,d){
do Ni();
while(fn!==null);
if((Se&6)!==0)throw Error(t(327));
l=n.finishedWork;
var p=n.finishedLanes;
if(l===null)return null;
if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));
n.callbackNode=null,n.callbackPriority=0;
var v=l.lanes|l.childLanes;
if(lA(n,v),n===gt&&(at=gt=null,yt=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||Ha||(Ha=!0,uv(Qo,function(){
return Ni(),null}
)),v=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||v){
v=tr.transition,tr.transition=null;
var _=Ie;
Ie=1;
var k=Se;
Se|=4,Mc.current=null,bb(n,l),Jg(l,n),KA(Gu),ia=!!Wu,Gu=Wu=null,n.current=l,Eb(l),Zw(),Se=k,Ie=_,tr.transition=v}
else n.current=l;
if(Ha&&(Ha=!1,fn=n,qa=p),v=n.pendingLanes,v===0&&(dn=null),rA(l.stateNode),Nt(n,it()),s!==null)for(d=n.onRecoverableError,l=0;
l<s.length;
l++)p=s[l],d(p.value,{
componentStack:p.stack,digest:p.digest}
);
if(za)throw za=!1,n=Bc,Bc=null,n;
return(qa&1)!==0&&n.tag!==0&&Ni(),v=n.pendingLanes,(v&1)!==0?n===zc?Zs++:(Zs=0,zc=n):Zs=0,an(),null}
function Ni(){
if(fn!==null){
var n=Gh(qa),s=tr.transition,l=Ie;
try{
if(tr.transition=null,Ie=16>n?16:n,fn===null)var d=!1;
else{
if(n=fn,fn=null,qa=0,(Se&6)!==0)throw Error(t(331));
var p=Se;
for(Se|=4,te=n.current;
te!==null;
){
var v=te,_=v.child;
if((te.flags&16)!==0){
var k=v.deletions;
if(k!==null){
for(var T=0;
T<k.length;
T++){
var L=k[T];
for(te=L;
te!==null;
){
var U=te;
switch(U.tag){
case 0:case 11:case 15:Ys(8,U,v)}
var B=U.child;
if(B!==null)B.return=U,te=B;
else for(;
te!==null;
){
U=te;
var M=U.sibling,Z=U.return;
if(qg(U),U===L){
te=null;
break}
if(M!==null){
M.return=Z,te=M;
break}
te=Z}
}
}
var ne=v.alternate;
if(ne!==null){
var ie=ne.child;
if(ie!==null){
ne.child=null;
do{
var st=ie.sibling;
ie.sibling=null,ie=st}
while(ie!==null)}
}
te=v}
}
if((v.subtreeFlags&2064)!==0&&_!==null)_.return=v,te=_;
else e:for(;
te!==null;
){
if(v=te,(v.flags&2048)!==0)switch(v.tag){
case 0:case 11:case 15:Ys(9,v,v.return)}
var I=v.sibling;
if(I!==null){
I.return=v.return,te=I;
break e}
te=v.return}
}
var O=n.current;
for(te=O;
te!==null;
){
_=te;
var j=_.child;
if((_.subtreeFlags&2064)!==0&&j!==null)j.return=_,te=j;
else e:for(_=O;
te!==null;
){
if(k=te,(k.flags&2048)!==0)try{
switch(k.tag){
case 0:case 11:case 15:Fa(9,k)}
}
catch(ae){
nt(k,k.return,ae)}
if(k===_){
te=null;
break e}
var q=k.sibling;
if(q!==null){
q.return=k.return,te=q;
break e}
te=k.return}
}
if(Se=p,an(),yr&&typeof yr.onPostCommitFiberRoot=="function")try{
yr.onPostCommitFiberRoot(Xo,n)}
catch{
}
d=!0}
return d}
finally{
Ie=l,tr.transition=s}
}
return!1}
function ov(n,s,l){
s=ji(l,s),s=kg(n,s,1),n=un(n,s,1),s=Ot(),n!==null&&(Es(n,1,s),Nt(n,s))}
function nt(n,s,l){
if(n.tag===3)ov(n,n,l);
else for(;
s!==null;
){
if(s.tag===3){
ov(s,n,l);
break}
else if(s.tag===1){
var d=s.stateNode;
if(typeof s.type.getDerivedStateFromError=="function"||typeof d.componentDidCatch=="function"&&(dn===null||!dn.has(d))){
n=ji(l,n),n=Sg(s,n,1),s=un(s,n,1),n=Ot(),s!==null&&(Es(s,1,n),Nt(s,n));
break}
}
s=s.return}
}
function Pb(n,s,l){
var d=n.pingCache;
d!==null&&d.delete(s),s=Ot(),n.pingedLanes|=n.suspendedLanes&l,gt===n&&(yt&l)===l&&(dt===4||dt===3&&(yt&130023424)===yt&&500>it()-Uc?zn(n,0):Fc|=l),Nt(n,s)}
function av(n,s){
s===0&&((n.mode&1)===0?s=1:(s=ea,ea<<=1,(ea&130023424)===0&&(ea=4194304)));
var l=Ot();
n=Dr(n,s),n!==null&&(Es(n,s,l),Nt(n,l))}
function Ob(n){
var s=n.memoizedState,l=0;
s!==null&&(l=s.retryLane),av(n,l)}
function Rb(n,s){
var l=0;
switch(n.tag){
case 13:var d=n.stateNode,p=n.memoizedState;
p!==null&&(l=p.retryLane);
break;
case 19:d=n.stateNode;
break;
default:throw Error(t(314))}
d!==null&&d.delete(s),av(n,l)}
var lv;
lv=function(n,s,l){
if(n!==null)if(n.memoizedProps!==s.pendingProps||jt.current)Lt=!0;
else{
if((n.lanes&l)===0&&(s.flags&128)===0)return Lt=!1,_b(n,s,l);
Lt=(n.flags&131072)!==0}
else Lt=!1,Ye&&(s.flags&1048576)!==0&&Bp(s,ba,s.index);
switch(s.lanes=0,s.tag){
case 2:var d=s.type;
Na(n,s),n=s.pendingProps;
var p=Si(s,bt.current);
Ri(s,l),p=mc(null,s,d,n,p,l);
var v=_c();
return s.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,$t(d)?(v=!0,ya(s)):v=!1,s.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,cc(s),p.updater=La,s.stateNode=p,p._reactInternals=s,kc(s,d,n,l),s=Cc(null,s,d,!0,v,l)):(s.tag=0,Ye&&v&&ec(s),Pt(null,s,p,l),s=s.child),s;
case 16:d=s.elementType;
e:{
switch(Na(n,s),n=s.pendingProps,p=d._init,d=p(d._payload),s.type=d,p=s.tag=jb(d),n=ur(d,n),p){
case 0:s=xc(null,s,d,n,l);
break e;
case 1:s=$g(null,s,d,n,l);
break e;
case 11:s=Pg(null,s,d,n,l);
break e;
case 14:s=Og(null,s,d,ur(d.type,n),l);
break e}
throw Error(t(306,d,""))}
return s;
case 0:return d=s.type,p=s.pendingProps,p=s.elementType===d?p:ur(d,p),xc(n,s,d,p,l);
case 1:return d=s.type,p=s.pendingProps,p=s.elementType===d?p:ur(d,p),$g(n,s,d,p,l);
case 3:e:{
if(Lg(s),n===null)throw Error(t(387));
d=s.pendingProps,v=s.memoizedState,p=v.element,Yp(n,s),Ca(s,d,null,l);
var _=s.memoizedState;
if(d=_.element,v.isDehydrated)if(v={
element:d,isDehydrated:!1,cache:_.cache,pendingSuspenseBoundaries:_.pendingSuspenseBoundaries,transitions:_.transitions}
,s.updateQueue.baseState=v,s.memoizedState=v,s.flags&256){
p=ji(Error(t(423)),s),s=Dg(n,s,d,l,p);
break e}
else if(d!==p){
p=ji(Error(t(424)),s),s=Dg(n,s,d,l,p);
break e}
else for(Vt=nn(s.stateNode.containerInfo.firstChild),qt=s,Ye=!0,lr=null,l=Kp(s,null,d,l),s.child=l;
l;
)l.flags=l.flags&-3|4096,l=l.sibling;
else{
if(Ci(),d===p){
s=Mr(n,s,l);
break e}
Pt(n,s,d,l)}
s=s.child}
return s;
case 5:return Zp(s),n===null&&nc(s),d=s.type,p=s.pendingProps,v=n!==null?n.memoizedProps:null,_=p.children,Ku(d,p)?_=null:v!==null&&Ku(d,v)&&(s.flags|=32),jg(n,s),Pt(n,s,_,l),s.child;
case 6:return n===null&&nc(s),null;
case 13:return Ng(n,s,l);
case 4:return dc(s,s.stateNode.containerInfo),d=s.pendingProps,n===null?s.child=Pi(s,null,d,l):Pt(n,s,d,l),s.child;
case 11:return d=s.type,p=s.pendingProps,p=s.elementType===d?p:ur(d,p),Pg(n,s,d,p,l);
case 7:return Pt(n,s,s.pendingProps,l),s.child;
case 8:return Pt(n,s,s.pendingProps.children,l),s.child;
case 12:return Pt(n,s,s.pendingProps.children,l),s.child;
case 10:e:{
if(d=s.type._context,p=s.pendingProps,v=s.memoizedProps,_=p.value,Me(Sa,d._currentValue),d._currentValue=_,v!==null)if(ar(v.value,_)){
if(v.children===p.children&&!jt.current){
s=Mr(n,s,l);
break e}
}
else for(v=s.child,v!==null&&(v.return=s);
v!==null;
){
var k=v.dependencies;
if(k!==null){
_=v.child;
for(var T=k.firstContext;
T!==null;
){
if(T.context===d){
if(v.tag===1){
T=Nr(-1,l&-l),T.tag=2;
var L=v.updateQueue;
if(L!==null){
L=L.shared;
var U=L.pending;
U===null?T.next=T:(T.next=U.next,U.next=T),L.pending=T}
}
v.lanes|=l,T=v.alternate,T!==null&&(T.lanes|=l),lc(v.return,l,s),k.lanes|=l;
break}
T=T.next}
}
else if(v.tag===10)_=v.type===s.type?null:v.child;
else if(v.tag===18){
if(_=v.return,_===null)throw Error(t(341));
_.lanes|=l,k=_.alternate,k!==null&&(k.lanes|=l),lc(_,l,s),_=v.sibling}
else _=v.child;
if(_!==null)_.return=v;
else for(_=v;
_!==null;
){
if(_===s){
_=null;
break}
if(v=_.sibling,v!==null){
v.return=_.return,_=v;
break}
_=_.return}
v=_}
Pt(n,s,p.children,l),s=s.child}
return s;
case 9:return p=s.type,d=s.pendingProps.children,Ri(s,l),p=Zt(p),d=d(p),s.flags|=1,Pt(n,s,d,l),s.child;
case 14:return d=s.type,p=ur(d,s.pendingProps),p=ur(d.type,p),Og(n,s,d,p,l);
case 15:return Rg(n,s,s.type,s.pendingProps,l);
case 17:return d=s.type,p=s.pendingProps,p=s.elementType===d?p:ur(d,p),Na(n,s),s.tag=1,$t(d)?(n=!0,ya(s)):n=!1,Ri(s,l),bg(s,d,p),kc(s,d,p,l),Cc(null,s,d,!0,n,l);
case 19:return Fg(n,s,l);
case 22:return Ig(n,s,l)}
throw Error(t(156,s.tag))}
;
function uv(n,s){
return zh(n,s)}
function Ib(n,s,l,d){
this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=d,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}
function rr(n,s,l,d){
return new Ib(n,s,l,d)}
function Kc(n){
return n=n.prototype,!(!n||!n.isReactComponent)}
function jb(n){
if(typeof n=="function")return Kc(n)?1:0;
if(n!=null){
if(n=n.$$typeof,n===Pe)return 11;
if(n===Ke)return 14}
return 2}
function gn(n,s){
var l=n.alternate;
return l===null?(l=rr(n.tag,s,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=s,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,s=n.dependencies,l.dependencies=s===null?null:{
lanes:s.lanes,firstContext:s.firstContext}
,l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}
function Ka(n,s,l,d,p,v){
var _=2;
if(d=n,typeof n=="function")Kc(n)&&(_=1);
else if(typeof n=="string")_=5;
else e:switch(n){
case V:return qn(l.children,p,v,s);
case G:_=8,p|=8;
break;
case le:return n=rr(12,l,s,p|2),n.elementType=le,n.lanes=v,n;
case je:return n=rr(13,l,s,p),n.elementType=je,n.lanes=v,n;
case Ge:return n=rr(19,l,s,p),n.elementType=Ge,n.lanes=v,n;
case ke:return Ja(l,p,v,s);
default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){
case _e:_=10;
break e;
case xe:_=9;
break e;
case Pe:_=11;
break e;
case Ke:_=14;
break e;
case Je:_=16,d=null;
break e}
throw Error(t(130,n==null?n:typeof n,""))}
return s=rr(_,l,s,p),s.elementType=n,s.type=d,s.lanes=v,s}
function qn(n,s,l,d){
return n=rr(7,n,d,s),n.lanes=l,n}
function Ja(n,s,l,d){
return n=rr(22,n,d,s),n.elementType=ke,n.lanes=l,n.stateNode={
isHidden:!1}
,n}
function Jc(n,s,l){
return n=rr(6,n,null,s),n.lanes=l,n}
function Yc(n,s,l){
return s=rr(4,n.children!==null?n.children:[],n.key,s),s.lanes=l,s.stateNode={
containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation}
,s}
function $b(n,s,l,d,p){
this.tag=s,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Eu(0),this.expirationTimes=Eu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Eu(0),this.identifierPrefix=d,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}
function Qc(n,s,l,d,p,v,_,k,T){
return n=new $b(n,s,l,k,T),s===1?(s=1,v===!0&&(s|=8)):s=0,v=rr(3,null,null,s),n.current=v,v.stateNode=n,v.memoizedState={
element:d,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null}
,cc(v),n}
function Lb(n,s,l){
var d=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;
return{
$$typeof:H,key:d==null?null:""+d,children:n,containerInfo:s,implementation:l}
}
function cv(n){
if(!n)return on;
n=n._reactInternals;
e:{
if(In(n)!==n||n.tag!==1)throw Error(t(170));
var s=n;
do{
switch(s.tag){
case 3:s=s.stateNode.context;
break e;
case 1:if($t(s.type)){
s=s.stateNode.__reactInternalMemoizedMergedChildContext;
break e}
}
s=s.return}
while(s!==null);
throw Error(t(171))}
if(n.tag===1){
var l=n.type;
if($t(l))return Mp(n,l,s)}
return s}
function dv(n,s,l,d,p,v,_,k,T){
return n=Qc(l,d,!0,n,p,v,_,k,T),n.context=cv(null),l=n.current,d=Ot(),p=hn(l),v=Nr(d,p),v.callback=s??null,un(l,v,p),n.current.lanes=p,Es(n,p,d),Nt(n,d),n}
function Ya(n,s,l,d){
var p=s.current,v=Ot(),_=hn(p);
return l=cv(l),s.context===null?s.context=l:s.pendingContext=l,s=Nr(v,_),s.payload={
element:n}
,d=d===void 0?null:d,d!==null&&(s.callback=d),n=un(p,s,_),n!==null&&(fr(n,p,_,v),xa(n,p,_)),_}
function Qa(n){
if(n=n.current,!n.child)return null;
switch(n.child.tag){
case 5:return n.child.stateNode;
default:return n.child.stateNode}
}
function fv(n,s){
if(n=n.memoizedState,n!==null&&n.dehydrated!==null){
var l=n.retryLane;
n.retryLane=l!==0&&l<s?l:s}
}
function Xc(n,s){
fv(n,s),(n=n.alternate)&&fv(n,s)}
function Db(){
return null}
var hv=typeof reportError=="function"?reportError:function(n){
console.error(n)}
;
function Zc(n){
this._internalRoot=n}
Xa.prototype.render=Zc.prototype.render=function(n){
var s=this._internalRoot;
if(s===null)throw Error(t(409));
Ya(n,s,null,null)}
,Xa.prototype.unmount=Zc.prototype.unmount=function(){
var n=this._internalRoot;
if(n!==null){
this._internalRoot=null;
var s=n.containerInfo;
Bn(function(){
Ya(null,n,null,null)}
),s[Ir]=null}
}
;
function Xa(n){
this._internalRoot=n}
Xa.prototype.unstable_scheduleHydration=function(n){
if(n){
var s=Yh();
n={
blockedOn:null,target:n,priority:s}
;
for(var l=0;
l<en.length&&s!==0&&s<en[l].priority;
l++);
en.splice(l,0,n),l===0&&Zh(n)}
}
;
function ed(n){
return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}
function Za(n){
return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}
function pv(){
}
function Nb(n,s,l,d,p){
if(p){
if(typeof d=="function"){
var v=d;
d=function(){
var L=Qa(_);
v.call(L)}
}
var _=dv(s,d,n,0,null,!1,!1,"",pv);
return n._reactRootContainer=_,n[Ir]=_.current,Ns(n.nodeType===8?n.parentNode:n),Bn(),_}
for(;
p=n.lastChild;
)n.removeChild(p);
if(typeof d=="function"){
var k=d;
d=function(){
var L=Qa(T);
k.call(L)}
}
var T=Qc(n,0,!1,null,null,!1,!1,"",pv);
return n._reactRootContainer=T,n[Ir]=T.current,Ns(n.nodeType===8?n.parentNode:n),Bn(function(){
Ya(s,T,l,d)}
),T}
function el(n,s,l,d,p){
var v=l._reactRootContainer;
if(v){
var _=v;
if(typeof p=="function"){
var k=p;
p=function(){
var T=Qa(_);
k.call(T)}
}
Ya(s,_,n,p)}
else _=Nb(l,s,n,p,d);
return Qa(_)}
Kh=function(n){
switch(n.tag){
case 3:var s=n.stateNode;
if(s.current.memoizedState.isDehydrated){
var l=bs(s.pendingLanes);
l!==0&&(ku(s,l|1),Nt(s,it()),(Se&6)===0&&(Di=it()+500,an()))}
break;
case 13:Bn(function(){
var d=Dr(n,1);
if(d!==null){
var p=Ot();
fr(d,n,1,p)}
}
),Xc(n,1)}
}
,Su=function(n){
if(n.tag===13){
var s=Dr(n,134217728);
if(s!==null){
var l=Ot();
fr(s,n,134217728,l)}
Xc(n,134217728)}
}
,Jh=function(n){
if(n.tag===13){
var s=hn(n),l=Dr(n,s);
if(l!==null){
var d=Ot();
fr(l,n,s,d)}
Xc(n,s)}
}
,Yh=function(){
return Ie}
,Qh=function(n,s){
var l=Ie;
try{
return Ie=n,s()}
finally{
Ie=l}
}
,mu=function(n,s,l){
switch(s){
case"input":if(Rn(n,l),s=l.name,l.type==="radio"&&s!=null){
for(l=n;
l.parentNode;
)l=l.parentNode;
for(l=l.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;
s<l.length;
s++){
var d=l[s];
if(d!==n&&d.form===n.form){
var p=ma(d);
if(!p)throw Error(t(90));
hs(d),Rn(d,p)}
}
}
break;
case"textarea":Th(n,l);
break;
case"select":s=l.value,s!=null&&hi(n,!!l.multiple,s,!1)}
}
,Lh=Vc,Dh=Bn;
var Mb={
usingClientEntryPoint:!1,Events:[Us,Ei,ma,jh,$h,Vc]}
,eo={
findFiberByHostInstance:jn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"}
,Fb={
bundleType:eo.bundleType,version:eo.version,rendererPackageName:eo.rendererPackageName,rendererConfig:eo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:$.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){
return n=Uh(n),n===null?null:n.stateNode}
,findFiberByHostInstance:eo.findFiberByHostInstance||Db,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"}
;
if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){
var tl=__REACT_DEVTOOLS_GLOBAL_HOOK__;
if(!tl.isDisabled&&tl.supportsFiber)try{
Xo=tl.inject(Fb),yr=tl}
catch{
}
}
return Mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Mb,Mt.createPortal=function(n,s){
var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;
if(!ed(s))throw Error(t(200));
return Lb(n,s,null,l)}
,Mt.createRoot=function(n,s){
if(!ed(n))throw Error(t(299));
var l=!1,d="",p=hv;
return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(d=s.identifierPrefix),s.onRecoverableError!==void 0&&(p=s.onRecoverableError)),s=Qc(n,1,!1,null,null,l,!1,d,p),n[Ir]=s.current,Ns(n.nodeType===8?n.parentNode:n),new Zc(s)}
,Mt.findDOMNode=function(n){
if(n==null)return null;
if(n.nodeType===1)return n;
var s=n._reactInternals;
if(s===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));
return n=Uh(s),n=n===null?null:n.stateNode,n}
,Mt.flushSync=function(n){
return Bn(n)}
,Mt.hydrate=function(n,s,l){
if(!Za(s))throw Error(t(200));
return el(null,n,s,!0,l)}
,Mt.hydrateRoot=function(n,s,l){
if(!ed(n))throw Error(t(405));
var d=l!=null&&l.hydratedSources||null,p=!1,v="",_=hv;
if(l!=null&&(l.unstable_strictMode===!0&&(p=!0),l.identifierPrefix!==void 0&&(v=l.identifierPrefix),l.onRecoverableError!==void 0&&(_=l.onRecoverableError)),s=dv(s,null,n,1,l??null,p,!1,v,_),n[Ir]=s.current,Ns(n),d)for(n=0;
n<d.length;
n++)l=d[n],p=l._getVersion,p=p(l._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[l,p]:s.mutableSourceEagerHydrationData.push(l,p);
return new Xa(s)}
,Mt.render=function(n,s,l){
if(!Za(s))throw Error(t(200));
return el(null,n,s,!1,l)}
,Mt.unmountComponentAtNode=function(n){
if(!Za(n))throw Error(t(40));
return n._reactRootContainer?(Bn(function(){
el(null,null,n,!1,function(){
n._reactRootContainer=null,n[Ir]=null}
)}
),!0):!1}
,Mt.unstable_batchedUpdates=Vc,Mt.unstable_renderSubtreeIntoContainer=function(n,s,l,d){
if(!Za(l))throw Error(t(200));
if(n==null||n._reactInternals===void 0)throw Error(t(38));
return el(n,s,l,!1,d)}
,Mt.version="18.3.1-next-f1338f8080-20240426",Mt}
var bv;
function Jb(){
if(bv)return nd.exports;
bv=1;
function r(){
if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{
__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}
catch(e){
console.error(e)}
}
return r(),nd.exports=Kb(),nd.exports}
var Ev;
function Yb(){
if(Ev)return rl;
Ev=1;
var r=Jb();
return rl.createRoot=r.createRoot,rl.hydrateRoot=r.hydrateRoot,rl}
var Qb=Yb(),x=Jl();
const we=Mo(x);
var od={
exports:{
}
}
,ad={
}
;
/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kv;
function Xb(){
if(kv)return ad;
kv=1;
var r=Jl();
function e(f,h){
return f===h&&(f!==0||1/f===1/h)||f!==f&&h!==h}
var t=typeof Object.is=="function"?Object.is:e,i=r.useSyncExternalStore,o=r.useRef,a=r.useEffect,u=r.useMemo,c=r.useDebugValue;
return ad.useSyncExternalStoreWithSelector=function(f,h,g,m,y){
var w=o(null);
if(w.current===null){
var E={
hasValue:!1,value:null}
;
w.current=E}
else E=w.current;
w=u(function(){
function A(F){
if(!C){
if(C=!0,P=F,F=m(F),y!==void 0&&E.hasValue){
var H=E.value;
if(y(H,F))return S=H}
return S=F}
if(H=S,t(P,F))return H;
var V=m(F);
return y!==void 0&&y(H,V)?(P=F,H):(P=F,S=V)}
var C=!1,P,S,$=g===void 0?null:g;
return[function(){
return A(h())}
,$===null?void 0:function(){
return A($())}
]}
,[h,g,m,y]);
var b=i(f,w[0],w[1]);
return a(function(){
E.hasValue=!0,E.value=b}
,[b]),c(b),b}
,ad}
var Sv;
function Zb(){
return Sv||(Sv=1,od.exports=Xb()),od.exports}
var eE=Zb();
function tE(r){
r()}
function rE(){
let r=null,e=null;
return{
clear(){
r=null,e=null}
,notify(){
tE(()=>{
let t=r;
for(;
t;
)t.callback(),t=t.next}
)}
,get(){
const t=[];
let i=r;
for(;
i;
)t.push(i),i=i.next;
return t}
,subscribe(t){
let i=!0;
const o=e={
callback:t,next:null,prev:e}
;
return o.prev?o.prev.next=o:r=o,function(){
!i||r===null||(i=!1,o.next?o.next.prev=o.prev:e=o.prev,o.prev?o.prev.next=o.next:r=o.next)}
}
}
}
var Tv={
notify(){
}
,get:()=>[]}
;
function nE(r,e){
let t,i=Tv,o=0,a=!1;
function u(b){
g();
const A=i.subscribe(b);
let C=!1;
return()=>{
C||(C=!0,A(),m())}
}
function c(){
i.notify()}
function f(){
E.onStateChange&&E.onStateChange()}
function h(){
return a}
function g(){
o++,t||(t=r.subscribe(f),i=rE())}
function m(){
o--,t&&o===0&&(t(),t=void 0,i.clear(),i=Tv)}
function y(){
a||(a=!0,g())}
function w(){
a&&(a=!1,m())}
const E={
addNestedSub:u,notifyNestedSubs:c,handleChangeWrapper:f,isSubscribed:h,trySubscribe:y,tryUnsubscribe:w,getListeners:()=>i}
;
return E}
var iE=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",sE=iE(),oE=()=>typeof navigator<"u"&&navigator.product==="ReactNative",aE=oE(),lE=()=>sE||aE?x.useLayoutEffect:x.useEffect,uE=lE(),ld=Symbol.for("react-redux-context"),ud=typeof globalThis<"u"?globalThis:{
}
;
function cE(){
if(!x.createContext)return{
}
;
const r=ud[ld]??(ud[ld]=new Map);
let e=r.get(x.createContext);
return e||(e=x.createContext(null),r.set(x.createContext,e)),e}
var Cn=cE();
function dE(r){
const{
children:e,context:t,serverState:i,store:o}
=r,a=x.useMemo(()=>{
const f=nE(o);
return{
store:o,subscription:f,getServerState:i?()=>i:void 0}
}
,[o,i]),u=x.useMemo(()=>o.getState(),[o]);
uE(()=>{
const{
subscription:f}
=a;
return f.onStateChange=f.notifyNestedSubs,f.trySubscribe(),u!==o.getState()&&f.notifyNestedSubs(),()=>{
f.tryUnsubscribe(),f.onStateChange=void 0}
}
,[a,u]);
const c=t||Cn;
return x.createElement(c.Provider,{
value:a}
,e)}
var fE=dE;
function Wf(r=Cn){
return function(){
return x.useContext(r)}
}
var w_=Wf();
function A_(r=Cn){
const e=r===Cn?w_:Wf(r),t=()=>{
const{
store:i}
=e();
return i}
;
return Object.assign(t,{
withTypes:()=>t}
),t}
var hE=A_();
function pE(r=Cn){
const e=r===Cn?hE:A_(r),t=()=>e().dispatch;
return Object.assign(t,{
withTypes:()=>t}
),t}
var b_=pE(),gE=(r,e)=>r===e;
function vE(r=Cn){
const e=r===Cn?w_:Wf(r),t=(i,o={
}
)=>{
const{
equalityFn:a=gE}
=typeof o=="function"?{
equalityFn:o}
:o,u=e(),{
store:c,subscription:f,getServerState:h}
=u;
x.useRef(!0);
const g=x.useCallback({
[i.name](y){
return i(y)}
}
[i.name],[i]),m=eE.useSyncExternalStoreWithSelector(f.addNestedSub,c.getState,h||c.getState,g,a);
return x.useDebugValue(m),m}
;
return Object.assign(t,{
withTypes:()=>t}
),t}
var bo=vE();
function wt(r){
return`Minified Redux error #${
r}
;
 visit https://redux.js.org/Errors?code=${
r}
 for the full message or use the non-minified dev environment for full errors. `}
var mE=typeof Symbol=="function"&&Symbol.observable||"@@observable",xv=mE,cd=()=>Math.random().toString(36).substring(7).split("").join("."),_E={
INIT:`@@redux/INIT${
cd()}
`,REPLACE:`@@redux/REPLACE${
cd()}
`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${
cd()}
`}
,xl=_E;
function E_(r){
if(typeof r!="object"||r===null)return!1;
let e=r;
for(;
Object.getPrototypeOf(e)!==null;
)e=Object.getPrototypeOf(e);
return Object.getPrototypeOf(r)===e||Object.getPrototypeOf(r)===null}
function k_(r,e,t){
if(typeof r!="function")throw new Error(wt(2));
if(typeof e=="function"&&typeof t=="function"||typeof t=="function"&&typeof arguments[3]=="function")throw new Error(wt(0));
if(typeof e=="function"&&typeof t>"u"&&(t=e,e=void 0),typeof t<"u"){
if(typeof t!="function")throw new Error(wt(1));
return t(k_)(r,e)}
let i=r,o=e,a=new Map,u=a,c=0,f=!1;
function h(){
u===a&&(u=new Map,a.forEach((A,C)=>{
u.set(C,A)}
))}
function g(){
if(f)throw new Error(wt(3));
return o}
function m(A){
if(typeof A!="function")throw new Error(wt(4));
if(f)throw new Error(wt(5));
let C=!0;
h();
const P=c++;
return u.set(P,A),function(){
if(C){
if(f)throw new Error(wt(6));
C=!1,h(),u.delete(P),a=null}
}
}
function y(A){
if(!E_(A))throw new Error(wt(7));
if(typeof A.type>"u")throw new Error(wt(8));
if(typeof A.type!="string")throw new Error(wt(17));
if(f)throw new Error(wt(9));
try{
f=!0,o=i(o,A)}
finally{
f=!1}
return(a=u).forEach(P=>{
P()}
),A}
function w(A){
if(typeof A!="function")throw new Error(wt(10));
i=A,y({
type:xl.REPLACE}
)}
function E(){
const A=m;
return{
subscribe(C){
if(typeof C!="object"||C===null)throw new Error(wt(11));
function P(){
const $=C;
$.next&&$.next(g())}
return P(),{
unsubscribe:A(P)}
}
,[xv](){
return this}
}
}
return y({
type:xl.INIT}
),{
dispatch:y,subscribe:m,getState:g,replaceReducer:w,[xv]:E}
}
function yE(r){
Object.keys(r).forEach(e=>{
const t=r[e];
if(typeof t(void 0,{
type:xl.INIT}
)>"u")throw new Error(wt(12));
if(typeof t(void 0,{
type:xl.PROBE_UNKNOWN_ACTION()}
)>"u")throw new Error(wt(13))}
)}
function wE(r){
const e=Object.keys(r),t={
}
;
for(let a=0;
a<e.length;
a++){
const u=e[a];
typeof r[u]=="function"&&(t[u]=r[u])}
const i=Object.keys(t);
let o;
try{
yE(t)}
catch(a){
o=a}
return function(u={
}
,c){
if(o)throw o;
let f=!1;
const h={
}
;
for(let g=0;
g<i.length;
g++){
const m=i[g],y=t[m],w=u[m],E=y(w,c);
if(typeof E>"u")throw c&&c.type,new Error(wt(14));
h[m]=E,f=f||E!==w}
return f=f||i.length!==Object.keys(u).length,f?h:u}
}
function Cl(...r){
return r.length===0?e=>e:r.length===1?r[0]:r.reduce((e,t)=>(...i)=>e(t(...i)))}
function AE(...r){
return e=>(t,i)=>{
const o=e(t,i);
let a=()=>{
throw new Error(wt(15))}
;
const u={
getState:o.getState,dispatch:(f,...h)=>a(f,...h)}
,c=r.map(f=>f(u));
return a=Cl(...c)(o.dispatch),{
...o,dispatch:a}
}
}
function S_(r){
return({
dispatch:t,getState:i}
)=>o=>a=>typeof a=="function"?a(t,i,r):o(a)}
var bE=S_(),EE=S_,kE=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){
if(arguments.length!==0)return typeof arguments[0]=="object"?Cl:Cl.apply(null,arguments)}
,T_=class ho extends Array{
constructor(...e){
super(...e),Object.setPrototypeOf(this,ho.prototype)}
static get[Symbol.species](){
return ho}
concat(...e){
return super.concat.apply(this,e)}
prepend(...e){
return e.length===1&&Array.isArray(e[0])?new ho(...e[0].concat(this)):new ho(...e.concat(this))}
}
;
function SE(r){
return typeof r=="boolean"}
var TE=()=>function(e){
const{
thunk:t=!0,immutableCheck:i=!0,serializableCheck:o=!0,actionCreatorCheck:a=!0}
=e??{
}
;
let u=new T_;
return t&&(SE(t)?u.push(bE):u.push(EE(t.extraArgument))),u}
,xE="RTK_autoBatch",Cv=r=>e=>{
setTimeout(e,r)}
,CE=(r={
type:"raf"}
)=>e=>(...t)=>{
const i=e(...t);
let o=!0,a=!1,u=!1;
const c=new Set,f=r.type==="tick"?queueMicrotask:r.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:Cv(10):r.type==="callback"?r.queueNotification:Cv(r.timeout),h=()=>{
u=!1,a&&(a=!1,c.forEach(g=>g()))}
;
return Object.assign({
}
,i,{
subscribe(g){
const m=()=>o&&g(),y=i.subscribe(m);
return c.add(g),()=>{
y(),c.delete(g)}
}
,dispatch(g){
var m;
try{
return o=!((m=g==null?void 0:g.meta)!=null&&m[xE]),a=!o,a&&(u||(u=!0,f(h))),i.dispatch(g)}
finally{
o=!0}
}
}
)}
,PE=r=>function(t){
const{
autoBatch:i=!0}
=t??{
}
;
let o=new T_(r);
return i&&o.push(CE(typeof i=="object"?i:void 0)),o}
;
function OE(r){
const e=TE(),{
reducer:t=void 0,middleware:i,devTools:o=!0,preloadedState:a=void 0,enhancers:u=void 0}
=r||{
}
;
let c;
if(typeof t=="function")c=t;
else if(E_(t))c=wE(t);
else throw new Error(RE(1));
let f;
typeof i=="function"?f=i(e):f=e();
let h=Cl;
o&&(h=kE({
trace:!1,...typeof o=="object"&&o}
));
const g=AE(...f),m=PE(g);
let y=typeof u=="function"?u(m):m();
const w=h(...y);
return k_(c,a,w)}
function RE(r){
return`Minified Redux Toolkit error #${
r}
;
 visit https://redux-toolkit.js.org/Errors?code=${
r}
 for the full message or use the non-minified dev environment for full errors. `}
class IE{
constructor({
userId:e,icon:t,username:i,createdAt:o,timeSpent:a,appsPlayed:u,currentStreak:c,highestStreak:f,userAbout:h,badges:g,whereFrom:m}
){
this.userId=e,this.icon=t,this.username=i,this.createdAt=o,this.timeSpent=a,this.appsPlayed=u,this.currentStreak=c,this.highestStreak=f,this.userAbout=h,this.badges=g,this.whereFrom=m}
hasCompletedOnboarding(){
return!(this.whereFrom===null||this.whereFrom===void 0)}
getCurLevel(){
const e=(this.timeSpent||0)*.1+(this.highestStreak||0)*5+(this.appsPlayed||0)*.5,t=Math.floor(Math.sqrt(e))||0,i=t**2,o=(t+1)**2;
return{
curLvl:t,curLvlBaseXP:i,nextLvlBaseXP:o,curXp:e}
}
}
const W={
common:{
name:"Common",color:"#ffffff"}
,rare:{
name:"Rare",color:"#3b82f6"}
,legendary:{
name:"Legendary",color:"#a855f7"}
,exotic:{
name:"Exotic",color:"#fbbf24"}
}
,z={
special:"special",background:"background",cursor:"cursor",badge:"badge",font:"font",coin:"coin",icon:"icon"}
,x_="https://www2.minijuegosgratis.com/v3/games/thumbnails/250169_7_sq.jpg",C_=[{
id:"desktop_goose",name:"Desktop Goose",description:"Desktop Goose on Web!",preview_emoji:"🦆",price:100,rarity:W.common,created_at:"2025-07-29",type:z.special,asset:{
url:void 0,font_family:void 0}
,listed:!0,battlepass_season:null}
,{
id:"summer_duck_icon",name:"Summer Duck Icon",description:"Summer Duck Icon",preview_emoji:"🐤",price:6e3,rarity:W.legendary,created_at:"2025-09-18",type:z.icon,asset:{
url:"https://thumbs.dreamstime.com/b/duck-inflatable-rubber-ring-icon-filled-outline-style-decorated-summer-poster-social-media-banner-yellow-swim-vector-144415036.jpg",font_family:void 0}
,listed:!0,battlepass_season:null}
,{
id:"minecraft_sword_cursor",name:"Minecraft Sword Cursor",description:"A Minecraft sword cursor",preview_emoji:"🔪",price:800,rarity:W.rare,created_at:"2025-07-29",type:z.cursor,asset:{
url:"data:image/x-icon;
base64,AAACAAEAICAAAAAAAACoCAAAFgAAACgAAAAgAAAAQAAAAAEACAAAAAAAAAQAAAAAAAAAAAAAAAEAAAAAAAAAAAAAGBoOAEdPGwAdIQgAHCQIAB8lAgAdKAIAdoA3AKrBKQAiJwgArMkmAFBiFQCuySYAsMgsAMbhNwDJ6i4Aw+BPAA80SgAWHgAAt9UmAM3oOgAbIQAAGCUDAB0hAAC60jgAHSQJAB4kCQAfJAkAICQJAKO4RQAfKAwAgIgjAB1KXwBYYBkAx+syACkyDwDJ6TUAtNUnAMvpNQDK6jgAzOk1ABMfDQAFHi4AHCUEAB4oBAAeJgcAICsEAMbyJAAdSGMAyegzABUZBQBZZhoA0Oc5AM/pPwC62i4AKTE6AB4kCwAfIg4AHyQLACAiDgAgKQgAAypKACMkCwCtxCwArsYpAK7KIwDF5ygAsMojAMfmNwCdvRgAyeQ6AJytOQAoZY0AGB0AAMvsNwC20ywAzew3ACFNagAbJAMA0OpDALrYMgAdJQYAECAtAB4jCQCnwyoAJCMJAKnIJwB6ji8Av+U1AK7GKgCwxioAq8kzAFFiGQBUZBYAOT0yAMnrLADK6ywAxeBKADxCLwDL5jgAy+oyAAAgLgDM7y8At9IqABU1SABqal0AGiAKAHeFJwAdJQcAHiUHACAnBAB9iiQAq8kiAKzDKwCtxyUAl6ssABdNYwDG4zkAyOs2ABtLbwAVGQgAFDNMADRrhgDT6z8AMTwWACAlCAAhJQgAv90xACEmCwAKKz4ArckjACRCQwCtxSkAkqQ8AK/MIwBTYBUAp8VEACU1AgCqxUQAyuM6AMrnNAA8QjEAs9AvAMzqPQDI7EMAc4UgAM3pQwC82ywANDsUAB4nBgAeJQkAMjgmACMoCQAGGRwAwuc+ABxHbgBVXC4ADzRIAMfhRwAxOgAALj0JABojDQA0RgAAHCUKADU+DAAfJAcAHR8TACAkBwDQ7koAICMNADg+FQCtxSsAwuctAFJiFADE4TYAU2AXAAs1TADH6jYAx+wzACpMSADF5kUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAZOyypbgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKWpfZWjAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAApQMfkRcBAAAAAAAAAAAAAAAAAC4uLi4AAAAAAAAAAACmKWtXBQEAAAAAAAAAAAAAAAAAeDyYCS4AAAAAAACZUpt3OKl9AQAAAAAAAAAAAAAAAAAyfq+vLi4AAAAAAGWBIDBijY1eAAAAAAAAAAAAAAAAADKnrV0sLU4AADcqekhoeQAAAAAAAAAAAAAAAAAAAAAAAAASK68hbweDg02wEQAAAAAAAAAAAAAAAAAAAAAAAAAAAARRC4evrx6zdD2dAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAPlWvr4l0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABscOa+vr6EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKqqdiJUihavr0kAAAAAAAAAAAAAAAAAAAAAAAAAAAAAqqquRENbGq+vFQYAAAAAAAAAAAAAAAAAAAAAAAAAqqpmJIRyJpBTr68VBi4AAAAAAAAAAAAAAAAAAAAAAACqqpN/S45zhWmcM6+vLi4AAAAAAAAAAAAAAAAAAAAAlJJgP0CLmqqqAJc6XK8ulgAAAAAAAAAAAAAAAAAAqqpHGBNQNqqqAAAAAAAjoJUtAAAAAAAAAAAAAAAAAACqqiiGgg9CqqoAAAAAAGpsUW0AAAAAAAAAAAAAAACqqli0P48xqqoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKqqZA4Msi+qqgAAAAAAAAAAAAAAAAAAAAAAAAAAAKqqY3VaZxSqqgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAqqpKj3ElqKqqAAAAAAAAAAAAAAAAAAAAAAAAAAAAqqpMsVlBNB2qAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACqqqw1DUUniKoAAAAAAAAAAAAAAAAAAAAAAAAAAAACAkZfCAqMEKqqAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICVnBPYZ+iAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgKrcHuepHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgICAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICAgICAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////gf///4H///+B//D/gf/wfgH/8D4B//AYH//8AH///AB///8B////Af///AD///wAf//wAD//8AAf/+AIH/+APh//gD4f/gD///4A///4A///+AP//+AP///gD///gB///4B///+Af///gf///4H/////////",font_family:void 0}
,listed:!0,battlepass_season:null}
,{
id:"cat_background",name:"Cat Background",description:"A super awesome and cute cat background",preview_emoji:"🐱",price:800,rarity:W.rare,created_at:"2025-07-29",type:z.background,asset:{
url:"https://img.freepik.com/premium-vector/cute-seamless-pattern-with-funny-cats-vector-illustration-decor-design-textile-web-page-background_562639-493.jpg",font_family:void 0}
,listed:!0,battlepass_season:null}
,{
id:"pink_background",name:"Pink Background",description:"Girly Pop W Background",preview_emoji:"🌸",price:800,rarity:W.rare,created_at:"2025-07-29",type:z.background,asset:{
url:"https://static.vecteezy.com/system/resources/previews/016/670/810/non_2x/fantasy-pink-unicorn-background-with-clouds-and-stars-pastel-color-sky-magical-landscape-abstract-fabulous-pattern-cute-candy-wallpaper-vector.jpg",font_family:void 0}
,listed:!0,battlepass_season:null}
,{
id:"gold_hoarder_badge",name:"Gold Hoarder",description:"You love Dabloons and are willing to spend the big bucks.",preview_emoji:"🪙",asset:{
color:"yellow",icon:"money",url:void 0,font_family:void 0}
,price:1e4,rarity:W.exotic,created_at:"2025-07-29",type:z.badge,listed:!0,battlepass_season:null}
,{
id:"medieval_sword_cursor",name:"Medieval Sword Cursor",description:"A medieval sword cursor",preview_emoji:"🗡️",asset:{
url:"https://sweezy-cursors.com/wp-content/uploads/cursor/lotr-aragorn-anduril-sword/lotr-aragorn-anduril-sword-cursor-32x32.png",font_family:void 0}
,price:800,rarity:W.rare,created_at:"2025-08-04",type:z.cursor,listed:!1,battlepass_season:1}
,{
id:"knights_background",name:"Knights Background",description:"A knight's background",preview_emoji:"🐴",price:800,rarity:W.rare,created_at:"2025-08-04",type:z.background,asset:{
url:"https://static.vecteezy.com/system/resources/previews/006/770/786/non_2x/silhouette-medieval-background-with-medieval-army-free-vector.jpg",font_family:void 0}
,listed:!1,battlepass_season:1}
,{
id:"battlepass_s1_coin_1",name:"500 Dabloons",description:"500 Dabloons for the first season of the B4tt1e P4ss",preview_emoji:"🪙",asset:{
url:void 0,font_family:void 0}
,price:500,rarity:W.rare,created_at:"2025-08-06",type:z.coin,listed:!1,battlepass_season:1}
,{
id:"medieval_font",name:"Medieval Font",description:"A medieval-style font that transports you to the age of knights and castles",preview_emoji:"🏰",price:1200,rarity:W.legendary,created_at:"2025-08-04",type:z.font,asset:{
url:"https://fonts.googleapis.com/css2?family=Cinzel:wght@400;
600;
700&display=swap",font_family:"Cinzel, serif"}
,listed:!1,battlepass_season:1}
,{
id:"mage_staff_cursor",name:"Mage Staff Cursor",description:"FIRE!",preview_emoji:"🪄",price:800,rarity:W.rare,created_at:"2025-08-04",type:z.cursor,asset:{
url:"https://sweezy-cursors.com/wp-content/uploads/cursor/mage-staff-magic-circle-3d/mage-staff-magic-circle-3D-cursor-32x32.png",font_family:void 0}
,listed:!1,battlepass_season:1}
,{
id:"battlepass_s1_coin_2",name:"1000 Dabloons",description:"1000 Dabloons for the first season of the B4tt1e P4ss",preview_emoji:"🪙",price:1e3,rarity:W.legendary,created_at:"2025-08-06",type:z.coin,asset:{
url:void 0,font_family:void 0}
,listed:!1,battlepass_season:1}
,{
id:"slayed_the_dragon_badge",name:"Slayed the Dragon",description:"You've slain the dragon!",preview_emoji:"🐉",asset:{
color:"red",icon:"chess knight",url:void 0,font_family:void 0}
,price:1e4,rarity:W.exotic,created_at:"2025-08-04",type:z.badge,listed:!1,battlepass_season:1}
,{
id:"summer_2025_badge",name:"Summer 2025",description:"You've been studying all summer long!",preview_emoji:"🌞",asset:{
icon:"sun",color:"#FFDE21",url:void 0,font_family:void 0}
,price:1e4,rarity:W.exotic,created_at:"2025-09-18",type:z.badge,listed:!1,battlepass_season:null}
,{
id:"ultimate_duck_badge",name:"Ultimate Duck",description:"You are a og.",preview_emoji:"🦆",asset:{
color:"green",icon:"cc",url:void 0,font_family:void 0}
,price:1e4,rarity:W.exotic,created_at:"2025-09-18",type:z.badge,listed:!1,battlepass_season:null}
,{
id:"collector_badge",name:"Collector",description:"You've collected all the things, no life?!",preview_emoji:"🎓",asset:{
color:"blue",icon:"certificate",url:void 0,font_family:void 0}
,price:1e4,rarity:W.exotic,created_at:"2025-09-18",type:z.badge,listed:!1,battlepass_season:null}
,{
id:"battlepass_s2_coin_1",name:"100 Dabloons",description:"Just to start you off!",preview_emoji:"🪙",asset:{
color:void 0,icon:void 0,url:void 0,font_family:void 0}
,price:100,rarity:W.legendary,created_at:"2025-09-08",type:z.coin,listed:!1,battlepass_season:2}
,{
id:"candy_corn_cursor_halloween_bp_s2",name:"Candy Corn Cursor",description:"Here's some candy while you are grinding the b4ttl3p4ss.",preview_emoji:"🍬",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/halloween-cursed-candy-corn-bucket-animated/halloween-cursed-candy-corn-bucket-animated-cursor-2-32x32.png",font_family:void 0}
,price:500,rarity:W.rare,created_at:"2025-09-06",type:z.cursor,listed:!1,battlepass_season:2}
,{
id:"jack_o_lantern_cursor_bp_s2",name:"Jack-O-Lantern Cursor",description:"BOO!",preview_emoji:"🎃",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/halloween-jack-o-lantern-animated/halloween-jack-o-lantern-animated-cursor-4-32x32.png",font_family:void 0}
,price:1e3,rarity:W.rare,created_at:"2025-09-06",type:z.cursor,listed:!1,battlepass_season:2}
,{
id:"battlepass_s2_coin_2",name:"500 Dabloons!",description:"Some extra Dabloons just for you!",preview_emoji:"🪙",asset:{
color:void 0,icon:void 0,url:void 0,font_family:void 0}
,price:1500,rarity:W.legendary,created_at:"2025-09-08",type:z.coin,listed:!1,battlepass_season:2}
,{
id:"spider_web_background_bp_s2",name:"Spider Web Background",description:"Don't get stuck!",preview_emoji:"🕸️",asset:{
color:void 0,icon:void 0,url:"https://www.nicholshousemuseum.org/wp-content/uploads/2023/10/Trick-or-Treat-website.png",font_family:void 0}
,price:2200,rarity:W.rare,created_at:"2025-09-06",type:z.background,listed:!1,battlepass_season:2}
,{
id:"Haunted_house_background_bp_s2",name:"Haunted House Background",description:"Don't get haunted!",preview_emoji:"🏠",asset:{
color:void 0,icon:void 0,url:"https://st4.depositphotos.com/1115174/39206/v/450/depositphotos_392060554-stock-illustration-moonlight-background-at-night.jpg",font_family:void 0}
,price:3e3,rarity:W.rare,created_at:"2025-09-06",type:z.background,listed:!1,battlepass_season:2}
,{
id:"Pumkin_Cursor_bp_s2",name:"Pumpkin Cursor",description:"Carry a pumpkin around with you!",preview_emoji:"🎃",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/auto-draft/pumpkin-carving-meme-animated-cursor-2-32x32.png",font_family:void 0}
,price:4e3,rarity:W.legendary,created_at:"2025-09-16",type:z.cursor,listed:!1,battlepass_season:2}
,{
id:"battlepass_s2_coin_3",name:"1000 Dabloons",description:"Keep on grinding!",preview_emoji:"🪙",asset:{
color:void 0,icon:void 0,url:void 0,font_family:void 0}
,price:5e3,rarity:W.legendary,created_at:"2025-09-08",type:z.coin,listed:!1,battlepass_season:2}
,{
id:"Scary_font_bp_s2",name:"SCARY FONT",description:"Don't let it scare you!",preview_emoji:"🪦",asset:{
color:void 0,icon:void 0,url:"https://googleapis.com/css?family=Creepster",font_family:"Creepster"}
,price:6e3,rarity:W.legendary,created_at:"2025-09-06",type:z.font,listed:!1,battlepass_season:2}
,{
id:"Bat_Cursor_bp_s2",name:"Bat Cursor",description:"Don't get bit!",preview_emoji:"🦇",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/auto-draft/lego-bat-vampire-cursor-1-32x32.png",font_family:void 0}
,price:7e3,rarity:W.legendary,created_at:"2025-09-16",type:z.cursor,listed:!1,battlepass_season:2}
,{
id:"Bat_Background_bp_s2",name:"Bat Background",description:"Be surrounded by bats! (They bite)",preview_emoji:"🦇",asset:{
color:void 0,icon:void 0,url:"https://img.freepik.com/premium-vector/hand-drawn-flat-halloween-pattern-design_585132-1372.jpg",font_family:void 0}
,price:8e3,rarity:W.legendary,created_at:"2025-09-17",type:z.background,listed:!1,battlepass_season:2}
,{
id:"Spider_Cursor_bp_s2",name:"Spider Cursor",description:"You're getting cobwebs everywhere!",preview_emoji:"🕷️",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/black-spider-web-3d/black-spider-web-3D-cursor-32x32.png",font_family:void 0}
,price:9e3,rarity:W.legendary,created_at:"2025-09-16",type:z.cursor,listed:!1,battlepass_season:2}
,{
id:"Halloween_Duck_pfp_bp_s2",name:"Halloween Duck Profile Picture",description:"Equip this cute little duck!",preview_emoji:"🦆",asset:{
color:void 0,icon:void 0,url:"https://static.vecteezy.com/system/resources/previews/051/296/500/non_2x/cute-duck-in-a-halloween-pumpkin-illustration-vector.jpg",font_family:void 0}
,price:1e4,rarity:W.exotic,created_at:"2025-09-18",type:z.icon,listed:!1,battlepass_season:2}
,{
id:"Cobweb_Cursor_bp_s2",name:"Sticky Cursor",description:"Your cursor has spider webs all over it!",preview_emoji:"🕸️",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/white-spider-web-black-spider-3d/white-spider-web-black-spider-3D-cursor-32x32.png",font_family:void 0}
,price:11500,rarity:W.legendary,created_at:"2025-09-17",type:z.cursor,listed:!1,battlepass_season:2}
,{
id:"Candy_Corn_Background_bp_s2",name:"Candy Corn Background",description:"Eat and Game!",preview_emoji:"🍬",asset:{
color:void 0,icon:void 0,url:"https://res.cloudinary.com/aenetworks/image/upload/c_fill,ar_2,w_3840,h_1920,g_auto/dpr_auto/f_auto/q_auto:eco/v1/candy-corn-getty-1037105398-e1729100052960?_a=BAVAZGID0",font_family:void 0}
,price:13e3,rarity:W.legendary,created_at:"2025-09-16",type:z.background,listed:!1,battlepass_season:2}
,{
id:"battlepass_s2_coin_4",name:"Bag of Dabloons",description:"Just one last push!",preview_emoji:"🪙",asset:{
color:void 0,icon:void 0,url:void 0,font_family:void 0}
,price:14e3,rarity:W.legendary,created_at:"2025-09-13",type:z.coin,listed:!1,battlepass_season:2}
,{
id:"Jack-o-lantern_badge_bp_s2",name:"Pumpkin Eater!",description:"Completed half of the Season 2 b4ttl3p4ss!",preview_emoji:"🎃",asset:{
color:"orange",icon:"snapchat ghost",url:void 0,font_family:void 0}
,price:15e3,rarity:W.exotic,created_at:"2025-09-13",type:z.badge,listed:!1,battlepass_season:2}
,{
id:"Foggy_Graveyard_Background_bp_s2",name:"The Foggy Graveyard",description:"Keep playing games all day and this is where you end up.",preview_emoji:"🪦",asset:{
color:void 0,icon:void 0,url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL8dEelcVJU3zedZxW2CtPJYSM9zD50jESZg&s",font_family:void 0}
,price:16e3,rarity:W.exotic,created_at:"2025-09-17",type:z.background,listed:!1,battlepass_season:2}
,{
id:"Candle_Cursor_bp_s2",name:"Candle Cursor",description:"Light up the graveyard with this candle!",preview_emoji:"🕯️",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/auto-draft/halloween-horror-candles-cursor-32x32.png",font_family:void 0}
,price:17e3,rarity:W.legendary,created_at:"2025-09-17",type:z.cursor,listed:!1,battlepass_season:2}
,{
id:"Haunted_Library_Background_bp_s2",name:"Haunted Library Background",description:"The perfect place to read.",preview_emoji:"📚",asset:{
color:void 0,icon:void 0,url:"https://img.freepik.com/premium-vector/print-haunted-library-filled-with-cursed-books-halloween-background-vector-illustration-spook_901234-2795.jpg",font_family:void 0}
,price:18e3,rarity:W.legendary,created_at:"2025-09-18",type:z.background,listed:!1,battlepass_season:2}
,{
id:"Ghost_Cursor_bp_s2",name:"Ghost Cursor",description:"Don't let it disappear on you!",preview_emoji:"👻",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/spooky-mini-ghost-animated/spooky-mini-ghost-animated-cursor-1-32x32.png",font_family:void 0}
,price:19e3,rarity:W.legendary,created_at:"2025-09-17",type:z.cursor,listed:!1,battlepass_season:2}
,{
id:"Scary_Carnival_Background_bp_s2",name:"Carnival background",description:"Move to an isolated and evil carnival!",preview_emoji:"🎪",asset:{
color:void 0,icon:void 0,url:"https://t3.ftcdn.net/jpg/08/95/26/34/360_F_895263406_nVK6RMk7CQAHGIjOyPS1wszYTh9glxCS.jpg",font_family:void 0}
,price:2e4,rarity:W.exotic,created_at:"2025-09-17",type:z.background,listed:!1,battlepass_season:2}
,{
id:"Scythe_Cursor_bp_s2",name:"Scythe Cursor Halloween",description:"Swing around your scary scythe!",preview_emoji:"𓌜",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/auto-draft/anime-scythe-cursor-32x32.png",font_family:void 0}
,price:21e3,rarity:W.exotic,created_at:"2025-09-17",type:z.cursor,listed:!1,battlepass_season:2}
,{
id:"Haunted_Corridor_background_bp_s2",name:"Haunted Corridor Background",description:"It. Never. Ends.",preview_emoji:"🚪",asset:{
color:void 0,icon:void 0,url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ668SVqhgPZnTrfx78I4i4m6hXnYwyMi3beQ&s",font_family:void 0}
,price:22e3,rarity:W.exotic,created_at:"2025-09-17",type:z.background,listed:!1,battlepass_season:2}
,{
id:"Pumkin_Patch_Background_bp_s2",name:"Pumpkin Patch Background",description:"Don't. Get. Lost.",preview_emoji:"🎃",asset:{
color:void 0,icon:void 0,url:"https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA5L3Jhd3BpeGVsb2ZmaWNlNF9hX2hpZ2hfcXVhbGl0eV9waG90b19vZl9hX3B1bXBraW5fZ2FyZGVuX2R1cmluZ18xN2I2NTBlMS1iMjQxLTQ3YTUtOWQzZi03MjdiZmM3NGQ4NTEuanBn.jpg",font_family:void 0}
,price:23e3,rarity:W.legendary,created_at:"2025-09-17",type:z.background,listed:!1,battlepass_season:2}
,{
id:"Potion_Room_bp_s2",name:"Potion Room",description:"Make some potions!",preview_emoji:"🧙🏻‍♀️",asset:{
color:void 0,icon:void 0,url:"https://img.freepik.com/free-vector/magician-room-interior-design_107791-18147.jpg?semt=ais_hybrid&w=740&q=80",font_family:void 0}
,price:24e3,rarity:W.exotic,created_at:"2025-09-17",type:z.background,listed:!1,battlepass_season:2}
,{
id:"Grim_Reaper_Cursor_bp_s2",name:"Grim Reaper Cursor",description:"He's coming for you.",preview_emoji:"🗡️",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/creepy-ghost-with-chains-animated/creepy-ghost-with-chains-animated-cursor-1-32x32.png",font_family:void 0}
,price:25e3,rarity:W.exotic,created_at:"2025-09-18",type:z.cursor,listed:!1,battlepass_season:2}
,{
id:"Coffin_Background_bp_s2",name:"Coffin Background",description:"The dead haunt you.",preview_emoji:"⚰️",asset:{
color:void 0,icon:void 0,url:"https://png.pngtree.com/thumb_back/fh260/background/20211013/pngtree-halloween-tomb-coffin-pumpkin-lantern-background-image_909457.png",font_family:void 0}
,price:26e3,rarity:W.exotic,created_at:"2025-09-17",type:z.background,listed:!1,battlepass_season:2}
,{
id:"Haunted_Arcade_Background_bp_s2",name:"Haunted Arcade Background",description:"The perfect haunted arcade!",preview_emoji:"🕹️",asset:{
color:void 0,icon:void 0,url:"https://sdmntprnorthcentralus.oaiusercontent.com/files/00000000-8780-622f-98d5-75d2f04a1ec8/raw?se=2025-09-18T21%3A51%3A49Z&sp=r&sv=2024-08-04&sr=b&scid=ec5b4358-0424-5144-bc1d-832da1968390&skoid=71e8fa5c-90a9-4c17-827b-14c3005164d6&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-18T20%3A37%3A17Z&ske=2025-09-19T20%3A37%3A17Z&sks=b&skv=2024-08-04&sig=PgKHwSDHT2ny7s5LQoa4X7LrZ0v9hCQnGH1qEG1v2HQ%3D",font_family:void 0}
,price:27500,rarity:W.legendary,created_at:"2025-09-18",type:z.background,listed:!1,battlepass_season:2}
,{
id:"Eyeball_Cursor_bp_s2",name:"Eyeball Cursor",description:"I'm. Watching. You.",preview_emoji:"👁️",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/halloween-spooky-eyeball-animated/halloween-spooky-eyeball-animated-cursor-2-32x32.png",font_family:void 0}
,price:29e3,rarity:W.exotic,created_at:"2025-09-18",type:z.cursor,listed:!1,battlepass_season:2}
,{
id:"Treated_badge_bp_s2",name:"Treated!",description:"Completed the Season 2 B4ttl3p4ss!",preview_emoji:"🦴",asset:{
color:"purple",icon:"moon",url:void 0,font_family:void 0}
,price:3e4,rarity:W.exotic,created_at:"2025-09-13",type:z.badge,listed:!1,battlepass_season:2}
,{
id:"Jacorn_duck_icon_rainbow_duck_walking",name:"JaCORN Duck",description:"JaCORN Duck",preview_emoji:"🦆",asset:{
color:void 0,icon:void 0,url:"https://i.pinimg.com/originals/51/9e/77/519e779362616ecd777613ee6ee5bad4.gif",font_family:void 0}
,price:3e4,rarity:W.exotic,created_at:"2025-09-18",type:z.icon,listed:!0,battlepass_season:null}
,{
id:"started_badge_bp_s3",name:"Ho-Ho-Ho!",description:"You played during the season 3 b4ttl3p4ss!",preview_emoji:"🪨",asset:{
color:"red",icon:"qq",url:void 0,font_family:void 0}
,price:100,rarity:W.rare,created_at:"2025-10-22",type:z.badge,listed:!1,battlepass_season:3}
,{
id:"Dabloon_1_bp_s3",name:"100 Dabloons",description:"Take these dabloons",preview_emoji:"🪙",asset:{
color:void 0,icon:void 0,url:void 0,font_family:void 0}
,price:500,rarity:W.legendary,created_at:"2025-10-30",type:z.coin,listed:!1,battlepass_season:3}
,{
id:"Candy_cane_cursor_bp_s3",name:"Candy cane cursor",description:"Point with this candy cane!",preview_emoji:"🍬",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/shrek-gingy-candy-cane/shrek-gingy-candy-cane-cursor-32x32.png",font_family:void 0}
,price:1e3,rarity:W.rare,created_at:"2025-10-27",type:z.cursor,listed:!1,battlepass_season:3}
,{
id:"Grinch_cursor_bp_s3",name:"Grinch Cursor",description:"Don't be a grinch!",preview_emoji:"🧟‍♂️",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/grinch-in-santa-hat-custom-cursor/grinch-in-santa-hat-cursor-32x32.png",font_family:void 0}
,price:2e3,rarity:W.rare,created_at:"2025-10-27",type:z.cursor,listed:!1,battlepass_season:3}
,{
id:"Dabloon_2_bp_s3",name:"100 Dabloons",description:"More Dabloons",preview_emoji:"🪙",asset:{
color:void 0,icon:void 0,url:void 0,font_family:void 0}
,price:2500,rarity:W.legendary,created_at:"2025-10-30",type:z.coin,listed:!1,battlepass_season:3}
,{
id:"Duck_with_santa_hat_bp_s3",name:"Santa Duck!",description:"Have a jolly duck-mas!",preview_emoji:"🦆",asset:{
color:void 0,icon:void 0,url:"https://banner2.cleanpng.com/lnd/20241014/gj/b83f87a083639c4858cd80e59061c2.webp",font_family:void 0}
,price:3e3,rarity:W.rare,created_at:"2025-10-27",type:z.icon,listed:!1,battlepass_season:3}
,{
id:"Snowflake_cursor_bp_s3",name:"Snowflake Cursor",description:"It's cold out here!",preview_emoji:"❄️",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/snowflake-snow-cloud-3d/snowflake-snow-cloud-3D-cursor-32x32.png",font_family:void 0}
,price:4e3,rarity:W.rare,created_at:"2025-10-27",type:z.cursor,listed:!1,battlepass_season:3}
,{
id:"Duck_Cursor_bp_s3",name:"Duck Cursor",description:"Embrace the Duck Culture!",preview_emoji:"🦆",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/adorable-duck-custom-cursor/adorable-duck-cursor-32x32.png",font_family:void 0}
,price:5e3,rarity:W.legendary,created_at:"2025-10-29",type:z.cursor,listed:!1,battlepass_season:3}
,{
id:"Christmas_Mountain_background_bp_s3",name:"Christmas Mountain Background",description:"This view is amazing!",preview_emoji:"🏔️",asset:{
color:void 0,icon:void 0,url:"https://img.freepik.com/free-vector/watercolor-winter-landscape-illustration_23-2149142933.jpg?semt=ais_hybrid&w=740&q=80",font_family:void 0}
,price:6e3,rarity:W.rare,created_at:"2025-10-29",type:z.background,listed:!1,battlepass_season:3}
,{
id:"Christmas_Duck_icon_bp_s3",name:"Christmas Duck",description:"Don't blush!",preview_emoji:"🦆",asset:{
color:void 0,icon:void 0,url:"https://img.freepik.com/premium-vector/cute-duck-celebrating-christmas_175152-224.jpg?w=1480",font_family:void 0}
,price:7e3,rarity:W.legendary,created_at:"2025-10-29",type:z.icon,listed:!1,battlepass_season:3}
,{
id:"Santa_workshop_background_bp_s3",name:"Santa's Workshop Background",description:"Just making a bunch of toys!",preview_emoji:"🎅",asset:{
color:void 0,icon:void 0,url:"https://img.freepik.com/free-vector/hand-drawn-flat-santa-s-workshop-illustration_23-2149161260.jpg?semt=ais_hybrid&w=740&q=80",font_family:void 0}
,price:8e3,rarity:W.rare,created_at:"2025-10-29",type:z.background,listed:!1,battlepass_season:3}
,{
id:"Dabloon_3_bp_s3",name:"100 Dabloons",description:"More free dabloons!",preview_emoji:"🪙",asset:{
color:void 0,icon:void 0,url:void 0,font_family:void 0}
,price:8500,rarity:W.legendary,created_at:"2025-10-31",type:z.coin,listed:!1,battlepass_season:3}
,{
id:"Christmas_font_bp_s3",name:"Christmas Font",description:"Enjoy this chilly font!",preview_emoji:"🎅",asset:{
color:void 0,icon:void 0,url:"https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@400;
700&family=Rubik+Beastly&family=Rubik+Glitch&display=swap",font_family:"Mountains of Christmas"}
,price:9e3,rarity:W.legendary,created_at:"2025-10-29",type:z.font,listed:!1,battlepass_season:3}
,{
id:"Mistletoe_cursor_bp_s3",name:"Mistletoe Cursor",description:"You got caught under the mistletoe!",preview_emoji:"🌿",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/christmas-holly-mistletoe/christmas-holly-mistletoe-cursor-32x32.png",font_family:void 0}
,price:1e4,rarity:W.rare,created_at:"2025-10-29",type:z.cursor,listed:!1,battlepass_season:3}
,{
id:"Candy_font_bp_s3",name:"Candy Font",description:"Eat the screen!",preview_emoji:"🍭",asset:{
color:void 0,icon:void 0,url:"https://fonts.googleapis.com/css2?family=Emilys+Candy&family=Mountains+of+Christmas:wght@400;
700&family=Rubik+Beastly&family=Rubik+Glitch&display=swap",font_family:"Emilys Candy"}
,price:11e3,rarity:W.legendary,created_at:"2025-10-29",type:z.font,listed:!1,battlepass_season:3}
,{
id:"Dabloon_7_bp_s3",name:"100 Dabloons",description:"More free dabloons!",preview_emoji:"🪙",asset:{
color:void 0,icon:void 0,url:void 0,font_family:void 0}
,price:11500,rarity:W.legendary,created_at:"2025-10-31",type:z.coin,listed:!1,battlepass_season:3}
,{
id:"Fat_Duck_Cookie_bp_s3",name:"Cookie Duck Profile Picture",description:"Just a fat duck eating some cookies",preview_emoji:"🦆",asset:{
color:void 0,icon:void 0,url:"https://img.freepik.com/premium-vector/cartoon-duck-with-bowl-food-front-it_410516-82105.jpg",font_family:void 0}
,price:12e3,rarity:W.legendary,created_at:"2025-10-29",type:z.icon,listed:!1,battlepass_season:3}
,{
id:"Christmas_tree_cursor_bp_s3",name:"Christmas Tree Cursor",description:"It's a holly jolly Christmas",preview_emoji:"🎄",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/christmas-lights-texture-animated/christmas-lights-texture-animated-cursor-2-32x32.png",font_family:void 0}
,price:13e3,rarity:W.legendary,created_at:"2025-10-29",type:z.cursor,listed:!1,battlepass_season:3}
,{
id:"Snowman_cursor_bp_s3",name:"Snowman Cursor",description:"That's a lot of snow!",preview_emoji:"☃️",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/adorable-little-snowman-custom-cursor/adorable-little-snowman-cursor-32x32.png",font_family:void 0}
,price:14e3,rarity:W.legendary,created_at:"2025-10-29",type:z.cursor,listed:!1,battlepass_season:3}
,{
id:"Christmas_Badge_2_bp_s3",name:"Merry Christmas!",description:"Completed half of the Season 3 Christmas Battlepass!",preview_emoji:"🎄",asset:{
color:"red",icon:"tree",url:void 0,font_family:void 0}
,price:15e3,rarity:W.legendary,created_at:"2025-10-30",type:z.badge,listed:!1,battlepass_season:3}
,{
id:"Dabloon_6_bp_s3",name:"100 Dabloons",description:"More free dabloons!",preview_emoji:"🪙",asset:{
color:void 0,icon:void 0,url:void 0,font_family:void 0}
,price:15500,rarity:W.legendary,created_at:"2025-10-31",type:z.coin,listed:!1,battlepass_season:3}
,{
id:"Fat_Santa_profile_picture_bp_s3",name:"Santa Profile Picture",description:"Lay off on those cookies big man!",preview_emoji:"🎅",asset:{
color:void 0,icon:void 0,url:"https://www.freevector.com/uploads/vector/preview/7742/FreeVector-Fat-Santa.jpg",font_family:void 0}
,price:16e3,rarity:W.legendary,created_at:"2025-10-30",type:z.icon,listed:!1,battlepass_season:3}
,{
id:"Christmas_Background_bp_s3",name:"Christmas Background",description:"A fun and exciting Christmas background for the site!",preview_emoji:"🎁",asset:{
color:void 0,icon:void 0,url:"https://img.freepik.com/free-vector/flat-christmas-pattern-design_23-2149842708.jpg?semt=ais_hybrid&w=740&q=80",font_family:void 0}
,price:17e3,rarity:W.legendary,created_at:"2025-10-31",type:z.background,listed:!1,battlepass_season:3}
,{
id:"Fireplace_background_bp_s3",name:"Fireplace Background",description:"Enjoy a warm and cozy background!",preview_emoji:"🪵",asset:{
color:void 0,icon:void 0,url:"https://img.pikbest.com/back_our/20230228/bg/732fd8d69a31b.jpg!w700wp",font_family:void 0}
,price:18e3,rarity:W.legendary,created_at:"2025-10-31",type:z.background,listed:!1,battlepass_season:3}
,{
id:"Mitten_cursor_bp_s3",name:"Mitten Cursor",description:"Keep your hands warm!",preview_emoji:"🧤",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/winter-gloves-winter-socks-3d/winter-gloves-winter-socks-3D-cursor-32x32.png",font_family:void 0}
,price:19e3,rarity:W.legendary,created_at:"2025-10-31",type:z.cursor,listed:!1,battlepass_season:3}
,{
id:"Christmas_hat_background_bp_s3",name:"Christmas Hat Background",description:"Pick a hat!",preview_emoji:"🎅",asset:{
color:void 0,icon:void 0,url:"https://slidechef.net/wp-content/uploads/2023/11/Christmas-Hat-Bg.jpg",font_family:void 0}
,price:2e4,rarity:W.legendary,created_at:"2025-10-31",type:z.background,listed:!1,battlepass_season:3}
,{
id:"Dabloon_5_bp_s3",name:"100 Dabloons",description:"More free dabloons!",preview_emoji:"🪙",asset:{
color:void 0,icon:void 0,url:void 0,font_family:void 0}
,price:20500,rarity:W.legendary,created_at:"2025-10-31",type:z.coin,listed:!1,battlepass_season:3}
,{
id:"Campfire_Cabin_Background_bp_s3",name:"Cozy Cabin Background",description:"Your Christmas will be holly and jolly!",preview_emoji:"🎄",asset:{
color:void 0,icon:void 0,url:"https://imgcdn.stablediffusionweb.com/2024/12/26/332f370c-f370-43bb-9414-8aa7364775fa.jpg",font_family:void 0}
,price:21e3,rarity:W.exotic,created_at:"2025-11-03",type:z.background,listed:!1,battlepass_season:3}
,{
id:"Duck_Knight_icon_bp_s3",name:"Duck Knight Profile Picture",description:"Fight away the DuckMath enemies!",preview_emoji:"🗡️",asset:{
color:void 0,icon:void 0,url:"https://i.pinimg.com/736x/0d/c6/b9/0dc6b9b8cb98780c337108b0286c9b58.jpg",font_family:void 0}
,price:22e3,rarity:W.exotic,created_at:"2025-11-03",type:z.icon,listed:!1,battlepass_season:3}
,{
id:"Gingerbread_House_Background_bp_s3",name:"Gingerbread House Background",description:"You'll never catch me!",preview_emoji:"🍪",asset:{
color:void 0,icon:void 0,url:"https://static.vecteezy.com/system/resources/previews/013/384/220/non_2x/gingerbread-house-background-free-vector.jpg",font_family:void 0}
,price:23e3,rarity:W.legendary,created_at:"2025-11-03",type:z.background,listed:!1,battlepass_season:3}
,{
id:"Christmas_Tree_Duck_pfp_bp_s3",name:"Christmas Tree Duck Profile Picture",description:"Is it a duck or a tree?",preview_emoji:"🎄",asset:{
color:void 0,icon:void 0,url:"https://cdn.shopify.com/s/files/1/0447/0957/6866/files/30141670-5.jpg?v=1753224925",font_family:void 0}
,price:24e3,rarity:W.legendary,created_at:"2025-11-03",type:z.icon,listed:!1,battlepass_season:3}
,{
id:"Snowstorm_background_bp_s3",name:"Snowstorm Background",description:"Brrrrrrr",preview_emoji:"❄️",asset:{
color:void 0,icon:void 0,url:"https://wallpapercave.com/wp/wp7998811.jpg",font_family:void 0}
,price:25e3,rarity:W.legendary,created_at:"2025-11-03",type:z.background,listed:!1,battlepass_season:3}
,{
id:"Dabloon_8_bp_s3",name:"100 Dabloons",description:"More free dabloons!",preview_emoji:"🪙",asset:{
color:void 0,icon:void 0,url:void 0,font_family:void 0}
,price:27e3,rarity:W.legendary,created_at:"2025-11-03",type:z.coin,listed:!1,battlepass_season:3}
,{
id:"Cupcake_cursor_bp_s3",name:"Cupcake Cursor",description:"Who wants a cupcake?",preview_emoji:"🧁",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/auto-draft/christmas-cupcake-dessert-cursor-32x32.png",font_family:void 0}
,price:3e4,rarity:W.legendary,created_at:"2025-11-03",type:z.cursor,listed:!1,battlepass_season:3}
,{
id:"Rudolf_Cursor_bp_s3",name:"Rudolf Cursor",description:"Won't you drive the sleigh tonight?",preview_emoji:"🦌",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/auto-draft/christmas-rudolf-santas-sleigh-cursor-32x32.png",font_family:void 0}
,price:33e3,rarity:W.exotic,created_at:"2025-11-03",type:z.cursor,listed:!1,battlepass_season:3}
,{
id:"Gingerbread_man_cursor_bp_s3",name:"Gingerbread Man Cursor",description:"You'll never catch me!",preview_emoji:"👨‍🍳",asset:{
color:void 0,icon:void 0,url:"https://sweezy-cursors.com/wp-content/uploads/cursor/auto-draft/christmas-gingerbread-man-house-cursor-32x32.png",font_family:void 0}
,price:35e3,rarity:W.exotic,created_at:"2025-11-03",type:z.cursor,listed:!1,battlepass_season:3}
,{
id:"Santa_frog_icon_bp_s3",name:"Santa Frog",description:"Ribbit",preview_emoji:"🐸",asset:{
color:void 0,icon:void 0,url:"https://media.tenor.com/3TWVdD8h-oUAAAAj/peepoween-peeposnow.gif",font_family:void 0}
,price:38e3,rarity:W.exotic,created_at:"2025-11-03",type:z.icon,listed:!1,battlepass_season:3}
,{
id:"Dabloon_4_bp_s3",name:"100 Dabloons",description:"More free dabloons!",preview_emoji:"🪙",asset:{
color:void 0,icon:void 0,url:void 0,font_family:void 0}
,price:38500,rarity:W.legendary,created_at:"2025-10-31",type:z.coin,listed:!1,battlepass_season:3}
,{
id:"Baby_Yoda_icon_bp_s3",name:"Santa Baby Yoda",description:"Jolly, your Christmas will be",preview_emoji:"🍪",asset:{
color:void 0,icon:void 0,url:"https://www.shutterstock.com/image-vector/christmas-card-baby-yoda-grogu-600nw-2394418753.jpg",font_family:void 0}
,price:39e3,rarity:W.exotic,created_at:"2025-11-03",type:z.icon,listed:!1,battlepass_season:3}
,{
id:"Santas_Helper_badge_bp_s3",name:"Santa's Helper",description:"Completed the entire season 3 Christmas Battlepass",preview_emoji:"🎅",asset:{
color:"green",icon:"suitcase",url:void 0,font_family:void 0}
,price:4e4,rarity:W.exotic,created_at:"2025-10-30",type:z.badge,listed:!1,battlepass_season:3}
],Gf={
streak_claim:{
amt:100,why:"streak_claim"}
,time_spent:{
amt:5,why:"time_spent"}
,app_played:{
amt:1,why:"app_played"}
,shop_purchase:{
amt:void 0,why:"shop_purchase"}
}
,jE=25,$E="https://cdn.jsdelivr.net/gh/duckmath/duckmath.github.io@main/backup_classes.json",LE="https://cdn.jsdelivr.net/gh/duckmath/duckmath.github.io@main/backup_categories.json",R2="https://maddox05.github.io/basic-ruffle-player",DE=["https://maddox05.github.io/basic-ruffle-player","https://r2.maddox.page","https://dmg-db.pages.dev","https://pub-8ba40c3fa5854d7490b82d9a8dd671d0.r2.dev","https://dmg-db-s3.s3.us-east-1.amazonaws.com"];
var Pv;
(function(r){
r.sfc32="sfc32",r.mulberry32="mulberry32",r.xoshiro128ss="xoshiro128ss"}
)(Pv||(Pv={
}
));
function NE(r,e){
var o;
if(!Array.isArray(r)||!e)return[];
let t=[];
if(r.length===0)return t.push(e),t;
let i=!1;
for(let a=0;
a<r.length;
a++)((o=r[a])==null?void 0:o.id)!==e.id?t.push(r[a]):(t.push(e),i=!0);
return i===!1&&t.push(e),t}
function P_(r){
if(!r)return null;
const e=Math.abs(new Date().getTime()-new Date(r))/864e5;
return e<0?0:e}
class I2{
constructor(e){
kr(this,"timeSince",null);
this.timeSince=P_(e)}
hasStreak(){
return!(this.timeSince==null||this.timeSince>2)}
canClaimStreak(){
return this.timeSince==null||this.timeSince>1}
}
function j2(r,e,t){
var i;
if(!Array.isArray(r))return null;
for(let o=0;
o<r.length;
o++)if(((i=r[o])==null?void 0:i[e])===t)return r[o];
return null}
function O_(r){
let e=window.location.hostname;
if(!(r||window.location.hostname.includes("localhost"))){
const t=e.split(".");
t.length===3?e=t[1]:t.length===2?e=t[0]:console.error("titleArray.length is not an expected length, got: ",t.length)}
return e[0].toUpperCase()+e.slice(1)}
function R_(r){
return r?r.replaceAll("-"," "):null}
function $2(r,e=""){
console.log("abBlank");
let t=window.open().document;
t.title=e;
let i=t.createElement("iframe");
i.width="100%",i.height="100%",i.style.position="fixed",i.style.top="0",i.style.left="0",i.src=r,t.body.appendChild(i)}
function L2(r,e){
var a;
if(!e||!e.length)return{
max_id:null,women:{
}
}
;
let t={
}
,i=0,o=null;
for(let u=0;
u<e.length;
u++){
const c=e[u];
t[c[r]]={
...c,count:((a=t==null?void 0:t[c[r]])==null?void 0:a.count)+1||1}
,t[c[r]].count>i&&(i=t[c[r]].count,o=c[r])}
return{
max_id:o,women:t}
}
async function ME(){
try{
return(await(await fetch("https://worldtimeapi.org/api/timezone/Etc/UTC")).json()).datetime.split(":")[0]===new Date().toISOString().split(":")[0]}
catch(r){
return console.error("Error fetching time:",r),!0}
}
function D2(r){
return new IE({
userId:r.user_id,icon:r.icon,username:r.username,createdAt:r.created_at,currentStreak:r.current_streak,highestStreak:r.longest_streak,appsPlayed:r.apps_played,timeSpent:r.time_spent,userAbout:r.user_about,badges:r.badges,whereFrom:r.where_from}
)}
function N2(r){
return new Promise(e=>setTimeout(e,r))}
function dd(r){
return C_.find(e=>r.item===e.id)}
function ui(r,e){
if(O_(!0).includes("Localhost"))return null;
try{
const i=JSON.parse(localStorage.getItem(`${
r}
_dlq`));
if(P_(i)>e)return null;
const o=JSON.parse(localStorage.getItem(r));
return!o||!Array.isArray(o)||!(o!=null&&o[0])?null:o}
catch(i){
return console.error("Error getting array cache:",i),null}
}
function Xn(r,e){
if(!(!r||!e||!Array.isArray(r)||!(r!=null&&r[0])))try{
localStorage.setItem(`${
e}
_dlq`,JSON.stringify(new Date().getTime())),localStorage.setItem(e,JSON.stringify(r))}
catch(t){
console.error("Error setting array cache:",t)}
}
function M2(){
const r=window.location.hostname;
return!!(r.includes(".gitlab.io")||r.includes("duckmath.org")||r.includes("quackprep.org"))}
function F2(r,e){
r(FE(e))}
function FE(r){
return r?`/class/${
r==null?void 0:r.toLowerCase()}
`:null}
function U2(r){
return JSON.parse(localStorage.getItem(r))}
function B2(r,e){
if(e)return localStorage.setItem(r,JSON.stringify(e))}
function I_(r){
if(!r)return"";
let e="";
for(let t=0;
t<r.length;
t++)t===0||r[t-1]==="-"?e+=r[t].toUpperCase():e+=r[t];
return e}
function z2(r){
if(!r)return null;
const e=I_(r);
return R_(e)}
function H2(r){
if(!r)return null;
const e=I_(r);
return R_(e)}
function q2(r){
return r?`/${
r.toLowerCase()}
`:null}
function V2(r){
return r.includes(`db.${
window.location.hostname}
`)?!0:DE.some(e=>r.includes(e))}
function W2(){
const r=window.location.hostname;
return!!(r.includes("localhost")||r.includes("quack-learn.")||r.includes("deepresearch2markdown.co")||r.includes("tinyexams.co")||r.includes("global.ssl.fastly.net"))}
const j_="store/LOADING",$_="store/DONE_LOADING";
function UE(r){
return{
type:j_,payload:r}
}
function Ov(r){
return{
type:$_,payload:r}
}
function Rv(r,e,t){
let i=structuredClone(r.loadingComps);
if(Array.isArray(e))for(let o=0;
o<e.length;
o++)i={
...i,[e[o]]:t}
;
else i={
...i,[e]:t}
;
return{
...r,loadingComps:i}
}
const BE={
loadingComps:{
}
}
;
function zE(r=BE,e){
switch(e.type){
case j_:return Rv(r,e.payload,!0);
case $_:return Rv(r,e.payload,!1);
default:return r}
}
function G2(r){
return r.loading.loadingComps}
function K2(r){
const e=r.loading.loadingComps;
return Object.values(e).some(t=>t===!0)}
function L_(r){
var e,t,i="";
if(typeof r=="string"||typeof r=="number")i+=r;
else if(typeof r=="object")if(Array.isArray(r)){
var o=r.length;
for(e=0;
e<o;
e++)r[e]&&(t=L_(r[e]))&&(i&&(i+=" "),i+=t)}
else for(t in r)r[t]&&(i&&(i+=" "),i+=t);
return i}
function si(){
for(var r,e,t=0,i="",o=arguments.length;
t<o;
t++)(r=arguments[t])&&(e=L_(r))&&(i&&(i+=" "),i+=e);
return i}
function HE(r){
if(typeof document>"u")return;
let e=document.head||document.getElementsByTagName("head")[0],t=document.createElement("style");
t.type="text/css",e.firstChild?e.insertBefore(t,e.firstChild):e.appendChild(t),t.styleSheet?t.styleSheet.cssText=r:t.appendChild(document.createTextNode(r))}
HE(`:root{
--toastify-color-light: #fff;
--toastify-color-dark: #121212;
--toastify-color-info: #3498db;
--toastify-color-success: #07bc0c;
--toastify-color-warning: #f1c40f;
--toastify-color-error: hsl(6, 78%, 57%);
--toastify-color-transparent: rgba(255, 255, 255, .7);
--toastify-icon-color-info: var(--toastify-color-info);
--toastify-icon-color-success: var(--toastify-color-success);
--toastify-icon-color-warning: var(--toastify-color-warning);
--toastify-icon-color-error: var(--toastify-color-error);
--toastify-container-width: fit-content;
--toastify-toast-width: 320px;
--toastify-toast-offset: 16px;
--toastify-toast-top: max(var(--toastify-toast-offset), env(safe-area-inset-top));
--toastify-toast-right: max(var(--toastify-toast-offset), env(safe-area-inset-right));
--toastify-toast-left: max(var(--toastify-toast-offset), env(safe-area-inset-left));
--toastify-toast-bottom: max(var(--toastify-toast-offset), env(safe-area-inset-bottom));
--toastify-toast-background: #fff;
--toastify-toast-padding: 14px;
--toastify-toast-min-height: 64px;
--toastify-toast-max-height: 800px;
--toastify-toast-bd-radius: 6px;
--toastify-toast-shadow: 0px 4px 12px rgba(0, 0, 0, .1);
--toastify-font-family: sans-serif;
--toastify-z-index: 9999;
--toastify-text-color-light: #757575;
--toastify-text-color-dark: #fff;
--toastify-text-color-info: #fff;
--toastify-text-color-success: #fff;
--toastify-text-color-warning: #fff;
--toastify-text-color-error: #fff;
--toastify-spinner-color: #616161;
--toastify-spinner-color-empty-area: #e0e0e0;
--toastify-color-progress-light: linear-gradient(to right, #4cd964, #5ac8fa, #007aff, #34aadc, #5856d6, #ff2d55);
--toastify-color-progress-dark: #bb86fc;
--toastify-color-progress-info: var(--toastify-color-info);
--toastify-color-progress-success: var(--toastify-color-success);
--toastify-color-progress-warning: var(--toastify-color-warning);
--toastify-color-progress-error: var(--toastify-color-error);
--toastify-color-progress-bgo: .2}
.Toastify__toast-container{
z-index:var(--toastify-z-index);
-webkit-transform:translate3d(0,0,var(--toastify-z-index));
position:fixed;
width:var(--toastify-container-width);
box-sizing:border-box;
color:#fff;
display:flex;
flex-direction:column}
.Toastify__toast-container--top-left{
top:var(--toastify-toast-top);
left:var(--toastify-toast-left)}
.Toastify__toast-container--top-center{
top:var(--toastify-toast-top);
left:50%;
transform:translate(-50%);
align-items:center}
.Toastify__toast-container--top-right{
top:var(--toastify-toast-top);
right:var(--toastify-toast-right);
align-items:end}
.Toastify__toast-container--bottom-left{
bottom:var(--toastify-toast-bottom);
left:var(--toastify-toast-left)}
.Toastify__toast-container--bottom-center{
bottom:var(--toastify-toast-bottom);
left:50%;
transform:translate(-50%);
align-items:center}
.Toastify__toast-container--bottom-right{
bottom:var(--toastify-toast-bottom);
right:var(--toastify-toast-right);
align-items:end}
.Toastify__toast{
--y: 0;
position:relative;
touch-action:none;
width:var(--toastify-toast-width);
min-height:var(--toastify-toast-min-height);
box-sizing:border-box;
margin-bottom:1rem;
padding:var(--toastify-toast-padding);
border-radius:var(--toastify-toast-bd-radius);
box-shadow:var(--toastify-toast-shadow);
max-height:var(--toastify-toast-max-height);
font-family:var(--toastify-font-family);
z-index:0;
display:flex;
flex:1 auto;
align-items:center;
word-break:break-word}
@media only screen and (max-width: 480px){
.Toastify__toast-container{
width:100vw;
left:env(safe-area-inset-left);
margin:0}
.Toastify__toast-container--top-left,.Toastify__toast-container--top-center,.Toastify__toast-container--top-right{
top:env(safe-area-inset-top);
transform:translate(0)}
.Toastify__toast-container--bottom-left,.Toastify__toast-container--bottom-center,.Toastify__toast-container--bottom-right{
bottom:env(safe-area-inset-bottom);
transform:translate(0)}
.Toastify__toast-container--rtl{
right:env(safe-area-inset-right);
left:initial}
.Toastify__toast{
--toastify-toast-width: 100%;
margin-bottom:0;
border-radius:0}
}
.Toastify__toast-container[data-stacked=true]{
width:var(--toastify-toast-width)}
.Toastify__toast--stacked{
position:absolute;
width:100%;
transform:translate3d(0,var(--y),0) scale(var(--s));
transition:transform .3s}
.Toastify__toast--stacked[data-collapsed] .Toastify__toast-body,.Toastify__toast--stacked[data-collapsed] .Toastify__close-button{
transition:opacity .1s}
.Toastify__toast--stacked[data-collapsed=false]{
overflow:visible}
.Toastify__toast--stacked[data-collapsed=true]:not(:last-child)>*{
opacity:0}
.Toastify__toast--stacked:after{
content:"";
position:absolute;
left:0;
right:0;
height:calc(var(--g) * 1px);
bottom:100%}
.Toastify__toast--stacked[data-pos=top]{
top:0}
.Toastify__toast--stacked[data-pos=bot]{
bottom:0}
.Toastify__toast--stacked[data-pos=bot].Toastify__toast--stacked:before{
transform-origin:top}
.Toastify__toast--stacked[data-pos=top].Toastify__toast--stacked:before{
transform-origin:bottom}
.Toastify__toast--stacked:before{
content:"";
position:absolute;
left:0;
right:0;
bottom:0;
height:100%;
transform:scaleY(3);
z-index:-1}
.Toastify__toast--rtl{
direction:rtl}
.Toastify__toast--close-on-click{
cursor:pointer}
.Toastify__toast-icon{
margin-inline-end:10px;
width:22px;
flex-shrink:0;
display:flex}
.Toastify--animate{
animation-fill-mode:both;
animation-duration:.5s}
.Toastify--animate-icon{
animation-fill-mode:both;
animation-duration:.3s}
.Toastify__toast-theme--dark{
background:var(--toastify-color-dark);
color:var(--toastify-text-color-dark)}
.Toastify__toast-theme--light,.Toastify__toast-theme--colored.Toastify__toast--default{
background:var(--toastify-color-light);
color:var(--toastify-text-color-light)}
.Toastify__toast-theme--colored.Toastify__toast--info{
color:var(--toastify-text-color-info);
background:var(--toastify-color-info)}
.Toastify__toast-theme--colored.Toastify__toast--success{
color:var(--toastify-text-color-success);
background:var(--toastify-color-success)}
.Toastify__toast-theme--colored.Toastify__toast--warning{
color:var(--toastify-text-color-warning);
background:var(--toastify-color-warning)}
.Toastify__toast-theme--colored.Toastify__toast--error{
color:var(--toastify-text-color-error);
background:var(--toastify-color-error)}
.Toastify__progress-bar-theme--light{
background:var(--toastify-color-progress-light)}
.Toastify__progress-bar-theme--dark{
background:var(--toastify-color-progress-dark)}
.Toastify__progress-bar--info{
background:var(--toastify-color-progress-info)}
.Toastify__progress-bar--success{
background:var(--toastify-color-progress-success)}
.Toastify__progress-bar--warning{
background:var(--toastify-color-progress-warning)}
.Toastify__progress-bar--error{
background:var(--toastify-color-progress-error)}
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--info,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--success,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--warning,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--error{
background:var(--toastify-color-transparent)}
.Toastify__close-button{
color:#fff;
position:absolute;
top:6px;
right:6px;
background:transparent;
outline:none;
border:none;
padding:0;
cursor:pointer;
opacity:.7;
transition:.3s ease;
z-index:1}
.Toastify__toast--rtl .Toastify__close-button{
left:6px;
right:unset}
.Toastify__close-button--light{
color:#000;
opacity:.3}
.Toastify__close-button>svg{
fill:currentColor;
height:16px;
width:14px}
.Toastify__close-button:hover,.Toastify__close-button:focus{
opacity:1}
@keyframes Toastify__trackProgress{
0%{
transform:scaleX(1)}
to{
transform:scaleX(0)}
}
.Toastify__progress-bar{
position:absolute;
bottom:0;
left:0;
width:100%;
height:100%;
z-index:1;
opacity:.7;
transform-origin:left}
.Toastify__progress-bar--animated{
animation:Toastify__trackProgress linear 1 forwards}
.Toastify__progress-bar--controlled{
transition:transform .2s}
.Toastify__progress-bar--rtl{
right:0;
left:initial;
transform-origin:right;
border-bottom-left-radius:initial}
.Toastify__progress-bar--wrp{
position:absolute;
overflow:hidden;
bottom:0;
left:0;
width:100%;
height:5px;
border-bottom-left-radius:var(--toastify-toast-bd-radius);
border-bottom-right-radius:var(--toastify-toast-bd-radius)}
.Toastify__progress-bar--wrp[data-hidden=true]{
opacity:0}
.Toastify__progress-bar--bg{
opacity:var(--toastify-color-progress-bgo);
width:100%;
height:100%}
.Toastify__spinner{
width:20px;
height:20px;
box-sizing:border-box;
border:2px solid;
border-radius:100%;
border-color:var(--toastify-spinner-color-empty-area);
border-right-color:var(--toastify-spinner-color);
animation:Toastify__spin .65s linear infinite}
@keyframes Toastify__bounceInRight{
0%,60%,75%,90%,to{
animation-timing-function:cubic-bezier(.215,.61,.355,1)}
0%{
opacity:0;
transform:translate3d(3000px,0,0)}
60%{
opacity:1;
transform:translate3d(-25px,0,0)}
75%{
transform:translate3d(10px,0,0)}
90%{
transform:translate3d(-5px,0,0)}
to{
transform:none}
}
@keyframes Toastify__bounceOutRight{
20%{
opacity:1;
transform:translate3d(-20px,var(--y),0)}
to{
opacity:0;
transform:translate3d(2000px,var(--y),0)}
}
@keyframes Toastify__bounceInLeft{
0%,60%,75%,90%,to{
animation-timing-function:cubic-bezier(.215,.61,.355,1)}
0%{
opacity:0;
transform:translate3d(-3000px,0,0)}
60%{
opacity:1;
transform:translate3d(25px,0,0)}
75%{
transform:translate3d(-10px,0,0)}
90%{
transform:translate3d(5px,0,0)}
to{
transform:none}
}
@keyframes Toastify__bounceOutLeft{
20%{
opacity:1;
transform:translate3d(20px,var(--y),0)}
to{
opacity:0;
transform:translate3d(-2000px,var(--y),0)}
}
@keyframes Toastify__bounceInUp{
0%,60%,75%,90%,to{
animation-timing-function:cubic-bezier(.215,.61,.355,1)}
0%{
opacity:0;
transform:translate3d(0,3000px,0)}
60%{
opacity:1;
transform:translate3d(0,-20px,0)}
75%{
transform:translate3d(0,10px,0)}
90%{
transform:translate3d(0,-5px,0)}
to{
transform:translateZ(0)}
}
@keyframes Toastify__bounceOutUp{
20%{
transform:translate3d(0,calc(var(--y) - 10px),0)}
40%,45%{
opacity:1;
transform:translate3d(0,calc(var(--y) + 20px),0)}
to{
opacity:0;
transform:translate3d(0,-2000px,0)}
}
@keyframes Toastify__bounceInDown{
0%,60%,75%,90%,to{
animation-timing-function:cubic-bezier(.215,.61,.355,1)}
0%{
opacity:0;
transform:translate3d(0,-3000px,0)}
60%{
opacity:1;
transform:translate3d(0,25px,0)}
75%{
transform:translate3d(0,-10px,0)}
90%{
transform:translate3d(0,5px,0)}
to{
transform:none}
}
@keyframes Toastify__bounceOutDown{
20%{
transform:translate3d(0,calc(var(--y) - 10px),0)}
40%,45%{
opacity:1;
transform:translate3d(0,calc(var(--y) + 20px),0)}
to{
opacity:0;
transform:translate3d(0,2000px,0)}
}
.Toastify__bounce-enter--top-left,.Toastify__bounce-enter--bottom-left{
animation-name:Toastify__bounceInLeft}
.Toastify__bounce-enter--top-right,.Toastify__bounce-enter--bottom-right{
animation-name:Toastify__bounceInRight}
.Toastify__bounce-enter--top-center{
animation-name:Toastify__bounceInDown}
.Toastify__bounce-enter--bottom-center{
animation-name:Toastify__bounceInUp}
.Toastify__bounce-exit--top-left,.Toastify__bounce-exit--bottom-left{
animation-name:Toastify__bounceOutLeft}
.Toastify__bounce-exit--top-right,.Toastify__bounce-exit--bottom-right{
animation-name:Toastify__bounceOutRight}
.Toastify__bounce-exit--top-center{
animation-name:Toastify__bounceOutUp}
.Toastify__bounce-exit--bottom-center{
animation-name:Toastify__bounceOutDown}
@keyframes Toastify__zoomIn{
0%{
opacity:0;
transform:scale3d(.3,.3,.3)}
50%{
opacity:1}
}
@keyframes Toastify__zoomOut{
0%{
opacity:1}
50%{
opacity:0;
transform:translate3d(0,var(--y),0) scale3d(.3,.3,.3)}
to{
opacity:0}
}
.Toastify__zoom-enter{
animation-name:Toastify__zoomIn}
.Toastify__zoom-exit{
animation-name:Toastify__zoomOut}
@keyframes Toastify__flipIn{
0%{
transform:perspective(400px) rotateX(90deg);
animation-timing-function:ease-in;
opacity:0}
40%{
transform:perspective(400px) rotateX(-20deg);
animation-timing-function:ease-in}
60%{
transform:perspective(400px) rotateX(10deg);
opacity:1}
80%{
transform:perspective(400px) rotateX(-5deg)}
to{
transform:perspective(400px)}
}
@keyframes Toastify__flipOut{
0%{
transform:translate3d(0,var(--y),0) perspective(400px)}
30%{
transform:translate3d(0,var(--y),0) perspective(400px) rotateX(-20deg);
opacity:1}
to{
transform:translate3d(0,var(--y),0) perspective(400px) rotateX(90deg);
opacity:0}
}
.Toastify__flip-enter{
animation-name:Toastify__flipIn}
.Toastify__flip-exit{
animation-name:Toastify__flipOut}
@keyframes Toastify__slideInRight{
0%{
transform:translate3d(110%,0,0);
visibility:visible}
to{
transform:translate3d(0,var(--y),0)}
}
@keyframes Toastify__slideInLeft{
0%{
transform:translate3d(-110%,0,0);
visibility:visible}
to{
transform:translate3d(0,var(--y),0)}
}
@keyframes Toastify__slideInUp{
0%{
transform:translate3d(0,110%,0);
visibility:visible}
to{
transform:translate3d(0,var(--y),0)}
}
@keyframes Toastify__slideInDown{
0%{
transform:translate3d(0,-110%,0);
visibility:visible}
to{
transform:translate3d(0,var(--y),0)}
}
@keyframes Toastify__slideOutRight{
0%{
transform:translate3d(0,var(--y),0)}
to{
visibility:hidden;
transform:translate3d(110%,var(--y),0)}
}
@keyframes Toastify__slideOutLeft{
0%{
transform:translate3d(0,var(--y),0)}
to{
visibility:hidden;
transform:translate3d(-110%,var(--y),0)}
}
@keyframes Toastify__slideOutDown{
0%{
transform:translate3d(0,var(--y),0)}
to{
visibility:hidden;
transform:translate3d(0,500px,0)}
}
@keyframes Toastify__slideOutUp{
0%{
transform:translate3d(0,var(--y),0)}
to{
visibility:hidden;
transform:translate3d(0,-500px,0)}
}
.Toastify__slide-enter--top-left,.Toastify__slide-enter--bottom-left{
animation-name:Toastify__slideInLeft}
.Toastify__slide-enter--top-right,.Toastify__slide-enter--bottom-right{
animation-name:Toastify__slideInRight}
.Toastify__slide-enter--top-center{
animation-name:Toastify__slideInDown}
.Toastify__slide-enter--bottom-center{
animation-name:Toastify__slideInUp}
.Toastify__slide-exit--top-left,.Toastify__slide-exit--bottom-left{
animation-name:Toastify__slideOutLeft;
animation-timing-function:ease-in;
animation-duration:.3s}
.Toastify__slide-exit--top-right,.Toastify__slide-exit--bottom-right{
animation-name:Toastify__slideOutRight;
animation-timing-function:ease-in;
animation-duration:.3s}
.Toastify__slide-exit--top-center{
animation-name:Toastify__slideOutUp;
animation-timing-function:ease-in;
animation-duration:.3s}
.Toastify__slide-exit--bottom-center{
animation-name:Toastify__slideOutDown;
animation-timing-function:ease-in;
animation-duration:.3s}
@keyframes Toastify__spin{
0%{
transform:rotate(0)}
to{
transform:rotate(360deg)}
}

`);
var Fo=r=>typeof r=="number"&&!isNaN(r),oi=r=>typeof r=="string",Gr=r=>typeof r=="function",qE=r=>oi(r)||Fo(r),Gd=r=>oi(r)||Gr(r)?r:null,VE=(r,e)=>r===!1||Fo(r)&&r>0?r:e,Kd=r=>x.isValidElement(r)||oi(r)||Gr(r)||Fo(r);
function WE(r,e,t=300){
let{
scrollHeight:i,style:o}
=r;
requestAnimationFrame(()=>{
o.minHeight="initial",o.height=i+"px",o.transition=`all ${
t}
ms`,requestAnimationFrame(()=>{
o.height="0",o.padding="0",o.margin="0",setTimeout(e,t)}
)}
)}
function GE({
enter:r,exit:e,appendPosition:t=!1,collapse:i=!0,collapseDuration:o=300}
){
return function({
children:a,position:u,preventExitTransition:c,done:f,nodeRef:h,isIn:g,playToast:m}
){
let y=t?`${
r}
--${
u}
`:r,w=t?`${
e}
--${
u}
`:e,E=x.useRef(0);
return x.useLayoutEffect(()=>{
let b=h.current,A=y.split(" "),C=P=>{
P.target===h.current&&(m(),b.removeEventListener("animationend",C),b.removeEventListener("animationcancel",C),E.current===0&&P.type!=="animationcancel"&&b.classList.remove(...A))}
;
b.classList.add(...A),b.addEventListener("animationend",C),b.addEventListener("animationcancel",C)}
,[]),x.useEffect(()=>{
let b=h.current,A=()=>{
b.removeEventListener("animationend",A),i?WE(b,f,o):f()}
;
g||(c?A():(E.current=1,b.className+=` ${
w}
`,b.addEventListener("animationend",A)))}
,[g]),we.createElement(we.Fragment,null,a)}
}
function Iv(r,e){
return{
content:D_(r.content,r.props),containerId:r.props.containerId,id:r.props.toastId,theme:r.props.theme,type:r.props.type,data:r.props.data||{
}
,isLoading:r.props.isLoading,icon:r.props.icon,reason:r.removalReason,status:e}
}
function D_(r,e,t=!1){
return x.isValidElement(r)&&!oi(r.type)?x.cloneElement(r,{
closeToast:e.closeToast,toastProps:e,data:e.data,isPaused:t}
):Gr(r)?r({
closeToast:e.closeToast,toastProps:e,data:e.data,isPaused:t}
):r}
function KE({
closeToast:r,theme:e,ariaLabel:t="close"}
){
return we.createElement("button",{
className:`Toastify__close-button Toastify__close-button--${
e}
`,type:"button",onClick:i=>{
i.stopPropagation(),r(!0)}
,"aria-label":t}
,we.createElement("svg",{
"aria-hidden":"true",viewBox:"0 0 14 16"}
,we.createElement("path",{
fillRule:"evenodd",d:"M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z"}
)))}
function JE({
delay:r,isRunning:e,closeToast:t,type:i="default",hide:o,className:a,controlledProgress:u,progress:c,rtl:f,isIn:h,theme:g}
){
let m=o||u&&c===0,y={
animationDuration:`${
r}
ms`,animationPlayState:e?"running":"paused"}
;
u&&(y.transform=`scaleX(${
c}
)`);
let w=si("Toastify__progress-bar",u?"Toastify__progress-bar--controlled":"Toastify__progress-bar--animated",`Toastify__progress-bar-theme--${
g}
`,`Toastify__progress-bar--${
i}
`,{
"Toastify__progress-bar--rtl":f}
),E=Gr(a)?a({
rtl:f,type:i,defaultClassName:w}
):si(w,a),b={
[u&&c>=1?"onTransitionEnd":"onAnimationEnd"]:u&&c<1?null:()=>{
h&&t()}
}
;
return we.createElement("div",{
className:"Toastify__progress-bar--wrp","data-hidden":m}
,we.createElement("div",{
className:`Toastify__progress-bar--bg Toastify__progress-bar-theme--${
g}
 Toastify__progress-bar--${
i}
`}
),we.createElement("div",{
role:"progressbar","aria-hidden":m?"true":"false","aria-label":"notification timer",className:E,style:y,...b}
))}
var YE=1,N_=()=>`${
YE++}
`;
function QE(r,e,t){
let i=1,o=0,a=[],u=[],c=e,f=new Map,h=new Set,g=P=>(h.add(P),()=>h.delete(P)),m=()=>{
u=Array.from(f.values()),h.forEach(P=>P())}
,y=({
containerId:P,toastId:S,updateId:$}
)=>{
let F=P?P!==r:r!==1,H=f.has(S)&&$==null;
return F||H}
,w=(P,S)=>{
f.forEach($=>{
var F;
(S==null||S===$.props.toastId)&&((F=$.toggle)==null||F.call($,P))}
)}
,E=P=>{
var S,$;
($=(S=P.props)==null?void 0:S.onClose)==null||$.call(S,P.removalReason),P.isActive=!1}
,b=P=>{
if(P==null)f.forEach(E);
else{
let S=f.get(P);
S&&E(S)}
m()}
,A=()=>{
o-=a.length,a=[]}
,C=P=>{
var S,$;
let{
toastId:F,updateId:H}
=P.props,V=H==null;
P.staleId&&f.delete(P.staleId),P.isActive=!0,f.set(F,P),m(),t(Iv(P,V?"added":"updated")),V&&(($=(S=P.props).onOpen)==null||$.call(S))}
;
return{
id:r,props:c,observe:g,toggle:w,removeToast:b,toasts:f,clearQueue:A,buildToast:(P,S)=>{
if(y(S))return;
let{
toastId:$,updateId:F,data:H,staleId:V,delay:G}
=S,le=F==null;
le&&o++;
let _e={
...c,style:c.toastStyle,key:i++,...Object.fromEntries(Object.entries(S).filter(([Pe,je])=>je!=null)),toastId:$,updateId:F,data:H,isIn:!1,className:Gd(S.className||c.toastClassName),progressClassName:Gd(S.progressClassName||c.progressClassName),autoClose:S.isLoading?!1:VE(S.autoClose,c.autoClose),closeToast(Pe){
f.get($).removalReason=Pe,b($)}
,deleteToast(){
let Pe=f.get($);
if(Pe!=null){
if(t(Iv(Pe,"removed")),f.delete($),o--,o<0&&(o=0),a.length>0){
C(a.shift());
return}
m()}
}
}
;
_e.closeButton=c.closeButton,S.closeButton===!1||Kd(S.closeButton)?_e.closeButton=S.closeButton:S.closeButton===!0&&(_e.closeButton=Kd(c.closeButton)?c.closeButton:!0);
let xe={
content:P,props:_e,staleId:V}
;
c.limit&&c.limit>0&&o>c.limit&&le?a.push(xe):Fo(G)?setTimeout(()=>{
C(xe)}
,G):C(xe)}
,setProps(P){
c=P}
,setToggle:(P,S)=>{
let $=f.get(P);
$&&($.toggle=S)}
,isToastActive:P=>{
var S;
return(S=f.get(P))==null?void 0:S.isActive}
,getSnapshot:()=>u}
}
var It=new Map,Co=[],Jd=new Set,XE=r=>Jd.forEach(e=>e(r)),M_=()=>It.size>0;
function ZE(){
Co.forEach(r=>U_(r.content,r.options)),Co=[]}
var ek=(r,{
containerId:e}
)=>{
var t;
return(t=It.get(e||1))==null?void 0:t.toasts.get(r)}
;
function F_(r,e){
var t;
if(e)return!!((t=It.get(e))!=null&&t.isToastActive(r));
let i=!1;
return It.forEach(o=>{
o.isToastActive(r)&&(i=!0)}
),i}
function tk(r){
if(!M_()){
Co=Co.filter(e=>r!=null&&e.options.toastId!==r);
return}
if(r==null||qE(r))It.forEach(e=>{
e.removeToast(r)}
);
else if(r&&("containerId"in r||"id"in r)){
let e=It.get(r.containerId);
e?e.removeToast(r.id):It.forEach(t=>{
t.removeToast(r.id)}
)}
}
var rk=(r={
}
)=>{
It.forEach(e=>{
e.props.limit&&(!r.containerId||e.id===r.containerId)&&e.clearQueue()}
)}
;
function U_(r,e){
Kd(r)&&(M_()||Co.push({
content:r,options:e}
),It.forEach(t=>{
t.buildToast(r,e)}
))}
function nk(r){
var e;
(e=It.get(r.containerId||1))==null||e.setToggle(r.id,r.fn)}
function B_(r,e){
It.forEach(t=>{
(e==null||!(e!=null&&e.containerId)||(e==null?void 0:e.containerId)===t.id)&&t.toggle(r,e==null?void 0:e.id)}
)}
function ik(r){
let e=r.containerId||1;
return{
subscribe(t){
let i=QE(e,r,XE);
It.set(e,i);
let o=i.observe(t);
return ZE(),()=>{
o(),It.delete(e)}
}
,setProps(t){
var i;
(i=It.get(e))==null||i.setProps(t)}
,getSnapshot(){
var t;
return(t=It.get(e))==null?void 0:t.getSnapshot()}
}
}
function sk(r){
return Jd.add(r),()=>{
Jd.delete(r)}
}
function ok(r){
return r&&(oi(r.toastId)||Fo(r.toastId))?r.toastId:N_()}
function Uo(r,e){
return U_(r,e),e.toastId}
function Yl(r,e){
return{
...e,type:e&&e.type||r,toastId:ok(e)}
}
function Ql(r){
return(e,t)=>Uo(e,Yl(r,t))}
function Ae(r,e){
return Uo(r,Yl("default",e))}
Ae.loading=(r,e)=>Uo(r,Yl("default",{
isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...e}
));
function ak(r,{
pending:e,error:t,success:i}
,o){
let a;
e&&(a=oi(e)?Ae.loading(e,o):Ae.loading(e.render,{
...o,...e}
));
let u={
isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null}
,c=(h,g,m)=>{
if(g==null){
Ae.dismiss(a);
return}
let y={
type:h,...u,...o,data:m}
,w=oi(g)?{
render:g}
:g;
return a?Ae.update(a,{
...y,...w}
):Ae(w.render,{
...y,...w}
),m}
,f=Gr(r)?r():r;
return f.then(h=>c("success",i,h)).catch(h=>c("error",t,h)),f}
Ae.promise=ak;
Ae.success=Ql("success");
Ae.info=Ql("info");
Ae.error=Ql("error");
Ae.warning=Ql("warning");
Ae.warn=Ae.warning;
Ae.dark=(r,e)=>Uo(r,Yl("default",{
theme:"dark",...e}
));
function lk(r){
tk(r)}
Ae.dismiss=lk;
Ae.clearWaitingQueue=rk;
Ae.isActive=F_;
Ae.update=(r,e={
}
)=>{
let t=ek(r,e);
if(t){
let{
props:i,content:o}
=t,a={
delay:100,...i,...e,toastId:e.toastId||r,updateId:N_()}
;
a.toastId!==r&&(a.staleId=r);
let u=a.render||o;
delete a.render,Uo(u,a)}
}
;
Ae.done=r=>{
Ae.update(r,{
progress:1}
)}
;
Ae.onChange=sk;
Ae.play=r=>B_(!0,r);
Ae.pause=r=>B_(!1,r);
function uk(r){
var e;
let{
subscribe:t,getSnapshot:i,setProps:o}
=x.useRef(ik(r)).current;
o(r);
let a=(e=x.useSyncExternalStore(t,i,i))==null?void 0:e.slice();
function u(c){
if(!a)return[];
let f=new Map;
return r.newestOnTop&&a.reverse(),a.forEach(h=>{
let{
position:g}
=h.props;
f.has(g)||f.set(g,[]),f.get(g).push(h)}
),Array.from(f,h=>c(h[0],h[1]))}
return{
getToastToRender:u,isToastActive:F_,count:a==null?void 0:a.length}
}
function ck(r){
let[e,t]=x.useState(!1),[i,o]=x.useState(!1),a=x.useRef(null),u=x.useRef({
start:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,didMove:!1}
).current,{
autoClose:c,pauseOnHover:f,closeToast:h,onClick:g,closeOnClick:m}
=r;
nk({
id:r.toastId,containerId:r.containerId,fn:t}
),x.useEffect(()=>{
if(r.pauseOnFocusLoss)return y(),()=>{
w()}
}
,[r.pauseOnFocusLoss]);
function y(){
document.hasFocus()||C(),window.addEventListener("focus",A),window.addEventListener("blur",C)}
function w(){
window.removeEventListener("focus",A),window.removeEventListener("blur",C)}
function E(V){
if(r.draggable===!0||r.draggable===V.pointerType){
P();
let G=a.current;
u.canCloseOnClick=!0,u.canDrag=!0,G.style.transition="none",r.draggableDirection==="x"?(u.start=V.clientX,u.removalDistance=G.offsetWidth*(r.draggablePercent/100)):(u.start=V.clientY,u.removalDistance=G.offsetHeight*(r.draggablePercent===80?r.draggablePercent*1.5:r.draggablePercent)/100)}
}
function b(V){
let{
top:G,bottom:le,left:_e,right:xe}
=a.current.getBoundingClientRect();
V.nativeEvent.type!=="touchend"&&r.pauseOnHover&&V.clientX>=_e&&V.clientX<=xe&&V.clientY>=G&&V.clientY<=le?C():A()}
function A(){
t(!0)}
function C(){
t(!1)}
function P(){
u.didMove=!1,document.addEventListener("pointermove",$),document.addEventListener("pointerup",F)}
function S(){
document.removeEventListener("pointermove",$),document.removeEventListener("pointerup",F)}
function $(V){
let G=a.current;
if(u.canDrag&&G){
u.didMove=!0,e&&C(),r.draggableDirection==="x"?u.delta=V.clientX-u.start:u.delta=V.clientY-u.start,u.start!==V.clientX&&(u.canCloseOnClick=!1);
let le=r.draggableDirection==="x"?`${
u.delta}
px, var(--y)`:`0, calc(${
u.delta}
px + var(--y))`;
G.style.transform=`translate3d(${
le}
,0)`,G.style.opacity=`${
1-Math.abs(u.delta/u.removalDistance)}
`}
}
function F(){
S();
let V=a.current;
if(u.canDrag&&u.didMove&&V){
if(u.canDrag=!1,Math.abs(u.delta)>u.removalDistance){
o(!0),r.closeToast(!0),r.collapseAll();
return}
V.style.transition="transform 0.2s, opacity 0.2s",V.style.removeProperty("transform"),V.style.removeProperty("opacity")}
}
let H={
onPointerDown:E,onPointerUp:b}
;
return c&&f&&(H.onMouseEnter=C,r.stacked||(H.onMouseLeave=A)),m&&(H.onClick=V=>{
g&&g(V),u.canCloseOnClick&&h(!0)}
),{
playToast:A,pauseToast:C,isRunning:e,preventExitTransition:i,toastRef:a,eventHandlers:H}
}
var dk=typeof window<"u"?x.useLayoutEffect:x.useEffect,Xl=({
theme:r,type:e,isLoading:t,...i}
)=>we.createElement("svg",{
viewBox:"0 0 24 24",width:"100%",height:"100%",fill:r==="colored"?"currentColor":`var(--toastify-icon-color-${
e}
)`,...i}
);
function fk(r){
return we.createElement(Xl,{
...r}
,we.createElement("path",{
d:"M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z"}
))}
function hk(r){
return we.createElement(Xl,{
...r}
,we.createElement("path",{
d:"M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z"}
))}
function pk(r){
return we.createElement(Xl,{
...r}
,we.createElement("path",{
d:"M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z"}
))}
function gk(r){
return we.createElement(Xl,{
...r}
,we.createElement("path",{
d:"M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z"}
))}
function vk(){
return we.createElement("div",{
className:"Toastify__spinner"}
)}
var Yd={
info:hk,warning:fk,success:pk,error:gk,spinner:vk}
,mk=r=>r in Yd;
function _k({
theme:r,type:e,isLoading:t,icon:i}
){
let o=null,a={
theme:r,type:e}
;
return i===!1||(Gr(i)?o=i({
...a,isLoading:t}
):x.isValidElement(i)?o=x.cloneElement(i,a):t?o=Yd.spinner():mk(e)&&(o=Yd[e](a))),o}
var yk=r=>{
let{
isRunning:e,preventExitTransition:t,toastRef:i,eventHandlers:o,playToast:a}
=ck(r),{
closeButton:u,children:c,autoClose:f,onClick:h,type:g,hideProgressBar:m,closeToast:y,transition:w,position:E,className:b,style:A,progressClassName:C,updateId:P,role:S,progress:$,rtl:F,toastId:H,deleteToast:V,isIn:G,isLoading:le,closeOnClick:_e,theme:xe,ariaLabel:Pe}
=r,je=si("Toastify__toast",`Toastify__toast-theme--${
xe}
`,`Toastify__toast--${
g}
`,{
"Toastify__toast--rtl":F}
,{
"Toastify__toast--close-on-click":_e}
),Ge=Gr(b)?b({
rtl:F,position:E,type:g,defaultClassName:je}
):si(je,b),Ke=_k(r),Je=!!$||!f,ke={
closeToast:y,type:g,theme:xe}
,K=null;
return u===!1||(Gr(u)?K=u(ke):x.isValidElement(u)?K=x.cloneElement(u,ke):K=KE(ke)),we.createElement(w,{
isIn:G,done:V,position:E,preventExitTransition:t,nodeRef:i,playToast:a}
,we.createElement("div",{
id:H,tabIndex:0,onClick:h,"data-in":G,className:Ge,...o,style:A,ref:i,...G&&{
role:S,"aria-label":Pe}
}
,Ke!=null&&we.createElement("div",{
className:si("Toastify__toast-icon",{
"Toastify--animate-icon Toastify__zoom-enter":!le}
)}
,Ke),D_(c,r,!e),K,!r.customProgressBar&&we.createElement(JE,{
...P&&!Je?{
key:`p-${
P}
`}
:{
}
,rtl:F,theme:xe,delay:f,isRunning:e,isIn:G,closeToast:y,hide:m,type:g,className:C,controlledProgress:Je,progress:$||0}
)))}
,wk=(r,e=!1)=>({
enter:`Toastify--animate Toastify__${
r}
-enter`,exit:`Toastify--animate Toastify__${
r}
-exit`,appendPosition:e}
),Ak=GE(wk("bounce",!0)),bk={
position:"top-right",transition:Ak,autoClose:5e3,closeButton:!0,pauseOnHover:!0,pauseOnFocusLoss:!0,draggable:"touch",draggablePercent:80,draggableDirection:"x",role:"alert",theme:"light","aria-label":"Notifications Alt+T",hotKeys:r=>r.altKey&&r.code==="KeyT"}
;
function Ek(r){
let e={
...bk,...r}
,t=r.stacked,[i,o]=x.useState(!0),a=x.useRef(null),{
getToastToRender:u,isToastActive:c,count:f}
=uk(e),{
className:h,style:g,rtl:m,containerId:y,hotKeys:w}
=e;
function E(A){
let C=si("Toastify__toast-container",`Toastify__toast-container--${
A}
`,{
"Toastify__toast-container--rtl":m}
);
return Gr(h)?h({
position:A,rtl:m,defaultClassName:C}
):si(C,Gd(h))}
function b(){
t&&(o(!0),Ae.play())}
return dk(()=>{
var A;
if(t){
let C=a.current.querySelectorAll('[data-in="true"]'),P=12,S=(A=e.position)==null?void 0:A.includes("top"),$=0,F=0;
Array.from(C).reverse().forEach((H,V)=>{
let G=H;
G.classList.add("Toastify__toast--stacked"),V>0&&(G.dataset.collapsed=`${
i}
`),G.dataset.pos||(G.dataset.pos=S?"top":"bot");
let le=$*(i?.2:1)+(i?0:P*V);
G.style.setProperty("--y",`${
S?le:le*-1}
px`),G.style.setProperty("--g",`${
P}
`),G.style.setProperty("--s",`${
1-(i?F:0)}
`),$+=G.offsetHeight,F+=.025}
)}
}
,[i,f,t]),x.useEffect(()=>{
function A(C){
var P;
let S=a.current;
w(C)&&((P=S.querySelector('[tabIndex="0"]'))==null||P.focus(),o(!1),Ae.pause()),C.key==="Escape"&&(document.activeElement===S||S!=null&&S.contains(document.activeElement))&&(o(!0),Ae.play())}
return document.addEventListener("keydown",A),()=>{
document.removeEventListener("keydown",A)}
}
,[w]),we.createElement("section",{
ref:a,className:"Toastify",id:y,onMouseEnter:()=>{
t&&(o(!1),Ae.pause())}
,onMouseLeave:b,"aria-live":"polite","aria-atomic":"false","aria-relevant":"additions text","aria-label":e["aria-label"]}
,u((A,C)=>{
let P=C.length?{
...g}
:{
...g,pointerEvents:"none"}
;
return we.createElement("div",{
tabIndex:-1,className:E(A),"data-stacked":t,style:P,key:`c-${
A}
`}
,C.map(({
content:S,props:$}
)=>we.createElement(yk,{
...$,stacked:t,collapseAll:b,isIn:c($.toastId,$.containerId),key:`t-${
$.key}
`}
,S)))}
))}
function Be(r,e,t,i={
hideError:!1,noticeOfSuccess:"",errorMsg:""}
){
return async function(o){
var a,u;
try{
if(!r)throw new Error("FATAL ERROR! No query given");
t&&o(UE(t));
const{
data:c,error:f}
=await r;
if(f)throw new Error(JSON.stringify({
supabase:f}
));
if(i!=null&&i.noticeOfSuccess&&Ae.success(i.noticeOfSuccess),Array.isArray(e))for(let h=0;
h<e.length;
h++)o({
type:e[h],payload:c}
);
else e&&o({
type:e,payload:c}
);
return o(Ov(t)),c}
catch(c){
if(t&&o(Ov(t)),i!=null&&i.hideError)throw c;
if(i!=null&&i.errorMsg)Ae.error(i==null?void 0:i.errorMsg);
else if((a=c==null?void 0:c.message)!=null&&a.includes("supabase")){
const f=JSON.parse(c==null?void 0:c.message);
console.error(f),Ae.error("server error: "+((u=f==null?void 0:f.supabase)==null?void 0:u.message))}
throw c}
}
}
var Qd=function(r,e){
return Qd=Object.setPrototypeOf||{
__proto__:[]}
instanceof Array&&function(t,i){
t.__proto__=i}
||function(t,i){
for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(t[o]=i[o])}
,Qd(r,e)}
;
function z_(r,e){
if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");
Qd(r,e);
function t(){
this.constructor=r}
r.prototype=e===null?Object.create(e):(t.prototype=e.prototype,new t)}
var Pl=function(){
return Pl=Object.assign||function(e){
for(var t,i=1,o=arguments.length;
i<o;
i++){
t=arguments[i];
for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a])}
return e}
,Pl.apply(this,arguments)}
;
function as(r,e){
var t={
}
;
for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&e.indexOf(i)<0&&(t[i]=r[i]);
if(r!=null&&typeof Object.getOwnPropertySymbols=="function")for(var o=0,i=Object.getOwnPropertySymbols(r);
o<i.length;
o++)e.indexOf(i[o])<0&&Object.prototype.propertyIsEnumerable.call(r,i[o])&&(t[i[o]]=r[i[o]]);
return t}
function H_(r,e,t,i){
var o=arguments.length,a=o<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,u;
if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(r,e,t,i);
else for(var c=r.length-1;
c>=0;
c--)(u=r[c])&&(a=(o<3?u(a):o>3?u(e,t,a):u(e,t))||a);
return o>3&&a&&Object.defineProperty(e,t,a),a}
function q_(r,e){
return function(t,i){
e(t,i,r)}
}
function V_(r,e,t,i,o,a){
function u(C){
if(C!==void 0&&typeof C!="function")throw new TypeError("Function expected");
return C}
for(var c=i.kind,f=c==="getter"?"get":c==="setter"?"set":"value",h=!e&&r?i.static?r:r.prototype:null,g=e||(h?Object.getOwnPropertyDescriptor(h,i.name):{
}
),m,y=!1,w=t.length-1;
w>=0;
w--){
var E={
}
;
for(var b in i)E[b]=b==="access"?{
}
:i[b];
for(var b in i.access)E.access[b]=i.access[b];
E.addInitializer=function(C){
if(y)throw new TypeError("Cannot add initializers after decoration has completed");
a.push(u(C||null))}
;
var A=(0,t[w])(c==="accessor"?{
get:g.get,set:g.set}
:g[f],E);
if(c==="accessor"){
if(A===void 0)continue;
if(A===null||typeof A!="object")throw new TypeError("Object expected");
(m=u(A.get))&&(g.get=m),(m=u(A.set))&&(g.set=m),(m=u(A.init))&&o.unshift(m)}
else(m=u(A))&&(c==="field"?o.unshift(m):g[f]=m)}
h&&Object.defineProperty(h,i.name,g),y=!0}
function W_(r,e,t){
for(var i=arguments.length>2,o=0;
o<e.length;
o++)t=i?e[o].call(r,t):e[o].call(r);
return i?t:void 0}
function G_(r){
return typeof r=="symbol"?r:"".concat(r)}
function K_(r,e,t){
return typeof e=="symbol"&&(e=e.description?"[".concat(e.description,"]"):""),Object.defineProperty(r,"name",{
configurable:!0,value:t?"".concat(t," ",e):e}
)}
function J_(r,e){
if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(r,e)}
function se(r,e,t,i){
function o(a){
return a instanceof t?a:new t(function(u){
u(a)}
)}
return new(t||(t=Promise))(function(a,u){
function c(g){
try{
h(i.next(g))}
catch(m){
u(m)}
}
function f(g){
try{
h(i.throw(g))}
catch(m){
u(m)}
}
function h(g){
g.done?a(g.value):o(g.value).then(c,f)}
h((i=i.apply(r,e||[])).next())}
)}
function Y_(r,e){
var t={
label:0,sent:function(){
if(a[0]&1)throw a[1];
return a[1]}
,trys:[],ops:[]}
,i,o,a,u=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);
return u.next=c(0),u.throw=c(1),u.return=c(2),typeof Symbol=="function"&&(u[Symbol.iterator]=function(){
return this}
),u;
function c(h){
return function(g){
return f([h,g])}
}
function f(h){
if(i)throw new TypeError("Generator is already executing.");
for(;
u&&(u=0,h[0]&&(t=0)),t;
)try{
if(i=1,o&&(a=h[0]&2?o.return:h[0]?o.throw||((a=o.return)&&a.call(o),0):o.next)&&!(a=a.call(o,h[1])).done)return a;
switch(o=0,a&&(h=[h[0]&2,a.value]),h[0]){
case 0:case 1:a=h;
break;
case 4:return t.label++,{
value:h[1],done:!1}
;
case 5:t.label++,o=h[1],h=[0];
continue;
case 7:h=t.ops.pop(),t.trys.pop();
continue;
default:if(a=t.trys,!(a=a.length>0&&a[a.length-1])&&(h[0]===6||h[0]===2)){
t=0;
continue}
if(h[0]===3&&(!a||h[1]>a[0]&&h[1]<a[3])){
t.label=h[1];
break}
if(h[0]===6&&t.label<a[1]){
t.label=a[1],a=h;
break}
if(a&&t.label<a[2]){
t.label=a[2],t.ops.push(h);
break}
a[2]&&t.ops.pop(),t.trys.pop();
continue}
h=e.call(r,t)}
catch(g){
h=[6,g],o=0}
finally{
i=a=0}
if(h[0]&5)throw h[1];
return{
value:h[0]?h[1]:void 0,done:!0}
}
}
var Zl=Object.create?(function(r,e,t,i){
i===void 0&&(i=t);
var o=Object.getOwnPropertyDescriptor(e,t);
(!o||("get"in o?!e.__esModule:o.writable||o.configurable))&&(o={
enumerable:!0,get:function(){
return e[t]}
}
),Object.defineProperty(r,i,o)}
):(function(r,e,t,i){
i===void 0&&(i=t),r[i]=e[t]}
);
function Q_(r,e){
for(var t in r)t!=="default"&&!Object.prototype.hasOwnProperty.call(e,t)&&Zl(e,r,t)}
function Ol(r){
var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&r[e],i=0;
if(t)return t.call(r);
if(r&&typeof r.length=="number")return{
next:function(){
return r&&i>=r.length&&(r=void 0),{
value:r&&r[i++],done:!r}
}
}
;
throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}
function Kf(r,e){
var t=typeof Symbol=="function"&&r[Symbol.iterator];
if(!t)return r;
var i=t.call(r),o,a=[],u;
try{
for(;
(e===void 0||e-- >0)&&!(o=i.next()).done;
)a.push(o.value)}
catch(c){
u={
error:c}
}
finally{
try{
o&&!o.done&&(t=i.return)&&t.call(i)}
finally{
if(u)throw u.error}
}
return a}
function X_(){
for(var r=[],e=0;
e<arguments.length;
e++)r=r.concat(Kf(arguments[e]));
return r}
function Z_(){
for(var r=0,e=0,t=arguments.length;
e<t;
e++)r+=arguments[e].length;
for(var i=Array(r),o=0,e=0;
e<t;
e++)for(var a=arguments[e],u=0,c=a.length;
u<c;
u++,o++)i[o]=a[u];
return i}
function ey(r,e,t){
if(t||arguments.length===2)for(var i=0,o=e.length,a;
i<o;
i++)(a||!(i in e))&&(a||(a=Array.prototype.slice.call(e,0,i)),a[i]=e[i]);
return r.concat(a||Array.prototype.slice.call(e))}
function ts(r){
return this instanceof ts?(this.v=r,this):new ts(r)}
function ty(r,e,t){
if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");
var i=t.apply(r,e||[]),o,a=[];
return o=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),c("next"),c("throw"),c("return",u),o[Symbol.asyncIterator]=function(){
return this}
,o;
function u(w){
return function(E){
return Promise.resolve(E).then(w,m)}
}
function c(w,E){
i[w]&&(o[w]=function(b){
return new Promise(function(A,C){
a.push([w,b,A,C])>1||f(w,b)}
)}
,E&&(o[w]=E(o[w])))}
function f(w,E){
try{
h(i[w](E))}
catch(b){
y(a[0][3],b)}
}
function h(w){
w.value instanceof ts?Promise.resolve(w.value.v).then(g,m):y(a[0][2],w)}
function g(w){
f("next",w)}
function m(w){
f("throw",w)}
function y(w,E){
w(E),a.shift(),a.length&&f(a[0][0],a[0][1])}
}
function ry(r){
var e,t;
return e={
}
,i("next"),i("throw",function(o){
throw o}
),i("return"),e[Symbol.iterator]=function(){
return this}
,e;
function i(o,a){
e[o]=r[o]?function(u){
return(t=!t)?{
value:ts(r[o](u)),done:!1}
:a?a(u):u}
:a}
}
function ny(r){
if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");
var e=r[Symbol.asyncIterator],t;
return e?e.call(r):(r=typeof Ol=="function"?Ol(r):r[Symbol.iterator](),t={
}
,i("next"),i("throw"),i("return"),t[Symbol.asyncIterator]=function(){
return this}
,t);
function i(a){
t[a]=r[a]&&function(u){
return new Promise(function(c,f){
u=r[a](u),o(c,f,u.done,u.value)}
)}
}
function o(a,u,c,f){
Promise.resolve(f).then(function(h){
a({
value:h,done:c}
)}
,u)}
}
function iy(r,e){
return Object.defineProperty?Object.defineProperty(r,"raw",{
value:e}
):r.raw=e,r}
var kk=Object.create?(function(r,e){
Object.defineProperty(r,"default",{
enumerable:!0,value:e}
)}
):function(r,e){
r.default=e}
,Xd=function(r){
return Xd=Object.getOwnPropertyNames||function(e){
var t=[];
for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[t.length]=i);
return t}
,Xd(r)}
;
function sy(r){
if(r&&r.__esModule)return r;
var e={
}
;
if(r!=null)for(var t=Xd(r),i=0;
i<t.length;
i++)t[i]!=="default"&&Zl(e,r,t[i]);
return kk(e,r),e}
function oy(r){
return r&&r.__esModule?r:{
default:r}
}
function ay(r,e,t,i){
if(t==="a"&&!i)throw new TypeError("Private accessor was defined without a getter");
if(typeof e=="function"?r!==e||!i:!e.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");
return t==="m"?i:t==="a"?i.call(r):i?i.value:e.get(r)}
function ly(r,e,t,i,o){
if(i==="m")throw new TypeError("Private method is not writable");
if(i==="a"&&!o)throw new TypeError("Private accessor was defined without a setter");
if(typeof e=="function"?r!==e||!o:!e.has(r))throw new TypeError("Cannot write private member to an object whose class did not declare it");
return i==="a"?o.call(r,t):o?o.value=t:e.set(r,t),t}
function uy(r,e){
if(e===null||typeof e!="object"&&typeof e!="function")throw new TypeError("Cannot use 'in' operator on non-object");
return typeof r=="function"?e===r:r.has(e)}
function cy(r,e,t){
if(e!=null){
if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");
var i,o;
if(t){
if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");
i=e[Symbol.asyncDispose]}
if(i===void 0){
if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");
i=e[Symbol.dispose],t&&(o=i)}
if(typeof i!="function")throw new TypeError("Object not disposable.");
o&&(i=function(){
try{
o.call(this)}
catch(a){
return Promise.reject(a)}
}
),r.stack.push({
value:e,dispose:i,async:t}
)}
else t&&r.stack.push({
async:!0}
);
return e}
var Sk=typeof SuppressedError=="function"?SuppressedError:function(r,e,t){
var i=new Error(t);
return i.name="SuppressedError",i.error=r,i.suppressed=e,i}
;
function dy(r){
function e(a){
r.error=r.hasError?new Sk(a,r.error,"An error was suppressed during disposal."):a,r.hasError=!0}
var t,i=0;
function o(){
for(;
t=r.stack.pop();
)try{
if(!t.async&&i===1)return i=0,r.stack.push(t),Promise.resolve().then(o);
if(t.dispose){
var a=t.dispose.call(t.value);
if(t.async)return i|=2,Promise.resolve(a).then(o,function(u){
return e(u),o()}
)}
else i|=1}
catch(u){
e(u)}
if(i===1)return r.hasError?Promise.reject(r.error):Promise.resolve();
if(r.hasError)throw r.error}
return o()}
function fy(r,e){
return typeof r=="string"&&/^\.\.?\//.test(r)?r.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i,function(t,i,o,a,u){
return i?e?".jsx":".js":o&&(!a||!u)?t:o+a+"."+u.toLowerCase()+"js"}
):r}
const Tk={
__extends:z_,__assign:Pl,__rest:as,__decorate:H_,__param:q_,__esDecorate:V_,__runInitializers:W_,__propKey:G_,__setFunctionName:K_,__metadata:J_,__awaiter:se,__generator:Y_,__createBinding:Zl,__exportStar:Q_,__values:Ol,__read:Kf,__spread:X_,__spreadArrays:Z_,__spreadArray:ey,__await:ts,__asyncGenerator:ty,__asyncDelegator:ry,__asyncValues:ny,__makeTemplateObject:iy,__importStar:sy,__importDefault:oy,__classPrivateFieldGet:ay,__classPrivateFieldSet:ly,__classPrivateFieldIn:uy,__addDisposableResource:cy,__disposeResources:dy,__rewriteRelativeImportExtension:fy}
,xk=Object.freeze(Object.defineProperty({
__proto__:null,__addDisposableResource:cy,get __assign(){
return Pl}
,__asyncDelegator:ry,__asyncGenerator:ty,__asyncValues:ny,__await:ts,__awaiter:se,__classPrivateFieldGet:ay,__classPrivateFieldIn:uy,__classPrivateFieldSet:ly,__createBinding:Zl,__decorate:H_,__disposeResources:dy,__esDecorate:V_,__exportStar:Q_,__extends:z_,__generator:Y_,__importDefault:oy,__importStar:sy,__makeTemplateObject:iy,__metadata:J_,__param:q_,__propKey:G_,__read:Kf,__rest:as,__rewriteRelativeImportExtension:fy,__runInitializers:W_,__setFunctionName:K_,__spread:X_,__spreadArray:ey,__spreadArrays:Z_,__values:Ol,default:Tk}
,Symbol.toStringTag,{
value:"Module"}
)),Ck="modulepreload",Pk=function(r){
return"/"+r}
,jv={
}
,Te=function(e,t,i){
let o=Promise.resolve();
if(t&&t.length>0){
let u=function(h){
return Promise.all(h.map(g=>Promise.resolve(g).then(m=>({
status:"fulfilled",value:m}
),m=>({
status:"rejected",reason:m}
))))}
;
document.getElementsByTagName("link");
const c=document.querySelector("meta[property=csp-nonce]"),f=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));
o=u(t.map(h=>{
if(h=Pk(h),h in jv)return;
jv[h]=!0;
const g=h.endsWith(".css"),m=g?'[rel="stylesheet"]':"";
if(document.querySelector(`link[href="${
h}
"]${
m}
`))return;
const y=document.createElement("link");
if(y.rel=g?"stylesheet":Ck,g||(y.as="script"),y.crossOrigin="",y.href=h,f&&y.setAttribute("nonce",f),document.head.appendChild(y),g)return new Promise((w,E)=>{
y.addEventListener("load",w),y.addEventListener("error",()=>E(new Error(`Unable to preload CSS for ${
h}
`)))}
)}
))}
function a(u){
const c=new Event("vite:preloadError",{
cancelable:!0}
);
if(c.payload=u,window.dispatchEvent(c),!c.defaultPrevented)throw u}
return o.then(u=>{
for(const c of u||[])c.status==="rejected"&&a(c.reason);
return e().catch(a)}
)}
,Ok=r=>{
let e;
return r?e=r:typeof fetch>"u"?e=(...t)=>Te(async()=>{
const{
default:i}
=await Promise.resolve().then(()=>ci);
return{
default:i}
}
,void 0).then(({
default:i}
)=>i(...t)):e=fetch,(...t)=>e(...t)}
;
class Jf extends Error{
constructor(e,t="FunctionsError",i){
super(e),this.name=t,this.context=i}
}
class $v extends Jf{
constructor(e){
super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}
}
class Lv extends Jf{
constructor(e){
super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}
}
class Dv extends Jf{
constructor(e){
super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}
}
var Zd;
(function(r){
r.Any="any",r.ApNortheast1="ap-northeast-1",r.ApNortheast2="ap-northeast-2",r.ApSouth1="ap-south-1",r.ApSoutheast1="ap-southeast-1",r.ApSoutheast2="ap-southeast-2",r.CaCentral1="ca-central-1",r.EuCentral1="eu-central-1",r.EuWest1="eu-west-1",r.EuWest2="eu-west-2",r.EuWest3="eu-west-3",r.SaEast1="sa-east-1",r.UsEast1="us-east-1",r.UsWest1="us-west-1",r.UsWest2="us-west-2"}
)(Zd||(Zd={
}
));
class Rk{
constructor(e,{
headers:t={
}
,customFetch:i,region:o=Zd.Any}
={
}
){
this.url=e,this.headers=t,this.region=o,this.fetch=Ok(i)}
setAuth(e){
this.headers.Authorization=`Bearer ${
e}
`}
invoke(e){
return se(this,arguments,void 0,function*(t,i={
}
){
var o;
try{
const{
headers:a,method:u,body:c,signal:f}
=i;
let h={
}
,{
region:g}
=i;
g||(g=this.region);
const m=new URL(`${
this.url}
/${
t}
`);
g&&g!=="any"&&(h["x-region"]=g,m.searchParams.set("forceFunctionRegion",g));
let y;
c&&(a&&!Object.prototype.hasOwnProperty.call(a,"Content-Type")||!a)?typeof Blob<"u"&&c instanceof Blob||c instanceof ArrayBuffer?(h["Content-Type"]="application/octet-stream",y=c):typeof c=="string"?(h["Content-Type"]="text/plain",y=c):typeof FormData<"u"&&c instanceof FormData?y=c:(h["Content-Type"]="application/json",y=JSON.stringify(c)):y=c;
const w=yield this.fetch(m.toString(),{
method:u||"POST",headers:Object.assign(Object.assign(Object.assign({
}
,h),this.headers),a),body:y,signal:f}
).catch(C=>{
throw C.name==="AbortError"?C:new $v(C)}
),E=w.headers.get("x-relay-error");
if(E&&E==="true")throw new Lv(w);
if(!w.ok)throw new Dv(w);
let b=((o=w.headers.get("Content-Type"))!==null&&o!==void 0?o:"text/plain").split(";
")[0].trim(),A;
return b==="application/json"?A=yield w.json():b==="application/octet-stream"||b==="application/pdf"?A=yield w.blob():b==="text/event-stream"?A=w:b==="multipart/form-data"?A=yield w.formData():A=yield w.text(),{
data:A,error:null,response:w}
}
catch(a){
return a instanceof Error&&a.name==="AbortError"?{
data:null,error:new $v(a)}
:{
data:null,error:a,response:a instanceof Dv||a instanceof Lv?a.context:void 0}
}
}
)}
}
var Tt={
}
;
const ls=y_(xk);
var nl={
}
,il={
}
,sl={
}
,ol={
}
,al={
}
,Ik=function(){
if(typeof self<"u")return self;
if(typeof window<"u")return window;
if(typeof global<"u")return global;
throw new Error("unable to locate global object")}
,rs=Ik();
const jk=rs.fetch,hy=rs.fetch.bind(rs),py=rs.Headers,$k=rs.Request,Lk=rs.Response,ci=Object.freeze(Object.defineProperty({
__proto__:null,Headers:py,Request:$k,Response:Lk,default:hy,fetch:jk}
,Symbol.toStringTag,{
value:"Module"}
)),Dk=y_(ci);
var ll={
}
,Nv;
function gy(){
if(Nv)return ll;
Nv=1,Object.defineProperty(ll,"__esModule",{
value:!0}
);
class r extends Error{
constructor(t){
super(t.message),this.name="PostgrestError",this.details=t.details,this.hint=t.hint,this.code=t.code}
}
return ll.default=r,ll}
var Mv;
function vy(){
if(Mv)return al;
Mv=1,Object.defineProperty(al,"__esModule",{
value:!0}
);
const r=ls,e=r.__importDefault(Dk),t=r.__importDefault(gy());
class i{
constructor(a){
var u,c;
this.shouldThrowOnError=!1,this.method=a.method,this.url=a.url,this.headers=new Headers(a.headers),this.schema=a.schema,this.body=a.body,this.shouldThrowOnError=(u=a.shouldThrowOnError)!==null&&u!==void 0?u:!1,this.signal=a.signal,this.isMaybeSingle=(c=a.isMaybeSingle)!==null&&c!==void 0?c:!1,a.fetch?this.fetch=a.fetch:typeof fetch>"u"?this.fetch=e.default:this.fetch=fetch}
throwOnError(){
return this.shouldThrowOnError=!0,this}
setHeader(a,u){
return this.headers=new Headers(this.headers),this.headers.set(a,u),this}
then(a,u){
this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers.set("Accept-Profile",this.schema):this.headers.set("Content-Profile",this.schema)),this.method!=="GET"&&this.method!=="HEAD"&&this.headers.set("Content-Type","application/json");
const c=this.fetch;
let f=c(this.url.toString(),{
method:this.method,headers:this.headers,body:JSON.stringify(this.body),signal:this.signal}
).then(async h=>{
var g,m,y,w;
let E=null,b=null,A=null,C=h.status,P=h.statusText;
if(h.ok){
if(this.method!=="HEAD"){
const H=await h.text();
H===""||(this.headers.get("Accept")==="text/csv"||this.headers.get("Accept")&&(!((g=this.headers.get("Accept"))===null||g===void 0)&&g.includes("application/vnd.pgrst.plan+text"))?b=H:b=JSON.parse(H))}
const $=(m=this.headers.get("Prefer"))===null||m===void 0?void 0:m.match(/count=(exact|planned|estimated)/),F=(y=h.headers.get("content-range"))===null||y===void 0?void 0:y.split("/");
$&&F&&F.length>1&&(A=parseInt(F[1])),this.isMaybeSingle&&this.method==="GET"&&Array.isArray(b)&&(b.length>1?(E={
code:"PGRST116",details:`Results contain ${
b.length}
 rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"}
,b=null,A=null,C=406,P="Not Acceptable"):b.length===1?b=b[0]:b=null)}
else{
const $=await h.text();
try{
E=JSON.parse($),Array.isArray(E)&&h.status===404&&(b=[],E=null,C=200,P="OK")}
catch{
h.status===404&&$===""?(C=204,P="No Content"):E={
message:$}
}
if(E&&this.isMaybeSingle&&(!((w=E==null?void 0:E.details)===null||w===void 0)&&w.includes("0 rows"))&&(E=null,C=200,P="OK"),E&&this.shouldThrowOnError)throw new t.default(E)}
return{
error:E,data:b,count:A,status:C,statusText:P}
}
);
return this.shouldThrowOnError||(f=f.catch(h=>{
var g,m,y;
return{
error:{
message:`${
(g=h==null?void 0:h.name)!==null&&g!==void 0?g:"FetchError"}
: ${
h==null?void 0:h.message}
`,details:`${
(m=h==null?void 0:h.stack)!==null&&m!==void 0?m:""}
`,hint:"",code:`${
(y=h==null?void 0:h.code)!==null&&y!==void 0?y:""}
`}
,data:null,count:null,status:0,statusText:""}
}
)),f.then(a,u)}
returns(){
return this}
overrideTypes(){
return this}
}
return al.default=i,al}
var Fv;
function my(){
if(Fv)return ol;
Fv=1,Object.defineProperty(ol,"__esModule",{
value:!0}
);
const e=ls.__importDefault(vy());
class t extends e.default{
select(o){
let a=!1;
const u=(o??"*").split("").map(c=>/\s/.test(c)&&!a?"":(c==='"'&&(a=!a),c)).join("");
return this.url.searchParams.set("select",u),this.headers.append("Prefer","return=representation"),this}
order(o,{
ascending:a=!0,nullsFirst:u,foreignTable:c,referencedTable:f=c}
={
}
){
const h=f?`${
f}
.order`:"order",g=this.url.searchParams.get(h);
return this.url.searchParams.set(h,`${
g?`${
g}
,`:""}
${
o}
.${
a?"asc":"desc"}
${
u===void 0?"":u?".nullsfirst":".nullslast"}
`),this}
limit(o,{
foreignTable:a,referencedTable:u=a}
={
}
){
const c=typeof u>"u"?"limit":`${
u}
.limit`;
return this.url.searchParams.set(c,`${
o}
`),this}
range(o,a,{
foreignTable:u,referencedTable:c=u}
={
}
){
const f=typeof c>"u"?"offset":`${
c}
.offset`,h=typeof c>"u"?"limit":`${
c}
.limit`;
return this.url.searchParams.set(f,`${
o}
`),this.url.searchParams.set(h,`${
a-o+1}
`),this}
abortSignal(o){
return this.signal=o,this}
single(){
return this.headers.set("Accept","application/vnd.pgrst.object+json"),this}
maybeSingle(){
return this.method==="GET"?this.headers.set("Accept","application/json"):this.headers.set("Accept","application/vnd.pgrst.object+json"),this.isMaybeSingle=!0,this}
csv(){
return this.headers.set("Accept","text/csv"),this}
geojson(){
return this.headers.set("Accept","application/geo+json"),this}
explain({
analyze:o=!1,verbose:a=!1,settings:u=!1,buffers:c=!1,wal:f=!1,format:h="text"}
={
}
){
var g;
const m=[o?"analyze":null,a?"verbose":null,u?"settings":null,c?"buffers":null,f?"wal":null].filter(Boolean).join("|"),y=(g=this.headers.get("Accept"))!==null&&g!==void 0?g:"application/json";
return this.headers.set("Accept",`application/vnd.pgrst.plan+${
h}
;
 for="${
y}
";
 options=${
m}
;
`),h==="json"?this:this}
rollback(){
return this.headers.append("Prefer","tx=rollback"),this}
returns(){
return this}
maxAffected(o){
return this.headers.append("Prefer","handling=strict"),this.headers.append("Prefer",`max-affected=${
o}
`),this}
}
return ol.default=t,ol}
var Uv;
function Yf(){
if(Uv)return sl;
Uv=1,Object.defineProperty(sl,"__esModule",{
value:!0}
);
const e=ls.__importDefault(my());
class t extends e.default{
eq(o,a){
return this.url.searchParams.append(o,`eq.${
a}
`),this}
neq(o,a){
return this.url.searchParams.append(o,`neq.${
a}
`),this}
gt(o,a){
return this.url.searchParams.append(o,`gt.${
a}
`),this}
gte(o,a){
return this.url.searchParams.append(o,`gte.${
a}
`),this}
lt(o,a){
return this.url.searchParams.append(o,`lt.${
a}
`),this}
lte(o,a){
return this.url.searchParams.append(o,`lte.${
a}
`),this}
like(o,a){
return this.url.searchParams.append(o,`like.${
a}
`),this}
likeAllOf(o,a){
return this.url.searchParams.append(o,`like(all).{
${
a.join(",")}
}
`),this}
likeAnyOf(o,a){
return this.url.searchParams.append(o,`like(any).{
${
a.join(",")}
}
`),this}
ilike(o,a){
return this.url.searchParams.append(o,`ilike.${
a}
`),this}
ilikeAllOf(o,a){
return this.url.searchParams.append(o,`ilike(all).{
${
a.join(",")}
}
`),this}
ilikeAnyOf(o,a){
return this.url.searchParams.append(o,`ilike(any).{
${
a.join(",")}
}
`),this}
is(o,a){
return this.url.searchParams.append(o,`is.${
a}
`),this}
in(o,a){
const u=Array.from(new Set(a)).map(c=>typeof c=="string"&&new RegExp("[,()]").test(c)?`"${
c}
"`:`${
c}
`).join(",");
return this.url.searchParams.append(o,`in.(${
u}
)`),this}
contains(o,a){
return typeof a=="string"?this.url.searchParams.append(o,`cs.${
a}
`):Array.isArray(a)?this.url.searchParams.append(o,`cs.{
${
a.join(",")}
}
`):this.url.searchParams.append(o,`cs.${
JSON.stringify(a)}
`),this}
containedBy(o,a){
return typeof a=="string"?this.url.searchParams.append(o,`cd.${
a}
`):Array.isArray(a)?this.url.searchParams.append(o,`cd.{
${
a.join(",")}
}
`):this.url.searchParams.append(o,`cd.${
JSON.stringify(a)}
`),this}
rangeGt(o,a){
return this.url.searchParams.append(o,`sr.${
a}
`),this}
rangeGte(o,a){
return this.url.searchParams.append(o,`nxl.${
a}
`),this}
rangeLt(o,a){
return this.url.searchParams.append(o,`sl.${
a}
`),this}
rangeLte(o,a){
return this.url.searchParams.append(o,`nxr.${
a}
`),this}
rangeAdjacent(o,a){
return this.url.searchParams.append(o,`adj.${
a}
`),this}
overlaps(o,a){
return typeof a=="string"?this.url.searchParams.append(o,`ov.${
a}
`):this.url.searchParams.append(o,`ov.{
${
a.join(",")}
}
`),this}
textSearch(o,a,{
config:u,type:c}
={
}
){
let f="";
c==="plain"?f="pl":c==="phrase"?f="ph":c==="websearch"&&(f="w");
const h=u===void 0?"":`(${
u}
)`;
return this.url.searchParams.append(o,`${
f}
fts${
h}
.${
a}
`),this}
match(o){
return Object.entries(o).forEach(([a,u])=>{
this.url.searchParams.append(a,`eq.${
u}
`)}
),this}
not(o,a,u){
return this.url.searchParams.append(o,`not.${
a}
.${
u}
`),this}
or(o,{
foreignTable:a,referencedTable:u=a}
={
}
){
const c=u?`${
u}
.or`:"or";
return this.url.searchParams.append(c,`(${
o}
)`),this}
filter(o,a,u){
return this.url.searchParams.append(o,`${
a}
.${
u}
`),this}
}
return sl.default=t,sl}
var Bv;
function _y(){
if(Bv)return il;
Bv=1,Object.defineProperty(il,"__esModule",{
value:!0}
);
const e=ls.__importDefault(Yf());
class t{
constructor(o,{
headers:a={
}
,schema:u,fetch:c}
){
this.url=o,this.headers=new Headers(a),this.schema=u,this.fetch=c}
select(o,a){
const{
head:u=!1,count:c}
=a??{
}
,f=u?"HEAD":"GET";
let h=!1;
const g=(o??"*").split("").map(m=>/\s/.test(m)&&!h?"":(m==='"'&&(h=!h),m)).join("");
return this.url.searchParams.set("select",g),c&&this.headers.append("Prefer",`count=${
c}
`),new e.default({
method:f,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch}
)}
insert(o,{
count:a,defaultToNull:u=!0}
={
}
){
var c;
const f="POST";
if(a&&this.headers.append("Prefer",`count=${
a}
`),u||this.headers.append("Prefer","missing=default"),Array.isArray(o)){
const h=o.reduce((g,m)=>g.concat(Object.keys(m)),[]);
if(h.length>0){
const g=[...new Set(h)].map(m=>`"${
m}
"`);
this.url.searchParams.set("columns",g.join(","))}
}
return new e.default({
method:f,url:this.url,headers:this.headers,schema:this.schema,body:o,fetch:(c=this.fetch)!==null&&c!==void 0?c:fetch}
)}
upsert(o,{
onConflict:a,ignoreDuplicates:u=!1,count:c,defaultToNull:f=!0}
={
}
){
var h;
const g="POST";
if(this.headers.append("Prefer",`resolution=${
u?"ignore":"merge"}
-duplicates`),a!==void 0&&this.url.searchParams.set("on_conflict",a),c&&this.headers.append("Prefer",`count=${
c}
`),f||this.headers.append("Prefer","missing=default"),Array.isArray(o)){
const m=o.reduce((y,w)=>y.concat(Object.keys(w)),[]);
if(m.length>0){
const y=[...new Set(m)].map(w=>`"${
w}
"`);
this.url.searchParams.set("columns",y.join(","))}
}
return new e.default({
method:g,url:this.url,headers:this.headers,schema:this.schema,body:o,fetch:(h=this.fetch)!==null&&h!==void 0?h:fetch}
)}
update(o,{
count:a}
={
}
){
var u;
const c="PATCH";
return a&&this.headers.append("Prefer",`count=${
a}
`),new e.default({
method:c,url:this.url,headers:this.headers,schema:this.schema,body:o,fetch:(u=this.fetch)!==null&&u!==void 0?u:fetch}
)}
delete({
count:o}
={
}
){
var a;
const u="DELETE";
return o&&this.headers.append("Prefer",`count=${
o}
`),new e.default({
method:u,url:this.url,headers:this.headers,schema:this.schema,fetch:(a=this.fetch)!==null&&a!==void 0?a:fetch}
)}
}
return il.default=t,il}
var zv;
function Nk(){
if(zv)return nl;
zv=1,Object.defineProperty(nl,"__esModule",{
value:!0}
);
const r=ls,e=r.__importDefault(_y()),t=r.__importDefault(Yf());
class i{
constructor(a,{
headers:u={
}
,schema:c,fetch:f}
={
}
){
this.url=a,this.headers=new Headers(u),this.schemaName=c,this.fetch=f}
from(a){
const u=new URL(`${
this.url}
/${
a}
`);
return new e.default(u,{
headers:new Headers(this.headers),schema:this.schemaName,fetch:this.fetch}
)}
schema(a){
return new i(this.url,{
headers:this.headers,schema:a,fetch:this.fetch}
)}
rpc(a,u={
}
,{
head:c=!1,get:f=!1,count:h}
={
}
){
var g;
let m;
const y=new URL(`${
this.url}
/rpc/${
a}
`);
let w;
c||f?(m=c?"HEAD":"GET",Object.entries(u).filter(([b,A])=>A!==void 0).map(([b,A])=>[b,Array.isArray(A)?`{
${
A.join(",")}
}
`:`${
A}
`]).forEach(([b,A])=>{
y.searchParams.append(b,A)}
)):(m="POST",w=u);
const E=new Headers(this.headers);
return h&&E.set("Prefer",`count=${
h}
`),new t.default({
method:m,url:y,headers:E,schema:this.schemaName,body:w,fetch:(g=this.fetch)!==null&&g!==void 0?g:fetch}
)}
}
return nl.default=i,nl}
var Hv;
function Mk(){
if(Hv)return Tt;
Hv=1,Object.defineProperty(Tt,"__esModule",{
value:!0}
),Tt.PostgrestError=Tt.PostgrestBuilder=Tt.PostgrestTransformBuilder=Tt.PostgrestFilterBuilder=Tt.PostgrestQueryBuilder=Tt.PostgrestClient=void 0;
const r=ls,e=r.__importDefault(Nk());
Tt.PostgrestClient=e.default;
const t=r.__importDefault(_y());
Tt.PostgrestQueryBuilder=t.default;
const i=r.__importDefault(Yf());
Tt.PostgrestFilterBuilder=i.default;
const o=r.__importDefault(my());
Tt.PostgrestTransformBuilder=o.default;
const a=r.__importDefault(vy());
Tt.PostgrestBuilder=a.default;
const u=r.__importDefault(gy());
return Tt.PostgrestError=u.default,Tt.default={
PostgrestClient:e.default,PostgrestQueryBuilder:t.default,PostgrestFilterBuilder:i.default,PostgrestTransformBuilder:o.default,PostgrestBuilder:a.default,PostgrestError:u.default}
,Tt}
var Fk=Mk();
const Uk=Mo(Fk),{
PostgrestClient:Bk,PostgrestQueryBuilder:J2,PostgrestFilterBuilder:Y2,PostgrestTransformBuilder:Q2,PostgrestBuilder:X2,PostgrestError:Z2}
=Uk;
class zk{
static detectEnvironment(){
var e;
if(typeof WebSocket<"u")return{
type:"native",constructor:WebSocket}
;
if(typeof globalThis<"u"&&typeof globalThis.WebSocket<"u")return{
type:"native",constructor:globalThis.WebSocket}
;
if(typeof global<"u"&&typeof global.WebSocket<"u")return{
type:"native",constructor:global.WebSocket}
;
if(typeof globalThis<"u"&&typeof globalThis.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{
type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."}
;
if(typeof globalThis<"u"&&globalThis.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{
type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."}
;
if(typeof process<"u"){
const t=process.versions;
if(t&&t.node){
const i=t.node,o=parseInt(i.replace(/^v/,"").split(".")[0]);
return o>=22?typeof globalThis.WebSocket<"u"?{
type:"native",constructor:globalThis.WebSocket}
:{
type:"unsupported",error:`Node.js ${
o}
 detected but native WebSocket not found.`,workaround:"Provide a WebSocket implementation via the transport option."}
:{
type:"unsupported",error:`Node.js ${
o}
 detected without native WebSocket support.`,workaround:`For Node.js < 22, install "ws" package and provide it via the transport option:
import ws from "ws"
new RealtimeClient(url, {
 transport: ws }
)`}
}
}
return{
type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}
}
static getWebSocketConstructor(){
const e=this.detectEnvironment();
if(e.constructor)return e.constructor;
let t=e.error||"WebSocket not supported in this environment.";
throw e.workaround&&(t+=`

Suggested solution: ${
e.workaround}
`),new Error(t)}
static createWebSocket(e,t){
const i=this.getWebSocketConstructor();
return new i(e,t)}
static isWebSocketSupported(){
try{
const e=this.detectEnvironment();
return e.type==="native"||e.type==="ws"}
catch{
return!1}
}
}
const Hk="2.76.1",qk=`realtime-js/${
Hk}
`,Vk="1.0.0",ef=1e4,Wk=1e3,Gk=100;
var Eo;
(function(r){
r[r.connecting=0]="connecting",r[r.open=1]="open",r[r.closing=2]="closing",r[r.closed=3]="closed"}
)(Eo||(Eo={
}
));
var ft;
(function(r){
r.closed="closed",r.errored="errored",r.joined="joined",r.joining="joining",r.leaving="leaving"}
)(ft||(ft={
}
));
var vr;
(function(r){
r.close="phx_close",r.error="phx_error",r.join="phx_join",r.reply="phx_reply",r.leave="phx_leave",r.access_token="access_token"}
)(vr||(vr={
}
));
var tf;
(function(r){
r.websocket="websocket"}
)(tf||(tf={
}
));
var Zn;
(function(r){
r.Connecting="connecting",r.Open="open",r.Closing="closing",r.Closed="closed"}
)(Zn||(Zn={
}
));
class Kk{
constructor(){
this.HEADER_LENGTH=1}
decode(e,t){
return e.constructor===ArrayBuffer?t(this._binaryDecode(e)):t(typeof e=="string"?JSON.parse(e):{
}
)}
_binaryDecode(e){
const t=new DataView(e),i=new TextDecoder;
return this._decodeBroadcast(e,t,i)}
_decodeBroadcast(e,t,i){
const o=t.getUint8(1),a=t.getUint8(2);
let u=this.HEADER_LENGTH+2;
const c=i.decode(e.slice(u,u+o));
u=u+o;
const f=i.decode(e.slice(u,u+a));
u=u+a;
const h=JSON.parse(i.decode(e.slice(u,e.byteLength)));
return{
ref:null,topic:c,event:f,payload:h}
}
}
class yy{
constructor(e,t){
this.callback=e,this.timerCalc=t,this.timer=void 0,this.tries=0,this.callback=e,this.timerCalc=t}
reset(){
this.tries=0,clearTimeout(this.timer),this.timer=void 0}
scheduleTimeout(){
clearTimeout(this.timer),this.timer=setTimeout(()=>{
this.tries=this.tries+1,this.callback()}
,this.timerCalc(this.tries+1))}
}
var Fe;
(function(r){
r.abstime="abstime",r.bool="bool",r.date="date",r.daterange="daterange",r.float4="float4",r.float8="float8",r.int2="int2",r.int4="int4",r.int4range="int4range",r.int8="int8",r.int8range="int8range",r.json="json",r.jsonb="jsonb",r.money="money",r.numeric="numeric",r.oid="oid",r.reltime="reltime",r.text="text",r.time="time",r.timestamp="timestamp",r.timestamptz="timestamptz",r.timetz="timetz",r.tsrange="tsrange",r.tstzrange="tstzrange"}
)(Fe||(Fe={
}
));
const qv=(r,e,t={
}
)=>{
var i;
const o=(i=t.skipTypes)!==null&&i!==void 0?i:[];
return e?Object.keys(e).reduce((a,u)=>(a[u]=Jk(u,r,e,o),a),{
}
):{
}
}
,Jk=(r,e,t,i)=>{
const o=e.find(c=>c.name===r),a=o==null?void 0:o.type,u=t[r];
return a&&!i.includes(a)?wy(a,u):rf(u)}
,wy=(r,e)=>{
if(r.charAt(0)==="_"){
const t=r.slice(1,r.length);
return Zk(e,t)}
switch(r){
case Fe.bool:return Yk(e);
case Fe.float4:case Fe.float8:case Fe.int2:case Fe.int4:case Fe.int8:case Fe.numeric:case Fe.oid:return Qk(e);
case Fe.json:case Fe.jsonb:return Xk(e);
case Fe.timestamp:return eS(e);
case Fe.abstime:case Fe.date:case Fe.daterange:case Fe.int4range:case Fe.int8range:case Fe.money:case Fe.reltime:case Fe.text:case Fe.time:case Fe.timestamptz:case Fe.timetz:case Fe.tsrange:case Fe.tstzrange:return rf(e);
default:return rf(e)}
}
,rf=r=>r,Yk=r=>{
switch(r){
case"t":return!0;
case"f":return!1;
default:return r}
}
,Qk=r=>{
if(typeof r=="string"){
const e=parseFloat(r);
if(!Number.isNaN(e))return e}
return r}
,Xk=r=>{
if(typeof r=="string")try{
return JSON.parse(r)}
catch(e){
return console.log(`JSON parse error: ${
e}
`),r}
return r}
,Zk=(r,e)=>{
if(typeof r!="string")return r;
const t=r.length-1,i=r[t];
if(r[0]==="{
"&&i==="}
"){
let a;
const u=r.slice(1,t);
try{
a=JSON.parse("["+u+"]")}
catch{
a=u?u.split(","):[]}
return a.map(c=>wy(e,c))}
return r}
,eS=r=>typeof r=="string"?r.replace(" ","T"):r,Ay=r=>{
const e=new URL(r);
return e.protocol=e.protocol.replace(/^ws/i,"http"),e.pathname=e.pathname.replace(/\/+$/,"").replace(/\/socket\/websocket$/i,"").replace(/\/socket$/i,"").replace(/\/websocket$/i,""),e.pathname===""||e.pathname==="/"?e.pathname="/api/broadcast":e.pathname=e.pathname+"/api/broadcast",e.href}
;
class fd{
constructor(e,t,i={
}
,o=ef){
this.channel=e,this.event=t,this.payload=i,this.timeout=o,this.sent=!1,this.timeoutTimer=void 0,this.ref="",this.receivedResp=null,this.recHooks=[],this.refEvent=null}
resend(e){
this.timeout=e,this._cancelRefEvent(),this.ref="",this.refEvent=null,this.receivedResp=null,this.sent=!1,this.send()}
send(){
this._hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({
topic:this.channel.topic,event:this.event,payload:this.payload,ref:this.ref,join_ref:this.channel._joinRef()}
))}
updatePayload(e){
this.payload=Object.assign(Object.assign({
}
,this.payload),e)}
receive(e,t){
var i;
return this._hasReceived(e)&&t((i=this.receivedResp)===null||i===void 0?void 0:i.response),this.recHooks.push({
status:e,callback:t}
),this}
startTimeout(){
if(this.timeoutTimer)return;
this.ref=this.channel.socket._makeRef(),this.refEvent=this.channel._replyEventName(this.ref);
const e=t=>{
this._cancelRefEvent(),this._cancelTimeout(),this.receivedResp=t,this._matchReceive(t)}
;
this.channel._on(this.refEvent,{
}
,e),this.timeoutTimer=setTimeout(()=>{
this.trigger("timeout",{
}
)}
,this.timeout)}
trigger(e,t){
this.refEvent&&this.channel._trigger(this.refEvent,{
status:e,response:t}
)}
destroy(){
this._cancelRefEvent(),this._cancelTimeout()}
_cancelRefEvent(){
this.refEvent&&this.channel._off(this.refEvent,{
}
)}
_cancelTimeout(){
clearTimeout(this.timeoutTimer),this.timeoutTimer=void 0}
_matchReceive({
status:e,response:t}
){
this.recHooks.filter(i=>i.status===e).forEach(i=>i.callback(t))}
_hasReceived(e){
return this.receivedResp&&this.receivedResp.status===e}
}
var Vv;
(function(r){
r.SYNC="sync",r.JOIN="join",r.LEAVE="leave"}
)(Vv||(Vv={
}
));
class ko{
constructor(e,t){
this.channel=e,this.state={
}
,this.pendingDiffs=[],this.joinRef=null,this.enabled=!1,this.caller={
onJoin:()=>{
}
,onLeave:()=>{
}
,onSync:()=>{
}
}
;
const i=(t==null?void 0:t.events)||{
state:"presence_state",diff:"presence_diff"}
;
this.channel._on(i.state,{
}
,o=>{
const{
onJoin:a,onLeave:u,onSync:c}
=this.caller;
this.joinRef=this.channel._joinRef(),this.state=ko.syncState(this.state,o,a,u),this.pendingDiffs.forEach(f=>{
this.state=ko.syncDiff(this.state,f,a,u)}
),this.pendingDiffs=[],c()}
),this.channel._on(i.diff,{
}
,o=>{
const{
onJoin:a,onLeave:u,onSync:c}
=this.caller;
this.inPendingSyncState()?this.pendingDiffs.push(o):(this.state=ko.syncDiff(this.state,o,a,u),c())}
),this.onJoin((o,a,u)=>{
this.channel._trigger("presence",{
event:"join",key:o,currentPresences:a,newPresences:u}
)}
),this.onLeave((o,a,u)=>{
this.channel._trigger("presence",{
event:"leave",key:o,currentPresences:a,leftPresences:u}
)}
),this.onSync(()=>{
this.channel._trigger("presence",{
event:"sync"}
)}
)}
static syncState(e,t,i,o){
const a=this.cloneDeep(e),u=this.transformState(t),c={
}
,f={
}
;
return this.map(a,(h,g)=>{
u[h]||(f[h]=g)}
),this.map(u,(h,g)=>{
const m=a[h];
if(m){
const y=g.map(A=>A.presence_ref),w=m.map(A=>A.presence_ref),E=g.filter(A=>w.indexOf(A.presence_ref)<0),b=m.filter(A=>y.indexOf(A.presence_ref)<0);
E.length>0&&(c[h]=E),b.length>0&&(f[h]=b)}
else c[h]=g}
),this.syncDiff(a,{
joins:c,leaves:f}
,i,o)}
static syncDiff(e,t,i,o){
const{
joins:a,leaves:u}
={
joins:this.transformState(t.joins),leaves:this.transformState(t.leaves)}
;
return i||(i=()=>{
}
),o||(o=()=>{
}
),this.map(a,(c,f)=>{
var h;
const g=(h=e[c])!==null&&h!==void 0?h:[];
if(e[c]=this.cloneDeep(f),g.length>0){
const m=e[c].map(w=>w.presence_ref),y=g.filter(w=>m.indexOf(w.presence_ref)<0);
e[c].unshift(...y)}
i(c,g,f)}
),this.map(u,(c,f)=>{
let h=e[c];
if(!h)return;
const g=f.map(m=>m.presence_ref);
h=h.filter(m=>g.indexOf(m.presence_ref)<0),e[c]=h,o(c,h,f),h.length===0&&delete e[c]}
),e}
static map(e,t){
return Object.getOwnPropertyNames(e).map(i=>t(i,e[i]))}
static transformState(e){
return e=this.cloneDeep(e),Object.getOwnPropertyNames(e).reduce((t,i)=>{
const o=e[i];
return"metas"in o?t[i]=o.metas.map(a=>(a.presence_ref=a.phx_ref,delete a.phx_ref,delete a.phx_ref_prev,a)):t[i]=o,t}
,{
}
)}
static cloneDeep(e){
return JSON.parse(JSON.stringify(e))}
onJoin(e){
this.caller.onJoin=e}
onLeave(e){
this.caller.onLeave=e}
onSync(e){
this.caller.onSync=e}
inPendingSyncState(){
return!this.joinRef||this.joinRef!==this.channel._joinRef()}
}
var Wv;
(function(r){
r.ALL="*",r.INSERT="INSERT",r.UPDATE="UPDATE",r.DELETE="DELETE"}
)(Wv||(Wv={
}
));
var So;
(function(r){
r.BROADCAST="broadcast",r.PRESENCE="presence",r.POSTGRES_CHANGES="postgres_changes",r.SYSTEM="system"}
)(So||(So={
}
));
var Br;
(function(r){
r.SUBSCRIBED="SUBSCRIBED",r.TIMED_OUT="TIMED_OUT",r.CLOSED="CLOSED",r.CHANNEL_ERROR="CHANNEL_ERROR"}
)(Br||(Br={
}
));
class Qf{
constructor(e,t={
config:{
}
}
,i){
var o,a;
if(this.topic=e,this.params=t,this.socket=i,this.bindings={
}
,this.state=ft.closed,this.joinedOnce=!1,this.pushBuffer=[],this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({
broadcast:{
ack:!1,self:!1}
,presence:{
key:"",enabled:!1}
,private:!1}
,t.config),this.timeout=this.socket.timeout,this.joinPush=new fd(this,vr.join,this.params,this.timeout),this.rejoinTimer=new yy(()=>this._rejoinUntilConnected(),this.socket.reconnectAfterMs),this.joinPush.receive("ok",()=>{
this.state=ft.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(u=>u.send()),this.pushBuffer=[]}
),this._onClose(()=>{
this.rejoinTimer.reset(),this.socket.log("channel",`close ${
this.topic}
 ${
this._joinRef()}
`),this.state=ft.closed,this.socket._remove(this)}
),this._onError(u=>{
this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${
this.topic}
`,u),this.state=ft.errored,this.rejoinTimer.scheduleTimeout())}
),this.joinPush.receive("timeout",()=>{
this._isJoining()&&(this.socket.log("channel",`timeout ${
this.topic}
`,this.joinPush.timeout),this.state=ft.errored,this.rejoinTimer.scheduleTimeout())}
),this.joinPush.receive("error",u=>{
this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${
this.topic}
`,u),this.state=ft.errored,this.rejoinTimer.scheduleTimeout())}
),this._on(vr.reply,{
}
,(u,c)=>{
this._trigger(this._replyEventName(c),u)}
),this.presence=new ko(this),this.broadcastEndpointURL=Ay(this.socket.endPoint),this.private=this.params.config.private||!1,!this.private&&(!((a=(o=this.params.config)===null||o===void 0?void 0:o.broadcast)===null||a===void 0)&&a.replay))throw`tried to use replay on public channel '${
this.topic}
'. It must be a private channel.`}
subscribe(e,t=this.timeout){
var i,o,a;
if(this.socket.isConnected()||this.socket.connect(),this.state==ft.closed){
const{
config:{
broadcast:u,presence:c,private:f}
}
=this.params,h=(o=(i=this.bindings.postgres_changes)===null||i===void 0?void 0:i.map(w=>w.filter))!==null&&o!==void 0?o:[],g=!!this.bindings[So.PRESENCE]&&this.bindings[So.PRESENCE].length>0||((a=this.params.config.presence)===null||a===void 0?void 0:a.enabled)===!0,m={
}
,y={
broadcast:u,presence:Object.assign(Object.assign({
}
,c),{
enabled:g}
),postgres_changes:h,private:f}
;
this.socket.accessTokenValue&&(m.access_token=this.socket.accessTokenValue),this._onError(w=>e==null?void 0:e(Br.CHANNEL_ERROR,w)),this._onClose(()=>e==null?void 0:e(Br.CLOSED)),this.updateJoinPayload(Object.assign({
config:y}
,m)),this.joinedOnce=!0,this._rejoin(t),this.joinPush.receive("ok",async({
postgres_changes:w}
)=>{
var E;
if(this.socket.setAuth(),w===void 0){
e==null||e(Br.SUBSCRIBED);
return}
else{
const b=this.bindings.postgres_changes,A=(E=b==null?void 0:b.length)!==null&&E!==void 0?E:0,C=[];
for(let P=0;
P<A;
P++){
const S=b[P],{
filter:{
event:$,schema:F,table:H,filter:V}
}
=S,G=w&&w[P];
if(G&&G.event===$&&G.schema===F&&G.table===H&&G.filter===V)C.push(Object.assign(Object.assign({
}
,S),{
id:G.id}
));
else{
this.unsubscribe(),this.state=ft.errored,e==null||e(Br.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));
return}
}
this.bindings.postgres_changes=C,e&&e(Br.SUBSCRIBED);
return}
}
).receive("error",w=>{
this.state=ft.errored,e==null||e(Br.CHANNEL_ERROR,new Error(JSON.stringify(Object.values(w).join(", ")||"error")))}
).receive("timeout",()=>{
e==null||e(Br.TIMED_OUT)}
)}
return this}
presenceState(){
return this.presence.state}
async track(e,t={
}
){
return await this.send({
type:"presence",event:"track",payload:e}
,t.timeout||this.timeout)}
async untrack(e={
}
){
return await this.send({
type:"presence",event:"untrack"}
,e)}
on(e,t,i){
return this.state===ft.joined&&e===So.PRESENCE&&(this.socket.log("channel",`resubscribe to ${
this.topic}
 due to change in presence callbacks on joined channel`),this.unsubscribe().then(()=>this.subscribe())),this._on(e,t,i)}
async httpSend(e,t,i={
}
){
var o;
const a=this.socket.accessTokenValue?`Bearer ${
this.socket.accessTokenValue}
`:"";
if(t==null)return Promise.reject("Payload is required for httpSend()");
const u={
method:"POST",headers:{
Authorization:a,apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"}
,body:JSON.stringify({
messages:[{
topic:this.subTopic,event:e,payload:t,private:this.private}
]}
)}
,c=await this._fetchWithTimeout(this.broadcastEndpointURL,u,(o=i.timeout)!==null&&o!==void 0?o:this.timeout);
if(c.status===202)return{
success:!0}
;
let f=c.statusText;
try{
const h=await c.json();
f=h.error||h.message||f}
catch{
}
return Promise.reject(new Error(f))}
async send(e,t={
}
){
var i,o;
if(!this._canPush()&&e.type==="broadcast"){
console.warn("Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.");
const{
event:a,payload:u}
=e,f={
method:"POST",headers:{
Authorization:this.socket.accessTokenValue?`Bearer ${
this.socket.accessTokenValue}
`:"",apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"}
,body:JSON.stringify({
messages:[{
topic:this.subTopic,event:a,payload:u,private:this.private}
]}
)}
;
try{
const h=await this._fetchWithTimeout(this.broadcastEndpointURL,f,(i=t.timeout)!==null&&i!==void 0?i:this.timeout);
return await((o=h.body)===null||o===void 0?void 0:o.cancel()),h.ok?"ok":"error"}
catch(h){
return h.name==="AbortError"?"timed out":"error"}
}
else return new Promise(a=>{
var u,c,f;
const h=this._push(e.type,e,t.timeout||this.timeout);
e.type==="broadcast"&&!(!((f=(c=(u=this.params)===null||u===void 0?void 0:u.config)===null||c===void 0?void 0:c.broadcast)===null||f===void 0)&&f.ack)&&a("ok"),h.receive("ok",()=>a("ok")),h.receive("error",()=>a("error")),h.receive("timeout",()=>a("timed out"))}
)}
updateJoinPayload(e){
this.joinPush.updatePayload(e)}
unsubscribe(e=this.timeout){
this.state=ft.leaving;
const t=()=>{
this.socket.log("channel",`leave ${
this.topic}
`),this._trigger(vr.close,"leave",this._joinRef())}
;
this.joinPush.destroy();
let i=null;
return new Promise(o=>{
i=new fd(this,vr.leave,{
}
,e),i.receive("ok",()=>{
t(),o("ok")}
).receive("timeout",()=>{
t(),o("timed out")}
).receive("error",()=>{
o("error")}
),i.send(),this._canPush()||i.trigger("ok",{
}
)}
).finally(()=>{
i==null||i.destroy()}
)}
teardown(){
this.pushBuffer.forEach(e=>e.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=ft.closed,this.bindings={
}
}
async _fetchWithTimeout(e,t,i){
const o=new AbortController,a=setTimeout(()=>o.abort(),i),u=await this.socket.fetch(e,Object.assign(Object.assign({
}
,t),{
signal:o.signal}
));
return clearTimeout(a),u}
_push(e,t,i=this.timeout){
if(!this.joinedOnce)throw`tried to push '${
e}
' to '${
this.topic}
' before joining. Use channel.subscribe() before pushing events`;
let o=new fd(this,e,t,i);
return this._canPush()?o.send():this._addToPushBuffer(o),o}
_addToPushBuffer(e){
if(e.startTimeout(),this.pushBuffer.push(e),this.pushBuffer.length>Gk){
const t=this.pushBuffer.shift();
t&&(t.destroy(),this.socket.log("channel",`discarded push due to buffer overflow: ${
t.event}
`,t.payload))}
}
_onMessage(e,t,i){
return t}
_isMember(e){
return this.topic===e}
_joinRef(){
return this.joinPush.ref}
_trigger(e,t,i){
var o,a;
const u=e.toLocaleLowerCase(),{
close:c,error:f,leave:h,join:g}
=vr;
if(i&&[c,f,h,g].indexOf(u)>=0&&i!==this._joinRef())return;
let y=this._onMessage(u,t,i);
if(t&&!y)throw"channel onMessage callbacks must return the payload, modified or unmodified";
["insert","update","delete"].includes(u)?(o=this.bindings.postgres_changes)===null||o===void 0||o.filter(w=>{
var E,b,A;
return((E=w.filter)===null||E===void 0?void 0:E.event)==="*"||((A=(b=w.filter)===null||b===void 0?void 0:b.event)===null||A===void 0?void 0:A.toLocaleLowerCase())===u}
).map(w=>w.callback(y,i)):(a=this.bindings[u])===null||a===void 0||a.filter(w=>{
var E,b,A,C,P,S;
if(["broadcast","presence","postgres_changes"].includes(u))if("id"in w){
const $=w.id,F=(E=w.filter)===null||E===void 0?void 0:E.event;
return $&&((b=t.ids)===null||b===void 0?void 0:b.includes($))&&(F==="*"||(F==null?void 0:F.toLocaleLowerCase())===((A=t.data)===null||A===void 0?void 0:A.type.toLocaleLowerCase()))}
else{
const $=(P=(C=w==null?void 0:w.filter)===null||C===void 0?void 0:C.event)===null||P===void 0?void 0:P.toLocaleLowerCase();
return $==="*"||$===((S=t==null?void 0:t.event)===null||S===void 0?void 0:S.toLocaleLowerCase())}
else return w.type.toLocaleLowerCase()===u}
).map(w=>{
if(typeof y=="object"&&"ids"in y){
const E=y.data,{
schema:b,table:A,commit_timestamp:C,type:P,errors:S}
=E;
y=Object.assign(Object.assign({
}
,{
schema:b,table:A,commit_timestamp:C,eventType:P,new:{
}
,old:{
}
,errors:S}
),this._getPayloadRecords(E))}
w.callback(y,i)}
)}
_isClosed(){
return this.state===ft.closed}
_isJoined(){
return this.state===ft.joined}
_isJoining(){
return this.state===ft.joining}
_isLeaving(){
return this.state===ft.leaving}
_replyEventName(e){
return`chan_reply_${
e}
`}
_on(e,t,i){
const o=e.toLocaleLowerCase(),a={
type:o,filter:t,callback:i}
;
return this.bindings[o]?this.bindings[o].push(a):this.bindings[o]=[a],this}
_off(e,t){
const i=e.toLocaleLowerCase();
return this.bindings[i]&&(this.bindings[i]=this.bindings[i].filter(o=>{
var a;
return!(((a=o.type)===null||a===void 0?void 0:a.toLocaleLowerCase())===i&&Qf.isEqual(o.filter,t))}
)),this}
static isEqual(e,t){
if(Object.keys(e).length!==Object.keys(t).length)return!1;
for(const i in e)if(e[i]!==t[i])return!1;
return!0}
_rejoinUntilConnected(){
this.rejoinTimer.scheduleTimeout(),this.socket.isConnected()&&this._rejoin()}
_onClose(e){
this._on(vr.close,{
}
,e)}
_onError(e){
this._on(vr.error,{
}
,t=>e(t))}
_canPush(){
return this.socket.isConnected()&&this._isJoined()}
_rejoin(e=this.timeout){
this._isLeaving()||(this.socket._leaveOpenTopic(this.topic),this.state=ft.joining,this.joinPush.resend(e))}
_getPayloadRecords(e){
const t={
new:{
}
,old:{
}
}
;
return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=qv(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=qv(e.columns,e.old_record)),t}
}
const hd=()=>{
}
,ul={
HEARTBEAT_INTERVAL:25e3,RECONNECT_DELAY:10,HEARTBEAT_TIMEOUT_FALLBACK:100}
,tS=[1e3,2e3,5e3,1e4],rS=1e4,nS=`
  addEventListener("message", (e) => {

    if (e.data.event === "start") {

      setInterval(() => postMessage({
 event: "keepAlive" }
), e.data.interval);

    }

  }
);
`;
class iS{
constructor(e,t){
var i;
if(this.accessTokenValue=null,this.apiKey=null,this.channels=new Array,this.endPoint="",this.httpEndpoint="",this.headers={
}
,this.params={
}
,this.timeout=ef,this.transport=null,this.heartbeatIntervalMs=ul.HEARTBEAT_INTERVAL,this.heartbeatTimer=void 0,this.pendingHeartbeatRef=null,this.heartbeatCallback=hd,this.ref=0,this.reconnectTimer=null,this.logger=hd,this.conn=null,this.sendBuffer=[],this.serializer=new Kk,this.stateChangeCallbacks={
open:[],close:[],error:[],message:[]}
,this.accessToken=null,this._connectionState="disconnected",this._wasManualDisconnect=!1,this._authPromise=null,this._resolveFetch=o=>{
let a;
return o?a=o:typeof fetch>"u"?a=(...u)=>Te(async()=>{
const{
default:c}
=await Promise.resolve().then(()=>ci);
return{
default:c}
}
,void 0).then(({
default:c}
)=>c(...u)).catch(c=>{
throw new Error(`Failed to load @supabase/node-fetch: ${
c.message}
. This is required for HTTP requests in Node.js environments without native fetch.`)}
):a=fetch,(...u)=>a(...u)}
,!(!((i=t==null?void 0:t.params)===null||i===void 0)&&i.apikey))throw new Error("API key is required to connect to Realtime");
this.apiKey=t.params.apikey,this.endPoint=`${
e}
/${
tf.websocket}
`,this.httpEndpoint=Ay(e),this._initializeOptions(t),this._setupReconnectionTimer(),this.fetch=this._resolveFetch(t==null?void 0:t.fetch)}
connect(){
if(!(this.isConnecting()||this.isDisconnecting()||this.conn!==null&&this.isConnected())){
if(this._setConnectionState("connecting"),this._setAuthSafely("connect"),this.transport)this.conn=new this.transport(this.endpointURL());
else try{
this.conn=zk.createWebSocket(this.endpointURL())}
catch(e){
this._setConnectionState("disconnected");
const t=e.message;
throw t.includes("Node.js")?new Error(`${
t}

To use Realtime in Node.js, you need to provide a WebSocket implementation:

Option 1: Use Node.js 22+ which has native WebSocket support
Option 2: Install and provide the "ws" package:

  npm install ws

  import ws from "ws"
  const client = new RealtimeClient(url, {

    ...options,
    transport: ws
  }
)`):new Error(`WebSocket not available: ${
t}
`)}
this._setupConnectionHandlers()}
}
endpointURL(){
return this._appendParams(this.endPoint,Object.assign({
}
,this.params,{
vsn:Vk}
))}
disconnect(e,t){
if(!this.isDisconnecting())if(this._setConnectionState("disconnecting",!0),this.conn){
const i=setTimeout(()=>{
this._setConnectionState("disconnected")}
,100);
this.conn.onclose=()=>{
clearTimeout(i),this._setConnectionState("disconnected")}
,e?this.conn.close(e,t??""):this.conn.close(),this._teardownConnection()}
else this._setConnectionState("disconnected")}
getChannels(){
return this.channels}
async removeChannel(e){
const t=await e.unsubscribe();
return this.channels.length===0&&this.disconnect(),t}
async removeAllChannels(){
const e=await Promise.all(this.channels.map(t=>t.unsubscribe()));
return this.channels=[],this.disconnect(),e}
log(e,t,i){
this.logger(e,t,i)}
connectionState(){
switch(this.conn&&this.conn.readyState){
case Eo.connecting:return Zn.Connecting;
case Eo.open:return Zn.Open;
case Eo.closing:return Zn.Closing;
default:return Zn.Closed}
}
isConnected(){
return this.connectionState()===Zn.Open}
isConnecting(){
return this._connectionState==="connecting"}
isDisconnecting(){
return this._connectionState==="disconnecting"}
channel(e,t={
config:{
}
}
){
const i=`realtime:${
e}
`,o=this.getChannels().find(a=>a.topic===i);
if(o)return o;
{
const a=new Qf(`realtime:${
e}
`,t,this);
return this.channels.push(a),a}
}
push(e){
const{
topic:t,event:i,payload:o,ref:a}
=e,u=()=>{
this.encode(e,c=>{
var f;
(f=this.conn)===null||f===void 0||f.send(c)}
)}
;
this.log("push",`${
t}
 ${
i}
 (${
a}
)`,o),this.isConnected()?u():this.sendBuffer.push(u)}
async setAuth(e=null){
this._authPromise=this._performAuth(e);
try{
await this._authPromise}
finally{
this._authPromise=null}
}
async sendHeartbeat(){
var e;
if(!this.isConnected()){
try{
this.heartbeatCallback("disconnected")}
catch(t){
this.log("error","error in heartbeat callback",t)}
return}
if(this.pendingHeartbeatRef){
this.pendingHeartbeatRef=null,this.log("transport","heartbeat timeout. Attempting to re-establish connection");
try{
this.heartbeatCallback("timeout")}
catch(t){
this.log("error","error in heartbeat callback",t)}
this._wasManualDisconnect=!1,(e=this.conn)===null||e===void 0||e.close(Wk,"heartbeat timeout"),setTimeout(()=>{
var t;
this.isConnected()||(t=this.reconnectTimer)===null||t===void 0||t.scheduleTimeout()}
,ul.HEARTBEAT_TIMEOUT_FALLBACK);
return}
this.pendingHeartbeatRef=this._makeRef(),this.push({
topic:"phoenix",event:"heartbeat",payload:{
}
,ref:this.pendingHeartbeatRef}
);
try{
this.heartbeatCallback("sent")}
catch(t){
this.log("error","error in heartbeat callback",t)}
this._setAuthSafely("heartbeat")}
onHeartbeat(e){
this.heartbeatCallback=e}
flushSendBuffer(){
this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(e=>e()),this.sendBuffer=[])}
_makeRef(){
let e=this.ref+1;
return e===this.ref?this.ref=0:this.ref=e,this.ref.toString()}
_leaveOpenTopic(e){
let t=this.channels.find(i=>i.topic===e&&(i._isJoined()||i._isJoining()));
t&&(this.log("transport",`leaving duplicate topic "${
e}
"`),t.unsubscribe())}
_remove(e){
this.channels=this.channels.filter(t=>t.topic!==e.topic)}
_onConnMessage(e){
this.decode(e.data,t=>{
if(t.topic==="phoenix"&&t.event==="phx_reply")try{
this.heartbeatCallback(t.payload.status==="ok"?"ok":"error")}
catch(h){
this.log("error","error in heartbeat callback",h)}
t.ref&&t.ref===this.pendingHeartbeatRef&&(this.pendingHeartbeatRef=null);
const{
topic:i,event:o,payload:a,ref:u}
=t,c=u?`(${
u}
)`:"",f=a.status||"";
this.log("receive",`${
f}
 ${
i}
 ${
o}
 ${
c}
`.trim(),a),this.channels.filter(h=>h._isMember(i)).forEach(h=>h._trigger(o,a,u)),this._triggerStateCallbacks("message",t)}
)}
_clearTimer(e){
var t;
e==="heartbeat"&&this.heartbeatTimer?(clearInterval(this.heartbeatTimer),this.heartbeatTimer=void 0):e==="reconnect"&&((t=this.reconnectTimer)===null||t===void 0||t.reset())}
_clearAllTimers(){
this._clearTimer("heartbeat"),this._clearTimer("reconnect")}
_setupConnectionHandlers(){
this.conn&&("binaryType"in this.conn&&(this.conn.binaryType="arraybuffer"),this.conn.onopen=()=>this._onConnOpen(),this.conn.onerror=e=>this._onConnError(e),this.conn.onmessage=e=>this._onConnMessage(e),this.conn.onclose=e=>this._onConnClose(e))}
_teardownConnection(){
this.conn&&(this.conn.onopen=null,this.conn.onerror=null,this.conn.onmessage=null,this.conn.onclose=null,this.conn=null),this._clearAllTimers(),this.channels.forEach(e=>e.teardown())}
_onConnOpen(){
this._setConnectionState("connected"),this.log("transport",`connected to ${
this.endpointURL()}
`),this.flushSendBuffer(),this._clearTimer("reconnect"),this.worker?this.workerRef||this._startWorkerHeartbeat():this._startHeartbeat(),this._triggerStateCallbacks("open")}
_startHeartbeat(){
this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.heartbeatTimer=setInterval(()=>this.sendHeartbeat(),this.heartbeatIntervalMs)}
_startWorkerHeartbeat(){
this.workerUrl?this.log("worker",`starting worker for from ${
this.workerUrl}
`):this.log("worker","starting default worker");
const e=this._workerObjectUrl(this.workerUrl);
this.workerRef=new Worker(e),this.workerRef.onerror=t=>{
this.log("worker","worker error",t.message),this.workerRef.terminate()}
,this.workerRef.onmessage=t=>{
t.data.event==="keepAlive"&&this.sendHeartbeat()}
,this.workerRef.postMessage({
event:"start",interval:this.heartbeatIntervalMs}
)}
_onConnClose(e){
var t;
this._setConnectionState("disconnected"),this.log("transport","close",e),this._triggerChanError(),this._clearTimer("heartbeat"),this._wasManualDisconnect||(t=this.reconnectTimer)===null||t===void 0||t.scheduleTimeout(),this._triggerStateCallbacks("close",e)}
_onConnError(e){
this._setConnectionState("disconnected"),this.log("transport",`${
e}
`),this._triggerChanError(),this._triggerStateCallbacks("error",e)}
_triggerChanError(){
this.channels.forEach(e=>e._trigger(vr.error))}
_appendParams(e,t){
if(Object.keys(t).length===0)return e;
const i=e.match(/\?/)?"&":"?",o=new URLSearchParams(t);
return`${
e}
${
i}
${
o}
`}
_workerObjectUrl(e){
let t;
if(e)t=e;
else{
const i=new Blob([nS],{
type:"application/javascript"}
);
t=URL.createObjectURL(i)}
return t}
_setConnectionState(e,t=!1){
this._connectionState=e,e==="connecting"?this._wasManualDisconnect=!1:e==="disconnecting"&&(this._wasManualDisconnect=t)}
async _performAuth(e=null){
let t;
e?t=e:this.accessToken?t=await this.accessToken():t=this.accessTokenValue,this.accessTokenValue!=t&&(this.accessTokenValue=t,this.channels.forEach(i=>{
const o={
access_token:t,version:qk}
;
t&&i.updateJoinPayload(o),i.joinedOnce&&i._isJoined()&&i._push(vr.access_token,{
access_token:t}
)}
))}
async _waitForAuthIfNeeded(){
this._authPromise&&await this._authPromise}
_setAuthSafely(e="general"){
this.setAuth().catch(t=>{
this.log("error",`error setting auth in ${
e}
`,t)}
)}
_triggerStateCallbacks(e,t){
try{
this.stateChangeCallbacks[e].forEach(i=>{
try{
i(t)}
catch(o){
this.log("error",`error in ${
e}
 callback`,o)}
}
)}
catch(i){
this.log("error",`error triggering ${
e}
 callbacks`,i)}
}
_setupReconnectionTimer(){
this.reconnectTimer=new yy(async()=>{
setTimeout(async()=>{
await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}
,ul.RECONNECT_DELAY)}
,this.reconnectAfterMs)}
_initializeOptions(e){
var t,i,o,a,u,c,f,h,g;
if(this.transport=(t=e==null?void 0:e.transport)!==null&&t!==void 0?t:null,this.timeout=(i=e==null?void 0:e.timeout)!==null&&i!==void 0?i:ef,this.heartbeatIntervalMs=(o=e==null?void 0:e.heartbeatIntervalMs)!==null&&o!==void 0?o:ul.HEARTBEAT_INTERVAL,this.worker=(a=e==null?void 0:e.worker)!==null&&a!==void 0?a:!1,this.accessToken=(u=e==null?void 0:e.accessToken)!==null&&u!==void 0?u:null,this.heartbeatCallback=(c=e==null?void 0:e.heartbeatCallback)!==null&&c!==void 0?c:hd,e!=null&&e.params&&(this.params=e.params),e!=null&&e.logger&&(this.logger=e.logger),(e!=null&&e.logLevel||e!=null&&e.log_level)&&(this.logLevel=e.logLevel||e.log_level,this.params=Object.assign(Object.assign({
}
,this.params),{
log_level:this.logLevel}
)),this.reconnectAfterMs=(f=e==null?void 0:e.reconnectAfterMs)!==null&&f!==void 0?f:(m=>tS[m-1]||rS),this.encode=(h=e==null?void 0:e.encode)!==null&&h!==void 0?h:((m,y)=>y(JSON.stringify(m))),this.decode=(g=e==null?void 0:e.decode)!==null&&g!==void 0?g:this.serializer.decode.bind(this.serializer),this.worker){
if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");
this.workerUrl=e==null?void 0:e.workerUrl}
}
}
class Xf extends Error{
constructor(e){
super(e),this.__isStorageError=!0,this.name="StorageError"}
}
function Ze(r){
return typeof r=="object"&&r!==null&&"__isStorageError"in r}
class sS extends Xf{
constructor(e,t,i){
super(e),this.name="StorageApiError",this.status=t,this.statusCode=i}
toJSON(){
return{
name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}
}
}
class nf extends Xf{
constructor(e,t){
super(e),this.name="StorageUnknownError",this.originalError=t}
}
const Zf=r=>{
let e;
return r?e=r:typeof fetch>"u"?e=(...t)=>Te(async()=>{
const{
default:i}
=await Promise.resolve().then(()=>ci);
return{
default:i}
}
,void 0).then(({
default:i}
)=>i(...t)):e=fetch,(...t)=>e(...t)}
,oS=()=>se(void 0,void 0,void 0,function*(){
return typeof Response>"u"?(yield Te(()=>Promise.resolve().then(()=>ci),void 0)).Response:Response}
),sf=r=>{
if(Array.isArray(r))return r.map(t=>sf(t));
if(typeof r=="function"||r!==Object(r))return r;
const e={
}
;
return Object.entries(r).forEach(([t,i])=>{
const o=t.replace(/([-_][a-z])/gi,a=>a.toUpperCase().replace(/[-_]/g,""));
e[o]=sf(i)}
),e}
,aS=r=>{
if(typeof r!="object"||r===null)return!1;
const e=Object.getPrototypeOf(r);
return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in r)&&!(Symbol.iterator in r)}
,pd=r=>r.msg||r.message||r.error_description||r.error||JSON.stringify(r),lS=(r,e,t)=>se(void 0,void 0,void 0,function*(){
const i=yield oS();
r instanceof i&&!(t!=null&&t.noResolveJson)?r.json().then(o=>{
const a=r.status||500,u=(o==null?void 0:o.statusCode)||a+"";
e(new sS(pd(o),a,u))}
).catch(o=>{
e(new nf(pd(o),o))}
):e(new nf(pd(r),r))}
),uS=(r,e,t,i)=>{
const o={
method:r,headers:(e==null?void 0:e.headers)||{
}
}
;
return r==="GET"||!i?o:(aS(i)?(o.headers=Object.assign({
"Content-Type":"application/json"}
,e==null?void 0:e.headers),o.body=JSON.stringify(i)):o.body=i,e!=null&&e.duplex&&(o.duplex=e.duplex),Object.assign(Object.assign({
}
,o),t))}
;
function Bo(r,e,t,i,o,a){
return se(this,void 0,void 0,function*(){
return new Promise((u,c)=>{
r(t,uS(e,i,o,a)).then(f=>{
if(!f.ok)throw f;
return i!=null&&i.noResolveJson?f:f.json()}
).then(f=>u(f)).catch(f=>lS(f,c,i))}
)}
)}
function Po(r,e,t,i){
return se(this,void 0,void 0,function*(){
return Bo(r,"GET",e,t,i)}
)}
function gr(r,e,t,i,o){
return se(this,void 0,void 0,function*(){
return Bo(r,"POST",e,i,o,t)}
)}
function of(r,e,t,i,o){
return se(this,void 0,void 0,function*(){
return Bo(r,"PUT",e,i,o,t)}
)}
function cS(r,e,t,i){
return se(this,void 0,void 0,function*(){
return Bo(r,"HEAD",e,Object.assign(Object.assign({
}
,t),{
noResolveJson:!0}
),i)}
)}
function eh(r,e,t,i,o){
return se(this,void 0,void 0,function*(){
return Bo(r,"DELETE",e,i,o,t)}
)}
class dS{
constructor(e,t){
this.downloadFn=e,this.shouldThrowOnError=t}
then(e,t){
return this.execute().then(e,t)}
execute(){
return se(this,void 0,void 0,function*(){
try{
return{
data:(yield this.downloadFn()).body,error:null}
}
catch(e){
if(this.shouldThrowOnError)throw e;
if(Ze(e))return{
data:null,error:e}
;
throw e}
}
)}
}
var by;
class fS{
constructor(e,t){
this.downloadFn=e,this.shouldThrowOnError=t,this[by]="BlobDownloadBuilder",this.promise=null}
asStream(){
return new dS(this.downloadFn,this.shouldThrowOnError)}
then(e,t){
return this.getPromise().then(e,t)}
catch(e){
return this.getPromise().catch(e)}
finally(e){
return this.getPromise().finally(e)}
getPromise(){
return this.promise||(this.promise=this.execute()),this.promise}
execute(){
return se(this,void 0,void 0,function*(){
try{
return{
data:yield(yield this.downloadFn()).blob(),error:null}
}
catch(e){
if(this.shouldThrowOnError)throw e;
if(Ze(e))return{
data:null,error:e}
;
throw e}
}
)}
}
by=Symbol.toStringTag;
const hS={
limit:100,offset:0,sortBy:{
column:"name",order:"asc"}
}
,Gv={
cacheControl:"3600",contentType:"text/plain;
charset=UTF-8",upsert:!1}
;
class pS{
constructor(e,t={
}
,i,o){
this.shouldThrowOnError=!1,this.url=e,this.headers=t,this.bucketId=i,this.fetch=Zf(o)}
throwOnError(){
return this.shouldThrowOnError=!0,this}
uploadOrUpdate(e,t,i,o){
return se(this,void 0,void 0,function*(){
try{
let a;
const u=Object.assign(Object.assign({
}
,Gv),o);
let c=Object.assign(Object.assign({
}
,this.headers),e==="POST"&&{
"x-upsert":String(u.upsert)}
);
const f=u.metadata;
typeof Blob<"u"&&i instanceof Blob?(a=new FormData,a.append("cacheControl",u.cacheControl),f&&a.append("metadata",this.encodeMetadata(f)),a.append("",i)):typeof FormData<"u"&&i instanceof FormData?(a=i,a.append("cacheControl",u.cacheControl),f&&a.append("metadata",this.encodeMetadata(f))):(a=i,c["cache-control"]=`max-age=${
u.cacheControl}
`,c["content-type"]=u.contentType,f&&(c["x-metadata"]=this.toBase64(this.encodeMetadata(f)))),o!=null&&o.headers&&(c=Object.assign(Object.assign({
}
,c),o.headers));
const h=this._removeEmptyFolders(t),g=this._getFinalPath(h),m=yield(e=="PUT"?of:gr)(this.fetch,`${
this.url}
/object/${
g}
`,a,Object.assign({
headers:c}
,u!=null&&u.duplex?{
duplex:u.duplex}
:{
}
));
return{
data:{
path:h,id:m.Id,fullPath:m.Key}
,error:null}
}
catch(a){
if(this.shouldThrowOnError)throw a;
if(Ze(a))return{
data:null,error:a}
;
throw a}
}
)}
upload(e,t,i){
return se(this,void 0,void 0,function*(){
return this.uploadOrUpdate("POST",e,t,i)}
)}
uploadToSignedUrl(e,t,i,o){
return se(this,void 0,void 0,function*(){
const a=this._removeEmptyFolders(e),u=this._getFinalPath(a),c=new URL(this.url+`/object/upload/sign/${
u}
`);
c.searchParams.set("token",t);
try{
let f;
const h=Object.assign({
upsert:Gv.upsert}
,o),g=Object.assign(Object.assign({
}
,this.headers),{
"x-upsert":String(h.upsert)}
);
typeof Blob<"u"&&i instanceof Blob?(f=new FormData,f.append("cacheControl",h.cacheControl),f.append("",i)):typeof FormData<"u"&&i instanceof FormData?(f=i,f.append("cacheControl",h.cacheControl)):(f=i,g["cache-control"]=`max-age=${
h.cacheControl}
`,g["content-type"]=h.contentType);
const m=yield of(this.fetch,c.toString(),f,{
headers:g}
);
return{
data:{
path:a,fullPath:m.Key}
,error:null}
}
catch(f){
if(this.shouldThrowOnError)throw f;
if(Ze(f))return{
data:null,error:f}
;
throw f}
}
)}
createSignedUploadUrl(e,t){
return se(this,void 0,void 0,function*(){
try{
let i=this._getFinalPath(e);
const o=Object.assign({
}
,this.headers);
t!=null&&t.upsert&&(o["x-upsert"]="true");
const a=yield gr(this.fetch,`${
this.url}
/object/upload/sign/${
i}
`,{
}
,{
headers:o}
),u=new URL(this.url+a.url),c=u.searchParams.get("token");
if(!c)throw new Xf("No token returned by API");
return{
data:{
signedUrl:u.toString(),path:e,token:c}
,error:null}
}
catch(i){
if(this.shouldThrowOnError)throw i;
if(Ze(i))return{
data:null,error:i}
;
throw i}
}
)}
update(e,t,i){
return se(this,void 0,void 0,function*(){
return this.uploadOrUpdate("PUT",e,t,i)}
)}
move(e,t,i){
return se(this,void 0,void 0,function*(){
try{
return{
data:yield gr(this.fetch,`${
this.url}
/object/move`,{
bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:i==null?void 0:i.destinationBucket}
,{
headers:this.headers}
),error:null}
}
catch(o){
if(this.shouldThrowOnError)throw o;
if(Ze(o))return{
data:null,error:o}
;
throw o}
}
)}
copy(e,t,i){
return se(this,void 0,void 0,function*(){
try{
return{
data:{
path:(yield gr(this.fetch,`${
this.url}
/object/copy`,{
bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:i==null?void 0:i.destinationBucket}
,{
headers:this.headers}
)).Key}
,error:null}
}
catch(o){
if(this.shouldThrowOnError)throw o;
if(Ze(o))return{
data:null,error:o}
;
throw o}
}
)}
createSignedUrl(e,t,i){
return se(this,void 0,void 0,function*(){
try{
let o=this._getFinalPath(e),a=yield gr(this.fetch,`${
this.url}
/object/sign/${
o}
`,Object.assign({
expiresIn:t}
,i!=null&&i.transform?{
transform:i.transform}
:{
}
),{
headers:this.headers}
);
const u=i!=null&&i.download?`&download=${
i.download===!0?"":i.download}
`:"";
return a={
signedUrl:encodeURI(`${
this.url}
${
a.signedURL}
${
u}
`)}
,{
data:a,error:null}
}
catch(o){
if(this.shouldThrowOnError)throw o;
if(Ze(o))return{
data:null,error:o}
;
throw o}
}
)}
createSignedUrls(e,t,i){
return se(this,void 0,void 0,function*(){
try{
const o=yield gr(this.fetch,`${
this.url}
/object/sign/${
this.bucketId}
`,{
expiresIn:t,paths:e}
,{
headers:this.headers}
),a=i!=null&&i.download?`&download=${
i.download===!0?"":i.download}
`:"";
return{
data:o.map(u=>Object.assign(Object.assign({
}
,u),{
signedUrl:u.signedURL?encodeURI(`${
this.url}
${
u.signedURL}
${
a}
`):null}
)),error:null}
}
catch(o){
if(this.shouldThrowOnError)throw o;
if(Ze(o))return{
data:null,error:o}
;
throw o}
}
)}
download(e,t){
const o=typeof(t==null?void 0:t.transform)<"u"?"render/image/authenticated":"object",a=this.transformOptsToQueryString((t==null?void 0:t.transform)||{
}
),u=a?`?${
a}
`:"",c=this._getFinalPath(e),f=()=>Po(this.fetch,`${
this.url}
/${
o}
/${
c}
${
u}
`,{
headers:this.headers,noResolveJson:!0}
);
return new fS(f,this.shouldThrowOnError)}
info(e){
return se(this,void 0,void 0,function*(){
const t=this._getFinalPath(e);
try{
const i=yield Po(this.fetch,`${
this.url}
/object/info/${
t}
`,{
headers:this.headers}
);
return{
data:sf(i),error:null}
}
catch(i){
if(this.shouldThrowOnError)throw i;
if(Ze(i))return{
data:null,error:i}
;
throw i}
}
)}
exists(e){
return se(this,void 0,void 0,function*(){
const t=this._getFinalPath(e);
try{
return yield cS(this.fetch,`${
this.url}
/object/${
t}
`,{
headers:this.headers}
),{
data:!0,error:null}
}
catch(i){
if(this.shouldThrowOnError)throw i;
if(Ze(i)&&i instanceof nf){
const o=i.originalError;
if([400,404].includes(o==null?void 0:o.status))return{
data:!1,error:i}
}
throw i}
}
)}
getPublicUrl(e,t){
const i=this._getFinalPath(e),o=[],a=t!=null&&t.download?`download=${
t.download===!0?"":t.download}
`:"";
a!==""&&o.push(a);
const c=typeof(t==null?void 0:t.transform)<"u"?"render/image":"object",f=this.transformOptsToQueryString((t==null?void 0:t.transform)||{
}
);
f!==""&&o.push(f);
let h=o.join("&");
return h!==""&&(h=`?${
h}
`),{
data:{
publicUrl:encodeURI(`${
this.url}
/${
c}
/public/${
i}
${
h}
`)}
}
}
remove(e){
return se(this,void 0,void 0,function*(){
try{
return{
data:yield eh(this.fetch,`${
this.url}
/object/${
this.bucketId}
`,{
prefixes:e}
,{
headers:this.headers}
),error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Ze(t))return{
data:null,error:t}
;
throw t}
}
)}
list(e,t,i){
return se(this,void 0,void 0,function*(){
try{
const o=Object.assign(Object.assign(Object.assign({
}
,hS),t),{
prefix:e||""}
);
return{
data:yield gr(this.fetch,`${
this.url}
/object/list/${
this.bucketId}
`,o,{
headers:this.headers}
,i),error:null}
}
catch(o){
if(this.shouldThrowOnError)throw o;
if(Ze(o))return{
data:null,error:o}
;
throw o}
}
)}
listV2(e,t){
return se(this,void 0,void 0,function*(){
try{
const i=Object.assign({
}
,e);
return{
data:yield gr(this.fetch,`${
this.url}
/object/list-v2/${
this.bucketId}
`,i,{
headers:this.headers}
,t),error:null}
}
catch(i){
if(this.shouldThrowOnError)throw i;
if(Ze(i))return{
data:null,error:i}
;
throw i}
}
)}
encodeMetadata(e){
return JSON.stringify(e)}
toBase64(e){
return typeof Buffer<"u"?Buffer.from(e).toString("base64"):btoa(e)}
_getFinalPath(e){
return`${
this.bucketId}
/${
e.replace(/^\/+/,"")}
`}
_removeEmptyFolders(e){
return e.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}
transformOptsToQueryString(e){
const t=[];
return e.width&&t.push(`width=${
e.width}
`),e.height&&t.push(`height=${
e.height}
`),e.resize&&t.push(`resize=${
e.resize}
`),e.format&&t.push(`format=${
e.format}
`),e.quality&&t.push(`quality=${
e.quality}
`),t.join("&")}
}
const Ey="2.76.1",ky={
"X-Client-Info":`storage-js/${
Ey}
`}
;
class gS{
constructor(e,t={
}
,i,o){
this.shouldThrowOnError=!1;
const a=new URL(e);
o!=null&&o.useNewHostname&&/supabase\.(co|in|red)$/.test(a.hostname)&&!a.hostname.includes("storage.supabase.")&&(a.hostname=a.hostname.replace("supabase.","storage.supabase.")),this.url=a.href.replace(/\/$/,""),this.headers=Object.assign(Object.assign({
}
,ky),t),this.fetch=Zf(i)}
throwOnError(){
return this.shouldThrowOnError=!0,this}
listBuckets(){
return se(this,void 0,void 0,function*(){
try{
return{
data:yield Po(this.fetch,`${
this.url}
/bucket`,{
headers:this.headers}
),error:null}
}
catch(e){
if(this.shouldThrowOnError)throw e;
if(Ze(e))return{
data:null,error:e}
;
throw e}
}
)}
getBucket(e){
return se(this,void 0,void 0,function*(){
try{
return{
data:yield Po(this.fetch,`${
this.url}
/bucket/${
e}
`,{
headers:this.headers}
),error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Ze(t))return{
data:null,error:t}
;
throw t}
}
)}
createBucket(e){
return se(this,arguments,void 0,function*(t,i={
public:!1}
){
try{
return{
data:yield gr(this.fetch,`${
this.url}
/bucket`,{
id:t,name:t,type:i.type,public:i.public,file_size_limit:i.fileSizeLimit,allowed_mime_types:i.allowedMimeTypes}
,{
headers:this.headers}
),error:null}
}
catch(o){
if(this.shouldThrowOnError)throw o;
if(Ze(o))return{
data:null,error:o}
;
throw o}
}
)}
updateBucket(e,t){
return se(this,void 0,void 0,function*(){
try{
return{
data:yield of(this.fetch,`${
this.url}
/bucket/${
e}
`,{
id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes}
,{
headers:this.headers}
),error:null}
}
catch(i){
if(this.shouldThrowOnError)throw i;
if(Ze(i))return{
data:null,error:i}
;
throw i}
}
)}
emptyBucket(e){
return se(this,void 0,void 0,function*(){
try{
return{
data:yield gr(this.fetch,`${
this.url}
/bucket/${
e}
/empty`,{
}
,{
headers:this.headers}
),error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Ze(t))return{
data:null,error:t}
;
throw t}
}
)}
deleteBucket(e){
return se(this,void 0,void 0,function*(){
try{
return{
data:yield eh(this.fetch,`${
this.url}
/bucket/${
e}
`,{
}
,{
headers:this.headers}
),error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Ze(t))return{
data:null,error:t}
;
throw t}
}
)}
}
class vS{
constructor(e,t={
}
,i){
this.shouldThrowOnError=!1,this.url=e.replace(/\/$/,""),this.headers=Object.assign(Object.assign({
}
,ky),t),this.fetch=Zf(i)}
throwOnError(){
return this.shouldThrowOnError=!0,this}
createBucket(e){
return se(this,void 0,void 0,function*(){
try{
return{
data:yield gr(this.fetch,`${
this.url}
/bucket`,{
name:e}
,{
headers:this.headers}
),error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Ze(t))return{
data:null,error:t}
;
throw t}
}
)}
listBuckets(e){
return se(this,void 0,void 0,function*(){
try{
const t=new URLSearchParams;
(e==null?void 0:e.limit)!==void 0&&t.set("limit",e.limit.toString()),(e==null?void 0:e.offset)!==void 0&&t.set("offset",e.offset.toString()),e!=null&&e.sortColumn&&t.set("sortColumn",e.sortColumn),e!=null&&e.sortOrder&&t.set("sortOrder",e.sortOrder),e!=null&&e.search&&t.set("search",e.search);
const i=t.toString(),o=i?`${
this.url}
/bucket?${
i}
`:`${
this.url}
/bucket`,a=yield Po(this.fetch,o,{
headers:this.headers}
);
return{
data:Array.isArray(a)?a.filter(c=>c.type==="ANALYTICS"):[],error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Ze(t))return{
data:null,error:t}
;
throw t}
}
)}
deleteBucket(e){
return se(this,void 0,void 0,function*(){
try{
return{
data:yield eh(this.fetch,`${
this.url}
/bucket/${
e}
`,{
}
,{
headers:this.headers}
),error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Ze(t))return{
data:null,error:t}
;
throw t}
}
)}
}
const th={
"X-Client-Info":`storage-js/${
Ey}
`,"Content-Type":"application/json"}
;
class Sy extends Error{
constructor(e){
super(e),this.__isStorageVectorsError=!0,this.name="StorageVectorsError"}
}
function Kt(r){
return typeof r=="object"&&r!==null&&"__isStorageVectorsError"in r}
class gd extends Sy{
constructor(e,t,i){
super(e),this.name="StorageVectorsApiError",this.status=t,this.statusCode=i}
toJSON(){
return{
name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}
}
}
class mS extends Sy{
constructor(e,t){
super(e),this.name="StorageVectorsUnknownError",this.originalError=t}
}
var Kv;
(function(r){
r.InternalError="InternalError",r.S3VectorConflictException="S3VectorConflictException",r.S3VectorNotFoundException="S3VectorNotFoundException",r.S3VectorBucketNotEmpty="S3VectorBucketNotEmpty",r.S3VectorMaxBucketsExceeded="S3VectorMaxBucketsExceeded",r.S3VectorMaxIndexesExceeded="S3VectorMaxIndexesExceeded"}
)(Kv||(Kv={
}
));
const rh=r=>{
let e;
return r?e=r:typeof fetch>"u"?e=(...t)=>Te(async()=>{
const{
default:i}
=await Promise.resolve().then(()=>ci);
return{
default:i}
}
,void 0).then(({
default:i}
)=>i(...t)):e=fetch,(...t)=>e(...t)}
,_S=r=>{
if(typeof r!="object"||r===null)return!1;
const e=Object.getPrototypeOf(r);
return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in r)&&!(Symbol.iterator in r)}
,Jv=r=>r.msg||r.message||r.error_description||r.error||JSON.stringify(r),yS=(r,e,t)=>se(void 0,void 0,void 0,function*(){
if(r&&typeof r=="object"&&"status"in r&&"ok"in r&&typeof r.status=="number"&&!(t!=null&&t.noResolveJson)){
const o=r.status||500,a=r;
if(typeof a.json=="function")a.json().then(u=>{
const c=(u==null?void 0:u.statusCode)||(u==null?void 0:u.code)||o+"";
e(new gd(Jv(u),o,c))}
).catch(()=>{
const u=o+"",c=a.statusText||`HTTP ${
o}
 error`;
e(new gd(c,o,u))}
);
else{
const u=o+"",c=a.statusText||`HTTP ${
o}
 error`;
e(new gd(c,o,u))}
}
else e(new mS(Jv(r),r))}
),wS=(r,e,t,i)=>{
const o={
method:r,headers:(e==null?void 0:e.headers)||{
}
}
;
return i?(_S(i)?(o.headers=Object.assign({
"Content-Type":"application/json"}
,e==null?void 0:e.headers),o.body=JSON.stringify(i)):o.body=i,Object.assign(Object.assign({
}
,o),t)):o}
;
function AS(r,e,t,i,o,a){
return se(this,void 0,void 0,function*(){
return new Promise((u,c)=>{
r(t,wS(e,i,o,a)).then(f=>{
if(!f.ok)throw f;
if(i!=null&&i.noResolveJson)return f;
const h=f.headers.get("content-type");
return!h||!h.includes("application/json")?{
}
:f.json()}
).then(f=>u(f)).catch(f=>yS(f,c,i))}
)}
)}
function Jt(r,e,t,i,o){
return se(this,void 0,void 0,function*(){
return AS(r,"POST",e,i,o,t)}
)}
class bS{
constructor(e,t={
}
,i){
this.shouldThrowOnError=!1,this.url=e.replace(/\/$/,""),this.headers=Object.assign(Object.assign({
}
,th),t),this.fetch=rh(i)}
throwOnError(){
return this.shouldThrowOnError=!0,this}
createIndex(e){
return se(this,void 0,void 0,function*(){
try{
return{
data:(yield Jt(this.fetch,`${
this.url}
/CreateIndex`,e,{
headers:this.headers}
))||{
}
,error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Kt(t))return{
data:null,error:t}
;
throw t}
}
)}
getIndex(e,t){
return se(this,void 0,void 0,function*(){
try{
return{
data:yield Jt(this.fetch,`${
this.url}
/GetIndex`,{
vectorBucketName:e,indexName:t}
,{
headers:this.headers}
),error:null}
}
catch(i){
if(this.shouldThrowOnError)throw i;
if(Kt(i))return{
data:null,error:i}
;
throw i}
}
)}
listIndexes(e){
return se(this,void 0,void 0,function*(){
try{
return{
data:yield Jt(this.fetch,`${
this.url}
/ListIndexes`,e,{
headers:this.headers}
),error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Kt(t))return{
data:null,error:t}
;
throw t}
}
)}
deleteIndex(e,t){
return se(this,void 0,void 0,function*(){
try{
return{
data:(yield Jt(this.fetch,`${
this.url}
/DeleteIndex`,{
vectorBucketName:e,indexName:t}
,{
headers:this.headers}
))||{
}
,error:null}
}
catch(i){
if(this.shouldThrowOnError)throw i;
if(Kt(i))return{
data:null,error:i}
;
throw i}
}
)}
}
class ES{
constructor(e,t={
}
,i){
this.shouldThrowOnError=!1,this.url=e.replace(/\/$/,""),this.headers=Object.assign(Object.assign({
}
,th),t),this.fetch=rh(i)}
throwOnError(){
return this.shouldThrowOnError=!0,this}
putVectors(e){
return se(this,void 0,void 0,function*(){
try{
if(e.vectors.length<1||e.vectors.length>500)throw new Error("Vector batch size must be between 1 and 500 items");
return{
data:(yield Jt(this.fetch,`${
this.url}
/PutVectors`,e,{
headers:this.headers}
))||{
}
,error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Kt(t))return{
data:null,error:t}
;
throw t}
}
)}
getVectors(e){
return se(this,void 0,void 0,function*(){
try{
return{
data:yield Jt(this.fetch,`${
this.url}
/GetVectors`,e,{
headers:this.headers}
),error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Kt(t))return{
data:null,error:t}
;
throw t}
}
)}
listVectors(e){
return se(this,void 0,void 0,function*(){
try{
if(e.segmentCount!==void 0){
if(e.segmentCount<1||e.segmentCount>16)throw new Error("segmentCount must be between 1 and 16");
if(e.segmentIndex!==void 0&&(e.segmentIndex<0||e.segmentIndex>=e.segmentCount))throw new Error(`segmentIndex must be between 0 and ${
e.segmentCount-1}
`)}
return{
data:yield Jt(this.fetch,`${
this.url}
/ListVectors`,e,{
headers:this.headers}
),error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Kt(t))return{
data:null,error:t}
;
throw t}
}
)}
queryVectors(e){
return se(this,void 0,void 0,function*(){
try{
return{
data:yield Jt(this.fetch,`${
this.url}
/QueryVectors`,e,{
headers:this.headers}
),error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Kt(t))return{
data:null,error:t}
;
throw t}
}
)}
deleteVectors(e){
return se(this,void 0,void 0,function*(){
try{
if(e.keys.length<1||e.keys.length>500)throw new Error("Keys batch size must be between 1 and 500 items");
return{
data:(yield Jt(this.fetch,`${
this.url}
/DeleteVectors`,e,{
headers:this.headers}
))||{
}
,error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Kt(t))return{
data:null,error:t}
;
throw t}
}
)}
}
class kS{
constructor(e,t={
}
,i){
this.shouldThrowOnError=!1,this.url=e.replace(/\/$/,""),this.headers=Object.assign(Object.assign({
}
,th),t),this.fetch=rh(i)}
throwOnError(){
return this.shouldThrowOnError=!0,this}
createBucket(e){
return se(this,void 0,void 0,function*(){
try{
return{
data:(yield Jt(this.fetch,`${
this.url}
/CreateVectorBucket`,{
vectorBucketName:e}
,{
headers:this.headers}
))||{
}
,error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Kt(t))return{
data:null,error:t}
;
throw t}
}
)}
getBucket(e){
return se(this,void 0,void 0,function*(){
try{
return{
data:yield Jt(this.fetch,`${
this.url}
/GetVectorBucket`,{
vectorBucketName:e}
,{
headers:this.headers}
),error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Kt(t))return{
data:null,error:t}
;
throw t}
}
)}
listBuckets(){
return se(this,arguments,void 0,function*(e={
}
){
try{
return{
data:yield Jt(this.fetch,`${
this.url}
/ListVectorBuckets`,e,{
headers:this.headers}
),error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Kt(t))return{
data:null,error:t}
;
throw t}
}
)}
deleteBucket(e){
return se(this,void 0,void 0,function*(){
try{
return{
data:(yield Jt(this.fetch,`${
this.url}
/DeleteVectorBucket`,{
vectorBucketName:e}
,{
headers:this.headers}
))||{
}
,error:null}
}
catch(t){
if(this.shouldThrowOnError)throw t;
if(Kt(t))return{
data:null,error:t}
;
throw t}
}
)}
}
class SS extends kS{
constructor(e,t={
}
){
super(e,t.headers||{
}
,t.fetch)}
from(e){
return new TS(this.url,this.headers,e,this.fetch)}
}
class TS extends bS{
constructor(e,t,i,o){
super(e,t,o),this.vectorBucketName=i}
createIndex(e){
const t=Object.create(null,{
createIndex:{
get:()=>super.createIndex}
}
);
return se(this,void 0,void 0,function*(){
return t.createIndex.call(this,Object.assign(Object.assign({
}
,e),{
vectorBucketName:this.vectorBucketName}
))}
)}
listIndexes(){
const e=Object.create(null,{
listIndexes:{
get:()=>super.listIndexes}
}
);
return se(this,arguments,void 0,function*(t={
}
){
return e.listIndexes.call(this,Object.assign(Object.assign({
}
,t),{
vectorBucketName:this.vectorBucketName}
))}
)}
getIndex(e){
const t=Object.create(null,{
getIndex:{
get:()=>super.getIndex}
}
);
return se(this,void 0,void 0,function*(){
return t.getIndex.call(this,this.vectorBucketName,e)}
)}
deleteIndex(e){
const t=Object.create(null,{
deleteIndex:{
get:()=>super.deleteIndex}
}
);
return se(this,void 0,void 0,function*(){
return t.deleteIndex.call(this,this.vectorBucketName,e)}
)}
index(e){
return new xS(this.url,this.headers,this.vectorBucketName,e,this.fetch)}
}
class xS extends ES{
constructor(e,t,i,o,a){
super(e,t,a),this.vectorBucketName=i,this.indexName=o}
putVectors(e){
const t=Object.create(null,{
putVectors:{
get:()=>super.putVectors}
}
);
return se(this,void 0,void 0,function*(){
return t.putVectors.call(this,Object.assign(Object.assign({
}
,e),{
vectorBucketName:this.vectorBucketName,indexName:this.indexName}
))}
)}
getVectors(e){
const t=Object.create(null,{
getVectors:{
get:()=>super.getVectors}
}
);
return se(this,void 0,void 0,function*(){
return t.getVectors.call(this,Object.assign(Object.assign({
}
,e),{
vectorBucketName:this.vectorBucketName,indexName:this.indexName}
))}
)}
listVectors(){
const e=Object.create(null,{
listVectors:{
get:()=>super.listVectors}
}
);
return se(this,arguments,void 0,function*(t={
}
){
return e.listVectors.call(this,Object.assign(Object.assign({
}
,t),{
vectorBucketName:this.vectorBucketName,indexName:this.indexName}
))}
)}
queryVectors(e){
const t=Object.create(null,{
queryVectors:{
get:()=>super.queryVectors}
}
);
return se(this,void 0,void 0,function*(){
return t.queryVectors.call(this,Object.assign(Object.assign({
}
,e),{
vectorBucketName:this.vectorBucketName,indexName:this.indexName}
))}
)}
deleteVectors(e){
const t=Object.create(null,{
deleteVectors:{
get:()=>super.deleteVectors}
}
);
return se(this,void 0,void 0,function*(){
return t.deleteVectors.call(this,Object.assign(Object.assign({
}
,e),{
vectorBucketName:this.vectorBucketName,indexName:this.indexName}
))}
)}
}
class CS extends gS{
constructor(e,t={
}
,i,o){
super(e,t,i,o)}
from(e){
return new pS(this.url,this.headers,e,this.fetch)}
get vectors(){
return new SS(this.url+"/vector",{
headers:this.headers,fetch:this.fetch}
)}
get analytics(){
return new vS(this.url+"/iceberg",this.headers,this.fetch)}
}
const PS="2.76.1";
let po="";
typeof Deno<"u"?po="deno":typeof document<"u"?po="web":typeof navigator<"u"&&navigator.product==="ReactNative"?po="react-native":po="node";
const OS={
"X-Client-Info":`supabase-js-${
po}
/${
PS}
`}
,RS={
headers:OS}
,IS={
schema:"public"}
,jS={
autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"}
,$S={
}
,LS=r=>{
let e;
return r?e=r:typeof fetch>"u"?e=hy:e=fetch,(...t)=>e(...t)}
,DS=()=>typeof Headers>"u"?py:Headers,NS=(r,e,t)=>{
const i=LS(t),o=DS();
return async(a,u)=>{
var c;
const f=(c=await e())!==null&&c!==void 0?c:r;
let h=new o(u==null?void 0:u.headers);
return h.has("apikey")||h.set("apikey",r),h.has("Authorization")||h.set("Authorization",`Bearer ${
f}
`),i(a,Object.assign(Object.assign({
}
,u),{
headers:h}
))}
}
;
function MS(r){
return r.endsWith("/")?r:r+"/"}
function FS(r,e){
var t,i;
const{
db:o,auth:a,realtime:u,global:c}
=r,{
db:f,auth:h,realtime:g,global:m}
=e,y={
db:Object.assign(Object.assign({
}
,f),o),auth:Object.assign(Object.assign({
}
,h),a),realtime:Object.assign(Object.assign({
}
,g),u),storage:{
}
,global:Object.assign(Object.assign(Object.assign({
}
,m),c),{
headers:Object.assign(Object.assign({
}
,(t=m==null?void 0:m.headers)!==null&&t!==void 0?t:{
}
),(i=c==null?void 0:c.headers)!==null&&i!==void 0?i:{
}
)}
),accessToken:async()=>""}
;
return r.accessToken?y.accessToken=r.accessToken:delete y.accessToken,y}
function US(r){
const e=r==null?void 0:r.trim();
if(!e)throw new Error("supabaseUrl is required.");
if(!e.match(/^https?:\/\//i))throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");
try{
return new URL(MS(e))}
catch{
throw Error("Invalid supabaseUrl: Provided URL is malformed.")}
}
const Ty="2.76.1",Vi=30*1e3,af=3,vd=af*Vi,BS="http://localhost:9999",zS="supabase.auth.token",HS={
"X-Client-Info":`gotrue-js/${
Ty}
`}
,lf="X-Supabase-Api-Version",xy={
"2024-01-01":{
timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}
}
,qS=/^([a-z0-9_-]{
4}
)*($|[a-z0-9_-]{
3}
$|[a-z0-9_-]{
2}
$)$/i,VS=600*1e3;
class Oo extends Error{
constructor(e,t,i){
super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=i}
}
function fe(r){
return typeof r=="object"&&r!==null&&"__isAuthError"in r}
class WS extends Oo{
constructor(e,t,i){
super(e,t,i),this.name="AuthApiError",this.status=t,this.code=i}
}
function GS(r){
return fe(r)&&r.name==="AuthApiError"}
class ei extends Oo{
constructor(e,t){
super(e),this.name="AuthUnknownError",this.originalError=t}
}
class Pn extends Oo{
constructor(e,t,i,o){
super(e,i,o),this.name=t,this.status=i}
}
class wn extends Pn{
constructor(){
super("Auth session missing!","AuthSessionMissingError",400,void 0)}
}
function KS(r){
return fe(r)&&r.name==="AuthSessionMissingError"}
class Mi extends Pn{
constructor(){
super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}
}
class cl extends Pn{
constructor(e){
super(e,"AuthInvalidCredentialsError",400,void 0)}
}
class dl extends Pn{
constructor(e,t=null){
super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}
toJSON(){
return{
name:this.name,message:this.message,status:this.status,details:this.details}
}
}
function JS(r){
return fe(r)&&r.name==="AuthImplicitGrantRedirectError"}
class Yv extends Pn{
constructor(e,t=null){
super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}
toJSON(){
return{
name:this.name,message:this.message,status:this.status,details:this.details}
}
}
class uf extends Pn{
constructor(e,t){
super(e,"AuthRetryableFetchError",t,void 0)}
}
function md(r){
return fe(r)&&r.name==="AuthRetryableFetchError"}
class Qv extends Pn{
constructor(e,t,i){
super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=i}
}
class cf extends Pn{
constructor(e){
super(e,"AuthInvalidJwtError",400,"invalid_jwt")}
}
const Rl="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),Xv=` 	
\r=`.split(""),YS=(()=>{
const r=new Array(128);
for(let e=0;
e<r.length;
e+=1)r[e]=-1;
for(let e=0;
e<Xv.length;
e+=1)r[Xv[e].charCodeAt(0)]=-2;
for(let e=0;
e<Rl.length;
e+=1)r[Rl[e].charCodeAt(0)]=e;
return r}
)();
function Zv(r,e,t){
if(r!==null)for(e.queue=e.queue<<8|r,e.queuedBits+=8;
e.queuedBits>=6;
){
const i=e.queue>>e.queuedBits-6&63;
t(Rl[i]),e.queuedBits-=6}
else if(e.queuedBits>0)for(e.queue=e.queue<<6-e.queuedBits,e.queuedBits=6;
e.queuedBits>=6;
){
const i=e.queue>>e.queuedBits-6&63;
t(Rl[i]),e.queuedBits-=6}
}
function Cy(r,e,t){
const i=YS[r];
if(i>-1)for(e.queue=e.queue<<6|i,e.queuedBits+=6;
e.queuedBits>=8;
)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;
else{
if(i===-2)return;
throw new Error(`Invalid Base64-URL character "${
String.fromCharCode(r)}
"`)}
}
function em(r){
const e=[],t=u=>{
e.push(String.fromCodePoint(u))}
,i={
utf8seq:0,codepoint:0}
,o={
queue:0,queuedBits:0}
,a=u=>{
ZS(u,i,t)}
;
for(let u=0;
u<r.length;
u+=1)Cy(r.charCodeAt(u),o,a);
return e.join("")}
function QS(r,e){
if(r<=127){
e(r);
return}
else if(r<=2047){
e(192|r>>6),e(128|r&63);
return}
else if(r<=65535){
e(224|r>>12),e(128|r>>6&63),e(128|r&63);
return}
else if(r<=1114111){
e(240|r>>18),e(128|r>>12&63),e(128|r>>6&63),e(128|r&63);
return}
throw new Error(`Unrecognized Unicode codepoint: ${
r.toString(16)}
`)}
function XS(r,e){
for(let t=0;
t<r.length;
t+=1){
let i=r.charCodeAt(t);
if(i>55295&&i<=56319){
const o=(i-55296)*1024&65535;
i=(r.charCodeAt(t+1)-56320&65535|o)+65536,t+=1}
QS(i,e)}
}
function ZS(r,e,t){
if(e.utf8seq===0){
if(r<=127){
t(r);
return}
for(let i=1;
i<6;
i+=1)if((r>>7-i&1)===0){
e.utf8seq=i;
break}
if(e.utf8seq===2)e.codepoint=r&31;
else if(e.utf8seq===3)e.codepoint=r&15;
else if(e.utf8seq===4)e.codepoint=r&7;
else throw new Error("Invalid UTF-8 sequence");
e.utf8seq-=1}
else if(e.utf8seq>0){
if(r<=127)throw new Error("Invalid UTF-8 sequence");
e.codepoint=e.codepoint<<6|r&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}
}
function Yi(r){
const e=[],t={
queue:0,queuedBits:0}
,i=o=>{
e.push(o)}
;
for(let o=0;
o<r.length;
o+=1)Cy(r.charCodeAt(o),t,i);
return new Uint8Array(e)}
function e1(r){
const e=[];
return XS(r,t=>e.push(t)),new Uint8Array(e)}
function ni(r){
const e=[],t={
queue:0,queuedBits:0}
,i=o=>{
e.push(o)}
;
return r.forEach(o=>Zv(o,t,i)),Zv(null,t,i),e.join("")}
function t1(r){
return Math.round(Date.now()/1e3)+r}
function r1(){
return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(r){
const e=Math.random()*16|0;
return(r=="x"?e:e&3|8).toString(16)}
)}
const Gt=()=>typeof window<"u"&&typeof document<"u",Vn={
tested:!1,writable:!1}
,Py=()=>{
if(!Gt())return!1;
try{
if(typeof globalThis.localStorage!="object")return!1}
catch{
return!1}
if(Vn.tested)return Vn.writable;
const r=`lswt-${
Math.random()}
${
Math.random()}
`;
try{
globalThis.localStorage.setItem(r,r),globalThis.localStorage.removeItem(r),Vn.tested=!0,Vn.writable=!0}
catch{
Vn.tested=!0,Vn.writable=!1}
return Vn.writable}
;
function n1(r){
const e={
}
,t=new URL(r);
if(t.hash&&t.hash[0]==="#")try{
new URLSearchParams(t.hash.substring(1)).forEach((o,a)=>{
e[a]=o}
)}
catch{
}
return t.searchParams.forEach((i,o)=>{
e[o]=i}
),e}
const Oy=r=>{
let e;
return r?e=r:typeof fetch>"u"?e=(...t)=>Te(async()=>{
const{
default:i}
=await Promise.resolve().then(()=>ci);
return{
default:i}
}
,void 0).then(({
default:i}
)=>i(...t)):e=fetch,(...t)=>e(...t)}
,i1=r=>typeof r=="object"&&r!==null&&"status"in r&&"ok"in r&&"json"in r&&typeof r.json=="function",Wi=async(r,e,t)=>{
await r.setItem(e,JSON.stringify(t))}
,Wn=async(r,e)=>{
const t=await r.getItem(e);
if(!t)return null;
try{
return JSON.parse(t)}
catch{
return t}
}
,mn=async(r,e)=>{
await r.removeItem(e)}
;
class eu{
constructor(){
this.promise=new eu.promiseConstructor((e,t)=>{
this.resolve=e,this.reject=t}
)}
}
eu.promiseConstructor=Promise;
function _d(r){
const e=r.split(".");
if(e.length!==3)throw new cf("Invalid JWT structure");
for(let i=0;
i<e.length;
i++)if(!qS.test(e[i]))throw new cf("JWT not in base64url format");
return{
header:JSON.parse(em(e[0])),payload:JSON.parse(em(e[1])),signature:Yi(e[2]),raw:{
header:e[0],payload:e[1]}
}
}
async function s1(r){
return await new Promise(e=>{
setTimeout(()=>e(null),r)}
)}
function o1(r,e){
return new Promise((i,o)=>{
(async()=>{
for(let a=0;
a<1/0;
a++)try{
const u=await r(a);
if(!e(a,null,u)){
i(u);
return}
}
catch(u){
if(!e(a,u)){
o(u);
return}
}
}
)()}
)}
function a1(r){
return("0"+r.toString(16)).substr(-2)}
function l1(){
const e=new Uint32Array(56);
if(typeof crypto>"u"){
const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",i=t.length;
let o="";
for(let a=0;
a<56;
a++)o+=t.charAt(Math.floor(Math.random()*i));
return o}
return crypto.getRandomValues(e),Array.from(e,a1).join("")}
async function u1(r){
const t=new TextEncoder().encode(r),i=await crypto.subtle.digest("SHA-256",t),o=new Uint8Array(i);
return Array.from(o).map(a=>String.fromCharCode(a)).join("")}
async function c1(r){
if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),r;
const t=await u1(r);
return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
async function Fi(r,e,t=!1){
const i=l1();
let o=i;
t&&(o+="/PASSWORD_RECOVERY"),await Wi(r,`${
e}
-code-verifier`,o);
const a=await c1(i);
return[a,i===a?"plain":"s256"]}
const d1=/^2[0-9]{
3}
-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;
function f1(r){
const e=r.headers.get(lf);
if(!e||!e.match(d1))return null;
try{
return new Date(`${
e}
T00:00:00.0Z`)}
catch{
return null}
}
function h1(r){
if(!r)throw new Error("Missing exp claim");
const e=Math.floor(Date.now()/1e3);
if(r<=e)throw new Error("JWT has expired")}
function p1(r){
switch(r){
case"RS256":return{
name:"RSASSA-PKCS1-v1_5",hash:{
name:"SHA-256"}
}
;
case"ES256":return{
name:"ECDSA",namedCurve:"P-256",hash:{
name:"SHA-256"}
}
;
default:throw new Error("Invalid alg claim")}
}
const g1=/^[0-9a-f]{
8}
-[0-9a-f]{
4}
-[0-9a-f]{
4}
-[0-9a-f]{
4}
-[0-9a-f]{
12}
$/;
function Ui(r){
if(!g1.test(r))throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")}
function yd(){
const r={
}
;
return new Proxy(r,{
get:(e,t)=>{
if(t==="__isUserNotAvailableProxy")return!0;
if(typeof t=="symbol"){
const i=t.toString();
if(i==="Symbol(Symbol.toPrimitive)"||i==="Symbol(Symbol.toStringTag)"||i==="Symbol(util.inspect.custom)")return}
throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${
t}
" property of the session object is not supported. Please use getUser() instead.`)}
,set:(e,t)=>{
throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${
t}
" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}
,deleteProperty:(e,t)=>{
throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${
t}
" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}
}
)}
function tm(r){
return JSON.parse(JSON.stringify(r))}
const Yn=r=>r.msg||r.message||r.error_description||r.error||JSON.stringify(r),v1=[502,503,504];
async function rm(r){
var e;
if(!i1(r))throw new uf(Yn(r),0);
if(v1.includes(r.status))throw new uf(Yn(r),r.status);
let t;
try{
t=await r.json()}
catch(a){
throw new ei(Yn(a),a)}
let i;
const o=f1(r);
if(o&&o.getTime()>=xy["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?i=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(i=t.error_code),i){
if(i==="weak_password")throw new Qv(Yn(t),r.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);
if(i==="session_not_found")throw new wn}
else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((a,u)=>a&&typeof u=="string",!0))throw new Qv(Yn(t),r.status,t.weak_password.reasons);
throw new WS(Yn(t),r.status||500,i)}
const m1=(r,e,t,i)=>{
const o={
method:r,headers:(e==null?void 0:e.headers)||{
}
}
;
return r==="GET"?o:(o.headers=Object.assign({
"Content-Type":"application/json;
charset=UTF-8"}
,e==null?void 0:e.headers),o.body=JSON.stringify(i),Object.assign(Object.assign({
}
,o),t))}
;
async function ve(r,e,t,i){
var o;
const a=Object.assign({
}
,i==null?void 0:i.headers);
a[lf]||(a[lf]=xy["2024-01-01"].name),i!=null&&i.jwt&&(a.Authorization=`Bearer ${
i.jwt}
`);
const u=(o=i==null?void 0:i.query)!==null&&o!==void 0?o:{
}
;
i!=null&&i.redirectTo&&(u.redirect_to=i.redirectTo);
const c=Object.keys(u).length?"?"+new URLSearchParams(u).toString():"",f=await _1(r,e,t+c,{
headers:a,noResolveJson:i==null?void 0:i.noResolveJson}
,{
}
,i==null?void 0:i.body);
return i!=null&&i.xform?i==null?void 0:i.xform(f):{
data:Object.assign({
}
,f),error:null}
}
async function _1(r,e,t,i,o,a){
const u=m1(e,i,o,a);
let c;
try{
c=await r(t,Object.assign({
}
,u))}
catch(f){
throw console.error(f),new uf(Yn(f),0)}
if(c.ok||await rm(c),i!=null&&i.noResolveJson)return c;
try{
return await c.json()}
catch(f){
await rm(f)}
}
function hr(r){
var e;
let t=null;
A1(r)&&(t=Object.assign({
}
,r),r.expires_at||(t.expires_at=t1(r.expires_in)));
const i=(e=r.user)!==null&&e!==void 0?e:r;
return{
data:{
session:t,user:i}
,error:null}
}
function nm(r){
const e=hr(r);
return!e.error&&r.weak_password&&typeof r.weak_password=="object"&&Array.isArray(r.weak_password.reasons)&&r.weak_password.reasons.length&&r.weak_password.message&&typeof r.weak_password.message=="string"&&r.weak_password.reasons.reduce((t,i)=>t&&typeof i=="string",!0)&&(e.data.weak_password=r.weak_password),e}
function bn(r){
var e;
return{
data:{
user:(e=r.user)!==null&&e!==void 0?e:r}
,error:null}
}
function y1(r){
return{
data:r,error:null}
}
function w1(r){
const{
action_link:e,email_otp:t,hashed_token:i,redirect_to:o,verification_type:a}
=r,u=as(r,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),c={
action_link:e,email_otp:t,hashed_token:i,redirect_to:o,verification_type:a}
,f=Object.assign({
}
,u);
return{
data:{
properties:c,user:f}
,error:null}
}
function im(r){
return r}
function A1(r){
return r.access_token&&r.refresh_token&&r.expires_in}
const wd=["global","local","others"];
class b1{
constructor({
url:e="",headers:t={
}
,fetch:i}
){
this.url=e,this.headers=t,this.fetch=Oy(i),this.mfa={
listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)}
,this.oauth={
listClients:this._listOAuthClients.bind(this),createClient:this._createOAuthClient.bind(this),getClient:this._getOAuthClient.bind(this),deleteClient:this._deleteOAuthClient.bind(this),regenerateClientSecret:this._regenerateOAuthClientSecret.bind(this)}
}
async signOut(e,t=wd[0]){
if(wd.indexOf(t)<0)throw new Error(`@supabase/auth-js: Parameter scope must be one of ${
wd.join(", ")}
`);
try{
return await ve(this.fetch,"POST",`${
this.url}
/logout?scope=${
t}
`,{
headers:this.headers,jwt:e,noResolveJson:!0}
),{
data:null,error:null}
}
catch(i){
if(fe(i))return{
data:null,error:i}
;
throw i}
}
async inviteUserByEmail(e,t={
}
){
try{
return await ve(this.fetch,"POST",`${
this.url}
/invite`,{
body:{
email:e,data:t.data}
,headers:this.headers,redirectTo:t.redirectTo,xform:bn}
)}
catch(i){
if(fe(i))return{
data:{
user:null}
,error:i}
;
throw i}
}
async generateLink(e){
try{
const{
options:t}
=e,i=as(e,["options"]),o=Object.assign(Object.assign({
}
,i),t);
return"newEmail"in i&&(o.new_email=i==null?void 0:i.newEmail,delete o.newEmail),await ve(this.fetch,"POST",`${
this.url}
/admin/generate_link`,{
body:o,headers:this.headers,xform:w1,redirectTo:t==null?void 0:t.redirectTo}
)}
catch(t){
if(fe(t))return{
data:{
properties:null,user:null}
,error:t}
;
throw t}
}
async createUser(e){
try{
return await ve(this.fetch,"POST",`${
this.url}
/admin/users`,{
body:e,headers:this.headers,xform:bn}
)}
catch(t){
if(fe(t))return{
data:{
user:null}
,error:t}
;
throw t}
}
async listUsers(e){
var t,i,o,a,u,c,f;
try{
const h={
nextPage:null,lastPage:0,total:0}
,g=await ve(this.fetch,"GET",`${
this.url}
/admin/users`,{
headers:this.headers,noResolveJson:!0,query:{
page:(i=(t=e==null?void 0:e.page)===null||t===void 0?void 0:t.toString())!==null&&i!==void 0?i:"",per_page:(a=(o=e==null?void 0:e.perPage)===null||o===void 0?void 0:o.toString())!==null&&a!==void 0?a:""}
,xform:im}
);
if(g.error)throw g.error;
const m=await g.json(),y=(u=g.headers.get("x-total-count"))!==null&&u!==void 0?u:0,w=(f=(c=g.headers.get("link"))===null||c===void 0?void 0:c.split(","))!==null&&f!==void 0?f:[];
return w.length>0&&(w.forEach(E=>{
const b=parseInt(E.split(";
")[0].split("=")[1].substring(0,1)),A=JSON.parse(E.split(";
")[1].split("=")[1]);
h[`${
A}
Page`]=b}
),h.total=parseInt(y)),{
data:Object.assign(Object.assign({
}
,m),h),error:null}
}
catch(h){
if(fe(h))return{
data:{
users:[]}
,error:h}
;
throw h}
}
async getUserById(e){
Ui(e);
try{
return await ve(this.fetch,"GET",`${
this.url}
/admin/users/${
e}
`,{
headers:this.headers,xform:bn}
)}
catch(t){
if(fe(t))return{
data:{
user:null}
,error:t}
;
throw t}
}
async updateUserById(e,t){
Ui(e);
try{
return await ve(this.fetch,"PUT",`${
this.url}
/admin/users/${
e}
`,{
body:t,headers:this.headers,xform:bn}
)}
catch(i){
if(fe(i))return{
data:{
user:null}
,error:i}
;
throw i}
}
async deleteUser(e,t=!1){
Ui(e);
try{
return await ve(this.fetch,"DELETE",`${
this.url}
/admin/users/${
e}
`,{
headers:this.headers,body:{
should_soft_delete:t}
,xform:bn}
)}
catch(i){
if(fe(i))return{
data:{
user:null}
,error:i}
;
throw i}
}
async _listFactors(e){
Ui(e.userId);
try{
const{
data:t,error:i}
=await ve(this.fetch,"GET",`${
this.url}
/admin/users/${
e.userId}
/factors`,{
headers:this.headers,xform:o=>({
data:{
factors:o}
,error:null}
)}
);
return{
data:t,error:i}
}
catch(t){
if(fe(t))return{
data:null,error:t}
;
throw t}
}
async _deleteFactor(e){
Ui(e.userId),Ui(e.id);
try{
return{
data:await ve(this.fetch,"DELETE",`${
this.url}
/admin/users/${
e.userId}
/factors/${
e.id}
`,{
headers:this.headers}
),error:null}
}
catch(t){
if(fe(t))return{
data:null,error:t}
;
throw t}
}
async _listOAuthClients(e){
var t,i,o,a,u,c,f;
try{
const h={
nextPage:null,lastPage:0,total:0}
,g=await ve(this.fetch,"GET",`${
this.url}
/admin/oauth/clients`,{
headers:this.headers,noResolveJson:!0,query:{
page:(i=(t=e==null?void 0:e.page)===null||t===void 0?void 0:t.toString())!==null&&i!==void 0?i:"",per_page:(a=(o=e==null?void 0:e.perPage)===null||o===void 0?void 0:o.toString())!==null&&a!==void 0?a:""}
,xform:im}
);
if(g.error)throw g.error;
const m=await g.json(),y=(u=g.headers.get("x-total-count"))!==null&&u!==void 0?u:0,w=(f=(c=g.headers.get("link"))===null||c===void 0?void 0:c.split(","))!==null&&f!==void 0?f:[];
return w.length>0&&(w.forEach(E=>{
const b=parseInt(E.split(";
")[0].split("=")[1].substring(0,1)),A=JSON.parse(E.split(";
")[1].split("=")[1]);
h[`${
A}
Page`]=b}
),h.total=parseInt(y)),{
data:Object.assign(Object.assign({
}
,m),h),error:null}
}
catch(h){
if(fe(h))return{
data:{
clients:[]}
,error:h}
;
throw h}
}
async _createOAuthClient(e){
try{
return await ve(this.fetch,"POST",`${
this.url}
/admin/oauth/clients`,{
body:e,headers:this.headers,xform:t=>({
data:t,error:null}
)}
)}
catch(t){
if(fe(t))return{
data:null,error:t}
;
throw t}
}
async _getOAuthClient(e){
try{
return await ve(this.fetch,"GET",`${
this.url}
/admin/oauth/clients/${
e}
`,{
headers:this.headers,xform:t=>({
data:t,error:null}
)}
)}
catch(t){
if(fe(t))return{
data:null,error:t}
;
throw t}
}
async _deleteOAuthClient(e){
try{
return await ve(this.fetch,"DELETE",`${
this.url}
/admin/oauth/clients/${
e}
`,{
headers:this.headers,xform:t=>({
data:t,error:null}
)}
)}
catch(t){
if(fe(t))return{
data:null,error:t}
;
throw t}
}
async _regenerateOAuthClientSecret(e){
try{
return await ve(this.fetch,"POST",`${
this.url}
/admin/oauth/clients/${
e}
/regenerate_secret`,{
headers:this.headers,xform:t=>({
data:t,error:null}
)}
)}
catch(t){
if(fe(t))return{
data:null,error:t}
;
throw t}
}
}
function sm(r={
}
){
return{
getItem:e=>r[e]||null,setItem:(e,t)=>{
r[e]=t}
,removeItem:e=>{
delete r[e]}
}
}
const Bi={
debug:!!(globalThis&&Py()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug")==="true")}
;
class Ry extends Error{
constructor(e){
super(e),this.isAcquireTimeout=!0}
}
class E1 extends Ry{
}
async function k1(r,e,t){
Bi.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquire lock",r,e);
const i=new globalThis.AbortController;
return e>0&&setTimeout(()=>{
i.abort(),Bi.debug&&console.log("@supabase/gotrue-js: navigatorLock acquire timed out",r)}
,e),await Promise.resolve().then(()=>globalThis.navigator.locks.request(r,e===0?{
mode:"exclusive",ifAvailable:!0}
:{
mode:"exclusive",signal:i.signal}
,async o=>{
if(o){
Bi.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquired",r,o.name);
try{
return await t()}
finally{
Bi.debug&&console.log("@supabase/gotrue-js: navigatorLock: released",r,o.name)}
}
else{
if(e===0)throw Bi.debug&&console.log("@supabase/gotrue-js: navigatorLock: not immediately available",r),new E1(`Acquiring an exclusive Navigator LockManager lock "${
r}
" immediately failed`);
if(Bi.debug)try{
const a=await globalThis.navigator.locks.query();
console.log("@supabase/gotrue-js: Navigator LockManager state",JSON.stringify(a,null,"  "))}
catch(a){
console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state",a)}
return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"),await t()}
}
))}
function S1(){
if(typeof globalThis!="object")try{
Object.defineProperty(Object.prototype,"__magic__",{
get:function(){
return this}
,configurable:!0}
),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}
catch{
typeof self<"u"&&(self.globalThis=self)}
}
function Iy(r){
if(!/^0x[a-fA-F0-9]{
40}
$/.test(r))throw new Error(`@supabase/auth-js: Address "${
r}
" is invalid.`);
return r.toLowerCase()}
function T1(r){
return parseInt(r,16)}
function x1(r){
const e=new TextEncoder().encode(r);
return"0x"+Array.from(e,i=>i.toString(16).padStart(2,"0")).join("")}
function C1(r){
var e;
const{
chainId:t,domain:i,expirationTime:o,issuedAt:a=new Date,nonce:u,notBefore:c,requestId:f,resources:h,scheme:g,uri:m,version:y}
=r;
{
if(!Number.isInteger(t))throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${
t}
`);
if(!i)throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');
if(u&&u.length<8)throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${
u}
`);
if(!m)throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');
if(y!=="1")throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${
y}
`);
if(!((e=r.statement)===null||e===void 0)&&e.includes(`
`))throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${
r.statement}
`)}
const w=Iy(r.address),E=g?`${
g}
://${
i}
`:i,b=r.statement?`${
r.statement}

`:"",A=`${
E}
 wants you to sign in with your Ethereum account:
${
w}

${
b}
`;
let C=`URI: ${
m}

Version: ${
y}

Chain ID: ${
t}
${
u?`
Nonce: ${
u}
`:""}

Issued At: ${
a.toISOString()}
`;
if(o&&(C+=`
Expiration Time: ${
o.toISOString()}
`),c&&(C+=`
Not Before: ${
c.toISOString()}
`),f&&(C+=`
Request ID: ${
f}
`),h){
let P=`
Resources:`;
for(const S of h){
if(!S||typeof S!="string")throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${
S}
`);
P+=`
- ${
S}
`}
C+=P}
return`${
A}

${
C}
`}
class lt extends Error{
constructor({
message:e,code:t,cause:i,name:o}
){
var a;
super(e,{
cause:i}
),this.__isWebAuthnError=!0,this.name=(a=o??(i instanceof Error?i.name:void 0))!==null&&a!==void 0?a:"Unknown Error",this.code=t}
}
class Il extends lt{
constructor(e,t){
super({
code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:t,message:e}
),this.name="WebAuthnUnknownError",this.originalError=t}
}
function P1({
error:r,options:e}
){
var t,i,o;
const{
publicKey:a}
=e;
if(!a)throw Error("options was missing required publicKey property");
if(r.name==="AbortError"){
if(e.signal instanceof AbortSignal)return new lt({
message:"Registration ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:r}
)}
else if(r.name==="ConstraintError"){
if(((t=a.authenticatorSelection)===null||t===void 0?void 0:t.requireResidentKey)===!0)return new lt({
message:"Discoverable credentials were required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",cause:r}
);
if(e.mediation==="conditional"&&((i=a.authenticatorSelection)===null||i===void 0?void 0:i.userVerification)==="required")return new lt({
message:"User verification was required during automatic registration but it could not be performed",code:"ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",cause:r}
);
if(((o=a.authenticatorSelection)===null||o===void 0?void 0:o.userVerification)==="required")return new lt({
message:"User verification was required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",cause:r}
)}
else{
if(r.name==="InvalidStateError")return new lt({
message:"The authenticator was previously registered",code:"ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",cause:r}
);
if(r.name==="NotAllowedError")return new lt({
message:r.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:r}
);
if(r.name==="NotSupportedError")return a.pubKeyCredParams.filter(c=>c.type==="public-key").length===0?new lt({
message:'No entry in pubKeyCredParams was of type "public-key"',code:"ERROR_MALFORMED_PUBKEYCREDPARAMS",cause:r}
):new lt({
message:"No available authenticator supported any of the specified pubKeyCredParams algorithms",code:"ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",cause:r}
);
if(r.name==="SecurityError"){
const u=window.location.hostname;
if(jy(u)){
if(a.rp.id!==u)return new lt({
message:`The RP ID "${
a.rp.id}
" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:r}
)}
else return new lt({
message:`${
window.location.hostname}
 is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:r}
)}
else if(r.name==="TypeError"){
if(a.user.id.byteLength<1||a.user.id.byteLength>64)return new lt({
message:"User ID was not between 1 and 64 characters",code:"ERROR_INVALID_USER_ID_LENGTH",cause:r}
)}
else if(r.name==="UnknownError")return new lt({
message:"The authenticator was unable to process the specified options, or could not create a new credential",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:r}
)}
return new lt({
message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:r}
)}
function O1({
error:r,options:e}
){
const{
publicKey:t}
=e;
if(!t)throw Error("options was missing required publicKey property");
if(r.name==="AbortError"){
if(e.signal instanceof AbortSignal)return new lt({
message:"Authentication ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:r}
)}
else{
if(r.name==="NotAllowedError")return new lt({
message:r.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:r}
);
if(r.name==="SecurityError"){
const i=window.location.hostname;
if(jy(i)){
if(t.rpId!==i)return new lt({
message:`The RP ID "${
t.rpId}
" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:r}
)}
else return new lt({
message:`${
window.location.hostname}
 is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:r}
)}
else if(r.name==="UnknownError")return new lt({
message:"The authenticator was unable to process the specified options, or could not create a new assertion signature",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:r}
)}
return new lt({
message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:r}
)}
class R1{
createNewAbortSignal(){
if(this.controller){
const t=new Error("Cancelling existing WebAuthn API call for new one");
t.name="AbortError",this.controller.abort(t)}
const e=new AbortController;
return this.controller=e,e.signal}
cancelCeremony(){
if(this.controller){
const e=new Error("Manually cancelling existing WebAuthn API call");
e.name="AbortError",this.controller.abort(e),this.controller=void 0}
}
}
const I1=new R1;
function j1(r){
if(!r)throw new Error("Credential creation options are required");
if(typeof PublicKeyCredential<"u"&&"parseCreationOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseCreationOptionsFromJSON=="function")return PublicKeyCredential.parseCreationOptionsFromJSON(r);
const{
challenge:e,user:t,excludeCredentials:i}
=r,o=as(r,["challenge","user","excludeCredentials"]),a=Yi(e).buffer,u=Object.assign(Object.assign({
}
,t),{
id:Yi(t.id).buffer}
),c=Object.assign(Object.assign({
}
,o),{
challenge:a,user:u}
);
if(i&&i.length>0){
c.excludeCredentials=new Array(i.length);
for(let f=0;
f<i.length;
f++){
const h=i[f];
c.excludeCredentials[f]=Object.assign(Object.assign({
}
,h),{
id:Yi(h.id).buffer,type:h.type||"public-key",transports:h.transports}
)}
}
return c}
function $1(r){
if(!r)throw new Error("Credential request options are required");
if(typeof PublicKeyCredential<"u"&&"parseRequestOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseRequestOptionsFromJSON=="function")return PublicKeyCredential.parseRequestOptionsFromJSON(r);
const{
challenge:e,allowCredentials:t}
=r,i=as(r,["challenge","allowCredentials"]),o=Yi(e).buffer,a=Object.assign(Object.assign({
}
,i),{
challenge:o}
);
if(t&&t.length>0){
a.allowCredentials=new Array(t.length);
for(let u=0;
u<t.length;
u++){
const c=t[u];
a.allowCredentials[u]=Object.assign(Object.assign({
}
,c),{
id:Yi(c.id).buffer,type:c.type||"public-key",transports:c.transports}
)}
}
return a}
function L1(r){
var e;
if("toJSON"in r&&typeof r.toJSON=="function")return r.toJSON();
const t=r;
return{
id:r.id,rawId:r.id,response:{
attestationObject:ni(new Uint8Array(r.response.attestationObject)),clientDataJSON:ni(new Uint8Array(r.response.clientDataJSON))}
,type:"public-key",clientExtensionResults:r.getClientExtensionResults(),authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}
}
function D1(r){
var e;
if("toJSON"in r&&typeof r.toJSON=="function")return r.toJSON();
const t=r,i=r.getClientExtensionResults(),o=r.response;
return{
id:r.id,rawId:r.id,response:{
authenticatorData:ni(new Uint8Array(o.authenticatorData)),clientDataJSON:ni(new Uint8Array(o.clientDataJSON)),signature:ni(new Uint8Array(o.signature)),userHandle:o.userHandle?ni(new Uint8Array(o.userHandle)):void 0}
,type:"public-key",clientExtensionResults:i,authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}
}
function jy(r){
return r==="localhost"||/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{
2,}
$/i.test(r)}
function om(){
var r,e;
return!!(Gt()&&"PublicKeyCredential"in window&&window.PublicKeyCredential&&"credentials"in navigator&&typeof((r=navigator==null?void 0:navigator.credentials)===null||r===void 0?void 0:r.create)=="function"&&typeof((e=navigator==null?void 0:navigator.credentials)===null||e===void 0?void 0:e.get)=="function")}
async function N1(r){
try{
const e=await navigator.credentials.create(r);
return e?e instanceof PublicKeyCredential?{
data:e,error:null}
:{
data:null,error:new Il("Browser returned unexpected credential type",e)}
:{
data:null,error:new Il("Empty credential response",e)}
}
catch(e){
return{
data:null,error:P1({
error:e,options:r}
)}
}
}
async function M1(r){
try{
const e=await navigator.credentials.get(r);
return e?e instanceof PublicKeyCredential?{
data:e,error:null}
:{
data:null,error:new Il("Browser returned unexpected credential type",e)}
:{
data:null,error:new Il("Empty credential response",e)}
}
catch(e){
return{
data:null,error:O1({
error:e,options:r}
)}
}
}
const F1={
hints:["security-key"],authenticatorSelection:{
authenticatorAttachment:"cross-platform",requireResidentKey:!1,userVerification:"preferred",residentKey:"discouraged"}
,attestation:"none"}
,U1={
userVerification:"preferred",hints:["security-key"]}
;
function jl(...r){
const e=o=>o!==null&&typeof o=="object"&&!Array.isArray(o),t=o=>o instanceof ArrayBuffer||ArrayBuffer.isView(o),i={
}
;
for(const o of r)if(o)for(const a in o){
const u=o[a];
if(u!==void 0)if(Array.isArray(u))i[a]=u;
else if(t(u))i[a]=u;
else if(e(u)){
const c=i[a];
e(c)?i[a]=jl(c,u):i[a]=jl(u)}
else i[a]=u}
return i}
function B1(r,e){
return jl(F1,r,e||{
}
)}
function z1(r,e){
return jl(U1,r,e||{
}
)}
class H1{
constructor(e){
this.client=e,this.enroll=this._enroll.bind(this),this.challenge=this._challenge.bind(this),this.verify=this._verify.bind(this),this.authenticate=this._authenticate.bind(this),this.register=this._register.bind(this)}
async _enroll(e){
return this.client.mfa.enroll(Object.assign(Object.assign({
}
,e),{
factorType:"webauthn"}
))}
async _challenge({
factorId:e,webauthn:t,friendlyName:i,signal:o}
,a){
try{
const{
data:u,error:c}
=await this.client.mfa.challenge({
factorId:e,webauthn:t}
);
if(!u)return{
data:null,error:c}
;
const f=o??I1.createNewAbortSignal();
if(u.webauthn.type==="create"){
const{
user:h}
=u.webauthn.credential_options.publicKey;
h.name||(h.name=`${
h.id}
:${
i}
`),h.displayName||(h.displayName=h.name)}
switch(u.webauthn.type){
case"create":{
const h=B1(u.webauthn.credential_options.publicKey,a==null?void 0:a.create),{
data:g,error:m}
=await N1({
publicKey:h,signal:f}
);
return g?{
data:{
factorId:e,challengeId:u.id,webauthn:{
type:u.webauthn.type,credential_response:g}
}
,error:null}
:{
data:null,error:m}
}
case"request":{
const h=z1(u.webauthn.credential_options.publicKey,a==null?void 0:a.request),{
data:g,error:m}
=await M1(Object.assign(Object.assign({
}
,u.webauthn.credential_options),{
publicKey:h,signal:f}
));
return g?{
data:{
factorId:e,challengeId:u.id,webauthn:{
type:u.webauthn.type,credential_response:g}
}
,error:null}
:{
data:null,error:m}
}
}
}
catch(u){
return fe(u)?{
data:null,error:u}
:{
data:null,error:new ei("Unexpected error in challenge",u)}
}
}
async _verify({
challengeId:e,factorId:t,webauthn:i}
){
return this.client.mfa.verify({
factorId:t,challengeId:e,webauthn:i}
)}
async _authenticate({
factorId:e,webauthn:{
rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:i=typeof window<"u"?[window.location.origin]:void 0,signal:o}
}
,a){
if(!t)return{
data:null,error:new Oo("rpId is required for WebAuthn authentication")}
;
try{
if(!om())return{
data:null,error:new ei("Browser does not support WebAuthn",null)}
;
const{
data:u,error:c}
=await this.challenge({
factorId:e,webauthn:{
rpId:t,rpOrigins:i}
,signal:o}
,{
request:a}
);
if(!u)return{
data:null,error:c}
;
const{
webauthn:f}
=u;
return this._verify({
factorId:e,challengeId:u.challengeId,webauthn:{
type:f.type,rpId:t,rpOrigins:i,credential_response:f.credential_response}
}
)}
catch(u){
return fe(u)?{
data:null,error:u}
:{
data:null,error:new ei("Unexpected error in authenticate",u)}
}
}
async _register({
friendlyName:e,rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:i=typeof window<"u"?[window.location.origin]:void 0,signal:o}
,a){
if(!t)return{
data:null,error:new Oo("rpId is required for WebAuthn registration")}
;
try{
if(!om())return{
data:null,error:new ei("Browser does not support WebAuthn",null)}
;
const{
data:u,error:c}
=await this._enroll({
friendlyName:e}
);
if(!u)return await this.client.mfa.listFactors().then(g=>{
var m;
return(m=g.data)===null||m===void 0?void 0:m.all.find(y=>y.factor_type==="webauthn"&&y.friendly_name===e&&y.status!=="unverified")}
).then(g=>g?this.client.mfa.unenroll({
factorId:g==null?void 0:g.id}
):void 0),{
data:null,error:c}
;
const{
data:f,error:h}
=await this._challenge({
factorId:u.id,friendlyName:u.friendly_name,webauthn:{
rpId:t,rpOrigins:i}
,signal:o}
,{
create:a}
);
return f?this._verify({
factorId:u.id,challengeId:f.challengeId,webauthn:{
rpId:t,rpOrigins:i,type:f.webauthn.type,credential_response:f.webauthn.credential_response}
}
):{
data:null,error:h}
}
catch(u){
return fe(u)?{
data:null,error:u}
:{
data:null,error:new ei("Unexpected error in register",u)}
}
}
}
S1();
const q1={
url:BS,storageKey:zS,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:HS,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1}
;
async function am(r,e,t){
return await t()}
const zi={
}
;
class Ro{
get jwks(){
var e,t;
return(t=(e=zi[this.storageKey])===null||e===void 0?void 0:e.jwks)!==null&&t!==void 0?t:{
keys:[]}
}
set jwks(e){
zi[this.storageKey]=Object.assign(Object.assign({
}
,zi[this.storageKey]),{
jwks:e}
)}
get jwks_cached_at(){
var e,t;
return(t=(e=zi[this.storageKey])===null||e===void 0?void 0:e.cachedAt)!==null&&t!==void 0?t:Number.MIN_SAFE_INTEGER}
set jwks_cached_at(e){
zi[this.storageKey]=Object.assign(Object.assign({
}
,zi[this.storageKey]),{
cachedAt:e}
)}
constructor(e){
var t,i;
this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.initializePromise=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log,this.instanceID=Ro.nextInstanceID,Ro.nextInstanceID+=1,this.instanceID>0&&Gt()&&console.warn("Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.");
const o=Object.assign(Object.assign({
}
,q1),e);
if(this.logDebugMessages=!!o.debug,typeof o.debug=="function"&&(this.logger=o.debug),this.persistSession=o.persistSession,this.storageKey=o.storageKey,this.autoRefreshToken=o.autoRefreshToken,this.admin=new b1({
url:o.url,headers:o.headers,fetch:o.fetch}
),this.url=o.url,this.headers=o.headers,this.fetch=Oy(o.fetch),this.lock=o.lock||am,this.detectSessionInUrl=o.detectSessionInUrl,this.flowType=o.flowType,this.hasCustomAuthorizationHeader=o.hasCustomAuthorizationHeader,o.lock?this.lock=o.lock:Gt()&&(!((t=globalThis==null?void 0:globalThis.navigator)===null||t===void 0)&&t.locks)?this.lock=k1:this.lock=am,this.jwks||(this.jwks={
keys:[]}
,this.jwks_cached_at=Number.MIN_SAFE_INTEGER),this.mfa={
verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this),webauthn:new H1(this)}
,this.persistSession?(o.storage?this.storage=o.storage:Py()?this.storage=globalThis.localStorage:(this.memoryStorage={
}
,this.storage=sm(this.memoryStorage)),o.userStorage&&(this.userStorage=o.userStorage)):(this.memoryStorage={
}
,this.storage=sm(this.memoryStorage)),Gt()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){
try{
this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}
catch(a){
console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",a)}
(i=this.broadcastChannel)===null||i===void 0||i.addEventListener("message",async a=>{
this._debug("received broadcast notification from other tab or client",a),await this._notifyAllSubscribers(a.data.event,a.data.session,!1)}
)}
this.initialize()}
_debug(...e){
return this.logDebugMessages&&this.logger(`GoTrueClient@${
this.instanceID}
 (${
Ty}
) ${
new Date().toISOString()}
`,...e),this}
async initialize(){
return this.initializePromise?await this.initializePromise:(this.initializePromise=(async()=>await this._acquireLock(-1,async()=>await this._initialize()))(),await this.initializePromise)}
async _initialize(){
var e;
try{
const t=n1(window.location.href);
let i="none";
if(this._isImplicitGrantCallback(t)?i="implicit":await this._isPKCECallback(t)&&(i="pkce"),Gt()&&this.detectSessionInUrl&&i!=="none"){
const{
data:o,error:a}
=await this._getSessionFromURL(t,i);
if(a){
if(this._debug("#_initialize()","error detecting session from URL",a),JS(a)){
const f=(e=a.details)===null||e===void 0?void 0:e.code;
if(f==="identity_already_exists"||f==="identity_not_found"||f==="single_identity_not_deletable")return{
error:a}
}
return await this._removeSession(),{
error:a}
}
const{
session:u,redirectType:c}
=o;
return this._debug("#_initialize()","detected session in URL",u,"redirect type",c),await this._saveSession(u),setTimeout(async()=>{
c==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",u):await this._notifyAllSubscribers("SIGNED_IN",u)}
,0),{
error:null}
}
return await this._recoverAndRefresh(),{
error:null}
}
catch(t){
return fe(t)?{
error:t}
:{
error:new ei("Unexpected error during initialization",t)}
}
finally{
await this._handleVisibilityChange(),this._debug("#_initialize()","end")}
}
async signInAnonymously(e){
var t,i,o;
try{
const a=await ve(this.fetch,"POST",`${
this.url}
/signup`,{
headers:this.headers,body:{
data:(i=(t=e==null?void 0:e.options)===null||t===void 0?void 0:t.data)!==null&&i!==void 0?i:{
}
,gotrue_meta_security:{
captcha_token:(o=e==null?void 0:e.options)===null||o===void 0?void 0:o.captchaToken}
}
,xform:hr}
),{
data:u,error:c}
=a;
if(c||!u)return{
data:{
user:null,session:null}
,error:c}
;
const f=u.session,h=u.user;
return u.session&&(await this._saveSession(u.session),await this._notifyAllSubscribers("SIGNED_IN",f)),{
data:{
user:h,session:f}
,error:null}
}
catch(a){
if(fe(a))return{
data:{
user:null,session:null}
,error:a}
;
throw a}
}
async signUp(e){
var t,i,o;
try{
let a;
if("email"in e){
const{
email:g,password:m,options:y}
=e;
let w=null,E=null;
this.flowType==="pkce"&&([w,E]=await Fi(this.storage,this.storageKey)),a=await ve(this.fetch,"POST",`${
this.url}
/signup`,{
headers:this.headers,redirectTo:y==null?void 0:y.emailRedirectTo,body:{
email:g,password:m,data:(t=y==null?void 0:y.data)!==null&&t!==void 0?t:{
}
,gotrue_meta_security:{
captcha_token:y==null?void 0:y.captchaToken}
,code_challenge:w,code_challenge_method:E}
,xform:hr}
)}
else if("phone"in e){
const{
phone:g,password:m,options:y}
=e;
a=await ve(this.fetch,"POST",`${
this.url}
/signup`,{
headers:this.headers,body:{
phone:g,password:m,data:(i=y==null?void 0:y.data)!==null&&i!==void 0?i:{
}
,channel:(o=y==null?void 0:y.channel)!==null&&o!==void 0?o:"sms",gotrue_meta_security:{
captcha_token:y==null?void 0:y.captchaToken}
}
,xform:hr}
)}
else throw new cl("You must provide either an email or phone number and a password");
const{
data:u,error:c}
=a;
if(c||!u)return{
data:{
user:null,session:null}
,error:c}
;
const f=u.session,h=u.user;
return u.session&&(await this._saveSession(u.session),await this._notifyAllSubscribers("SIGNED_IN",f)),{
data:{
user:h,session:f}
,error:null}
}
catch(a){
if(fe(a))return{
data:{
user:null,session:null}
,error:a}
;
throw a}
}
async signInWithPassword(e){
try{
let t;
if("email"in e){
const{
email:a,password:u,options:c}
=e;
t=await ve(this.fetch,"POST",`${
this.url}
/token?grant_type=password`,{
headers:this.headers,body:{
email:a,password:u,gotrue_meta_security:{
captcha_token:c==null?void 0:c.captchaToken}
}
,xform:nm}
)}
else if("phone"in e){
const{
phone:a,password:u,options:c}
=e;
t=await ve(this.fetch,"POST",`${
this.url}
/token?grant_type=password`,{
headers:this.headers,body:{
phone:a,password:u,gotrue_meta_security:{
captcha_token:c==null?void 0:c.captchaToken}
}
,xform:nm}
)}
else throw new cl("You must provide either an email or phone number and a password");
const{
data:i,error:o}
=t;
return o?{
data:{
user:null,session:null}
,error:o}
:!i||!i.session||!i.user?{
data:{
user:null,session:null}
,error:new Mi}
:(i.session&&(await this._saveSession(i.session),await this._notifyAllSubscribers("SIGNED_IN",i.session)),{
data:Object.assign({
user:i.user,session:i.session}
,i.weak_password?{
weakPassword:i.weak_password}
:null),error:o}
)}
catch(t){
if(fe(t))return{
data:{
user:null,session:null}
,error:t}
;
throw t}
}
async signInWithOAuth(e){
var t,i,o,a;
return await this._handleProviderSignIn(e.provider,{
redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(i=e.options)===null||i===void 0?void 0:i.scopes,queryParams:(o=e.options)===null||o===void 0?void 0:o.queryParams,skipBrowserRedirect:(a=e.options)===null||a===void 0?void 0:a.skipBrowserRedirect}
)}
async exchangeCodeForSession(e){
return await this.initializePromise,this._acquireLock(-1,async()=>this._exchangeCodeForSession(e))}
async signInWithWeb3(e){
const{
chain:t}
=e;
switch(t){
case"ethereum":return await this.signInWithEthereum(e);
case"solana":return await this.signInWithSolana(e);
default:throw new Error(`@supabase/auth-js: Unsupported chain "${
t}
"`)}
}
async signInWithEthereum(e){
var t,i,o,a,u,c,f,h,g,m,y;
let w,E;
if("message"in e)w=e.message,E=e.signature;
else{
const{
chain:b,wallet:A,statement:C,options:P}
=e;
let S;
if(Gt())if(typeof A=="object")S=A;
else{
const le=window;
if("ethereum"in le&&typeof le.ethereum=="object"&&"request"in le.ethereum&&typeof le.ethereum.request=="function")S=le.ethereum;
else throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({
 chain: 'ethereum', wallet: resolvedUserWallet }
) instead.")}
else{
if(typeof A!="object"||!(P!=null&&P.url))throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
S=A}
const $=new URL((t=P==null?void 0:P.url)!==null&&t!==void 0?t:window.location.href),F=await S.request({
method:"eth_requestAccounts"}
).then(le=>le).catch(()=>{
throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid")}
);
if(!F||F.length===0)throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");
const H=Iy(F[0]);
let V=(i=P==null?void 0:P.signInWithEthereum)===null||i===void 0?void 0:i.chainId;
if(!V){
const le=await S.request({
method:"eth_chainId"}
);
V=T1(le)}
const G={
domain:$.host,address:H,statement:C,uri:$.href,version:"1",chainId:V,nonce:(o=P==null?void 0:P.signInWithEthereum)===null||o===void 0?void 0:o.nonce,issuedAt:(u=(a=P==null?void 0:P.signInWithEthereum)===null||a===void 0?void 0:a.issuedAt)!==null&&u!==void 0?u:new Date,expirationTime:(c=P==null?void 0:P.signInWithEthereum)===null||c===void 0?void 0:c.expirationTime,notBefore:(f=P==null?void 0:P.signInWithEthereum)===null||f===void 0?void 0:f.notBefore,requestId:(h=P==null?void 0:P.signInWithEthereum)===null||h===void 0?void 0:h.requestId,resources:(g=P==null?void 0:P.signInWithEthereum)===null||g===void 0?void 0:g.resources}
;
w=C1(G),E=await S.request({
method:"personal_sign",params:[x1(w),H]}
)}
try{
const{
data:b,error:A}
=await ve(this.fetch,"POST",`${
this.url}
/token?grant_type=web3`,{
headers:this.headers,body:Object.assign({
chain:"ethereum",message:w,signature:E}
,!((m=e.options)===null||m===void 0)&&m.captchaToken?{
gotrue_meta_security:{
captcha_token:(y=e.options)===null||y===void 0?void 0:y.captchaToken}
}
:null),xform:hr}
);
if(A)throw A;
return!b||!b.session||!b.user?{
data:{
user:null,session:null}
,error:new Mi}
:(b.session&&(await this._saveSession(b.session),await this._notifyAllSubscribers("SIGNED_IN",b.session)),{
data:Object.assign({
}
,b),error:A}
)}
catch(b){
if(fe(b))return{
data:{
user:null,session:null}
,error:b}
;
throw b}
}
async signInWithSolana(e){
var t,i,o,a,u,c,f,h,g,m,y,w;
let E,b;
if("message"in e)E=e.message,b=e.signature;
else{
const{
chain:A,wallet:C,statement:P,options:S}
=e;
let $;
if(Gt())if(typeof C=="object")$=C;
else{
const H=window;
if("solana"in H&&typeof H.solana=="object"&&("signIn"in H.solana&&typeof H.solana.signIn=="function"||"signMessage"in H.solana&&typeof H.solana.signMessage=="function"))$=H.solana;
else throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({
 chain: 'solana', wallet: resolvedUserWallet }
) instead.")}
else{
if(typeof C!="object"||!(S!=null&&S.url))throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
$=C}
const F=new URL((t=S==null?void 0:S.url)!==null&&t!==void 0?t:window.location.href);
if("signIn"in $&&$.signIn){
const H=await $.signIn(Object.assign(Object.assign(Object.assign({
issuedAt:new Date().toISOString()}
,S==null?void 0:S.signInWithSolana),{
version:"1",domain:F.host,uri:F.href}
),P?{
statement:P}
:null));
let V;
if(Array.isArray(H)&&H[0]&&typeof H[0]=="object")V=H[0];
else if(H&&typeof H=="object"&&"signedMessage"in H&&"signature"in H)V=H;
else throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");
if("signedMessage"in V&&"signature"in V&&(typeof V.signedMessage=="string"||V.signedMessage instanceof Uint8Array)&&V.signature instanceof Uint8Array)E=typeof V.signedMessage=="string"?V.signedMessage:new TextDecoder().decode(V.signedMessage),b=V.signature;
else throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")}
else{
if(!("signMessage"in $)||typeof $.signMessage!="function"||!("publicKey"in $)||typeof $!="object"||!$.publicKey||!("toBase58"in $.publicKey)||typeof $.publicKey.toBase58!="function")throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");
E=[`${
F.host}
 wants you to sign in with your Solana account:`,$.publicKey.toBase58(),...P?["",P,""]:[""],"Version: 1",`URI: ${
F.href}
`,`Issued At: ${
(o=(i=S==null?void 0:S.signInWithSolana)===null||i===void 0?void 0:i.issuedAt)!==null&&o!==void 0?o:new Date().toISOString()}
`,...!((a=S==null?void 0:S.signInWithSolana)===null||a===void 0)&&a.notBefore?[`Not Before: ${
S.signInWithSolana.notBefore}
`]:[],...!((u=S==null?void 0:S.signInWithSolana)===null||u===void 0)&&u.expirationTime?[`Expiration Time: ${
S.signInWithSolana.expirationTime}
`]:[],...!((c=S==null?void 0:S.signInWithSolana)===null||c===void 0)&&c.chainId?[`Chain ID: ${
S.signInWithSolana.chainId}
`]:[],...!((f=S==null?void 0:S.signInWithSolana)===null||f===void 0)&&f.nonce?[`Nonce: ${
S.signInWithSolana.nonce}
`]:[],...!((h=S==null?void 0:S.signInWithSolana)===null||h===void 0)&&h.requestId?[`Request ID: ${
S.signInWithSolana.requestId}
`]:[],...!((m=(g=S==null?void 0:S.signInWithSolana)===null||g===void 0?void 0:g.resources)===null||m===void 0)&&m.length?["Resources",...S.signInWithSolana.resources.map(V=>`- ${
V}
`)]:[]].join(`
`);
const H=await $.signMessage(new TextEncoder().encode(E),"utf8");
if(!H||!(H instanceof Uint8Array))throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");
b=H}
}
try{
const{
data:A,error:C}
=await ve(this.fetch,"POST",`${
this.url}
/token?grant_type=web3`,{
headers:this.headers,body:Object.assign({
chain:"solana",message:E,signature:ni(b)}
,!((y=e.options)===null||y===void 0)&&y.captchaToken?{
gotrue_meta_security:{
captcha_token:(w=e.options)===null||w===void 0?void 0:w.captchaToken}
}
:null),xform:hr}
);
if(C)throw C;
return!A||!A.session||!A.user?{
data:{
user:null,session:null}
,error:new Mi}
:(A.session&&(await this._saveSession(A.session),await this._notifyAllSubscribers("SIGNED_IN",A.session)),{
data:Object.assign({
}
,A),error:C}
)}
catch(A){
if(fe(A))return{
data:{
user:null,session:null}
,error:A}
;
throw A}
}
async _exchangeCodeForSession(e){
const t=await Wn(this.storage,`${
this.storageKey}
-code-verifier`),[i,o]=(t??"").split("/");
try{
const{
data:a,error:u}
=await ve(this.fetch,"POST",`${
this.url}
/token?grant_type=pkce`,{
headers:this.headers,body:{
auth_code:e,code_verifier:i}
,xform:hr}
);
if(await mn(this.storage,`${
this.storageKey}
-code-verifier`),u)throw u;
return!a||!a.session||!a.user?{
data:{
user:null,session:null,redirectType:null}
,error:new Mi}
:(a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",a.session)),{
data:Object.assign(Object.assign({
}
,a),{
redirectType:o??null}
),error:u}
)}
catch(a){
if(fe(a))return{
data:{
user:null,session:null,redirectType:null}
,error:a}
;
throw a}
}
async signInWithIdToken(e){
try{
const{
options:t,provider:i,token:o,access_token:a,nonce:u}
=e,c=await ve(this.fetch,"POST",`${
this.url}
/token?grant_type=id_token`,{
headers:this.headers,body:{
provider:i,id_token:o,access_token:a,nonce:u,gotrue_meta_security:{
captcha_token:t==null?void 0:t.captchaToken}
}
,xform:hr}
),{
data:f,error:h}
=c;
return h?{
data:{
user:null,session:null}
,error:h}
:!f||!f.session||!f.user?{
data:{
user:null,session:null}
,error:new Mi}
:(f.session&&(await this._saveSession(f.session),await this._notifyAllSubscribers("SIGNED_IN",f.session)),{
data:f,error:h}
)}
catch(t){
if(fe(t))return{
data:{
user:null,session:null}
,error:t}
;
throw t}
}
async signInWithOtp(e){
var t,i,o,a,u;
try{
if("email"in e){
const{
email:c,options:f}
=e;
let h=null,g=null;
this.flowType==="pkce"&&([h,g]=await Fi(this.storage,this.storageKey));
const{
error:m}
=await ve(this.fetch,"POST",`${
this.url}
/otp`,{
headers:this.headers,body:{
email:c,data:(t=f==null?void 0:f.data)!==null&&t!==void 0?t:{
}
,create_user:(i=f==null?void 0:f.shouldCreateUser)!==null&&i!==void 0?i:!0,gotrue_meta_security:{
captcha_token:f==null?void 0:f.captchaToken}
,code_challenge:h,code_challenge_method:g}
,redirectTo:f==null?void 0:f.emailRedirectTo}
);
return{
data:{
user:null,session:null}
,error:m}
}
if("phone"in e){
const{
phone:c,options:f}
=e,{
data:h,error:g}
=await ve(this.fetch,"POST",`${
this.url}
/otp`,{
headers:this.headers,body:{
phone:c,data:(o=f==null?void 0:f.data)!==null&&o!==void 0?o:{
}
,create_user:(a=f==null?void 0:f.shouldCreateUser)!==null&&a!==void 0?a:!0,gotrue_meta_security:{
captcha_token:f==null?void 0:f.captchaToken}
,channel:(u=f==null?void 0:f.channel)!==null&&u!==void 0?u:"sms"}
}
);
return{
data:{
user:null,session:null,messageId:h==null?void 0:h.message_id}
,error:g}
}
throw new cl("You must provide either an email or phone number.")}
catch(c){
if(fe(c))return{
data:{
user:null,session:null}
,error:c}
;
throw c}
}
async verifyOtp(e){
var t,i;
try{
let o,a;
"options"in e&&(o=(t=e.options)===null||t===void 0?void 0:t.redirectTo,a=(i=e.options)===null||i===void 0?void 0:i.captchaToken);
const{
data:u,error:c}
=await ve(this.fetch,"POST",`${
this.url}
/verify`,{
headers:this.headers,body:Object.assign(Object.assign({
}
,e),{
gotrue_meta_security:{
captcha_token:a}
}
),redirectTo:o,xform:hr}
);
if(c)throw c;
if(!u)throw new Error("An error occurred on token verification.");
const f=u.session,h=u.user;
return f!=null&&f.access_token&&(await this._saveSession(f),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",f)),{
data:{
user:h,session:f}
,error:null}
}
catch(o){
if(fe(o))return{
data:{
user:null,session:null}
,error:o}
;
throw o}
}
async signInWithSSO(e){
var t,i,o;
try{
let a=null,u=null;
return this.flowType==="pkce"&&([a,u]=await Fi(this.storage,this.storageKey)),await ve(this.fetch,"POST",`${
this.url}
/sso`,{
body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({
}
,"providerId"in e?{
provider_id:e.providerId}
:null),"domain"in e?{
domain:e.domain}
:null),{
redirect_to:(i=(t=e.options)===null||t===void 0?void 0:t.redirectTo)!==null&&i!==void 0?i:void 0}
),!((o=e==null?void 0:e.options)===null||o===void 0)&&o.captchaToken?{
gotrue_meta_security:{
captcha_token:e.options.captchaToken}
}
:null),{
skip_http_redirect:!0,code_challenge:a,code_challenge_method:u}
),headers:this.headers,xform:y1}
)}
catch(a){
if(fe(a))return{
data:null,error:a}
;
throw a}
}
async reauthenticate(){
return await this.initializePromise,await this._acquireLock(-1,async()=>await this._reauthenticate())}
async _reauthenticate(){
try{
return await this._useSession(async e=>{
const{
data:{
session:t}
,error:i}
=e;
if(i)throw i;
if(!t)throw new wn;
const{
error:o}
=await ve(this.fetch,"GET",`${
this.url}
/reauthenticate`,{
headers:this.headers,jwt:t.access_token}
);
return{
data:{
user:null,session:null}
,error:o}
}
)}
catch(e){
if(fe(e))return{
data:{
user:null,session:null}
,error:e}
;
throw e}
}
async resend(e){
try{
const t=`${
this.url}
/resend`;
if("email"in e){
const{
email:i,type:o,options:a}
=e,{
error:u}
=await ve(this.fetch,"POST",t,{
headers:this.headers,body:{
email:i,type:o,gotrue_meta_security:{
captcha_token:a==null?void 0:a.captchaToken}
}
,redirectTo:a==null?void 0:a.emailRedirectTo}
);
return{
data:{
user:null,session:null}
,error:u}
}
else if("phone"in e){
const{
phone:i,type:o,options:a}
=e,{
data:u,error:c}
=await ve(this.fetch,"POST",t,{
headers:this.headers,body:{
phone:i,type:o,gotrue_meta_security:{
captcha_token:a==null?void 0:a.captchaToken}
}
}
);
return{
data:{
user:null,session:null,messageId:u==null?void 0:u.message_id}
,error:c}
}
throw new cl("You must provide either an email or phone number and a type")}
catch(t){
if(fe(t))return{
data:{
user:null,session:null}
,error:t}
;
throw t}
}
async getSession(){
return await this.initializePromise,await this._acquireLock(-1,async()=>this._useSession(async t=>t))}
async _acquireLock(e,t){
this._debug("#_acquireLock","begin",e);
try{
if(this.lockAcquired){
const i=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),o=(async()=>(await i,await t()))();
return this.pendingInLock.push((async()=>{
try{
await o}
catch{
}
}
)()),o}
return await this.lock(`lock:${
this.storageKey}
`,e,async()=>{
this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);
try{
this.lockAcquired=!0;
const i=t();
for(this.pendingInLock.push((async()=>{
try{
await i}
catch{
}
}
)()),await i;
this.pendingInLock.length;
){
const o=[...this.pendingInLock];
await Promise.all(o),this.pendingInLock.splice(0,o.length)}
return await i}
finally{
this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}
}
)}
finally{
this._debug("#_acquireLock","end")}
}
async _useSession(e){
this._debug("#_useSession","begin");
try{
const t=await this.__loadSession();
return await e(t)}
finally{
this._debug("#_useSession","end")}
}
async __loadSession(){
this._debug("#__loadSession()","begin"),this.lockAcquired||this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);
try{
let e=null;
const t=await Wn(this.storage,this.storageKey);
if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{
data:{
session:null}
,error:null}
;
const i=e.expires_at?e.expires_at*1e3-Date.now()<vd:!1;
if(this._debug("#__loadSession()",`session has${
i?"":" not"}
 expired`,"expires_at",e.expires_at),!i){
if(this.userStorage){
const u=await Wn(this.userStorage,this.storageKey+"-user");
u!=null&&u.user?e.user=u.user:e.user=yd()}
if(this.storage.isServer&&e.user){
let u=this.suppressGetSessionWarning;
e=new Proxy(e,{
get:(f,h,g)=>(!u&&h==="user"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),u=!0,this.suppressGetSessionWarning=!0),Reflect.get(f,h,g))}
)}
return{
data:{
session:e}
,error:null}
}
const{
data:o,error:a}
=await this._callRefreshToken(e.refresh_token);
return a?{
data:{
session:null}
,error:a}
:{
data:{
session:o}
,error:null}
}
finally{
this._debug("#__loadSession()","end")}
}
async getUser(e){
return e?await this._getUser(e):(await this.initializePromise,await this._acquireLock(-1,async()=>await this._getUser()))}
async _getUser(e){
try{
return e?await ve(this.fetch,"GET",`${
this.url}
/user`,{
headers:this.headers,jwt:e,xform:bn}
):await this._useSession(async t=>{
var i,o,a;
const{
data:u,error:c}
=t;
if(c)throw c;
return!(!((i=u.session)===null||i===void 0)&&i.access_token)&&!this.hasCustomAuthorizationHeader?{
data:{
user:null}
,error:new wn}
:await ve(this.fetch,"GET",`${
this.url}
/user`,{
headers:this.headers,jwt:(a=(o=u.session)===null||o===void 0?void 0:o.access_token)!==null&&a!==void 0?a:void 0,xform:bn}
)}
)}
catch(t){
if(fe(t))return KS(t)&&(await this._removeSession(),await mn(this.storage,`${
this.storageKey}
-code-verifier`)),{
data:{
user:null}
,error:t}
;
throw t}
}
async updateUser(e,t={
}
){
return await this.initializePromise,await this._acquireLock(-1,async()=>await this._updateUser(e,t))}
async _updateUser(e,t={
}
){
try{
return await this._useSession(async i=>{
const{
data:o,error:a}
=i;
if(a)throw a;
if(!o.session)throw new wn;
const u=o.session;
let c=null,f=null;
this.flowType==="pkce"&&e.email!=null&&([c,f]=await Fi(this.storage,this.storageKey));
const{
data:h,error:g}
=await ve(this.fetch,"PUT",`${
this.url}
/user`,{
headers:this.headers,redirectTo:t==null?void 0:t.emailRedirectTo,body:Object.assign(Object.assign({
}
,e),{
code_challenge:c,code_challenge_method:f}
),jwt:u.access_token,xform:bn}
);
if(g)throw g;
return u.user=h.user,await this._saveSession(u),await this._notifyAllSubscribers("USER_UPDATED",u),{
data:{
user:u.user}
,error:null}
}
)}
catch(i){
if(fe(i))return{
data:{
user:null}
,error:i}
;
throw i}
}
async setSession(e){
return await this.initializePromise,await this._acquireLock(-1,async()=>await this._setSession(e))}
async _setSession(e){
try{
if(!e.access_token||!e.refresh_token)throw new wn;
const t=Date.now()/1e3;
let i=t,o=!0,a=null;
const{
payload:u}
=_d(e.access_token);
if(u.exp&&(i=u.exp,o=i<=t),o){
const{
data:c,error:f}
=await this._callRefreshToken(e.refresh_token);
if(f)return{
data:{
user:null,session:null}
,error:f}
;
if(!c)return{
data:{
user:null,session:null}
,error:null}
;
a=c}
else{
const{
data:c,error:f}
=await this._getUser(e.access_token);
if(f)throw f;
a={
access_token:e.access_token,refresh_token:e.refresh_token,user:c.user,token_type:"bearer",expires_in:i-t,expires_at:i}
,await this._saveSession(a),await this._notifyAllSubscribers("SIGNED_IN",a)}
return{
data:{
user:a.user,session:a}
,error:null}
}
catch(t){
if(fe(t))return{
data:{
session:null,user:null}
,error:t}
;
throw t}
}
async refreshSession(e){
return await this.initializePromise,await this._acquireLock(-1,async()=>await this._refreshSession(e))}
async _refreshSession(e){
try{
return await this._useSession(async t=>{
var i;
if(!e){
const{
data:u,error:c}
=t;
if(c)throw c;
e=(i=u.session)!==null&&i!==void 0?i:void 0}
if(!(e!=null&&e.refresh_token))throw new wn;
const{
data:o,error:a}
=await this._callRefreshToken(e.refresh_token);
return a?{
data:{
user:null,session:null}
,error:a}
:o?{
data:{
user:o.user,session:o}
,error:null}
:{
data:{
user:null,session:null}
,error:null}
}
)}
catch(t){
if(fe(t))return{
data:{
user:null,session:null}
,error:t}
;
throw t}
}
async _getSessionFromURL(e,t){
try{
if(!Gt())throw new dl("No browser detected.");
if(e.error||e.error_description||e.error_code)throw new dl(e.error_description||"Error in URL with unspecified error_description",{
error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"}
);
switch(t){
case"implicit":if(this.flowType==="pkce")throw new Yv("Not a valid PKCE flow url.");
break;
case"pkce":if(this.flowType==="implicit")throw new dl("Not a valid implicit grant flow url.");
break;
default:}
if(t==="pkce"){
if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new Yv("No code detected.");
const{
data:P,error:S}
=await this._exchangeCodeForSession(e.code);
if(S)throw S;
const $=new URL(window.location.href);
return $.searchParams.delete("code"),window.history.replaceState(window.history.state,"",$.toString()),{
data:{
session:P.session,redirectType:null}
,error:null}
}
const{
provider_token:i,provider_refresh_token:o,access_token:a,refresh_token:u,expires_in:c,expires_at:f,token_type:h}
=e;
if(!a||!c||!u||!h)throw new dl("No session defined in URL");
const g=Math.round(Date.now()/1e3),m=parseInt(c);
let y=g+m;
f&&(y=parseInt(f));
const w=y-g;
w*1e3<=Vi&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${
w}
s, should have been closer to ${
m}
s`);
const E=y-m;
g-E>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",E,y,g):g-E<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",E,y,g);
const{
data:b,error:A}
=await this._getUser(a);
if(A)throw A;
const C={
provider_token:i,provider_refresh_token:o,access_token:a,expires_in:m,expires_at:y,refresh_token:u,token_type:h,user:b.user}
;
return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),{
data:{
session:C,redirectType:e.type}
,error:null}
}
catch(i){
if(fe(i))return{
data:{
session:null,redirectType:null}
,error:i}
;
throw i}
}
_isImplicitGrantCallback(e){
return!!(e.access_token||e.error_description)}
async _isPKCECallback(e){
const t=await Wn(this.storage,`${
this.storageKey}
-code-verifier`);
return!!(e.code&&t)}
async signOut(e={
scope:"global"}
){
return await this.initializePromise,await this._acquireLock(-1,async()=>await this._signOut(e))}
async _signOut({
scope:e}
={
scope:"global"}
){
return await this._useSession(async t=>{
var i;
const{
data:o,error:a}
=t;
if(a)return{
error:a}
;
const u=(i=o.session)===null||i===void 0?void 0:i.access_token;
if(u){
const{
error:c}
=await this.admin.signOut(u,e);
if(c&&!(GS(c)&&(c.status===404||c.status===401||c.status===403)))return{
error:c}
}
return e!=="others"&&(await this._removeSession(),await mn(this.storage,`${
this.storageKey}
-code-verifier`)),{
error:null}
}
)}
onAuthStateChange(e){
const t=r1(),i={
id:t,callback:e,unsubscribe:()=>{
this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}
}
;
return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,i),(async()=>(await this.initializePromise,await this._acquireLock(-1,async()=>{
this._emitInitialSession(t)}
)))(),{
data:{
subscription:i}
}
}
async _emitInitialSession(e){
return await this._useSession(async t=>{
var i,o;
try{
const{
data:{
session:a}
,error:u}
=t;
if(u)throw u;
await((i=this.stateChangeEmitters.get(e))===null||i===void 0?void 0:i.callback("INITIAL_SESSION",a)),this._debug("INITIAL_SESSION","callback id",e,"session",a)}
catch(a){
await((o=this.stateChangeEmitters.get(e))===null||o===void 0?void 0:o.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",a),console.error(a)}
}
)}
async resetPasswordForEmail(e,t={
}
){
let i=null,o=null;
this.flowType==="pkce"&&([i,o]=await Fi(this.storage,this.storageKey,!0));
try{
return await ve(this.fetch,"POST",`${
this.url}
/recover`,{
body:{
email:e,code_challenge:i,code_challenge_method:o,gotrue_meta_security:{
captcha_token:t.captchaToken}
}
,headers:this.headers,redirectTo:t.redirectTo}
)}
catch(a){
if(fe(a))return{
data:null,error:a}
;
throw a}
}
async getUserIdentities(){
var e;
try{
const{
data:t,error:i}
=await this.getUser();
if(i)throw i;
return{
data:{
identities:(e=t.user.identities)!==null&&e!==void 0?e:[]}
,error:null}
}
catch(t){
if(fe(t))return{
data:null,error:t}
;
throw t}
}
async linkIdentity(e){
return"token"in e?this.linkIdentityIdToken(e):this.linkIdentityOAuth(e)}
async linkIdentityOAuth(e){
var t;
try{
const{
data:i,error:o}
=await this._useSession(async a=>{
var u,c,f,h,g;
const{
data:m,error:y}
=a;
if(y)throw y;
const w=await this._getUrlForProvider(`${
this.url}
/user/identities/authorize`,e.provider,{
redirectTo:(u=e.options)===null||u===void 0?void 0:u.redirectTo,scopes:(c=e.options)===null||c===void 0?void 0:c.scopes,queryParams:(f=e.options)===null||f===void 0?void 0:f.queryParams,skipBrowserRedirect:!0}
);
return await ve(this.fetch,"GET",w,{
headers:this.headers,jwt:(g=(h=m.session)===null||h===void 0?void 0:h.access_token)!==null&&g!==void 0?g:void 0}
)}
);
if(o)throw o;
return Gt()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(i==null?void 0:i.url),{
data:{
provider:e.provider,url:i==null?void 0:i.url}
,error:null}
}
catch(i){
if(fe(i))return{
data:{
provider:e.provider,url:null}
,error:i}
;
throw i}
}
async linkIdentityIdToken(e){
return await this._useSession(async t=>{
var i;
try{
const{
error:o,data:{
session:a}
}
=t;
if(o)throw o;
const{
options:u,provider:c,token:f,access_token:h,nonce:g}
=e,m=await ve(this.fetch,"POST",`${
this.url}
/token?grant_type=id_token`,{
headers:this.headers,jwt:(i=a==null?void 0:a.access_token)!==null&&i!==void 0?i:void 0,body:{
provider:c,id_token:f,access_token:h,nonce:g,link_identity:!0,gotrue_meta_security:{
captcha_token:u==null?void 0:u.captchaToken}
}
,xform:hr}
),{
data:y,error:w}
=m;
return w?{
data:{
user:null,session:null}
,error:w}
:!y||!y.session||!y.user?{
data:{
user:null,session:null}
,error:new Mi}
:(y.session&&(await this._saveSession(y.session),await this._notifyAllSubscribers("USER_UPDATED",y.session)),{
data:y,error:w}
)}
catch(o){
if(fe(o))return{
data:{
user:null,session:null}
,error:o}
;
throw o}
}
)}
async unlinkIdentity(e){
try{
return await this._useSession(async t=>{
var i,o;
const{
data:a,error:u}
=t;
if(u)throw u;
return await ve(this.fetch,"DELETE",`${
this.url}
/user/identities/${
e.identity_id}
`,{
headers:this.headers,jwt:(o=(i=a.session)===null||i===void 0?void 0:i.access_token)!==null&&o!==void 0?o:void 0}
)}
)}
catch(t){
if(fe(t))return{
data:null,error:t}
;
throw t}
}
async _refreshAccessToken(e){
const t=`#_refreshAccessToken(${
e.substring(0,5)}
...)`;
this._debug(t,"begin");
try{
const i=Date.now();
return await o1(async o=>(o>0&&await s1(200*Math.pow(2,o-1)),this._debug(t,"refreshing attempt",o),await ve(this.fetch,"POST",`${
this.url}
/token?grant_type=refresh_token`,{
body:{
refresh_token:e}
,headers:this.headers,xform:hr}
)),(o,a)=>{
const u=200*Math.pow(2,o);
return a&&md(a)&&Date.now()+u-i<Vi}
)}
catch(i){
if(this._debug(t,"error",i),fe(i))return{
data:{
session:null,user:null}
,error:i}
;
throw i}
finally{
this._debug(t,"end")}
}
_isValidSession(e){
return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}
async _handleProviderSignIn(e,t){
const i=await this._getUrlForProvider(`${
this.url}
/authorize`,e,{
redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams}
);
return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",i),Gt()&&!t.skipBrowserRedirect&&window.location.assign(i),{
data:{
provider:e,url:i}
,error:null}
}
async _recoverAndRefresh(){
var e,t;
const i="#_recoverAndRefresh()";
this._debug(i,"begin");
try{
const o=await Wn(this.storage,this.storageKey);
if(o&&this.userStorage){
let u=await Wn(this.userStorage,this.storageKey+"-user");
!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!u&&(u={
user:o.user}
,await Wi(this.userStorage,this.storageKey+"-user",u)),o.user=(e=u==null?void 0:u.user)!==null&&e!==void 0?e:yd()}
else if(o&&!o.user&&!o.user){
const u=await Wn(this.storage,this.storageKey+"-user");
u&&(u!=null&&u.user)?(o.user=u.user,await mn(this.storage,this.storageKey+"-user"),await Wi(this.storage,this.storageKey,o)):o.user=yd()}
if(this._debug(i,"session from storage",o),!this._isValidSession(o)){
this._debug(i,"session is not valid"),o!==null&&await this._removeSession();
return}
const a=((t=o.expires_at)!==null&&t!==void 0?t:1/0)*1e3-Date.now()<vd;
if(this._debug(i,`session has${
a?"":" not"}
 expired with margin of ${
vd}
s`),a){
if(this.autoRefreshToken&&o.refresh_token){
const{
error:u}
=await this._callRefreshToken(o.refresh_token);
u&&(console.error(u),md(u)||(this._debug(i,"refresh failed with a non-retryable error, removing the session",u),await this._removeSession()))}
}
else if(o.user&&o.user.__isUserNotAvailableProxy===!0)try{
const{
data:u,error:c}
=await this._getUser(o.access_token);
!c&&(u!=null&&u.user)?(o.user=u.user,await this._saveSession(o),await this._notifyAllSubscribers("SIGNED_IN",o)):this._debug(i,"could not get user data, skipping SIGNED_IN notification")}
catch(u){
console.error("Error getting user data:",u),this._debug(i,"error getting user data, skipping SIGNED_IN notification",u)}
else await this._notifyAllSubscribers("SIGNED_IN",o)}
catch(o){
this._debug(i,"error",o),console.error(o);
return}
finally{
this._debug(i,"end")}
}
async _callRefreshToken(e){
var t,i;
if(!e)throw new wn;
if(this.refreshingDeferred)return this.refreshingDeferred.promise;
const o=`#_callRefreshToken(${
e.substring(0,5)}
...)`;
this._debug(o,"begin");
try{
this.refreshingDeferred=new eu;
const{
data:a,error:u}
=await this._refreshAccessToken(e);
if(u)throw u;
if(!a.session)throw new wn;
await this._saveSession(a.session),await this._notifyAllSubscribers("TOKEN_REFRESHED",a.session);
const c={
data:a.session,error:null}
;
return this.refreshingDeferred.resolve(c),c}
catch(a){
if(this._debug(o,"error",a),fe(a)){
const u={
data:null,error:a}
;
return md(a)||await this._removeSession(),(t=this.refreshingDeferred)===null||t===void 0||t.resolve(u),u}
throw(i=this.refreshingDeferred)===null||i===void 0||i.reject(a),a}
finally{
this.refreshingDeferred=null,this._debug(o,"end")}
}
async _notifyAllSubscribers(e,t,i=!0){
const o=`#_notifyAllSubscribers(${
e}
)`;
this._debug(o,"begin",t,`broadcast = ${
i}
`);
try{
this.broadcastChannel&&i&&this.broadcastChannel.postMessage({
event:e,session:t}
);
const a=[],u=Array.from(this.stateChangeEmitters.values()).map(async c=>{
try{
await c.callback(e,t)}
catch(f){
a.push(f)}
}
);
if(await Promise.all(u),a.length>0){
for(let c=0;
c<a.length;
c+=1)console.error(a[c]);
throw a[0]}
}
finally{
this._debug(o,"end")}
}
async _saveSession(e){
this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0;
const t=Object.assign({
}
,e),i=t.user&&t.user.__isUserNotAvailableProxy===!0;
if(this.userStorage){
!i&&t.user&&await Wi(this.userStorage,this.storageKey+"-user",{
user:t.user}
);
const o=Object.assign({
}
,t);
delete o.user;
const a=tm(o);
await Wi(this.storage,this.storageKey,a)}
else{
const o=tm(t);
await Wi(this.storage,this.storageKey,o)}
}
async _removeSession(){
this._debug("#_removeSession()"),await mn(this.storage,this.storageKey),await mn(this.storage,this.storageKey+"-code-verifier"),await mn(this.storage,this.storageKey+"-user"),this.userStorage&&await mn(this.userStorage,this.storageKey+"-user"),await this._notifyAllSubscribers("SIGNED_OUT",null)}
_removeVisibilityChangedCallback(){
this._debug("#_removeVisibilityChangedCallback()");
const e=this.visibilityChangedCallback;
this.visibilityChangedCallback=null;
try{
e&&Gt()&&(window!=null&&window.removeEventListener)&&window.removeEventListener("visibilitychange",e)}
catch(t){
console.error("removing visibilitychange callback failed",t)}
}
async _startAutoRefresh(){
await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");
const e=setInterval(()=>this._autoRefreshTokenTick(),Vi);
this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e),setTimeout(async()=>{
await this.initializePromise,await this._autoRefreshTokenTick()}
,0)}
async _stopAutoRefresh(){
this._debug("#_stopAutoRefresh()");
const e=this.autoRefreshTicker;
this.autoRefreshTicker=null,e&&clearInterval(e)}
async startAutoRefresh(){
this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}
async stopAutoRefresh(){
this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}
async _autoRefreshTokenTick(){
this._debug("#_autoRefreshTokenTick()","begin");
try{
await this._acquireLock(0,async()=>{
try{
const e=Date.now();
try{
return await this._useSession(async t=>{
const{
data:{
session:i}
}
=t;
if(!i||!i.refresh_token||!i.expires_at){
this._debug("#_autoRefreshTokenTick()","no session");
return}
const o=Math.floor((i.expires_at*1e3-e)/Vi);
this._debug("#_autoRefreshTokenTick()",`access token expires in ${
o}
 ticks, a tick lasts ${
Vi}
ms, refresh threshold is ${
af}
 ticks`),o<=af&&await this._callRefreshToken(i.refresh_token)}
)}
catch(t){
console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}
}
finally{
this._debug("#_autoRefreshTokenTick()","end")}
}
)}
catch(e){
if(e.isAcquireTimeout||e instanceof Ry)this._debug("auto refresh token tick lock not available");
else throw e}
}
async _handleVisibilityChange(){
if(this._debug("#_handleVisibilityChange()"),!Gt()||!(window!=null&&window.addEventListener))return this.autoRefreshToken&&this.startAutoRefresh(),!1;
try{
this.visibilityChangedCallback=async()=>await this._onVisibilityChanged(!1),window==null||window.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}
catch(e){
console.error("_handleVisibilityChange",e)}
}
async _onVisibilityChanged(e){
const t=`#_onVisibilityChanged(${
e}
)`;
this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"?(this.autoRefreshToken&&this._startAutoRefresh(),e||(await this.initializePromise,await this._acquireLock(-1,async()=>{
if(document.visibilityState!=="visible"){
this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");
return}
await this._recoverAndRefresh()}
))):document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}
async _getUrlForProvider(e,t,i){
const o=[`provider=${
encodeURIComponent(t)}
`];
if(i!=null&&i.redirectTo&&o.push(`redirect_to=${
encodeURIComponent(i.redirectTo)}
`),i!=null&&i.scopes&&o.push(`scopes=${
encodeURIComponent(i.scopes)}
`),this.flowType==="pkce"){
const[a,u]=await Fi(this.storage,this.storageKey),c=new URLSearchParams({
code_challenge:`${
encodeURIComponent(a)}
`,code_challenge_method:`${
encodeURIComponent(u)}
`}
);
o.push(c.toString())}
if(i!=null&&i.queryParams){
const a=new URLSearchParams(i.queryParams);
o.push(a.toString())}
return i!=null&&i.skipBrowserRedirect&&o.push(`skip_http_redirect=${
i.skipBrowserRedirect}
`),`${
e}
?${
o.join("&")}
`}
async _unenroll(e){
try{
return await this._useSession(async t=>{
var i;
const{
data:o,error:a}
=t;
return a?{
data:null,error:a}
:await ve(this.fetch,"DELETE",`${
this.url}
/factors/${
e.factorId}
`,{
headers:this.headers,jwt:(i=o==null?void 0:o.session)===null||i===void 0?void 0:i.access_token}
)}
)}
catch(t){
if(fe(t))return{
data:null,error:t}
;
throw t}
}
async _enroll(e){
try{
return await this._useSession(async t=>{
var i,o;
const{
data:a,error:u}
=t;
if(u)return{
data:null,error:u}
;
const c=Object.assign({
friendly_name:e.friendlyName,factor_type:e.factorType}
,e.factorType==="phone"?{
phone:e.phone}
:e.factorType==="totp"?{
issuer:e.issuer}
:{
}
),{
data:f,error:h}
=await ve(this.fetch,"POST",`${
this.url}
/factors`,{
body:c,headers:this.headers,jwt:(i=a==null?void 0:a.session)===null||i===void 0?void 0:i.access_token}
);
return h?{
data:null,error:h}
:(e.factorType==="totp"&&f.type==="totp"&&(!((o=f==null?void 0:f.totp)===null||o===void 0)&&o.qr_code)&&(f.totp.qr_code=`data:image/svg+xml;
utf-8,${
f.totp.qr_code}
`),{
data:f,error:null}
)}
)}
catch(t){
if(fe(t))return{
data:null,error:t}
;
throw t}
}
async _verify(e){
return this._acquireLock(-1,async()=>{
try{
return await this._useSession(async t=>{
var i;
const{
data:o,error:a}
=t;
if(a)return{
data:null,error:a}
;
const u=Object.assign({
challenge_id:e.challengeId}
,"webauthn"in e?{
webauthn:Object.assign(Object.assign({
}
,e.webauthn),{
credential_response:e.webauthn.type==="create"?L1(e.webauthn.credential_response):D1(e.webauthn.credential_response)}
)}
:{
code:e.code}
),{
data:c,error:f}
=await ve(this.fetch,"POST",`${
this.url}
/factors/${
e.factorId}
/verify`,{
body:u,headers:this.headers,jwt:(i=o==null?void 0:o.session)===null||i===void 0?void 0:i.access_token}
);
return f?{
data:null,error:f}
:(await this._saveSession(Object.assign({
expires_at:Math.round(Date.now()/1e3)+c.expires_in}
,c)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",c),{
data:c,error:f}
)}
)}
catch(t){
if(fe(t))return{
data:null,error:t}
;
throw t}
}
)}
async _challenge(e){
return this._acquireLock(-1,async()=>{
try{
return await this._useSession(async t=>{
var i;
const{
data:o,error:a}
=t;
if(a)return{
data:null,error:a}
;
const u=await ve(this.fetch,"POST",`${
this.url}
/factors/${
e.factorId}
/challenge`,{
body:e,headers:this.headers,jwt:(i=o==null?void 0:o.session)===null||i===void 0?void 0:i.access_token}
);
if(u.error)return u;
const{
data:c}
=u;
if(c.type!=="webauthn")return{
data:c,error:null}
;
switch(c.webauthn.type){
case"create":return{
data:Object.assign(Object.assign({
}
,c),{
webauthn:Object.assign(Object.assign({
}
,c.webauthn),{
credential_options:Object.assign(Object.assign({
}
,c.webauthn.credential_options),{
publicKey:j1(c.webauthn.credential_options.publicKey)}
)}
)}
),error:null}
;
case"request":return{
data:Object.assign(Object.assign({
}
,c),{
webauthn:Object.assign(Object.assign({
}
,c.webauthn),{
credential_options:Object.assign(Object.assign({
}
,c.webauthn.credential_options),{
publicKey:$1(c.webauthn.credential_options.publicKey)}
)}
)}
),error:null}
}
}
)}
catch(t){
if(fe(t))return{
data:null,error:t}
;
throw t}
}
)}
async _challengeAndVerify(e){
const{
data:t,error:i}
=await this._challenge({
factorId:e.factorId}
);
return i?{
data:null,error:i}
:await this._verify({
factorId:e.factorId,challengeId:t.id,code:e.code}
)}
async _listFactors(){
var e;
const{
data:{
user:t}
,error:i}
=await this.getUser();
if(i)return{
data:null,error:i}
;
const o={
all:[],phone:[],totp:[],webauthn:[]}
;
for(const a of(e=t==null?void 0:t.factors)!==null&&e!==void 0?e:[])o.all.push(a),a.status==="verified"&&o[a.factor_type].push(a);
return{
data:o,error:null}
}
async _getAuthenticatorAssuranceLevel(){
return this._acquireLock(-1,async()=>await this._useSession(async e=>{
var t,i;
const{
data:{
session:o}
,error:a}
=e;
if(a)return{
data:null,error:a}
;
if(!o)return{
data:{
currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]}
,error:null}
;
const{
payload:u}
=_d(o.access_token);
let c=null;
u.aal&&(c=u.aal);
let f=c;
((i=(t=o.user.factors)===null||t===void 0?void 0:t.filter(m=>m.status==="verified"))!==null&&i!==void 0?i:[]).length>0&&(f="aal2");
const g=u.amr||[];
return{
data:{
currentLevel:c,nextLevel:f,currentAuthenticationMethods:g}
,error:null}
}
))}
async fetchJwk(e,t={
keys:[]}
){
let i=t.keys.find(c=>c.kid===e);
if(i)return i;
const o=Date.now();
if(i=this.jwks.keys.find(c=>c.kid===e),i&&this.jwks_cached_at+VS>o)return i;
const{
data:a,error:u}
=await ve(this.fetch,"GET",`${
this.url}
/.well-known/jwks.json`,{
headers:this.headers}
);
if(u)throw u;
return!a.keys||a.keys.length===0||(this.jwks=a,this.jwks_cached_at=o,i=a.keys.find(c=>c.kid===e),!i)?null:i}
async getClaims(e,t={
}
){
try{
let i=e;
if(!i){
const{
data:w,error:E}
=await this.getSession();
if(E||!w.session)return{
data:null,error:E}
;
i=w.session.access_token}
const{
header:o,payload:a,signature:u,raw:{
header:c,payload:f}
}
=_d(i);
t!=null&&t.allowExpired||h1(a.exp);
const h=!o.alg||o.alg.startsWith("HS")||!o.kid||!("crypto"in globalThis&&"subtle"in globalThis.crypto)?null:await this.fetchJwk(o.kid,t!=null&&t.keys?{
keys:t.keys}
:t==null?void 0:t.jwks);
if(!h){
const{
error:w}
=await this.getUser(i);
if(w)throw w;
return{
data:{
claims:a,header:o,signature:u}
,error:null}
}
const g=p1(o.alg),m=await crypto.subtle.importKey("jwk",h,g,!0,["verify"]);
if(!await crypto.subtle.verify(g,m,u,e1(`${
c}
.${
f}
`)))throw new cf("Invalid JWT signature");
return{
data:{
claims:a,header:o,signature:u}
,error:null}
}
catch(i){
if(fe(i))return{
data:null,error:i}
;
throw i}
}
}
Ro.nextInstanceID=0;
const V1=Ro;
class W1 extends V1{
constructor(e){
super(e)}
}
class G1{
constructor(e,t,i){
var o,a,u;
this.supabaseUrl=e,this.supabaseKey=t;
const c=US(e);
if(!t)throw new Error("supabaseKey is required.");
this.realtimeUrl=new URL("realtime/v1",c),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace("http","ws"),this.authUrl=new URL("auth/v1",c),this.storageUrl=new URL("storage/v1",c),this.functionsUrl=new URL("functions/v1",c);
const f=`sb-${
c.hostname.split(".")[0]}
-auth-token`,h={
db:IS,realtime:$S,auth:Object.assign(Object.assign({
}
,jS),{
storageKey:f}
),global:RS}
,g=FS(i??{
}
,h);
this.storageKey=(o=g.auth.storageKey)!==null&&o!==void 0?o:"",this.headers=(a=g.global.headers)!==null&&a!==void 0?a:{
}
,g.accessToken?(this.accessToken=g.accessToken,this.auth=new Proxy({
}
,{
get:(m,y)=>{
throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${
String(y)}
 is not possible`)}
}
)):this.auth=this._initSupabaseAuthClient((u=g.auth)!==null&&u!==void 0?u:{
}
,this.headers,g.global.fetch),this.fetch=NS(t,this._getAccessToken.bind(this),g.global.fetch),this.realtime=this._initRealtimeClient(Object.assign({
headers:this.headers,accessToken:this._getAccessToken.bind(this)}
,g.realtime)),this.rest=new Bk(new URL("rest/v1",c).href,{
headers:this.headers,schema:g.db.schema,fetch:this.fetch}
),this.storage=new CS(this.storageUrl.href,this.headers,this.fetch,i==null?void 0:i.storage),g.accessToken||this._listenForAuthEvents()}
get functions(){
return new Rk(this.functionsUrl.href,{
headers:this.headers,customFetch:this.fetch}
)}
from(e){
return this.rest.from(e)}
schema(e){
return this.rest.schema(e)}
rpc(e,t={
}
,i={
head:!1,get:!1,count:void 0}
){
return this.rest.rpc(e,t,i)}
channel(e,t={
config:{
}
}
){
return this.realtime.channel(e,t)}
getChannels(){
return this.realtime.getChannels()}
removeChannel(e){
return this.realtime.removeChannel(e)}
removeAllChannels(){
return this.realtime.removeAllChannels()}
async _getAccessToken(){
var e,t;
if(this.accessToken)return await this.accessToken();
const{
data:i}
=await this.auth.getSession();
return(t=(e=i.session)===null||e===void 0?void 0:e.access_token)!==null&&t!==void 0?t:this.supabaseKey}
_initSupabaseAuthClient({
autoRefreshToken:e,persistSession:t,detectSessionInUrl:i,storage:o,userStorage:a,storageKey:u,flowType:c,lock:f,debug:h}
,g,m){
const y={
Authorization:`Bearer ${
this.supabaseKey}
`,apikey:`${
this.supabaseKey}
`}
;
return new W1({
url:this.authUrl.href,headers:Object.assign(Object.assign({
}
,y),g),storageKey:u,autoRefreshToken:e,persistSession:t,detectSessionInUrl:i,storage:o,userStorage:a,flowType:c,lock:f,debug:h,fetch:m,hasCustomAuthorizationHeader:Object.keys(this.headers).some(w=>w.toLowerCase()==="authorization")}
)}
_initRealtimeClient(e){
return new iS(this.realtimeUrl.href,Object.assign(Object.assign({
}
,e),{
params:Object.assign({
apikey:this.supabaseKey}
,e==null?void 0:e.params)}
))}
_listenForAuthEvents(){
return this.auth.onAuthStateChange((t,i)=>{
this._handleTokenChanged(t,"CLIENT",i==null?void 0:i.access_token)}
)}
_handleTokenChanged(e,t,i){
(e==="TOKEN_REFRESHED"||e==="SIGNED_IN")&&this.changedAccessToken!==i?(this.changedAccessToken=i,this.realtime.setAuth(i)):e==="SIGNED_OUT"&&(this.realtime.setAuth(),t=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}
}
const K1=(r,e,t)=>new G1(r,e,t);
function J1(){
if(typeof window<"u"||typeof process>"u")return!1;
const r=process.version;
if(r==null)return!1;
const e=r.match(/^v(\d+)\./);
return e?parseInt(e[1],10)<=18:!1}
J1()&&console.warn("⚠️  Node.js 18 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 20 or later. For more information, visit: https://github.com/orgs/supabase/discussions/37217");
const Y1="https://hqlgppguxhqeaonjzinv.supabase.co",Q1="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhxbGdwcGd1eGhxZWFvbmp6aW52Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzI2MjYwNDQsImV4cCI6MjA0ODIwMjA0NH0.4LuWk4qxp0NRZ5_erEIJq5BHq5qZiSE4zTUFS1ioZw8",Re=K1(Y1,Q1);
var D=typeof window<"u"?window:void 0,Bt=typeof globalThis<"u"?globalThis:D,$y=Array.prototype,lm=$y.forEach,um=$y.indexOf,Yt=Bt==null?void 0:Bt.navigator,X=Bt==null?void 0:Bt.document,Ut=Bt==null?void 0:Bt.location,df=Bt==null?void 0:Bt.fetch,ff=Bt!=null&&Bt.XMLHttpRequest&&"withCredentials"in new Bt.XMLHttpRequest?Bt.XMLHttpRequest:void 0,cm=Bt==null?void 0:Bt.AbortController,Ft=Yt==null?void 0:Yt.userAgent,ge=D??{
}
,zr={
DEBUG:!1,LIB_VERSION:"1.282.0"}
;
function dm(r,e,t,i,o,a,u){
try{
var c=r[a](u),f=c.value}
catch(h){
return void t(h)}
c.done?e(f):Promise.resolve(f).then(i,o)}
function fm(r){
return function(){
var e=this,t=arguments;
return new Promise((function(i,o){
var a=r.apply(e,t);
function u(f){
dm(a,i,o,u,c,"next",f)}
function c(f){
dm(a,i,o,u,c,"throw",f)}
u(void 0)}
))}
}
function re(){
return re=Object.assign?Object.assign.bind():function(r){
for(var e=1;
e<arguments.length;
e++){
var t=arguments[e];
for(var i in t)({
}
).hasOwnProperty.call(t,i)&&(r[i]=t[i])}
return r}
,re.apply(null,arguments)}
function Ly(r,e){
if(r==null)return{
}
;
var t={
}
;
for(var i in r)if({
}
.hasOwnProperty.call(r,i)){
if(e.indexOf(i)!==-1)continue;
t[i]=r[i]}
return t}
var X1=["$snapshot","$pageview","$pageleave","$set","survey dismissed","survey sent","survey shown","$identify","$groupidentify","$create_alias","$$client_ingestion_warning","$web_experiment_applied","$feature_enrollment_update","$feature_flag_called"];
function Ee(r,e){
return r.indexOf(e)!==-1}
var tu=function(r){
return r.trim()}
,hf=function(r){
return r.replace(/^\$/,"")}
,Z1=Array.isArray,Dy=Object.prototype,Ny=Dy.hasOwnProperty,ru=Dy.toString,Ve=Z1||function(r){
return ru.call(r)==="[object Array]"}
,kn=r=>typeof r=="function",Ct=r=>r===Object(r)&&!Ve(r),Ki=r=>{
if(Ct(r)){
for(var e in r)if(Ny.call(r,e))return!1;
return!0}
return!1}
,Y=r=>r===void 0,ht=r=>ru.call(r)=="[object String]",pf=r=>ht(r)&&r.trim().length===0,Jr=r=>r===null,qe=r=>Y(r)||Jr(r),Cr=r=>ru.call(r)=="[object Number]",Sn=r=>ru.call(r)==="[object Boolean]",eT=r=>r instanceof FormData,tT=r=>Ee(X1,r);
function gf(r){
return r===null||typeof r!="object"}
function $l(r,e){
return Object.prototype.toString.call(r)==="[object "+e+"]"}
function My(r){
return!Y(Event)&&(function(e,t){
try{
return e instanceof t}
catch{
return!1}
}
)(r,Event)}
var rT=[!0,"true",1,"1","yes"],Ad=r=>Ee(rT,r),nT=[!1,"false",0,"0","no"];
function Sr(r,e,t,i,o){
return e>t&&(i.warn("min cannot be greater than max."),e=t),Cr(r)?r>t?(i.warn(" cannot be  greater than max: "+t+". Using max value instead."),t):r<e?(i.warn(" cannot be less than min: "+e+". Using min value instead."),e):r:(i.warn(" must be a number. using max or fallback. max: "+t+", fallback: "+o),Sr(o||t,e,t,i))}
class iT{
constructor(e){
this.t={
}
,this.i=e.i,this.o=Sr(e.bucketSize,0,100,e.h),this.m=Sr(e.refillRate,0,this.o,e.h),this.S=Sr(e.refillInterval,0,864e5,e.h)}
$(e,t){
var i=t-e.lastAccess,o=Math.floor(i/this.S);
if(o>0){
var a=o*this.m;
e.tokens=Math.min(e.tokens+a,this.o),e.lastAccess=e.lastAccess+o*this.S}
}
consumeRateLimit(e){
var t,i=Date.now(),o=String(e),a=this.t[o];
return a?this.$(a,i):(a={
tokens:this.o,lastAccess:i}
,this.t[o]=a),a.tokens===0||(a.tokens--,a.tokens===0&&((t=this.i)==null||t.call(this,e)),a.tokens===0)}
stop(){
this.t={
}
}
}
var fl,hm,bd,sT=r=>r instanceof Error;
function oT(r){
var e=globalThis._posthogChunkIds;
if(e){
var t=Object.keys(e);
return bd&&t.length===hm||(hm=t.length,bd=t.reduce(((i,o)=>{
fl||(fl={
}
);
var a=fl[o];
if(a)i[a[0]]=a[1];
else for(var u=r(o),c=u.length-1;
c>=0;
c--){
var f=u[c],h=f==null?void 0:f.filename,g=e[o];
if(h&&g){
i[h]=g,fl[o]=[h,g];
break}
}
return i}
),{
}
)),bd}
}
var ns="?";
function vf(r,e,t,i){
var o={
platform:"web:javascript",filename:r,function:e==="<anonymous>"?ns:e,in_app:!0}
;
return Y(t)||(o.lineno=t),Y(i)||(o.colno=i),o}
var Fy=(r,e)=>{
var t=r.indexOf("safari-extension")!==-1,i=r.indexOf("safari-web-extension")!==-1;
return t||i?[r.indexOf("@")!==-1?r.split("@")[0]:ns,t?"safari-extension:"+e:"safari-web-extension:"+e]:[r,e]}
,aT=/^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,lT=/^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,uT=/\((\S*)(?::(\d+))(?::(\d+))\)/,cT=r=>{
var e=aT.exec(r);
if(e){
var[,t,i,o]=e;
return vf(t,ns,+i,+o)}
var a=lT.exec(r);
if(a){
if(a[2]&&a[2].indexOf("eval")===0){
var u=uT.exec(a[2]);
u&&(a[2]=u[1],a[3]=u[2],a[4]=u[3])}
var[c,f]=Fy(a[1]||ns,a[2]);
return vf(f,c,a[3]?+a[3]:void 0,a[4]?+a[4]:void 0)}
}
,dT=/^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,fT=/(\S+) line (\d+)(?: > eval line \d+)* > eval/i,hT=r=>{
var e=dT.exec(r);
if(e){
if(e[3]&&e[3].indexOf(" > eval")>-1){
var t=fT.exec(e[3]);
t&&(e[1]=e[1]||"eval",e[3]=t[1],e[4]=t[2],e[5]="")}
var i=e[3],o=e[1]||ns;
return[o,i]=Fy(o,i),vf(i,o,e[4]?+e[4]:void 0,e[5]?+e[5]:void 0)}
}
,pm=/\(error: (.*)\)/,gm=50;
function pT(){
for(var r=arguments.length,e=new Array(r),t=0;
t<r;
t++)e[t]=arguments[t];
return function(i,o){
o===void 0&&(o=0);
for(var a=[],u=i.split(`
`),c=o;
c<u.length;
c++){
var f=u[c];
if(!(f.length>1024)){
var h=pm.test(f)?f.replace(pm,"$1"):f;
if(!h.match(/\S*Error: /)){
for(var g of e){
var m=g(h);
if(m){
a.push(m);
break}
}
if(a.length>=gm)break}
}
}
return(function(y){
if(!y.length)return[];
var w=Array.from(y);
return w.reverse(),w.slice(0,gm).map((E=>{
return re({
}
,E,{
filename:E.filename||(b=w,b[b.length-1]||{
}
).filename,function:E.function||ns}
);
var b}
))}
)(a)}
}
class gT{
constructor(e,t,i){
e===void 0&&(e=[]),t===void 0&&(t=[]),i===void 0&&(i=[]),this.coercers=e,this.modifiers=i,this.stackParser=pT(...t)}
buildFromUnknown(e,t){
t===void 0&&(t={
}
);
var i=t&&t.mechanism||{
handled:!0,type:"generic"}
,o=this.buildCoercingContext(i,t,0).apply(e),a=this.buildParsingContext(),u=this.parseStacktrace(o,a);
return{
$exception_list:this.convertToExceptionList(u,i),$exception_level:"error"}
}
modifyFrames(e){
var t=this;
return fm((function*(){
for(var i of e)i.stacktrace&&i.stacktrace.frames&&Ve(i.stacktrace.frames)&&(i.stacktrace.frames=yield t.applyModifiers(i.stacktrace.frames));
return e}
))()}
coerceFallback(e){
var t;
return{
type:"Error",value:"Unknown error",stack:(t=e.syntheticException)==null?void 0:t.stack,synthetic:!0}
}
parseStacktrace(e,t){
var i,o;
return e.cause!=null&&(i=this.parseStacktrace(e.cause,t)),e.stack!=""&&e.stack!=null&&(o=this.applyChunkIds(this.stackParser(e.stack,e.synthetic?1:0),t.chunkIdMap)),re({
}
,e,{
cause:i,stack:o}
)}
applyChunkIds(e,t){
return e.map((i=>(i.filename&&t&&(i.chunk_id=t[i.filename]),i)))}
applyCoercers(e,t){
for(var i of this.coercers)if(i.match(e))return i.coerce(e,t);
return this.coerceFallback(t)}
applyModifiers(e){
var t=this;
return fm((function*(){
var i=e;
for(var o of t.modifiers)i=yield o(i);
return i}
))()}
convertToExceptionList(e,t){
var i,o,a,u={
type:e.type,value:e.value,mechanism:{
type:(i=t.type)!==null&&i!==void 0?i:"generic",handled:(o=t.handled)===null||o===void 0||o,synthetic:(a=e.synthetic)!==null&&a!==void 0&&a}
}
;
e.stack&&(u.stacktrace={
type:"raw",frames:e.stack}
);
var c=[u];
return e.cause!=null&&c.push(...this.convertToExceptionList(e.cause,re({
}
,t,{
handled:!0}
))),c}
buildParsingContext(){
return{
chunkIdMap:oT(this.stackParser)}
}
buildCoercingContext(e,t,i){
i===void 0&&(i=0);
var o=(a,u)=>{
if(u<=4){
var c=this.buildCoercingContext(e,t,u);
return this.applyCoercers(a,c)}
}
;
return re({
}
,t,{
syntheticException:i==0?t.syntheticException:void 0,mechanism:e,apply:a=>o(a,i),next:a=>o(a,i+1)}
)}
}
class vT{
match(e){
return this.isDOMException(e)||this.isDOMError(e)}
coerce(e,t){
var i=ht(e.stack);
return{
type:this.getType(e),value:this.getValue(e),stack:i?e.stack:void 0,cause:e.cause?t.next(e.cause):void 0,synthetic:!1}
}
getType(e){
return this.isDOMError(e)?"DOMError":"DOMException"}
getValue(e){
var t=e.name||(this.isDOMError(e)?"DOMError":"DOMException");
return e.message?t+": "+e.message:t}
isDOMException(e){
return $l(e,"DOMException")}
isDOMError(e){
return $l(e,"DOMError")}
}
class mT{
match(e){
return(t=>t instanceof Error)(e)}
coerce(e,t){
return{
type:this.getType(e),value:this.getMessage(e,t),stack:this.getStack(e),cause:e.cause?t.next(e.cause):void 0,synthetic:!1}
}
getType(e){
return e.name||e.constructor.name}
getMessage(e,t){
var i=e.message;
return i.error&&typeof i.error.message=="string"?String(i.error.message):String(i)}
getStack(e){
return e.stacktrace||e.stack||void 0}
}
class _T{
constructor(){
}
match(e){
return $l(e,"ErrorEvent")&&e.error!=null}
coerce(e,t){
var i,o=t.apply(e.error);
return o||{
type:"ErrorEvent",value:e.message,stack:(i=t.syntheticException)==null?void 0:i.stack,synthetic:!0}
}
}
var yT=/^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
class wT{
match(e){
return typeof e=="string"}
coerce(e,t){
var i,[o,a]=this.getInfos(e);
return{
type:o??"Error",value:a??e,stack:(i=t.syntheticException)==null?void 0:i.stack,synthetic:!0}
}
getInfos(e){
var t="Error",i=e,o=e.match(yT);
return o&&(t=o[1],i=o[2]),[t,i]}
}
var AT=["fatal","error","warning","log","info","debug"];
function Uy(r,e){
e===void 0&&(e=40);
var t=Object.keys(r);
if(t.sort(),!t.length)return"[object has no keys]";
for(var i=t.length;
i>0;
i--){
var o=t.slice(0,i).join(", ");
if(!(o.length>e))return i===t.length||o.length<=e?o:o.slice(0,e)+"..."}
return""}
class bT{
match(e){
return typeof e=="object"&&e!==null}
coerce(e,t){
var i,o=this.getErrorPropertyFromObject(e);
return o?t.apply(o):{
type:this.getType(e),value:this.getValue(e),stack:(i=t.syntheticException)==null?void 0:i.stack,level:this.isSeverityLevel(e.level)?e.level:"error",synthetic:!0}
}
getType(e){
return My(e)?e.constructor.name:"Error"}
getValue(e){
if("name"in e&&typeof e.name=="string"){
var t="'"+e.name+"' captured as exception";
return"message"in e&&typeof e.message=="string"&&(t+=" with message: '"+e.message+"'"),t}
if("message"in e&&typeof e.message=="string")return e.message;
var i=this.getObjectClassName(e);
return(i&&i!=="Object"?"'"+i+"'":"Object")+" captured as exception with keys: "+Uy(e)}
isSeverityLevel(e){
return ht(e)&&!pf(e)&&AT.indexOf(e)>=0}
getErrorPropertyFromObject(e){
for(var t in e)if(Object.prototype.hasOwnProperty.call(e,t)){
var i=e[t];
if(sT(i))return i}
}
getObjectClassName(e){
try{
var t=Object.getPrototypeOf(e);
return t?t.constructor.name:void 0}
catch{
return}
}
}
class ET{
match(e){
return My(e)}
coerce(e,t){
var i,o=e.constructor.name;
return{
type:o,value:o+" captured as exception with keys: "+Uy(e),stack:(i=t.syntheticException)==null?void 0:i.stack,synthetic:!0}
}
}
class kT{
match(e){
return gf(e)}
coerce(e,t){
var i;
return{
type:"Error",value:"Primitive value captured as exception: "+String(e),stack:(i=t.syntheticException)==null?void 0:i.stack,synthetic:!0}
}
}
class ST{
match(e){
return $l(e,"PromiseRejectionEvent")}
coerce(e,t){
var i,o=this.getUnhandledRejectionReason(e);
return gf(o)?{
type:"UnhandledRejection",value:"Non-Error promise rejection captured with value: "+String(o),stack:(i=t.syntheticException)==null?void 0:i.stack,synthetic:!0}
:t.apply(o)}
getUnhandledRejectionReason(e){
if(gf(e))return e;
try{
if("reason"in e)return e.reason;
if("detail"in e&&"reason"in e.detail)return e.detail.reason}
catch{
}
return e}
}
var By=r=>{
var e={
k:function(t){
if(D&&(zr.DEBUG||ge.POSTHOG_DEBUG)&&!Y(D.console)&&D.console){
for(var i=("__rrweb_original__"in D.console[t])?D.console[t].__rrweb_original__:D.console[t],o=arguments.length,a=new Array(o>1?o-1:0),u=1;
u<o;
u++)a[u-1]=arguments[u];
i(r,...a)}
}
,info:function(){
for(var t=arguments.length,i=new Array(t),o=0;
o<t;
o++)i[o]=arguments[o];
e.k("log",...i)}
,warn:function(){
for(var t=arguments.length,i=new Array(t),o=0;
o<t;
o++)i[o]=arguments[o];
e.k("warn",...i)}
,error:function(){
for(var t=arguments.length,i=new Array(t),o=0;
o<t;
o++)i[o]=arguments[o];
e.k("error",...i)}
,critical:function(){
for(var t=arguments.length,i=new Array(t),o=0;
o<t;
o++)i[o]=arguments[o];
console.error(r,...i)}
,uninitializedWarning:t=>{
e.error("You must initialize PostHog before calling "+t)}
,createLogger:t=>By(r+" "+t)}
;
return e}
,ee=By("[PostHog.js]"),mt=ee.createLogger,TT=mt("[ExternalScriptsLoader]"),vm=(r,e,t)=>{
if(r.config.disable_external_dependency_loading)return TT.warn(e+" was requested but loading of external scripts is disabled."),t("Loading of external scripts is disabled");
var i=X==null?void 0:X.querySelectorAll("script");
if(i){
for(var o,a=function(){
if(i[u].src===e){
var f=i[u];
return f.__posthog_loading_callback_fired?{
v:t()}
:(f.addEventListener("load",(h=>{
f.__posthog_loading_callback_fired=!0,t(void 0,h)}
)),f.onerror=h=>t(h),{
v:void 0}
)}
}
,u=0;
u<i.length;
u++)if(o=a())return o.v}
var c=()=>{
if(!X)return t("document not found");
var f=X.createElement("script");
if(f.type="text/javascript",f.crossOrigin="anonymous",f.src=e,f.onload=m=>{
f.__posthog_loading_callback_fired=!0,t(void 0,m)}
,f.onerror=m=>t(m),r.config.prepare_external_dependency_script&&(f=r.config.prepare_external_dependency_script(f)),!f)return t("prepare_external_dependency_script returned null");
var h,g=X.querySelectorAll("body > script");
g.length>0?(h=g[0].parentNode)==null||h.insertBefore(f,g[0]):X.body.appendChild(f)}
;
X!=null&&X.body?c():X==null||X.addEventListener("DOMContentLoaded",c)}
;
ge.__PosthogExtensions__=ge.__PosthogExtensions__||{
}
,ge.__PosthogExtensions__.loadExternalDependency=(r,e,t)=>{
var i="/static/"+e+".js?v="+r.version;
if(e==="remote-config"&&(i="/array/"+r.config.token+"/config.js"),e==="toolbar"){
var o=3e5;
i=i+"&t="+Math.floor(Date.now()/o)*o}
var a=r.requestRouter.endpointFor("assets",i);
vm(r,a,t)}
,ge.__PosthogExtensions__.loadSiteApp=(r,e,t)=>{
var i=r.requestRouter.endpointFor("api",e);
vm(r,i,t)}
;
var Ll={
}
;
function Tn(r,e,t){
if(Ve(r)){
if(lm&&r.forEach===lm)r.forEach(e,t);
else if("length"in r&&r.length===+r.length){
for(var i=0,o=r.length;
i<o;
i++)if(i in r&&e.call(t,r[i],i)===Ll)return}
}
}
function Ue(r,e,t){
if(!qe(r)){
if(Ve(r))return Tn(r,e,t);
if(eT(r)){
for(var i of r.entries())if(e.call(t,i[1],i[0])===Ll)return}
else for(var o in r)if(Ny.call(r,o)&&e.call(t,r[o],o)===Ll)return}
}
var ot=function(r){
for(var e=arguments.length,t=new Array(e>1?e-1:0),i=1;
i<e;
i++)t[i-1]=arguments[i];
return Tn(t,(function(o){
for(var a in o)o[a]!==void 0&&(r[a]=o[a])}
)),r}
,us=function(r){
for(var e=arguments.length,t=new Array(e>1?e-1:0),i=1;
i<e;
i++)t[i-1]=arguments[i];
return Tn(t,(function(o){
Tn(o,(function(a){
r.push(a)}
))}
)),r}
;
function Al(r){
for(var e=Object.keys(r),t=e.length,i=new Array(t);
t--;
)i[t]=[e[t],r[e[t]]];
return i}
var mm=function(r){
try{
return r()}
catch{
return}
}
,xT=function(r){
return function(){
try{
for(var e=arguments.length,t=new Array(e),i=0;
i<e;
i++)t[i]=arguments[i];
return r.apply(this,t)}
catch(o){
ee.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."),ee.critical(o)}
}
}
,nh=function(r){
var e={
}
;
return Ue(r,(function(t,i){
(ht(t)&&t.length>0||Cr(t))&&(e[i]=t)}
)),e}
;
function CT(r,e){
return t=r,i=a=>ht(a)&&!Jr(e)?a.slice(0,e):a,o=new Set,(function a(u,c){
return u!==Object(u)?i?i(u,c):u:o.has(u)?void 0:(o.add(u),Ve(u)?(f=[],Tn(u,(h=>{
f.push(a(h))}
))):(f={
}
,Ue(u,((h,g)=>{
o.has(h)||(f[g]=a(h,g))}
))),f);
var f}
)(t);
var t,i,o}
var PT=["herokuapp.com","vercel.app","netlify.app"];
function OT(r){
var e=r==null?void 0:r.hostname;
if(!ht(e))return!1;
var t=e.split(".").slice(-2).join(".");
for(var i of PT)if(t===i)return!1;
return!0}
function zy(r,e){
for(var t=0;
t<r.length;
t++)if(e(r[t]))return r[t]}
function ut(r,e,t,i){
var{
capture:o=!1,passive:a=!0}
=i??{
}
;
r==null||r.addEventListener(e,t,{
capture:o,passive:a}
)}
var Hy="$people_distinct_id",go="__alias",vo="__timers",_m="$autocapture_disabled_server_side",mf="$heatmaps_enabled_server_side",ym="$exception_capture_enabled_server_side",_f="$error_tracking_suppression_rules",wm="$error_tracking_capture_extension_exceptions",Am="$web_vitals_enabled_server_side",qy="$dead_clicks_enabled_server_side",bm="$web_vitals_allowed_metrics",Ed="$session_recording_remote_config",Dl="$sesid",Vy="$session_is_sampled",Ji="$enabled_feature_flags",mo="$early_access_features",yf="$feature_flag_details",_o="$stored_person_properties",Qn="$stored_group_properties",wf="$surveys",hl="$surveys_activated",Nl="$flag_call_reported",Hr="$user_state",Af="$client_session_props",bf="$capture_rate_limit",Ef="$initial_campaign_params",kf="$initial_referrer_info",Ml="$initial_person_info",Fl="$epp",Wy="__POSTHOG_TOOLBAR__",ro="$posthog_cookieless",RT=[Hy,go,"__cmpns",vo,"$session_recording_enabled_server_side",mf,Dl,Ji,_f,Hr,mo,yf,Qn,_o,wf,Nl,Af,bf,Ef,kf,Fl,Ml];
function Em(r){
return r instanceof Element&&(r.id===Wy||!(r.closest==null||!r.closest(".toolbar-global-fade-container")))}
function nu(r){
return!!r&&r.nodeType===1}
function xn(r,e){
return!!r&&!!r.tagName&&r.tagName.toLowerCase()===e.toLowerCase()}
function Gy(r){
return!!r&&r.nodeType===3}
function Ky(r){
return!!r&&r.nodeType===11}
function ih(r){
return r?tu(r).split(/\s+/):[]}
function km(r){
var e=D==null?void 0:D.location.href;
return!!(e&&r&&r.some((t=>e.match(t))))}
function Ul(r){
var e="";
switch(typeof r.className){
case"string":e=r.className;
break;
case"object":e=(r.className&&"baseVal"in r.className?r.className.baseVal:null)||r.getAttribute("class")||"";
break;
default:e=""}
return ih(e)}
function Jy(r){
return qe(r)?null:tu(r).split(/(\s+)/).filter((e=>Io(e))).join("").replace(/[\r\n]/g," ").replace(/[ ]+/g," ").substring(0,255)}
function iu(r){
var e="";
return Sf(r)&&!e0(r)&&r.childNodes&&r.childNodes.length&&Ue(r.childNodes,(function(t){
var i;
Gy(t)&&t.textContent&&(e+=(i=Jy(t.textContent))!==null&&i!==void 0?i:"")}
)),tu(e)}
function Yy(r){
return Y(r.target)?r.srcElement||null:(e=r.target)!=null&&e.shadowRoot?r.composedPath()[0]||null:r.target||null;
var e}
var sh=["a","button","form","input","select","textarea","label"];
function Qy(r,e){
if(Y(e))return!0;
var t,i=function(a){
if(e.some((u=>a.matches(u))))return{
v:!0}
}
;
for(var o of r)if(t=i(o))return t.v;
return!1}
function Xy(r){
var e=r.parentNode;
return!(!e||!nu(e))&&e}
var Sm=[".ph-no-rageclick",".ph-no-capture"],oh=r=>!r||xn(r,"html")||!nu(r),Zy=(r,e)=>{
if(!D||oh(r))return{
parentIsUsefulElement:!1,targetElementList:[]}
;
for(var t=!1,i=[r],o=r;
o.parentNode&&!xn(o,"body");
)if(Ky(o.parentNode))i.push(o.parentNode.host),o=o.parentNode.host;
else{
var a=Xy(o);
if(!a)break;
if(e||sh.indexOf(a.tagName.toLowerCase())>-1)t=!0;
else{
var u=D.getComputedStyle(a);
u&&u.getPropertyValue("cursor")==="pointer"&&(t=!0)}
i.push(a),o=a}
return{
parentIsUsefulElement:t,targetElementList:i}
}
;
function IT(r,e,t,i,o){
var a,u,c,f;
if(t===void 0&&(t=void 0),!D||oh(r)||(a=t)!=null&&a.url_allowlist&&!km(t.url_allowlist)||(u=t)!=null&&u.url_ignorelist&&km(t.url_ignorelist))return!1;
if((c=t)!=null&&c.dom_event_allowlist){
var h=t.dom_event_allowlist;
if(h&&!h.some((E=>e.type===E)))return!1}
var{
parentIsUsefulElement:g,targetElementList:m}
=Zy(r,i);
if(!(function(E,b){
var A=b==null?void 0:b.element_allowlist;
if(Y(A))return!0;
var C,P=function($){
if(A.some((F=>$.tagName.toLowerCase()===F)))return{
v:!0}
}
;
for(var S of E)if(C=P(S))return C.v;
return!1}
)(m,t)||!Qy(m,(f=t)==null?void 0:f.css_selector_allowlist))return!1;
var y=D.getComputedStyle(r);
if(y&&y.getPropertyValue("cursor")==="pointer"&&e.type==="click")return!0;
var w=r.tagName.toLowerCase();
switch(w){
case"html":return!1;
case"form":return(o||["submit"]).indexOf(e.type)>=0;
case"input":case"select":case"textarea":return(o||["change","click"]).indexOf(e.type)>=0;
default:return g?(o||["click"]).indexOf(e.type)>=0:(o||["click"]).indexOf(e.type)>=0&&(sh.indexOf(w)>-1||r.getAttribute("contenteditable")==="true")}
}
function Sf(r){
for(var e=r;
e.parentNode&&!xn(e,"body");
e=e.parentNode){
var t=Ul(e);
if(Ee(t,"ph-sensitive")||Ee(t,"ph-no-capture"))return!1}
if(Ee(Ul(r),"ph-include"))return!0;
var i=r.type||"";
if(ht(i))switch(i.toLowerCase()){
case"hidden":case"password":return!1}
var o=r.name||r.id||"";
return!(ht(o)&&/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(o.replace(/[^a-zA-Z0-9]/g,"")))}
function e0(r){
return!!(xn(r,"input")&&!["button","checkbox","submit","reset"].includes(r.type)||xn(r,"select")||xn(r,"textarea")||r.getAttribute("contenteditable")==="true")}
var t0="(4[0-9]{
12}
(?:[0-9]{
3}
)?)|(5[1-5][0-9]{
14}
)|(6(?:011|5[0-9]{
2}
)[0-9]{
12}
)|(3[47][0-9]{
13}
)|(3(?:0[0-5]|[68][0-9])[0-9]{
11}
)|((?:2131|1800|35[0-9]{
3}
)[0-9]{
11}
)",jT=new RegExp("^(?:"+t0+")$"),$T=new RegExp(t0),r0="\\d{
3}
-?\\d{
2}
-?\\d{
4}
",LT=new RegExp("^("+r0+")$"),DT=new RegExp("("+r0+")");
function Io(r,e){
return e===void 0&&(e=!0),!(qe(r)||ht(r)&&(r=tu(r),(e?jT:$T).test((r||"").replace(/[- ]/g,""))||(e?LT:DT).test(r)))}
function n0(r){
var e=iu(r);
return Io(e=(e+" "+i0(r)).trim())?e:""}
function i0(r){
var e="";
return r&&r.childNodes&&r.childNodes.length&&Ue(r.childNodes,(function(t){
var i;
if(t&&((i=t.tagName)==null?void 0:i.toLowerCase())==="span")try{
var o=iu(t);
e=(e+" "+o).trim(),t.childNodes&&t.childNodes.length&&(e=(e+" "+i0(t)).trim())}
catch(a){
ee.error("[AutoCapture]",a)}
}
)),e}
function NT(r){
return(function(e){
var t=e.map((i=>{
var o,a,u="";
if(i.tag_name&&(u+=i.tag_name),i.attr_class)for(var c of(i.attr_class.sort(),i.attr_class))u+="."+c.replace(/"/g,"");
var f=re({
}
,i.text?{
text:i.text}
:{
}
,{
"nth-child":(o=i.nth_child)!==null&&o!==void 0?o:0,"nth-of-type":(a=i.nth_of_type)!==null&&a!==void 0?a:0}
,i.href?{
href:i.href}
:{
}
,i.attr_id?{
attr_id:i.attr_id}
:{
}
,i.attributes),h={
}
;
return Al(f).sort(((g,m)=>{
var[y]=g,[w]=m;
return y.localeCompare(w)}
)).forEach((g=>{
var[m,y]=g;
return h[Tm(m.toString())]=Tm(y.toString())}
)),u+=":",u+=Al(h).map((g=>{
var[m,y]=g;
return m+'="'+y+'"'}
)).join("")}
));
return t.join(";
")}
)((function(e){
return e.map((t=>{
var i,o,a={
text:(i=t.$el_text)==null?void 0:i.slice(0,400),tag_name:t.tag_name,href:(o=t.attr__href)==null?void 0:o.slice(0,2048),attr_class:MT(t),attr_id:t.attr__id,nth_child:t.nth_child,nth_of_type:t.nth_of_type,attributes:{
}
}
;
return Al(t).filter((u=>{
var[c]=u;
return c.indexOf("attr__")===0}
)).forEach((u=>{
var[c,f]=u;
return a.attributes[c]=f}
)),a}
))}
)(r))}
function Tm(r){
return r.replace(/"|\\"/g,'\\"')}
function MT(r){
var e=r.attr__class;
return e?Ve(e)?e:ih(e):void 0}
class s0{
constructor(){
this.clicks=[]}
isRageClick(e,t,i){
var o=this.clicks[this.clicks.length-1];
if(o&&Math.abs(e-o.x)+Math.abs(t-o.y)<30&&i-o.timestamp<1e3){
if(this.clicks.push({
x:e,y:t,timestamp:i}
),this.clicks.length===3)return!0}
else this.clicks=[{
x:e,y:t,timestamp:i}
];
return!1}
}
var kd="$copy_autocapture",Vr=(function(r){
return r.GZipJS="gzip-js",r.Base64="base64",r}
)({
}
),Bl=r=>{
var e=X==null?void 0:X.createElement("a");
return Y(e)?null:(e.href=r,e)}
,FT=function(r,e){
var t,i;
e===void 0&&(e="&");
var o=[];
return Ue(r,(function(a,u){
Y(a)||Y(u)||u==="undefined"||(t=encodeURIComponent((c=>c instanceof File)(a)?a.name:a.toString()),i=encodeURIComponent(u),o[o.length]=i+"="+t)}
)),o.join(e)}
,zl=function(r,e){
for(var t,i=((r.split("#")[0]||"").split(/\?(.*)/)[1]||"").replace(/^\?+/g,"").split("&"),o=0;
o<i.length;
o++){
var a=i[o].split("=");
if(a[0]===e){
t=a;
break}
}
if(!Ve(t)||t.length<2)return"";
var u=t[1];
try{
u=decodeURIComponent(u)}
catch{
ee.error("Skipping decoding for malformed query param: "+u)}
return u.replace(/\+/g," ")}
,zo=function(r,e,t){
if(!r||!e||!e.length)return r;
for(var i=r.split("#"),o=i[0]||"",a=i[1],u=o.split("?"),c=u[1],f=u[0],h=(c||"").split("&"),g=[],m=0;
m<h.length;
m++){
var y=h[m].split("=");
Ve(y)&&(e.includes(y[0])?g.push(y[0]+"="+t):g.push(h[m]))}
var w=f;
return c!=null&&(w+="?"+g.join("&")),a!=null&&(w+="#"+a),w}
,Hl=function(r,e){
var t=r.match(new RegExp(e+"=([^&]*)"));
return t?t[1]:null}
,xm=mt("[AutoCapture]");
function Sd(r,e){
return e.length>r?e.slice(0,r)+"...":e}
function UT(r){
if(r.previousElementSibling)return r.previousElementSibling;
var e=r;
do e=e.previousSibling;
while(e&&!nu(e));
return e}
function BT(r,e,t,i){
var o=r.tagName.toLowerCase(),a={
tag_name:o}
;
sh.indexOf(o)>-1&&!t&&(o.toLowerCase()==="a"||o.toLowerCase()==="button"?a.$el_text=Sd(1024,n0(r)):a.$el_text=Sd(1024,iu(r)));
var u=Ul(r);
u.length>0&&(a.classes=u.filter((function(g){
return g!==""}
))),Ue(r.attributes,(function(g){
var m;
if((!e0(r)||["name","id","class","aria-label"].indexOf(g.name)!==-1)&&(i==null||!i.includes(g.name))&&!e&&Io(g.value)&&(m=g.name,!ht(m)||m.substring(0,10)!=="_ngcontent"&&m.substring(0,7)!=="_nghost")){
var y=g.value;
g.name==="class"&&(y=ih(y).join(" ")),a["attr__"+g.name]=Sd(1024,y)}
}
));
for(var c=1,f=1,h=r;
h=UT(h);
)c++,h.tagName===r.tagName&&f++;
return a.nth_child=c,a.nth_of_type=f,a}
function zT(r,e){
for(var t,i,{
e:o,maskAllElementAttributes:a,maskAllText:u,elementAttributeIgnoreList:c,elementsChainAsString:f}
=e,h=[r],g=r;
g.parentNode&&!xn(g,"body");
)Ky(g.parentNode)?(h.push(g.parentNode.host),g=g.parentNode.host):(h.push(g.parentNode),g=g.parentNode);
var m,y=[],w={
}
,E=!1,b=!1;
if(Ue(h,($=>{
var F=Sf($);
$.tagName.toLowerCase()==="a"&&(E=$.getAttribute("href"),E=F&&E&&Io(E)&&E),Ee(Ul($),"ph-no-capture")&&(b=!0),y.push(BT($,a,u,c));
var H=(function(V){
if(!Sf(V))return{
}
;
var G={
}
;
return Ue(V.attributes,(function(le){
if(le.name&&le.name.indexOf("data-ph-capture-attribute")===0){
var _e=le.name.replace("data-ph-capture-attribute-",""),xe=le.value;
_e&&xe&&Io(xe)&&(G[_e]=xe)}
}
)),G}
)($);
ot(w,H)}
)),b)return{
props:{
}
,explicitNoCapture:b}
;
if(u||(r.tagName.toLowerCase()==="a"||r.tagName.toLowerCase()==="button"?y[0].$el_text=n0(r):y[0].$el_text=iu(r)),E){
var A,C;
y[0].attr__href=E;
var P=(A=Bl(E))==null?void 0:A.host,S=D==null||(C=D.location)==null?void 0:C.host;
P&&S&&P!==S&&(m=E)}
return{
props:ot({
$event_type:o.type,$ce_version:1}
,f?{
}
:{
$elements:y}
,{
$elements_chain:NT(y)}
,(t=y[0])!=null&&t.$el_text?{
$el_text:(i=y[0])==null?void 0:i.$el_text}
:{
}
,m&&o.type==="click"?{
$external_click_url:m}
:{
}
,w)}
}
class HT{
constructor(e){
this.P=!1,this.T=null,this.rageclicks=new s0,this.R=!1,this.instance=e,this.I=null}
get C(){
var e,t,i=Ct(this.instance.config.autocapture)?this.instance.config.autocapture:{
}
;
return i.url_allowlist=(e=i.url_allowlist)==null?void 0:e.map((o=>new RegExp(o))),i.url_ignorelist=(t=i.url_ignorelist)==null?void 0:t.map((o=>new RegExp(o))),i}
O(){
if(this.isBrowserSupported()){
if(D&&X){
var e=i=>{
i=i||(D==null?void 0:D.event);
try{
this.F(i)}
catch(o){
xm.error("Failed to capture event",o)}
}
;
if(ut(X,"submit",e,{
capture:!0}
),ut(X,"change",e,{
capture:!0}
),ut(X,"click",e,{
capture:!0}
),this.C.capture_copied_text){
var t=i=>{
i=i||(D==null?void 0:D.event),this.F(i,kd)}
;
ut(X,"copy",t,{
capture:!0}
),ut(X,"cut",t,{
capture:!0}
)}
}
}
else xm.info("Disabling Automatic Event Collection because this browser is not supported")}
startIfEnabled(){
this.isEnabled&&!this.P&&(this.O(),this.P=!0)}
onRemoteConfig(e){
e.elementsChainAsString&&(this.R=e.elementsChainAsString),this.instance.persistence&&this.instance.persistence.register({
[_m]:!!e.autocapture_opt_out}
),this.T=!!e.autocapture_opt_out,this.startIfEnabled()}
setElementSelectors(e){
this.I=e}
getElementSelectors(e){
var t,i=[];
return(t=this.I)==null||t.forEach((o=>{
var a=X==null?void 0:X.querySelectorAll(o);
a==null||a.forEach((u=>{
e===u&&i.push(o)}
))}
)),i}
get isEnabled(){
var e,t,i=(e=this.instance.persistence)==null?void 0:e.props[_m],o=this.T;
if(Jr(o)&&!Sn(i)&&!this.instance.M())return!1;
var a=(t=this.T)!==null&&t!==void 0?t:!!i;
return!!this.instance.config.autocapture&&!a}
F(e,t){
if(t===void 0&&(t="$autocapture"),this.isEnabled){
var i,o=Yy(e);
Gy(o)&&(o=o.parentNode||null),t==="$autocapture"&&e.type==="click"&&e instanceof MouseEvent&&this.instance.config.rageclick&&(i=this.rageclicks)!=null&&i.isRageClick(e.clientX,e.clientY,new Date().getTime())&&(function(y,w){
if(!D||oh(y))return!1;
var E,b;
if((E=Sn(w)?!!w&&Sm:(b=w==null?void 0:w.css_selector_ignorelist)!==null&&b!==void 0?b:Sm)===!1)return!1;
var{
targetElementList:A}
=Zy(y,!1);
return!Qy(A,E)}
)(o,this.instance.config.rageclick)&&this.F(e,"$rageclick");
var a=t===kd;
if(o&&IT(o,e,this.C,a,a?["copy","cut"]:void 0)){
var{
props:u,explicitNoCapture:c}
=zT(o,{
e,maskAllElementAttributes:this.instance.config.mask_all_element_attributes,maskAllText:this.instance.config.mask_all_text,elementAttributeIgnoreList:this.C.element_attribute_ignorelist,elementsChainAsString:this.R}
);
if(c)return!1;
var f=this.getElementSelectors(o);
if(f&&f.length>0&&(u.$element_selectors=f),t===kd){
var h,g=Jy(D==null||(h=D.getSelection())==null?void 0:h.toString()),m=e.type||"clipboard";
if(!g)return!1;
u.$selected_content=g,u.$copy_type=m}
return this.instance.capture(t,u),!0}
}
}
isBrowserSupported(){
return kn(X==null?void 0:X.querySelectorAll)}
}
Math.trunc||(Math.trunc=function(r){
return r<0?Math.ceil(r):Math.floor(r)}
),Number.isInteger||(Number.isInteger=function(r){
return Cr(r)&&isFinite(r)&&Math.floor(r)===r}
);
var Cm="0123456789abcdef";
class ql{
constructor(e){
if(this.bytes=e,e.length!==16)throw new TypeError("not 128-bit length")}
static fromFieldsV7(e,t,i,o){
if(!Number.isInteger(e)||!Number.isInteger(t)||!Number.isInteger(i)||!Number.isInteger(o)||e<0||t<0||i<0||o<0||e>0xffffffffffff||t>4095||i>1073741823||o>4294967295)throw new RangeError("invalid field value");
var a=new Uint8Array(16);
return a[0]=e/Math.pow(2,40),a[1]=e/Math.pow(2,32),a[2]=e/Math.pow(2,24),a[3]=e/Math.pow(2,16),a[4]=e/Math.pow(2,8),a[5]=e,a[6]=112|t>>>8,a[7]=t,a[8]=128|i>>>24,a[9]=i>>>16,a[10]=i>>>8,a[11]=i,a[12]=o>>>24,a[13]=o>>>16,a[14]=o>>>8,a[15]=o,new ql(a)}
toString(){
for(var e="",t=0;
t<this.bytes.length;
t++)e=e+Cm.charAt(this.bytes[t]>>>4)+Cm.charAt(15&this.bytes[t]),t!==3&&t!==5&&t!==7&&t!==9||(e+="-");
if(e.length!==36)throw new Error("Invalid UUIDv7 was generated");
return e}
clone(){
return new ql(this.bytes.slice(0))}
equals(e){
return this.compareTo(e)===0}
compareTo(e){
for(var t=0;
t<16;
t++){
var i=this.bytes[t]-e.bytes[t];
if(i!==0)return Math.sign(i)}
return 0}
}
class qT{
constructor(){
this.A=0,this.D=0,this.j=new VT}
generate(){
var e=this.generateOrAbort();
if(Y(e)){
this.A=0;
var t=this.generateOrAbort();
if(Y(t))throw new Error("Could not generate UUID after timestamp reset");
return t}
return e}
generateOrAbort(){
var e=Date.now();
if(e>this.A)this.A=e,this.L();
else{
if(!(e+1e4>this.A))return;
this.D++,this.D>4398046511103&&(this.A++,this.L())}
return ql.fromFieldsV7(this.A,Math.trunc(this.D/Math.pow(2,30)),this.D&Math.pow(2,30)-1,this.j.nextUint32())}
L(){
this.D=1024*this.j.nextUint32()+(1023&this.j.nextUint32())}
}
var Pm,o0=r=>{
if(typeof UUIDV7_DENY_WEAK_RNG<"u"&&UUIDV7_DENY_WEAK_RNG)throw new Error("no cryptographically strong RNG available");
for(var e=0;
e<r.length;
e++)r[e]=65536*Math.trunc(65536*Math.random())+Math.trunc(65536*Math.random());
return r}
;
D&&!Y(D.crypto)&&crypto.getRandomValues&&(o0=r=>crypto.getRandomValues(r));
class VT{
constructor(){
this.N=new Uint32Array(8),this.U=1/0}
nextUint32(){
return this.U>=this.N.length&&(o0(this.N),this.U=0),this.N[this.U++]}
}
var En=()=>WT().toString(),WT=()=>(Pm||(Pm=new qT)).generate(),no="",GT=/[a-z0-9][a-z0-9-]+\.[a-z]{
2,}
$/i;
function KT(r,e){
if(e){
var t=(function(o,a){
if(a===void 0&&(a=X),no)return no;
if(!a||["localhost","127.0.0.1"].includes(o))return"";
for(var u=o.split("."),c=Math.min(u.length,8),f="dmn_chk_"+En();
!no&&c--;
){
var h=u.slice(c).join("."),g=f+"=1;
domain=."+h+";
path=/";
a.cookie=g+";
max-age=3",a.cookie.includes(f)&&(a.cookie=g+";
max-age=0",no=h)}
return no}
)(r);
if(!t){
var i=(o=>{
var a=o.match(GT);
return a?a[0]:""}
)(r);
i!==t&&ee.info("Warning: cookie subdomain discovery mismatch",i,t),t=i}
return t?";
 domain=."+t:""}
return""}
var xr={
H:()=>!!X,B:function(r){
ee.error("cookieStore error: "+r)}
,q:function(r){
if(X){
try{
for(var e=r+"=",t=X.cookie.split(";
").filter((a=>a.length)),i=0;
i<t.length;
i++){
for(var o=t[i];
o.charAt(0)==" ";
)o=o.substring(1,o.length);
if(o.indexOf(e)===0)return decodeURIComponent(o.substring(e.length,o.length))}
}
catch{
}
return null}
}
,W:function(r){
var e;
try{
e=JSON.parse(xr.q(r))||{
}
}
catch{
}
return e}
,G:function(r,e,t,i,o){
if(X)try{
var a="",u="",c=KT(X.location.hostname,i);
if(t){
var f=new Date;
f.setTime(f.getTime()+24*t*60*60*1e3),a=";
 expires="+f.toUTCString()}
o&&(u=";
 secure");
var h=r+"="+encodeURIComponent(JSON.stringify(e))+a+";
 SameSite=Lax;
 path=/"+c+u;
return h.length>3686.4&&ee.warn("cookieStore warning: large cookie, len="+h.length),X.cookie=h,h}
catch{
return}
}
,V:function(r,e){
if(X!=null&&X.cookie)try{
xr.G(r,"",-1,e)}
catch{
return}
}
}
,Td=null,et={
H:function(){
if(!Jr(Td))return Td;
var r=!0;
if(Y(D))r=!1;
else try{
var e="__mplssupport__";
et.G(e,"xyz"),et.q(e)!=='"xyz"'&&(r=!1),et.V(e)}
catch{
r=!1}
return r||ee.error("localStorage unsupported;
 falling back to cookie store"),Td=r,r}
,B:function(r){
ee.error("localStorage error: "+r)}
,q:function(r){
try{
return D==null?void 0:D.localStorage.getItem(r)}
catch(e){
et.B(e)}
return null}
,W:function(r){
try{
return JSON.parse(et.q(r))||{
}
}
catch{
}
return null}
,G:function(r,e){
try{
D==null||D.localStorage.setItem(r,JSON.stringify(e))}
catch(t){
et.B(t)}
}
,V:function(r){
try{
D==null||D.localStorage.removeItem(r)}
catch(e){
et.B(e)}
}
}
,JT=["distinct_id",Dl,Vy,Fl,Ml],pl=re({
}
,et,{
W:function(r){
try{
var e={
}
;
try{
e=xr.W(r)||{
}
}
catch{
}
var t=ot(e,JSON.parse(et.q(r)||"{
}
"));
return et.G(r,t),t}
catch{
}
return null}
,G:function(r,e,t,i,o,a){
try{
et.G(r,e,void 0,void 0,a);
var u={
}
;
JT.forEach((c=>{
e[c]&&(u[c]=e[c])}
)),Object.keys(u).length&&xr.G(r,u,t,i,o,a)}
catch(c){
et.B(c)}
}
,V:function(r,e){
try{
D==null||D.localStorage.removeItem(r),xr.V(r,e)}
catch(t){
et.B(t)}
}
}
),gl={
}
,YT={
H:function(){
return!0}
,B:function(r){
ee.error("memoryStorage error: "+r)}
,q:function(r){
return gl[r]||null}
,W:function(r){
return gl[r]||null}
,G:function(r,e){
gl[r]=e}
,V:function(r){
delete gl[r]}
}
,Gn=null,At={
H:function(){
if(!Jr(Gn))return Gn;
if(Gn=!0,Y(D))Gn=!1;
else try{
var r="__support__";
At.G(r,"xyz"),At.q(r)!=='"xyz"'&&(Gn=!1),At.V(r)}
catch{
Gn=!1}
return Gn}
,B:function(r){
ee.error("sessionStorage error: ",r)}
,q:function(r){
try{
return D==null?void 0:D.sessionStorage.getItem(r)}
catch(e){
At.B(e)}
return null}
,W:function(r){
try{
return JSON.parse(At.q(r))||null}
catch{
}
return null}
,G:function(r,e){
try{
D==null||D.sessionStorage.setItem(r,JSON.stringify(e))}
catch(t){
At.B(t)}
}
,V:function(r){
try{
D==null||D.sessionStorage.removeItem(r)}
catch(e){
At.B(e)}
}
}
,qr=(function(r){
return r[r.PENDING=-1]="PENDING",r[r.DENIED=0]="DENIED",r[r.GRANTED=1]="GRANTED",r}
)({
}
);
class QT{
constructor(e){
this._instance=e}
get C(){
return this._instance.config}
get consent(){
return this.J()?qr.DENIED:this.K}
isOptedOut(){
return this.C.cookieless_mode==="always"||this.consent===qr.DENIED||this.consent===qr.PENDING&&(this.C.opt_out_capturing_by_default||this.C.cookieless_mode==="on_reject")}
isOptedIn(){
return!this.isOptedOut()}
isExplicitlyOptedOut(){
return this.consent===qr.DENIED}
optInOut(e){
this.Y.G(this.X,e?1:0,this.C.cookie_expiration,this.C.cross_subdomain_cookie,this.C.secure_cookie)}
reset(){
this.Y.V(this.X,this.C.cross_subdomain_cookie)}
get X(){
var{
token:e,opt_out_capturing_cookie_prefix:t,consent_persistence_name:i}
=this._instance.config;
return i||(t?t+e:"__ph_opt_in_out_"+e)}
get K(){
var e=this.Y.q(this.X);
return Ad(e)?qr.GRANTED:Ee(nT,e)?qr.DENIED:qr.PENDING}
get Y(){
if(!this.Z){
var e=this.C.opt_out_capturing_persistence_type;
this.Z=e==="localStorage"?et:xr;
var t=e==="localStorage"?xr:et;
t.q(this.X)&&(this.Z.q(this.X)||this.optInOut(Ad(t.q(this.X))),t.V(this.X,this.C.cross_subdomain_cookie))}
return this.Z}
J(){
return!!this.C.respect_dnt&&!!zy([Yt==null?void 0:Yt.doNotTrack,Yt==null?void 0:Yt.msDoNotTrack,ge.doNotTrack],(e=>Ad(e)))}
}
var vl=mt("[Dead Clicks]"),XT=()=>!0,ZT=r=>{
var e,t=!((e=r.instance.persistence)==null||!e.get_property(qy)),i=r.instance.config.capture_dead_clicks;
return Sn(i)?i:t}
;
class a0{
get lazyLoadedDeadClicksAutocapture(){
return this.tt}
constructor(e,t,i){
this.instance=e,this.isEnabled=t,this.onCapture=i,this.startIfEnabled()}
onRemoteConfig(e){
this.instance.persistence&&this.instance.persistence.register({
[qy]:e==null?void 0:e.captureDeadClicks}
),this.startIfEnabled()}
startIfEnabled(){
this.isEnabled(this)&&this.it((()=>{
this.et()}
))}
it(e){
var t,i;
(t=ge.__PosthogExtensions__)!=null&&t.initDeadClicksAutocapture&&e(),(i=ge.__PosthogExtensions__)==null||i.loadExternalDependency==null||i.loadExternalDependency(this.instance,"dead-clicks-autocapture",(o=>{
o?vl.error("failed to load script",o):e()}
))}
et(){
var e;
if(X){
if(!this.tt&&(e=ge.__PosthogExtensions__)!=null&&e.initDeadClicksAutocapture){
var t=Ct(this.instance.config.capture_dead_clicks)?this.instance.config.capture_dead_clicks:{
}
;
t.__onCapture=this.onCapture,this.tt=ge.__PosthogExtensions__.initDeadClicksAutocapture(this.instance,t),this.tt.start(X),vl.info("starting...")}
}
else vl.error("`document` not found. Cannot start.")}
stop(){
this.tt&&(this.tt.stop(),this.tt=void 0,vl.info("stopping..."))}
}
var io=mt("[ExceptionAutocapture]");
class ex{
constructor(e){
var t,i,o;
this.rt=()=>{
var a;
if(D&&this.isEnabled&&(a=ge.__PosthogExtensions__)!=null&&a.errorWrappingFunctions){
var u=ge.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,c=ge.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,f=ge.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
try{
!this.st&&this.C.capture_unhandled_errors&&(this.st=u(this.captureException.bind(this))),!this.nt&&this.C.capture_unhandled_rejections&&(this.nt=c(this.captureException.bind(this))),!this.ot&&this.C.capture_console_errors&&(this.ot=f(this.captureException.bind(this)))}
catch(h){
io.error("failed to start",h),this.lt()}
}
}
,this._instance=e,this.ut=!((t=this._instance.persistence)==null||!t.props[ym]),this.C=this.ht(),this.dt=new iT({
refillRate:(i=this._instance.config.error_tracking.__exceptionRateLimiterRefillRate)!==null&&i!==void 0?i:1,bucketSize:(o=this._instance.config.error_tracking.__exceptionRateLimiterBucketSize)!==null&&o!==void 0?o:10,refillInterval:1e4,h:io}
),this.startIfEnabled()}
ht(){
var e=this._instance.config.capture_exceptions,t={
capture_unhandled_errors:!1,capture_unhandled_rejections:!1,capture_console_errors:!1}
;
return Ct(e)?t=re({
}
,t,e):(Y(e)?this.ut:e)&&(t=re({
}
,t,{
capture_unhandled_errors:!0,capture_unhandled_rejections:!0}
)),t}
get isEnabled(){
return this.C.capture_console_errors||this.C.capture_unhandled_errors||this.C.capture_unhandled_rejections}
startIfEnabled(){
this.isEnabled&&(io.info("enabled"),this.it(this.rt))}
it(e){
var t,i;
(t=ge.__PosthogExtensions__)!=null&&t.errorWrappingFunctions&&e(),(i=ge.__PosthogExtensions__)==null||i.loadExternalDependency==null||i.loadExternalDependency(this._instance,"exception-autocapture",(o=>{
if(o)return io.error("failed to load script",o);
e()}
))}
lt(){
var e,t,i;
(e=this.st)==null||e.call(this),this.st=void 0,(t=this.nt)==null||t.call(this),this.nt=void 0,(i=this.ot)==null||i.call(this),this.ot=void 0}
onRemoteConfig(e){
var t=e.autocaptureExceptions;
this.ut=!!t||!1,this.C=this.ht(),this._instance.persistence&&this._instance.persistence.register({
[ym]:this.ut}
),this.startIfEnabled()}
captureException(e){
var t,i,o=(t=e==null||(i=e.$exception_list)==null||(i=i[0])==null?void 0:i.type)!==null&&t!==void 0?t:"Exception";
this.dt.consumeRateLimit(o)?io.info("Skipping exception capture because of client rate limiting.",{
exception:o}
):this._instance.exceptions.sendExceptionEvent(e)}
}
function Om(r,e,t){
try{
if(!(e in r))return()=>{
}
;
var i=r[e],o=t(i);
return kn(o)&&(o.prototype=o.prototype||{
}
,Object.defineProperties(o,{
__posthog_wrapped__:{
enumerable:!1,value:!0}
}
)),r[e]=o,()=>{
r[e]=i}
}
catch{
return()=>{
}
}
}
class tx{
constructor(e){
var t;
this._instance=e,this.vt=(D==null||(t=D.location)==null?void 0:t.pathname)||""}
get isEnabled(){
return this._instance.config.capture_pageview==="history_change"}
startIfEnabled(){
this.isEnabled&&(ee.info("History API monitoring enabled, starting..."),this.monitorHistoryChanges())}
stop(){
this.ct&&this.ct(),this.ct=void 0,ee.info("History API monitoring stopped")}
monitorHistoryChanges(){
var e,t;
if(D&&D.history){
var i=this;
(e=D.history.pushState)!=null&&e.__posthog_wrapped__||Om(D.history,"pushState",(o=>function(a,u,c){
o.call(this,a,u,c),i.ft("pushState")}
)),(t=D.history.replaceState)!=null&&t.__posthog_wrapped__||Om(D.history,"replaceState",(o=>function(a,u,c){
o.call(this,a,u,c),i.ft("replaceState")}
)),this.gt()}
}
ft(e){
try{
var t,i=D==null||(t=D.location)==null?void 0:t.pathname;
if(!i)return;
i!==this.vt&&this.isEnabled&&this._instance.capture("$pageview",{
navigation_type:e}
),this.vt=i}
catch(o){
ee.error("Error capturing "+e+" pageview",o)}
}
gt(){
if(!this.ct){
var e=()=>{
this.ft("popstate")}
;
ut(D,"popstate",e),this.ct=()=>{
D&&D.removeEventListener("popstate",e)}
}
}
}
var xd=mt("[SegmentIntegration]");
function rx(r,e){
var t=r.config.segment;
if(!t)return e();
(function(i,o){
var a=i.config.segment;
if(!a)return o();
var u=f=>{
var h=()=>f.anonymousId()||En();
i.config.get_device_id=h,f.id()&&(i.register({
distinct_id:f.id(),$device_id:h()}
),i.persistence.set_property(Hr,"identified")),o()}
,c=a.user();
"then"in c&&kn(c.then)?c.then((f=>u(f))):u(c)}
)(r,(()=>{
t.register((i=>{
Promise&&Promise.resolve||xd.warn("This browser does not have Promise support, and can not use the segment integration");
var o=(a,u)=>{
if(!u)return a;
a.event.userId||a.event.anonymousId===i.get_distinct_id()||(xd.info("No userId set, resetting PostHog"),i.reset()),a.event.userId&&a.event.userId!==i.get_distinct_id()&&(xd.info("UserId set, identifying with PostHog"),i.identify(a.event.userId));
var c=i.calculateEventProperties(u,a.event.properties);
return a.event.properties=Object.assign({
}
,c,a.event.properties),a}
;
return{
name:"PostHog JS",type:"enrichment",version:"1.0.0",isLoaded:()=>!0,load:()=>Promise.resolve(),track:a=>o(a,a.event.event),page:a=>o(a,"$pageview"),identify:a=>o(a,"$identify"),screen:a=>o(a,"$screen")}
}
)(r)).then((()=>{
e()}
))}
))}
var l0="posthog-js";
function u0(r,e){
var{
organization:t,projectId:i,prefix:o,severityAllowList:a=["error"],sendExceptionsToPostHog:u=!0}
=e===void 0?{
}
:e;
return c=>{
var f,h,g,m,y;
if(!(a==="*"||a.includes(c.level))||!r.__loaded)return c;
c.tags||(c.tags={
}
);
var w=r.requestRouter.endpointFor("ui","/project/"+r.config.token+"/person/"+r.get_distinct_id());
c.tags["PostHog Person URL"]=w,r.sessionRecordingStarted()&&(c.tags["PostHog Recording URL"]=r.get_session_replay_url({
withTimestamp:!0}
));
var E=((f=c.exception)==null?void 0:f.values)||[],b=E.map((C=>re({
}
,C,{
stacktrace:C.stacktrace?re({
}
,C.stacktrace,{
type:"raw",frames:(C.stacktrace.frames||[]).map((P=>re({
}
,P,{
platform:"web:javascript"}
)))}
):void 0}
))),A={
$exception_message:((h=E[0])==null?void 0:h.value)||c.message,$exception_type:(g=E[0])==null?void 0:g.type,$exception_level:c.level,$exception_list:b,$sentry_event_id:c.event_id,$sentry_exception:c.exception,$sentry_exception_message:((m=E[0])==null?void 0:m.value)||c.message,$sentry_exception_type:(y=E[0])==null?void 0:y.type,$sentry_tags:c.tags}
;
return t&&i&&(A.$sentry_url=(o||"https://sentry.io/organizations/")+t+"/issues/?project="+i+"&query="+c.event_id),u&&r.exceptions.sendExceptionEvent(A),c}
}
class nx{
constructor(e,t,i,o,a,u){
this.name=l0,this.setupOnce=function(c){
c(u0(e,{
organization:t,projectId:i,prefix:o,severityAllowList:a,sendExceptionsToPostHog:u==null||u}
))}
}
}
var ix=D!=null&&D.location?Hl(D.location.hash,"__posthog")||Hl(location.hash,"state"):null,Rm="_postHogToolbarParams",Im=mt("[Toolbar]"),An=(function(r){
return r[r.UNINITIALIZED=0]="UNINITIALIZED",r[r.LOADING=1]="LOADING",r[r.LOADED=2]="LOADED",r}
)(An||{
}
);
class sx{
constructor(e){
this.instance=e}
_t(e){
ge.ph_toolbar_state=e}
yt(){
var e;
return(e=ge.ph_toolbar_state)!==null&&e!==void 0?e:An.UNINITIALIZED}
maybeLoadToolbar(e,t,i){
if(e===void 0&&(e=void 0),t===void 0&&(t=void 0),i===void 0&&(i=void 0),!D||!X)return!1;
e=e??D.location,i=i??D.history;
try{
if(!t){
try{
D.localStorage.setItem("test","test"),D.localStorage.removeItem("test")}
catch{
return!1}
t=D==null?void 0:D.localStorage}
var o,a=ix||Hl(e.hash,"__posthog")||Hl(e.hash,"state"),u=a?mm((()=>JSON.parse(atob(decodeURIComponent(a)))))||mm((()=>JSON.parse(decodeURIComponent(a)))):null;
return u&&u.action==="ph_authorize"?((o=u).source="url",o&&Object.keys(o).length>0&&(u.desiredHash?e.hash=u.desiredHash:i?i.replaceState(i.state,"",e.pathname+e.search):e.hash="")):((o=JSON.parse(t.getItem(Rm)||"{
}
")).source="localstorage",delete o.userIntent),!(!o.token||this.instance.config.token!==o.token)&&(this.loadToolbar(o),!0)}
catch{
return!1}
}
bt(e){
var t=ge.ph_load_toolbar||ge.ph_load_editor;
!qe(t)&&kn(t)?t(e,this.instance):Im.warn("No toolbar load function found")}
loadToolbar(e){
var t=!(X==null||!X.getElementById(Wy));
if(!D||t)return!1;
var i=this.instance.requestRouter.region==="custom"&&this.instance.config.advanced_disable_toolbar_metrics,o=re({
token:this.instance.config.token}
,e,{
apiURL:this.instance.requestRouter.endpointFor("ui")}
,i?{
instrument:!1}
:{
}
);
if(D.localStorage.setItem(Rm,JSON.stringify(re({
}
,o,{
source:void 0}
))),this.yt()===An.LOADED)this.bt(o);
else if(this.yt()===An.UNINITIALIZED){
var a;
this._t(An.LOADING),(a=ge.__PosthogExtensions__)==null||a.loadExternalDependency==null||a.loadExternalDependency(this.instance,"toolbar",(u=>{
if(u)return Im.error("[Toolbar] Failed to load",u),void this._t(An.UNINITIALIZED);
this._t(An.LOADED),this.bt(o)}
)),ut(D,"turbolinks:load",(()=>{
this._t(An.UNINITIALIZED),this.loadToolbar(o)}
))}
return!0}
wt(e){
return this.loadToolbar(e)}
maybeLoadEditor(e,t,i){
return e===void 0&&(e=void 0),t===void 0&&(t=void 0),i===void 0&&(i=void 0),this.maybeLoadToolbar(e,t,i)}
}
var ox=mt("[TracingHeaders]");
class ax{
constructor(e){
this.xt=void 0,this.St=void 0,this.rt=()=>{
var t,i;
Y(this.xt)&&((t=ge.__PosthogExtensions__)==null||(t=t.tracingHeadersPatchFns)==null||t._patchXHR(this._instance.config.__add_tracing_headers||[],this._instance.get_distinct_id(),this._instance.sessionManager)),Y(this.St)&&((i=ge.__PosthogExtensions__)==null||(i=i.tracingHeadersPatchFns)==null||i._patchFetch(this._instance.config.__add_tracing_headers||[],this._instance.get_distinct_id(),this._instance.sessionManager))}
,this._instance=e}
it(e){
var t,i;
(t=ge.__PosthogExtensions__)!=null&&t.tracingHeadersPatchFns&&e(),(i=ge.__PosthogExtensions__)==null||i.loadExternalDependency==null||i.loadExternalDependency(this._instance,"tracing-headers",(o=>{
if(o)return ox.error("failed to load script",o);
e()}
))}
startIfEnabledOrStop(){
var e,t;
this._instance.config.__add_tracing_headers?this.it(this.rt):((e=this.xt)==null||e.call(this),(t=this.St)==null||t.call(this),this.xt=void 0,this.St=void 0)}
}
var ir="Mobile",Vl="iOS",Tr="Android",jo="Tablet",c0=Tr+" "+jo,d0="iPad",f0="Apple",h0=f0+" Watch",$o="Safari",is="BlackBerry",p0="Samsung",g0=p0+"Browser",v0=p0+" Internet",ai="Chrome",lx=ai+" OS",m0=ai+" "+Vl,ah="Internet Explorer",_0=ah+" "+ir,lh="Opera",ux=lh+" Mini",uh="Edge",y0="Microsoft "+uh,Qi="Firefox",w0=Qi+" "+Vl,Lo="Nintendo",Do="PlayStation",Xi="Xbox",A0=Tr+" "+ir,b0=ir+" "+$o,yo="Windows",Tf=yo+" Phone",jm="Nokia",xf="Ouya",E0="Generic",cx=E0+" "+ir.toLowerCase(),k0=E0+" "+jo.toLowerCase(),Cf="Konqueror",Rt="(\\d+(\\.\\d+)?)",Cd=new RegExp("Version/"+Rt),dx=new RegExp(Xi,"i"),fx=new RegExp(Do+" \\w+","i"),hx=new RegExp(Lo+" \\w+","i"),ch=new RegExp(is+"|PlayBook|BB10","i"),px={
"NT3.51":"NT 3.11","NT4.0":"NT 4.0","5.0":"2000",5.1:"XP",5.2:"XP","6.0":"Vista",6.1:"7",6.2:"8",6.3:"8.1",6.4:"10","10.0":"10"}
,gx=(r,e)=>e&&Ee(e,f0)||(function(t){
return Ee(t,$o)&&!Ee(t,ai)&&!Ee(t,Tr)}
)(r),S0=function(r,e){
return e=e||"",Ee(r," OPR/")&&Ee(r,"Mini")?ux:Ee(r," OPR/")?lh:ch.test(r)?is:Ee(r,"IE"+ir)||Ee(r,"WPDesktop")?_0:Ee(r,g0)?v0:Ee(r,uh)||Ee(r,"Edg/")?y0:Ee(r,"FBIOS")?"Facebook "+ir:Ee(r,"UCWEB")||Ee(r,"UCBrowser")?"UC Browser":Ee(r,"CriOS")?m0:Ee(r,"CrMo")||Ee(r,ai)?ai:Ee(r,Tr)&&Ee(r,$o)?A0:Ee(r,"FxiOS")?w0:Ee(r.toLowerCase(),Cf.toLowerCase())?Cf:gx(r,e)?Ee(r,ir)?b0:$o:Ee(r,Qi)?Qi:Ee(r,"MSIE")||Ee(r,"Trident/")?ah:Ee(r,"Gecko")?Qi:""}
,vx={
[_0]:[new RegExp("rv:"+Rt)],[y0]:[new RegExp(uh+"?\\/"+Rt)],[ai]:[new RegExp("("+ai+"|CrMo)\\/"+Rt)],[m0]:[new RegExp("CriOS\\/"+Rt)],"UC Browser":[new RegExp("(UCBrowser|UCWEB)\\/"+Rt)],[$o]:[Cd],[b0]:[Cd],[lh]:[new RegExp("(Opera|OPR)\\/"+Rt)],[Qi]:[new RegExp(Qi+"\\/"+Rt)],[w0]:[new RegExp("FxiOS\\/"+Rt)],[Cf]:[new RegExp("Konqueror[:/]?"+Rt,"i")],[is]:[new RegExp(is+" "+Rt),Cd],[A0]:[new RegExp("android\\s"+Rt,"i")],[v0]:[new RegExp(g0+"\\/"+Rt)],[ah]:[new RegExp("(rv:|MSIE )"+Rt)],Mozilla:[new RegExp("rv:"+Rt)]}
,mx=function(r,e){
var t=S0(r,e),i=vx[t];
if(Y(i))return null;
for(var o=0;
o<i.length;
o++){
var a=i[o],u=r.match(a);
if(u)return parseFloat(u[u.length-2])}
return null}
,$m=[[new RegExp(Xi+";
 "+Xi+" (.*?)[);
]","i"),r=>[Xi,r&&r[1]||""]],[new RegExp(Lo,"i"),[Lo,""]],[new RegExp(Do,"i"),[Do,""]],[ch,[is,""]],[new RegExp(yo,"i"),(r,e)=>{
if(/Phone/.test(e)||/WPDesktop/.test(e))return[Tf,""];
if(new RegExp(ir).test(e)&&!/IEMobile\b/.test(e))return[yo+" "+ir,""];
var t=/Windows NT ([0-9.]+)/i.exec(e);
if(t&&t[1]){
var i=t[1],o=px[i]||"";
return/arm/i.test(e)&&(o="RT"),[yo,o]}
return[yo,""]}
],[/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/,r=>{
if(r&&r[3]){
var e=[r[3],r[4],r[5]||"0"];
return[Vl,e.join(".")]}
return[Vl,""]}
],[/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i,r=>{
var e="";
return r&&r.length>=3&&(e=Y(r[2])?r[3]:r[2]),["watchOS",e]}
],[new RegExp("("+Tr+" (\\d+)\\.(\\d+)\\.?(\\d+)?|"+Tr+")","i"),r=>{
if(r&&r[2]){
var e=[r[2],r[3],r[4]||"0"];
return[Tr,e.join(".")]}
return[Tr,""]}
],[/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i,r=>{
var e=["Mac OS X",""];
if(r&&r[1]){
var t=[r[1],r[2],r[3]||"0"];
e[1]=t.join(".")}
return e}
],[/Mac/i,["Mac OS X",""]],[/CrOS/,[lx,""]],[/Linux|debian/i,["Linux",""]]],Lm=function(r){
return hx.test(r)?Lo:fx.test(r)?Do:dx.test(r)?Xi:new RegExp(xf,"i").test(r)?xf:new RegExp("("+Tf+"|WPDesktop)","i").test(r)?Tf:/iPad/.test(r)?d0:/iPod/.test(r)?"iPod Touch":/iPhone/.test(r)?"iPhone":/(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(r)?h0:ch.test(r)?is:/(kobo)\s(ereader|touch)/i.test(r)?"Kobo":new RegExp(jm,"i").test(r)?jm:/(kf[a-z]{
2}
wi|aeo[c-r]{
2}
)( bui|\))/i.test(r)||/(kf[a-z]+)( bui|\)).+silk\//i.test(r)?"Kindle Fire":/(Android|ZTE)/i.test(r)?!new RegExp(ir).test(r)||/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(r)?/pixel[\daxl ]{
1,6}
/i.test(r)&&!/pixel c/i.test(r)||/(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(r)||/lmy47v/i.test(r)&&!/QTAQZ3/i.test(r)?Tr:c0:Tr:new RegExp("(pda|"+ir+")","i").test(r)?cx:new RegExp(jo,"i").test(r)&&!new RegExp(jo+" pc","i").test(r)?k0:""}
,ml="https?://(.*)",cs=["gclid","gclsrc","dclid","gbraid","wbraid","fbclid","msclkid","twclid","li_fat_id","igshid","ttclid","rdt_cid","epik","qclid","sccid","irclid","_kx"],_x=us(["utm_source","utm_medium","utm_campaign","utm_content","utm_term","gad_source","mc_cid"],cs),Ho="<masked>",yx=["li_fat_id"];
function T0(r,e,t){
if(!X)return{
}
;
var i,o=e?us([],cs,t||[]):[],a=x0(zo(X.URL,o,Ho),r),u=(i={
}
,Ue(yx,(function(c){
var f=xr.q(c);
i[c]=f||null}
)),i);
return ot(u,a)}
function x0(r,e){
var t=_x.concat(e||[]),i={
}
;
return Ue(t,(function(o){
var a=zl(r,o);
i[o]=a||null}
)),i}
function C0(r){
var e=(function(a){
return a?a.search(ml+"google.([^/?]*)")===0?"google":a.search(ml+"bing.com")===0?"bing":a.search(ml+"yahoo.com")===0?"yahoo":a.search(ml+"duckduckgo.com")===0?"duckduckgo":null:null}
)(r),t=e!="yahoo"?"q":"p",i={
}
;
if(!Jr(e)){
i.$search_engine=e;
var o=X?zl(X.referrer,t):"";
o.length&&(i.ph_keyword=o)}
return i}
function Dm(){
return navigator.language||navigator.userLanguage}
function P0(){
return(X==null?void 0:X.referrer)||"$direct"}
function O0(r,e){
var t=r?us([],cs,e||[]):[],i=Ut==null?void 0:Ut.href.substring(0,1e3);
return{
r:P0().substring(0,1e3),u:i?zo(i,t,Ho):void 0}
}
function R0(r){
var e,{
r:t,u:i}
=r,o={
$referrer:t,$referring_domain:t==null?void 0:t=="$direct"?"$direct":(e=Bl(t))==null?void 0:e.host}
;
if(i){
o.$current_url=i;
var a=Bl(i);
o.$host=a==null?void 0:a.host,o.$pathname=a==null?void 0:a.pathname;
var u=x0(i);
ot(o,u)}
if(t){
var c=C0(t);
ot(o,c)}
return o}
function I0(){
try{
return Intl.DateTimeFormat().resolvedOptions().timeZone}
catch{
return}
}
function wx(){
try{
return new Date().getTimezoneOffset()}
catch{
return}
}
function Ax(r,e){
if(!Ft)return{
}
;
var t,i,o,a=r?us([],cs,e||[]):[],[u,c]=(function(f){
for(var h=0;
h<$m.length;
h++){
var[g,m]=$m[h],y=g.exec(f),w=y&&(kn(m)?m(y,f):m);
if(w)return w}
return["",""]}
)(Ft);
return ot(nh({
$os:u,$os_version:c,$browser:S0(Ft,navigator.vendor),$device:Lm(Ft),$device_type:(i=Ft,o=Lm(i),o===d0||o===c0||o==="Kobo"||o==="Kindle Fire"||o===k0?jo:o===Lo||o===Xi||o===Do||o===xf?"Console":o===h0?"Wearable":o?ir:"Desktop"),$timezone:I0(),$timezone_offset:wx()}
),{
$current_url:zo(Ut==null?void 0:Ut.href,a,Ho),$host:Ut==null?void 0:Ut.host,$pathname:Ut==null?void 0:Ut.pathname,$raw_user_agent:Ft.length>1e3?Ft.substring(0,997)+"...":Ft,$browser_version:mx(Ft,navigator.vendor),$browser_language:Dm(),$browser_language_prefix:(t=Dm(),typeof t=="string"?t.split("-")[0]:void 0),$screen_height:D==null?void 0:D.screen.height,$screen_width:D==null?void 0:D.screen.width,$viewport_height:D==null?void 0:D.innerHeight,$viewport_width:D==null?void 0:D.innerWidth,$lib:"web",$lib_version:zr.LIB_VERSION,$insert_id:Math.random().toString(36).substring(2,10)+Math.random().toString(36).substring(2,10),$time:Date.now()/1e3}
)}
var _n=mt("[Web Vitals]"),Nm=9e5;
class bx{
constructor(e){
var t;
this.Et=!1,this.P=!1,this.N={
url:void 0,metrics:[],firstMetricTimestamp:void 0}
,this.$t=()=>{
clearTimeout(this.kt),this.N.metrics.length!==0&&(this._instance.capture("$web_vitals",this.N.metrics.reduce(((i,o)=>re({
}
,i,{
["$web_vitals_"+o.name+"_event"]:re({
}
,o),["$web_vitals_"+o.name+"_value"]:o.value}
)),{
}
)),this.N={
url:void 0,metrics:[],firstMetricTimestamp:void 0}
)}
,this.Pt=i=>{
var o,a=(o=this._instance.sessionManager)==null?void 0:o.checkAndGetSessionAndWindowId(!0);
if(Y(a))_n.error("Could not read session ID. Dropping metrics!");
else{
this.N=this.N||{
url:void 0,metrics:[],firstMetricTimestamp:void 0}
;
var u=this.Tt();
Y(u)||(qe(i==null?void 0:i.name)||qe(i==null?void 0:i.value)?_n.error("Invalid metric received",i):this.Rt&&i.value>=this.Rt?_n.error("Ignoring metric with value >= "+this.Rt,i):(this.N.url!==u&&(this.$t(),this.kt=setTimeout(this.$t,this.flushToCaptureTimeoutMs)),Y(this.N.url)&&(this.N.url=u),this.N.firstMetricTimestamp=Y(this.N.firstMetricTimestamp)?Date.now():this.N.firstMetricTimestamp,i.attribution&&i.attribution.interactionTargetElement&&(i.attribution.interactionTargetElement=void 0),this.N.metrics.push(re({
}
,i,{
$current_url:u,$session_id:a.sessionId,$window_id:a.windowId,timestamp:Date.now()}
)),this.N.metrics.length===this.allowedMetrics.length&&this.$t()))}
}
,this.rt=()=>{
var i,o,a,u,c=ge.__PosthogExtensions__;
Y(c)||Y(c.postHogWebVitalsCallbacks)||({
onLCP:i,onCLS:o,onFCP:a,onINP:u}
=c.postHogWebVitalsCallbacks),i&&o&&a&&u?(this.allowedMetrics.indexOf("LCP")>-1&&i(this.Pt.bind(this)),this.allowedMetrics.indexOf("CLS")>-1&&o(this.Pt.bind(this)),this.allowedMetrics.indexOf("FCP")>-1&&a(this.Pt.bind(this)),this.allowedMetrics.indexOf("INP")>-1&&u(this.Pt.bind(this)),this.P=!0):_n.error("web vitals callbacks not loaded - not starting")}
,this._instance=e,this.Et=!((t=this._instance.persistence)==null||!t.props[Am]),this.startIfEnabled()}
get allowedMetrics(){
var e,t,i=Ct(this._instance.config.capture_performance)?(e=this._instance.config.capture_performance)==null?void 0:e.web_vitals_allowed_metrics:void 0;
return Y(i)?((t=this._instance.persistence)==null?void 0:t.props[bm])||["CLS","FCP","INP","LCP"]:i}
get flushToCaptureTimeoutMs(){
return(Ct(this._instance.config.capture_performance)?this._instance.config.capture_performance.web_vitals_delayed_flush_ms:void 0)||5e3}
get Rt(){
var e=Ct(this._instance.config.capture_performance)&&Cr(this._instance.config.capture_performance.__web_vitals_max_value)?this._instance.config.capture_performance.__web_vitals_max_value:Nm;
return 0<e&&e<=6e4?Nm:e}
get isEnabled(){
var e=Ut==null?void 0:Ut.protocol;
if(e!=="http:"&&e!=="https:")return _n.info("Web Vitals are disabled on non-http/https protocols"),!1;
var t=Ct(this._instance.config.capture_performance)?this._instance.config.capture_performance.web_vitals:Sn(this._instance.config.capture_performance)?this._instance.config.capture_performance:void 0;
return Sn(t)?t:this.Et}
startIfEnabled(){
this.isEnabled&&!this.P&&(_n.info("enabled, starting..."),this.it(this.rt))}
onRemoteConfig(e){
var t=Ct(e.capturePerformance)&&!!e.capturePerformance.web_vitals,i=Ct(e.capturePerformance)?e.capturePerformance.web_vitals_allowed_metrics:void 0;
this._instance.persistence&&(this._instance.persistence.register({
[Am]:t}
),this._instance.persistence.register({
[bm]:i}
)),this.Et=t,this.startIfEnabled()}
it(e){
var t,i;
(t=ge.__PosthogExtensions__)!=null&&t.postHogWebVitalsCallbacks&&e(),(i=ge.__PosthogExtensions__)==null||i.loadExternalDependency==null||i.loadExternalDependency(this._instance,"web-vitals",(o=>{
o?_n.error("failed to load script",o):e()}
))}
Tt(){
var e=D?D.location.href:void 0;
if(e){
var t=this._instance.config.mask_personal_data_properties,i=this._instance.config.custom_personal_data_properties,o=t?us([],cs,i||[]):[];
return zo(e,o,Ho)}
_n.error("Could not determine current URL")}
}
var Ex=mt("[Heatmaps]");
function Mm(r){
return Ct(r)&&"clientX"in r&&"clientY"in r&&Cr(r.clientX)&&Cr(r.clientY)}
class kx{
constructor(e){
var t;
this.rageclicks=new s0,this.Et=!1,this.P=!1,this.It=null,this.instance=e,this.Et=!((t=this.instance.persistence)==null||!t.props[mf])}
get flushIntervalMilliseconds(){
var e=5e3;
return Ct(this.instance.config.capture_heatmaps)&&this.instance.config.capture_heatmaps.flush_interval_milliseconds&&(e=this.instance.config.capture_heatmaps.flush_interval_milliseconds),e}
get isEnabled(){
return Y(this.instance.config.capture_heatmaps)?Y(this.instance.config.enable_heatmaps)?this.Et:this.instance.config.enable_heatmaps:this.instance.config.capture_heatmaps!==!1}
startIfEnabled(){
if(this.isEnabled){
if(this.P)return;
Ex.info("starting..."),this.Ct(),this.Ot()}
else{
var e;
clearInterval((e=this.It)!==null&&e!==void 0?e:void 0),this.Ft(),this.getAndClearBuffer()}
}
onRemoteConfig(e){
var t=!!e.heatmaps;
this.instance.persistence&&this.instance.persistence.register({
[mf]:t}
),this.Et=t,this.startIfEnabled()}
getAndClearBuffer(){
var e=this.N;
return this.N=void 0,e}
Mt(e){
this.At(e.originalEvent,"deadclick")}
Ot(){
this.It&&clearInterval(this.It),this.It=(function(e){
return(e==null?void 0:e.visibilityState)==="visible"}
)(X)?setInterval(this.Dt.bind(this),this.flushIntervalMilliseconds):null}
Ct(){
D&&X&&(this.jt=this.Dt.bind(this),ut(D,"beforeunload",this.jt),this.Lt=e=>this.At(e||(D==null?void 0:D.event)),ut(X,"click",this.Lt,{
capture:!0}
),this.Nt=e=>this.Ut(e||(D==null?void 0:D.event)),ut(X,"mousemove",this.Nt,{
capture:!0}
),this.zt=new a0(this.instance,XT,this.Mt.bind(this)),this.zt.startIfEnabled(),this.Ht=this.Ot.bind(this),ut(X,"visibilitychange",this.Ht),this.P=!0)}
Ft(){
var e;
D&&X&&(this.jt&&D.removeEventListener("beforeunload",this.jt),this.Lt&&X.removeEventListener("click",this.Lt,{
capture:!0}
),this.Nt&&X.removeEventListener("mousemove",this.Nt,{
capture:!0}
),this.Ht&&X.removeEventListener("visibilitychange",this.Ht),clearTimeout(this.Bt),(e=this.zt)==null||e.stop(),this.P=!1)}
qt(e,t){
var i=this.instance.scrollManager.scrollY(),o=this.instance.scrollManager.scrollX(),a=this.instance.scrollManager.scrollElement(),u=(function(c,f,h){
for(var g=c;
g&&nu(g)&&!xn(g,"body");
){
if(g===h)return!1;
if(Ee(f,D==null?void 0:D.getComputedStyle(g).position))return!0;
g=Xy(g)}
return!1}
)(Yy(e),["fixed","sticky"],a);
return{
x:e.clientX+(u?0:o),y:e.clientY+(u?0:i),target_fixed:u,type:t}
}
At(e,t){
var i;
if(t===void 0&&(t="click"),!Em(e.target)&&Mm(e)){
var o=this.qt(e,t);
(i=this.rageclicks)!=null&&i.isRageClick(e.clientX,e.clientY,new Date().getTime())&&this.Wt(re({
}
,o,{
type:"rageclick"}
)),this.Wt(o)}
}
Ut(e){
!Em(e.target)&&Mm(e)&&(clearTimeout(this.Bt),this.Bt=setTimeout((()=>{
this.Wt(this.qt(e,"mousemove"))}
),500))}
Wt(e){
if(D){
var t=D.location.href,i=this.instance.config.mask_personal_data_properties,o=this.instance.config.custom_personal_data_properties,a=i?us([],cs,o||[]):[],u=zo(t,a,Ho);
this.N=this.N||{
}
,this.N[u]||(this.N[u]=[]),this.N[u].push(e)}
}
Dt(){
this.N&&!Ki(this.N)&&this.instance.capture("$$heatmap",{
$heatmap_data:this.getAndClearBuffer()}
)}
}
class Sx{
constructor(e){
this._instance=e}
doPageView(e,t){
var i,o=this.Gt(e,t);
return this.Vt={
pathname:(i=D==null?void 0:D.location.pathname)!==null&&i!==void 0?i:"",pageViewId:t,timestamp:e}
,this._instance.scrollManager.resetContext(),o}
doPageLeave(e){
var t;
return this.Gt(e,(t=this.Vt)==null?void 0:t.pageViewId)}
doEvent(){
var e;
return{
$pageview_id:(e=this.Vt)==null?void 0:e.pageViewId}
}
Gt(e,t){
var i=this.Vt;
if(!i)return{
$pageview_id:t}
;
var o={
$pageview_id:t,$prev_pageview_id:i.pageViewId}
,a=this._instance.scrollManager.getContext();
if(a&&!this._instance.config.disable_scroll_properties){
var{
maxScrollHeight:u,lastScrollY:c,maxScrollY:f,maxContentHeight:h,lastContentY:g,maxContentY:m}
=a;
if(!(Y(u)||Y(c)||Y(f)||Y(h)||Y(g)||Y(m))){
u=Math.ceil(u),c=Math.ceil(c),f=Math.ceil(f),h=Math.ceil(h),g=Math.ceil(g),m=Math.ceil(m);
var y=u<=1?1:Sr(c/u,0,1,ee),w=u<=1?1:Sr(f/u,0,1,ee),E=h<=1?1:Sr(g/h,0,1,ee),b=h<=1?1:Sr(m/h,0,1,ee);
o=ot(o,{
$prev_pageview_last_scroll:c,$prev_pageview_last_scroll_percentage:y,$prev_pageview_max_scroll:f,$prev_pageview_max_scroll_percentage:w,$prev_pageview_last_content:g,$prev_pageview_last_content_percentage:E,$prev_pageview_max_content:m,$prev_pageview_max_content_percentage:b}
)}
}
return i.pathname&&(o.$prev_pageview_pathname=i.pathname),i.timestamp&&(o.$prev_pageview_duration=(e.getTime()-i.timestamp.getTime())/1e3),o}
}
var sr=Uint8Array,zt=Uint16Array,ss=Uint32Array,dh=new sr([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),fh=new sr([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Fm=new sr([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),j0=function(r,e){
for(var t=new zt(31),i=0;
i<31;
++i)t[i]=e+=1<<r[i-1];
var o=new ss(t[30]);
for(i=1;
i<30;
++i)for(var a=t[i];
a<t[i+1];
++a)o[a]=a-t[i]<<5|i;
return[t,o]}
,$0=j0(dh,2),Tx=$0[0],Pf=$0[1];
Tx[28]=258,Pf[258]=28;
for(var Um=j0(fh,0)[1],L0=new zt(32768),We=0;
We<32768;
++We){
var Kn=(43690&We)>>>1|(21845&We)<<1;
Kn=(61680&(Kn=(52428&Kn)>>>2|(13107&Kn)<<2))>>>4|(3855&Kn)<<4,L0[We]=((65280&Kn)>>>8|(255&Kn)<<8)>>>1}
var To=function(r,e,t){
for(var i=r.length,o=0,a=new zt(e);
o<i;
++o)++a[r[o]-1];
var u,c=new zt(e);
for(o=0;
o<e;
++o)c[o]=c[o-1]+a[o-1]<<1;
for(u=new zt(i),o=0;
o<i;
++o)u[o]=L0[c[r[o]-1]++]>>>15-r[o];
return u}
,li=new sr(288);
for(We=0;
We<144;
++We)li[We]=8;
for(We=144;
We<256;
++We)li[We]=9;
for(We=256;
We<280;
++We)li[We]=7;
for(We=280;
We<288;
++We)li[We]=8;
var Wl=new sr(32);
for(We=0;
We<32;
++We)Wl[We]=5;
var xx=To(li,9),Cx=To(Wl,5),D0=function(r){
return(r/8>>0)+(7&r&&1)}
,N0=function(r,e,t){
(t==null||t>r.length)&&(t=r.length);
var i=new(r instanceof zt?zt:r instanceof ss?ss:sr)(t-e);
return i.set(r.subarray(e,t)),i}
,Ur=function(r,e,t){
t<<=7&e;
var i=e/8>>0;
r[i]|=t,r[i+1]|=t>>>8}
,so=function(r,e,t){
t<<=7&e;
var i=e/8>>0;
r[i]|=t,r[i+1]|=t>>>8,r[i+2]|=t>>>16}
,Pd=function(r,e){
for(var t=[],i=0;
i<r.length;
++i)r[i]&&t.push({
s:i,f:r[i]}
);
var o=t.length,a=t.slice();
if(!o)return[new sr(0),0];
if(o==1){
var u=new sr(t[0].s+1);
return u[t[0].s]=1,[u,1]}
t.sort((function(F,H){
return F.f-H.f}
)),t.push({
s:-1,f:25001}
);
var c=t[0],f=t[1],h=0,g=1,m=2;
for(t[0]={
s:-1,f:c.f+f.f,l:c,r:f}
;
g!=o-1;
)c=t[t[h].f<t[m].f?h++:m++],f=t[h!=g&&t[h].f<t[m].f?h++:m++],t[g++]={
s:-1,f:c.f+f.f,l:c,r:f}
;
var y=a[0].s;
for(i=1;
i<o;
++i)a[i].s>y&&(y=a[i].s);
var w=new zt(y+1),E=Of(t[g-1],w,0);
if(E>e){
i=0;
var b=0,A=E-e,C=1<<A;
for(a.sort((function(F,H){
return w[H.s]-w[F.s]||F.f-H.f}
));
i<o;
++i){
var P=a[i].s;
if(!(w[P]>e))break;
b+=C-(1<<E-w[P]),w[P]=e}
for(b>>>=A;
b>0;
){
var S=a[i].s;
w[S]<e?b-=1<<e-w[S]++-1:++i}
for(;
i>=0&&b;
--i){
var $=a[i].s;
w[$]==e&&(--w[$],++b)}
E=e}
return[new sr(w),E]}
,Of=function(r,e,t){
return r.s==-1?Math.max(Of(r.l,e,t+1),Of(r.r,e,t+1)):e[r.s]=t}
,Bm=function(r){
for(var e=r.length;
e&&!r[--e];
);
for(var t=new zt(++e),i=0,o=r[0],a=1,u=function(f){
t[i++]=f}
,c=1;
c<=e;
++c)if(r[c]==o&&c!=e)++a;
else{
if(!o&&a>2){
for(;
a>138;
a-=138)u(32754);
a>2&&(u(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}
else if(a>3){
for(u(o),--a;
a>6;
a-=6)u(8304);
a>2&&(u(a-3<<5|8208),a=0)}
for(;
a--;
)u(o);
a=1,o=r[c]}
return[t.subarray(0,i),e]}
,oo=function(r,e){
for(var t=0,i=0;
i<e.length;
++i)t+=r[i]*e[i];
return t}
,Rf=function(r,e,t){
var i=t.length,o=D0(e+2);
r[o]=255&i,r[o+1]=i>>>8,r[o+2]=255^r[o],r[o+3]=255^r[o+1];
for(var a=0;
a<i;
++a)r[o+a+4]=t[a];
return 8*(o+4+i)}
,zm=function(r,e,t,i,o,a,u,c,f,h,g){
Ur(e,g++,t),++o[256];
for(var m=Pd(o,15),y=m[0],w=m[1],E=Pd(a,15),b=E[0],A=E[1],C=Bm(y),P=C[0],S=C[1],$=Bm(b),F=$[0],H=$[1],V=new zt(19),G=0;
G<P.length;
++G)V[31&P[G]]++;
for(G=0;
G<F.length;
++G)V[31&F[G]]++;
for(var le=Pd(V,7),_e=le[0],xe=le[1],Pe=19;
Pe>4&&!_e[Fm[Pe-1]];
--Pe);
var je,Ge,Ke,Je,ke=h+5<<3,K=oo(o,li)+oo(a,Wl)+u,oe=oo(o,y)+oo(a,b)+u+14+3*Pe+oo(V,_e)+(2*V[16]+3*V[17]+7*V[18]);
if(ke<=K&&ke<=oe)return Rf(e,g,r.subarray(f,f+h));
if(Ur(e,g,1+(oe<K)),g+=2,oe<K){
je=To(y,w),Ge=y,Ke=To(b,A),Je=b;
var J=To(_e,xe);
for(Ur(e,g,S-257),Ur(e,g+5,H-1),Ur(e,g+10,Pe-4),g+=14,G=0;
G<Pe;
++G)Ur(e,g+3*G,_e[Fm[G]]);
g+=3*Pe;
for(var R=[P,F],N=0;
N<2;
++N){
var ue=R[N];
for(G=0;
G<ue.length;
++G){
var he=31&ue[G];
Ur(e,g,J[he]),g+=_e[he],he>15&&(Ur(e,g,ue[G]>>>5&127),g+=ue[G]>>>12)}
}
}
else je=xx,Ge=li,Ke=Cx,Je=Wl;
for(G=0;
G<c;
++G)if(i[G]>255){
he=i[G]>>>18&31,so(e,g,je[he+257]),g+=Ge[he+257],he>7&&(Ur(e,g,i[G]>>>23&31),g+=dh[he]);
var ye=31&i[G];
so(e,g,Ke[ye]),g+=Je[ye],ye>3&&(so(e,g,i[G]>>>5&8191),g+=fh[ye])}
else so(e,g,je[i[G]]),g+=Ge[i[G]];
return so(e,g,je[256]),g+Ge[256]}
,Px=new ss([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Ox=(function(){
for(var r=new ss(256),e=0;
e<256;
++e){
for(var t=e,i=9;
--i;
)t=(1&t&&3988292384)^t>>>1;
r[e]=t}
return r}
)(),Rx=function(r,e,t,i,o){
return(function(a,u,c,f,h,g){
var m=a.length,y=new sr(f+m+5*(1+Math.floor(m/7e3))+h),w=y.subarray(f,y.length-h),E=0;
if(!u||m<8)for(var b=0;
b<=m;
b+=65535){
var A=b+65535;
A<m?E=Rf(w,E,a.subarray(b,A)):(w[b]=g,E=Rf(w,E,a.subarray(b,m)))}
else{
for(var C=Px[u-1],P=C>>>13,S=8191&C,$=(1<<c)-1,F=new zt(32768),H=new zt($+1),V=Math.ceil(c/3),G=2*V,le=function(Rn){
return(a[Rn]^a[Rn+1]<<V^a[Rn+2]<<G)&$}
,_e=new ss(25e3),xe=new zt(288),Pe=new zt(32),je=0,Ge=0,Ke=(b=0,0),Je=0,ke=0;
b<m;
++b){
var K=le(b),oe=32767&b,J=H[K];
if(F[oe]=J,H[K]=oe,Je<=b){
var R=m-b;
if((je>7e3||Ke>24576)&&R>423){
E=zm(a,w,0,_e,xe,Pe,Ge,Ke,ke,b-ke,E),Ke=je=Ge=0,ke=b;
for(var N=0;
N<286;
++N)xe[N]=0;
for(N=0;
N<30;
++N)Pe[N]=0}
var ue=2,he=0,ye=S,me=oe-J&32767;
if(R>2&&K==le(b-me))for(var $e=Math.min(P,R)-1,Oe=Math.min(32767,b),Ne=Math.min(258,R);
me<=Oe&&--ye&&oe!=J;
){
if(a[b+ue]==a[b+ue-me]){
for(var rt=0;
rt<Ne&&a[b+rt]==a[b+rt-me];
++rt);
if(rt>ue){
if(ue=rt,he=me,rt>$e)break;
var di=Math.min(me,rt-2),hs=0;
for(N=0;
N<di;
++N){
var Yr=b-me+N+32768&32767,fi=Yr-F[Yr]+32768&32767;
fi>hs&&(hs=fi,J=Yr)}
}
}
me+=(oe=J)-(J=F[oe])+32768&32767}
if(he){
_e[Ke++]=268435456|Pf[ue]<<18|Um[he];
var ps=31&Pf[ue],gs=31&Um[he];
Ge+=dh[ps]+fh[gs],++xe[257+ps],++Pe[gs],Je=b+ue,++je}
else _e[Ke++]=a[b],++xe[a[b]]}
}
E=zm(a,w,g,_e,xe,Pe,Ge,Ke,ke,b-ke,E)}
return N0(y,0,f+D0(E)+h)}
)(r,e.level==null?6:e.level,e.mem==null?Math.ceil(1.5*Math.max(8,Math.min(13,Math.log(r.length)))):12+e.mem,t,i,!0)}
,Od=function(r,e,t){
for(;
t;
++e)r[e]=t,t>>>=8}
;
function Ix(r,e){
e===void 0&&(e={
}
);
var t=(function(){
var c=4294967295;
return{
p:function(f){
for(var h=c,g=0;
g<f.length;
++g)h=Ox[255&h^f[g]]^h>>>8;
c=h}
,d:function(){
return 4294967295^c}
}
}
)(),i=r.length;
t.p(r);
var o,a=Rx(r,e,10+((o=e).filename&&o.filename.length+1||0),8),u=a.length;
return(function(c,f){
var h=f.filename;
if(c[0]=31,c[1]=139,c[2]=8,c[8]=f.level<2?4:f.level==9?2:0,c[9]=3,f.mtime!=0&&Od(c,4,Math.floor(new Date(f.mtime||Date.now())/1e3)),h){
c[3]=8;
for(var g=0;
g<=h.length;
++g)c[g+10]=h.charCodeAt(g)}
}
)(a,e),Od(a,u-8,t.d()),Od(a,u-4,i),a}
var jx=function(r){
var e,t,i,o,a="";
for(e=t=0,i=(r=(r+"").replace(/\r\n/g,`
`).replace(/\r/g,`
`)).length,o=0;
o<i;
o++){
var u=r.charCodeAt(o),c=null;
u<128?t++:c=u>127&&u<2048?String.fromCharCode(u>>6|192,63&u|128):String.fromCharCode(u>>12|224,u>>6&63|128,63&u|128),Jr(c)||(t>e&&(a+=r.substring(e,t)),a+=c,e=t=o+1)}
return t>e&&(a+=r.substring(e,r.length)),a}
,$x=!!ff||!!df,Hm="text/plain",Gl=function(r,e,t){
var i;
t===void 0&&(t=!0);
var[o,a]=r.split("?"),u=re({
}
,e),c=(i=a==null?void 0:a.split("&").map((h=>{
var g,[m,y]=h.split("="),w=t&&(g=u[m])!==null&&g!==void 0?g:y;
return delete u[m],m+"="+w}
)))!==null&&i!==void 0?i:[],f=FT(u);
return f&&c.push(f),o+"?"+c.join("&")}
,wo=(r,e)=>JSON.stringify(r,((t,i)=>typeof i=="bigint"?i.toString():i),e),Rd=r=>{
var{
data:e,compression:t}
=r;
if(e){
if(t===Vr.GZipJS){
var i=Ix((function(f,h){
var g=f.length;
if(typeof TextEncoder<"u")return new TextEncoder().encode(f);
for(var m=new sr(f.length+(f.length>>>1)),y=0,w=function(C){
m[y++]=C}
,E=0;
E<g;
++E){
if(y+5>m.length){
var b=new sr(y+8+(g-E<<1));
b.set(m),m=b}
var A=f.charCodeAt(E);
A<128||h?w(A):A<2048?(w(192|A>>>6),w(128|63&A)):A>55295&&A<57344?(w(240|(A=65536+(1047552&A)|1023&f.charCodeAt(++E))>>>18),w(128|A>>>12&63),w(128|A>>>6&63),w(128|63&A)):(w(224|A>>>12),w(128|A>>>6&63),w(128|63&A))}
return N0(m,0,y)}
)(wo(e)),{
mtime:0}
),o=new Blob([i],{
type:Hm}
);
return{
contentType:Hm,body:o,estimatedSize:o.size}
}
if(t===Vr.Base64){
var a=(function(f){
var h,g,m,y,w,E="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",b=0,A=0,C="",P=[];
if(!f)return f;
f=jx(f);
do h=(w=f.charCodeAt(b++)<<16|f.charCodeAt(b++)<<8|f.charCodeAt(b++))>>18&63,g=w>>12&63,m=w>>6&63,y=63&w,P[A++]=E.charAt(h)+E.charAt(g)+E.charAt(m)+E.charAt(y);
while(b<f.length);
switch(C=P.join(""),f.length%3){
case 1:C=C.slice(0,-2)+"==";
break;
case 2:C=C.slice(0,-1)+"="}
return C}
)(wo(e)),u=(f=>"data="+encodeURIComponent(typeof f=="string"?f:wo(f)))(a);
return{
contentType:"application/x-www-form-urlencoded",body:u,estimatedSize:new Blob([u]).size}
}
var c=wo(e);
return{
contentType:"application/json",body:c,estimatedSize:new Blob([c]).size}
}
}
,bl=[];
df&&bl.push({
transport:"fetch",method:r=>{
var e,t,{
contentType:i,body:o,estimatedSize:a}
=(e=Rd(r))!==null&&e!==void 0?e:{
}
,u=new Headers;
Ue(r.headers,(function(g,m){
u.append(m,g)}
)),i&&u.append("Content-Type",i);
var c=r.url,f=null;
if(cm){
var h=new cm;
f={
signal:h.signal,timeout:setTimeout((()=>h.abort()),r.timeout)}
}
df(c,re({
method:(r==null?void 0:r.method)||"GET",headers:u,keepalive:r.method==="POST"&&(a||0)<52428.8,body:o,signal:(t=f)==null?void 0:t.signal}
,r.fetchOptions)).then((g=>g.text().then((m=>{
var y={
statusCode:g.status,text:m}
;
if(g.status===200)try{
y.json=JSON.parse(m)}
catch(w){
ee.error(w)}
r.callback==null||r.callback(y)}
)))).catch((g=>{
ee.error(g),r.callback==null||r.callback({
statusCode:0,text:g}
)}
)).finally((()=>f?clearTimeout(f.timeout):null))}
}
),ff&&bl.push({
transport:"XHR",method:r=>{
var e,t=new ff;
t.open(r.method||"GET",r.url,!0);
var{
contentType:i,body:o}
=(e=Rd(r))!==null&&e!==void 0?e:{
}
;
Ue(r.headers,(function(a,u){
t.setRequestHeader(u,a)}
)),i&&t.setRequestHeader("Content-Type",i),r.timeout&&(t.timeout=r.timeout),r.disableXHRCredentials||(t.withCredentials=!0),t.onreadystatechange=()=>{
if(t.readyState===4){
var a={
statusCode:t.status,text:t.responseText}
;
if(t.status===200)try{
a.json=JSON.parse(t.responseText)}
catch{
}
r.callback==null||r.callback(a)}
}
,t.send(o)}
}
),Yt!=null&&Yt.sendBeacon&&bl.push({
transport:"sendBeacon",method:r=>{
var e=Gl(r.url,{
beacon:"1"}
);
try{
var t,{
contentType:i,body:o}
=(t=Rd(r))!==null&&t!==void 0?t:{
}
,a=typeof o=="string"?new Blob([o],{
type:i}
):o;
Yt.sendBeacon(e,a)}
catch{
}
}
}
);
var os=function(r,e){
if(!(function(t){
try{
new RegExp(t)}
catch{
return!1}
return!0}
)(e))return!1;
try{
return new RegExp(e).test(r)}
catch{
return!1}
}
;
function qm(r,e,t){
return wo({
distinct_id:r,userPropertiesToSet:e,userPropertiesToSetOnce:t}
)}
var M0={
exact:(r,e)=>e.some((t=>r.some((i=>t===i)))),is_not:(r,e)=>e.every((t=>r.every((i=>t!==i)))),regex:(r,e)=>e.some((t=>r.some((i=>os(t,i))))),not_regex:(r,e)=>e.every((t=>r.every((i=>!os(t,i))))),icontains:(r,e)=>e.map(_l).some((t=>r.map(_l).some((i=>t.includes(i))))),not_icontains:(r,e)=>e.map(_l).every((t=>r.map(_l).every((i=>!t.includes(i)))))}
,_l=r=>r.toLowerCase(),Id=mt("[Error tracking]");
class Lx{
constructor(e){
var t,i;
this.Jt=[],this.Kt=new gT([new vT,new ST,new _T,new mT,new ET,new bT,new wT,new kT],[cT,hT]),this._instance=e,this.Jt=(t=(i=this._instance.persistence)==null?void 0:i.get_property(_f))!==null&&t!==void 0?t:[]}
onRemoteConfig(e){
var t,i,o,a=(t=(i=e.errorTracking)==null?void 0:i.suppressionRules)!==null&&t!==void 0?t:[],u=(o=e.errorTracking)==null?void 0:o.captureExtensionExceptions;
this.Jt=a,this._instance.persistence&&this._instance.persistence.register({
[_f]:this.Jt,[wm]:u}
)}
get Yt(){
var e,t=!!this._instance.get_property(wm),i=this._instance.config.error_tracking.captureExtensionExceptions;
return(e=i??t)!==null&&e!==void 0&&e}
buildProperties(e,t){
return this.Kt.buildFromUnknown(e,{
syntheticException:t==null?void 0:t.syntheticException,mechanism:{
handled:t==null?void 0:t.handled}
}
)}
sendExceptionEvent(e){
var t=e.$exception_list;
if(this.Xt(t)){
if(this.Qt(t))return void Id.info("Skipping exception capture because a suppression rule matched");
if(!this.Yt&&this.Zt(t))return void Id.info("Skipping exception capture because it was thrown by an extension");
if(!this._instance.config.error_tracking.__capturePostHogExceptions&&this.ti(t))return void Id.info("Skipping exception capture because it was thrown by the PostHog SDK")}
return this._instance.capture("$exception",e,{
_noTruncate:!0,_batchKey:"exceptionEvent"}
)}
Qt(e){
if(e.length===0)return!1;
var t=e.reduce(((i,o)=>{
var{
type:a,value:u}
=o;
return ht(a)&&a.length>0&&i.$exception_types.push(a),ht(u)&&u.length>0&&i.$exception_values.push(u),i}
),{
$exception_types:[],$exception_values:[]}
);
return this.Jt.some((i=>{
var o=i.values.map((a=>{
var u,c=M0[a.operator],f=Ve(a.value)?a.value:[a.value],h=(u=t[a.key])!==null&&u!==void 0?u:[];
return f.length>0&&c(f,h)}
));
return i.type==="OR"?o.some(Boolean):o.every(Boolean)}
))}
Zt(e){
return e.flatMap((t=>{
var i,o;
return(i=(o=t.stacktrace)==null?void 0:o.frames)!==null&&i!==void 0?i:[]}
)).some((t=>t.filename&&t.filename.startsWith("chrome-extension://")))}
ti(e){
if(e.length>0){
var t,i,o,a,u=(t=(i=e[0].stacktrace)==null?void 0:i.frames)!==null&&t!==void 0?t:[],c=u[u.length-1];
return(o=c==null||(a=c.filename)==null?void 0:a.includes("posthog.com/static"))!==null&&o!==void 0&&o}
return!1}
Xt(e){
return!qe(e)&&Ve(e)}
}
var pr=mt("[FeatureFlags]"),jd="$active_feature_flags",Hi="$override_feature_flags",Vm="$feature_flag_payloads",ao="$override_feature_flag_payloads",Wm="$feature_flag_request_id",Gm=r=>{
var e={
}
;
for(var[t,i]of Al(r||{
}
))i&&(e[t]=i);
return e}
,Dx=r=>{
var e=r.flags;
return e?(r.featureFlags=Object.fromEntries(Object.keys(e).map((t=>{
var i;
return[t,(i=e[t].variant)!==null&&i!==void 0?i:e[t].enabled]}
))),r.featureFlagPayloads=Object.fromEntries(Object.keys(e).filter((t=>e[t].enabled)).filter((t=>{
var i;
return(i=e[t].metadata)==null?void 0:i.payload}
)).map((t=>{
var i;
return[t,(i=e[t].metadata)==null?void 0:i.payload]}
)))):pr.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"),r}
,Nx=(function(r){
return r.FeatureFlags="feature_flags",r.Recordings="recordings",r}
)({
}
);
class Mx{
constructor(e){
this.ii=!1,this.ei=!1,this.ri=!1,this.si=!1,this.ni=!1,this.oi=!1,this.ai=!1,this._instance=e,this.featureFlagEventHandlers=[]}
li(){
var e=this._instance.config.evaluation_environments;
return e!=null&&e.length?e.filter((t=>{
var i=t&&typeof t=="string"&&t.trim().length>0;
return i||pr.error("Invalid evaluation environment found:",t,"Expected non-empty string"),i}
)):[]}
ui(){
return this.li().length>0}
flags(){
if(this._instance.config.__preview_remote_config)this.oi=!0;
else{
var e=!this.hi&&(this._instance.config.advanced_disable_feature_flags||this._instance.config.advanced_disable_feature_flags_on_first_load);
this.di({
disableFlags:e}
)}
}
get hasLoadedFlags(){
return this.ei}
getFlags(){
return Object.keys(this.getFlagVariants())}
getFlagsWithDetails(){
var e=this._instance.get_property(yf),t=this._instance.get_property(Hi),i=this._instance.get_property(ao);
if(!i&&!t)return e||{
}
;
var o=ot({
}
,e||{
}
),a=[...new Set([...Object.keys(i||{
}
),...Object.keys(t||{
}
)])];
for(var u of a){
var c,f,h=o[u],g=t==null?void 0:t[u],m=Y(g)?(c=h==null?void 0:h.enabled)!==null&&c!==void 0&&c:!!g,y=Y(g)?h.variant:typeof g=="string"?g:void 0,w=i==null?void 0:i[u],E=re({
}
,h,{
enabled:m,variant:m?y??(h==null?void 0:h.variant):void 0}
);
m!==(h==null?void 0:h.enabled)&&(E.original_enabled=h==null?void 0:h.enabled),y!==(h==null?void 0:h.variant)&&(E.original_variant=h==null?void 0:h.variant),w&&(E.metadata=re({
}
,h==null?void 0:h.metadata,{
payload:w,original_payload:h==null||(f=h.metadata)==null?void 0:f.payload}
)),o[u]=E}
return this.ii||(pr.warn(" Overriding feature flag details!",{
flagDetails:e,overriddenPayloads:i,finalDetails:o}
),this.ii=!0),o}
getFlagVariants(){
var e=this._instance.get_property(Ji),t=this._instance.get_property(Hi);
if(!t)return e||{
}
;
for(var i=ot({
}
,e),o=Object.keys(t),a=0;
a<o.length;
a++)i[o[a]]=t[o[a]];
return this.ii||(pr.warn(" Overriding feature flags!",{
enabledFlags:e,overriddenFlags:t,finalFlags:i}
),this.ii=!0),i}
getFlagPayloads(){
var e=this._instance.get_property(Vm),t=this._instance.get_property(ao);
if(!t)return e||{
}
;
for(var i=ot({
}
,e||{
}
),o=Object.keys(t),a=0;
a<o.length;
a++)i[o[a]]=t[o[a]];
return this.ii||(pr.warn(" Overriding feature flag payloads!",{
flagPayloads:e,overriddenPayloads:t,finalPayloads:i}
),this.ii=!0),i}
reloadFeatureFlags(){
this.si||this._instance.config.advanced_disable_feature_flags||this.hi||(this.hi=setTimeout((()=>{
this.di()}
),5))}
vi(){
clearTimeout(this.hi),this.hi=void 0}
ensureFlagsLoaded(){
this.ei||this.ri||this.hi||this.reloadFeatureFlags()}
setAnonymousDistinctId(e){
this.$anon_distinct_id=e}
setReloadingPaused(e){
this.si=e}
di(e){
var t;
if(this.vi(),!this._instance.M())if(this.ri)this.ni=!0;
else{
var i={
token:this._instance.config.token,distinct_id:this._instance.get_distinct_id(),groups:this._instance.getGroups(),$anon_distinct_id:this.$anon_distinct_id,person_properties:re({
}
,((t=this._instance.persistence)==null?void 0:t.get_initial_props())||{
}
,this._instance.get_property(_o)||{
}
),group_properties:this._instance.get_property(Qn)}
;
(e!=null&&e.disableFlags||this._instance.config.advanced_disable_feature_flags)&&(i.disable_flags=!0),this.ui()&&(i.evaluation_environments=this.li());
var o=this._instance.config.__preview_remote_config,a=o?"/flags/?v=2":"/flags/?v=2&config=true",u=this._instance.config.advanced_only_evaluate_survey_feature_flags?"&only_evaluate_survey_feature_flags=true":"",c=this._instance.requestRouter.endpointFor("api",a+u);
o&&(i.timezone=I0()),this.ri=!0,this._instance.ci({
method:"POST",url:c,data:i,compression:this._instance.config.disable_compression?void 0:Vr.Base64,timeout:this._instance.config.feature_flag_request_timeout_ms,callback:f=>{
var h,g,m=!0;
if(f.statusCode===200&&(this.ni||(this.$anon_distinct_id=void 0),m=!1),this.ri=!1,this.oi||(this.oi=!0,this._instance.fi((g=f.json)!==null&&g!==void 0?g:{
}
)),!i.disable_flags||this.ni)if(this.ai=!m,f.json&&(h=f.json.quotaLimited)!=null&&h.includes(Nx.FeatureFlags))pr.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.");
else{
var y;
i.disable_flags||this.receivedFeatureFlags((y=f.json)!==null&&y!==void 0?y:{
}
,m),this.ni&&(this.ni=!1,this.di())}
}
}
)}
}
getFeatureFlag(e,t){
if(t===void 0&&(t={
}
),this.ei||this.getFlags()&&this.getFlags().length>0){
var i=this.getFlagVariants()[e],o=""+i,a=this._instance.get_property(Wm)||void 0,u=this._instance.get_property(Nl)||{
}
;
if((t.send_event||!("send_event"in t))&&(!(e in u)||!u[e].includes(o))){
var c,f,h,g,m,y,w,E,b;
Ve(u[e])?u[e].push(o):u[e]=[o],(c=this._instance.persistence)==null||c.register({
[Nl]:u}
);
var A=this.getFeatureFlagDetails(e),C={
$feature_flag:e,$feature_flag_response:i,$feature_flag_payload:this.getFeatureFlagPayload(e)||null,$feature_flag_request_id:a,$feature_flag_bootstrapped_response:((f=this._instance.config.bootstrap)==null||(f=f.featureFlags)==null?void 0:f[e])||null,$feature_flag_bootstrapped_payload:((h=this._instance.config.bootstrap)==null||(h=h.featureFlagPayloads)==null?void 0:h[e])||null,$used_bootstrap_value:!this.ai}
;
Y(A==null||(g=A.metadata)==null?void 0:g.version)||(C.$feature_flag_version=A.metadata.version);
var P,S=(m=A==null||(y=A.reason)==null?void 0:y.description)!==null&&m!==void 0?m:A==null||(w=A.reason)==null?void 0:w.code;
S&&(C.$feature_flag_reason=S),A!=null&&(E=A.metadata)!=null&&E.id&&(C.$feature_flag_id=A.metadata.id),Y(A==null?void 0:A.original_variant)&&Y(A==null?void 0:A.original_enabled)||(C.$feature_flag_original_response=Y(A.original_variant)?A.original_enabled:A.original_variant),A!=null&&(b=A.metadata)!=null&&b.original_payload&&(C.$feature_flag_original_payload=A==null||(P=A.metadata)==null?void 0:P.original_payload),this._instance.capture("$feature_flag_called",C)}
return i}
pr.warn('getFeatureFlag for key "'+e+`" failed. Feature flags didn't load in time.`)}
getFeatureFlagDetails(e){
return this.getFlagsWithDetails()[e]}
getFeatureFlagPayload(e){
return this.getFlagPayloads()[e]}
getRemoteConfigPayload(e,t){
var i=this._instance.config.token,o={
distinct_id:this._instance.get_distinct_id(),token:i}
;
this.ui()&&(o.evaluation_environments=this.li()),this._instance.ci({
method:"POST",url:this._instance.requestRouter.endpointFor("api","/flags/?v=2&config=true"),data:o,compression:this._instance.config.disable_compression?void 0:Vr.Base64,timeout:this._instance.config.feature_flag_request_timeout_ms,callback:a=>{
var u,c=(u=a.json)==null?void 0:u.featureFlagPayloads;
t((c==null?void 0:c[e])||void 0)}
}
)}
isFeatureEnabled(e,t){
if(t===void 0&&(t={
}
),this.ei||this.getFlags()&&this.getFlags().length>0){
var i=this.getFeatureFlag(e,t);
return Y(i)?void 0:!!i}
pr.warn('isFeatureEnabled for key "'+e+`" failed. Feature flags didn't load in time.`)}
addFeatureFlagsHandler(e){
this.featureFlagEventHandlers.push(e)}
removeFeatureFlagsHandler(e){
this.featureFlagEventHandlers=this.featureFlagEventHandlers.filter((t=>t!==e))}
receivedFeatureFlags(e,t){
if(this._instance.persistence){
this.ei=!0;
var i=this.getFlagVariants(),o=this.getFlagPayloads(),a=this.getFlagsWithDetails();
(function(u,c,f,h,g){
f===void 0&&(f={
}
),h===void 0&&(h={
}
),g===void 0&&(g={
}
);
var m=Dx(u),y=m.flags,w=m.featureFlags,E=m.featureFlagPayloads;
if(w){
var b=u.requestId;
if(Ve(w)){
pr.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
var A={
}
;
if(w)for(var C=0;
C<w.length;
C++)A[w[C]]=!0;
c&&c.register({
[jd]:w,[Ji]:A}
)}
else{
var P=w,S=E,$=y;
u.errorsWhileComputingFlags&&(P=re({
}
,f,P),S=re({
}
,h,S),$=re({
}
,g,$)),c&&c.register(re({
[jd]:Object.keys(Gm(P)),[Ji]:P||{
}
,[Vm]:S||{
}
,[yf]:$||{
}
}
,b?{
[Wm]:b}
:{
}
))}
}
}
)(e,this._instance.persistence,i,o,a),this.pi(t)}
}
override(e,t){
t===void 0&&(t=!1),pr.warn("override is deprecated. Please use overrideFeatureFlags instead."),this.overrideFeatureFlags({
flags:e,suppressWarning:t}
)}
overrideFeatureFlags(e){
if(!this._instance.__loaded||!this._instance.persistence)return pr.uninitializedWarning("posthog.featureFlags.overrideFeatureFlags");
if(e===!1)return this._instance.persistence.unregister(Hi),this._instance.persistence.unregister(ao),void this.pi();
if(e&&typeof e=="object"&&("flags"in e||"payloads"in e)){
var t,i=e;
if(this.ii=!!((t=i.suppressWarning)!==null&&t!==void 0&&t),"flags"in i){
if(i.flags===!1)this._instance.persistence.unregister(Hi);
else if(i.flags)if(Ve(i.flags)){
for(var o={
}
,a=0;
a<i.flags.length;
a++)o[i.flags[a]]=!0;
this._instance.persistence.register({
[Hi]:o}
)}
else this._instance.persistence.register({
[Hi]:i.flags}
)}
return"payloads"in i&&(i.payloads===!1?this._instance.persistence.unregister(ao):i.payloads&&this._instance.persistence.register({
[ao]:i.payloads}
)),void this.pi()}
this.pi()}
onFeatureFlags(e){
if(this.addFeatureFlagsHandler(e),this.ei){
var{
flags:t,flagVariants:i}
=this.gi();
e(t,i)}
return()=>this.removeFeatureFlagsHandler(e)}
updateEarlyAccessFeatureEnrollment(e,t,i){
var o,a=(this._instance.get_property(mo)||[]).find((h=>h.flagKey===e)),u={
["$feature_enrollment/"+e]:t}
,c={
$feature_flag:e,$feature_enrollment:t,$set:u}
;
a&&(c.$early_access_feature_name=a.name),i&&(c.$feature_enrollment_stage=i),this._instance.capture("$feature_enrollment_update",c),this.setPersonPropertiesForFlags(u,!1);
var f=re({
}
,this.getFlagVariants(),{
[e]:t}
);
(o=this._instance.persistence)==null||o.register({
[jd]:Object.keys(Gm(f)),[Ji]:f}
),this.pi()}
getEarlyAccessFeatures(e,t,i){
t===void 0&&(t=!1);
var o=this._instance.get_property(mo),a=i?"&"+i.map((u=>"stage="+u)).join("&"):"";
if(o&&!t)return e(o);
this._instance.ci({
url:this._instance.requestRouter.endpointFor("api","/api/early_access_features/?token="+this._instance.config.token+a),method:"GET",callback:u=>{
var c,f;
if(u.json){
var h=u.json.earlyAccessFeatures;
return(c=this._instance.persistence)==null||c.unregister(mo),(f=this._instance.persistence)==null||f.register({
[mo]:h}
),e(h)}
}
}
)}
gi(){
var e=this.getFlags(),t=this.getFlagVariants();
return{
flags:e.filter((i=>t[i])),flagVariants:Object.keys(t).filter((i=>t[i])).reduce(((i,o)=>(i[o]=t[o],i)),{
}
)}
}
pi(e){
var{
flags:t,flagVariants:i}
=this.gi();
this.featureFlagEventHandlers.forEach((o=>o(t,i,{
errorsLoading:e}
)))}
setPersonPropertiesForFlags(e,t){
t===void 0&&(t=!0);
var i=this._instance.get_property(_o)||{
}
;
this._instance.register({
[_o]:re({
}
,i,e)}
),t&&this._instance.reloadFeatureFlags()}
resetPersonPropertiesForFlags(){
this._instance.unregister(_o)}
setGroupPropertiesForFlags(e,t){
t===void 0&&(t=!0);
var i=this._instance.get_property(Qn)||{
}
;
Object.keys(i).length!==0&&Object.keys(i).forEach((o=>{
i[o]=re({
}
,i[o],e[o]),delete e[o]}
)),this._instance.register({
[Qn]:re({
}
,i,e)}
),t&&this._instance.reloadFeatureFlags()}
resetGroupPropertiesForFlags(e){
if(e){
var t=this._instance.get_property(Qn)||{
}
;
this._instance.register({
[Qn]:re({
}
,t,{
[e]:{
}
}
)}
)}
else this._instance.unregister(Qn)}
reset(){
this.ei=!1,this.ri=!1,this.si=!1,this.ni=!1,this.oi=!1,this.ai=!1,this.$anon_distinct_id=void 0,this.vi(),this.ii=!1}
}
var Fx=["cookie","localstorage","localstorage+cookie","sessionstorage","memory"];
class $d{
constructor(e,t){
this.C=e,this.props={
}
,this.mi=!1,this.yi=(i=>{
var o="";
return i.token&&(o=i.token.replace(/\+/g,"PL").replace(/\//g,"SL").replace(/=/g,"EQ")),i.persistence_name?"ph_"+i.persistence_name:"ph_"+o+"_posthog"}
)(e),this.Y=this.bi(e),this.load(),e.debug&&ee.info("Persistence loaded",e.persistence,re({
}
,this.props)),this.update_config(e,e,t),this.save()}
isDisabled(){
return!!this.wi}
bi(e){
Fx.indexOf(e.persistence.toLowerCase())===-1&&(ee.critical("Unknown persistence type "+e.persistence+";
 falling back to localStorage+cookie"),e.persistence="localStorage+cookie");
var t=e.persistence.toLowerCase();
return t==="localstorage"&&et.H()?et:t==="localstorage+cookie"&&pl.H()?pl:t==="sessionstorage"&&At.H()?At:t==="memory"?YT:t==="cookie"?xr:pl.H()?pl:xr}
properties(){
var e={
}
;
return Ue(this.props,(function(t,i){
if(i===Ji&&Ct(t))for(var o=Object.keys(t),a=0;
a<o.length;
a++)e["$feature/"+o[a]]=t[o[a]];
else c=i,f=!1,(Jr(u=RT)?f:um&&u.indexOf===um?u.indexOf(c)!=-1:(Ue(u,(function(h){
if(f||(f=h===c))return Ll}
)),f))||(e[i]=t);
var u,c,f}
)),e}
load(){
if(!this.wi){
var e=this.Y.W(this.yi);
e&&(this.props=ot({
}
,e))}
}
save(){
this.wi||this.Y.G(this.yi,this.props,this.xi,this.Si,this.Ei,this.C.debug)}
remove(){
this.Y.V(this.yi,!1),this.Y.V(this.yi,!0)}
clear(){
this.remove(),this.props={
}
}
register_once(e,t,i){
if(Ct(e)){
Y(t)&&(t="None"),this.xi=Y(i)?this.$i:i;
var o=!1;
if(Ue(e,((a,u)=>{
this.props.hasOwnProperty(u)&&this.props[u]!==t||(this.props[u]=a,o=!0)}
)),o)return this.save(),!0}
return!1}
register(e,t){
if(Ct(e)){
this.xi=Y(t)?this.$i:t;
var i=!1;
if(Ue(e,((o,a)=>{
e.hasOwnProperty(a)&&this.props[a]!==o&&(this.props[a]=o,i=!0)}
)),i)return this.save(),!0}
return!1}
unregister(e){
e in this.props&&(delete this.props[e],this.save())}
update_campaign_params(){
if(!this.mi){
var e=T0(this.C.custom_campaign_params,this.C.mask_personal_data_properties,this.C.custom_personal_data_properties);
Ki(nh(e))||this.register(e),this.mi=!0}
}
update_search_keyword(){
var e;
this.register((e=X==null?void 0:X.referrer)?C0(e):{
}
)}
update_referrer_info(){
var e;
this.register_once({
$referrer:P0(),$referring_domain:X!=null&&X.referrer&&((e=Bl(X.referrer))==null?void 0:e.host)||"$direct"}
,void 0)}
set_initial_person_info(){
this.props[Ef]||this.props[kf]||this.register_once({
[Ml]:O0(this.C.mask_personal_data_properties,this.C.custom_personal_data_properties)}
,void 0)}
get_initial_props(){
var e={
}
;
Ue([kf,Ef],(u=>{
var c=this.props[u];
c&&Ue(c,(function(f,h){
e["$initial_"+hf(h)]=f}
))}
));
var t,i,o=this.props[Ml];
if(o){
var a=(t=R0(o),i={
}
,Ue(t,(function(u,c){
i["$initial_"+hf(c)]=u}
)),i);
ot(e,a)}
return e}
safe_merge(e){
return Ue(this.props,(function(t,i){
i in e||(e[i]=t)}
)),e}
update_config(e,t,i){
if(this.$i=this.xi=e.cookie_expiration,this.set_disabled(e.disable_persistence||!!i),this.set_cross_subdomain(e.cross_subdomain_cookie),this.set_secure(e.secure_cookie),e.persistence!==t.persistence){
var o=this.bi(e),a=this.props;
this.clear(),this.Y=o,this.props=a,this.save()}
}
set_disabled(e){
this.wi=e,this.wi?this.remove():this.save()}
set_cross_subdomain(e){
e!==this.Si&&(this.Si=e,this.remove(),this.save())}
set_secure(e){
e!==this.Ei&&(this.Ei=e,this.remove(),this.save())}
set_event_timer(e,t){
var i=this.props[vo]||{
}
;
i[e]=t,this.props[vo]=i,this.save()}
remove_event_timer(e){
var t=(this.props[vo]||{
}
)[e];
return Y(t)||(delete this.props[vo][e],this.save()),t}
get_property(e){
return this.props[e]}
set_property(e,t){
this.props[e]=t,this.save()}
}
(function(r){
return r.Button="button",r.Tab="tab",r.Selector="selector",r}
)({
}
);
(function(r){
return r.TopLeft="top_left",r.TopRight="top_right",r.TopCenter="top_center",r.MiddleLeft="middle_left",r.MiddleRight="middle_right",r.MiddleCenter="middle_center",r.Left="left",r.Center="center",r.Right="right",r.NextToTrigger="next_to_trigger",r}
)({
}
);
var Ld=(function(r){
return r.Popover="popover",r.API="api",r.Widget="widget",r.ExternalSurvey="external_survey",r}
)({
}
);
(function(r){
return r.Open="open",r.MultipleChoice="multiple_choice",r.SingleChoice="single_choice",r.Rating="rating",r.Link="link",r}
)({
}
);
(function(r){
return r.NextQuestion="next_question",r.End="end",r.ResponseBased="response_based",r.SpecificQuestion="specific_question",r}
)({
}
);
(function(r){
return r.Once="once",r.Recurring="recurring",r.Always="always",r}
)({
}
);
var El=(function(r){
return r.SHOWN="survey shown",r.DISMISSED="survey dismissed",r.SENT="survey sent",r}
)({
}
),Km=(function(r){
return r.SURVEY_ID="$survey_id",r.SURVEY_NAME="$survey_name",r.SURVEY_RESPONSE="$survey_response",r.SURVEY_ITERATION="$survey_iteration",r.SURVEY_ITERATION_START_DATE="$survey_iteration_start_date",r.SURVEY_PARTIALLY_COMPLETED="$survey_partially_completed",r.SURVEY_SUBMISSION_ID="$survey_submission_id",r.SURVEY_QUESTIONS="$survey_questions",r.SURVEY_COMPLETED="$survey_completed",r}
)({
}
),F0=(function(r){
return r.Popover="popover",r.Inline="inline",r}
)({
}
);
class hh{
constructor(){
this.ki={
}
,this.ki={
}
}
on(e,t){
return this.ki[e]||(this.ki[e]=[]),this.ki[e].push(t),()=>{
this.ki[e]=this.ki[e].filter((i=>i!==t))}
}
emit(e,t){
for(var i of this.ki[e]||[])i(t);
for(var o of this.ki["*"]||[])o(e,t)}
}
class ti{
constructor(e){
this.Pi=new hh,this.Ti=(t,i)=>this.Ri(t,i)&&this.Ii(t,i)&&this.Ci(t,i),this.Ri=(t,i)=>i==null||!i.event||(t==null?void 0:t.event)===(i==null?void 0:i.event),this._instance=e,this.Oi=new Set,this.Fi=new Set}
init(){
var e;
if(!Y((e=this._instance)==null?void 0:e.Mi)){
var t;
(t=this._instance)==null||t.Mi(((i,o)=>{
this.on(i,o)}
))}
}
register(e){
var t,i;
if(!Y((t=this._instance)==null?void 0:t.Mi)&&(e.forEach((u=>{
var c,f;
(c=this.Fi)==null||c.add(u),(f=u.steps)==null||f.forEach((h=>{
var g;
(g=this.Oi)==null||g.add((h==null?void 0:h.event)||"")}
))}
)),(i=this._instance)!=null&&i.autocapture)){
var o,a=new Set;
e.forEach((u=>{
var c;
(c=u.steps)==null||c.forEach((f=>{
f!=null&&f.selector&&a.add(f==null?void 0:f.selector)}
))}
)),(o=this._instance)==null||o.autocapture.setElementSelectors(a)}
}
on(e,t){
var i;
t!=null&&e.length!=0&&(this.Oi.has(e)||this.Oi.has(t==null?void 0:t.event))&&this.Fi&&((i=this.Fi)==null?void 0:i.size)>0&&this.Fi.forEach((o=>{
this.Ai(t,o)&&this.Pi.emit("actionCaptured",o.name)}
))}
Di(e){
this.onAction("actionCaptured",(t=>e(t)))}
Ai(e,t){
if((t==null?void 0:t.steps)==null)return!1;
for(var i of t.steps)if(this.Ti(e,i))return!0;
return!1}
onAction(e,t){
return this.Pi.on(e,t)}
Ii(e,t){
if(t!=null&&t.url){
var i,o=e==null||(i=e.properties)==null?void 0:i.$current_url;
if(!o||typeof o!="string"||!ti.ji(o,t==null?void 0:t.url,(t==null?void 0:t.url_matching)||"contains"))return!1}
return!0}
static ji(e,t,i){
switch(i){
case"regex":return!!D&&os(e,t);
case"exact":return t===e;
case"contains":var o=ti.Li(t).replace(/_/g,".").replace(/%/g,".*");
return os(e,o);
default:return!1}
}
static Li(e){
return e.replace(/[|\\{
}
()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}
Ci(e,t){
if((t!=null&&t.href||t!=null&&t.tag_name||t!=null&&t.text)&&!this.Ni(e).some((a=>!(t!=null&&t.href&&!ti.ji(a.href||"",t==null?void 0:t.href,(t==null?void 0:t.href_matching)||"exact"))&&(t==null||!t.tag_name||a.tag_name===(t==null?void 0:t.tag_name))&&!(t!=null&&t.text&&!ti.ji(a.text||"",t==null?void 0:t.text,(t==null?void 0:t.text_matching)||"exact")&&!ti.ji(a.$el_text||"",t==null?void 0:t.text,(t==null?void 0:t.text_matching)||"exact")))))return!1;
if(t!=null&&t.selector){
var i,o=e==null||(i=e.properties)==null?void 0:i.$element_selectors;
if(!o||!o.includes(t==null?void 0:t.selector))return!1}
return!0}
Ni(e){
return(e==null?void 0:e.properties.$elements)==null?[]:e==null?void 0:e.properties.$elements}
}
var Le=mt("[Surveys]"),If="seenSurvey_",Ux=(r,e)=>{
var t="$survey_"+e+"/"+r.id;
return r.current_iteration&&r.current_iteration>0&&(t="$survey_"+e+"/"+r.id+"/"+r.current_iteration),t}
,Jm=r=>{
var e=""+If+r.id;
return r.current_iteration&&r.current_iteration>0&&(e=""+If+r.id+"_"+r.current_iteration),e}
,Bx=[Ld.Popover,Ld.Widget,Ld.API],zx={
ignoreConditions:!1,ignoreDelay:!1,displayType:F0.Popover}
;
class Hx{
constructor(e){
this._instance=e,this.Ui=new Map,this.zi=new Map}
register(e){
var t;
Y((t=this._instance)==null?void 0:t.Mi)||(this.Hi(e),this.Bi(e))}
Bi(e){
var t=e.filter((i=>{
var o,a;
return((o=i.conditions)==null?void 0:o.actions)&&((a=i.conditions)==null||(a=a.actions)==null||(a=a.values)==null?void 0:a.length)>0}
));
t.length!==0&&(this.qi==null&&(this.qi=new ti(this._instance),this.qi.init(),this.qi.Di((i=>{
this.onAction(i)}
))),t.forEach((i=>{
var o,a,u,c,f;
i.conditions&&(o=i.conditions)!=null&&o.actions&&(a=i.conditions)!=null&&(a=a.actions)!=null&&a.values&&((u=i.conditions)==null||(u=u.actions)==null||(u=u.values)==null?void 0:u.length)>0&&((c=this.qi)==null||c.register(i.conditions.actions.values),(f=i.conditions)==null||(f=f.actions)==null||(f=f.values)==null||f.forEach((h=>{
if(h&&h.name){
var g=this.zi.get(h.name);
g&&g.push(i.id),this.zi.set(h.name,g||[i.id])}
}
)))}
)))}
Hi(e){
var t;
e.filter((i=>{
var o,a;
return((o=i.conditions)==null?void 0:o.events)&&((a=i.conditions)==null||(a=a.events)==null||(a=a.values)==null?void 0:a.length)>0}
)).length!==0&&((t=this._instance)==null||t.Mi(((i,o)=>{
this.onEvent(i,o)}
)),e.forEach((i=>{
var o;
(o=i.conditions)==null||(o=o.events)==null||(o=o.values)==null||o.forEach((a=>{
if(a&&a.name){
var u=this.Ui.get(a.name);
u&&u.push(i.id),this.Ui.set(a.name,u||[i.id])}
}
))}
)))}
onEvent(e,t){
var i,o,a=((i=this._instance)==null||(i=i.persistence)==null?void 0:i.props[hl])||[];
if(El.SHOWN===e&&t&&a.length>0){
var u;
Le.info("survey event matched, removing survey from activated surveys",{
event:e,eventPayload:t,existingActivatedSurveys:a}
);
var c=t==null||(u=t.properties)==null?void 0:u.$survey_id;
if(c){
var f=a.indexOf(c);
f>=0&&(a.splice(f,1),this.Wi(a))}
}
else if(this.Ui.has(e)){
Le.info("survey event name matched",{
event:e,eventPayload:t,surveys:this.Ui.get(e)}
);
var h=[];
(o=this._instance)==null||o.getSurveys((m=>{
h=m.filter((y=>{
var w;
return(w=this.Ui.get(e))==null?void 0:w.includes(y.id)}
))}
));
var g=h.filter((m=>{
var y,w=(y=m.conditions)==null||(y=y.events)==null||(y=y.values)==null?void 0:y.find((E=>E.name===e));
return!!w&&(!w.propertyFilters||Object.entries(w.propertyFilters).every((E=>{
var b,[A,C]=E,P=t==null||(b=t.properties)==null?void 0:b[A];
if(Y(P)||Jr(P))return!1;
var S=[String(P)],$=M0[C.operator];
return $?$(C.values,S):(Le.warn("Unknown property comparison operator: "+C.operator),!1)}
)))}
));
this.Wi(a.concat(g.map((m=>m.id))||[]))}
}
onAction(e){
var t,i=((t=this._instance)==null||(t=t.persistence)==null?void 0:t.props[hl])||[];
this.zi.has(e)&&this.Wi(i.concat(this.zi.get(e)||[]))}
Wi(e){
var t;
Le.info("updating activated surveys",{
activatedSurveys:e}
),(t=this._instance)==null||(t=t.persistence)==null||t.register({
[hl]:[...new Set(e)]}
)}
getSurveys(){
var e,t=(e=this._instance)==null||(e=e.persistence)==null?void 0:e.props[hl];
return t||[]}
getEventToSurveys(){
return this.Ui}
Gi(){
return this.qi}
}
class qx{
constructor(e){
this.Vi=void 0,this._surveyManager=null,this.Ji=!1,this.Ki=!1,this.Yi=[],this._instance=e,this._surveyEventReceiver=null}
onRemoteConfig(e){
if(!this._instance.config.disable_surveys){
var t=e.surveys;
if(qe(t))return Le.warn("Flags not loaded yet. Not loading surveys.");
var i=Ve(t);
this.Vi=i?t.length>0:t,Le.info("flags response received, isSurveysEnabled: "+this.Vi),this.loadIfEnabled()}
}
reset(){
localStorage.removeItem("lastSeenSurveyDate");
for(var e=[],t=0;
t<localStorage.length;
t++){
var i=localStorage.key(t);
(i!=null&&i.startsWith(If)||i!=null&&i.startsWith("inProgressSurvey_"))&&e.push(i)}
e.forEach((o=>localStorage.removeItem(o)))}
loadIfEnabled(){
if(!this._surveyManager)if(this.Ki)Le.info("Already initializing surveys, skipping...");
else if(this._instance.config.disable_surveys)Le.info("Disabled. Not loading surveys.");
else if(this._instance.config.cookieless_mode&&this._instance.consent.isOptedOut())Le.info("Not loading surveys in cookieless mode without consent.");
else{
var e=ge==null?void 0:ge.__PosthogExtensions__;
if(e){
if(!Y(this.Vi)||this._instance.config.advanced_enable_surveys){
var t=this.Vi||this._instance.config.advanced_enable_surveys;
this.Ki=!0;
try{
var i=e.generateSurveys;
if(i)return void this.Xi(i,t);
var o=e.loadExternalDependency;
if(!o)return void this.Qi("PostHog loadExternalDependency extension not found.");
o(this._instance,"surveys",(a=>{
a||!e.generateSurveys?this.Qi("Could not load surveys script",a):this.Xi(e.generateSurveys,t)}
))}
catch(a){
throw this.Qi("Error initializing surveys",a),a}
finally{
this.Ki=!1}
}
}
else Le.error("PostHog Extensions not found.")}
}
Xi(e,t){
this._surveyManager=e(this._instance,t),this._surveyEventReceiver=new Hx(this._instance),Le.info("Surveys loaded successfully"),this.Zi({
isLoaded:!0}
)}
Qi(e,t){
Le.error(e,t),this.Zi({
isLoaded:!1,error:e}
)}
onSurveysLoaded(e){
return this.Yi.push(e),this._surveyManager&&this.Zi({
isLoaded:!0}
),()=>{
this.Yi=this.Yi.filter((t=>t!==e))}
}
getSurveys(e,t){
if(t===void 0&&(t=!1),this._instance.config.disable_surveys)return Le.info("Disabled. Not loading surveys."),e([]);
var i=this._instance.get_property(wf);
if(i&&!t)return e(i,{
isLoaded:!0}
);
if(this.Ji)return e([],{
isLoaded:!1,error:"Surveys are already being loaded"}
);
try{
this.Ji=!0,this._instance.ci({
url:this._instance.requestRouter.endpointFor("api","/api/surveys/?token="+this._instance.config.token),method:"GET",timeout:this._instance.config.surveys_request_timeout_ms,callback:o=>{
var a;
this.Ji=!1;
var u=o.statusCode;
if(u!==200||!o.json){
var c="Surveys API could not be loaded, status: "+u;
return Le.error(c),e([],{
isLoaded:!1,error:c}
)}
var f,h=o.json.surveys||[],g=h.filter((m=>(function(y){
return!(!y.start_date||y.end_date)}
)(m)&&((function(y){
var w;
return!((w=y.conditions)==null||(w=w.events)==null||(w=w.values)==null||!w.length)}
)(m)||(function(y){
var w;
return!((w=y.conditions)==null||(w=w.actions)==null||(w=w.values)==null||!w.length)}
)(m))));
return g.length>0&&((f=this._surveyEventReceiver)==null||f.register(g)),(a=this._instance.persistence)==null||a.register({
[wf]:h}
),e(h,{
isLoaded:!0}
)}
}
)}
catch(o){
throw this.Ji=!1,o}
}
Zi(e){
for(var t of this.Yi)try{
if(!e.isLoaded)return t([],e);
this.getSurveys(t)}
catch(i){
Le.error("Error in survey callback",i)}
}
getActiveMatchingSurveys(e,t){
if(t===void 0&&(t=!1),!qe(this._surveyManager))return this._surveyManager.getActiveMatchingSurveys(e,t);
Le.warn("init was not called")}
te(e){
var t=null;
return this.getSurveys((i=>{
var o;
t=(o=i.find((a=>a.id===e)))!==null&&o!==void 0?o:null}
)),t}
ie(e){
if(qe(this._surveyManager))return{
eligible:!1,reason:"SDK is not enabled or survey functionality is not yet loaded"}
;
var t=typeof e=="string"?this.te(e):e;
return t?this._surveyManager.checkSurveyEligibility(t):{
eligible:!1,reason:"Survey not found"}
}
canRenderSurvey(e){
if(qe(this._surveyManager))return Le.warn("init was not called"),{
visible:!1,disabledReason:"SDK is not enabled or survey functionality is not yet loaded"}
;
var t=this.ie(e);
return{
visible:t.eligible,disabledReason:t.reason}
}
canRenderSurveyAsync(e,t){
return qe(this._surveyManager)?(Le.warn("init was not called"),Promise.resolve({
visible:!1,disabledReason:"SDK is not enabled or survey functionality is not yet loaded"}
)):new Promise((i=>{
this.getSurveys((o=>{
var a,u=(a=o.find((f=>f.id===e)))!==null&&a!==void 0?a:null;
if(u){
var c=this.ie(u);
i({
visible:c.eligible,disabledReason:c.reason}
)}
else i({
visible:!1,disabledReason:"Survey not found"}
)}
),t)}
))}
renderSurvey(e,t){
var i;
if(qe(this._surveyManager))Le.warn("init was not called");
else{
var o=typeof e=="string"?this.te(e):e;
if(o!=null&&o.id)if(Bx.includes(o.type)){
var a=X==null?void 0:X.querySelector(t);
if(a)return(i=o.appearance)!=null&&i.surveyPopupDelaySeconds?(Le.info("Rendering survey "+o.id+" with delay of "+o.appearance.surveyPopupDelaySeconds+" seconds"),void setTimeout((()=>{
var u,c;
Le.info("Rendering survey "+o.id+" with delay of "+((u=o.appearance)==null?void 0:u.surveyPopupDelaySeconds)+" seconds"),(c=this._surveyManager)==null||c.renderSurvey(o,a),Le.info("Survey "+o.id+" rendered")}
),1e3*o.appearance.surveyPopupDelaySeconds)):void this._surveyManager.renderSurvey(o,a);
Le.warn("Survey element not found")}
else Le.warn("Surveys of type "+o.type+" cannot be rendered in the app");
else Le.warn("Survey not found")}
}
displaySurvey(e,t){
var i;
if(qe(this._surveyManager))Le.warn("init was not called");
else{
var o=this.te(e);
if(o){
var a=o;
if((i=o.appearance)!=null&&i.surveyPopupDelaySeconds&&t.ignoreDelay&&(a=re({
}
,o,{
appearance:re({
}
,o.appearance,{
surveyPopupDelaySeconds:0}
)}
)),t.ignoreConditions===!1){
var u=this.canRenderSurvey(o);
if(!u.visible)return void Le.warn("Survey is not eligible to be displayed: ",u.disabledReason)}
t.displayType!==F0.Inline?this._surveyManager.handlePopoverSurvey(a):this.renderSurvey(a,t.selector)}
else Le.warn("Survey not found")}
}
}
var Ym=mt("[RateLimiter]");
class Vx{
constructor(e){
var t,i;
this.serverLimits={
}
,this.lastEventRateLimited=!1,this.checkForLimiting=o=>{
var a=o.text;
if(a&&a.length)try{
(JSON.parse(a).quota_limited||[]).forEach((u=>{
Ym.info((u||"events")+" is quota limited."),this.serverLimits[u]=new Date().getTime()+6e4}
))}
catch(u){
return void Ym.warn('could not rate limit - continuing. Error: "'+(u==null?void 0:u.message)+'"',{
text:a}
)}
}
,this.instance=e,this.captureEventsPerSecond=((t=e.config.rate_limiting)==null?void 0:t.events_per_second)||10,this.captureEventsBurstLimit=Math.max(((i=e.config.rate_limiting)==null?void 0:i.events_burst_limit)||10*this.captureEventsPerSecond,this.captureEventsPerSecond),this.lastEventRateLimited=this.clientRateLimitContext(!0).isRateLimited}
clientRateLimitContext(e){
var t,i,o;
e===void 0&&(e=!1);
var a=new Date().getTime(),u=(t=(i=this.instance.persistence)==null?void 0:i.get_property(bf))!==null&&t!==void 0?t:{
tokens:this.captureEventsBurstLimit,last:a}
;
u.tokens+=(a-u.last)/1e3*this.captureEventsPerSecond,u.last=a,u.tokens>this.captureEventsBurstLimit&&(u.tokens=this.captureEventsBurstLimit);
var c=u.tokens<1;
return c||e||(u.tokens=Math.max(0,u.tokens-1)),!c||this.lastEventRateLimited||e||this.instance.capture("$$client_ingestion_warning",{
$$client_ingestion_warning_message:"posthog-js client rate limited. Config is set to "+this.captureEventsPerSecond+" events per second and "+this.captureEventsBurstLimit+" events burst limit."}
,{
skip_client_rate_limiting:!0}
),this.lastEventRateLimited=c,(o=this.instance.persistence)==null||o.set_property(bf,u),{
isRateLimited:c,remainingTokens:u.tokens}
}
isServerRateLimited(e){
var t=this.serverLimits[e||"events"]||!1;
return t!==!1&&new Date().getTime()<t}
}
var Jn=mt("[RemoteConfig]");
class Wx{
constructor(e){
this._instance=e}
get remoteConfig(){
var e;
return(e=ge._POSTHOG_REMOTE_CONFIG)==null||(e=e[this._instance.config.token])==null?void 0:e.config}
ee(e){
var t,i;
(t=ge.__PosthogExtensions__)!=null&&t.loadExternalDependency?(i=ge.__PosthogExtensions__)==null||i.loadExternalDependency==null||i.loadExternalDependency(this._instance,"remote-config",(()=>e(this.remoteConfig))):(Jn.error("PostHog Extensions not found. Cannot load remote config."),e())}
re(e){
this._instance.ci({
method:"GET",url:this._instance.requestRouter.endpointFor("assets","/array/"+this._instance.config.token+"/config"),callback:t=>{
e(t.json)}
}
)}
load(){
try{
if(this.remoteConfig)return Jn.info("Using preloaded remote config",this.remoteConfig),void this.fi(this.remoteConfig);
if(this._instance.M())return void Jn.warn("Remote config is disabled. Falling back to local config.");
this.ee((e=>{
if(!e)return Jn.info("No config found after loading remote JS config. Falling back to JSON."),void this.re((t=>{
this.fi(t)}
));
this.fi(e)}
))}
catch(e){
Jn.error("Error loading remote config",e)}
}
fi(e){
e?this._instance.config.__preview_remote_config?(this._instance.fi(e),e.hasFeatureFlags!==!1&&this._instance.featureFlags.ensureFlagsLoaded()):Jn.info("__preview_remote_config is disabled. Logging config instead",e):Jn.error("Failed to fetch remote config from PostHog.")}
}
var jf=3e3;
class Gx{
constructor(e,t){
this.se=!0,this.ne=[],this.oe=Sr((t==null?void 0:t.flush_interval_ms)||jf,250,5e3,ee.createLogger("flush interval"),jf),this.ae=e}
enqueue(e){
this.ne.push(e),this.le||this.ue()}
unload(){
this.he();
var e=this.ne.length>0?this.de():{
}
,t=Object.values(e);
[...t.filter((i=>i.url.indexOf("/e")===0)),...t.filter((i=>i.url.indexOf("/e")!==0))].map((i=>{
this.ae(re({
}
,i,{
transport:"sendBeacon"}
))}
))}
enable(){
this.se=!1,this.ue()}
ue(){
var e=this;
this.se||(this.le=setTimeout((()=>{
if(this.he(),this.ne.length>0){
var t=this.de(),i=function(){
var a=t[o],u=new Date().getTime();
a.data&&Ve(a.data)&&Ue(a.data,(c=>{
c.offset=Math.abs(c.timestamp-u),delete c.timestamp}
)),e.ae(a)}
;
for(var o in t)i()}
}
),this.oe))}
he(){
clearTimeout(this.le),this.le=void 0}
de(){
var e={
}
;
return Ue(this.ne,(t=>{
var i,o=t,a=(o?o.batchKey:null)||o.url;
Y(e[a])&&(e[a]=re({
}
,o,{
data:[]}
)),(i=e[a].data)==null||i.push(o.data)}
)),this.ne=[],e}
}
var Kx=["retriesPerformedSoFar"];
class Jx{
constructor(e){
this.ve=!1,this.ce=3e3,this.ne=[],this._instance=e,this.ne=[],this.fe=!0,!Y(D)&&"onLine"in D.navigator&&(this.fe=D.navigator.onLine,this.pe=()=>{
this.fe=!0,this.Dt()}
,this.ge=()=>{
this.fe=!1}
,ut(D,"online",this.pe),ut(D,"offline",this.ge))}
get length(){
return this.ne.length}
retriableRequest(e){
var{
retriesPerformedSoFar:t}
=e,i=Ly(e,Kx);
Cr(t)&&t>0&&(i.url=Gl(i.url,{
retry_count:t}
)),this._instance.ci(re({
}
,i,{
callback:o=>{
o.statusCode!==200&&(o.statusCode<400||o.statusCode>=500)&&(t??0)<10?this._e(re({
retriesPerformedSoFar:t}
,i)):i.callback==null||i.callback(o)}
}
))}
_e(e){
var t=e.retriesPerformedSoFar||0;
e.retriesPerformedSoFar=t+1;
var i=(function(u){
var c=3e3*Math.pow(2,u),f=c/2,h=Math.min(18e5,c),g=(Math.random()-.5)*(h-f);
return Math.ceil(h+g)}
)(t),o=Date.now()+i;
this.ne.push({
retryAt:o,requestOptions:e}
);
var a="Enqueued failed request for retry in "+i;
navigator.onLine||(a+=" (Browser is offline)"),ee.warn(a),this.ve||(this.ve=!0,this.me())}
me(){
if(this.ye&&clearTimeout(this.ye),this.ne.length===0)return this.ve=!1,void(this.ye=void 0);
this.ye=setTimeout((()=>{
this.fe&&this.ne.length>0&&this.Dt(),this.me()}
),this.ce)}
Dt(){
var e=Date.now(),t=[],i=this.ne.filter((a=>a.retryAt<e||(t.push(a),!1)));
if(this.ne=t,i.length>0)for(var{
requestOptions:o}
of i)this.retriableRequest(o)}
unload(){
for(var{
requestOptions:e}
of(this.ye&&(clearTimeout(this.ye),this.ye=void 0),this.ve=!1,Y(D)||(this.pe&&(D.removeEventListener("online",this.pe),this.pe=void 0),this.ge&&(D.removeEventListener("offline",this.ge),this.ge=void 0)),this.ne))try{
this._instance.ci(re({
}
,e,{
transport:"sendBeacon"}
))}
catch(t){
ee.error(t)}
this.ne=[]}
}
class Yx{
constructor(e){
this.be=()=>{
var t,i,o,a;
this.we||(this.we={
}
);
var u=this.scrollElement(),c=this.scrollY(),f=u?Math.max(0,u.scrollHeight-u.clientHeight):0,h=c+((u==null?void 0:u.clientHeight)||0),g=(u==null?void 0:u.scrollHeight)||0;
this.we.lastScrollY=Math.ceil(c),this.we.maxScrollY=Math.max(c,(t=this.we.maxScrollY)!==null&&t!==void 0?t:0),this.we.maxScrollHeight=Math.max(f,(i=this.we.maxScrollHeight)!==null&&i!==void 0?i:0),this.we.lastContentY=h,this.we.maxContentY=Math.max(h,(o=this.we.maxContentY)!==null&&o!==void 0?o:0),this.we.maxContentHeight=Math.max(g,(a=this.we.maxContentHeight)!==null&&a!==void 0?a:0)}
,this._instance=e}
getContext(){
return this.we}
resetContext(){
var e=this.we;
return setTimeout(this.be,0),e}
startMeasuringScrollPosition(){
ut(D,"scroll",this.be,{
capture:!0}
),ut(D,"scrollend",this.be,{
capture:!0}
),ut(D,"resize",this.be)}
scrollElement(){
if(!this._instance.config.scroll_root_selector)return D==null?void 0:D.document.documentElement;
var e=Ve(this._instance.config.scroll_root_selector)?this._instance.config.scroll_root_selector:[this._instance.config.scroll_root_selector];
for(var t of e){
var i=D==null?void 0:D.document.querySelector(t);
if(i)return i}
}
scrollY(){
if(this._instance.config.scroll_root_selector){
var e=this.scrollElement();
return e&&e.scrollTop||0}
return D&&(D.scrollY||D.pageYOffset||D.document.documentElement.scrollTop)||0}
scrollX(){
if(this._instance.config.scroll_root_selector){
var e=this.scrollElement();
return e&&e.scrollLeft||0}
return D&&(D.scrollX||D.pageXOffset||D.document.documentElement.scrollLeft)||0}
}
var Qx=r=>O0(r==null?void 0:r.config.mask_personal_data_properties,r==null?void 0:r.config.custom_personal_data_properties);
class Qm{
constructor(e,t,i,o){
this.xe=a=>{
var u=this.Se();
if(!u||u.sessionId!==a){
var c={
sessionId:a,props:this.Ee(this._instance)}
;
this.$e.register({
[Af]:c}
)}
}
,this._instance=e,this.ke=t,this.$e=i,this.Ee=o||Qx,this.ke.onSessionId(this.xe)}
Se(){
return this.$e.props[Af]}
getSetOnceProps(){
var e,t=(e=this.Se())==null?void 0:e.props;
return t?"r"in t?R0(t):{
$referring_domain:t.referringDomain,$pathname:t.initialPathName,utm_source:t.utm_source,utm_campaign:t.utm_campaign,utm_medium:t.utm_medium,utm_content:t.utm_content,utm_term:t.utm_term}
:{
}
}
getSessionProps(){
var e={
}
;
return Ue(nh(this.getSetOnceProps()),((t,i)=>{
i==="$current_url"&&(i="url"),e["$session_entry_"+hf(i)]=t}
)),e}
}
var Dd=mt("[SessionId]");
class Xm{
on(e,t){
return this.Pe.on(e,t)}
constructor(e,t,i){
var o;
if(this.Te=[],this.Re=void 0,this.Pe=new hh,this.Ie=(g,m)=>Math.abs(g-m)>this.sessionTimeoutMs,!e.persistence)throw new Error("SessionIdManager requires a PostHogPersistence instance");
if(e.config.cookieless_mode==="always")throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
this.C=e.config,this.$e=e.persistence,this.Ce=void 0,this.Oe=void 0,this._sessionStartTimestamp=null,this._sessionActivityTimestamp=null,this.Fe=t||En,this.Me=i||En;
var a=this.C.persistence_name||this.C.token,u=this.C.session_idle_timeout_seconds||1800;
if(this._sessionTimeoutMs=1e3*Sr(u,60,36e3,Dd.createLogger("session_idle_timeout_seconds"),1800),e.register({
$configured_session_timeout_ms:this._sessionTimeoutMs}
),this.Ae(),this.De="ph_"+a+"_window_id",this.je="ph_"+a+"_primary_window_exists",this.Le()){
var c=At.W(this.De),f=At.W(this.je);
c&&!f?this.Ce=c:At.V(this.De),At.G(this.je,!0)}
if((o=this.C.bootstrap)!=null&&o.sessionID)try{
var h=(g=>{
var m=g.replace(/-/g,"");
if(m.length!==32)throw new Error("Not a valid UUID");
if(m[12]!=="7")throw new Error("Not a UUIDv7");
return parseInt(m.substring(0,12),16)}
)(this.C.bootstrap.sessionID);
this.Ne(this.C.bootstrap.sessionID,new Date().getTime(),h)}
catch(g){
Dd.error("Invalid sessionID in bootstrap",g)}
this.Ue()}
get sessionTimeoutMs(){
return this._sessionTimeoutMs}
onSessionId(e){
return Y(this.Te)&&(this.Te=[]),this.Te.push(e),this.Oe&&e(this.Oe,this.Ce),()=>{
this.Te=this.Te.filter((t=>t!==e))}
}
Le(){
return this.C.persistence!=="memory"&&!this.$e.wi&&At.H()}
ze(e){
e!==this.Ce&&(this.Ce=e,this.Le()&&At.G(this.De,e))}
He(){
return this.Ce?this.Ce:this.Le()?At.W(this.De):null}
Ne(e,t,i){
e===this.Oe&&t===this._sessionActivityTimestamp&&i===this._sessionStartTimestamp||(this._sessionStartTimestamp=i,this._sessionActivityTimestamp=t,this.Oe=e,this.$e.register({
[Dl]:[t,e,i]}
))}
Be(){
if(this.Oe&&this._sessionActivityTimestamp&&this._sessionStartTimestamp)return[this._sessionActivityTimestamp,this.Oe,this._sessionStartTimestamp];
var e=this.$e.props[Dl];
return Ve(e)&&e.length===2&&e.push(e[0]),e||[0,null,0]}
resetSessionId(){
this.Ne(null,null,null)}
destroy(){
clearTimeout(this.qe),this.qe=void 0,this.Re&&D&&(D.removeEventListener("beforeunload",this.Re,{
capture:!1}
),this.Re=void 0),this.Te=[]}
Ue(){
this.Re=()=>{
this.Le()&&At.V(this.je)}
,ut(D,"beforeunload",this.Re,{
capture:!1}
)}
checkAndGetSessionAndWindowId(e,t){
if(e===void 0&&(e=!1),t===void 0&&(t=null),this.C.cookieless_mode==="always")throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
var i=t||new Date().getTime(),[o,a,u]=this.Be(),c=this.He(),f=Cr(u)&&u>0&&Math.abs(i-u)>864e5,h=!1,g=!a,m=!e&&this.Ie(i,o);
g||m||f?(a=this.Fe(),c=this.Me(),Dd.info("new session ID generated",{
sessionId:a,windowId:c,changeReason:{
noSessionId:g,activityTimeout:m,sessionPastMaximumLength:f}
}
),u=i,h=!0):c||(c=this.Me(),h=!0);
var y=o===0||!e||f?i:o,w=u===0?new Date().getTime():u;
return this.ze(c),this.Ne(a,y,w),e||this.Ae(),h&&this.Te.forEach((E=>E(a,c,h?{
noSessionId:g,activityTimeout:m,sessionPastMaximumLength:f}
:void 0))),{
sessionId:a,windowId:c,sessionStartTimestamp:w,changeReason:h?{
noSessionId:g,activityTimeout:m,sessionPastMaximumLength:f}
:void 0,lastActivityTimestamp:o}
}
Ae(){
clearTimeout(this.qe),this.qe=setTimeout((()=>{
var[e]=this.Be();
if(this.Ie(new Date().getTime(),e)){
var t=this.Oe;
this.resetSessionId(),this.Pe.emit("forcedIdleReset",{
idleSessionId:t}
)}
}
),1.1*this.sessionTimeoutMs)}
}
var Xx=["$set_once","$set"],yn=mt("[SiteApps]");
class Zx{
constructor(e){
this._instance=e,this.We=[],this.apps={
}
}
get isEnabled(){
return!!this._instance.config.opt_in_site_apps}
Ge(e,t){
if(t){
var i=this.globalsForEvent(t);
this.We.push(i),this.We.length>1e3&&(this.We=this.We.slice(10))}
}
get siteAppLoaders(){
var e;
return(e=ge._POSTHOG_REMOTE_CONFIG)==null||(e=e[this._instance.config.token])==null?void 0:e.siteApps}
init(){
if(this.isEnabled){
var e=this._instance.Mi(this.Ge.bind(this));
this.Ve=()=>{
e(),this.We=[],this.Ve=void 0}
}
}
globalsForEvent(e){
var t,i,o,a,u,c,f;
if(!e)throw new Error("Event payload is required");
var h={
}
,g=this._instance.get_property("$groups")||[],m=this._instance.get_property("$stored_group_properties")||{
}
;
for(var[y,w]of Object.entries(m))h[y]={
id:g[y],type:y,properties:w}
;
var{
$set_once:E,$set:b}
=e;
return{
event:re({
}
,Ly(e,Xx),{
properties:re({
}
,e.properties,b?{
$set:re({
}
,(t=(i=e.properties)==null?void 0:i.$set)!==null&&t!==void 0?t:{
}
,b)}
:{
}
,E?{
$set_once:re({
}
,(o=(a=e.properties)==null?void 0:a.$set_once)!==null&&o!==void 0?o:{
}
,E)}
:{
}
),elements_chain:(u=(c=e.properties)==null?void 0:c.$elements_chain)!==null&&u!==void 0?u:"",distinct_id:(f=e.properties)==null?void 0:f.distinct_id}
),person:{
properties:this._instance.get_property("$stored_person_properties")}
,groups:h}
}
setupSiteApp(e){
var t=this.apps[e.id],i=()=>{
var c;
!t.errored&&this.We.length&&(yn.info("Processing "+this.We.length+" events for site app with id "+e.id),this.We.forEach((f=>t.processEvent==null?void 0:t.processEvent(f))),t.processedBuffer=!0),Object.values(this.apps).every((f=>f.processedBuffer||f.errored))&&((c=this.Ve)==null||c.call(this))}
,o=!1,a=c=>{
t.errored=!c,t.loaded=!0,yn.info("Site app with id "+e.id+" "+(c?"loaded":"errored")),o&&i()}
;
try{
var{
processEvent:u}
=e.init({
posthog:this._instance,callback:c=>{
a(c)}
}
);
u&&(t.processEvent=u),o=!0}
catch(c){
yn.error("Error while initializing PostHog app with config id "+e.id,c),a(!1)}
if(o&&t.loaded)try{
i()}
catch(c){
yn.error("Error while processing buffered events PostHog app with config id "+e.id,c),t.errored=!0}
}
Je(){
var e=this.siteAppLoaders||[];
for(var t of e)this.apps[t.id]={
id:t.id,loaded:!1,errored:!1,processedBuffer:!1}
;
for(var i of e)this.setupSiteApp(i)}
Ke(e){
if(Object.keys(this.apps).length!==0){
var t=this.globalsForEvent(e);
for(var i of Object.values(this.apps))try{
i.processEvent==null||i.processEvent(t)}
catch(o){
yn.error("Error while processing event "+e.event+" for site app "+i.id,o)}
}
}
onRemoteConfig(e){
var t,i,o,a=this;
if((t=this.siteAppLoaders)!=null&&t.length)return this.isEnabled?(this.Je(),void this._instance.on("eventCaptured",(h=>this.Ke(h)))):void yn.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
if((i=this.Ve)==null||i.call(this),(o=e.siteApps)!=null&&o.length)if(this.isEnabled){
var u=function(h){
var g;
ge["__$$ph_site_app_"+h]=a._instance,(g=ge.__PosthogExtensions__)==null||g.loadSiteApp==null||g.loadSiteApp(a._instance,f,(m=>{
if(m)return yn.error("Error while initializing PostHog app with config id "+h,m)}
))}
;
for(var{
id:c,url:f}
of e.siteApps)u(c)}
else yn.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')}
}
var eC=["amazonbot","amazonproductbot","app.hypefactors.com","applebot","archive.org_bot","awariobot","backlinksextendedbot","baiduspider","bingbot","bingpreview","chrome-lighthouse","dataforseobot","deepscan","duckduckbot","facebookexternal","facebookcatalog","http://yandex.com/bots","hubspot","ia_archiver","leikibot","linkedinbot","meta-externalagent","mj12bot","msnbot","nessus","petalbot","pinterest","prerender","rogerbot","screaming frog","sebot-wa","sitebulb","slackbot","slurp","trendictionbot","turnitin","twitterbot","vercel-screenshot","vercelbot","yahoo! slurp","yandexbot","zoombot","bot.htm","bot.php","(bot;
","bot/","crawler","ahrefsbot","ahrefssiteaudit","semrushbot","siteauditbot","splitsignalbot","gptbot","oai-searchbot","chatgpt-user","perplexitybot","better uptime bot","sentryuptimebot","uptimerobot","headlesschrome","cypress","google-hoteladsverifier","adsbot-google","apis-google","duplexweb-google","feedfetcher-google","google favicon","google web preview","google-read-aloud","googlebot","googleother","google-cloudvertexbot","googleweblight","mediapartners-google","storebot-google","google-inspectiontool","bytespider"],Zm=function(r,e){
if(!r)return!1;
var t=r.toLowerCase();
return eC.concat(e||[]).some((i=>{
var o=i.toLowerCase();
return t.indexOf(o)!==-1}
))}
,U0=function(r,e){
if(!r)return!1;
var t=r.userAgent;
if(t&&Zm(t,e))return!0;
try{
var i=r==null?void 0:r.userAgentData;
if(i!=null&&i.brands&&i.brands.some((o=>Zm(o==null?void 0:o.brand,e))))return!0}
catch{
}
return!!r.webdriver}
,Ao=(function(r){
return r.US="us",r.EU="eu",r.CUSTOM="custom",r}
)({
}
),e_="i.posthog.com";
class tC{
constructor(e){
this.Ye={
}
,this.instance=e}
get apiHost(){
var e=this.instance.config.api_host.trim().replace(/\/$/,"");
return e==="https://app.posthog.com"?"https://us.i.posthog.com":e}
get uiHost(){
var e,t=(e=this.instance.config.ui_host)==null?void 0:e.replace(/\/$/,"");
return t||(t=this.apiHost.replace("."+e_,".posthog.com")),t==="https://app.posthog.com"?"https://us.posthog.com":t}
get region(){
return this.Ye[this.apiHost]||(/https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost)?this.Ye[this.apiHost]=Ao.US:/https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost)?this.Ye[this.apiHost]=Ao.EU:this.Ye[this.apiHost]=Ao.CUSTOM),this.Ye[this.apiHost]}
endpointFor(e,t){
if(t===void 0&&(t=""),t&&(t=t[0]==="/"?t:"/"+t),e==="ui")return this.uiHost+t;
if(this.region===Ao.CUSTOM)return this.apiHost+t;
var i=e_+t;
switch(e){
case"assets":return"https://"+this.region+"-assets."+i;
case"api":return"https://"+this.region+"."+i}
}
}
var rC={
icontains:(r,e)=>!!D&&e.href.toLowerCase().indexOf(r.toLowerCase())>-1,not_icontains:(r,e)=>!!D&&e.href.toLowerCase().indexOf(r.toLowerCase())===-1,regex:(r,e)=>!!D&&os(e.href,r),not_regex:(r,e)=>!!D&&!os(e.href,r),exact:(r,e)=>e.href===r,is_not:(r,e)=>e.href!==r}
;
class xt{
constructor(e){
var t=this;
this.getWebExperimentsAndEvaluateDisplayLogic=function(i){
i===void 0&&(i=!1),t.getWebExperiments((o=>{
xt.Xe("retrieved web experiments from the server"),t.Qe=new Map,o.forEach((a=>{
if(a.feature_flag_key){
var u;
t.Qe&&(xt.Xe("setting flag key ",a.feature_flag_key," to web experiment ",a),(u=t.Qe)==null||u.set(a.feature_flag_key,a));
var c=t._instance.getFeatureFlag(a.feature_flag_key);
ht(c)&&a.variants[c]&&t.Ze(a.name,c,a.variants[c].transforms)}
else if(a.variants)for(var f in a.variants){
var h=a.variants[f];
xt.tr(h)&&t.Ze(a.name,f,h.transforms)}
}
))}
),i)}
,this._instance=e,this._instance.onFeatureFlags((i=>{
this.onFeatureFlags(i)}
))}
onFeatureFlags(e){
if(this._is_bot())xt.Xe("Refusing to render web experiment since the viewer is a likely bot");
else if(!this._instance.config.disable_web_experiments){
if(qe(this.Qe))return this.Qe=new Map,this.loadIfEnabled(),void this.previewWebExperiment();
xt.Xe("applying feature flags",e),e.forEach((t=>{
var i;
if(this.Qe&&(i=this.Qe)!=null&&i.has(t)){
var o,a=this._instance.getFeatureFlag(t),u=(o=this.Qe)==null?void 0:o.get(t);
a&&u!=null&&u.variants[a]&&this.Ze(u.name,a,u.variants[a].transforms)}
}
))}
}
previewWebExperiment(){
var e=xt.getWindowLocation();
if(e!=null&&e.search){
var t=zl(e==null?void 0:e.search,"__experiment_id"),i=zl(e==null?void 0:e.search,"__experiment_variant");
t&&i&&(xt.Xe("previewing web experiments "+t+" && "+i),this.getWebExperiments((o=>{
this.ir(parseInt(t),i,o)}
),!1,!0))}
}
loadIfEnabled(){
this._instance.config.disable_web_experiments||this.getWebExperimentsAndEvaluateDisplayLogic()}
getWebExperiments(e,t,i){
if(this._instance.config.disable_web_experiments&&!i)return e([]);
var o=this._instance.get_property("$web_experiments");
if(o&&!t)return e(o);
this._instance.ci({
url:this._instance.requestRouter.endpointFor("api","/api/web_experiments/?token="+this._instance.config.token),method:"GET",callback:a=>{
if(a.statusCode!==200||!a.json)return e([]);
var u=a.json.experiments||[];
return e(u)}
}
)}
ir(e,t,i){
var o=i.filter((a=>a.id===e));
o&&o.length>0&&(xt.Xe("Previewing web experiment ["+o[0].name+"] with variant ["+t+"]"),this.Ze(o[0].name,t,o[0].variants[t].transforms))}
static tr(e){
return!qe(e.conditions)&&xt.er(e)&&xt.rr(e)}
static er(e){
var t;
if(qe(e.conditions)||qe((t=e.conditions)==null?void 0:t.url))return!0;
var i,o,a,u=xt.getWindowLocation();
return!!u&&((i=e.conditions)==null||!i.url||rC[(o=(a=e.conditions)==null?void 0:a.urlMatchType)!==null&&o!==void 0?o:"icontains"](e.conditions.url,u))}
static getWindowLocation(){
return D==null?void 0:D.location}
static rr(e){
var t;
if(qe(e.conditions)||qe((t=e.conditions)==null?void 0:t.utm))return!0;
var i=T0();
if(i.utm_source){
var o,a,u,c,f,h,g,m,y=(o=e.conditions)==null||(o=o.utm)==null||!o.utm_campaign||((a=e.conditions)==null||(a=a.utm)==null?void 0:a.utm_campaign)==i.utm_campaign,w=(u=e.conditions)==null||(u=u.utm)==null||!u.utm_source||((c=e.conditions)==null||(c=c.utm)==null?void 0:c.utm_source)==i.utm_source,E=(f=e.conditions)==null||(f=f.utm)==null||!f.utm_medium||((h=e.conditions)==null||(h=h.utm)==null?void 0:h.utm_medium)==i.utm_medium,b=(g=e.conditions)==null||(g=g.utm)==null||!g.utm_term||((m=e.conditions)==null||(m=m.utm)==null?void 0:m.utm_term)==i.utm_term;
return y&&E&&b&&w}
return!1}
static Xe(e){
for(var t=arguments.length,i=new Array(t>1?t-1:0),o=1;
o<t;
o++)i[o-1]=arguments[o];
ee.info("[WebExperiments] "+e,i)}
Ze(e,t,i){
this._is_bot()?xt.Xe("Refusing to render web experiment since the viewer is a likely bot"):t!=="control"?i.forEach((o=>{
if(o.selector){
var a;
xt.Xe("applying transform of variant "+t+" for experiment "+e+" ",o);
var u=(a=document)==null?void 0:a.querySelectorAll(o.selector);
u==null||u.forEach((c=>{
var f=c;
o.html&&(f.innerHTML=o.html),o.css&&f.setAttribute("style",o.css)}
))}
}
)):xt.Xe("Control variants leave the page unmodified.")}
_is_bot(){
return Yt&&this._instance?U0(Yt,this._instance.config.custom_blocked_useragents):void 0}
}
var nC=mt("[PostHog ExternalIntegrations]"),iC={
intercom:"intercom-integration",crispChat:"crisp-chat-integration"}
;
class sC{
constructor(e){
this._instance=e}
it(e,t){
var i;
(i=ge.__PosthogExtensions__)==null||i.loadExternalDependency==null||i.loadExternalDependency(this._instance,e,(o=>{
if(o)return nC.error("failed to load script",o);
t()}
))}
startIfEnabledOrStop(){
var e=this,t=function(u){
var c,f,h;
!o||(c=ge.__PosthogExtensions__)!=null&&(c=c.integrations)!=null&&c[u]||e.it(iC[u],(()=>{
var g;
(g=ge.__PosthogExtensions__)==null||(g=g.integrations)==null||(g=g[u])==null||g.start(e._instance)}
)),!o&&(f=ge.__PosthogExtensions__)!=null&&(f=f.integrations)!=null&&f[u]&&((h=ge.__PosthogExtensions__)==null||(h=h.integrations)==null||(h=h[u])==null||h.stop())}
;
for(var[i,o]of Object.entries((a=this._instance.config.integrations)!==null&&a!==void 0?a:{
}
)){
var a;
t(i)}
}
}
var $f="[SessionRecording]",lo=mt($f);
class t_{
get started(){
var e;
return!((e=this.sr)==null||!e.isStarted)}
get status(){
return this.sr?this.sr.status:this.nr&&!this.ar?"disabled":"lazy_loading"}
constructor(e){
if(this._forceAllowLocalhostNetworkCapture=!1,this.nr=!1,this.lr=void 0,this._instance=e,!this._instance.sessionManager)throw lo.error("started without valid sessionManager"),new Error($f+" started without valid sessionManager. This is a bug.");
if(this._instance.config.cookieless_mode==="always")throw new Error($f+' cannot be used with cookieless_mode="always"')}
get ar(){
var e,t=!((e=this._instance.get_property(Ed))==null||!e.enabled),i=!this._instance.config.disable_session_recording,o=this._instance.config.disable_session_recording||this._instance.consent.isOptedOut();
return D&&t&&i&&!o}
startIfEnabledOrStop(e){
var t;
if(!this.ar||(t=this.sr)==null||!t.isStarted){
var i=!Y(Object.assign)&&!Y(Array.from);
this.ar&&i?(this.ur(e),lo.info("starting")):this.stopRecording()}
}
ur(e){
var t,i,o;
this.ar&&(ge!=null&&(t=ge.__PosthogExtensions__)!=null&&(t=t.rrweb)!=null&&t.record&&(i=ge.__PosthogExtensions__)!=null&&i.initSessionRecording?this.hr(e):(o=ge.__PosthogExtensions__)==null||o.loadExternalDependency==null||o.loadExternalDependency(this._instance,this.dr,(a=>{
if(a)return lo.error("could not load recorder",a);
this.hr(e)}
)))}
stopRecording(){
var e,t;
(e=this.lr)==null||e.call(this),this.lr=void 0,(t=this.sr)==null||t.stop()}
vr(){
var e;
(e=this._instance.persistence)==null||e.unregister(Vy)}
cr(e){
if(this._instance.persistence){
var t,i,o=this._instance.persistence,a=()=>{
var u=e.sessionRecording===!1?void 0:e.sessionRecording,c=u==null?void 0:u.sampleRate,f=qe(c)?null:parseFloat(c);
qe(f)&&this.vr();
var h=u==null?void 0:u.minimumDurationMilliseconds;
o.register({
[Ed]:re({
enabled:!!u}
,u,{
networkPayloadCapture:re({
capturePerformance:e.capturePerformance}
,u==null?void 0:u.networkPayloadCapture),canvasRecording:{
enabled:u==null?void 0:u.recordCanvas,fps:u==null?void 0:u.canvasFps,quality:u==null?void 0:u.canvasQuality}
,sampleRate:f,minimumDurationMilliseconds:Y(h)?null:h,endpoint:u==null?void 0:u.endpoint,triggerMatchType:u==null?void 0:u.triggerMatchType,masking:u==null?void 0:u.masking,urlTriggers:u==null?void 0:u.urlTriggers}
)}
)}
;
a(),(t=this.lr)==null||t.call(this),this.lr=(i=this._instance.sessionManager)==null?void 0:i.onSessionId(a)}
}
onRemoteConfig(e){
"sessionRecording"in e?e.sessionRecording!==!1?(this.cr(e),this.nr=!0,this.startIfEnabledOrStop()):this.nr=!0:lo.info("skipping remote config with no sessionRecording",e)}
log(e,t){
var i;
t===void 0&&(t="log"),(i=this.sr)!=null&&i.log?this.sr.log(e,t):lo.warn("log called before recorder was ready")}
get dr(){
var e,t,i=(e=this._instance)==null||(e=e.persistence)==null?void 0:e.get_property(Ed);
return(i==null||(t=i.scriptConfig)==null?void 0:t.script)||"lazy-recorder"}
hr(e){
var t,i;
if((t=ge.__PosthogExtensions__)==null||!t.initSessionRecording)throw Error("Called on script loaded before session recording is available");
this.sr||(this.sr=(i=ge.__PosthogExtensions__)==null?void 0:i.initSessionRecording(this._instance),this.sr._forceAllowLocalhostNetworkCapture=this._forceAllowLocalhostNetworkCapture),this.sr.start(e)}
onRRwebEmit(e){
var t;
(t=this.sr)==null||t.onRRwebEmit==null||t.onRRwebEmit(e)}
overrideLinkedFlag(){
var e;
(e=this.sr)==null||e.overrideLinkedFlag()}
overrideSampling(){
var e;
(e=this.sr)==null||e.overrideSampling()}
overrideTrigger(e){
var t;
(t=this.sr)==null||t.overrideTrigger(e)}
get sdkDebugProperties(){
var e;
return((e=this.sr)==null?void 0:e.sdkDebugProperties)||{
$recording_status:this.status}
}
tryAddCustomEvent(e,t){
var i;
return!((i=this.sr)==null||!i.tryAddCustomEvent(e,t))}
}
var xo={
}
,Lf=()=>{
}
,Gi="posthog",B0=!$x&&(Ft==null?void 0:Ft.indexOf("MSIE"))===-1&&(Ft==null?void 0:Ft.indexOf("Mozilla"))===-1,r_=r=>{
var e;
return{
api_host:"https://us.i.posthog.com",ui_host:null,token:"",autocapture:!0,rageclick:!0,cross_subdomain_cookie:OT(X==null?void 0:X.location),persistence:"localStorage+cookie",persistence_name:"",loaded:Lf,save_campaign_params:!0,custom_campaign_params:[],custom_blocked_useragents:[],save_referrer:!0,capture_pageview:r!=="2025-05-24"||"history_change",capture_pageleave:"if_capture_pageview",defaults:r??"unset",debug:Ut&&ht(Ut==null?void 0:Ut.search)&&Ut.search.indexOf("__posthog_debug=true")!==-1||!1,cookie_expiration:365,upgrade:!1,disable_session_recording:!1,disable_persistence:!1,disable_web_experiments:!0,disable_surveys:!1,disable_surveys_automatic_display:!1,disable_external_dependency_loading:!1,enable_recording_console_log:void 0,secure_cookie:(D==null||(e=D.location)==null?void 0:e.protocol)==="https:",ip:!1,opt_out_capturing_by_default:!1,opt_out_persistence_by_default:!1,opt_out_useragent_filter:!1,opt_out_capturing_persistence_type:"localStorage",consent_persistence_name:null,opt_out_capturing_cookie_prefix:null,opt_in_site_apps:!1,property_denylist:[],respect_dnt:!1,sanitize_properties:null,request_headers:{
}
,request_batching:!0,properties_string_max_length:65535,session_recording:{
}
,mask_all_element_attributes:!1,mask_all_text:!1,mask_personal_data_properties:!1,custom_personal_data_properties:[],advanced_disable_flags:!1,advanced_disable_decide:!1,advanced_disable_feature_flags:!1,advanced_disable_feature_flags_on_first_load:!1,advanced_only_evaluate_survey_feature_flags:!1,advanced_enable_surveys:!1,advanced_disable_toolbar_metrics:!1,feature_flag_request_timeout_ms:3e3,surveys_request_timeout_ms:1e4,on_request_error:t=>{
var i="Bad HTTP status: "+t.statusCode+" "+t.text;
ee.error(i)}
,get_device_id:t=>t,capture_performance:void 0,name:"posthog",bootstrap:{
}
,disable_compression:!1,session_idle_timeout_seconds:1800,person_profiles:"identified_only",before_send:void 0,request_queue_config:{
flush_interval_ms:jf}
,error_tracking:{
}
,_onCapture:Lf,__preview_eager_load_replay:!1}
}
,n_=r=>{
var e={
}
;
Y(r.process_person)||(e.person_profiles=r.process_person),Y(r.xhr_headers)||(e.request_headers=r.xhr_headers),Y(r.cookie_name)||(e.persistence_name=r.cookie_name),Y(r.disable_cookie)||(e.disable_persistence=r.disable_cookie),Y(r.store_google)||(e.save_campaign_params=r.store_google),Y(r.verbose)||(e.debug=r.verbose);
var t=ot({
}
,e,r);
return Ve(r.property_blacklist)&&(Y(r.property_denylist)?t.property_denylist=r.property_blacklist:Ve(r.property_denylist)?t.property_denylist=[...r.property_blacklist,...r.property_denylist]:ee.error("Invalid value for property_denylist config: "+r.property_denylist)),t}
;
class oC{
constructor(){
this.__forceAllowLocalhost=!1}
get pr(){
return this.__forceAllowLocalhost}
set pr(e){
ee.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"),this.__forceAllowLocalhost=e}
}
class su{
get decideEndpointWasHit(){
var e,t;
return(e=(t=this.featureFlags)==null?void 0:t.hasLoadedFlags)!==null&&e!==void 0&&e}
get flagsEndpointWasHit(){
var e,t;
return(e=(t=this.featureFlags)==null?void 0:t.hasLoadedFlags)!==null&&e!==void 0&&e}
constructor(){
this.webPerformance=new oC,this.gr=!1,this.version=zr.LIB_VERSION,this._r=new hh,this._calculate_event_properties=this.calculateEventProperties.bind(this),this.config=r_(),this.SentryIntegration=nx,this.sentryIntegration=e=>(function(t,i){
var o=u0(t,i);
return{
name:l0,processEvent:a=>o(a)}
}
)(this,e),this.__request_queue=[],this.__loaded=!1,this.analyticsDefaultEndpoint="/e/",this.mr=!1,this.yr=null,this.br=null,this.wr=null,this.featureFlags=new Mx(this),this.toolbar=new sx(this),this.scrollManager=new Yx(this),this.pageViewManager=new Sx(this),this.surveys=new qx(this),this.experiments=new xt(this),this.exceptions=new Lx(this),this.rateLimiter=new Vx(this),this.requestRouter=new tC(this),this.consent=new QT(this),this.externalIntegrations=new sC(this),this.people={
set:(e,t,i)=>{
var o=ht(e)?{
[e]:t}
:e;
this.setPersonProperties(o),i==null||i({
}
)}
,set_once:(e,t,i)=>{
var o=ht(e)?{
[e]:t}
:e;
this.setPersonProperties(void 0,o),i==null||i({
}
)}
}
,this.on("eventCaptured",(e=>ee.info('send "'+(e==null?void 0:e.event)+'"',e)))}
init(e,t,i){
if(i&&i!==Gi){
var o,a=(o=xo[i])!==null&&o!==void 0?o:new su;
return a._init(e,t,i),xo[i]=a,xo[Gi][i]=a,a}
return this._init(e,t,i)}
_init(e,t,i){
var o,a;
if(t===void 0&&(t={
}
),Y(e)||pf(e))return ee.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"),this;
if(this.__loaded)return console.warn("[PostHog.js]","You have already initialized PostHog! Re-initializing is a no-op"),this;
this.__loaded=!0,this.config={
}
,t.debug=this.Sr(t.debug),this.Er=t,this.$r=[],t.person_profiles&&(this.br=t.person_profiles),this.set_config(ot({
}
,r_(t.defaults),n_(t),{
name:i,token:e}
)),this.config.on_xhr_error&&ee.error("on_xhr_error is deprecated. Use on_request_error instead"),this.compression=t.disable_compression?void 0:Vr.GZipJS;
var u=this.kr();
this.persistence=new $d(this.config,u),this.sessionPersistence=this.config.persistence==="sessionStorage"||this.config.persistence==="memory"?this.persistence:new $d(re({
}
,this.config,{
persistence:"sessionStorage"}
),u);
var c=re({
}
,this.persistence.props),f=re({
}
,this.sessionPersistence.props);
this.register({
$initialization_time:new Date().toISOString()}
),this.Pr=new Gx((S=>this.Tr(S)),this.config.request_queue_config),this.Rr=new Jx(this),this.__request_queue=[];
var h=this.config.cookieless_mode==="always"||this.config.cookieless_mode==="on_reject"&&this.consent.isExplicitlyOptedOut();
if(h||(this.sessionManager=new Xm(this),this.sessionPropsManager=new Qm(this,this.sessionManager,this.persistence)),new ax(this).startIfEnabledOrStop(),this.siteApps=new Zx(this),(o=this.siteApps)==null||o.init(),h||(this.sessionRecording=new t_(this),this.sessionRecording.startIfEnabledOrStop()),this.config.disable_scroll_properties||this.scrollManager.startMeasuringScrollPosition(),this.autocapture=new HT(this),this.autocapture.startIfEnabled(),this.surveys.loadIfEnabled(),this.heatmaps=new kx(this),this.heatmaps.startIfEnabled(),this.webVitalsAutocapture=new bx(this),this.exceptionObserver=new ex(this),this.exceptionObserver.startIfEnabled(),this.deadClicksAutocapture=new a0(this,ZT),this.deadClicksAutocapture.startIfEnabled(),this.historyAutocapture=new tx(this),this.historyAutocapture.startIfEnabled(),zr.DEBUG=zr.DEBUG||this.config.debug,zr.DEBUG&&ee.info("Starting in debug mode",{
this:this,config:t,thisC:re({
}
,this.config),p:c,s:f}
),((a=t.bootstrap)==null?void 0:a.distinctID)!==void 0){
var g,m,y=this.config.get_device_id(En()),w=(g=t.bootstrap)!=null&&g.isIdentifiedID?y:t.bootstrap.distinctID;
this.persistence.set_property(Hr,(m=t.bootstrap)!=null&&m.isIdentifiedID?"identified":"anonymous"),this.register({
distinct_id:t.bootstrap.distinctID,$device_id:w}
)}
if(this.Ir()){
var E,b,A=Object.keys(((E=t.bootstrap)==null?void 0:E.featureFlags)||{
}
).filter((S=>{
var $;
return!(($=t.bootstrap)==null||($=$.featureFlags)==null||!$[S])}
)).reduce(((S,$)=>{
var F;
return S[$]=((F=t.bootstrap)==null||(F=F.featureFlags)==null?void 0:F[$])||!1,S}
),{
}
),C=Object.keys(((b=t.bootstrap)==null?void 0:b.featureFlagPayloads)||{
}
).filter((S=>A[S])).reduce(((S,$)=>{
var F,H;
return(F=t.bootstrap)!=null&&(F=F.featureFlagPayloads)!=null&&F[$]&&(S[$]=(H=t.bootstrap)==null||(H=H.featureFlagPayloads)==null?void 0:H[$]),S}
),{
}
);
this.featureFlags.receivedFeatureFlags({
featureFlags:A,featureFlagPayloads:C}
)}
if(h)this.register_once({
distinct_id:ro,$device_id:null}
,"");
else if(!this.get_distinct_id()){
var P=this.config.get_device_id(En());
this.register_once({
distinct_id:P,$device_id:P}
,""),this.persistence.set_property(Hr,"anonymous")}
return ut(D,"onpagehide"in self?"pagehide":"unload",this._handle_unload.bind(this),{
passive:!1}
),this.toolbar.maybeLoadToolbar(),t.segment?rx(this,(()=>this.Cr())):this.Cr(),kn(this.config._onCapture)&&this.config._onCapture!==Lf&&(ee.warn("onCapture is deprecated. Please use `before_send` instead"),this.on("eventCaptured",(S=>this.config._onCapture(S.event,S)))),this.config.ip&&ee.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'),this}
fi(e){
var t,i,o,a,u,c,f,h;
if(!X||!X.body)return ee.info("document not ready yet, trying again in 500 milliseconds..."),void setTimeout((()=>{
this.fi(e)}
),500);
this.compression=void 0,e.supportedCompression&&!this.config.disable_compression&&(this.compression=Ee(e.supportedCompression,Vr.GZipJS)?Vr.GZipJS:Ee(e.supportedCompression,Vr.Base64)?Vr.Base64:void 0),(t=e.analytics)!=null&&t.endpoint&&(this.analyticsDefaultEndpoint=e.analytics.endpoint),this.set_config({
person_profiles:this.br?this.br:"identified_only"}
),(i=this.siteApps)==null||i.onRemoteConfig(e),(o=this.sessionRecording)==null||o.onRemoteConfig(e),(a=this.autocapture)==null||a.onRemoteConfig(e),(u=this.heatmaps)==null||u.onRemoteConfig(e),this.surveys.onRemoteConfig(e),(c=this.webVitalsAutocapture)==null||c.onRemoteConfig(e),(f=this.exceptionObserver)==null||f.onRemoteConfig(e),this.exceptions.onRemoteConfig(e),(h=this.deadClicksAutocapture)==null||h.onRemoteConfig(e)}
Cr(){
try{
this.config.loaded(this)}
catch(e){
ee.critical("`loaded` function failed",e)}
this.Or(),this.config.capture_pageview&&setTimeout((()=>{
(this.consent.isOptedIn()||this.config.cookieless_mode==="always")&&this.Fr()}
),1),new Wx(this).load(),this.featureFlags.flags()}
Or(){
var e;
this.is_capturing()&&this.config.request_batching&&((e=this.Pr)==null||e.enable())}
_dom_loaded(){
this.is_capturing()&&Tn(this.__request_queue,(e=>this.Tr(e))),this.__request_queue=[],this.Or()}
_handle_unload(){
var e,t;
this.config.request_batching?(this.Mr()&&this.capture("$pageleave"),(e=this.Pr)==null||e.unload(),(t=this.Rr)==null||t.unload()):this.Mr()&&this.capture("$pageleave",null,{
transport:"sendBeacon"}
)}
ci(e){
this.__loaded&&(B0?this.__request_queue.push(e):this.rateLimiter.isServerRateLimited(e.batchKey)||(e.transport=e.transport||this.config.api_transport,e.url=Gl(e.url,{
ip:this.config.ip?1:0}
),e.headers=re({
}
,this.config.request_headers),e.compression=e.compression==="best-available"?this.compression:e.compression,e.disableXHRCredentials=this.config.__preview_disable_xhr_credentials,this.config.__preview_disable_beacon&&(e.disableTransport=["sendBeacon"]),e.fetchOptions=e.fetchOptions||this.config.fetch_options,(t=>{
var i,o,a,u=re({
}
,t);
u.timeout=u.timeout||6e4,u.url=Gl(u.url,{
_:new Date().getTime().toString(),ver:zr.LIB_VERSION,compression:u.compression}
);
var c=(i=u.transport)!==null&&i!==void 0?i:"fetch",f=bl.filter((g=>!u.disableTransport||!g.transport||!u.disableTransport.includes(g.transport))),h=(o=(a=zy(f,(g=>g.transport===c)))==null?void 0:a.method)!==null&&o!==void 0?o:f[0].method;
if(!h)throw new Error("No available transport method");
h(u)}
)(re({
}
,e,{
callback:t=>{
var i,o;
this.rateLimiter.checkForLimiting(t),t.statusCode>=400&&((i=(o=this.config).on_request_error)==null||i.call(o,t)),e.callback==null||e.callback(t)}
}
))))}
Tr(e){
this.Rr?this.Rr.retriableRequest(e):this.ci(e)}
_execute_array(e){
var t,i=[],o=[],a=[];
Tn(e,(c=>{
c&&(t=c[0],Ve(t)?a.push(c):kn(c)?c.call(this):Ve(c)&&t==="alias"?i.push(c):Ve(c)&&t.indexOf("capture")!==-1&&kn(this[t])?a.push(c):o.push(c))}
));
var u=function(c,f){
Tn(c,(function(h){
if(Ve(h[0])){
var g=f;
Ue(h,(function(m){
g=g[m[0]].apply(g,m.slice(1))}
))}
else this[h[0]].apply(this,h.slice(1))}
),f)}
;
u(i,this),u(o,this),u(a,this)}
Ir(){
var e,t;
return((e=this.config.bootstrap)==null?void 0:e.featureFlags)&&Object.keys((t=this.config.bootstrap)==null?void 0:t.featureFlags).length>0||!1}
push(e){
this._execute_array([e])}
capture(e,t,i){
var o;
if(this.__loaded&&this.persistence&&this.sessionPersistence&&this.Pr){
if(this.is_capturing())if(!Y(e)&&ht(e)){
if(this.config.opt_out_useragent_filter||!this._is_bot()){
var a=i!=null&&i.skip_client_rate_limiting?void 0:this.rateLimiter.clientRateLimitContext();
if(a==null||!a.isRateLimited){
t!=null&&t.$current_url&&!ht(t==null?void 0:t.$current_url)&&(ee.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."),t==null||delete t.$current_url),this.sessionPersistence.update_search_keyword(),this.config.save_campaign_params&&this.sessionPersistence.update_campaign_params(),this.config.save_referrer&&this.sessionPersistence.update_referrer_info(),(this.config.save_campaign_params||this.config.save_referrer)&&this.persistence.set_initial_person_info();
var u=new Date,c=(i==null?void 0:i.timestamp)||u,f=En(),h={
uuid:f,event:e,properties:this.calculateEventProperties(e,t||{
}
,c,f)}
;
a&&(h.properties.$lib_rate_limit_remaining_tokens=a.remainingTokens),i!=null&&i.$set&&(h.$set=i==null?void 0:i.$set);
var g,m=this.Ar(i==null?void 0:i.$set_once);
if(m&&(h.$set_once=m),(h=CT(h,i!=null&&i._noTruncate?null:this.config.properties_string_max_length)).timestamp=c,Y(i==null?void 0:i.timestamp)||(h.properties.$event_time_override_provided=!0,h.properties.$event_time_override_system_time=u),e===El.DISMISSED||e===El.SENT){
var y=t==null?void 0:t[Km.SURVEY_ID],w=t==null?void 0:t[Km.SURVEY_ITERATION];
g={
id:y,current_iteration:w}
,localStorage.getItem(Jm(g))||localStorage.setItem(Jm(g),"true"),h.$set=re({
}
,h.$set,{
[Ux({
id:y,current_iteration:w}
,e===El.SENT?"responded":"dismissed")]:!0}
)}
var E=re({
}
,h.properties.$set,h.$set);
if(Ki(E)||this.setPersonPropertiesForFlags(E),!qe(this.config.before_send)){
var b=this.Dr(h);
if(!b)return;
h=b}
this._r.emit("eventCaptured",h);
var A={
method:"POST",url:(o=i==null?void 0:i._url)!==null&&o!==void 0?o:this.requestRouter.endpointFor("api",this.analyticsDefaultEndpoint),data:h,compression:"best-available",batchKey:i==null?void 0:i._batchKey}
;
return!this.config.request_batching||i&&(i==null||!i._batchKey)||i!=null&&i.send_instantly?this.Tr(A):this.Pr.enqueue(A),h}
ee.critical("This capture call is ignored due to client rate limiting.")}
}
else ee.error("No event name provided to posthog.capture")}
else ee.uninitializedWarning("posthog.capture")}
Mi(e){
return this.on("eventCaptured",(t=>e(t.event,t)))}
calculateEventProperties(e,t,i,o,a){
if(i=i||new Date,!this.persistence||!this.sessionPersistence)return t;
var u=a?void 0:this.persistence.remove_event_timer(e),c=re({
}
,t);
if(c.token=this.config.token,c.$config_defaults=this.config.defaults,(this.config.cookieless_mode=="always"||this.config.cookieless_mode=="on_reject"&&this.consent.isExplicitlyOptedOut())&&(c.$cookieless_mode=!0),e==="$snapshot"){
var f=re({
}
,this.persistence.properties(),this.sessionPersistence.properties());
return c.distinct_id=f.distinct_id,(!ht(c.distinct_id)&&!Cr(c.distinct_id)||pf(c.distinct_id))&&ee.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"),c}
var h,g=Ax(this.config.mask_personal_data_properties,this.config.custom_personal_data_properties);
if(this.sessionManager){
var{
sessionId:m,windowId:y}
=this.sessionManager.checkAndGetSessionAndWindowId(a,i.getTime());
c.$session_id=m,c.$window_id=y}
this.sessionPropsManager&&ot(c,this.sessionPropsManager.getSessionProps());
try{
var w;
this.sessionRecording&&ot(c,this.sessionRecording.sdkDebugProperties),c.$sdk_debug_retry_queue_size=(w=this.Rr)==null?void 0:w.length}
catch(C){
c.$sdk_debug_error_capturing_properties=String(C)}
if(this.requestRouter.region===Ao.CUSTOM&&(c.$lib_custom_api_host=this.config.api_host),h=e!=="$pageview"||a?e!=="$pageleave"||a?this.pageViewManager.doEvent():this.pageViewManager.doPageLeave(i):this.pageViewManager.doPageView(i,o),c=ot(c,h),e==="$pageview"&&X&&(c.title=X.title),!Y(u)){
var E=i.getTime()-u;
c.$duration=parseFloat((E/1e3).toFixed(3))}
Ft&&this.config.opt_out_useragent_filter&&(c.$browser_type=this._is_bot()?"bot":"browser"),(c=ot({
}
,g,this.persistence.properties(),this.sessionPersistence.properties(),c)).$is_identified=this._isIdentified(),Ve(this.config.property_denylist)?Ue(this.config.property_denylist,(function(C){
delete c[C]}
)):ee.error("Invalid value for property_denylist config: "+this.config.property_denylist+" or property_blacklist config: "+this.config.property_blacklist);
var b=this.config.sanitize_properties;
b&&(ee.error("sanitize_properties is deprecated. Use before_send instead"),c=b(c,e));
var A=this.jr();
return c.$process_person_profile=A,A&&!a&&this.Lr("_calculate_event_properties"),c}
Ar(e){
var t;
if(!this.persistence||!this.jr()||this.gr)return e;
var i=this.persistence.get_initial_props(),o=(t=this.sessionPropsManager)==null?void 0:t.getSetOnceProps(),a=ot({
}
,i,o||{
}
,e||{
}
),u=this.config.sanitize_properties;
return u&&(ee.error("sanitize_properties is deprecated. Use before_send instead"),a=u(a,"$set_once")),this.gr=!0,Ki(a)?void 0:a}
register(e,t){
var i;
(i=this.persistence)==null||i.register(e,t)}
register_once(e,t,i){
var o;
(o=this.persistence)==null||o.register_once(e,t,i)}
register_for_session(e){
var t;
(t=this.sessionPersistence)==null||t.register(e)}
unregister(e){
var t;
(t=this.persistence)==null||t.unregister(e)}
unregister_for_session(e){
var t;
(t=this.sessionPersistence)==null||t.unregister(e)}
Nr(e,t){
this.register({
[e]:t}
)}
getFeatureFlag(e,t){
return this.featureFlags.getFeatureFlag(e,t)}
getFeatureFlagPayload(e){
var t=this.featureFlags.getFeatureFlagPayload(e);
try{
return JSON.parse(t)}
catch{
return t}
}
isFeatureEnabled(e,t){
return this.featureFlags.isFeatureEnabled(e,t)}
reloadFeatureFlags(){
this.featureFlags.reloadFeatureFlags()}
updateEarlyAccessFeatureEnrollment(e,t,i){
this.featureFlags.updateEarlyAccessFeatureEnrollment(e,t,i)}
getEarlyAccessFeatures(e,t,i){
return t===void 0&&(t=!1),this.featureFlags.getEarlyAccessFeatures(e,t,i)}
on(e,t){
return this._r.on(e,t)}
onFeatureFlags(e){
return this.featureFlags.onFeatureFlags(e)}
onSurveysLoaded(e){
return this.surveys.onSurveysLoaded(e)}
onSessionId(e){
var t,i;
return(t=(i=this.sessionManager)==null?void 0:i.onSessionId(e))!==null&&t!==void 0?t:()=>{
}
}
getSurveys(e,t){
t===void 0&&(t=!1),this.surveys.getSurveys(e,t)}
getActiveMatchingSurveys(e,t){
t===void 0&&(t=!1),this.surveys.getActiveMatchingSurveys(e,t)}
renderSurvey(e,t){
this.surveys.renderSurvey(e,t)}
displaySurvey(e,t){
t===void 0&&(t=zx),this.surveys.displaySurvey(e,t)}
canRenderSurvey(e){
return this.surveys.canRenderSurvey(e)}
canRenderSurveyAsync(e,t){
return t===void 0&&(t=!1),this.surveys.canRenderSurveyAsync(e,t)}
identify(e,t,i){
if(!this.__loaded||!this.persistence)return ee.uninitializedWarning("posthog.identify");
if(Cr(e)&&(e=e.toString(),ee.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")),e)if(["distinct_id","distinctid"].includes(e.toLowerCase()))ee.critical('The string "'+e+'" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.');
else if(e!==ro){
if(this.Lr("posthog.identify")){
var o=this.get_distinct_id();
if(this.register({
$user_id:e}
),!this.get_property("$device_id")){
var a=o;
this.register_once({
$had_persisted_distinct_id:!0,$device_id:a}
,"")}
e!==o&&e!==this.get_property(go)&&(this.unregister(go),this.register({
distinct_id:e}
));
var u=(this.persistence.get_property(Hr)||"anonymous")==="anonymous";
e!==o&&u?(this.persistence.set_property(Hr,"identified"),this.setPersonPropertiesForFlags(re({
}
,i||{
}
,t||{
}
),!1),this.capture("$identify",{
distinct_id:e,$anon_distinct_id:o}
,{
$set:t||{
}
,$set_once:i||{
}
}
),this.wr=qm(e,t,i),this.featureFlags.setAnonymousDistinctId(o)):(t||i)&&this.setPersonProperties(t,i),e!==o&&(this.reloadFeatureFlags(),this.unregister(Nl))}
}
else ee.critical('The string "'+ro+'" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.');
else ee.error("Unique user id has not been set in posthog.identify")}
setPersonProperties(e,t){
if((e||t)&&this.Lr("posthog.setPersonProperties")){
var i=qm(this.get_distinct_id(),e,t);
this.wr!==i?(this.setPersonPropertiesForFlags(re({
}
,t||{
}
,e||{
}
)),this.capture("$set",{
$set:e||{
}
,$set_once:t||{
}
}
),this.wr=i):ee.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")}
}
group(e,t,i){
if(e&&t){
if(this.Lr("posthog.group")){
var o=this.getGroups();
o[e]!==t&&this.resetGroupPropertiesForFlags(e),this.register({
$groups:re({
}
,o,{
[e]:t}
)}
),i&&(this.capture("$groupidentify",{
$group_type:e,$group_key:t,$group_set:i}
),this.setGroupPropertiesForFlags({
[e]:i}
)),o[e]===t||i||this.reloadFeatureFlags()}
}
else ee.error("posthog.group requires a group type and group key")}
resetGroups(){
this.register({
$groups:{
}
}
),this.resetGroupPropertiesForFlags(),this.reloadFeatureFlags()}
setPersonPropertiesForFlags(e,t){
t===void 0&&(t=!0),this.featureFlags.setPersonPropertiesForFlags(e,t)}
resetPersonPropertiesForFlags(){
this.featureFlags.resetPersonPropertiesForFlags()}
setGroupPropertiesForFlags(e,t){
t===void 0&&(t=!0),this.Lr("posthog.setGroupPropertiesForFlags")&&this.featureFlags.setGroupPropertiesForFlags(e,t)}
resetGroupPropertiesForFlags(e){
this.featureFlags.resetGroupPropertiesForFlags(e)}
reset(e){
var t,i,o,a;
if(ee.info("reset"),!this.__loaded)return ee.uninitializedWarning("posthog.reset");
var u=this.get_property("$device_id");
if(this.consent.reset(),(t=this.persistence)==null||t.clear(),(i=this.sessionPersistence)==null||i.clear(),this.surveys.reset(),this.featureFlags.reset(),(o=this.persistence)==null||o.set_property(Hr,"anonymous"),(a=this.sessionManager)==null||a.resetSessionId(),this.wr=null,this.config.cookieless_mode==="always")this.register_once({
distinct_id:ro,$device_id:null}
,"");
else{
var c=this.config.get_device_id(En());
this.register_once({
distinct_id:c,$device_id:e?c:u}
,"")}
this.register({
$last_posthog_reset:new Date().toISOString()}
,1)}
get_distinct_id(){
return this.get_property("distinct_id")}
getGroups(){
return this.get_property("$groups")||{
}
}
get_session_id(){
var e,t;
return(e=(t=this.sessionManager)==null?void 0:t.checkAndGetSessionAndWindowId(!0).sessionId)!==null&&e!==void 0?e:""}
get_session_replay_url(e){
if(!this.sessionManager)return"";
var{
sessionId:t,sessionStartTimestamp:i}
=this.sessionManager.checkAndGetSessionAndWindowId(!0),o=this.requestRouter.endpointFor("ui","/project/"+this.config.token+"/replay/"+t);
if(e!=null&&e.withTimestamp&&i){
var a,u=(a=e.timestampLookBack)!==null&&a!==void 0?a:10;
if(!i)return o;
o+="?t="+Math.max(Math.floor((new Date().getTime()-i)/1e3)-u,0)}
return o}
alias(e,t){
return e===this.get_property(Hy)?(ee.critical("Attempting to create alias for existing People user - aborting."),-2):this.Lr("posthog.alias")?(Y(t)&&(t=this.get_distinct_id()),e!==t?(this.Nr(go,e),this.capture("$create_alias",{
alias:e,distinct_id:t}
)):(ee.warn("alias matches current distinct_id - skipping api call."),this.identify(e),-1)):void 0}
set_config(e){
var t=re({
}
,this.config);
if(Ct(e)){
var i,o,a,u,c;
ot(this.config,n_(e));
var f=this.kr();
(i=this.persistence)==null||i.update_config(this.config,t,f),this.sessionPersistence=this.config.persistence==="sessionStorage"||this.config.persistence==="memory"?this.persistence:new $d(re({
}
,this.config,{
persistence:"sessionStorage"}
),f);
var h=this.Sr(this.config.debug);
Sn(h)&&(this.config.debug=h),Sn(this.config.debug)&&(this.config.debug?(zr.DEBUG=!0,et.H()&&et.G("ph_debug","true"),ee.info("set_config",{
config:e,oldConfig:t,newConfig:re({
}
,this.config)}
)):(zr.DEBUG=!1,et.H()&&et.V("ph_debug"))),(o=this.sessionRecording)==null||o.startIfEnabledOrStop(),(a=this.autocapture)==null||a.startIfEnabled(),(u=this.heatmaps)==null||u.startIfEnabled(),this.surveys.loadIfEnabled(),this.Ur(),(c=this.externalIntegrations)==null||c.startIfEnabledOrStop()}
}
startSessionRecording(e){
var t=e===!0,i={
sampling:t||!(e==null||!e.sampling),linked_flag:t||!(e==null||!e.linked_flag),url_trigger:t||!(e==null||!e.url_trigger),event_trigger:t||!(e==null||!e.event_trigger)}
;
if(Object.values(i).some(Boolean)){
var o,a,u,c,f;
(o=this.sessionManager)==null||o.checkAndGetSessionAndWindowId(),i.sampling&&((a=this.sessionRecording)==null||a.overrideSampling()),i.linked_flag&&((u=this.sessionRecording)==null||u.overrideLinkedFlag()),i.url_trigger&&((c=this.sessionRecording)==null||c.overrideTrigger("url")),i.event_trigger&&((f=this.sessionRecording)==null||f.overrideTrigger("event"))}
this.set_config({
disable_session_recording:!1}
)}
stopSessionRecording(){
this.set_config({
disable_session_recording:!0}
)}
sessionRecordingStarted(){
var e;
return!((e=this.sessionRecording)==null||!e.started)}
captureException(e,t){
var i=new Error("PostHog syntheticException"),o=this.exceptions.buildProperties(e,{
handled:!0,syntheticException:i}
);
return this.exceptions.sendExceptionEvent(re({
}
,o,t))}
loadToolbar(e){
return this.toolbar.loadToolbar(e)}
get_property(e){
var t;
return(t=this.persistence)==null?void 0:t.props[e]}
getSessionProperty(e){
var t;
return(t=this.sessionPersistence)==null?void 0:t.props[e]}
toString(){
var e,t=(e=this.config.name)!==null&&e!==void 0?e:Gi;
return t!==Gi&&(t=Gi+"."+t),t}
_isIdentified(){
var e,t;
return((e=this.persistence)==null?void 0:e.get_property(Hr))==="identified"||((t=this.sessionPersistence)==null?void 0:t.get_property(Hr))==="identified"}
jr(){
var e,t;
return!(this.config.person_profiles==="never"||this.config.person_profiles==="identified_only"&&!this._isIdentified()&&Ki(this.getGroups())&&((e=this.persistence)==null||(e=e.props)==null||!e[go])&&((t=this.persistence)==null||(t=t.props)==null||!t[Fl]))}
Mr(){
return this.config.capture_pageleave===!0||this.config.capture_pageleave==="if_capture_pageview"&&(this.config.capture_pageview===!0||this.config.capture_pageview==="history_change")}
createPersonProfile(){
this.jr()||this.Lr("posthog.createPersonProfile")&&this.setPersonProperties({
}
,{
}
)}
Lr(e){
return this.config.person_profiles==="never"?(ee.error(e+' was called, but process_person is set to "never". This call will be ignored.'),!1):(this.Nr(Fl,!0),!0)}
kr(){
if(this.config.cookieless_mode==="always")return!0;
var e=this.consent.isOptedOut(),t=this.config.opt_out_persistence_by_default||this.config.cookieless_mode==="on_reject";
return this.config.disable_persistence||e&&!!t}
Ur(){
var e,t,i,o,a=this.kr();
return((e=this.persistence)==null?void 0:e.wi)!==a&&((i=this.persistence)==null||i.set_disabled(a)),((t=this.sessionPersistence)==null?void 0:t.wi)!==a&&((o=this.sessionPersistence)==null||o.set_disabled(a)),a}
opt_in_capturing(e){
if(this.config.cookieless_mode!=="always"){
var t,i;
this.config.cookieless_mode==="on_reject"&&this.consent.isExplicitlyOptedOut()&&(this.reset(!0),(t=this.sessionManager)==null||t.destroy(),this.sessionManager=new Xm(this),this.persistence&&(this.sessionPropsManager=new Qm(this,this.sessionManager,this.persistence)),this.sessionRecording=new t_(this),this.sessionRecording.startIfEnabledOrStop()),this.consent.optInOut(!0),this.Ur(),this.Or(),this.config.cookieless_mode=="on_reject"&&this.surveys.loadIfEnabled(),(Y(e==null?void 0:e.captureEventName)||e!=null&&e.captureEventName)&&this.capture((i=e==null?void 0:e.captureEventName)!==null&&i!==void 0?i:"$opt_in",e==null?void 0:e.captureProperties,{
send_instantly:!0}
),this.config.capture_pageview&&this.Fr()}
else ee.warn('Consent opt in/out is not valid with cookieless_mode="always" and will be ignored')}
opt_out_capturing(){
var e,t;
this.config.cookieless_mode!=="always"?(this.config.cookieless_mode==="on_reject"&&this.consent.isOptedIn()&&this.reset(!0),this.consent.optInOut(!1),this.Ur(),this.config.cookieless_mode==="on_reject"&&(this.register({
distinct_id:ro,$device_id:null}
),(e=this.sessionManager)==null||e.destroy(),this.sessionManager=void 0,this.sessionPropsManager=void 0,(t=this.sessionRecording)==null||t.stopRecording(),this.sessionRecording=void 0,this.Fr())):ee.warn('Consent opt in/out is not valid with cookieless_mode="always" and will be ignored')}
has_opted_in_capturing(){
return this.consent.isOptedIn()}
has_opted_out_capturing(){
return this.consent.isOptedOut()}
get_explicit_consent_status(){
var e=this.consent.consent;
return e===qr.GRANTED?"granted":e===qr.DENIED?"denied":"pending"}
is_capturing(){
return this.config.cookieless_mode==="always"||(this.config.cookieless_mode==="on_reject"?this.consent.isExplicitlyOptedOut()||this.consent.isOptedIn():!this.has_opted_out_capturing())}
clear_opt_in_out_capturing(){
this.consent.reset(),this.Ur()}
_is_bot(){
return Yt?U0(Yt,this.config.custom_blocked_useragents):void 0}
Fr(){
X&&(X.visibilityState==="visible"?this.mr||(this.mr=!0,this.capture("$pageview",{
title:X.title}
,{
send_instantly:!0}
),this.yr&&(X.removeEventListener("visibilitychange",this.yr),this.yr=null)):this.yr||(this.yr=this.Fr.bind(this),ut(X,"visibilitychange",this.yr)))}
debug(e){
e===!1?(D==null||D.console.log("You've disabled debug mode."),this.set_config({
debug:!1}
)):(D==null||D.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."),this.set_config({
debug:!0}
))}
M(){
var e,t,i,o,a,u,c,f=this.Er||{
}
;
return"advanced_disable_flags"in f?!!f.advanced_disable_flags:this.config.advanced_disable_flags!==!1?!!this.config.advanced_disable_flags:this.config.advanced_disable_decide===!0?(ee.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."),!0):(i="advanced_disable_decide",o=!1,a=ee,u=(t="advanced_disable_flags")in(e=f)&&!Y(e[t]),c=i in e&&!Y(e[i]),u?e[t]:c?(a&&a.warn("Config field '"+i+"' is deprecated. Please use '"+t+"' instead. The old field will be removed in a future major version."),e[i]):o)}
Dr(e){
if(qe(this.config.before_send))return e;
var t=Ve(this.config.before_send)?this.config.before_send:[this.config.before_send],i=e;
for(var o of t){
if(i=o(i),qe(i)){
var a="Event '"+e.event+"' was rejected in beforeSend function";
return tT(e.event)?ee.warn(a+". This can cause unexpected behavior."):ee.info(a),null}
i.properties&&!Ki(i.properties)||ee.warn("Event '"+e.event+"' has no properties after beforeSend function, this is likely an error.")}
return i}
getPageViewId(){
var e;
return(e=this.pageViewManager.Vt)==null?void 0:e.pageViewId}
captureTraceFeedback(e,t){
this.capture("$ai_feedback",{
$ai_trace_id:String(e),$ai_feedback_text:t}
)}
captureTraceMetric(e,t,i){
this.capture("$ai_metric",{
$ai_trace_id:String(e),$ai_metric_name:t,$ai_metric_value:String(i)}
)}
Sr(e){
var t=Sn(e)&&!e,i=et.H()&&et.q("ph_debug")==="true";
return!t&&(!!i||e)}
}
(function(r,e){
for(var t=0;
t<e.length;
t++)r.prototype[e[t]]=xT(r.prototype[e[t]])}
)(su,["identify"]);
var i_,ri=(i_=xo[Gi]=new su,(function(){
function r(){
r.done||(r.done=!0,B0=!1,Ue(xo,(function(e){
e._dom_loaded()}
)))}
X!=null&&X.addEventListener?X.readyState==="complete"?r():ut(X,"DOMContentLoaded",r,{
capture:!1}
):D&&ee.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")}
)(),i_);
const z0="apps22",aC=5,H0="categories1",lC=5,Df="/apps/GET_LOCAL_APPS",q0="/apps/GET_APPS",Nf="/apps/GET_LOCAL_CATEGORIES",V0="/apps/GET_CATEGORIES",uC="/apps/POST_FAVORITE_APP",cC="/apps/GET_FAVORITE_APPS",dC="/apps/SET_GAME_PLAYED";
function eR(r,e){
const t=Re.from("apps_played").upsert({
app_id:r,user_id:e,updated_at:new Date().toISOString()}
,{
onConflict:["app_id","user_id"]}
);
return Be(t,dC,null)}
async function fC(){
const e=await(await fetch($E)).json();
return console.log("got backup apps"),e}
async function hC(){
const e=await(await fetch(LE)).json();
return console.log("got backup categories"),e}
async function tR(){
const r=await Re.rpc("get_apps_top_weekly");
return r.error!==null?null:r.data}
function pC(){
let r=null;
if((r=ui(H0,lC))!==null)return console.log("got categories from LOCAL STORAGE"),{
type:Nf,payload:r}
;
{
const e=Re.from("categories").select("*");
return async function(t){
try{
await Be(e,V0,["Categories"],{
errorMsg:"Error getting categories, SUPABASE failed. Please contact support! We are happy to try and fix this for you."}
)(t)}
catch(i){
console.error("supabase failed, getting backup categories",i),t({
type:Nf,payload:await hC()}
);
return}
}
}
}
function gC(){
let r=null;
if((r=ui(z0,aC))!==null)return console.log("got apps from LOCAL STORAGE"),{
type:Df,payload:r}
;
{
const e=Re.rpc("get_apps_ordered_by_title");
return async function(t){
try{
await Be(e,q0,["AppList"],{
errorMsg:"Error getting apps, SUPABASE failed. Please contact support! We are happy to try and fix this for you."}
)(t)}
catch(i){
ri.capture("get_apps_failed"),console.error("supabase failed, getting backup apps",i),t({
type:Df,payload:await fC()}
);
return}
}
}
}
const vC={
apps:null,favoriteApps:null,categories:null}
;
function mC(r=vC,e){
var t;
switch(e.type){
case q0:return console.log("got apps from API"),Xn(e.payload,z0),{
...r,apps:e.payload}
;
case Df:return console.log("got apps from LOCAL STORAGE"),{
...r,apps:e.payload}
;
case uC:return{
...r,favoriteApps:NE(r.favoriteApps,(t=e.payload)==null?void 0:t[0])}
;
case cC:return{
...r,favoriteApps:e.payload}
;
case V0:return console.log("got categories from API"),Xn(e.payload,H0),{
...r,categories:e.payload}
;
case Nf:return console.log("got categories from LOCAL STORAGE"),{
...r,categories:e.payload}
;
default:return r}
}
function rR(r){
return r.appState.apps}
function nR(r){
return r.appState.categories}
function iR(r){
const e=r.upvotes??0,t=r.downvotes??0,i=e+t;
return i===0?{
rating:3.5,totalVotes:0}
:{
rating:e/i*5,totalVotes:i}
}
const ph="auth/EDIT_CURRENT_USER",W0="auth/SIGN_OUT";
async function sR(r){
const{
data:e,error:t}
=await Re.auth.resetPasswordForEmail(r,{
redirectTo:`https://${
window.location.hostname}
/change-password`}
);
return t?(console.error("Reset email error",t),{
ok:!1,error:t}
):{
ok:!0,data:e}
}
function _C(){
const r=Re.auth.getUser();
return Be(r,ph,["Auth"],{
hideError:!0}
)}
function yC(r){
return{
type:ph,payload:r}
}
function oR(){
const r=Re.auth.signOut();
return Be(r,W0,["AuthIcon"])}
function wC(r){
const e=Re.rpc("increment_time_spent",{
user_id:r,increment_value:5}
);
return Be(e,null,null)}
const AC={
user:null}
;
function bC(r=AC,e){
var t;
switch(e.type){
case ph:return{
...r,user:(t=e.payload)==null?void 0:t.user}
;
case W0:return window.location.reload(),{
...r,user:null}
;
default:return r}
}
function G0(r){
return r.auth.user}
const K0="profile/GET_PROFILE",EC="no profile",kC={
profile:null}
;
async function aR(r){
const{
data:e}
=await Re.from("apps_played").select("user_id, updated_at, app_id, my_users!inner(user_id)").eq("my_users.user_id",r).order("updated_at",{
ascending:!1}
).limit(6);
return e}
function On(r){
const e=gh(r());
if(e!=null&&e.user_id)return e}
function ou(r){
const e=Re.rpc("get_leaderboard_data",{
target_user_id:r}
).single();
return async function(t){
try{
const i=await Be(e,K0,["Profile"],{
hideError:!0}
)(t);
if(i instanceof Error)throw i;
return i}
catch(i){
console.log("error in getProfile, trying creating profile",i);
try{
t(SC(r,Math.random().toString(36).slice(0,jE),x_))}
catch(o){
throw Ae.error("Failed to get profile, and failed to create profile"),o}
}
}
}
function lR(r=null){
return r||(r=x_),async function(e,t){
const i=On(t);
if(!i)return Ae.info("Hey! You Must Be Logged In To Do That!"),"not logged in";
const o=i.user_id,a={
user_id:o,icon:r}
,u=Re.from("my_users").update([a]).eq("user_id",o).select().single();
await Be(u,null,["Profile"],{
noticeOfSuccess:"Profile icon changed"}
)(e),await ou(o)(e)}
}
function SC(r,e,t=null,i=null){
const o={
user_id:r,username:e,user_about:i}
;
return t&&(o.icon=t),async function(a){
const u=Re.from("my_users").upsert([o]);
await Be(u,null,["Profile"],{
noticeOfSuccess:"Profile updated"}
)(a),await ou(r)(a)}
}
function uR(r,e){
return async function(t,i){
const o=On(i);
if(!o)return Ae.info("Hey! You Must Be Logged In To Do That!"),"not logged in";
const a=o.user_id,u=Re.from("my_users").update({
where_from:r,who_from:e}
).eq("user_id",a);
await Be(u,null,null,{
noticeOfSuccess:"Onboarding completed"}
)(t),await ou(a)(t)}
}
function TC(r=kC,e){
switch(e.type){
case K0:return{
...r,profile:e.payload||EC}
;
default:return r}
}
function gh(r){
var e;
return(e=r.profileState)==null?void 0:e.profile}
const xC="2025-11-016T00:00:00Z",cR="2026-01-10T00:00:00Z",dR=3,fR="🎄Winter Wonderland🎄",J0="/coin/CHANGE_COINS",Y0="/coin/GET_COINS",Q0="/coin/GET_COINS_GAINED_THIS_BATTLE_PASS";
function au(r){
return async function(e,t){
const i=On(t);
if(!i)return Ae.info("Hey! You Must Be Logged In To Do That!"),"not logged in";
let{
amt:o,why:a}
=r;
if(o>0){
const c=LC(t());
c&&(c!=null&&c.current_streak)&&c.current_streak>0&&(o=o*2,a+="_(double_streak)")}
const u=Re.from("coins_transactions").insert([{
user_id:i.user_id,amt:o,why:a,created_at:new Date().toISOString()}
]).select().single();
return Be(u,J0,["Coins"])(e)}
}
function CC(){
return async function(r,e){
const t=On(e);
if(!t)return Ae.info("Hey! You Must Be Logged In To Do That!"),"not logged in";
const i=Re.rpc("get_coin_amt",{
p_user_id:t.user_id}
);
return Be(i,Y0,["Coins"])(r)}
}
function hR(r){
const e=Re.rpc("get_coins_gained",{
p_user_id:r,start_date:xC}
);
return Be(e,Q0,["BattlePass"])}
const PC={
coins:0,coinsGainedThisBattlePass:0}
;
function OC(r=PC,e){
var t,i,o,a;
switch(e.type){
case Q0:return{
...r,coinsGainedThisBattlePass:((t=e.payload)==null?void 0:t[0].coins_gained)||0}
;
case Y0:return{
...r,coins:e.payload||0}
;
case J0:return{
...r,coins:r.coins+((i=e.payload)==null?void 0:i.amt),coinsGainedThisBattlePass:r.coinsGainedThisBattlePass+(((o=e.payload)==null?void 0:o.amt)>0?(a=e.payload)==null?void 0:a.amt:0)}
;
default:return r}
}
function RC(r){
var e;
return(e=r.coinState)==null?void 0:e.coins}
function pR(r){
var e;
return(e=r.coinState)==null?void 0:e.coinsGainedThisBattlePass}
const vh="/streak/GET_STREAK_DATA";
function gR(r,e,t){
return async i=>{
if(!await ME())return;
i(au(Gf.streak_claim));
const a=new Date().toISOString().slice(0,19),u=Re.from("streak").upsert([{
user_id:r,current_streak:e+1,longest_streak:e+1>t?e+1:t,last_claim:a}
]).select();
return Be(u,[vh],["Streak"])(i),!0}
}
function IC(r){
const e=Re.from("streak").select("*").eq("user_id",r);
return Be(e,vh,["Streak"])}
const jC={
streak:null}
;
function $C(r=jC,e){
var t;
switch(e.type){
case vh:return{
...r,streak:(t=e.payload)==null?void 0:t[0]}
;
default:return r}
}
function LC(r){
var e;
return((e=r.streakState)==null?void 0:e.streak)||null}
const X0="/items/GET_OWNED_ITEMS",Z0="/items/UNLOCK_ITEM",ew="/items/CHANGE_EQUIPPED_ITEM";
function DC(r,e={
silenceError:!1}
){
return async function(t,i){
const o=On(i);
if(!o)return Ae.info("Hey! You Must Be Logged In To Do That!"),"not logged in";
const a=C_.find(f=>f.id===r);
if(!a)return"item not found from consts";
const u=a.type;
u===z.coin&&t(au({
why:r,amt:a.price}
));
const c=Re.from("items_unlocked").insert([{
user_id:o.user_id,item:r,type:u,created_at:new Date().toISOString(),equipped:!1}
]).select();
return Be(c,Z0,["Items"],{
noticeOfSuccess:`Item ${
r}
 unlocked`,errorMsg:"Item not unlocked, You already have it",hideError:(e==null?void 0:e.silenceError)||!1}
)(t)}
}
function NC(){
return async function(r,e){
const t=On(e);
if(!t)return Ae.info("Hey! You Must Be Logged In To Do That!"),"not logged in";
const i=Re.from("items_unlocked").select("*").eq("user_id",t.user_id);
return Be(i,X0,["Items"])(r)}
}
function vR(r,e,t){
return async function(i,o){
return On(o)?RC(o)<t?"not enough coins":(i(au({
...Gf.shop_purchase,amt:-t}
)),await i(DC(r)),"purchase failed"):(Ae.info("Hey! You Must Be Logged In To Do That!"),"not logged in")}
}
function mR(r,e){
return async function(t,i){
const o=On(i);
if(!o)return Ae.info("Hey! You Must Be Logged In To Do That!"),"not logged in";
const a=Re.from("items_unlocked").update({
equipped:e}
).eq("user_id",o.user_id).eq("item",r).select();
return Be(a,ew,["Items"])(t)}
}
const MC={
items:null}
;
function FC(r=MC,e){
switch(e.type){
case X0:return{
...r,items:e.payload||[]}
;
case Z0:return{
...r,items:[...r.items||[],...e.payload]}
;
case ew:return{
...r,items:(r.items||[]).map(t=>{
var i,o;
return t.item===((i=e.payload[0])==null?void 0:i.item)?{
...t,equipped:(o=e.payload[0])==null?void 0:o.equipped}
:t}
)}
;
default:return r}
}
function UC(r){
var e;
return(e=r.itemState)==null?void 0:e.items}
const tw="leaderboard/GET_APP_HIGH_SCORES",rw="leaderboard/GET_LOCAL_APP_HIGH_SCORES",nw="app_high_score_ver1";
function _R(r,e,t,i){
const o=Re.from("leaderboard_submissions").insert([{
user_id:r,app_id:e,score:t}
]).select();
return async function(a){
var h,g;
if(!i.name)throw new Error("image without name? impossible");
const u=(g=(h=await Be(o,null,"AppScoreForm")(a))==null?void 0:h[0])==null?void 0:g.id;
if(!u)throw new Error("Failed to insert the high score.");
const c=Re.storage.from("leaderboard_uploads").upload(`submissions/${
u}
_${
i.name}
`,i),f=await Be(c,null,"AppScoreForm",{
noticeOfSuccess:"submitted appScoreForm!",errorMsg:"failed to submit image for high score"}
)(a);
if(f instanceof Error){
const m=Re.from("leaderboard_submissions").delete({
count:1}
).eq("id",u);
throw await Be(m,null,"AppScoreForm")(a),new Error("Failed to insert image of high score, deleting high score upload now.")}
return f}
}
function yR(){
let r=null;
if((r=ui(nw,qo))!==null)return console.log("got app high scores from LOCAL STORAGE"),{
type:rw,payload:r}
;
const e=Re.rpc("get_app_high_scores");
return Be(e,tw,["AppScore"])}
const qo=1,iw="top_streaks_ver1",sw="top_time_spent_ver1",ow="top_apps_played_ver1",aw="top_coins_this_week_ver1",lw="leaderboard/GET_TOP_STREAKS",uw="leaderboard/GET_TOP_TIME_SPENT",cw="leaderboard/GET_TOP_APPS_PLAYED",dw="leaderboard/GET_TOP_COINS_THIS_WEEK",fw="leaderboard/GET_LOCAL_TOP_STREAKS",hw="leaderboard/GET_LOCAL_TOP_TIME_SPENT",pw="leaderboard/GET_LOCAL_TOP_APPS_PLAYED",gw="leaderboard/GET_LOCAL_TOP_COINS_THIS_WEEK";
function wR(){
let r=null;
if((r=ui(aw,qo))!==null)return console.log("got top coins this week from LOCAL STORAGE"),{
type:gw,payload:r}
;
const e=new Date;
e.setDate(e.getDate()-7);
const t=Re.rpc("get_coins_gained",{
start_date:e}
).limit(5);
return Be(t,dw,["topCoinsThisWeek"])}
function AR(){
let r=null;
if((r=ui(iw,qo))!==null)return console.log("got top streaks from LOCAL STORAGE"),{
type:fw,payload:r}
;
const e=Re.rpc("get_top_streaks").limit(5);
return Be(e,lw,["topStreaks"])}
function bR(){
let r=null;
if((r=ui(sw,qo))!==null)return console.log("got top time spent from LOCAL STORAGE"),{
type:hw,payload:r}
;
const e=Re.rpc("get_top_time_spent").limit(5);
return Be(e,uw,["topTimeSpent"])}
function ER(){
let r=null;
if((r=ui(ow,qo))!==null)return console.log("got top apps played from LOCAL STORAGE"),{
type:pw,payload:r}
;
const e=Re.rpc("get_apps_played_by_user").limit(5);
return Be(e,cw,["topAppsPlayed"])}
const BC={
appHighScores:null,topStreaks:null,topTimeSpent:null,topAppsPlayed:null,topCoinsThisWeek:null}
;
function zC(r=BC,e){
switch(e.type){
case tw:return Xn(e.payload,nw),{
...r,appHighScores:e.payload}
;
case rw:return{
...r,appHighScores:e.payload}
;
case lw:return Xn(e.payload,iw),{
...r,topStreaks:e.payload}
;
case fw:return{
...r,topStreaks:e.payload}
;
case uw:return Xn(e.payload,sw),{
...r,topTimeSpent:e.payload}
;
case hw:return{
...r,topTimeSpent:e.payload}
;
case cw:return Xn(e.payload,ow),{
...r,topAppsPlayed:e.payload}
;
case pw:return{
...r,topAppsPlayed:e.payload}
;
case dw:return Xn(e.payload,aw),{
...r,topCoinsThisWeek:e.payload}
;
case gw:return{
...r,topCoinsThisWeek:e.payload}
;
default:return r}
}
function kR(r){
return r.leaderboardState}
const vw="components/navbar/SET_SITE_NAME",mw="components/navbar/SET_SITE_NAME_CHANGED_BY_USER";
function HC(r){
return{
type:vw,payload:r}
}
function SR(r){
return{
type:mw,payload:r}
}
const qC={
siteName:"",siteNameChangedByUser:!1}
;
function VC(r=qC,e){
switch(e.type){
case vw:return{
...r,siteName:e.payload}
;
case mw:return{
...r,siteNameChangedByUser:e.payload}
;
default:return r}
}
function TR(r){
var e;
return(e=r==null?void 0:r.cloakState)==null?void 0:e.siteName}
function xR(r){
var e;
return((e=r==null?void 0:r.cloakState)==null?void 0:e.siteNameChangedByUser)||!1}
const WC=OE({
reducer:{
auth:bC,appState:mC,loading:zE,streakState:$C,coinState:OC,itemState:FC,profileState:TC,leaderboardState:zC,cloakState:VC}
,devTools:!1}
);
/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var s_="popstate";
function GC(r={
}
){
function e(i,o){
let{
pathname:a,search:u,hash:c}
=i.location;
return Mf("",{
pathname:a,search:u,hash:c}
,o.state&&o.state.usr||null,o.state&&o.state.key||"default")}
function t(i,o){
return typeof o=="string"?o:No(o)}
return JC(e,t,null,r)}
function tt(r,e){
if(r===!1||r===null||typeof r>"u")throw new Error(e)}
function _r(r,e){
if(!r){
typeof console<"u"&&console.warn(e);
try{
throw new Error(e)}
catch{
}
}
}
function KC(){
return Math.random().toString(36).substring(2,10)}
function o_(r,e){
return{
usr:r.state,key:r.key,idx:e}
}
function Mf(r,e,t=null,i){
return{
pathname:typeof r=="string"?r:r.pathname,search:"",hash:"",...typeof e=="string"?ds(e):e,state:t,key:e&&e.key||i||KC()}
}
function No({
pathname:r="/",search:e="",hash:t=""}
){
return e&&e!=="?"&&(r+=e.charAt(0)==="?"?e:"?"+e),t&&t!=="#"&&(r+=t.charAt(0)==="#"?t:"#"+t),r}
function ds(r){
let e={
}
;
if(r){
let t=r.indexOf("#");
t>=0&&(e.hash=r.substring(t),r=r.substring(0,t));
let i=r.indexOf("?");
i>=0&&(e.search=r.substring(i),r=r.substring(0,i)),r&&(e.pathname=r)}
return e}
function JC(r,e,t,i={
}
){
let{
window:o=document.defaultView,v5Compat:a=!1}
=i,u=o.history,c="POP",f=null,h=g();
h==null&&(h=0,u.replaceState({
...u.state,idx:h}
,""));
function g(){
return(u.state||{
idx:null}
).idx}
function m(){
c="POP";
let A=g(),C=A==null?null:A-h;
h=A,f&&f({
action:c,location:b.location,delta:C}
)}
function y(A,C){
c="PUSH";
let P=Mf(b.location,A,C);
h=g()+1;
let S=o_(P,h),$=b.createHref(P);
try{
u.pushState(S,"",$)}
catch(F){
if(F instanceof DOMException&&F.name==="DataCloneError")throw F;
o.location.assign($)}
a&&f&&f({
action:c,location:b.location,delta:1}
)}
function w(A,C){
c="REPLACE";
let P=Mf(b.location,A,C);
h=g();
let S=o_(P,h),$=b.createHref(P);
u.replaceState(S,"",$),a&&f&&f({
action:c,location:b.location,delta:0}
)}
function E(A){
return YC(A)}
let b={
get action(){
return c}
,get location(){
return r(o,u)}
,listen(A){
if(f)throw new Error("A history only accepts one active listener");
return o.addEventListener(s_,m),f=A,()=>{
o.removeEventListener(s_,m),f=null}
}
,createHref(A){
return e(o,A)}
,createURL:E,encodeLocation(A){
let C=E(A);
return{
pathname:C.pathname,search:C.search,hash:C.hash}
}
,push:y,replace:w,go(A){
return u.go(A)}
}
;
return b}
function YC(r,e=!1){
let t="http://localhost";
typeof window<"u"&&(t=window.location.origin!=="null"?window.location.origin:window.location.href),tt(t,"No window.location.(origin|href) available to create URL");
let i=typeof r=="string"?r:No(r);
return i=i.replace(/ $/,"%20"),!e&&i.startsWith("//")&&(i=t+i),new URL(i,t)}
function _w(r,e,t="/"){
return QC(r,e,t,!1)}
function QC(r,e,t,i){
let o=typeof e=="string"?ds(e):e,a=Kr(o.pathname||"/",t);
if(a==null)return null;
let u=yw(r);
XC(u);
let c=null;
for(let f=0;
c==null&&f<u.length;
++f){
let h=uP(a);
c=aP(u[f],h,i)}
return c}
function yw(r,e=[],t=[],i="",o=!1){
let a=(u,c,f=o,h)=>{
let g={
relativePath:h===void 0?u.path||"":h,caseSensitive:u.caseSensitive===!0,childrenIndex:c,route:u}
;
if(g.relativePath.startsWith("/")){
if(!g.relativePath.startsWith(i)&&f)return;
tt(g.relativePath.startsWith(i),`Absolute route path "${
g.relativePath}
" nested under path "${
i}
" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),g.relativePath=g.relativePath.slice(i.length)}
let m=Wr([i,g.relativePath]),y=t.concat(g);
u.children&&u.children.length>0&&(tt(u.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${
m}
".`),yw(u.children,e,y,m,f)),!(u.path==null&&!u.index)&&e.push({
path:m,score:sP(m,u.index),routesMeta:y}
)}
;
return r.forEach((u,c)=>{
var f;
if(u.path===""||!((f=u.path)!=null&&f.includes("?")))a(u,c);
else for(let h of ww(u.path))a(u,c,!0,h)}
),e}
function ww(r){
let e=r.split("/");
if(e.length===0)return[];
let[t,...i]=e,o=t.endsWith("?"),a=t.replace(/\?$/,"");
if(i.length===0)return o?[a,""]:[a];
let u=ww(i.join("/")),c=[];
return c.push(...u.map(f=>f===""?a:[a,f].join("/"))),o&&c.push(...u),c.map(f=>r.startsWith("/")&&f===""?"/":f)}
function XC(r){
r.sort((e,t)=>e.score!==t.score?t.score-e.score:oP(e.routesMeta.map(i=>i.childrenIndex),t.routesMeta.map(i=>i.childrenIndex)))}
var ZC=/^:[\w-]+$/,eP=3,tP=2,rP=1,nP=10,iP=-2,a_=r=>r==="*";
function sP(r,e){
let t=r.split("/"),i=t.length;
return t.some(a_)&&(i+=iP),e&&(i+=tP),t.filter(o=>!a_(o)).reduce((o,a)=>o+(ZC.test(a)?eP:a===""?rP:nP),i)}
function oP(r,e){
return r.length===e.length&&r.slice(0,-1).every((i,o)=>i===e[o])?r[r.length-1]-e[e.length-1]:0}
function aP(r,e,t=!1){
let{
routesMeta:i}
=r,o={
}
,a="/",u=[];
for(let c=0;
c<i.length;
++c){
let f=i[c],h=c===i.length-1,g=a==="/"?e:e.slice(a.length)||"/",m=Kl({
path:f.relativePath,caseSensitive:f.caseSensitive,end:h}
,g),y=f.route;
if(!m&&h&&t&&!i[i.length-1].route.index&&(m=Kl({
path:f.relativePath,caseSensitive:f.caseSensitive,end:!1}
,g)),!m)return null;
Object.assign(o,m.params),u.push({
params:o,pathname:Wr([a,m.pathname]),pathnameBase:hP(Wr([a,m.pathnameBase])),route:y}
),m.pathnameBase!=="/"&&(a=Wr([a,m.pathnameBase]))}
return u}
function Kl(r,e){
typeof r=="string"&&(r={
path:r,caseSensitive:!1,end:!0}
);
let[t,i]=lP(r.path,r.caseSensitive,r.end),o=e.match(t);
if(!o)return null;
let a=o[0],u=a.replace(/(.)\/+$/,"$1"),c=o.slice(1);
return{
params:i.reduce((h,{
paramName:g,isOptional:m}
,y)=>{
if(g==="*"){
let E=c[y]||"";
u=a.slice(0,a.length-E.length).replace(/(.)\/+$/,"$1")}
const w=c[y];
return m&&!w?h[g]=void 0:h[g]=(w||"").replace(/%2F/g,"/"),h}
,{
}
),pathname:a,pathnameBase:u,pattern:r}
}
function lP(r,e=!1,t=!0){
_r(r==="*"||!r.endsWith("*")||r.endsWith("/*"),`Route path "${
r}
" will be treated as if it were "${
r.replace(/\*$/,"/*")}
" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${
r.replace(/\*$/,"/*")}
".`);
let i=[],o="^"+r.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${
}
|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,c,f)=>(i.push({
paramName:c,isOptional:f!=null}
),f?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");
return r.endsWith("*")?(i.push({
paramName:"*"}
),o+=r==="*"||r==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?o+="\\/*$":r!==""&&r!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,e?void 0:"i"),i]}
function uP(r){
try{
return r.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}
catch(e){
return _r(!1,`The URL path "${
r}
" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${
e}
).`),r}
}
function Kr(r,e){
if(e==="/")return r;
if(!r.toLowerCase().startsWith(e.toLowerCase()))return null;
let t=e.endsWith("/")?e.length-1:e.length,i=r.charAt(t);
return i&&i!=="/"?null:r.slice(t)||"/"}
function cP(r,e="/"){
let{
pathname:t,search:i="",hash:o=""}
=typeof r=="string"?ds(r):r;
return{
pathname:t?t.startsWith("/")?t:dP(t,e):e,search:pP(i),hash:gP(o)}
}
function dP(r,e){
let t=e.replace(/\/+$/,"").split("/");
return r.split("/").forEach(o=>{
o===".."?t.length>1&&t.pop():o!=="."&&t.push(o)}
),t.length>1?t.join("/"):"/"}
function Nd(r,e,t,i){
return`Cannot include a '${
r}
' character in a manually specified \`to.${
e}
\` field [${
JSON.stringify(i)}
].  Please separate it out to the \`to.${
t}
\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}
function fP(r){
return r.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}
function Aw(r){
let e=fP(r);
return e.map((t,i)=>i===e.length-1?t.pathname:t.pathnameBase)}
function bw(r,e,t,i=!1){
let o;
typeof r=="string"?o=ds(r):(o={
...r}
,tt(!o.pathname||!o.pathname.includes("?"),Nd("?","pathname","search",o)),tt(!o.pathname||!o.pathname.includes("#"),Nd("#","pathname","hash",o)),tt(!o.search||!o.search.includes("#"),Nd("#","search","hash",o)));
let a=r===""||o.pathname==="",u=a?"/":o.pathname,c;
if(u==null)c=t;
else{
let m=e.length-1;
if(!i&&u.startsWith("..")){
let y=u.split("/");
for(;
y[0]==="..";
)y.shift(),m-=1;
o.pathname=y.join("/")}
c=m>=0?e[m]:"/"}
let f=cP(o,c),h=u&&u!=="/"&&u.endsWith("/"),g=(a||u===".")&&t.endsWith("/");
return!f.pathname.endsWith("/")&&(h||g)&&(f.pathname+="/"),f}
var Wr=r=>r.join("/").replace(/\/\/+/g,"/"),hP=r=>r.replace(/\/+$/,"").replace(/^\/*/,"/"),pP=r=>!r||r==="?"?"":r.startsWith("?")?r:"?"+r,gP=r=>!r||r==="#"?"":r.startsWith("#")?r:"#"+r;
function vP(r){
return r!=null&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.internal=="boolean"&&"data"in r}
var Ew=["POST","PUT","PATCH","DELETE"];
new Set(Ew);
var mP=["GET",...Ew];
new Set(mP);
var fs=x.createContext(null);
fs.displayName="DataRouter";
var lu=x.createContext(null);
lu.displayName="DataRouterState";
x.createContext(!1);
var kw=x.createContext({
isTransitioning:!1}
);
kw.displayName="ViewTransition";
var _P=x.createContext(new Map);
_P.displayName="Fetchers";
var yP=x.createContext(null);
yP.displayName="Await";
var Pr=x.createContext(null);
Pr.displayName="Navigation";
var Vo=x.createContext(null);
Vo.displayName="Location";
var Or=x.createContext({
outlet:null,matches:[],isDataRoute:!1}
);
Or.displayName="Route";
var mh=x.createContext(null);
mh.displayName="RouteError";
function wP(r,{
relative:e}
={
}
){
tt(Wo(),"useHref() may be used only in the context of a <Router> component.");
let{
basename:t,navigator:i}
=x.useContext(Pr),{
hash:o,pathname:a,search:u}
=Go(r,{
relative:e}
),c=a;
return t!=="/"&&(c=a==="/"?t:Wr([t,a])),i.createHref({
pathname:c,search:u,hash:o}
)}
function Wo(){
return x.useContext(Vo)!=null}
function Rr(){
return tt(Wo(),"useLocation() may be used only in the context of a <Router> component."),x.useContext(Vo).location}
var Sw="You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Tw(r){
x.useContext(Pr).static||x.useLayoutEffect(r)}
function xw(){
let{
isDataRoute:r}
=x.useContext(Or);
return r?jP():AP()}
function AP(){
tt(Wo(),"useNavigate() may be used only in the context of a <Router> component.");
let r=x.useContext(fs),{
basename:e,navigator:t}
=x.useContext(Pr),{
matches:i}
=x.useContext(Or),{
pathname:o}
=Rr(),a=JSON.stringify(Aw(i)),u=x.useRef(!1);
return Tw(()=>{
u.current=!0}
),x.useCallback((f,h={
}
)=>{
if(_r(u.current,Sw),!u.current)return;
if(typeof f=="number"){
t.go(f);
return}
let g=bw(f,JSON.parse(a),o,h.relative==="path");
r==null&&e!=="/"&&(g.pathname=g.pathname==="/"?e:Wr([e,g.pathname])),(h.replace?t.replace:t.push)(g,h.state,h)}
,[e,t,a,o,r])}
x.createContext(null);
function CR(){
let{
matches:r}
=x.useContext(Or),e=r[r.length-1];
return e?e.params:{
}
}
function Go(r,{
relative:e}
={
}
){
let{
matches:t}
=x.useContext(Or),{
pathname:i}
=Rr(),o=JSON.stringify(Aw(t));
return x.useMemo(()=>bw(r,JSON.parse(o),i,e==="path"),[r,o,i,e])}
function bP(r,e){
return Cw(r,e)}
function Cw(r,e,t,i,o){
var P;
tt(Wo(),"useRoutes() may be used only in the context of a <Router> component.");
let{
navigator:a}
=x.useContext(Pr),{
matches:u}
=x.useContext(Or),c=u[u.length-1],f=c?c.params:{
}
,h=c?c.pathname:"/",g=c?c.pathnameBase:"/",m=c&&c.route;
{
let S=m&&m.path||"";
Pw(h,!m||S.endsWith("*")||S.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${
h}
" (under <Route path="${
S}
">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${
S}
"> to <Route path="${
S==="/"?"*":`${
S}
/*`}
">.`)}
let y=Rr(),w;
if(e){
let S=typeof e=="string"?ds(e):e;
tt(g==="/"||((P=S.pathname)==null?void 0:P.startsWith(g)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${
g}
" but pathname "${
S.pathname}
" was given in the \`location\` prop.`),w=S}
else w=y;
let E=w.pathname||"/",b=E;
if(g!=="/"){
let S=g.replace(/^\//,"").split("/");
b="/"+E.replace(/^\//,"").split("/").slice(S.length).join("/")}
let A=_w(r,{
pathname:b}
);
_r(m||A!=null,`No routes matched location "${
w.pathname}
${
w.search}
${
w.hash}
" `),_r(A==null||A[A.length-1].route.element!==void 0||A[A.length-1].route.Component!==void 0||A[A.length-1].route.lazy!==void 0,`Matched leaf route at location "${
w.pathname}
${
w.search}
${
w.hash}
" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);
let C=xP(A&&A.map(S=>Object.assign({
}
,S,{
params:Object.assign({
}
,f,S.params),pathname:Wr([g,a.encodeLocation?a.encodeLocation(S.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:S.pathname]),pathnameBase:S.pathnameBase==="/"?g:Wr([g,a.encodeLocation?a.encodeLocation(S.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:S.pathnameBase])}
)),u,t,i,o);
return e&&C?x.createElement(Vo.Provider,{
value:{
location:{
pathname:"/",search:"",hash:"",state:null,key:"default",...w}
,navigationType:"POP"}
}
,C):C}
function EP(){
let r=IP(),e=vP(r)?`${
r.status}
 ${
r.statusText}
`:r instanceof Error?r.message:JSON.stringify(r),t=r instanceof Error?r.stack:null,i="rgba(200,200,200, 0.5)",o={
padding:"0.5rem",backgroundColor:i}
,a={
padding:"2px 4px",backgroundColor:i}
,u=null;
return console.error("Error handled by React Router default ErrorBoundary:",r),u=x.createElement(x.Fragment,null,x.createElement("p",null,"💿 Hey developer 👋"),x.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",x.createElement("code",{
style:a}
,"ErrorBoundary")," or"," ",x.createElement("code",{
style:a}
,"errorElement")," prop on your route.")),x.createElement(x.Fragment,null,x.createElement("h2",null,"Unexpected Application Error!"),x.createElement("h3",{
style:{
fontStyle:"italic"}
}
,e),t?x.createElement("pre",{
style:o}
,t):null,u)}
var kP=x.createElement(EP,null),SP=class extends x.Component{
constructor(r){
super(r),this.state={
location:r.location,revalidation:r.revalidation,error:r.error}
}
static getDerivedStateFromError(r){
return{
error:r}
}
static getDerivedStateFromProps(r,e){
return e.location!==r.location||e.revalidation!=="idle"&&r.revalidation==="idle"?{
error:r.error,location:r.location,revalidation:r.revalidation}
:{
error:r.error!==void 0?r.error:e.error,location:e.location,revalidation:r.revalidation||e.revalidation}
}
componentDidCatch(r,e){
this.props.unstable_onError?this.props.unstable_onError(r,e):console.error("React Router caught the following error during render",r)}
render(){
return this.state.error!==void 0?x.createElement(Or.Provider,{
value:this.props.routeContext}
,x.createElement(mh.Provider,{
value:this.state.error,children:this.props.component}
)):this.props.children}
}
;
function TP({
routeContext:r,match:e,children:t}
){
let i=x.useContext(fs);
return i&&i.static&&i.staticContext&&(e.route.errorElement||e.route.ErrorBoundary)&&(i.staticContext._deepestRenderedBoundaryId=e.route.id),x.createElement(Or.Provider,{
value:r}
,t)}
function xP(r,e=[],t=null,i=null,o=null){
if(r==null){
if(!t)return null;
if(t.errors)r=t.matches;
else if(e.length===0&&!t.initialized&&t.matches.length>0)r=t.matches;
else return null}
let a=r,u=t==null?void 0:t.errors;
if(u!=null){
let h=a.findIndex(g=>g.route.id&&(u==null?void 0:u[g.route.id])!==void 0);
tt(h>=0,`Could not find a matching route for errors on route IDs: ${
Object.keys(u).join(",")}
`),a=a.slice(0,Math.min(a.length,h+1))}
let c=!1,f=-1;
if(t)for(let h=0;
h<a.length;
h++){
let g=a[h];
if((g.route.HydrateFallback||g.route.hydrateFallbackElement)&&(f=h),g.route.id){
let{
loaderData:m,errors:y}
=t,w=g.route.loader&&!m.hasOwnProperty(g.route.id)&&(!y||y[g.route.id]===void 0);
if(g.route.lazy||w){
c=!0,f>=0?a=a.slice(0,f+1):a=[a[0]];
break}
}
}
return a.reduceRight((h,g,m)=>{
let y,w=!1,E=null,b=null;
t&&(y=u&&g.route.id?u[g.route.id]:void 0,E=g.route.errorElement||kP,c&&(f<0&&m===0?(Pw("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),w=!0,b=null):f===m&&(w=!0,b=g.route.hydrateFallbackElement||null)));
let A=e.concat(a.slice(0,m+1)),C=()=>{
let P;
return y?P=E:w?P=b:g.route.Component?P=x.createElement(g.route.Component,null):g.route.element?P=g.route.element:P=h,x.createElement(TP,{
match:g,routeContext:{
outlet:h,matches:A,isDataRoute:t!=null}
,children:P}
)}
;
return t&&(g.route.ErrorBoundary||g.route.errorElement||m===0)?x.createElement(SP,{
location:t.location,revalidation:t.revalidation,component:E,error:y,children:C(),routeContext:{
outlet:null,matches:A,isDataRoute:!0}
,unstable_onError:i}
):C()}
,null)}
function _h(r){
return`${
r}
 must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}
function CP(r){
let e=x.useContext(fs);
return tt(e,_h(r)),e}
function PP(r){
let e=x.useContext(lu);
return tt(e,_h(r)),e}
function OP(r){
let e=x.useContext(Or);
return tt(e,_h(r)),e}
function yh(r){
let e=OP(r),t=e.matches[e.matches.length-1];
return tt(t.route.id,`${
r}
 can only be used on routes that contain a unique "id"`),t.route.id}
function RP(){
return yh("useRouteId")}
function IP(){
var i;
let r=x.useContext(mh),e=PP("useRouteError"),t=yh("useRouteError");
return r!==void 0?r:(i=e.errors)==null?void 0:i[t]}
function jP(){
let{
router:r}
=CP("useNavigate"),e=yh("useNavigate"),t=x.useRef(!1);
return Tw(()=>{
t.current=!0}
),x.useCallback(async(o,a={
}
)=>{
_r(t.current,Sw),t.current&&(typeof o=="number"?r.navigate(o):await r.navigate(o,{
fromRouteId:e,...a}
))}
,[r,e])}
var l_={
}
;
function Pw(r,e,t){
!e&&!l_[r]&&(l_[r]=!0,_r(!1,t))}
x.memo($P);
function $P({
routes:r,future:e,state:t,unstable_onError:i}
){
return Cw(r,void 0,t,i,e)}
function De(r){
tt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}
function LP({
basename:r="/",children:e=null,location:t,navigationType:i="POP",navigator:o,static:a=!1}
){
tt(!Wo(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
let u=r.replace(/^\/*/,"/"),c=x.useMemo(()=>({
basename:u,navigator:o,static:a,future:{
}
}
),[u,o,a]);
typeof t=="string"&&(t=ds(t));
let{
pathname:f="/",search:h="",hash:g="",state:m=null,key:y="default"}
=t,w=x.useMemo(()=>{
let E=Kr(f,u);
return E==null?null:{
location:{
pathname:E,search:h,hash:g,state:m,key:y}
,navigationType:i}
}
,[u,f,h,g,m,y,i]);
return _r(w!=null,`<Router basename="${
u}
"> is not able to match the URL "${
f}
${
h}
${
g}
" because it does not start with the basename, so the <Router> won't render anything.`),w==null?null:x.createElement(Pr.Provider,{
value:c}
,x.createElement(Vo.Provider,{
children:e,value:w}
))}
function DP({
children:r,location:e}
){
return bP(Ff(r),e)}
function Ff(r,e=[]){
let t=[];
return x.Children.forEach(r,(i,o)=>{
if(!x.isValidElement(i))return;
let a=[...e,o];
if(i.type===x.Fragment){
t.push.apply(t,Ff(i.props.children,a));
return}
tt(i.type===De,`[${
typeof i.type=="string"?i.type:i.type.name}
] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),tt(!i.props.index||!i.props.children,"An index route cannot have child routes.");
let u={
id:i.props.id||a.join("-"),caseSensitive:i.props.caseSensitive,element:i.props.element,Component:i.props.Component,index:i.props.index,path:i.props.path,middleware:i.props.middleware,loader:i.props.loader,action:i.props.action,hydrateFallbackElement:i.props.hydrateFallbackElement,HydrateFallback:i.props.HydrateFallback,errorElement:i.props.errorElement,ErrorBoundary:i.props.ErrorBoundary,hasErrorBoundary:i.props.hasErrorBoundary===!0||i.props.ErrorBoundary!=null||i.props.errorElement!=null,shouldRevalidate:i.props.shouldRevalidate,handle:i.props.handle,lazy:i.props.lazy}
;
i.props.children&&(u.children=Ff(i.props.children,a)),t.push(u)}
),t}
var kl="get",Sl="application/x-www-form-urlencoded";
function uu(r){
return r!=null&&typeof r.tagName=="string"}
function NP(r){
return uu(r)&&r.tagName.toLowerCase()==="button"}
function MP(r){
return uu(r)&&r.tagName.toLowerCase()==="form"}
function FP(r){
return uu(r)&&r.tagName.toLowerCase()==="input"}
function UP(r){
return!!(r.metaKey||r.altKey||r.ctrlKey||r.shiftKey)}
function BP(r,e){
return r.button===0&&(!e||e==="_self")&&!UP(r)}
function Uf(r=""){
return new URLSearchParams(typeof r=="string"||Array.isArray(r)||r instanceof URLSearchParams?r:Object.keys(r).reduce((e,t)=>{
let i=r[t];
return e.concat(Array.isArray(i)?i.map(o=>[t,o]):[[t,i]])}
,[]))}
function zP(r,e){
let t=Uf(r);
return e&&e.forEach((i,o)=>{
t.has(o)||e.getAll(o).forEach(a=>{
t.append(o,a)}
)}
),t}
var yl=null;
function HP(){
if(yl===null)try{
new FormData(document.createElement("form"),0),yl=!1}
catch{
yl=!0}
return yl}
var qP=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);
function Md(r){
return r!=null&&!qP.has(r)?(_r(!1,`"${
r}
" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${
Sl}
"`),null):r}
function VP(r,e){
let t,i,o,a,u;
if(MP(r)){
let c=r.getAttribute("action");
i=c?Kr(c,e):null,t=r.getAttribute("method")||kl,o=Md(r.getAttribute("enctype"))||Sl,a=new FormData(r)}
else if(NP(r)||FP(r)&&(r.type==="submit"||r.type==="image")){
let c=r.form;
if(c==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
let f=r.getAttribute("formaction")||c.getAttribute("action");
if(i=f?Kr(f,e):null,t=r.getAttribute("formmethod")||c.getAttribute("method")||kl,o=Md(r.getAttribute("formenctype"))||Md(c.getAttribute("enctype"))||Sl,a=new FormData(c,r),!HP()){
let{
name:h,type:g,value:m}
=r;
if(g==="image"){
let y=h?`${
h}
.`:"";
a.append(`${
y}
x`,"0"),a.append(`${
y}
y`,"0")}
else h&&a.append(h,m)}
}
else{
if(uu(r))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
t=kl,i=null,o=Sl,u=r}
return a&&o==="text/plain"&&(u=a,a=void 0),{
action:i,method:t.toLowerCase(),encType:o,formData:a,body:u}
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function wh(r,e){
if(r===!1||r===null||typeof r>"u")throw new Error(e)}
function WP(r,e,t){
let i=typeof r=="string"?new URL(r,typeof window>"u"?"server://singlefetch/":window.location.origin):r;
return i.pathname==="/"?i.pathname=`_root.${
t}
`:e&&Kr(i.pathname,e)==="/"?i.pathname=`${
e.replace(/\/$/,"")}
/_root.${
t}
`:i.pathname=`${
i.pathname.replace(/\/$/,"")}
.${
t}
`,i}
async function GP(r,e){
if(r.id in e)return e[r.id];
try{
let t=await import(r.module);
return e[r.id]=t,t}
catch(t){
return console.error(`Error loading route module \`${
r.module}
\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{
}
)}
}
function KP(r){
return r==null?!1:r.href==null?r.rel==="preload"&&typeof r.imageSrcSet=="string"&&typeof r.imageSizes=="string":typeof r.rel=="string"&&typeof r.href=="string"}
async function JP(r,e,t){
let i=await Promise.all(r.map(async o=>{
let a=e.routes[o.route.id];
if(a){
let u=await GP(a,t);
return u.links?u.links():[]}
return[]}
));
return ZP(i.flat(1).filter(KP).filter(o=>o.rel==="stylesheet"||o.rel==="preload").map(o=>o.rel==="stylesheet"?{
...o,rel:"prefetch",as:"style"}
:{
...o,rel:"prefetch"}
))}
function u_(r,e,t,i,o,a){
let u=(f,h)=>t[h]?f.route.id!==t[h].route.id:!0,c=(f,h)=>{
var g;
return t[h].pathname!==f.pathname||((g=t[h].route.path)==null?void 0:g.endsWith("*"))&&t[h].params["*"]!==f.params["*"]}
;
return a==="assets"?e.filter((f,h)=>u(f,h)||c(f,h)):a==="data"?e.filter((f,h)=>{
var m;
let g=i.routes[f.route.id];
if(!g||!g.hasLoader)return!1;
if(u(f,h)||c(f,h))return!0;
if(f.route.shouldRevalidate){
let y=f.route.shouldRevalidate({
currentUrl:new URL(o.pathname+o.search+o.hash,window.origin),currentParams:((m=t[0])==null?void 0:m.params)||{
}
,nextUrl:new URL(r,window.origin),nextParams:f.params,defaultShouldRevalidate:!0}
);
if(typeof y=="boolean")return y}
return!0}
):[]}
function YP(r,e,{
includeHydrateFallback:t}
={
}
){
return QP(r.map(i=>{
let o=e.routes[i.route.id];
if(!o)return[];
let a=[o.module];
return o.clientActionModule&&(a=a.concat(o.clientActionModule)),o.clientLoaderModule&&(a=a.concat(o.clientLoaderModule)),t&&o.hydrateFallbackModule&&(a=a.concat(o.hydrateFallbackModule)),o.imports&&(a=a.concat(o.imports)),a}
).flat(1))}
function QP(r){
return[...new Set(r)]}
function XP(r){
let e={
}
,t=Object.keys(r).sort();
for(let i of t)e[i]=r[i];
return e}
function ZP(r,e){
let t=new Set;
return new Set(e),r.reduce((i,o)=>{
let a=JSON.stringify(XP(o));
return t.has(a)||(t.add(a),i.push({
key:a,link:o}
)),i}
,[])}
function Ow(){
let r=x.useContext(fs);
return wh(r,"You must render this element inside a <DataRouterContext.Provider> element"),r}
function eO(){
let r=x.useContext(lu);
return wh(r,"You must render this element inside a <DataRouterStateContext.Provider> element"),r}
var Ah=x.createContext(void 0);
Ah.displayName="FrameworkContext";
function Rw(){
let r=x.useContext(Ah);
return wh(r,"You must render this element inside a <HydratedRouter> element"),r}
function tO(r,e){
let t=x.useContext(Ah),[i,o]=x.useState(!1),[a,u]=x.useState(!1),{
onFocus:c,onBlur:f,onMouseEnter:h,onMouseLeave:g,onTouchStart:m}
=e,y=x.useRef(null);
x.useEffect(()=>{
if(r==="render"&&u(!0),r==="viewport"){
let b=C=>{
C.forEach(P=>{
u(P.isIntersecting)}
)}
,A=new IntersectionObserver(b,{
threshold:.5}
);
return y.current&&A.observe(y.current),()=>{
A.disconnect()}
}
}
,[r]),x.useEffect(()=>{
if(i){
let b=setTimeout(()=>{
u(!0)}
,100);
return()=>{
clearTimeout(b)}
}
}
,[i]);
let w=()=>{
o(!0)}
,E=()=>{
o(!1),u(!1)}
;
return t?r!=="intent"?[a,y,{
}
]:[a,y,{
onFocus:uo(c,w),onBlur:uo(f,E),onMouseEnter:uo(h,w),onMouseLeave:uo(g,E),onTouchStart:uo(m,w)}
]:[!1,y,{
}
]}
function uo(r,e){
return t=>{
r&&r(t),t.defaultPrevented||e(t)}
}
function rO({
page:r,...e}
){
let{
router:t}
=Ow(),i=x.useMemo(()=>_w(t.routes,r,t.basename),[t.routes,r,t.basename]);
return i?x.createElement(iO,{
page:r,matches:i,...e}
):null}
function nO(r){
let{
manifest:e,routeModules:t}
=Rw(),[i,o]=x.useState([]);
return x.useEffect(()=>{
let a=!1;
return JP(r,e,t).then(u=>{
a||o(u)}
),()=>{
a=!0}
}
,[r,e,t]),i}
function iO({
page:r,matches:e,...t}
){
let i=Rr(),{
manifest:o,routeModules:a}
=Rw(),{
basename:u}
=Ow(),{
loaderData:c,matches:f}
=eO(),h=x.useMemo(()=>u_(r,e,f,o,i,"data"),[r,e,f,o,i]),g=x.useMemo(()=>u_(r,e,f,o,i,"assets"),[r,e,f,o,i]),m=x.useMemo(()=>{
if(r===i.pathname+i.search+i.hash)return[];
let E=new Set,b=!1;
if(e.forEach(C=>{
var S;
let P=o.routes[C.route.id];
!P||!P.hasLoader||(!h.some($=>$.route.id===C.route.id)&&C.route.id in c&&((S=a[C.route.id])!=null&&S.shouldRevalidate)||P.hasClientLoader?b=!0:E.add(C.route.id))}
),E.size===0)return[];
let A=WP(r,u,"data");
return b&&E.size>0&&A.searchParams.set("_routes",e.filter(C=>E.has(C.route.id)).map(C=>C.route.id).join(",")),[A.pathname+A.search]}
,[u,c,i,o,h,e,r,a]),y=x.useMemo(()=>YP(g,o),[g,o]),w=nO(g);
return x.createElement(x.Fragment,null,m.map(E=>x.createElement("link",{
key:E,rel:"prefetch",as:"fetch",href:E,...t}
)),y.map(E=>x.createElement("link",{
key:E,rel:"modulepreload",href:E,...t}
)),w.map(({
key:E,link:b}
)=>x.createElement("link",{
key:E,nonce:t.nonce,...b}
)))}
function sO(...r){
return e=>{
r.forEach(t=>{
typeof t=="function"?t(e):t!=null&&(t.current=e)}
)}
}
var Iw=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";
try{
Iw&&(window.__reactRouterVersion="7.9.4")}
catch{
}
function oO({
basename:r,children:e,window:t}
){
let i=x.useRef();
i.current==null&&(i.current=GC({
window:t,v5Compat:!0}
));
let o=i.current,[a,u]=x.useState({
action:o.action,location:o.location}
),c=x.useCallback(f=>{
x.startTransition(()=>u(f))}
,[u]);
return x.useLayoutEffect(()=>o.listen(c),[o,c]),x.createElement(LP,{
basename:r,children:e,location:a.location,navigationType:a.action,navigator:o}
)}
var jw=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,$w=x.forwardRef(function({
onClick:e,discover:t="render",prefetch:i="none",relative:o,reloadDocument:a,replace:u,state:c,target:f,to:h,preventScrollReset:g,viewTransition:m,...y}
,w){
let{
basename:E}
=x.useContext(Pr),b=typeof h=="string"&&jw.test(h),A,C=!1;
if(typeof h=="string"&&b&&(A=h,Iw))try{
let le=new URL(window.location.href),_e=h.startsWith("//")?new URL(le.protocol+h):new URL(h),xe=Kr(_e.pathname,E);
_e.origin===le.origin&&xe!=null?h=xe+_e.search+_e.hash:C=!0}
catch{
_r(!1,`<Link to="${
h}
"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}
let P=wP(h,{
relative:o}
),[S,$,F]=tO(i,y),H=cO(h,{
replace:u,state:c,target:f,preventScrollReset:g,relative:o,viewTransition:m}
);
function V(le){
e&&e(le),le.defaultPrevented||H(le)}
let G=x.createElement("a",{
...y,...F,href:A||P,onClick:C||a?e:V,ref:sO(w,$),target:f,"data-discover":!b&&t==="render"?"true":void 0}
);
return S&&!b?x.createElement(x.Fragment,null,G,x.createElement(rO,{
page:P}
)):G}
);
$w.displayName="Link";
var aO=x.forwardRef(function({
"aria-current":e="page",caseSensitive:t=!1,className:i="",end:o=!1,style:a,to:u,viewTransition:c,children:f,...h}
,g){
let m=Go(u,{
relative:h.relative}
),y=Rr(),w=x.useContext(lu),{
navigator:E,basename:b}
=x.useContext(Pr),A=w!=null&&gO(m)&&c===!0,C=E.encodeLocation?E.encodeLocation(m).pathname:m.pathname,P=y.pathname,S=w&&w.navigation&&w.navigation.location?w.navigation.location.pathname:null;
t||(P=P.toLowerCase(),S=S?S.toLowerCase():null,C=C.toLowerCase()),S&&b&&(S=Kr(S,b)||S);
const $=C!=="/"&&C.endsWith("/")?C.length-1:C.length;
let F=P===C||!o&&P.startsWith(C)&&P.charAt($)==="/",H=S!=null&&(S===C||!o&&S.startsWith(C)&&S.charAt(C.length)==="/"),V={
isActive:F,isPending:H,isTransitioning:A}
,G=F?e:void 0,le;
typeof i=="function"?le=i(V):le=[i,F?"active":null,H?"pending":null,A?"transitioning":null].filter(Boolean).join(" ");
let _e=typeof a=="function"?a(V):a;
return x.createElement($w,{
...h,"aria-current":G,className:le,ref:g,style:_e,to:u,viewTransition:c}
,typeof f=="function"?f(V):f)}
);
aO.displayName="NavLink";
var lO=x.forwardRef(({
discover:r="render",fetcherKey:e,navigate:t,reloadDocument:i,replace:o,state:a,method:u=kl,action:c,onSubmit:f,relative:h,preventScrollReset:g,viewTransition:m,...y}
,w)=>{
let E=hO(),b=pO(c,{
relative:h}
),A=u.toLowerCase()==="get"?"get":"post",C=typeof c=="string"&&jw.test(c),P=S=>{
if(f&&f(S),S.defaultPrevented)return;
S.preventDefault();
let $=S.nativeEvent.submitter,F=($==null?void 0:$.getAttribute("formmethod"))||u;
E($||S.currentTarget,{
fetcherKey:e,method:F,navigate:t,replace:o,state:a,relative:h,preventScrollReset:g,viewTransition:m}
)}
;
return x.createElement("form",{
ref:w,method:A,action:b,onSubmit:i?f:P,...y,"data-discover":!C&&r==="render"?"true":void 0}
)}
);
lO.displayName="Form";
function uO(r){
return`${
r}
 must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}
function Lw(r){
let e=x.useContext(fs);
return tt(e,uO(r)),e}
function cO(r,{
target:e,replace:t,state:i,preventScrollReset:o,relative:a,viewTransition:u}
={
}
){
let c=xw(),f=Rr(),h=Go(r,{
relative:a}
);
return x.useCallback(g=>{
if(BP(g,e)){
g.preventDefault();
let m=t!==void 0?t:No(f)===No(h);
c(r,{
replace:m,state:i,preventScrollReset:o,relative:a,viewTransition:u}
)}
}
,[f,c,h,t,i,e,r,o,a,u])}
function PR(r){
_r(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");
let e=x.useRef(Uf(r)),t=x.useRef(!1),i=Rr(),o=x.useMemo(()=>zP(i.search,t.current?null:e.current),[i.search]),a=xw(),u=x.useCallback((c,f)=>{
const h=Uf(typeof c=="function"?c(new URLSearchParams(o)):c);
t.current=!0,a("?"+h,f)}
,[a,o]);
return[o,u]}
var dO=0,fO=()=>`__${
String(++dO)}
__`;
function hO(){
let{
router:r}
=Lw("useSubmit"),{
basename:e}
=x.useContext(Pr),t=RP();
return x.useCallback(async(i,o={
}
)=>{
let{
action:a,method:u,encType:c,formData:f,body:h}
=VP(i,e);
if(o.navigate===!1){
let g=o.fetcherKey||fO();
await r.fetch(g,t,o.action||a,{
preventScrollReset:o.preventScrollReset,formData:f,body:h,formMethod:o.method||u,formEncType:o.encType||c,flushSync:o.flushSync}
)}
else await r.navigate(o.action||a,{
preventScrollReset:o.preventScrollReset,formData:f,body:h,formMethod:o.method||u,formEncType:o.encType||c,replace:o.replace,state:o.state,fromRouteId:t,flushSync:o.flushSync,viewTransition:o.viewTransition}
)}
,[r,e,t])}
function pO(r,{
relative:e}
={
}
){
let{
basename:t}
=x.useContext(Pr),i=x.useContext(Or);
tt(i,"useFormAction must be used inside a RouteContext");
let[o]=i.matches.slice(-1),a={
...Go(r||".",{
relative:e}
)}
,u=Rr();
if(r==null){
a.search=u.search;
let c=new URLSearchParams(a.search),f=c.getAll("index");
if(f.some(g=>g==="")){
c.delete("index"),f.filter(m=>m).forEach(m=>c.append("index",m));
let g=c.toString();
a.search=g?`?${
g}
`:""}
}
return(!r||r===".")&&o.route.index&&(a.search=a.search?a.search.replace(/^\?/,"?index&"):"?index"),t!=="/"&&(a.pathname=a.pathname==="/"?t:Wr([t,a.pathname])),No(a)}
function gO(r,{
relative:e}
={
}
){
let t=x.useContext(kw);
tt(t!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
let{
basename:i}
=Lw("useViewTransitionState"),o=Go(r,{
relative:e}
);
if(!t.isTransitioning)return!1;
let a=Kr(t.currentLocation.pathname,i)||t.currentLocation.pathname,u=Kr(t.nextLocation.pathname,i)||t.nextLocation.pathname;
return Kl(o.pathname,u)!=null||Kl(o.pathname,a)!=null}
var bh=x.createContext({
client:ri}
);
function Dw(r,e,t){
if(t===void 0&&(t=new WeakMap),r===e)return!0;
if(typeof r!="object"||r===null||typeof e!="object"||e===null)return!1;
if(t.has(r)&&t.get(r)===e)return!0;
t.set(r,e);
var i=Object.keys(r),o=Object.keys(e);
if(i.length!==o.length)return!1;
for(var a=0,u=i;
a<u.length;
a++){
var c=u[a];
if(!o.includes(c)||!Dw(r[c],e[c],t))return!1}
return!0}
function vO(r){
var e=r.children,t=r.client,i=r.apiKey,o=r.options,a=x.useRef(null),u=x.useMemo(function(){
return t?(i&&console.warn("[PostHog.js] You have provided both `client` and `apiKey` to `PostHogProvider`. `apiKey` will be ignored in favour of `client`."),o&&console.warn("[PostHog.js] You have provided both `client` and `options` to `PostHogProvider`. `options` will be ignored in favour of `client`."),t):(i||console.warn("[PostHog.js] No `apiKey` or `client` were provided to `PostHogProvider`. Using default global `window.posthog` instance. You must initialize it manually. This is not recommended behavior."),ri)}
,[t,i,JSON.stringify(o)]);
return x.useEffect(function(){
if(!t){
var c=a.current;
c?(i!==c.apiKey&&console.warn("[PostHog.js] You have provided a different `apiKey` to `PostHogProvider` than the one that was already initialized. This is not supported by our provider and we'll keep using the previous key. If you need to toggle between API Keys you need to control the `client` yourself and pass it in as a prop rather than an `apiKey` prop."),o&&!Dw(o,c.options)&&ri.set_config(o),a.current={
apiKey:i,options:o??{
}
}
):(ri.__loaded&&console.warn("[PostHog.js] `posthog` was already loaded elsewhere. This may cause issues."),ri.init(i,o),a.current={
apiKey:i,options:o??{
}
}
)}
}
,[t,i,JSON.stringify(o)]),we.createElement(bh.Provider,{
value:{
client:u}
}
,e)}
var Nw=function(){
var r=x.useContext(bh).client;
return r}
,Bf=function(r,e){
return Bf=Object.setPrototypeOf||{
__proto__:[]}
instanceof Array&&function(t,i){
t.__proto__=i}
||function(t,i){
for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(t[o]=i[o])}
,Bf(r,e)}
;
function mO(r,e){
if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");
Bf(r,e);
function t(){
this.constructor=r}
r.prototype=e===null?Object.create(e):(t.prototype=e.prototype,new t)}
var Fd=function(r){
return typeof r=="function"}
,_O={
componentStack:null,exceptionEvent:null,error:null}
,yO={
INVALID_FALLBACK:"[PostHog.js][PostHogErrorBoundary] Invalid fallback prop, provide a valid React element or a function that returns a valid React element."}
;
(function(r){
mO(e,r);
function e(t){
var i=r.call(this,t)||this;
return i.state=_O,i}
return e.prototype.componentDidCatch=function(t,i){
var o=this.props.additionalProperties,a;
Fd(o)?a=o(t):typeof o=="object"&&(a=o);
var u=this.context.client,c=u.captureException(t,a),f=i.componentStack;
this.setState({
error:t,componentStack:f,exceptionEvent:c}
)}
,e.prototype.render=function(){
var t=this.props,i=t.children,o=t.fallback,a=this.state;
if(a.componentStack==null)return Fd(i)?i():i;
var u=Fd(o)?we.createElement(o,{
error:a.error,componentStack:a.componentStack,exceptionEvent:a.exceptionEvent}
):o;
return we.isValidElement(u)?u:(console.warn(yO.INVALID_FALLBACK),we.createElement(we.Fragment,null))}
,e.contextType=bh,e}
)(we.Component);
async function wO(r,e,t,i){
const o=[];
for(let a=0;
a<r.length;
a+=e){
const u=r.slice(a,a+e),c=await Promise.all(u.map(async f=>{
let h=null,g=null;
try{
const y=new Promise((E,b)=>setTimeout(()=>b(new Error("Fetch timeout after 15s")),15e3)),w=fetch(f,{
signal:t.signal,priority:"low"}
);
h=await Promise.race([w,y])}
catch(y){
g=y instanceof Error?y.message:"Unknown error",console.log("failed to fetch site",f,y)}
let m=!1;
if(h!=null&&h.ok)try{
const y=await h.text();
m=y.trim()==="t67",m||(g=`Content mismatch: expected "t67", got "${
y.trim()}
"`)}
catch(y){
g="Failed to read response text",console.log("failed to read text from",f,y)}
return console.log(m?`✓ site ${
f}
 works!`:`✗ site ${
f}
 does not work! (${
g||(h==null?void 0:h.status)||"no response"}
)`),{
link:f,working:m,response:(h==null?void 0:h.status)||-1,error:g}
}
));
o.push(...c),i&&i(o.length,r.length),a+e<r.length&&await new Promise(f=>setTimeout(f,500))}
return o}
function AO(){
const r=x.useRef(!1),e=Nw(),t=x.useRef(null),i=x.useRef(null),o=["https://ducky-ea0.pages.dev/test.txt","https://alwaysunblocked.com/test.txt","https://stealabrainrot.gitlab.io/test.txt","https://quack-learn.web.app/test.txt","https://duckmath.global.ssl.fastly.net/test.txt","https://duck.exampredictor.org/test.txt","https://duckmath.org/test.txt","https://rumblerush.io/test.txt","https://rumblerush.com/test.txt","https://rocketgoal.io/test.txt"];
x.useEffect(()=>{
const a=async()=>{
const c=localStorage.getItem("site_check_completed_1");
if(c){
const g=new Date(parseInt(c)),m=336*60*60*1e3,y=Date.now()-m;
if(parseInt(c)>y){
console.log("Site checks already completed on:",g,"- skipping");
return}
else console.log("Last check was on:",g,"- running fresh check")}
t.current=new AbortController;
const f=o;
console.log(`Starting site checks for ${
f.length}
 sites in batches of 6...`),(await wO(f,6,t.current,(g,m)=>{
console.log(`Progress: ${
g}
/${
m}
 sites checked`)}
)).forEach(g=>{
e.capture("site_checked",g)}
),localStorage.setItem("site_check_completed",Date.now().toString()),console.log("Site checks completed!")}
;
return(()=>{
e&&!r.current&&(r.current=!0,"requestIdleCallback"in window?requestIdleCallback(()=>{
i.current=setTimeout(()=>{
a()}
,5e3)}
,{
timeout:3e4}
):i.current=setTimeout(()=>{
a()}
,1e4))}
)(),()=>{
i.current&&clearTimeout(i.current),t.current&&t.current.abort()}
}
,[e])}
function bO(){
AO();
const r=bo(G0),e=bo(gh),t=b_(),i=Nw();
return x.useEffect(()=>{
t(HC(O_(!1))),t(gC()),t(pC())}
,[]),x.useEffect(()=>{
r!=null&&r.id&&(t(IC(r.id)),t(ou(r.id)))}
,[r==null?void 0:r.id]),x.useEffect(()=>{
r!=null&&r.id&&i&&i.identify(r.id)}
,[i,r==null?void 0:r.id]),x.useEffect(()=>{
e!=null&&e.user_id&&(t(NC()),t(CC()))}
,[e==null?void 0:e.user_id]),null}
function EO(){
const r=b_(),e=bo(G0),t=e==null?void 0:e.id,i=bo(gh),o=i==null?void 0:i.user_id,a=x.useRef(t),u=x.useRef(o),c=bo(UC);
return x.useEffect(()=>{
a.current=t,u.current=o}
,[t,o]),x.useEffect(()=>{
t||r(_C());
const{
data:f}
=Re.auth.onAuthStateChange((h,g)=>{
h==="SIGNED_IN"&&yC(g.user)}
);
return()=>{
f.subscription.unsubscribe()}
}
,[]),x.useEffect(()=>{
const f=setInterval(()=>{
a.current&&u.current&&(r(wC(a.current)),r(au(Gf.time_spent)))}
,3e5);
return()=>clearInterval(f)}
,[]),x.useEffect(()=>{
if((c==null?void 0:c.length)>0){
const f=c.find(m=>m.type===z.cursor&&m.equipped===!0);
if(f!=null&&f.item){
const m=dd(f);
m!=null&&m.asset.url?document.body.style.setProperty("cursor",`url("${
m.asset.url}
"), auto`):document.body.style.setProperty("cursor","auto")}
else document.body.style.setProperty("cursor","auto");
const h=c.find(m=>m.type===z.background&&m.equipped===!0);
if(h){
const m=dd(h);
m!=null&&m.asset.url?(document.body.style.setProperty("background-image",`url('${
m.asset.url}
')`,"important"),console.log("background image set")):document.body.style.removeProperty("background-image")}
else document.body.style.removeProperty("background-image");
const g=c.find(m=>m.type===z.font&&m.equipped===!0);
if(g){
const m=dd(g);
if(m!=null&&m.asset.url){
const y=document.getElementById("custom-font-link");
y&&y.remove();
const w=document.createElement("link");
w.id="custom-font-link",w.rel="stylesheet",w.href=m.asset.url,document.head.appendChild(w),document.body.style.setProperty("font-family",m.asset.font_family||"")}
else document.body.style.removeProperty("font-family")}
else{
document.body.style.removeProperty("font-family");
const m=document.getElementById("custom-font-link");
m&&m.remove()}
}
}
,[c]),null}
function kO(){
const r=Rr();
return x.useEffect(()=>{
window.scrollTo(0,0)}
,[r.pathname]),null}
const SO=x.lazy(()=>Te(()=>import("./404-CT34TdDs.js"),__vite__mapDeps([0,1,2,3]))),TO=x.lazy(()=>Te(()=>import("./PrivacyPolicy-B-UqL9Vw.js"),__vite__mapDeps([4,1]))),xO=x.lazy(()=>Te(()=>import("./TOS-D7-myEA7.js"),__vite__mapDeps([5,1]))),CO=x.lazy(()=>Te(()=>import("./AuthMain-CZJedy9g.js"),__vite__mapDeps([6,7,8,9,10,11,12,1,13,14,15]))),PO=x.lazy(()=>Te(()=>import("./Chat-D18GElnz.js"),__vite__mapDeps([16,1,10,9,17]))),OO=x.lazy(()=>Te(()=>import("./Footer-CPjbCazA.js"),__vite__mapDeps([18,19]))),RO=x.lazy(()=>Te(()=>import("./AuthCallback-VJOzq9m_.js"),__vite__mapDeps([20,7])).then(r=>({
default:r.AuthCallback}
))),IO=x.lazy(()=>Te(()=>import("./Streak-B56hoePy.js"),__vite__mapDeps([21,10,9,22,8,15,23,24,1,25,26,27,28,29]))),c_=x.lazy(()=>Te(()=>import("./Profile-C2XSOyUy.js"),__vite__mapDeps([30,31,10,9,32,12,23,24,33,2,8,14,1,34,15,27,11,35,29]))),jO=x.lazy(()=>Te(()=>import("./page-B4RVRJQx.js"),__vite__mapDeps([36,10,9,34,32,12,8,13,33,17,15,1,37,38,29]))),$O=x.lazy(()=>Te(()=>import("./page-7njS3bSE.js"),__vite__mapDeps([39,1]))),LO=x.lazy(()=>Te(()=>import("./LeaderboardInit-BXe2YGwp.js"),__vite__mapDeps([40,10,9,31,32,12,23,24,22,8,15,2,37,11,25,26,1,41,29]))),DO=x.lazy(()=>Te(()=>import("./page-CXBLb2DJ.js"),__vite__mapDeps([42,1]))),NO=x.lazy(()=>Te(()=>import("./page-CN55NL6v.js"),__vite__mapDeps([43,1,8,9,10,13,11,12,14]))),MO=x.lazy(()=>Te(()=>import("./page-B2oUz0uf.js"),__vite__mapDeps([44,33,1,45]))),FO=x.lazy(()=>Te(()=>import("./page-CT6a5NdP.js"),__vite__mapDeps([46,1]))),UO=x.lazy(()=>Te(()=>import("./MainGrid-CrCIrvN3.js"),__vite__mapDeps([47,48,2,33,49,25,9,26,50,1,51]))),BO=x.lazy(()=>Te(()=>import("./CategoryGrid-Dl8TUnDi.js"),__vite__mapDeps([52,48,2,33,49,50,1,25,9,26,0,3]))),zO=x.lazy(()=>Te(()=>import("./GameGrid-BOmcfruN.js"),__vite__mapDeps([53,48,2,33,49,54,55,25,9,26,1,0,3]))),HO=x.lazy(()=>Te(()=>import("./TopBanner-BPBZRLlT.js"),__vite__mapDeps([56,57]))),qO=x.lazy(()=>Te(()=>import("./page-0dB9nMFe.js"),__vite__mapDeps([58,1,59]))),VO=x.lazy(()=>Te(()=>import("./page-BBVTJ1ov.js"),[])),WO=x.lazy(()=>Te(()=>import("./page-BorQm0sc.js"),__vite__mapDeps([60,1,61]))),GO=x.lazy(()=>Te(()=>import("./page-CutmOC_I.js"),__vite__mapDeps([62,1,63]))),KO=x.lazy(()=>Te(()=>import("./page-DNbKVJif.js"),__vite__mapDeps([64,1,65]))),JO=x.lazy(()=>Te(()=>import("./page-CTNzdKv_.js"),__vite__mapDeps([66,1,67]))),YO=x.lazy(()=>Te(()=>import("./COPYGameGrid-CTsyosN3.js"),__vite__mapDeps([68,48,2,33,49,54,55,25,9,26,1,0,3])));
function QO(){
const r=Rr(),e=["privacy","terms","auth","chad","streak","leaderboard","profile","settings","cache","links","takedown","change-password","onboarding","iframeCheck","about","blog","apps","advertise","ugc"],t=r.pathname.split("/").filter(o=>o),i=r.pathname!=="/"&&!r.pathname.startsWith("/class/")&&(t.length>1||e.includes(t[0]));
return Q.jsxs(Q.Fragment,{
children:[Q.jsx(kO,{
}
),Q.jsx(x.Suspense,{
fallback:null,children:i&&Q.jsx(HO,{
}
)}
),Q.jsx(bO,{
}
),Q.jsx(EO,{
}
),Q.jsx(x.Suspense,{
fallback:null,children:Q.jsxs(DP,{
children:[Q.jsx(De,{
path:"/",element:Q.jsx(UO,{
}
)}
),Q.jsx(De,{
path:"/:category",element:Q.jsx(BO,{
}
)}
),Q.jsx(De,{
path:"/class/:title",element:Q.jsx(zO,{
}
)}
),Q.jsx(De,{
path:"/privacy",element:Q.jsx(TO,{
}
)}
),Q.jsx(De,{
path:"/terms",element:Q.jsx(xO,{
}
)}
),Q.jsx(De,{
path:"/auth",element:Q.jsx(CO,{
}
)}
),Q.jsx(De,{
path:"/auth/callback",element:Q.jsx(RO,{
}
)}
),Q.jsx(De,{
path:"/chad",element:Q.jsx(PO,{
}
)}
),Q.jsx(De,{
path:"/streak",element:Q.jsx(IO,{
}
)}
),Q.jsx(De,{
path:"/leaderboard",element:Q.jsx(LO,{
}
)}
),Q.jsx(De,{
path:"/profile",element:Q.jsx(c_,{
}
)}
),Q.jsx(De,{
path:"/profile/:username",element:Q.jsx(c_,{
}
)}
),Q.jsx(De,{
path:"/settings",element:Q.jsx(KO,{
}
)}
),Q.jsx(De,{
path:"/cache",element:Q.jsx(jO,{
}
)}
),Q.jsx(De,{
path:"/links",element:Q.jsx($O,{
}
)}
),Q.jsx(De,{
path:"/takedown",element:Q.jsx(DO,{
}
)}
),Q.jsx(De,{
path:"/change-password",element:Q.jsx(NO,{
}
)}
),Q.jsx(De,{
path:"/onboarding",element:Q.jsx(MO,{
}
)}
),Q.jsx(De,{
path:"/iframeCheck",element:Q.jsx(FO,{
}
)}
),Q.jsx(De,{
path:"/about",element:Q.jsx(qO,{
}
)}
),Q.jsx(De,{
path:"/blog",element:Q.jsx(VO,{
}
)}
),Q.jsx(De,{
path:"/apps",element:Q.jsx(WO,{
}
)}
),Q.jsx(De,{
path:"/advertise",element:Q.jsx(GO,{
}
)}
),Q.jsx(De,{
path:"/ugc",element:Q.jsx(JO,{
}
)}
),Q.jsx(De,{
path:"/ads_test",element:Q.jsx(YO,{
}
)}
),Q.jsx(De,{
path:"*",element:Q.jsx(SO,{
}
)}
)]}
)}
),Q.jsx(x.Suspense,{
fallback:null,children:Q.jsx(OO,{
}
)}
)]}
)}
const XO={
padding:"1rem 1rem 0 1rem"}
;
function ZO(){
return Q.jsx("div",{
style:XO,children:Q.jsx(oO,{
children:Q.jsx(QO,{
}
)}
)}
)}
var Ud,d_;
function e2(){
if(d_)return Ud;
d_=1;
var r=typeof Element<"u",e=typeof Map=="function",t=typeof Set=="function",i=typeof ArrayBuffer=="function"&&!!ArrayBuffer.isView;
function o(a,u){
if(a===u)return!0;
if(a&&u&&typeof a=="object"&&typeof u=="object"){
if(a.constructor!==u.constructor)return!1;
var c,f,h;
if(Array.isArray(a)){
if(c=a.length,c!=u.length)return!1;
for(f=c;
f--!==0;
)if(!o(a[f],u[f]))return!1;
return!0}
var g;
if(e&&a instanceof Map&&u instanceof Map){
if(a.size!==u.size)return!1;
for(g=a.entries();
!(f=g.next()).done;
)if(!u.has(f.value[0]))return!1;
for(g=a.entries();
!(f=g.next()).done;
)if(!o(f.value[1],u.get(f.value[0])))return!1;
return!0}
if(t&&a instanceof Set&&u instanceof Set){
if(a.size!==u.size)return!1;
for(g=a.entries();
!(f=g.next()).done;
)if(!u.has(f.value[0]))return!1;
return!0}
if(i&&ArrayBuffer.isView(a)&&ArrayBuffer.isView(u)){
if(c=a.length,c!=u.length)return!1;
for(f=c;
f--!==0;
)if(a[f]!==u[f])return!1;
return!0}
if(a.constructor===RegExp)return a.source===u.source&&a.flags===u.flags;
if(a.valueOf!==Object.prototype.valueOf&&typeof a.valueOf=="function"&&typeof u.valueOf=="function")return a.valueOf()===u.valueOf();
if(a.toString!==Object.prototype.toString&&typeof a.toString=="function"&&typeof u.toString=="function")return a.toString()===u.toString();
if(h=Object.keys(a),c=h.length,c!==Object.keys(u).length)return!1;
for(f=c;
f--!==0;
)if(!Object.prototype.hasOwnProperty.call(u,h[f]))return!1;
if(r&&a instanceof Element)return!1;
for(f=c;
f--!==0;
)if(!((h[f]==="_owner"||h[f]==="__v"||h[f]==="__o")&&a.$$typeof)&&!o(a[h[f]],u[h[f]]))return!1;
return!0}
return a!==a&&u!==u}
return Ud=function(u,c){
try{
return o(u,c)}
catch(f){
if((f.message||"").match(/stack|recursion/i))return console.warn("react-fast-compare cannot handle circular refs"),!1;
throw f}
}
,Ud}
var t2=e2();
const r2=Mo(t2);
var Bd,f_;
function n2(){
if(f_)return Bd;
f_=1;
var r=function(e,t,i,o,a,u,c,f){
if(!e){
var h;
if(t===void 0)h=new Error("Minified exception occurred;
 use the non-minified dev environment for the full error message and additional helpful warnings.");
else{
var g=[i,o,a,u,c,f],m=0;
h=new Error(t.replace(/%s/g,function(){
return g[m++]}
)),h.name="Invariant Violation"}
throw h.framesToPop=1,h}
}
;
return Bd=r,Bd}
var i2=n2();
const h_=Mo(i2);
var zd,p_;
function s2(){
return p_||(p_=1,zd=function(e,t,i,o){
var a=i?i.call(o,e,t):void 0;
if(a!==void 0)return!!a;
if(e===t)return!0;
if(typeof e!="object"||!e||typeof t!="object"||!t)return!1;
var u=Object.keys(e),c=Object.keys(t);
if(u.length!==c.length)return!1;
for(var f=Object.prototype.hasOwnProperty.bind(t),h=0;
h<u.length;
h++){
var g=u[h];
if(!f(g))return!1;
var m=e[g],y=t[g];
if(a=i?i.call(o,m,y,g):void 0,a===!1||a===void 0&&m!==y)return!1}
return!0}
),zd}
var o2=s2();
const a2=Mo(o2);
var Mw=(r=>(r.BASE="base",r.BODY="body",r.HEAD="head",r.HTML="html",r.LINK="link",r.META="meta",r.NOSCRIPT="noscript",r.SCRIPT="script",r.STYLE="style",r.TITLE="title",r.FRAGMENT="Symbol(react.fragment)",r))(Mw||{
}
),Hd={
link:{
rel:["amphtml","canonical","alternate"]}
,script:{
type:["application/ld+json"]}
,meta:{
charset:"",name:["generator","robots","description"],property:["og:type","og:title","og:url","og:image","og:image:alt","og:description","twitter:url","twitter:title","twitter:description","twitter:image","twitter:image:alt","twitter:card","twitter:site"]}
}
,g_=Object.values(Mw),Eh={
accesskey:"accessKey",charset:"charSet",class:"className",contenteditable:"contentEditable",contextmenu:"contextMenu","http-equiv":"httpEquiv",itemprop:"itemProp",tabindex:"tabIndex"}
,l2=Object.entries(Eh).reduce((r,[e,t])=>(r[t]=e,r),{
}
),mr="data-rh",Zi={
DEFAULT_TITLE:"defaultTitle",DEFER:"defer",ENCODE_SPECIAL_CHARACTERS:"encodeSpecialCharacters",ON_CHANGE_CLIENT_STATE:"onChangeClientState",TITLE_TEMPLATE:"titleTemplate",PRIORITIZE_SEO_TAGS:"prioritizeSeoTags"}
,es=(r,e)=>{
for(let t=r.length-1;
t>=0;
t-=1){
const i=r[t];
if(Object.prototype.hasOwnProperty.call(i,e))return i[e]}
return null}
,u2=r=>{
let e=es(r,"title");
const t=es(r,Zi.TITLE_TEMPLATE);
if(Array.isArray(e)&&(e=e.join("")),t&&e)return t.replace(/%s/g,()=>e);
const i=es(r,Zi.DEFAULT_TITLE);
return e||i||void 0}
,c2=r=>es(r,Zi.ON_CHANGE_CLIENT_STATE)||(()=>{
}
),qd=(r,e)=>e.filter(t=>typeof t[r]<"u").map(t=>t[r]).reduce((t,i)=>({
...t,...i}
),{
}
),d2=(r,e)=>e.filter(t=>typeof t.base<"u").map(t=>t.base).reverse().reduce((t,i)=>{
if(!t.length){
const o=Object.keys(i);
for(let a=0;
a<o.length;
a+=1){
const c=o[a].toLowerCase();
if(r.indexOf(c)!==-1&&i[c])return t.concat(i)}
}
return t}
,[]),f2=r=>console&&typeof console.warn=="function"&&console.warn(r),co=(r,e,t)=>{
const i={
}
;
return t.filter(o=>Array.isArray(o[r])?!0:(typeof o[r]<"u"&&f2(`Helmet: ${
r}
 should be of type "Array". Instead found type "${
typeof o[r]}
"`),!1)).map(o=>o[r]).reverse().reduce((o,a)=>{
const u={
}
;
a.filter(f=>{
let h;
const g=Object.keys(f);
for(let y=0;
y<g.length;
y+=1){
const w=g[y],E=w.toLowerCase();
e.indexOf(E)!==-1&&!(h==="rel"&&f[h].toLowerCase()==="canonical")&&!(E==="rel"&&f[E].toLowerCase()==="stylesheet")&&(h=E),e.indexOf(w)!==-1&&(w==="innerHTML"||w==="cssText"||w==="itemprop")&&(h=w)}
if(!h||!f[h])return!1;
const m=f[h].toLowerCase();
return i[h]||(i[h]={
}
),u[h]||(u[h]={
}
),i[h][m]?!1:(u[h][m]=!0,!0)}
).reverse().forEach(f=>o.push(f));
const c=Object.keys(u);
for(let f=0;
f<c.length;
f+=1){
const h=c[f],g={
...i[h],...u[h]}
;
i[h]=g}
return o}
,[]).reverse()}
,h2=(r,e)=>{
if(Array.isArray(r)&&r.length){
for(let t=0;
t<r.length;
t+=1)if(r[t][e])return!0}
return!1}
,p2=r=>({
baseTag:d2(["href"],r),bodyAttributes:qd("bodyAttributes",r),defer:es(r,Zi.DEFER),encode:es(r,Zi.ENCODE_SPECIAL_CHARACTERS),htmlAttributes:qd("htmlAttributes",r),linkTags:co("link",["rel","href"],r),metaTags:co("meta",["name","charset","http-equiv","property","itemprop"],r),noscriptTags:co("noscript",["innerHTML"],r),onChangeClientState:c2(r),scriptTags:co("script",["src","innerHTML"],r),styleTags:co("style",["cssText"],r),title:u2(r),titleAttributes:qd("titleAttributes",r),prioritizeSeoTags:h2(r,Zi.PRIORITIZE_SEO_TAGS)}
),Fw=r=>Array.isArray(r)?r.join(""):r,g2=(r,e)=>{
const t=Object.keys(r);
for(let i=0;
i<t.length;
i+=1)if(e[t[i]]&&e[t[i]].includes(r[t[i]]))return!0;
return!1}
,Vd=(r,e)=>Array.isArray(r)?r.reduce((t,i)=>(g2(i,e)?t.priority.push(i):t.default.push(i),t),{
priority:[],default:[]}
):{
default:r,priority:[]}
,v_=(r,e)=>({
...r,[e]:void 0}
),v2=["noscript","script","style"],zf=(r,e=!0)=>e===!1?String(r):String(r).replace(/&/g,"&amp;
").replace(/</g,"&lt;
").replace(/>/g,"&gt;
").replace(/"/g,"&quot;
").replace(/'/g,"&#x27;
"),Uw=r=>Object.keys(r).reduce((e,t)=>{
const i=typeof r[t]<"u"?`${
t}
="${
r[t]}
"`:`${
t}
`;
return e?`${
e}
 ${
i}
`:i}
,""),m2=(r,e,t,i)=>{
const o=Uw(t),a=Fw(e);
return o?`<${
r}
 ${
mr}
="true" ${
o}
>${
zf(a,i)}
</${
r}
>`:`<${
r}
 ${
mr}
="true">${
zf(a,i)}
</${
r}
>`}
,_2=(r,e,t=!0)=>e.reduce((i,o)=>{
const a=o,u=Object.keys(a).filter(h=>!(h==="innerHTML"||h==="cssText")).reduce((h,g)=>{
const m=typeof a[g]>"u"?g:`${
g}
="${
zf(a[g],t)}
"`;
return h?`${
h}
 ${
m}
`:m}
,""),c=a.innerHTML||a.cssText||"",f=v2.indexOf(r)===-1;
return`${
i}
<${
r}
 ${
mr}
="true" ${
u}
${
f?"/>":`>${
c}
</${
r}
>`}
`}
,""),Bw=(r,e={
}
)=>Object.keys(r).reduce((t,i)=>{
const o=Eh[i];
return t[o||i]=r[i],t}
,e),y2=(r,e,t)=>{
const i={
key:e,[mr]:!0}
,o=Bw(t,i);
return[we.createElement("title",o,e)]}
,Tl=(r,e)=>e.map((t,i)=>{
const o={
key:i,[mr]:!0}
;
return Object.keys(t).forEach(a=>{
const c=Eh[a]||a;
if(c==="innerHTML"||c==="cssText"){
const f=t.innerHTML||t.cssText;
o.dangerouslySetInnerHTML={
__html:f}
}
else o[c]=t[a]}
),we.createElement(r,o)}
),nr=(r,e,t=!0)=>{
switch(r){
case"title":return{
toComponent:()=>y2(r,e.title,e.titleAttributes),toString:()=>m2(r,e.title,e.titleAttributes,t)}
;
case"bodyAttributes":case"htmlAttributes":return{
toComponent:()=>Bw(e),toString:()=>Uw(e)}
;
default:return{
toComponent:()=>Tl(r,e),toString:()=>_2(r,e,t)}
}
}
,w2=({
metaTags:r,linkTags:e,scriptTags:t,encode:i}
)=>{
const o=Vd(r,Hd.meta),a=Vd(e,Hd.link),u=Vd(t,Hd.script);
return{
priorityMethods:{
toComponent:()=>[...Tl("meta",o.priority),...Tl("link",a.priority),...Tl("script",u.priority)],toString:()=>`${
nr("meta",o.priority,i)}
 ${
nr("link",a.priority,i)}
 ${
nr("script",u.priority,i)}
`}
,metaTags:o.default,linkTags:a.default,scriptTags:u.default}
}
,A2=r=>{
const{
baseTag:e,bodyAttributes:t,encode:i=!0,htmlAttributes:o,noscriptTags:a,styleTags:u,title:c="",titleAttributes:f,prioritizeSeoTags:h}
=r;
let{
linkTags:g,metaTags:m,scriptTags:y}
=r,w={
toComponent:()=>{
}
,toString:()=>""}
;
return h&&({
priorityMethods:w,linkTags:g,metaTags:m,scriptTags:y}
=w2(r)),{
priority:w,base:nr("base",e,i),bodyAttributes:nr("bodyAttributes",t,i),htmlAttributes:nr("htmlAttributes",o,i),link:nr("link",g,i),meta:nr("meta",m,i),noscript:nr("noscript",a,i),script:nr("script",y,i),style:nr("style",u,i),title:nr("title",{
title:c,titleAttributes:f}
,i)}
}
,Hf=A2,wl=[],zw=!!(typeof window<"u"&&window.document&&window.document.createElement),qf=class{
constructor(r,e){
kr(this,"instances",[]);
kr(this,"canUseDOM",zw);
kr(this,"context");
kr(this,"value",{
setHelmet:r=>{
this.context.helmet=r}
,helmetInstances:{
get:()=>this.canUseDOM?wl:this.instances,add:r=>{
(this.canUseDOM?wl:this.instances).push(r)}
,remove:r=>{
const e=(this.canUseDOM?wl:this.instances).indexOf(r);
(this.canUseDOM?wl:this.instances).splice(e,1)}
}
}
);
this.context=r,this.canUseDOM=e||!1,e||(r.helmet=Hf({
baseTag:[],bodyAttributes:{
}
,htmlAttributes:{
}
,linkTags:[],metaTags:[],noscriptTags:[],scriptTags:[],styleTags:[],title:"",titleAttributes:{
}
}
))}
}
,b2={
}
,Hw=we.createContext(b2),ii,qw=(ii=class extends x.Component{
constructor(t){
super(t);
kr(this,"helmetData");
this.helmetData=new qf(this.props.context||{
}
,ii.canUseDOM)}
render(){
return we.createElement(Hw.Provider,{
value:this.helmetData.value}
,this.props.children)}
}
,kr(ii,"canUseDOM",zw),ii),qi=(r,e)=>{
const t=document.head||document.querySelector("head"),i=t.querySelectorAll(`${
r}
[${
mr}
]`),o=[].slice.call(i),a=[];
let u;
return e&&e.length&&e.forEach(c=>{
const f=document.createElement(r);
for(const h in c)if(Object.prototype.hasOwnProperty.call(c,h))if(h==="innerHTML")f.innerHTML=c.innerHTML;
else if(h==="cssText")f.styleSheet?f.styleSheet.cssText=c.cssText:f.appendChild(document.createTextNode(c.cssText));
else{
const g=h,m=typeof c[g]>"u"?"":c[g];
f.setAttribute(h,m)}
f.setAttribute(mr,"true"),o.some((h,g)=>(u=g,f.isEqualNode(h)))?o.splice(u,1):a.push(f)}
),o.forEach(c=>{
var f;
return(f=c.parentNode)==null?void 0:f.removeChild(c)}
),a.forEach(c=>t.appendChild(c)),{
oldTags:o,newTags:a}
}
,Vf=(r,e)=>{
const t=document.getElementsByTagName(r)[0];
if(!t)return;
const i=t.getAttribute(mr),o=i?i.split(","):[],a=[...o],u=Object.keys(e);
for(const c of u){
const f=e[c]||"";
t.getAttribute(c)!==f&&t.setAttribute(c,f),o.indexOf(c)===-1&&o.push(c);
const h=a.indexOf(c);
h!==-1&&a.splice(h,1)}
for(let c=a.length-1;
c>=0;
c-=1)t.removeAttribute(a[c]);
o.length===a.length?t.removeAttribute(mr):t.getAttribute(mr)!==u.join(",")&&t.setAttribute(mr,u.join(","))}
,E2=(r,e)=>{
typeof r<"u"&&document.title!==r&&(document.title=Fw(r)),Vf("title",e)}
,m_=(r,e)=>{
const{
baseTag:t,bodyAttributes:i,htmlAttributes:o,linkTags:a,metaTags:u,noscriptTags:c,onChangeClientState:f,scriptTags:h,styleTags:g,title:m,titleAttributes:y}
=r;
Vf("body",i),Vf("html",o),E2(m,y);
const w={
baseTag:qi("base",t),linkTags:qi("link",a),metaTags:qi("meta",u),noscriptTags:qi("noscript",c),scriptTags:qi("script",h),styleTags:qi("style",g)}
,E={
}
,b={
}
;
Object.keys(w).forEach(A=>{
const{
newTags:C,oldTags:P}
=w[A];
C.length&&(E[A]=C),P.length&&(b[A]=w[A].oldTags)}
),e&&e(),f(r,E,b)}
,fo=null,k2=r=>{
fo&&cancelAnimationFrame(fo),r.defer?fo=requestAnimationFrame(()=>{
m_(r,()=>{
fo=null}
)}
):(m_(r),fo=null)}
,S2=k2,__=class extends x.Component{
constructor(){
super(...arguments);
kr(this,"rendered",!1)}
shouldComponentUpdate(e){
return!a2(e,this.props)}
componentDidUpdate(){
this.emitChange()}
componentWillUnmount(){
const{
helmetInstances:e}
=this.props.context;
e.remove(this),this.emitChange()}
emitChange(){
const{
helmetInstances:e,setHelmet:t}
=this.props.context;
let i=null;
const o=p2(e.get().map(a=>{
const u={
...a.props}
;
return delete u.context,u}
));
qw.canUseDOM?S2(o):Hf&&(i=Hf(o)),t(i)}
init(){
if(this.rendered)return;
this.rendered=!0;
const{
helmetInstances:e}
=this.props.context;
e.add(this),this.emitChange()}
render(){
return this.init(),null}
}
,Wd,OR=(Wd=class extends x.Component{
shouldComponentUpdate(r){
return!r2(v_(this.props,"helmetData"),v_(r,"helmetData"))}
mapNestedChildrenToProps(r,e){
if(!e)return null;
switch(r.type){
case"script":case"noscript":return{
innerHTML:e}
;
case"style":return{
cssText:e}
;
default:throw new Error(`<${
r.type}
 /> elements are self-closing and can not contain children. Refer to our API for more information.`)}
}
flattenArrayTypeChildren(r,e,t,i){
return{
...e,[r.type]:[...e[r.type]||[],{
...t,...this.mapNestedChildrenToProps(r,i)}
]}
}
mapObjectTypeChildren(r,e,t,i){
switch(r.type){
case"title":return{
...e,[r.type]:i,titleAttributes:{
...t}
}
;
case"body":return{
...e,bodyAttributes:{
...t}
}
;
case"html":return{
...e,htmlAttributes:{
...t}
}
;
default:return{
...e,[r.type]:{
...t}
}
}
}
mapArrayTypeChildrenToProps(r,e){
let t={
...e}
;
return Object.keys(r).forEach(i=>{
t={
...t,[i]:r[i]}
}
),t}
warnOnInvalidChildren(r,e){
return h_(g_.some(t=>r.type===t),typeof r.type=="function"?"You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information.":`Only elements types ${
g_.join(", ")}
 are allowed. Helmet does not support rendering <${
r.type}
> elements. Refer to our API for more information.`),h_(!e||typeof e=="string"||Array.isArray(e)&&!e.some(t=>typeof t!="string"),`Helmet expects a string as a child of <${
r.type}
>. Did you forget to wrap your children in braces? ( <${
r.type}
>{
\`\`}
</${
r.type}
> ) Refer to our API for more information.`),!0}
mapChildrenToProps(r,e){
let t={
}
;
return we.Children.forEach(r,i=>{
if(!i||!i.props)return;
const{
children:o,...a}
=i.props,u=Object.keys(a).reduce((f,h)=>(f[l2[h]||h]=a[h],f),{
}
);
let{
type:c}
=i;
switch(typeof c=="symbol"?c=c.toString():this.warnOnInvalidChildren(i,o),c){
case"Symbol(react.fragment)":e=this.mapChildrenToProps(o,e);
break;
case"link":case"meta":case"noscript":case"script":case"style":t=this.flattenArrayTypeChildren(i,t,u,o);
break;
default:e=this.mapObjectTypeChildren(i,e,u,o);
break}
}
),this.mapArrayTypeChildrenToProps(t,e)}
render(){
const{
children:r,...e}
=this.props;
let t={
...e}
,{
helmetData:i}
=e;
if(r&&(t=this.mapChildrenToProps(r,t)),i&&!(i instanceof qf)){
const o=i;
i=new qf(o.context,!0),delete t.helmetData}
return i?we.createElement(__,{
...t,context:i.value}
):we.createElement(Hw.Consumer,null,o=>we.createElement(__,{
...t,context:o}
))}
}
,kr(Wd,"defaultProps",{
defer:!0,encodeSpecialCharacters:!0,prioritizeSeoTags:!1}
),Wd);
const T2="phc_3WY1SDceCBq7VhOwzfffTTBUcaVOj7JAQXRMUWOiIzf",x2="https://us.i.posthog.com";
function C2(){
return Q.jsx(x.StrictMode,{
children:Q.jsx(vO,{
apiKey:T2,options:{
api_host:x2,disable_surveys:!0,flush_at_shutdown:!0}
,children:Q.jsxs(fE,{
store:WC,children:[Q.jsx(qw,{
children:Q.jsx(ZO,{
}
)}
),Q.jsx(Ek,{
}
)]}
)}
)}
)}
const P2=Qb.createRoot(document.getElementById("root"));
P2.render(Q.jsx(C2,{
}
));
export{
ER as $,UC as A,RC as B,C_ as C,lR as D,ph as E,mR as F,vR as G,pR as H,z as I,DC as J,hR as K,$w as L,dR as M,fR as N,cR as O,K2 as P,Nw as Q,we as R,I2 as S,_R as T,IE as U,kR as V,j2 as W,AR as X,bR as Y,yR as Z,wR as _,bo as a,L2 as a0,r2 as a1,a2,Jb as a3,Mo as a4,Jl as a5,ri as a6,au as a7,uR as a8,x_ as a9,H2 as aa,z2 as ab,q2 as ac,W2 as ad,iR as ae,$2 as af,HC as ag,SR as ah,U2 as ai,On as aj,B2 as ak,R2 as al,DE as am,V2 as an,eR as ao,Gf as ap,F2 as aq,nR as ar,tR as as,rR as at,xR as au,TR as av,OR as aw,G2 as b,PR as c,xw as d,Re as e,Be as f,O_ as g,_C as h,M2 as i,Q as j,G0 as k,LC as l,gh as m,gR as n,FE as o,R_ as p,aR as q,x as r,sR as s,CR as t,b_ as u,oR as v,SC as w,D2 as x,Ae as y,N2 as z}
;

