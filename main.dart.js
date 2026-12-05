(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.i3(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.e(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.dE(b)
return new t(c,this)}:function(){if(t===null)t=A.dE(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.dE(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
dJ(a,b,c,d){return{i:a,p:b,e:c,x:d}},
dF(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.dH==null){A.hS()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.d(A.eg("Return interceptor for "+A.r(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.d2
if(p==null)p=$.d2=A.de(o)
q=r[p]}if(q!=null)return q
q=A.hX(a)
if(q!=null)return q
if(typeof a=="function")return B.a6
t=Object.getPrototypeOf(a)
if(t==null)return B.Q
if(t===Object.prototype)return B.Q
if(typeof r=="function"){p=$.d2
if(p==null)p=$.d2=A.de(o)
Object.defineProperty(r,p,{value:B.C,enumerable:false,writable:true,configurable:true})
return B.C}return B.C},
dZ(a,b){if(a<0||a>4294967295)throw A.d(A.ah(a,0,4294967295,"length",null))
return J.fh(new Array(a),b)},
fg(a,b){if(a<0)throw A.d(A.a8("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.m("l<0>"))},
fh(a,b){var t=A.e(a,b.m("l<0>"))
t.$flags=1
return t},
fi(a,b){var t=u.U
return J.f_(t.a(a),t.a(b))},
ar(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.az.prototype
return J.b0.prototype}if(typeof a=="string")return J.ac.prototype
if(a==null)return J.b_.prototype
if(typeof a=="boolean")return J.bL.prototype
if(Array.isArray(a))return J.l.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a0.prototype
if(typeof a=="symbol")return J.b3.prototype
if(typeof a=="bigint")return J.b1.prototype
return a}if(a instanceof A.q)return a
return J.dF(a)},
ca(a){if(typeof a=="string")return J.ac.prototype
if(a==null)return a
if(Array.isArray(a))return J.l.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a0.prototype
if(typeof a=="symbol")return J.b3.prototype
if(typeof a=="bigint")return J.b1.prototype
return a}if(a instanceof A.q)return a
return J.dF(a)},
hM(a){if(a==null)return a
if(Array.isArray(a))return J.l.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a0.prototype
if(typeof a=="symbol")return J.b3.prototype
if(typeof a=="bigint")return J.b1.prototype
return a}if(a instanceof A.q)return a
return J.dF(a)},
hN(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.az.prototype
return J.b0.prototype}if(a==null)return a
if(!(a instanceof A.q))return J.aj.prototype
return a},
hO(a){if(typeof a=="number")return J.aA.prototype
if(typeof a=="string")return J.ac.prototype
if(a==null)return a
if(!(a instanceof A.q))return J.aj.prototype
return a},
dk(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.ar(a).S(a,b)},
f_(a,b){return J.hO(a).U(a,b)},
au(a){return J.ar(a).gJ(a)},
dl(a){return J.hM(a).gW(a)},
cc(a){return J.ca(a).gn(a)},
f0(a){return J.ar(a).gK(a)},
cd(a){if(typeof a==="number")return a>0?1:a<0?-1:a
return J.hN(a).gaW(a)},
by(a){return J.ar(a).k(a)},
bJ:function bJ(){},
bL:function bL(){},
b_:function b_(){},
b2:function b2(){},
a1:function a1(){},
bX:function bX(){},
aj:function aj(){},
a0:function a0(){},
b1:function b1(){},
b3:function b3(){},
l:function l(a){this.$ti=a},
bK:function bK(){},
cw:function cw(a){this.$ti=a},
aR:function aR(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aA:function aA(){},
az:function az(){},
b0:function b0(){},
ac:function ac(){}},A={dp:function dp(){},
fk(a){return new A.b5("Field '"+a+"' has not been initialized.")},
fj(a){return new A.b5("Field '"+a+"' has already been initialized.")},
ef(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
fG(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
dI(a){var t,s
for(t=$.H.length,s=0;s<t;++s)if(a===$.H[s])return!0
return!1},
dn(){return new A.bl("No element")},
fe(){return new A.bl("Too few elements")},
b5:function b5(a){this.a=a},
bD:function bD(a){this.a=a},
cQ:function cQ(){},
aX:function aX(){},
aB:function aB(){},
ae:function ae(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
B:function B(){},
ak:function ak(){},
aK:function aK(){},
bf:function bf(a,b){this.a=a
this.$ti=b},
f8(){throw A.d(A.aL("Cannot modify unmodifiable Map"))},
eS(a){var t=A.eR(a)
if(t!=null)return t
return"minified:"+a},
ip(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.E.b(a)},
r(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.by(a)
return t},
bc(a){var t,s=$.e7
if(s==null)s=$.e7=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
dt(a,b){var t,s,r,q,p,o=null,n=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(n==null)return o
if(3>=n.length)return A.b(n,3)
t=n[3]
if(b==null){if(t!=null)return parseInt(a,10)
if(n[2]!=null)return parseInt(a,16)
return o}if(b<2||b>36)throw A.d(A.ah(b,2,36,"radix",o))
if(b===10&&t!=null)return parseInt(a,10)
if(b<10||t==null){s=b<=10?47+b:86+b
r=n[1]
for(q=r.length,p=0;p<q;++p)if((r.charCodeAt(p)|32)>s)return o}return parseInt(a,b)},
bY(a){var t,s,r,q
if(a instanceof A.q)return A.C(A.as(a),null)
t=J.ar(a)
if(t===B.a5||t===B.a7||u.A.b(a)){s=B.D(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.C(A.as(a),null)},
fy(a){var t,s,r
if(typeof a=="number"||A.dD(a))return J.by(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.A)return a.k(0)
t=$.eZ()
for(s=0;s<1;++s){r=t[s].cV(a)
if(r!=null)return r}return"Instance of '"+A.bY(a)+"'"},
fz(a,b,c){var t,s,r,q
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(t=b,s="";t<c;t=r){r=t+500
q=r<c?r:c
s+=String.fromCharCode.apply(null,a.subarray(t,q))}return s},
aH(a){var t
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.c.cw(t,10)|55296)>>>0,t&1023|56320)}}throw A.d(A.ah(a,0,1114111,null,null))},
b(a,b){if(a==null)J.cc(a)
throw A.d(A.dc(a,b))},
dc(a,b){var t,s="index"
if(!A.eB(b))return new A.av(!0,b,s,null)
t=A.O(J.cc(a))
if(b<0||b>=t)return A.dm(b,t,a,null,s)
return A.e8(b,s)},
hF(a){return new A.av(!0,a,null,null)},
d(a){return A.w(a,new Error())},
w(a,b){var t
if(a==null)a=new A.cT()
b.dartException=a
t=A.i4
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
i4(){return J.by(this.dartException)},
cb(a,b){throw A.w(a,b==null?new Error():b)},
y(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.cb(A.hc(a,b,c),t)},
hc(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.a.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.c4("'"+t+"': Cannot "+p+" "+m+l+o)},
x(a){throw A.d(A.a_(a))},
dK(a){if(a==null)return J.au(a)
if(typeof a=="object")return A.bc(a)
return J.au(a)},
hG(a){if(typeof a=="number")return B.a.gJ(a)
if(a instanceof A.c9)return A.bc(a)
return A.dK(a)},
eK(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.A(0,a[t],a[s])}return b},
hK(a,b){var t,s=a.length
for(t=0;t<s;++t)b.j(0,a[t])
return b},
hl(a,b,c,d,e,f){u.Z.a(a)
switch(A.O(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.d(new A.d0("Unsupported number of arguments for wrapped closure"))},
hH(a,b){var t=a.$identity
if(!!t)return t
t=A.hI(a,b)
a.$identity=t
return t},
hI(a,b){var t
switch(b){case 0:t=a.$0
break
case 1:t=a.$1
break
case 2:t=a.$2
break
case 3:t=a.$3
break
case 4:t=a.$4
break
default:t=null}if(t!=null)return t.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.hl)},
f7(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.c2().constructor.prototype):Object.create(new A.aw(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.dW(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.f3(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.dW(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
f3(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.f1)}throw A.d("Error in functionType of tearoff")},
f4(a,b,c,d){var t=A.dV
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
dW(a,b,c,d){if(c)return A.f6(a,b,d)
return A.f4(b.length,d,a,b)},
f5(a,b,c,d){var t=A.dV,s=A.f2
switch(b?-1:a){case 0:throw A.d(new A.cJ("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
f6(a,b,c){var t,s
if($.dT==null)$.dT=A.dS("interceptor")
if($.dU==null)$.dU=A.dS("receiver")
t=b.length
s=A.f5(t,c,a,b)
return s},
dE(a){return A.f7(a)},
f1(a,b){return A.d4(v.typeUniverse,A.as(a.a),b)},
dV(a){return a.a},
f2(a){return a.b},
dS(a){var t,s,r,q=new A.aw("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.d(A.a8("Field name "+a+" not found."))},
de(a){return v.getIsolateTag(a)},
io(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
hX(a){var t,s,r,q,p,o=A.ap($.eL.$1(a)),n=$.dd[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.di[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.ex($.eH.$2(a,o))
if(r!=null){n=$.dd[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.di[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.dj(t)
$.dd[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.di[o]=t
return t}if(q==="-"){p=A.dj(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.eP(a,t)
if(q==="*")throw A.d(A.eg(o))
if(v.leafTags[o]===true){p=A.dj(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.eP(a,t)},
eP(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.dJ(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
dj(a){return J.dJ(a,!1,null,!!a.$iE)},
hZ(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.dj(t)
else return J.dJ(t,c,null,null)},
hS(){if(!0===$.dH)return
$.dH=!0
A.hT()},
hT(){var t,s,r,q,p,o,n,m
$.dd=Object.create(null)
$.di=Object.create(null)
A.hR()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.eQ.$1(p)
if(o!=null){n=A.hZ(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
hR(){var t,s,r,q,p,o,n=B.S()
n=A.aO(B.T,A.aO(B.U,A.aO(B.E,A.aO(B.E,A.aO(B.V,A.aO(B.W,A.aO(B.X(B.D),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.eL=new A.df(q)
$.eH=new A.dg(p)
$.eQ=new A.dh(o)},
aO(a,b){return a(b)||b},
hJ(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
ax:function ax(){},
aV:function aV(a,b,c){this.a=a
this.b=b
this.$ti=c},
bn:function bn(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aY:function aY(a,b){this.a=a
this.$ti=b},
aU:function aU(){},
aW:function aW(a,b,c){this.a=a
this.b=b
this.$ti=c},
bI:function bI(){},
ab:function ab(a,b){this.a=a
this.$ti=b},
bi:function bi(){},
A:function A(){},
bB:function bB(){},
bC:function bC(){},
c3:function c3(){},
c2:function c2(){},
aw:function aw(a,b){this.a=a
this.b=b},
cJ:function cJ(a){this.a=a},
X:function X(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cz:function cz(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
b4:function b4(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
df:function df(a){this.a=a},
dg:function dg(a){this.a=a},
dh:function dh(a){this.a=a},
fx(a){return new Uint8Array(a)},
Y(a,b,c){if(a>>>0!==a||a>=c)throw A.d(A.dc(b,a))},
aE:function aE(){},
ba:function ba(){},
bP:function bP(){},
aF:function aF(){},
b8:function b8(){},
b9:function b9(){},
bQ:function bQ(){},
bR:function bR(){},
bS:function bS(){},
bT:function bT(){},
bU:function bU(){},
bV:function bV(){},
bW:function bW(){},
af:function af(){},
bb:function bb(){},
bp:function bp(){},
bq:function bq(){},
br:function br(){},
bs:function bs(){},
dv(a,b){var t=b.c
return t==null?b.c=A.bw(a,"dY",[b.x]):t},
e9(a){var t=a.w
if(t===6||t===7)return A.e9(a.x)
return t===11||t===12},
fB(a){return a.as},
aq(a){return A.d3(v.typeUniverse,a,!1)},
hV(a,b){var t,s,r,q,p
if(a==null)return null
t=b.y
s=a.Q
if(s==null)s=a.Q=new Map()
r=b.as
q=s.get(r)
if(q!=null)return q
p=A.a7(v.typeUniverse,a.x,t,0)
s.set(r,p)
return p},
a7(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.a7(a0,t,a2,a3)
if(s===t)return a1
return A.eo(a0,s,!0)
case 7:t=a1.x
s=A.a7(a0,t,a2,a3)
if(s===t)return a1
return A.en(a0,s,!0)
case 8:r=a1.y
q=A.aN(a0,r,a2,a3)
if(q===r)return a1
return A.bw(a0,a1.x,q)
case 9:p=a1.x
o=A.a7(a0,p,a2,a3)
n=a1.y
m=A.aN(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.dz(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.aN(a0,k,a2,a3)
if(j===k)return a1
return A.ep(a0,l,j)
case 11:i=a1.x
h=A.a7(a0,i,a2,a3)
g=a1.y
f=A.hC(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.em(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.aN(a0,e,a2,a3)
p=a1.x
o=A.a7(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.dA(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.d(A.bz("Attempted to substitute unexpected RTI kind "+a))}},
aN(a,b,c,d){var t,s,r,q,p=b.length,o=A.d8(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.a7(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
hD(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.d8(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.a7(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
hC(a,b,c,d){var t,s=b.a,r=A.aN(a,s,c,d),q=b.b,p=A.aN(a,q,c,d),o=b.c,n=A.hD(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.c7()
t.a=r
t.b=p
t.c=n
return t},
e(a,b){a[v.arrayRti]=b
return a},
db(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.hQ(t)
return a.$S()}return null},
hU(a,b){var t
if(A.e9(b))if(a instanceof A.A){t=A.db(a)
if(t!=null)return t}return A.as(a)},
as(a){if(a instanceof A.q)return A.a6(a)
if(Array.isArray(a))return A.F(a)
return A.dC(J.ar(a))},
F(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
a6(a){var t=a.$ti
return t!=null?t:A.dC(a)},
dC(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.hj(a,t)},
hj(a,b){var t=a instanceof A.A?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.h1(v.typeUniverse,t.name)
b.$ccache=s
return s},
hQ(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.d3(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
hP(a){return A.Z(A.a6(a))},
dG(a){var t=A.db(a)
return A.Z(t==null?A.as(a):t)},
hB(a){var t=a instanceof A.A?A.db(a):null
if(t!=null)return t
if(u.k.b(a))return J.f0(a).a
if(Array.isArray(a))return A.F(a)
return A.as(a)},
Z(a){var t=a.r
return t==null?a.r=new A.c9(a):t},
Q(a){return A.Z(A.d3(v.typeUniverse,a,!1))},
hi(a){var t=this
t.b=A.hA(t)
return t.b(a)},
hA(a){var t,s,r,q,p
if(a===u.K)return A.hr
if(A.at(a))return A.hv
t=a.w
if(t===6)return A.hg
if(t===1)return A.eD
if(t===7)return A.hm
s=A.hz(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.at)){a.f="$i"+r
if(r==="i")return A.hp
if(a===u.m)return A.ho
return A.hu}}else if(t===10){q=A.hJ(a.x,a.y)
p=q==null?A.eD:q
return p==null?A.ew(p):p}return A.he},
hz(a){if(a.w===8){if(a===u.S)return A.eB
if(a===u.i||a===u.H)return A.hq
if(a===u.N)return A.ht
if(a===u.y)return A.dD}return null},
hh(a){var t=this,s=A.hd
if(A.at(t))s=A.ha
else if(t===u.K)s=A.ew
else if(A.aQ(t)){s=A.hf
if(t===u.a3)s=A.h9
else if(t===u.F)s=A.ex
else if(t===u.l)s=A.h7
else if(t===u.ae)s=A.ev
else if(t===u.G)s=A.h8
else if(t===u.C)s=A.a5}else if(t===u.S)s=A.O
else if(t===u.N)s=A.ap
else if(t===u.y)s=A.d9
else if(t===u.H)s=A.eu
else if(t===u.i)s=A.da
else if(t===u.m)s=A.f
t.a=s
return t.a(a)},
he(a){var t=this
if(a==null)return A.aQ(t)
return A.eM(v.typeUniverse,A.hU(a,t),t)},
hg(a){if(a==null)return!0
return this.x.b(a)},
hu(a){var t,s=this
if(a==null)return A.aQ(s)
t=s.f
if(a instanceof A.q)return!!a[t]
return!!J.ar(a)[t]},
hp(a){var t,s=this
if(a==null)return A.aQ(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.q)return!!a[t]
return!!J.ar(a)[t]},
ho(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.q)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
eC(a){if(typeof a=="object"){if(a instanceof A.q)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
hd(a){var t=this
if(a==null){if(A.aQ(t))return a}else if(t.b(a))return a
throw A.w(A.ey(a,t),new Error())},
hf(a){var t=this
if(a==null||t.b(a))return a
throw A.w(A.ey(a,t),new Error())},
ey(a,b){return new A.bu("TypeError: "+A.eh(a,A.C(b,null)))},
eI(a,b,c,d){if(A.eM(v.typeUniverse,a,b))return a
throw A.w(A.fT("The type argument '"+A.C(a,null)+"' is not a subtype of the type variable bound '"+A.C(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
eh(a,b){return A.cj(a)+": type '"+A.C(A.hB(a),null)+"' is not a subtype of type '"+b+"'"},
fT(a){return new A.bu("TypeError: "+a)},
N(a,b){return new A.bu("TypeError: "+A.eh(a,b))},
hm(a){var t=this
return t.x.b(a)||A.dv(v.typeUniverse,t).b(a)},
hr(a){return a!=null},
ew(a){if(a!=null)return a
throw A.w(A.N(a,"Object"),new Error())},
hv(a){return!0},
ha(a){return a},
eD(a){return!1},
dD(a){return!0===a||!1===a},
d9(a){if(!0===a)return!0
if(!1===a)return!1
throw A.w(A.N(a,"bool"),new Error())},
h7(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.w(A.N(a,"bool?"),new Error())},
da(a){if(typeof a=="number")return a
throw A.w(A.N(a,"double"),new Error())},
h8(a){if(typeof a=="number")return a
if(a==null)return a
throw A.w(A.N(a,"double?"),new Error())},
eB(a){return typeof a=="number"&&Math.floor(a)===a},
O(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.w(A.N(a,"int"),new Error())},
h9(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.w(A.N(a,"int?"),new Error())},
hq(a){return typeof a=="number"},
eu(a){if(typeof a=="number")return a
throw A.w(A.N(a,"num"),new Error())},
ev(a){if(typeof a=="number")return a
if(a==null)return a
throw A.w(A.N(a,"num?"),new Error())},
ht(a){return typeof a=="string"},
ap(a){if(typeof a=="string")return a
throw A.w(A.N(a,"String"),new Error())},
ex(a){if(typeof a=="string")return a
if(a==null)return a
throw A.w(A.N(a,"String?"),new Error())},
f(a){if(A.eC(a))return a
throw A.w(A.N(a,"JSObject"),new Error())},
a5(a){if(a==null)return a
if(A.eC(a))return a
throw A.w(A.N(a,"JSObject?"),new Error())},
eF(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.C(a[r],b)
return t},
hy(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.eF(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.C(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
ez(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.e([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.b.j(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.b(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.C(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.C(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.C(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.C(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.C(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
C(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.C(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.C(a.x,b)+">"
if(m===8){q=A.hE(a.x)
p=a.y
return p.length>0?q+("<"+A.eF(p,b)+">"):q}if(m===10)return A.hy(a,b)
if(m===11)return A.ez(a,b,null)
if(m===12)return A.ez(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.b(b,o)
return b[o]}return"?"},
hE(a){var t=A.eR(a)
if(t!=null)return t
return"minified:"+a},
h2(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
h1(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.d3(a,b,!1)
else if(typeof n=="number"){t=n
s=A.bx(a,5,"#")
r=A.d8(t)
for(q=0;q<t;++q)r[q]=s
p=A.bw(a,b,r)
o[b]=p
return p}else return n},
h_(a,b){return A.es(a.tR,b)},
fZ(a,b){return A.es(a.eT,b)},
d3(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.eq(a,null,b,!1)
s.set(b,t)
return t},
d4(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.eq(a,b,c,!0)
r.set(c,s)
return s},
h0(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.dz(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
eq(a,b,c,d){return A.fR(A.fL(a,b,c,d))},
a4(a,b){b.a=A.hh
b.b=A.hi
return b},
bx(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.P(null,null)
t.w=b
t.as=c
s=A.a4(a,t)
a.eC.set(c,s)
return s},
eo(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.fX(a,b,s,c)
a.eC.set(s,t)
return t},
fX(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.at(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.aQ(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.P(null,null)
r.w=6
r.x=b
r.as=c
return A.a4(a,r)},
en(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.fV(a,b,s,c)
a.eC.set(s,t)
return t},
fV(a,b,c,d){var t,s
if(d){t=b.w
if(A.at(b)||b===u.K)return b
else if(t===1)return A.bw(a,"dY",[b])
else if(b===u.P||b===u.T)return u.e}s=new A.P(null,null)
s.w=7
s.x=b
s.as=c
return A.a4(a,s)},
fY(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.P(null,null)
t.w=13
t.x=b
t.as=r
s=A.a4(a,t)
a.eC.set(r,s)
return s},
bv(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
fU(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
bw(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.bv(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.P(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.a4(a,s)
a.eC.set(q,r)
return r},
dz(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.bv(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.P(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.a4(a,p)
a.eC.set(r,o)
return o},
ep(a,b,c){var t,s,r="+"+(b+"("+A.bv(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.P(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.a4(a,t)
a.eC.set(r,s)
return s},
em(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.bv(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.bv(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.fU(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.P(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.a4(a,q)
a.eC.set(s,p)
return p},
dA(a,b,c,d){var t,s=b.as+("<"+A.bv(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.fW(a,b,c,s,d)
a.eC.set(s,t)
return t},
fW(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.d8(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.a7(a,b,s,0)
n=A.aN(a,c,s,0)
return A.dA(a,o,n,c!==n)}}m=new A.P(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.a4(a,m)},
fL(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
fR(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.fN(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.ej(a,s,m,l,!1)
else if(r===46)s=A.ej(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.an(a.u,a.e,l.pop()))
break
case 94:l.push(A.fY(a.u,l.pop()))
break
case 35:l.push(A.bx(a.u,5,"#"))
break
case 64:l.push(A.bx(a.u,2,"@"))
break
case 126:l.push(A.bx(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.fP(a,l)
break
case 38:A.fO(a,l)
break
case 63:q=a.u
l.push(A.eo(q,A.an(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.en(q,A.an(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.fM(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.ek(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.fS(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.an(a.u,a.e,n)},
fN(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
ej(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.h2(t,p.x)[q]
if(o==null)A.cb('No "'+q+'" in "'+A.fB(p)+'"')
d.push(A.d4(t,p,o))}else d.push(q)
return n},
fP(a,b){var t,s=a.u,r=A.ei(a,b),q=b.pop()
if(typeof q=="string")b.push(A.bw(s,q,r))
else{t=A.an(s,a.e,q)
switch(t.w){case 11:b.push(A.dA(s,t,r,a.n))
break
default:b.push(A.dz(s,t,r))
break}}},
fM(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.ei(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.an(q,a.e,p)
r=new A.c7()
r.a=t
r.b=o
r.c=n
b.push(A.em(q,s,r))
return
case-4:b.push(A.ep(q,b.pop(),t))
return
default:throw A.d(A.bz("Unexpected state under `()`: "+A.r(p)))}},
fO(a,b){var t=b.pop()
if(0===t){b.push(A.bx(a.u,1,"0&"))
return}if(1===t){b.push(A.bx(a.u,4,"1&"))
return}throw A.d(A.bz("Unexpected extended operation "+A.r(t)))},
ei(a,b){var t=b.splice(a.p)
A.ek(a.u,a.e,t)
a.p=b.pop()
return t},
an(a,b,c){if(typeof c=="string")return A.bw(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.fQ(a,b,c)}else return c},
ek(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.an(a,b,c[t])},
fS(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.an(a,b,c[t])},
fQ(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.d(A.bz("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.d(A.bz("Bad index "+c+" for "+b.k(0)))},
eM(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.v(a,b,null,c,null)
s.set(c,t)}return t},
v(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.at(d))return!0
t=b.w
if(t===4)return!0
if(A.at(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.v(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.v(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.v(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.v(a,b.x,c,d,e))return!1
return A.v(a,A.dv(a,b),c,d,e)}if(t===6)return A.v(a,q,c,d,e)&&A.v(a,b.x,c,d,e)
if(r===7){if(A.v(a,b,c,d.x,e))return!0
return A.v(a,b,c,A.dv(a,d),e)}if(r===6)return A.v(a,b,c,q,e)||A.v(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.O)return!0
if(r===12){if(b===u.M)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.v(a,k,c,j,e)||!A.v(a,j,e,k,c))return!1}return A.eA(a,b.x,c,d.x,e)}if(r===11){if(b===u.M)return!0
if(q)return!1
return A.eA(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.hn(a,b,c,d,e)}if(p&&r===10)return A.hs(a,b,c,d,e)
return!1},
eA(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.v(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.v(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.v(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.v(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.v(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
hn(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.d4(a,b,s[p])
return A.et(a,q,null,c,d.y,e)}return A.et(a,b.y,null,c,d.y,e)},
et(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.v(a,b[t],d,e[t],f))return!1
return!0},
hs(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.v(a,s[t],c,r[t],e))return!1
return!0},
aQ(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.at(a))if(t!==6)s=t===7&&A.aQ(a.x)
return s},
at(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
es(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
d8(a){return a>0?new Array(a):v.typeUniverse.sEA},
P:function P(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
c7:function c7(){this.c=this.b=this.a=null},
c9:function c9(a){this.a=a},
d_:function d_(){},
bu:function bu(a){this.a=a},
el(a,b,c){return 0},
ao:function ao(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aM:function aM(a,b){this.a=a
this.$ti=b},
fs(a,b,c){return b.m("@<0>").ag(c).m("dq<1,2>").a(A.eK(a,new A.X(b.m("@<0>").ag(c).m("X<1,2>"))))},
e2(a,b){return new A.X(a.m("@<0>").ag(b).m("X<1,2>"))},
bN(a){return new A.al(a.m("al<0>"))},
ft(a,b){return b.m("e3<0>").a(A.hK(a,new A.al(b.m("al<0>"))))},
dy(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
fK(a,b,c){var t=new A.am(a,b,c.m("am<0>"))
t.c=a.e
return t},
dr(a){var t,s
if(A.dI(a))return"{...}"
t=new A.bm("")
try{s={}
B.b.j($.H,a)
t.a+="{"
s.a=!0
a.am(0,new A.cB(s,t))
t.a+="}"}finally{if(0>=$.H.length)return A.b($.H,-1)
$.H.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
e4(a){return new A.b6(A.bO(A.fu(null),null,!1,a.m("0?")),a.m("b6<0>"))},
fu(a){return 8},
al:function al(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
c8:function c8(a){this.a=a
this.c=this.b=null},
am:function am(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
j:function j(){},
aC:function aC(){},
cB:function cB(a,b){this.a=a
this.b=b},
b6:function b6(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.$ti=b},
bo:function bo(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.$ti=e},
a2:function a2(){},
bt:function bt(){},
h5(a,b,c){var t,s,r,q,p=c-b
if(p<=4096)t=$.eX()
else t=new Uint8Array(p)
for(s=J.ca(a),r=0;r<p;++r){q=s.p(a,b+r)
if((q&255)!==q)q=255
t[r]=q}return t},
h4(a,b,c,d){var t=a?$.eW():$.eV()
if(t==null)return null
if(0===c&&d===b.length)return A.er(t,b)
return A.er(t,b.subarray(c,d))},
er(a,b){var t,s
try{t=a.decode(b)
return t}catch(s){}return null},
h6(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
d7:function d7(){},
d6:function d6(){},
aT:function aT(){},
bE:function bE(){},
bG:function bG(){},
c5:function c5(){},
cW:function cW(a){this.a=a},
d5:function d5(a){this.a=a
this.b=16
this.c=0},
hW(a,b){var t=A.dt(a,b)
if(t!=null)return t
throw A.d(A.dX(a,null,null))},
bO(a,b,c,d){var t,s=c?J.fg(a,d):J.dZ(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
fv(a,b,c){var t,s,r=A.e([],c.m("l<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.x)(a),++s)B.b.j(r,c.a(a[s]))
r.$flags=1
return r},
cA(a,b){var t,s
if(Array.isArray(a))return A.e(a.slice(0),b.m("l<0>"))
t=A.e([],b.m("l<0>"))
for(s=J.dl(a);s.G();)B.b.j(t,s.gM())
return t},
fw(a,b,c,d){var t,s=J.dZ(a,d)
for(t=0;t<a;++t)B.b.A(s,t,b.$1(t))
return s},
e5(a,b){var t=A.fv(a,!1,b)
t.$flags=3
return t},
fE(a,b,c){var t,s
A.du(b,"start")
t=c-b
if(t<0)throw A.d(A.ah(c,b,null,"end",null))
if(t===0)return""
s=A.fF(a,b,c)
return s},
fF(a,b,c){var t=a.length
if(b>=t)return""
return A.fz(a,b,c==null||c>t?t:c)},
ee(a,b,c){var t=J.dl(b)
if(!t.G())return a
if(c.length===0){do a+=A.r(t.gM())
while(t.G())}else{a+=A.r(t.gM())
while(t.G())a=a+c+A.r(t.gM())}return a},
cj(a){if(typeof a=="number"||A.dD(a)||a==null)return J.by(a)
if(typeof a=="string")return JSON.stringify(a)
return A.fy(a)},
bz(a){return new A.cf(a)},
a8(a){return new A.av(!1,null,null,a)},
fA(a){var t=null
return new A.bd(t,t,!1,t,t,a)},
e8(a,b){return new A.bd(null,null,!0,a,b,"Value not in range")},
ah(a,b,c,d,e){return new A.bd(b,c,!0,a,d,"Invalid value")},
cI(a,b,c){if(0>a||a>c)throw A.d(A.ah(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.ah(b,a,c,"end",null))
return b}return c},
du(a,b){if(a<0)throw A.d(A.ah(a,0,null,b,null))
return a},
dm(a,b,c,d,e){return new A.co(b,!0,a,e,"Index out of range")},
aL(a){return new A.c4(a)},
eg(a){return new A.cU(a)},
ed(a){return new A.bl(a)},
a_(a){return new A.ch(a)},
dX(a,b,c){return new A.ck(a,b,c)},
ff(a,b,c){var t,s
if(A.dI(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.e([],u.s)
B.b.j($.H,a)
try{A.hw(a,t)}finally{if(0>=$.H.length)return A.b($.H,-1)
$.H.pop()}s=A.ee(b,u.Y.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
cv(a,b,c){var t,s
if(A.dI(a))return b+"..."+c
t=new A.bm(b)
B.b.j($.H,a)
try{s=t
s.a=A.ee(s.a,a,", ")}finally{if(0>=$.H.length)return A.b($.H,-1)
$.H.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
hw(a,b){var t,s,r,q,p,o,n,m=a.gW(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.G())return
t=A.r(m.gM())
B.b.j(b,t)
l+=t.length+2;++k}if(!m.G()){if(k<=5)return
if(0>=b.length)return A.b(b,-1)
s=b.pop()
if(0>=b.length)return A.b(b,-1)
r=b.pop()}else{q=m.gM();++k
if(!m.G()){if(k<=4){B.b.j(b,A.r(q))
return}s=A.r(q)
if(0>=b.length)return A.b(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gM();++k
for(;m.G();q=p,p=o){o=m.gM();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.b(b,-1)
l-=b.pop().length+2;--k}B.b.j(b,"...")
return}}r=A.r(q)
s=A.r(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.b(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.b.j(b,n)
B.b.j(b,r)
B.b.j(b,s)},
ds(a,b){var t=J.au(a)
b=J.au(b)
b=A.fG(A.ef(A.ef($.eY(),t),b))
return b},
fJ(a){var t=u.N
return B.b.cK(A.e(a.split("&"),u.s),A.e2(t,t),new A.cV(B.F),u.f)},
h3(a,b){var t,s,r,q,p
for(t=a.length,s=0,r=0;r<2;++r){q=b+r
if(!(q<t))return A.b(a,q)
p=a.charCodeAt(q)
if(48<=p&&p<=57)s=s*16+p-48
else{p|=32
if(97<=p&&p<=102)s=s*16+p-87
else throw A.d(A.a8("Invalid URL encoding"))}}return s},
dB(a,b,c,d,e){var t,s,r,q,p=a.length,o=b
for(;;){if(!(o<c)){t=!0
break}if(!(o<p))return A.b(a,o)
s=a.charCodeAt(o)
r=!0
if(s<=127)if(s!==37)r=s===43
if(r){t=!1
break}++o}if(t)if(B.F===d)return B.i.af(a,b,c)
else q=new A.bD(B.i.af(a,b,c))
else{q=A.e([],u.t)
for(o=b;o<c;++o){if(!(o<p))return A.b(a,o)
s=a.charCodeAt(o)
if(s>127)throw A.d(A.a8("Illegal percent encoding in URI"))
if(s===37){if(o+3>p)throw A.d(A.a8("Truncated URI"))
B.b.j(q,A.h3(a,o+1))
o+=2}else if(s===43)B.b.j(q,32)
else B.b.j(q,s)}}u.L.a(q)
return B.bi.cG(q)},
cZ:function cZ(){},
ci:function ci(){},
cf:function cf(a){this.a=a},
cT:function cT(){},
av:function av(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bd:function bd(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
co:function co(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
c4:function c4(a){this.a=a},
cU:function cU(a){this.a=a},
bl:function bl(a){this.a=a},
ch:function ch(a){this.a=a},
cH:function cH(){},
d0:function d0(a){this.a=a},
ck:function ck(a,b,c){this.a=a
this.b=b
this.c=c},
h:function h(){},
ag:function ag(){},
q:function q(){},
bZ:function bZ(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bm:function bm(a){this.a=a},
cV:function cV(a){this.a=a},
eO(a,b,c){A.eI(c,u.H,"T","min")
return Math.min(c.a(a),c.a(b))},
eN(a,b,c){A.eI(c,u.H,"T","max")
return Math.max(c.a(a),c.a(b))},
d1:function d1(){},
ay:function ay(a,b){this.a=a
this.b=b},
bH:function bH(a,b){this.a=a
this.b=b},
bA:function bA(a,b){this.a=a
this.b=b},
cm:function cm(a,b,c,d){var _=this
_.b=_.a=$
_.c=a
_.d=b
_.e=c
_.r=_.f=null
_.y=_.x=_.w=!1
_.z=0
_.Q=d},
ce:function ce(a,b,c){var _=this
_.d=a
_.e=b
_.f=null
_.w=_.r=0
_.x=!1
_.y=null
_.z=c
_.Q=0},
aa:function aa(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=!1},
I:function I(){},
bj:function bj(){},
be:function be(){},
aS:function aS(){},
bk:function bk(){},
bh:function bh(){},
bg:function bg(a){this.b=a},
b7:function b7(){},
ai:function ai(a,b){this.a=a
this.b=b},
R:function R(a,b){this.a=a
this.b=b},
bF:function bF(a,b){this.a=a
this.b=b},
ad:function ad(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
aD:function aD(a,b){this.a=a
this.b=b},
cC:function cC(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=$
_.f=d
_.r=e
_.w=f
_.x=g
_.y=0
_.z=90
_.as=_.Q=null
_.at=h
_.ax=i
_.ay=0},
cD:function cD(){},
cE:function cE(){},
cF:function cF(){},
cG:function cG(){},
S:function S(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
hL(a,b,c){var t,s,r,q,p,o,n,m,l,k,j=A.eG(b),i=A.eG(c)
if(a.L(j.a,j.b)!==B.d)return null
if(a.L(i.a,i.b)!==B.d)return null
if(j.S(0,i))return B.aK
t=u.x
s=A.e4(t)
r=A.fs([j,null],t,u.h)
t=s.$ti.c
s.a0(t.a(j))
for(;;){if(!!s.gbx(0)){q=!1
break}p=s.bA()
if(p.S(0,i)){q=!0
break}for(o=A.eE(a,p),n=o.$ti,o=new A.ao(o.a(),n.m("ao<1>")),n=n.c;o.G();){m=o.b
if(m==null)m=n.a(m)
if(r.aP(m))continue
r.A(0,m,p)
s.a0(t.a(m))}}if(!q)return null
l=A.e([],u.j)
k=i
for(;;){if(!(k!=null&&!k.S(0,j)))break
B.b.j(l,new A.c(k.a*8+4,k.b*8+4))
k=r.p(0,k)}t=u.Q
t=A.cA(new A.bf(l,t),t.c)
t.$flags=1
return t},
eE(a,b){return new A.aM(A.hx(a,b),u.d)},
hx(a,b){return function(){var t=a,s=b
var r=0,q=1,p=[],o,n,m,l,k,j,i,h
return function $async$eE(c,d,e){if(d===1){p.push(e)
r=q}for(;;)switch(r){case 0:o=s.a,n=s.b,m=t.c,l=t.d,k=0
case 2:if(!(k<4)){r=4
break}j=B.y[k]
i=o+B.a.X(j.a)
h=n+B.a.X(j.b)
if(i<0||h<0||i>=m||h>=l){r=3
break}if(t.L(i,h)!==B.d){r=3
break}r=5
return c.b=new A.a3(i,h),1
case 5:case 3:++k
r=2
break
case 4:return 0
case 1:return c.c=p.at(-1),3}}}},
eG(a){return new A.a3(B.a.t(a.a/8),B.a.t(a.b/8))},
a3:function a3(a,b){this.a=a
this.b=b},
aG:function aG(a,b,c){this.a=a
this.b=b
this.c=c},
aI:function aI(a){this.a=a},
T:function T(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=0
_.e=!0
_.w=_.r=_.f=0
_.x=!1},
c:function c(a,b){this.a=a
this.b=b},
aZ:function aZ(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l},
cl:function cl(a,b,c){this.a=a
this.b=b
this.c=c},
cp:function cp(a){this.a=a
this.c=this.b=0},
cq:function cq(a,b,c){this.a=a
this.b=b
this.c=c},
cr:function cr(a,b,c){this.a=a
this.b=b
this.c=c},
cs:function cs(a,b,c){this.a=a
this.b=b
this.c=c},
ct:function ct(a,b){this.a=a
this.b=b},
cu:function cu(){},
M:function M(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cK:function cK(a){this.a=a
this.b=$},
cL:function cL(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
cM:function cM(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cN:function cN(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
cO:function cO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cP:function cP(){},
L:function L(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aJ(a){var t,s,r,q,p,o,n,m,l,k,j
if(a.length===0)throw A.d(A.a8("Sprite needs at least one row"))
t=B.b.gaR(a).length
s=t*a.length
r=new Uint8Array(s)
for(q=0;p=a.length,q<p;++q){o=a[q]
p=o.length
if(p!==t)throw A.d(A.a8("Sprite rows must share one width"))
for(n=q*t,m=0;m<t;++m){if(!(m<p))return A.b(o,m)
l=o[m]
k=n+m
if(l==="."){if(!(k<s))return A.b(r,k)
r[k]=255}else{j=A.hW(l,16)
if(!(k<s))return A.b(r,k)
r[k]=j}}}return new A.c1(t,p,r)},
c1:function c1(a,b,c){this.a=a
this.b=b
this.c=c},
fD(){var t=A.ea().p(0,"seed"),s=A.dt(t==null?"":t,null)
if(s!=null)return B.c.C(Math.abs(s),1e5)
return B.Z.cQ(1e5)},
ea(){var t=A.ap(A.f(A.f(v.G.window).location).search)
if(t.length<=1)return B.b_
return A.fJ(B.i.aX(t,1))},
fC(a){var t
if(a.p(0,"touch")==="1")return!0
if(a.p(0,"touch")==="0")return!1
t=v.G
return A.d9(A.f(A.f(t.window).matchMedia("(pointer: coarse)")).matches)||A.O(A.f(A.f(t.window).navigator).maxTouchPoints)>0},
c0:function c0(a,b,c,d,e,f){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.f=e
_.r=0
_.w=null
_.x=0
_.y=f},
cR:function cR(a){this.a=a},
cS:function cS(a){this.a=a},
cn:function cn(){this.a=null},
cg:function cg(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=$},
c6:function c6(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
cX:function cX(a,b){this.a=a
this.b=b},
cY:function cY(a,b){this.a=a
this.b=b},
eR(a){return v.mangledGlobalNames[a]},
i3(a){throw A.w(new A.b5("Field '"+a+"' has been assigned during initialization."),new Error())},
o(){throw A.w(A.fk(""),new Error())},
dL(){throw A.w(A.fj(""),new Error())},
G(a){var t
if(typeof a=="function")throw A.d(A.a8("Attempting to rewrap a JS function."))
t=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.hb,a)
t[$.dM()]=a
return t},
hb(a,b,c){u.Z.a(a)
if(A.O(c)>=1)return a.$1(b)
return a.$0()},
eJ(a,b,c){var t,s,r,q,p,o,n,m,l=b.a,k=B.a.t((l-c)/8),j=B.a.t((l+c)/8),i=b.b,h=B.a.t((i-c)/8),g=B.a.t((i+c)/8)
for(t=c*c,s=h;s<=g;++s)for(r=s*8,q=r+8,p=k;p<=j;++p){if(a.L(p,s)===B.d)continue
o=p*8
n=l-B.a.V(l,o,o+8)
m=i-B.a.V(i,r,q)
if(n*n+m*m<t)return!0}return!1},
i1(a,b,c,d){var t,s,r,q,p,o,n,m=B.c.V(B.a.aa(c.gn(0)/1.5),1,16),l=c.E(0,1/m)
for(t=l.b,s=t!==0,r=l.a,q=r!==0,p=b,o=0;o<m;++o){if(q){n=new A.c(p.a+r,p.b)
if(!A.eJ(a,n,d))p=n}if(s){n=new A.c(p.a,p.b+t)
if(!A.eJ(a,n,d))p=n}}return p},
aP(a,b,c){var t,s,r,q=b.a,p=c.a-q,o=b.b,n=c.b-o,m=Math.sqrt(p*p+n*n)
if(m<0.000001)return!0
t=B.a.aa(m/1)
for(s=1;s<t;++s){r=s/t
if(a.by(q+p*r,o+n*r))return!1}return!0},
bM(a){var t,s,r
A.O(a)
for(t=0;t<250;++t){s=a^t*2654435769
s=((s^s>>>16)>>>0)*2146121005>>>0
s=((s^s>>>15)>>>0)*2221713035>>>0
s=(s^s>>>16)>>>0
r=A.fl(a,s===0?1:s)
if(A.fr(r))return r}return A.fn(a)},
fl(a,b){var t,s,r,q,p,o,n,m=new A.aI(b===0?2654435769:b),l=A.bO(480,0,!1,u.S)
for(t=0;t<24;++t){B.b.A(l,t,2)
B.b.A(l,456+t,2)}for(s=0;s<20;++s){r=s*24
B.b.A(l,r,2)
B.b.A(l,r+23,2)}q=6+m.R(0,9)
A.fm(l,m,q)
p=9+m.R(0,5)
for(o=0;o<p;++o)A.fq(l,1+m.R(0,10),1+m.R(0,18),m.R(0,5))
n=1+((m.D()>>>8)/16777216<0.3?1:0)
for(o=0;o<n;++o)A.t(l,1+m.R(0,10),2+m.R(0,16),B.l,!0)
A.cx(l,2,q)
A.cx(l,21,q)
return new A.ad(a,b,24,20,l,A.e_(m,l,q),A.cy(2,q),A.cy(21,q))},
fm(a,b,c){var t,s,r,q,p,o,n,m,l,k=b.R(0,4)
if(k===3)t=c<4||c>15
else t=!1
if(t)k=1
s=A.e([],u.j)
B.b.j(s,new A.c(10,c))
switch(k){case 0:for(r=-2;r<=2;++r){if(r===1)continue
B.b.j(s,new A.c(10,c+r))}break
case 1:for(r=-2;r<=2;++r){if(r===0)continue
B.b.j(s,new A.c(10,c+r))}B.b.j(s,new A.c(9,c-3))
B.b.j(s,new A.c(9,c+3))
break
case 2:B.b.j(s,new A.c(10,c-2))
B.b.j(s,new A.c(10,c+2))
B.b.j(s,new A.c(9,c-3))
B.b.j(s,new A.c(9,c+3))
break
case 3:for(r=-1;r<=1;++r)B.b.j(s,new A.c(9,c+r))
for(t=c-2,q=c+2,p=9;p<=10;++p){B.b.j(s,new A.c(p,t))
B.b.j(s,new A.c(p,q))}break}for(t=s.length,o=0;o<s.length;s.length===t||(0,A.x)(s),++o){n=s[o]
m=B.a.X(n.a)
l=B.a.X(n.b)
if(l<2||l>17)continue
if(m<1||m>11)continue
A.t(a,m,l,B.k,!0)}if(k===3)A.t(a,11,c,B.f,!0)},
fq(a,b,c,d){var t,s,r,q,p,o=u.j
switch(d){case 0:t=A.e([B.h],o)
break
case 1:t=A.e([B.h,B.p],o)
break
case 2:t=A.e([B.h,B.t],o)
break
case 3:t=A.e([B.h,B.t,B.R],o)
break
default:t=A.e([B.h,B.p,B.t,B.R],o)}for(o=t.length,s=0;s<t.length;t.length===o||(0,A.x)(t),++s){r=t[s]
q=b+B.a.X(r.a)
p=c+B.a.X(r.b)
if(q>=23||p>=19)continue
A.t(a,q,p,B.f,!0)}},
t(a,b,c,d,e){var t,s,r,q,p,o
if(b<1||b>22||c<1||c>18)return
for(t=A.ft([b,23-b],u.S),t=A.fK(t,t.r,t.$ti.c),s=d.a,r=c*24,q=t.$ti.c;t.G();){p=t.d
o=r+(p==null?q.a(p):p)
if(e){if(!(o>=0&&o<480))return A.b(a,o)
p=a[o]!==0}else p=!1
if(p)continue
B.b.A(a,o,s)}},
cx(a,b,c){var t,s,r,q,p,o
for(t=-1;t<=1;++t)for(s=c+t,r=s>=1,q=s>18,p=-1;p<=1;++p){o=b+p
if(o<1||o>22||!r||q)continue
B.b.A(a,s*24+o,0)}},
e_(a,b,c){var t,s,r,q,p,o=A.e([],u.n),n=[B.q,B.q,B.q,B.q,B.H,B.H,B.I,B.I,B.a_,B.a2,B.a3,B.a0,B.a1]
for(t=n.length,s=0;s<70;++s){r=1+a.R(0,22)
q=1+a.R(0,18)
p=q*24+r
if(!(p>=0&&p<480))return A.b(b,p)
if(b[p]!==0)continue
if(Math.abs(r-2)<=1&&Math.abs(q-c)<=1)continue
if(Math.abs(r-21)<=1&&Math.abs(q-c)<=1)continue
p=a.R(0,13)
if(!(p>=0&&p<t))return A.b(n,p)
B.b.j(o,new A.bF(n[p],new A.c(r*8+2+a.R(0,5),q*8+3+a.R(0,4))))}return o},
fr(a){var t,s,r,q=a.r,p=B.a.t(q.b/8),o=a.w,n=B.a.t(o.b/8),m=B.a.t(q.a/8),l=B.a.t(o.a/8)
if(a.L(m,p)!==B.d||a.L(l,n)!==B.d)return!1
for(t=0,s=1;s<19;++s)for(r=1;r<23;++r)if(a.L(r,s)!==B.d)++t
if(t<40||t>150)return!1
if(A.e1(a,m,p)<2)return!1
if(A.e1(a,l,n)<2)return!1
if(!A.e0(a,m,p))return!1
if(!A.e0(a,l,n))return!1
if(A.aP(a,q,o))return!1
if(!A.fo(a,m,p,l,n))return!1
if(A.fp(a)>0.86)return!1
return!0},
e1(a,b,c){var t,s,r
for(t=0,s=0;s<4;++s){r=B.y[s]
if(a.L(b+B.a.X(r.a),c+B.a.X(r.b))===B.d)++t}return t},
e0(a,b,c){var t,s,r,q,p,o
for(t=-4;t<=4;++t)for(s=c+t,r=s>=1,q=s>18,p=-4;p<=4;++p){o=b+p
if(o<1||o>22||!r||q)continue
if(a.L(o,s)!==B.d)return!0}return!1},
fo(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=u.S,k=A.e4(l),j=A.bN(l),i=c*24+b,h=e*24+d
l=k.$ti.c
k.a0(l.a(i))
j.j(0,i)
while(!k.gbx(0)){t=k.bA()
if(t===h)return!0
s=B.c.C(t,24)
r=B.c.a_(t,24)
for(q=0;q<4;++q){p=B.y[q]
o=s+B.a.X(p.a)
n=r+B.a.X(p.b)
if(o<0||n<0||o>=24||n>=20)continue
if(a.L(o,n)!==B.d)continue
m=n*24+o
if(j.j(0,m))k.a0(l.a(m))}}return!1},
fp(a){var t,s,r
for(t=0,s=1;s<19;++s)for(r=1;r<23;++r)if(a.L(r,s)===B.d)++t
return t/396},
fn(a){var t,s,r,q,p=A.bO(480,0,!1,u.S)
for(t=0;t<24;++t){B.b.A(p,t,2)
B.b.A(p,456+t,2)}for(s=0;s<20;++s){r=s*24
B.b.A(p,r,2)
B.b.A(p,r+23,2)}for(q=-2;q<=2;++q)A.t(p,10,10+q,B.k,!1)
A.t(p,4,5,B.f,!1)
A.t(p,4,14,B.f,!1)
A.t(p,5,5,B.f,!1)
A.t(p,3,6,B.f,!1)
A.t(p,3,13,B.f,!1)
A.t(p,9,4,B.f,!1)
A.t(p,9,15,B.f,!1)
A.t(p,8,6,B.f,!1)
A.t(p,8,13,B.f,!1)
A.t(p,8,3,B.l,!1)
A.t(p,8,16,B.l,!1)
A.t(p,7,4,B.l,!1)
A.t(p,7,15,B.l,!1)
A.t(p,9,7,B.k,!1)
A.t(p,9,13,B.k,!1)
A.t(p,6,8,B.f,!1)
A.t(p,6,12,B.f,!1)
A.cx(p,2,10)
A.cx(p,21,10)
r=(a^24301)>>>0
return new A.ad(a,a,24,20,p,A.e_(new A.aI(r===0?2654435769:r),p,10),A.cy(2,10),A.cy(21,10))},
cy(a,b){return new A.c(a*8+4,b*8+4)},
u(a,b,c,d,e,f,g){var t,s,r,q,p,o,n,m,l,k,j,i
for(t=new A.bZ(b.toUpperCase()),s=(3+g)*f,r=(5+g*2)*f,q=d,p=c;t.G();){o=t.d
if(o===10){q+=r
p=c
continue}n=B.b0.p(0,A.aH(o))
if(n==null)n=B.K
for(m=n.length,l=0;l<5;++l)for(k=q+l*f,j=0;j<3;++j){if(!(l<m))return A.b(n,l)
i=n[l]
if(!(j<i.length))return A.b(i,j)
if(i[j]==="#")a.l(p+j*f,k,f,f,e)}p+=s}},
a9(a,b,c){var t,s,r,q,p
for(t=a.split("\n"),s=t.length,r=0,q=0;q<s;++q){p=t[q].length
if(p>r)r=p}if(r===0)return 0
return r*(3+c)*b-c*b},
D(a,b,c,d,e){A.u(a,b,B.c.a_(a.a-A.a9(b,e,1),2),c,d,e,1)},
hY(){var t,s,r,q,p=v.G,o=A.a5(A.f(p.document).querySelector("#screen"))
if(o==null)throw A.d(A.ed("Missing #screen canvas"))
t=A.a5(o.getContext("2d"))
t.toString
t=new A.cg(o,t)
t.bJ(o)
s=new A.cl(320,240,new Uint8Array(76800))
r=new A.cK(s)
r.b=new A.cp(s)
s=u.N
s=new A.c6(A.bN(s),A.bN(s),A.bN(s),A.bN(s),A.e2(u.S,s))
A.f(p.window).addEventListener("keydown",A.G(s.gcf()))
A.f(p.window).addEventListener("keyup",A.G(s.gci()))
A.f(p.window).addEventListener("blur",A.G(s.gca()))
s.a6("touch-up","up")
s.a6("touch-down","down")
s.a6("touch-left","left")
s.a6("touch-right","right")
s.a6("touch-fire","fire")
s.a7("touch-start","start")
s.a7("touch-view","view")
s.a7("touch-pause","pause")
s.a7("touch-mute","mute")
s.a7("touch-map","map")
q=s.gck()
A.f(p.window).addEventListener("pointerup",A.G(q))
A.f(p.window).addEventListener("pointercancel",A.G(q))
A.f(p.document).addEventListener("contextmenu",A.G(s.gaM()))
p=A.fD()
q=new A.cm(B.a4,B.r,B.j,A.e([],u.o))
q.a=p
q.b=A.bM(p)
q=new A.c0(t,r,s,new A.cn(),q,B.x)
q.c3()
q.bH()}},B={}
var w=[A,J,B]
var $={}
A.dp.prototype={}
J.bJ.prototype={
S(a,b){return a===b},
gJ(a){return A.bc(a)},
k(a){return"Instance of '"+A.bY(a)+"'"},
gK(a){return A.Z(A.dC(this))}}
J.bL.prototype={
k(a){return String(a)},
gJ(a){return a?519018:218159},
gK(a){return A.Z(u.y)},
$ik:1,
$iU:1}
J.b_.prototype={
S(a,b){return null==b},
k(a){return"null"},
gJ(a){return 0},
$ik:1}
J.b2.prototype={$ip:1}
J.a1.prototype={
gJ(a){return 0},
k(a){return String(a)}}
J.bX.prototype={}
J.aj.prototype={}
J.a0.prototype={
k(a){var t=a[$.eT()]
if(t==null)t=a[$.dM()]
if(t==null)return this.bI(a)
return"JavaScript function for "+J.by(t)},
$iW:1}
J.b1.prototype={
gJ(a){return 0},
k(a){return String(a)}}
J.b3.prototype={
gJ(a){return 0},
k(a){return String(a)}}
J.l.prototype={
j(a,b){A.F(a).c.a(b)
a.$flags&1&&A.y(a,29)
a.push(b)},
bB(a,b){A.F(a).m("U(1)").a(b)
a.$flags&1&&A.y(a,16)
this.bq(a,b,!0)},
bq(a,b,c){var t,s,r,q,p
A.F(a).m("U(1)").a(b)
t=[]
s=a.length
for(r=0;r<s;++r){q=a[r]
if(!b.$1(q))t.push(q)
if(a.length!==s)throw A.d(A.a_(a))}p=t.length
if(p===s)return
this.sn(a,p)
for(r=0;r<t.length;++r)a[r]=t[r]},
bu(a,b){A.F(a).m("h<1>").a(b)
a.$flags&1&&A.y(a,"addAll",2)
this.bL(a,b)
return},
bL(a,b){var t,s
u.b.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.d(A.a_(a))
for(s=0;s<t;++s)a.push(b[s])},
I(a){a.$flags&1&&A.y(a,"clear","clear")
a.length=0},
cP(a,b){var t,s=A.bO(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.A(s,t,A.r(a[t]))
return s.join(b)},
O(a,b){var t,s,r
A.F(a).m("1(1,1)").a(b)
t=a.length
if(t===0)throw A.d(A.dn())
if(0>=t)return A.b(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.d(A.a_(a))}return s},
cK(a,b,c,d){var t,s,r
d.a(b)
A.F(a).ag(d).m("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.d(A.a_(a))}return s},
a5(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gaR(a){if(a.length>0)return a[0]
throw A.d(A.dn())},
aV(a,b,c,d,e){var t,s,r,q
A.F(a).m("h<1>").a(d)
a.$flags&2&&A.y(a,5)
A.cI(b,c,a.length)
t=c-b
if(t===0)return
A.du(e,"skipCount")
s=d
r=J.ca(s)
if(e+t>r.gn(s))throw A.d(A.fe())
if(e<b)for(q=t-1;q>=0;--q)a[b+q]=r.p(s,e+q)
else for(q=0;q<t;++q)a[b+q]=r.p(s,e+q)},
ar(a,b){var t,s,r,q,p,o=A.F(a)
o.m("a(1,1)?").a(b)
a.$flags&2&&A.y(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.hk()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.cZ()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.hH(b,2))
if(q>0)this.cr(a,q)},
bG(a){return this.ar(a,null)},
cr(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
k(a){return A.cv(a,"[","]")},
gW(a){return new J.aR(a,a.length,A.F(a).m("aR<1>"))},
gJ(a){return A.bc(a)},
gn(a){return a.length},
sn(a,b){a.$flags&1&&A.y(a,"set length","change the length of")
if(b>a.length)A.F(a).c.a(null)
a.length=b},
p(a,b){if(!(b>=0&&b<a.length))throw A.d(A.dc(a,b))
return a[b]},
A(a,b,c){A.F(a).c.a(c)
a.$flags&2&&A.y(a)
if(!(b>=0&&b<a.length))throw A.d(A.dc(a,b))
a[b]=c},
$ih:1,
$ii:1}
J.bK.prototype={
cV(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.bY(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.cw.prototype={}
J.aR.prototype={
gM(){var t=this.d
return t==null?this.$ti.c.a(t):t},
G(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.x(r)
throw A.d(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iJ:1}
J.aA.prototype={
U(a,b){var t
A.eu(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gao(b)
if(this.gao(a)===t)return 0
if(this.gao(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gao(a){return a===0?1/a<0:a<0},
gaW(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
X(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.d(A.aL(""+a+".toInt()"))},
aa(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.d(A.aL(""+a+".ceil()"))},
t(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.d(A.aL(""+a+".floor()"))},
i(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.d(A.aL(""+a+".round()"))},
V(a,b,c){if(this.U(b,c)>0)throw A.d(A.hF(b))
if(this.U(a,b)<0)return b
if(this.U(a,c)>0)return c
return a},
ad(a,b){var t
if(b>20)throw A.d(A.ah(b,0,20,"fractionDigits",null))
t=a.toFixed(b)
if(a===0&&this.gao(a))return"-"+t
return t},
k(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gJ(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
C(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
if(b<0)return t-b
else return t+b},
a_(a,b){return(a|0)===a?a/b|0:this.cz(a,b)},
cz(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.d(A.aL("Result of truncating division is "+A.r(t)+": "+A.r(a)+" ~/ "+b))},
cw(a,b){var t
if(a>0)t=this.cv(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
cv(a,b){return b>31?0:a>>>b},
gK(a){return A.Z(u.H)},
$iV:1,
$in:1,
$iz:1}
J.az.prototype={
gaW(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
gK(a){return A.Z(u.S)},
$ik:1,
$ia:1}
J.b0.prototype={
gK(a){return A.Z(u.i)},
$ik:1}
J.ac.prototype={
af(a,b,c){return a.substring(b,A.cI(b,c,a.length))},
aX(a,b){return this.af(a,b,null)},
E(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.d(B.Y)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
aT(a,b,c){var t=b-a.length
if(t<=0)return a
return this.E(c,t)+a},
cL(a,b){var t=a.indexOf(b,0)
return t},
U(a,b){var t
A.ap(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
k(a){return a},
gJ(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gK(a){return A.Z(u.N)},
gn(a){return a.length},
$ik:1,
$iV:1,
$ie6:1,
$im:1}
A.b5.prototype={
k(a){return"LateInitializationError: "+this.a}}
A.bD.prototype={
gn(a){return this.a.length},
p(a,b){var t=this.a
if(!(b>=0&&b<t.length))return A.b(t,b)
return t.charCodeAt(b)}}
A.cQ.prototype={}
A.aX.prototype={}
A.aB.prototype={
gW(a){var t=this
return new A.ae(t,t.gn(t),A.a6(t).m("ae<1>"))}}
A.ae.prototype={
gM(){var t=this.d
return t==null?this.$ti.c.a(t):t},
G(){var t,s=this,r=s.a,q=J.ca(r),p=q.gn(r)
if(s.b!==p)throw A.d(A.a_(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.a5(r,t);++s.c
return!0},
$iJ:1}
A.B.prototype={}
A.ak.prototype={
A(a,b,c){A.a6(this).m("ak.E").a(c)
throw A.d(A.aL("Cannot modify an unmodifiable list"))}}
A.aK.prototype={}
A.bf.prototype={
gn(a){return J.cc(this.a)},
a5(a,b){var t=this.a,s=J.ca(t)
return s.a5(t,s.gn(t)-1-b)}}
A.ax.prototype={
k(a){return A.dr(this)},
A(a,b,c){var t=A.a6(this)
t.c.a(b)
t.y[1].a(c)
A.f8()},
$iK:1}
A.aV.prototype={
gn(a){return this.b.length},
aP(a){if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
p(a,b){if(!this.aP(b))return null
return this.b[this.a[b]]},
am(a,b){var t,s,r,q,p=this
p.$ti.m("~(1,2)").a(b)
t=p.$keys
if(t==null){t=Object.keys(p.a)
p.$keys=t}t=t
s=p.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])}}
A.bn.prototype={
gM(){var t=this.d
return t==null?this.$ti.c.a(t):t},
G(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iJ:1}
A.aY.prototype={
aC(){var t=this,s=t.$map
if(s==null){s=new A.b4(t.$ti.m("b4<1,2>"))
A.eK(t.a,s)
t.$map=s}return s},
p(a,b){return this.aC().p(0,b)},
am(a,b){this.$ti.m("~(1,2)").a(b)
this.aC().am(0,b)},
gn(a){return this.aC().a}}
A.aU.prototype={}
A.aW.prototype={
gn(a){return this.b},
gW(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bn(t,t.length,s.$ti.m("bn<1>"))},
q(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.bI.prototype={
S(a,b){if(b==null)return!1
return b instanceof A.ab&&this.a.S(0,b.a)&&A.dG(this)===A.dG(b)},
gJ(a){return A.ds(this.a,A.dG(this))},
k(a){var t=B.b.cP([A.Z(this.$ti.c)],", ")
return this.a.k(0)+" with "+("<"+t+">")}}
A.ab.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.hV(A.db(this.a),this.$ti)}}
A.bi.prototype={}
A.A.prototype={
k(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.eS(s==null?"unknown":s)+"'"},
$iW:1,
gcY(){return this},
$C:"$1",
$R:1,
$D:null}
A.bB.prototype={$C:"$0",$R:0}
A.bC.prototype={$C:"$2",$R:2}
A.c3.prototype={}
A.c2.prototype={
k(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.eS(t)+"'"}}
A.aw.prototype={
S(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.aw))return!1
return this.$_target===b.$_target&&this.a===b.a},
gJ(a){return(A.dK(this.a)^A.bc(this.$_target))>>>0},
k(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.bY(this.a)+"'")}}
A.cJ.prototype={
k(a){return"RuntimeError: "+this.a}}
A.X.prototype={
gn(a){return this.a},
aP(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else{s=this.cM(a)
return s}},
cM(a){var t=this.d
if(t==null)return!1
return this.ab(this.bi(t,a),a)>=0},
p(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.cN(b)},
cN(a){var t,s,r=this.d
if(r==null)return null
t=this.bi(r,a)
s=this.ab(t,a)
if(s<0)return null
return t[s].b},
A(a,b,c){var t,s,r,q,p,o,n=this,m=A.a6(n)
m.c.a(b)
m.y[1].a(c)
if(typeof b=="string"){t=n.b
n.aY(t==null?n.b=n.aK():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=n.c
n.aY(s==null?n.c=n.aK():s,b,c)}else{r=n.d
if(r==null)r=n.d=n.aK()
q=n.an(b)
p=r[q]
if(p==null)r[q]=[n.av(b,c)]
else{o=n.ab(p,b)
if(o>=0)p[o].b=c
else p.push(n.av(b,c))}}},
ap(a,b){if((b&0x3fffffff)===b)return this.bK(this.c,b)
else return this.cO(b)},
cO(a){var t,s,r,q,p=this,o=p.d
if(o==null)return null
t=p.an(a)
s=o[t]
r=p.ab(s,a)
if(r<0)return null
q=s.splice(r,1)[0]
p.aZ(q)
if(s.length===0)delete o[t]
return q.b},
am(a,b){var t,s,r=this
A.a6(r).m("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.d(A.a_(r))
t=t.c}},
aY(a,b,c){var t,s=A.a6(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.av(b,c)
else t.b=c},
bK(a,b){var t
if(a==null)return null
t=a[b]
if(t==null)return null
this.aZ(t)
delete a[b]
return t.b},
au(){this.r=this.r+1&1073741823},
av(a,b){var t=this,s=A.a6(t),r=new A.cz(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else{s=t.f
s.toString
r.d=s
t.f=s.c=r}++t.a
t.au()
return r},
aZ(a){var t=this,s=a.d,r=a.c
if(s==null)t.e=r
else s.c=r
if(r==null)t.f=s
else r.d=s;--t.a
t.au()},
an(a){return J.au(a)&1073741823},
bi(a,b){return a[this.an(b)]},
ab(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.dk(a[s].a,b))return s
return-1},
k(a){return A.dr(this)},
aK(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$idq:1}
A.cz.prototype={}
A.b4.prototype={
an(a){return A.hG(a)&1073741823},
ab(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.dk(a[s].a,b))return s
return-1}}
A.df.prototype={
$1(a){return this.a(a)},
$S:6}
A.dg.prototype={
$2(a,b){return this.a(a,b)},
$S:7}
A.dh.prototype={
$1(a){return this.a(A.ap(a))},
$S:8}
A.aE.prototype={
gK(a){return B.b6},
$ik:1}
A.ba.prototype={}
A.bP.prototype={
gK(a){return B.b7},
$ik:1}
A.aF.prototype={
gn(a){return a.length},
$iE:1}
A.b8.prototype={
p(a,b){A.Y(b,a,a.length)
return a[b]},
A(a,b,c){A.da(c)
a.$flags&2&&A.y(a)
A.Y(b,a,a.length)
a[b]=c},
$ih:1,
$ii:1}
A.b9.prototype={
A(a,b,c){A.O(c)
a.$flags&2&&A.y(a)
A.Y(b,a,a.length)
a[b]=c},
$ih:1,
$ii:1}
A.bQ.prototype={
gK(a){return B.b8},
$ik:1}
A.bR.prototype={
gK(a){return B.b9},
$ik:1}
A.bS.prototype={
gK(a){return B.ba},
p(a,b){A.Y(b,a,a.length)
return a[b]},
$ik:1}
A.bT.prototype={
gK(a){return B.bb},
p(a,b){A.Y(b,a,a.length)
return a[b]},
$ik:1}
A.bU.prototype={
gK(a){return B.bc},
p(a,b){A.Y(b,a,a.length)
return a[b]},
$ik:1}
A.bV.prototype={
gK(a){return B.be},
p(a,b){A.Y(b,a,a.length)
return a[b]},
$ik:1}
A.bW.prototype={
gK(a){return B.bf},
p(a,b){A.Y(b,a,a.length)
return a[b]},
$ik:1}
A.af.prototype={
gK(a){return B.bg},
gn(a){return a.length},
p(a,b){A.Y(b,a,a.length)
return a[b]},
$ik:1,
$iaf:1,
$idw:1}
A.bb.prototype={
gK(a){return B.bh},
gn(a){return a.length},
p(a,b){A.Y(b,a,a.length)
return a[b]},
$ik:1,
$idx:1}
A.bp.prototype={}
A.bq.prototype={}
A.br.prototype={}
A.bs.prototype={}
A.P.prototype={
m(a){return A.d4(v.typeUniverse,this,a)},
ag(a){return A.h0(v.typeUniverse,this,a)}}
A.c7.prototype={}
A.c9.prototype={
k(a){return A.C(this.a,null)}}
A.d_.prototype={
k(a){return this.a}}
A.bu.prototype={}
A.ao.prototype={
gM(){var t=this.b
return t==null?this.$ti.c.a(t):t},
cs(a,b){var t,s,r
a=A.O(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
G(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.G()){p.b=t.gM()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.cs(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.el
return!1}if(0>=q.length)return A.b(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.el
throw o
return!1}if(0>=q.length)return A.b(q,-1)
p.a=q.pop()
n=1
continue}throw A.d(A.ed("sync*"))}return!1},
d_(a){var t,s,r=this
if(a instanceof A.aM){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.b.j(s,r.a)
r.a=t
return 2}else{r.d=J.dl(a)
return 2}},
$iJ:1}
A.aM.prototype={
gW(a){return new A.ao(this.a(),this.$ti.m("ao<1>"))}}
A.al.prototype={
gW(a){var t=this,s=new A.am(t,t.r,t.$ti.m("am<1>"))
s.c=t.e
return s},
gn(a){return this.a},
q(a,b){var t,s
if(b!=="__proto__"){t=this.b
if(t==null)return!1
return u.g.a(t[b])!=null}else{s=this.bO(b)
return s}},
bO(a){var t=this.d
if(t==null)return!1
return this.aB(t[B.i.gJ(a)&1073741823],a)>=0},
j(a,b){var t,s,r=this
r.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.b_(t==null?r.b=A.dy():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.b_(s==null?r.c=A.dy():s,b)}else return r.a0(b)},
a0(a){var t,s,r,q=this
q.$ti.c.a(a)
t=q.d
if(t==null)t=q.d=A.dy()
s=J.au(a)&1073741823
r=t[s]
if(r==null)t[s]=[q.aL(a)]
else{if(q.aB(r,a)>=0)return!1
r.push(q.aL(a))}return!0},
ap(a,b){var t=this
if(typeof b=="string"&&b!=="__proto__")return t.bp(t.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return t.bp(t.c,b)
else return t.cp(b)},
cp(a){var t,s,r,q,p=this.d
if(p==null)return!1
t=J.au(a)&1073741823
s=p[t]
r=this.aB(s,a)
if(r<0)return!1
q=s.splice(r,1)[0]
if(0===s.length)delete p[t]
this.bt(q)
return!0},
I(a){var t=this
if(t.a>0){t.b=t.c=t.d=t.e=t.f=null
t.a=0
t.aJ()}},
b_(a,b){this.$ti.c.a(b)
if(u.g.a(a[b])!=null)return!1
a[b]=this.aL(b)
return!0},
bp(a,b){var t
if(a==null)return!1
t=u.g.a(a[b])
if(t==null)return!1
this.bt(t)
delete a[b]
return!0},
aJ(){this.r=this.r+1&1073741823},
aL(a){var t,s=this,r=new A.c8(s.$ti.c.a(a))
if(s.e==null)s.e=s.f=r
else{t=s.f
t.toString
r.c=t
s.f=t.b=r}++s.a
s.aJ()
return r},
bt(a){var t=this,s=a.c,r=a.b
if(s==null)t.e=r
else s.b=r
if(r==null)t.f=s
else r.c=s;--t.a
t.aJ()},
aB(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.dk(a[s].a,b))return s
return-1},
$ie3:1}
A.c8.prototype={}
A.am.prototype={
gM(){var t=this.d
return t==null?this.$ti.c.a(t):t},
G(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.d(A.a_(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.m("1?").a(s.a)
t.c=s.b
return!0}},
$iJ:1}
A.j.prototype={
gW(a){return new A.ae(a,this.gn(a),A.as(a).m("ae<j.E>"))},
a5(a,b){return this.p(a,b)},
cJ(a,b,c,d){var t,s,r=A.as(a)
r.m("j.E?").a(d)
t=d==null?r.m("j.E").a(d):d
A.cI(b,c,this.gn(a))
for(s=b;s<c;++s)this.A(a,s,t)},
k(a){return A.cv(a,"[","]")},
$ih:1,
$ii:1}
A.aC.prototype={
gn(a){return this.a},
k(a){return A.dr(this)},
$iK:1}
A.cB.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.r(a)
s.a=(s.a+=t)+": "
t=A.r(b)
s.a+=t},
$S:9}
A.b6.prototype={
gW(a){var t=this
return new A.bo(t,t.c,t.d,t.b,t.$ti.m("bo<1>"))},
gbx(a){return this.b===this.c},
gn(a){return(this.c-this.b&this.a.length-1)>>>0},
a5(a,b){var t,s,r=this,q=r.gn(0)
if(0>b||b>=q)A.cb(A.dm(b,q,r,null,"index"))
q=r.a
t=q.length
s=(r.b+b&t-1)>>>0
if(!(s>=0&&s<t))return A.b(q,s)
s=q[s]
return s==null?r.$ti.c.a(s):s},
k(a){return A.cv(this,"{","}")},
bA(){var t,s,r=this,q=r.b
if(q===r.c)throw A.d(A.dn());++r.d
t=r.a
if(!(q<t.length))return A.b(t,q)
s=t[q]
if(s==null)s=r.$ti.c.a(s)
B.b.A(t,q,null)
r.b=(r.b+1&r.a.length-1)>>>0
return s},
a0(a){var t,s,r,q,p=this,o=p.$ti
o.c.a(a)
B.b.A(p.a,p.c,a)
t=p.c
s=p.a.length
t=(t+1&s-1)>>>0
p.c=t
if(p.b===t){r=A.bO(s*2,null,!1,o.m("1?"))
o=p.a
t=p.b
q=o.length-t
B.b.aV(r,0,q,o,t)
B.b.aV(r,q,q+p.b,p.a,0)
p.b=0
p.c=p.a.length
p.a=r}++p.d}}
A.bo.prototype={
gM(){var t=this.e
return t==null?this.$ti.c.a(t):t},
G(){var t,s,r=this,q=r.a
if(r.c!==q.d)A.cb(A.a_(q))
t=r.d
if(t===r.b){r.e=null
return!1}q=q.a
s=q.length
if(!(t<s))return A.b(q,t)
r.e=q[t]
r.d=(t+1&s-1)>>>0
return!0},
$iJ:1}
A.a2.prototype={
k(a){return A.cv(this,"{","}")},
$ih:1,
$ic_:1}
A.bt.prototype={}
A.d7.prototype={
$0(){var t,s
try{t=new TextDecoder("utf-8",{fatal:true})
return t}catch(s){}return null},
$S:3}
A.d6.prototype={
$0(){var t,s
try{t=new TextDecoder("utf-8",{fatal:false})
return t}catch(s){}return null},
$S:3}
A.aT.prototype={}
A.bE.prototype={}
A.bG.prototype={}
A.c5.prototype={}
A.cW.prototype={
cG(a){return new A.d5(this.a).bP(u.L.a(a),0,null,!0)}}
A.d5.prototype={
bP(a,b,c,d){var t,s,r,q,p,o,n,m=this
u.L.a(a)
t=A.cI(b,c,J.cc(a))
if(b===t)return""
if(a instanceof Uint8Array){s=a
r=s
q=0}else{r=A.h5(a,b,t)
t-=b
q=b
b=0}if(t-b>=15){p=m.a
o=A.h4(p,r,b,t)
if(o!=null){if(!p)return o
if(o.indexOf("\ufffd")<0)return o}}o=m.aw(r,b,t,!0)
p=m.b
if((p&1)!==0){n=A.h6(p)
m.b=0
throw A.d(A.dX(n,a,q+m.c))}return o},
aw(a,b,c,d){var t,s,r=this
if(c-b>1000){t=B.c.a_(b+c,2)
s=r.aw(a,b,t,!1)
if((r.b&1)!==0)return s
return s+r.aw(a,t,c,d)}return r.cH(a,b,c,d)},
cH(a,b,c,a0){var t,s,r,q,p,o,n,m,l=this,k="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",j=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",i=65533,h=l.b,g=l.c,f=new A.bm(""),e=b+1,d=a.length
if(!(b>=0&&b<d))return A.b(a,b)
t=a[b]
A:for(s=l.a;;){for(;;e=p){if(!(t>=0&&t<256))return A.b(k,t)
r=k.charCodeAt(t)&31
g=h<=32?t&61694>>>r:(t&63|g<<6)>>>0
q=h+r
if(!(q>=0&&q<144))return A.b(j,q)
h=j.charCodeAt(q)
if(h===0){q=A.aH(g)
f.a+=q
if(e===c)break A
break}else if((h&1)!==0){if(s)switch(h){case 69:case 67:q=A.aH(i)
f.a+=q
break
case 65:q=A.aH(i)
f.a+=q;--e
break
default:q=A.aH(i)
f.a=(f.a+=q)+q
break}else{l.b=h
l.c=e-1
return""}h=0}if(e===c)break A
p=e+1
if(!(e>=0&&e<d))return A.b(a,e)
t=a[e]}p=e+1
if(!(e>=0&&e<d))return A.b(a,e)
t=a[e]
if(t<128){for(;;){if(!(p<c)){o=c
break}n=p+1
if(!(p>=0&&p<d))return A.b(a,p)
t=a[p]
if(t>=128){o=n-1
p=n
break}p=n}if(o-e<20)for(m=e;m<o;++m){if(!(m<d))return A.b(a,m)
q=A.aH(a[m])
f.a+=q}else{q=A.fE(a,e,o)
f.a+=q}if(o===c)break A
e=p}else e=p}if(a0&&h>32)if(s){d=A.aH(i)
f.a+=d}else{l.b=77
l.c=c
return""}l.b=h
l.c=g
d=f.a
return d.charCodeAt(0)==0?d:d}}
A.cZ.prototype={
k(a){return this.a1()}}
A.ci.prototype={}
A.cf.prototype={
k(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.cj(t)
return"Assertion failed"}}
A.cT.prototype={}
A.av.prototype={
gaA(){return"Invalid argument"+(!this.a?"(s)":"")},
gaz(){return""},
k(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.r(q),o=t.gaA()+r+p
if(!t.a)return o
return o+t.gaz()+": "+A.cj(t.gaS())},
gaS(){return this.b}}
A.bd.prototype={
gaS(){return A.ev(this.b)},
gaA(){return"RangeError"},
gaz(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.r(r):""
else if(r==null)t=": Not greater than or equal to "+A.r(s)
else if(r>s)t=": Not in inclusive range "+A.r(s)+".."+A.r(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.r(s)
return t}}
A.co.prototype={
gaS(){return A.O(this.b)},
gaA(){return"RangeError"},
gaz(){if(A.O(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gn(a){return this.f}}
A.c4.prototype={
k(a){return"Unsupported operation: "+this.a}}
A.cU.prototype={
k(a){return"UnimplementedError: "+this.a}}
A.bl.prototype={
k(a){return"Bad state: "+this.a}}
A.ch.prototype={
k(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cj(t)+"."}}
A.cH.prototype={
k(a){return"Out of Memory"}}
A.d0.prototype={
k(a){return"Exception: "+this.a}}
A.ck.prototype={
k(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException",r=this.c
return r!=null?s+(" (at offset "+A.r(r)+")"):s}}
A.h.prototype={
gn(a){var t,s=this.gW(this)
for(t=0;s.G();)++t
return t},
a5(a,b){var t,s
A.du(b,"index")
t=this.gW(this)
for(s=b;t.G();){if(s===0)return t.gM();--s}throw A.d(A.dm(b,b-s,this,null,"index"))},
k(a){return A.ff(this,"(",")")}}
A.ag.prototype={
gJ(a){return A.q.prototype.gJ.call(this,0)},
k(a){return"null"}}
A.q.prototype={$iq:1,
S(a,b){return this===b},
gJ(a){return A.bc(this)},
k(a){return"Instance of '"+A.bY(this)+"'"},
gK(a){return A.hP(this)},
toString(){return this.k(this)}}
A.bZ.prototype={
gM(){return this.d},
G(){var t,s,r,q=this,p=q.b=q.c,o=q.a,n=o.length
if(p===n){q.d=-1
return!1}if(!(p<n))return A.b(o,p)
t=o.charCodeAt(p)
s=p+1
if((t&64512)===55296&&s<n){if(!(s<n))return A.b(o,s)
r=o.charCodeAt(s)
if((r&64512)===56320){q.c=s+1
q.d=65536+((t&1023)<<10)+(r&1023)
return!0}}q.c=s
q.d=t
return!0},
$iJ:1}
A.bm.prototype={
gn(a){return this.a.length},
k(a){var t=this.a
return t.charCodeAt(0)==0?t:t}}
A.cV.prototype={
$2(a,b){var t,s,r,q
u.f.a(a)
A.ap(b)
t=B.i.cL(b,"=")
if(t===-1){if(b!=="")a.A(0,A.dB(b,0,b.length,this.a,!0),"")}else if(t!==0){s=B.i.af(b,0,t)
r=B.i.aX(b,t+1)
q=this.a
a.A(0,A.dB(s,0,s.length,q,!0),A.dB(r,0,r.length,q,!0))}return a},
$S:10}
A.d1.prototype={
cQ(a){if(a<=0||a>4294967296)throw A.d(A.fA("max must be in range 0 < max \u2264 2^32, was "+a))
return Math.random()*a>>>0}}
A.ay.prototype={
a1(){return"GameScreen."+this.b}}
A.bH.prototype={
a1(){return"GameMode."+this.b}}
A.bA.prototype={
a1(){return"CameraMode."+this.b}}
A.cm.prototype={
ae(){var t,s,r,q,p,o=this,n=o.a
n===$&&A.o()
t=A.e([],u.W)
s=A.e([],u.q)
r=A.e([],u.I)
q=A.e([],u.o)
p=A.cA(B.a8,u.S)
n=new A.cC(n,A.i2(),p,t,s,r,B.z,q,new A.aI(334494))
n.b1(0)
o.f=n
n=(o.a^24301)>>>0
t=A.e([],u.j)
o.r=new A.ce(new A.aI(n===0?2654435769:n),t,new A.c(-999,-999))
B.b.I(o.Q)
o.c=B.v},
bC(){var t=this.Q,s=A.cA(t,u.p)
B.b.I(t)
return s},
bE(a,b){var t,s,r,q,p,o,n,m=this,l=1e5
m.z+=a
if(b.x)m.w=!m.w
if(b.y)m.x=!m.x
if(b.Q)m.e=m.e===B.j?B.G:B.j
switch(m.c.a){case 0:if(b.f)m.d=B.r
if(b.r)m.d=B.o
if(b.z){t=m.a
t===$&&A.o()
t=B.c.C(t+7919,l)
m.a=t
m.b=A.bM(t)}if(b.e)m.ae()
break
case 1:if(b.w){m.c=B.J
return}t=m.f
t.toString
if(m.d===B.o){s=m.r
s.toString
r=t.d
r===$&&A.o()
q=t.f
if(1>=q.length)return A.b(q,1)
p=q[1]
o=s.cX(a,q[0],r,p)}else o=new A.aG(b.c,b.d,null)
t.cW(a,new A.aG(b.a,b.b,null),o)
s=t.at
n=A.cA(s,u.p)
B.b.I(s)
B.b.bu(m.Q,n)
if(t.x===B.B)m.c=B.w
break
case 2:if(b.w||b.e)m.c=B.v
else if(b.z){t=m.a
t===$&&A.o()
t=B.c.C(t+7919,l)
m.a=t
m.b=A.bM(t)
m.ae()}break
case 3:if(b.e||b.z){t=m.a
t===$&&A.o()
t=B.c.C(t+7919,l)
m.a=t
m.b=A.bM(t)
m.ae()}break}}}
A.ce.prototype={
cX(a,b,c,d){var t,s,r,q,p,o,n=this
if(c!==n.y){n.y=c
B.b.I(n.e)
n.f=null
n.w=n.r=0
n.x=!1
n.Q=0
n.z=new A.c(-999,-999)}if(!d.e||!b.e)return B.b4
t=b.b.T(0,d.b)
s=t.gn(0)
r=s>0.000001&&A.aP(c,d.b,b.b)
if(r){if(!n.x)n.w=0.32
n.w=Math.max(0,n.w-a)}else n.w=0.32
n.x=r
if((n.r-=a)<=0){n.r=0.18+(n.d.D()>>>8)/16777216*0.12
n.cn(c,d,b,r)}q=n.c1(c,d)
p=d.b.T(0,n.z).gn(0)
n.z=d.b
if(n.f!=null){if((p<0.04?n.Q+=a:n.Q=0)>0.55){n.f=null
B.b.I(n.e)
n.r=n.Q=0}}else n.Q=0
o=r?n.c8(t.N()):null
return new A.aG(q,r&&d.d<=0&&n.w<=0&&s<150,o)},
cn(a,b,c,d){var t,s=this
if(!(b.d<=0)){if(d)s.aj(s.c_(a,b,c))
else s.aj(null)
return}if(d)s.aj(null)
else{t=s.bZ(a,b,c)
s.aj(t==null?a.cU(B.a.t(c.b.a/8),B.a.t(c.b.b/8)):t)}},
aj(a){var t,s=this
if(a==null){s.f=null
B.b.I(s.e)
return}t=s.f
if(t!=null&&t.T(0,a).gn(0)<4)return
s.f=a
B.b.I(s.e)
s.Q=0},
c1(a,b){var t,s,r,q,p,o,n=this,m=n.f
if(m==null)return B.h
if(b.b.T(0,m).gn(0)<3){n.f=null
B.b.I(n.e)
return B.h}t=n.e
if(t.length===0){s=A.hL(a,b.b,m)
if(s==null){n.f=null
return B.h}B.b.bu(t,s)
if(t.length===0){n.f=null
return B.h}}r=t.$flags|0
for(;;){if(t.length!==0){q=b.b
p=B.b.gaR(t)
o=q.a-p.a
p=q.b-p.b
p=Math.sqrt(o*o+p*p)<2.5
q=p}else q=!1
if(!q)break
r&1&&A.y(t,"removeAt",1)
q=t.length
if(0>=q)A.cb(A.e8(0,null))
t.splice(0,1)[0]}if(t.length===0){n.f=null
return B.h}return B.b.gaR(t).T(0,b.b).N()},
c_(a,b,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.a.t(b.b.a/8),c=B.a.t(b.b.b/8)
for(t=a.c-1,s=a.d-1,r=null,q=1/0,p=-6;p<=6;++p)for(o=c+p,n=o>=1,m=o>=s,l=-6;l<=6;++l){k=d+l
if(k<1||!n||k>=t||m)continue
if(a.L(k,o)!==B.d)continue
j=k*8+4
i=o*8+4
h=new A.c(j,i)
g=b.b
f=j-g.a
g=i-g.b
if(Math.sqrt(f*f+g*g)<4)continue
g=a0.b
f=j-g.a
g=i-g.b
if(Math.sqrt(f*f+g*g)<18)continue
if(A.aP(a,h,a0.b))continue
if(!this.bj(a,k,o))continue
g=b.b
f=j-g.a
g=i-g.b
g=Math.sqrt(f*f+g*g)
f=a0.b
j-=f.a
f=i-f.b
e=g+(Math.sqrt(j*j+f*f)<30?24:0)
if(e<q){q=e
r=h}}return r},
bZ(a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=B.a.t(a1.b.a/8),a=B.a.t(a1.b.b/8)
for(t=a0.c-1,s=a0.d-1,r=null,q=1/0,p=-6;p<=6;++p)for(o=a+p,n=o>=1,m=o>=s,l=-6;l<=6;++l){k=b+l
if(k<1||!n||k>=t||m)continue
if(a0.L(k,o)!==B.d)continue
j=k*8+4
i=o*8+4
h=new A.c(j,i)
g=a1.b
f=j-g.a
g=i-g.b
if(Math.sqrt(f*f+g*g)<4)continue
g=a2.b
f=j-g.a
g=i-g.b
e=Math.sqrt(f*f+g*g)
if(e<22||e>150)continue
if(!A.aP(a0,h,a2.b))continue
d=this.bj(a0,k,o)?-18:0
g=a1.b
j-=g.a
g=i-g.b
c=Math.sqrt(j*j+g*g)*0.7+Math.abs(e-78)*0.5+d
if(c<q){q=c
r=h}}return r},
bj(a,b,c){var t,s,r,q
for(t=-1;t<=1;++t)for(s=c+t,r=t===0,q=-1;q<=1;++q){if(q===0&&r)continue
if(a.L(b+q,s)!==B.d)return!0}return!1},
c8(a){var t=((this.d.D()>>>8)/16777216*2-1)*0.012,s=Math.cos(t),r=Math.sin(t),q=a.a,p=a.b
return new A.c(q*s-p*r,q*r+p*s)}}
A.aa.prototype={}
A.I.prototype={}
A.bj.prototype={}
A.be.prototype={}
A.aS.prototype={}
A.bk.prototype={}
A.bh.prototype={}
A.bg.prototype={}
A.b7.prototype={}
A.ai.prototype={
a1(){return"Tile."+this.b}}
A.R.prototype={
a1(){return"DecorKind."+this.b}}
A.bF.prototype={}
A.ad.prototype={
L(a,b){var t,s,r=this
if(a<0||b<0||a>=r.c||b>=r.d)return B.k
t=r.e
s=b*r.c+a
if(!(s>=0&&s<480))return A.b(t,s)
s=t[s]
if(!(s<4))return A.b(B.M,s)
return B.M[s]},
by(a,b){if(a<0||b<0||a>=this.c*8||b>=this.d*8)return!0
return this.L(B.a.t(a/8),B.a.t(b/8))!==B.d},
cU(a,b){return new A.c(a*8+4,b*8+4)}}
A.aD.prototype={
a1(){return"MatchPhase."+this.b}}
A.cC.prototype={
gaU(){var t=this.z
return t<=0?0:B.a.aa(t)},
cW(a,b,c){var t,s,r,q=this
q.ay=Math.max(0,q.ay-a*12)
switch(q.x.a){case 0:for(t=q.f,s=t.length,r=0;r<t.length;t.length===s||(0,A.x)(t),++r)t[r].aq(a)
q.ak(a)
if((q.y-=a)<=0)q.x=B.P
break
case 1:q.cE(a,b,c)
q.cD(a)
q.ak(a)
if((q.z-=a)<=0&&q.x===B.P)q.bh(null)
break
case 2:for(t=q.f,s=t.length,r=0;r<t.length;t.length===s||(0,A.x)(t),++r)t[r].aq(a)
q.ak(a)
if((q.y-=a)<=0)if(q.as!=null){q.x=B.B
A.e5(q.c,u.S)
B.b.j(q.at,new A.b7())}else{t=q.e
t===$&&A.o()
q.b1(t+1)}break
case 3:for(t=q.f,s=t.length,r=0;r<t.length;t.length===s||(0,A.x)(t),++r)t[r].aq(a)
q.ak(a)
break}},
b1(a){var t,s=this
s.e=a
s.d=u.J.a(s.b.$1(s.a+a*7919>>>0))
t=s.f
B.b.I(t)
B.b.j(t,new A.T(0,s.d.r,B.p))
B.b.j(t,new A.T(1,s.d.w,B.u))
B.b.I(s.r)
B.b.I(s.w)
s.Q=null
s.x=B.z
s.y=1.5
s.z=90
s.ay=0
B.b.j(s.at,new A.bh())},
cE(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=[b,c]
for(t=g.f,s=f.length,r=g.at,q=40*a,p=0;p<t.length;++p){o=t[p]
n=o.d
o.aq(a)
if(n>0&&o.d<=0&&o.e)B.b.j(r,new A.be())
if(!o.e)continue
if(!(p<s))return A.b(f,p)
m=f[p]
o.x=!1
n=m.a
if(!(n.a===0&&n.b===0)){l=n.N()
k=o.b
n=g.d
n===$&&A.o()
n=o.b=A.i1(n,k,new A.c(l.a*q,l.b*q),2.5)
j=n.a-k.a
n=n.b-k.b
o.x=Math.sqrt(j*j+n*n)>0.01
o.c=l.bF()}i=m.c
if(i!=null){h=i.N()
if(!(h.a===0&&h.b===0))o.c=h}if(m.b&&o.d<=0)g.c0(o)}},
c0(a){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=a.c,g=i.f,f=a.a,e=1-f
if(!(e>=0&&e<g.length))return A.b(g,e)
t=g[e]
if(t.e){s=t.b.T(0,a.b)
if(s.gn(0)>0.000001){r=s.N()
if(Math.acos(B.a.V(h.a*r.a+h.b*r.b,-1,1))<=0.34){g=i.d
g===$&&A.o()
g=A.aP(g,a.b,t.b)}else g=!1
if(g){a.c=r
h=r}}}q=a.b.u(0,h.E(0,2.2))
B.b.j(i.r,new A.aa(q,h.E(0,180),f,1.8))
a.d=1.5
a.f=0.09
i.ay=Math.max(i.ay,2.4)
a.b.u(0,a.c.E(0,4.5))
B.b.j(i.at,new A.bj())
for(g=i.w,f=i.ax,e=h.a,p=h.b,o=0;o<3;++o){n=8+(f.D()>>>8)/16777216*14
m=f.D()
l=f.D()
k=0.18+(f.D()>>>8)/16777216*0.16
j=(f.D()>>>8)/16777216<0.5?2:3
if(g.length<320)B.b.j(g,new A.S(q,new A.c(e*n+((m>>>8)/16777216-0.5)*14,p*n+((l>>>8)/16777216-0.5)*14),k,k,j,0,1))}},
cD(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this
for(t=a.r,s=t.length,r=a.f,q=a.at,p=0;p<t.length;t.length===s||(0,A.x)(t),++p){o=t[p]
if(o.e)continue
n=o.b
m=n.a*a0
n=n.b*a0
l=Math.max(1,B.a.aa(Math.sqrt(m*m+n*n)/1.1))
k=1/l
m*=k
k=n*k
for(n=o.c,j=1-n,i=0;h=!1,i<l;++i){g=o.a
f=g.a+m
g=g.b+k
o.a=new A.c(f,g)
e=a.d
e===$&&A.o()
if(e.by(f,g)){o.e=!0
B.b.j(q,new A.aS())
a.c2(o.a)
a.ay=Math.max(a.ay,0.8)
break}if(!(j>=0&&j<r.length))return A.b(r,j)
d=r[j]
if(d.e){g=o.a
f=d.b
c=g.a-f.a
b=g.b-f.b
f=c*c+b*b<=16.81
g=f}else g=!1
if(g){h=o.e=!0
a.c9(d,n)
break}}if(h){s=A.F(t).m("U(1)").a(new A.cD())
t.$flags&1&&A.y(t,16)
B.b.bq(t,s,!0)
return}if((o.d-=a0)<=0)o.e=!0}B.b.bB(t,new A.cE())},
c9(a,b){var t,s=this
if(!a.e)return
a.x=a.e=!1
a.f=0
t=s.c
if(!(b<t.length))return A.b(t,b)
B.b.A(t,b,t[b]+1)
if(!(b<t.length))return A.b(t,b)
if(t[b]>=3)s.as=b
s.ay=Math.max(s.ay,4)
B.b.j(s.at,new A.bk())
s.bM(a.b,b)
s.bh(b)},
bh(a){var t=this,s=t.x
if(s===B.A||s===B.B)return
t.Q=a
t.x=B.A
t.y=2.2
t.e===$&&A.o()
A.e5(t.c,u.S)
B.b.j(t.at,new A.bg(a))},
ak(a){var t,s,r,q,p,o,n,m
for(t=this.w,s=t.length,r=0*a,q=0;q<s;++q){p=t[q]
o=p.a
n=p.b
m=n.a
n=n.b
p.a=new A.c(o.a+m*a,o.b+n*a)
m+=r
n+=p.f*a
p.b=new A.c(m,n)
p.b=new A.c(m*0.94,n*0.94)
p.c-=a}B.b.bB(t,new A.cF())},
bM(a,b){var t,s,r,q,p,o,n,m,l,k
for(t=this.w,s=this.ax,r=0;r<14;++r){q=(s.D()>>>8)/16777216*3.141592653589793*2
p=8+(s.D()>>>8)/16777216*34
o=Math.cos(q)
n=Math.sin(q)
m=0.35+(s.D()>>>8)/16777216*0.5
l=(s.D()>>>8)/16777216<0.7?14:1
k=(s.D()>>>8)/16777216<0.35?2:1
if(t.length<320)B.b.j(t,new A.S(a,new A.c(o*p,n*p),m,m,l,46,k))}for(r=0;r<6;++r){o=s.D()
n=s.D()
m=0.3+(s.D()>>>8)/16777216*0.3
if(t.length<320)B.b.j(t,new A.S(a,new A.c(((o>>>8)/16777216-0.5)*20,-6-(n>>>8)/16777216*12),m,m,3,0,1))}},
c2(a){var t,s,r,q,p,o,n,m,l
for(t=this.w,s=this.ax,r=0;r<5;++r){q=(s.D()>>>8)/16777216*3.141592653589793*2
p=6+(s.D()>>>8)/16777216*22
o=Math.cos(q)
n=Math.sin(q)
m=0.12+(s.D()>>>8)/16777216*0.2
l=(s.D()>>>8)/16777216<0.5?10:3
if(t.length<320)B.b.j(t,new A.S(a,new A.c(o*p,n*p),m,m,l,30,1))}}}
A.cD.prototype={
$1(a){return u._.a(a).e},
$S:4}
A.cE.prototype={
$1(a){return u._.a(a).e},
$S:4}
A.cF.prototype={
$1(a){return u.z.a(a).c<=0},
$S:11}
A.cG.prototype={
$1(a){var t
if(!(a<16))return A.b(B.L,a)
t=B.L[a]
return((t&255)<<16|t&65280|t>>>16&255|4278190080)>>>0},
$S:12}
A.S.prototype={}
A.a3.prototype={
S(a,b){if(b==null)return!1
return b instanceof A.a3&&b.a===this.a&&b.b===this.b},
gJ(a){return A.ds(this.a,this.b)},
k(a){return"TilePos("+this.a+", "+this.b+")"}}
A.aG.prototype={}
A.aI.prototype={
D(){var t=this.a
t^=t<<13
t^=t>>>17
return this.a=(t^t<<5)>>>0},
R(a,b){if(b<=a)return a
return a+B.c.C(this.D(),b-a)}}
A.T.prototype={
gbz(){return B.a.V(1-this.d/1.5,0,1)},
aq(a){var t=this,s=t.d
if(s>0)t.d=Math.max(0,s-a)
s=t.f
if(s>0)t.f=Math.max(0,s-a)
if(!t.e){t.w+=a
return}if(t.x)t.r=t.r+a*9
else t.r=0}}
A.c.prototype={
u(a,b){return new A.c(this.a+b.a,this.b+b.b)},
T(a,b){return new A.c(this.a-b.a,this.b-b.b)},
E(a,b){return new A.c(this.a*b,this.b*b)},
gn(a){var t=this.a,s=this.b
return Math.sqrt(t*t+s*s)},
N(){var t=this.gn(0)
if(t<1e-9)return B.h
return new A.c(this.a/t,this.b/t)},
bF(){var t,s,r,q=this.a
if(q===0&&this.b===0)return B.h
t=Math.abs(q)
s=this.b
r=Math.abs(s)
if(t>r*2.414213562373095)return new A.c(J.cd(q),0)
if(r>t*2.414213562373095)return new A.c(0,J.cd(s))
return new A.c(J.cd(q)*0.7071067811865476,J.cd(s)*0.7071067811865476)},
k(a){return"Vec2("+B.a.ad(this.a,1)+", "+B.a.ad(this.b,1)+")"},
S(a,b){if(b==null)return!1
return b instanceof A.c&&b.a===this.a&&b.b===this.b},
gJ(a){return A.ds(this.a,this.b)}}
A.aZ.prototype={}
A.cl.prototype={
h(a,b,c){var t,s,r=this
if(a<0||b<0||a>=r.a||b>=r.b)return
t=r.c
s=b*r.a+a
t.$flags&2&&A.y(t)
if(!(s>=0&&s<t.length))return A.b(t,s)
t[s]=c&255},
B(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j=this
if(c<0||c>=j.b)return
t=Math.min(a,b)
s=Math.max(a,b)
if(s<0||t>=j.a)return
r=Math.max(0,t)
q=j.a
p=Math.min(q-1,s)
o=c*q
for(q=j.c,n=d&255,m=q.$flags|0,l=r;l<=p;++l){k=o+l
m&2&&A.y(q)
if(!(k>=0&&k<q.length))return A.b(q,k)
q[k]=n}},
Y(a,b,c,d){var t,s,r,q,p,o,n,m,l=this
if(a<0||a>=l.a)return
t=Math.max(0,Math.min(b,c))
s=Math.min(l.b-1,Math.max(b,c))
for(r=l.c,q=l.a,p=d&255,o=r.$flags|0,n=t;n<=s;++n){m=n*q+a
o&2&&A.y(r)
if(!(m>=0&&m<r.length))return A.b(r,m)
r[m]=p}},
l(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j,i
if(c<=0||d<=0)return
t=Math.max(0,a)
s=Math.max(0,b)
r=this.a
q=Math.min(r,a+c)
p=Math.min(this.b,b+d)
if(t>=q||s>=p)return
for(o=this.c,n=e&255,m=o.$flags|0,l=s;l<p;++l){k=l*r
for(j=t;j<q;++j){i=k+j
m&2&&A.y(o)
if(!(i>=0&&i<o.length))return A.b(o,i)
o[i]=n}}},
ac(a,b,c,d,e){var t,s,r=this
if(c<=0||d<=0)return
t=a+c-1
r.B(a,t,b,e)
s=b+d-1
r.B(a,t,s,e)
r.Y(a,b,s,e)
r.Y(t,b,s,e)},
F(a,b,c,d,e){var t,s,r,q=Math.abs(c-a),p=a<c?1:-1,o=-Math.abs(d-b),n=b<d?1:-1,m=q+o
for(t=b,s=a;;){this.h(s,t,e)
if(s===c&&t===d)break
r=2*m
if(r>=o){m+=o
s+=p}if(r<=q){m+=q
t+=n}}},
bw(a,a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
u.u.a(a3)
for(t=a.b,s=a.a,r=this.c,q=this.a,p=r.$flags|0,o=a3==null,n=a.c,m=n.length,l=s-1,k=this.b,j=0;j<t;++j){i=a1+j
if(i<0||i>=k)continue
for(h=i*q,g=j*s,f=0;f<s;++f){e=g+f
if(!(e>=0&&e<m))return A.b(n,e)
d=n[e]
if(d===255)continue
c=a0+(a2?l-f:f)
if(c<0||c>=q)continue
b=o?d:a3[d&15]
e=h+c
p&2&&A.y(r)
if(!(e>=0&&e<r.length))return A.b(r,e)
r[e]=b&255}}},
bv(a,b,c){return this.bw(a,b,c,!1,null)},
aQ(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=u.L
g.a(a)
g.a(b)
t=B.b.O(b,B.m)
s=B.b.O(b,B.n)
t=Math.max(0,t)
s=Math.min(this.b-1,s)
r=A.e([],u.w)
for(q=t;q<=s;++q){B.b.I(r)
for(p=0;p<4;p=o){o=p+1
n=o%4
m=b[p]
l=b[n]
if(!(m<=q&&l>q))g=l<=q&&m>q
else g=!0
if(g){g=a[p]
B.b.j(r,g+(q-m)/(l-m)*(a[n]-g))}}B.b.bG(r)
for(k=0;g=k+1,j=r.length,g<j;k+=2){if(!(k<j))return A.b(r,k)
i=B.a.aa(r[k])
if(!(g<r.length))return A.b(r,g)
h=B.a.t(r[g])
if(i<=h)this.B(i,h,q,c)}}},
al(a,b,c,d,e){var t,s,r
for(t=0;t<d;++t)for(s=b+t,r=0;r<c;++r)if(B.c.C(r+t,2)===0)this.h(a+r,s,e)},
P(a,b,c,d,e,f){var t,s,r,q,p,o
for(t=0;t<d;++t)for(s=b+t,r=(s&7)*8,q=0;q<c;++q){p=a+q
o=r+(p&7)
if(!(o<64))return A.b(B.e,o)
if(B.e[o]<f)this.h(p,s,e)}}}
A.cp.prototype={
v(a,b){return B.a.i(148+this.b+(a-b)*0.78)},
Z(a,b,c){return B.a.i(41+this.c+(a+b)*0.54-c)},
H(a,b){return this.Z(a,b,0)},
b4(){var t,s,r,q,p,o=this,n=o.a
n.l(0,32,320,208,4)
for(t=32;t<240;++t)for(s=t*19349663,r=0;r<320;++r)if(B.c.C((r*73856093^s)>>>0,503)===0)n.h(r,t,5)
o.b+=4
o.c+=6
n=u.t
q=A.e([o.v(0,0),o.v(192,0),o.v(192,160),o.v(0,160)],n)
p=A.e([o.H(0,0),o.H(192,0),o.H(192,160),o.H(0,160)],n)
o.b-=4
o.c-=6
o.bY(q,p,5,10)},
b6(a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=u.t,a=A.e([c.v(0,0),c.v(192,0),c.v(192,160),c.v(0,160)],b),a0=A.e([c.H(0,0),c.H(192,0),c.H(192,160),c.H(0,160)],b),a1=B.b.O(a,B.m),a2=B.b.O(a,B.n),a3=B.b.O(a0,B.m),a4=B.b.O(a0,B.n),a5=a6.b
for(b=c.a,t=a5*0.0001,s=a5*0.0007,r=a5+13,q=a3;q<=a4;++q)for(p=(q&7)*8,o=a1;o<=a2;++o){n=(o-(148+c.b))/0.78
m=(q-(41+c.c))/0.54
l=(n+m)/2
k=(m-n)/2
if(l<0||k<0||l>=192||k>=160)continue
j=Math.sin(l*0.07+k*0.05+t)
i=Math.sin(l*0.031-k*0.089+s)
h=Math.min(Math.min(l,192-l),Math.min(k,160-k))+(j*1.8+i*2.2)
if(h<13){g=B.c.V(B.a.i(h/13*64+(B.c.C(c.aF(B.a.t(l/6),B.a.t(k/6),r),17)-8)),0,64)
j=p+(o&7)
if(!(j<64))return A.b(B.e,j)
if(B.e[j]>=g)continue}j=p+(o&7)
if(!(j<64))return A.b(B.e,j)
f=B.e[j]
e=B.c.C(c.aF(B.a.t(l/20),B.a.t(k/20),a5),4)
d=f<14?9:8
if(e===0&&f<7)d=7
if(e===1&&f<4)d=8
if(e===2&&f<5)d=10
b.h(o,q,h<14&&d===7?8:d)}for(t=a5+31,q=a3;q<=a4;++q)for(s=q-1,o=a1;o<=a2;++o){n=(o-(148+c.b))/0.78
m=(q-(41+c.c))/0.54
l=(n+m)/2
k=(m-n)/2
if(l<3||k<3||l>=189||k>=157)continue
if(Math.min(Math.min(l,192-l),Math.min(k,160-k))<12)continue
if(B.c.C(c.aF(B.a.t(l),B.a.t(k),t),97)===0){b.h(o,q,6)
b.h(o+1,s,6)}}},
b5(a){var t,s,r,q,p,o,n,m,l
for(t=a.f,s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.x)(t),++q){p=t[q]
o=p.b
n=o.a
o=o.b
m=B.a.i(148+this.b+(n-o)*0.78)
l=B.a.i(41+this.c+(n+o)*0.54)
switch(p.a.a){case 0:r.h(m,l,6)
r.h(m,l-1,7)
r.h(m+1,l,8)
break
case 1:r.h(m,l,6)
o=l-1
r.h(m,o,14)
n=m+1
r.h(n,o,15)
r.h(n,l-2,10)
break
case 2:r.h(m,l,2)
r.h(m+1,l,3)
break
case 3:r.h(m,l,2)
r.h(m+1,l,1)
r.h(m,l-1,3)
break
case 4:o=m-2
n=m+2
r.B(o,n,l,1)
r.B(m-1,m+1,l-1,2)
r.h(o,l,3)
r.h(n,l,3)
break
case 5:r.h(m,l,4)
r.h(m+1,l,3)
r.h(m,l-1,4)
break
case 6:r.h(m,l,2)
r.h(m+1,l,1)
r.h(m,l-1,3)
break
case 7:r.h(m,l,1)
r.h(m+1,l,2)
r.h(m+2,l,1)
break}}},
bg(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
u.R.a(b)
t=A.e([],u.D)
for(s=a.d,r=a.c,q=r-1,p=s-1,o=0;o<s;++o)for(n=o!==0,m=o===p,l=0;l<r;++l){k=a.L(l,o)
if(k===B.d)continue
j=(l+o+1)*8
if(k===B.k){if(l===0||!n||l===q||m)continue
B.b.j(t,new A.M(j,0,l,new A.cq(g,l,o)))}else if(k===B.f)B.b.j(t,new A.M(j,0,l,new A.cr(g,l,o)))
else if(k===B.l)B.b.j(t,new A.M(j,1,l,new A.cs(g,l,o)))}for(s=b.length,i=0;i<b.length;b.length===s||(0,A.x)(b),++i){h=b[i]
r=h.b
q=r.a
B.b.j(t,new A.M(q+r.b,2,q,new A.ct(g,h)))}B.b.ar(t,new A.cu())
for(s=t.length,i=0;i<t.length;t.length===s||(0,A.x)(t),++i)t[i].d.$0()
if(c)for(s=b.length,i=0;i<b.length;b.length===s||(0,A.x)(b),++i){h=b[i]
if(!h.e)continue
g.c6(h)
g.bW(h)}},
bX(a,b){return this.bg(a,b,!0)},
c7(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=a0.b,a=c.v(b.a,b.b)
b=a0.b
t=c.H(b.a,b.b)
if(!a0.e){c.c5(a0,a,t)
return}b=a0.a===0
s=b?$.eb:$.ec
r=b?12:14
q=a0.c
p=q.a
q=q.b
o=new A.c(p-q,(p+q)*0.6923076923076923).N()
c.ai(a,t+2,11)
n=a0.x&&Math.sin(a0.r)>0.35?-1:0
if(a0.x)m=Math.sin(a0.r)>0?1:-1
else m=0
q=t-3
c.bl(a-4+m,q,r)
c.bl(a+1-m,q,r)
p=o.a
c.b3(c.c4(a0.c),a,q+n,1,p<-0.15,s)
q=o.b
l=new A.c(-q,p)
k=t-9
j=new A.c(a,k)
i=j.u(0,o.E(0,6))
h=j.u(0,o.E(0,11.5))
r=b?12:14
c.aH(j.T(0,new A.c(0,1)),i,0)
c.aH(j.u(0,new A.c(1,-1)),i.u(0,new A.c(1,0)),r)
c.aH(j.u(0,o.E(0,3.4)),h,0)
c.aG(j,o,l,4,6.4,1)
c.aG(j,o,l,6.2,9.2,2)
c.aG(j,o,l,9,11.5,3)
g=j.u(0,o.E(0,11.2)).u(0,l)
b=c.a
b.h(B.a.i(g.a),B.a.i(g.b),4)
f=j.u(0,o.E(0,6)).u(0,l)
b.l(B.a.i(f.a)-1,B.a.i(f.b),2,1,3)
b.h(B.a.i(h.a),B.a.i(h.b),0)
if(a0.f>0){e=B.a.i(a+p*11.5)
d=B.a.i(k+q*11.5)
b.l(e-1,d-1,3,3,10)
b.l(e,d,1,1,4)
b.h(e-2,d,15)
b.h(e+2,d,15)
b.h(e,d-2,15)
b.h(e,d+2,15)}},
c4(a){var t=a.b
if(t>0.4)return $.dO()
if(t<-0.4)return $.dQ()
return $.dP()},
bl(a,b,c){var t=this.a
t.l(a,b,3,4,0)
t.l(a+1,b,1,3,c)},
aG(a,b,c,d,e,f){var t=a.u(0,b.E(0,d)).u(0,c),s=a.u(0,b.E(0,e)).u(0,c)
this.a.F(B.a.i(t.a),B.a.i(t.b),B.a.i(s.a),B.a.i(s.b),f)},
bW(a){var t,s,r=a.b,q=this.v(r.a,r.b)
r=a.b
t=this.H(r.a,r.b)-19
if(t-1<32)return
s=a.a===0?12:14
r=this.a
r.l(q-3,t,7,1,0)
r.l(q-2,t+1,5,1,s)
r.l(q-1,t+2,3,1,s)
r.h(q,t+3,s)
r.h(q,t,4)},
c6(a){var t,s,r,q,p=a.b,o=this.v(p.a,p.b)
p=a.b
t=this.H(p.a,p.b)-18
if(t<32)return
s=B.c.V(B.a.i(a.gbz()*7),0,7)
if(s<=0)return
r=a.a===0?12:14
p=this.a
q=o-3
p.l(q,t+1,7,1,1)
p.l(q,t,s,1,a.d<=0?r:10)
if(a.d<=0)p.h(o+3,t,4)},
ai(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i=c/2|0
for(t=-i,s=i*i,r=this.a,q=-1;q<=1;++q)for(p=b+q+1,o=(p&7)*8,n=q*q,m=t;m<=i;++m){if(m*m/s+n>1)continue
l=a+m+2
k=o+(l&7)
if(!(k<64))return A.b(B.e,k)
j=B.e[k]
if(j<18)r.h(l,p,1)
else if(j<30)r.h(l,p,2)}},
c5(a,b,c){var t,s,r,q,p,o,n,m
this.ai(b,c+2,11)
t=a.a===0
s=t?11:13
r=t?12:14
t=this.a
q=c-4
t.l(b-5,q,11,5,0)
t.l(b-4,q,9,3,s)
t.l(b-3,c-3,4,1,r)
t.l(b+2,q,3,2,r)
for(p=-3;p<=2;++p)for(q=c+p+1,o=p*p,n=-6;n<=6;++n){if(n*n+o>26)continue
m=b+n
if(B.c.C(m+c+p,3)!==0)continue
t.h(m,q,14)}},
bQ(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
for(t=a.r,s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.x)(t),++q){p=t[q]
o=p.a
n=o.a
o=o.b
m=B.a.i(148+this.b+(n-o)*0.78)
l=B.a.i(41+this.c+(n+o)*0.54)
o=p.b
n=o.a
o=o.b
k=new A.c(n-o,(n+o)*0.6923076923076923).N()
for(o=k.a,n=k.b,j=1;j<=6;++j){i=B.a.i(m-o*j)
h=B.a.i(l-n*j)
r.l(i,h,2,2,j<=3?10:4)}r.l(m-1,l-1,3,3,4)}},
bS(a){var t,s,r,q,p,o,n,m
for(t=a.w,s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.x)(t),++q){p=t[q]
o=p.c
if(o<=0)continue
if(o/p.d<0.3){o=p.a
o=(B.a.i(o.a)+B.a.i(o.b)&1)===0}else o=!1
if(o)continue
o=p.a
n=o.a
o=o.b
m=p.r
r.l(B.a.i(148+this.b+(n-o)*0.78),B.a.i(41+this.c+(n+o)*0.54),m,m,p.e)}},
cI(a){var t,s,r,q,p,o,n,m,l,k,j=this
j.c=j.b=0
t=j.a
s=0
for(;;){r=a.d
r===$&&A.o()
if(!(s<=r.c))break
r=s*8
q=148+j.b
p=B.a.i(q+r*0.78)
o=41+j.c
t.F(p,B.a.i(o+r*0.54),B.a.i(q+(r-160)*0.78),B.a.i(o+(r+160)*0.54),2);++s}for(n=0;r=a.d,n<=r.d;++n){r=n*8
q=148+j.b
p=B.a.i(q+(0-r)*0.78)
o=41+j.c
t.F(p,B.a.i(o+r*0.54),B.a.i(q+(192-r)*0.78),B.a.i(o+(192+r)*0.54),2)}q=a.f
p=q.length
if(0>=p)return A.b(q,0)
m=q[0]
if(1>=p)return A.b(q,1)
l=q[1]
k=A.aP(r,m.b,l.b)
r=m.b
r=j.v(r.a,r.b)
q=m.b
q=j.H(q.a,q.b)
p=l.b
p=j.v(p.a,p.b)
o=l.b
o=j.H(o.a,o.b)
t.F(r,q,p,o,k?7:14)},
b3(a,b,c,d,e,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
u.u.a(a0)
t=a.a
s=B.c.i(t*d)
r=a.b
q=B.c.i(r*d)
p=b-B.c.a_(s,2)
o=c-q
for(n=this.a,m=a0==null,--t,l=s-1,--r,k=0;k<q;++k){j=B.c.V(B.a.t(k/d),0,r)
for(i=o+k,h=0;h<s;++h){g=a.cF(B.c.V(B.a.t(h/d),0,t),j)
if(g===255)continue
f=m?g:a0[g&15]
n.h(p+(e?l-h:h),i,f)}}},
b2(a,b,c,d){return this.b3(a,b,c,d,!1,null)},
aH(a,b,c){this.a.F(B.a.i(a.a),B.a.i(a.b),B.a.i(b.a),B.a.i(b.b),c)},
aF(a,b,c){var t=a*374761393^b*668265263^c*1442695041
t=((t^t>>>13)>>>0)*1274126177
return(t^t>>>16)&2147483647},
bY(a,b,c,d){var t,s,r,q,p,o,n,m,l,k=u.L
k.a(a)
k.a(b)
t=B.b.O(a,B.m)
s=B.b.O(a,B.n)
r=B.b.O(b,B.m)
q=B.b.O(b,B.n)
for(k=this.a,p=r;p<=q;++p)for(o=(p&7)*8,n=p+0.5,m=t;m<=s;++m){if(!this.bn(m+0.5,n,a,b))continue
l=o+(m&7)
if(!(l<64))return A.b(B.e,l)
if(B.e[l]<d)k.h(m,p,c)}},
a8(a,b,c,d,e,f,g,h,a0,a1){var t,s,r,q,p,o=u.t,n=A.e([a,c,e,g],o),m=A.e([b,d,f,h],o),l=B.b.O(n,B.m),k=B.b.O(n,B.n),j=B.b.O(m,B.m),i=B.b.O(m,B.n)
for(o=this.a,t=j;t<=i;++t)for(s=(t&7)*8,r=t+0.5,q=l;q<=k;++q){if(!this.bn(q+0.5,r,n,m))continue
p=s+(q&7)
if(!(p<64))return A.b(B.e,p)
if(B.e[p]<a1)o.h(q,t,a0)}},
bn(a,b,c,d){var t,s,r,q,p,o,n,m,l=u.L
l.a(c)
l.a(d)
for(t=0,s=0;s<4;s=r){r=s+1
q=r&3
l=c[q]
p=c[s]
o=d[s]
n=(l-p)*(b-o)-(d[q]-o)*(a-p)
if(n===0)continue
m=n>0?1:-1
if(t===0)t=m
else if(m!==t)return!1}return!0},
ah(a,b,c,d,e,f){var t=this,s=e*f
t.a.F(t.v(a,b),t.Z(a,b,s),t.v(c,d),t.Z(c,d,s),1)}}
A.cq.prototype={
$0(){var t,s,r,q,p,o=this.a,n=this.b,m=this.c,l=n*8,k=m*8,j=l+8,i=k+8,h=n*7+m*13&3,g=18+(h-1)*1.1,f=o.v(l,k),e=o.H(l,k),d=o.v(j,k),c=o.H(j,k),b=o.v(j,i),a=o.H(j,i),a0=o.v(l,i),a1=o.H(l,i),a2=o.v(l,k),a3=o.Z(l,k,g),a4=o.v(j,k),a5=o.Z(j,k,g),a6=o.v(j,i),a7=o.Z(j,i,g),a8=o.v(l,i),a9=o.Z(l,i,g)
o.a8(a0+3,a1+4,b+3,a+4,d+5,c+6,f+5,e+6,1,10)
o.a8(a0+5,a1+6,b+5,a+6,d+7,c+8,f+7,e+8,1,4)
t=o.a
s=u.t
t.aQ(A.e([a0,b,a6,a8],s),A.e([a1,a,a7,a9],s),3)
o.a8(a0,a1,b,a,a6,a7,a8,a9,2,12)
t.aQ(A.e([b,d,a4,a6],s),A.e([a,c,a5,a7],s),2)
o.a8(b,a,d,c,a4,a5,a6,a7,11,10)
t.aQ(A.e([a2,a4,a6,a8],s),A.e([a3,a5,a7,a9],s),3)
o.a8(a2,a3,a4,a5,a6,a7,a8,a9,4,10)
o.ah(l,i,j,i,g,0.34)
o.ah(l,i,j,i,g,0.68)
o.ah(j,i,j,k,g,0.34)
o.ah(j,i,j,k,g,0.68)
if(h===0){h=l+5
t.h(o.v(h,i),o.Z(h,i,g*0.52),4)}if((n*3+m*5&7)===0){r=(l+j)/2
q=o.v(r,i)
p=o.Z(r,i,g*0.62)
o=q-1
t.l(o,p-1,3,2,0)
t.B(o,q+1,p-2,4)}if((n+m*2&3)===1)t.h(a0+1,a1-1,7)
t.F(a2,a3,a8,a9,4)
t.F(a2,a3,a4,a5,4)
t.F(a2,a3,a4,a5,1)
t.F(a4,a5,a6,a7,1)
t.F(a6,a7,a8,a9,1)
t.F(a8,a9,a2,a3,1)
t.F(a0,a1,a8,a9,1)
t.F(b,a,a6,a7,1)
t.F(d,c,a4,a5,1)
t.F(a0,a1,b,a,1)
t.F(b,a,d,c,1)
t.h(b,a+1,2)
t.h(a0,a1+1,1)
t.h(d,c+1,1)
t.h(b+1,a,3)
return null},
$S:0}
A.cr.prototype={
$0(){var t,s=this.a,r=this.b,q=this.c,p=r*8+4,o=q*8+4,n=s.v(p,o),m=s.H(p,o),l=$.dN(),k=B.c.C(r*7+q*13&2147483647,3)
s.ai(n,m+2,13)
t=m+1
s.b2(l[k],n,t,1)
if((r*5+q*3&1)===0){s=s.a
s.h(n-5,t,7)
s.h(n+5,t,6)}return null},
$S:0}
A.cs.prototype={
$0(){var t=this.a,s=this.b*8+4,r=this.c*8+4,q=t.v(s,r),p=t.H(s,r)
t.ai(q,p+2,15)
t.b2($.dR(),q,p,1)
return null},
$S:0}
A.ct.prototype={
$0(){return this.a.c7(this.b)},
$S:0}
A.cu.prototype={
$2(a,b){var t,s,r=u.B
r.a(a)
r.a(b)
t=B.a.U(a.a,b.a)
if(t!==0)return t
s=B.c.U(a.b,b.b)
if(s!==0)return s
return B.a.U(a.c,b.c)},
$S:13}
A.M.prototype={}
A.cK.prototype={
cT(a,b){var t,s,r,q,p=this,o=p.a.c
B.b1.cJ(o,0,o.length,4)
t=a.f
switch(a.c.a){case 0:p.br(a,b)
break
case 1:case 2:case 3:if(t!=null)if(a.e===B.j){o=t.ay
if(o>0.2){o=Math.sin(b*91)
s=t.ay
r=B.a.i(o*s)
o=s}else r=0
q=o>0.2?B.a.i(Math.cos(b*73)*t.ay):0
o=p.b
o===$&&A.o()
o.b=r
o.c=q
o.b4()
s=t.d
s===$&&A.o()
o.b6(s)
o.b5(t.d)
o.bX(t.d,t.f)
o.bQ(t)
o.bS(t)
p.b7(a,t)
p.b9(a,t,b)}else{o=t.ay
if(o>0.2){o=Math.sin(b*91)
s=t.ay
r=B.a.i(o*s)
o=s}else r=0
q=o>0.2?B.a.i(Math.cos(b*73)*t.ay):0
p.ba()
o=t.d
o===$&&A.o()
p.be(o,r,q)
p.bU(t.d,t.f,r,q)
p.ct(t,r,q)
p.cu(t,r,q)
p.b7(a,t)
p.b9(a,t,b)}else p.br(a,b)
break}if(a.w)p.cq(a,b)},
ba(){var t,s,r,q
for(t=this.a,s=32;s<240;++s)for(r=s*19349663,q=0;q<320;++q)if(B.c.C((q*73856093^r)>>>0,503)===0)t.h(q,s,5)
t.P(70,64,192,160,1,12)
t.P(67,60,192,160,1,5)},
b9(a,b,c){var t,s,r,q,p,o,n,m,l,k,j=this,i="BLUE WINS",h="RED WINS",g="MATCH OVER"
if(b.x===B.z&&a.c===B.v){t=j.a
t.P(0,96,320,56,4,52)
s=b.e
s===$&&A.o()
j.a2("ROUND "+(s+1),104,0,3)
r=b.y<0.55
s=r?"FIGHT!":"READY"
q=r?14:7
p=B.c.a_(t.a-A.a9(s,2,1),2)
A.u(t,s,p+1,135,0,2,1)
A.u(t,s,p,134,q,2,1)
if(r)t.B(128,192,144,14)}if(b.x===B.A&&a.c!==B.w&&b.y<1.6500000000000001){t=j.a
t.P(0,32,320,208,4,56)
j.aN(88,92,144,64)
o=b.Q
s=o==null
if(s)n="DRAW"
else n=o===0?i:h
if(s)m=7
else m=o===0?12:14
j.a2(n,100,m,2)
s=b.c
q=s.length
if(0>=q)return A.b(s,0)
l=s[0]
if(1>=q)return A.b(s,1)
j.a2(""+l+" - "+s[1],120,0,3)
A.D(t,b.as==null?"NEXT ROUND":g,145,2,1)}if(a.c===B.J){t=j.a
t.P(0,0,320,240,4,56)
j.aN(88,92,144,64)
j.a2("PAUSED",100,0,3)
A.D(t,"ESC RESUMES",132,2,1)
A.D(t,"R RESTARTS",142,2,1)}if(a.c===B.w){t=j.a
t.P(0,0,320,240,4,56)
j.aN(64,72,192,96)
A.D(t,g,82,2,1)
o=b.as
s=(o==null?0:o)===0
q=s?i:h
j.a2(q,98,s?12:14,3)
q=b.c
l=q.length
if(0>=l)return A.b(q,0)
k=q[0]
if(1>=l)return A.b(q,1)
j.a2(""+k+" - "+q[1],124,0,3)
A.D(t,"ENTER REMATCH",150,B.c.C(B.a.t(c*2),2)===0?14:7,2)}},
be(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=64+b,f=56+c,e=this.a
e.l(g-3,f-3,198,166,8)
t=a.b
for(s=t*83492791,r=0;r<160;++r)for(q=r+f,p=(q&7)*8,o=r*19349663,n=0;n<192;++n){m=n+g
l=p+(m&7)
if(!(l<64))return A.b(B.e,l)
k=B.e[l]
j=k<14?9:8
if(k<4)j=7
e.h(m,q,B.c.C((n*73856093^o^s)>>>0,211)===0?10:j)}for(s=t*1442695041,r=1;r<160;++r)for(q=r*668265263,p=r+f,o=p-1,n=0;n<192;++n)if(B.c.C((n*374761393^q^s)>>>0,113)===0){m=n+g
e.h(m,p,6)
e.h(m+1,o,6)}e.ac(g-1,f-1,194,162,1)
e.B(g,g+192-1,f+160-1,1)
for(s=a.f,q=s.length,i=0;i<s.length;s.length===q||(0,A.x)(s),++i){h=s[i]
p=h.b
n=B.a.i(p.a)+g
r=B.a.i(p.b)+f
switch(h.a.a){case 0:e.h(n,r,6)
e.h(n,r-1,7)
e.h(n+1,r,8)
break
case 1:e.h(n,r,6)
p=r-1
e.h(n,p,14)
o=n+1
e.h(o,p,15)
e.h(o,r-2,10)
break
case 2:e.h(n,r,2)
e.h(n+1,r,3)
break
case 3:e.h(n,r,2)
e.h(n+1,r,1)
e.h(n,r-1,3)
break
case 4:p=n-2
o=n+2
m=r-1
e.B(p,o,m,1)
e.B(n-3,n+3,r,2)
e.B(p,o,r+1,3)
e.h(p,m,3)
break
case 5:e.h(n,r,4)
e.h(n+1,r,3)
e.h(n,r-1,4)
e.h(n+2,r+1,3)
break
case 6:e.h(n,r,2)
e.h(n+1,r,1)
e.h(n,r+1,3)
break
case 7:e.h(n,r,1)
p=r+1
e.h(n+1,p,2)
e.h(n+2,p,1)
break}}},
bc(a,b,c,a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
u.R.a(b)
t=A.e([],u.V)
for(s=a.d,r=a.c,q=r-1,p=s-1,o=0;o<s;o=n)for(n=o+1,m=n*8,l=o*8,k=o!==0,j=o===p,i=0;i<r;++i){h=a.L(i,o)
if(h===B.k){g=i===0||!k||i===q||j
B.b.j(t,new A.L(l+(g?5:6),0,i,new A.cL(d,g,a,i,o,c,a0)))}else if(h===B.f)B.b.j(t,new A.L(m,0,i,new A.cM(d,a,i,o,c,a0)))
else if(h===B.l)B.b.j(t,new A.L(m,1,i,new A.cN(d,i,o,c,a0)))}for(s=b.length,f=0;f<b.length;b.length===s||(0,A.x)(b),++f){e=b[f]
r=e.b
B.b.j(t,new A.L(r.b+2,2,r.a,new A.cO(d,e,c,a0)))}B.b.ar(t,new A.cP())
for(s=t.length,f=0;f<t.length;t.length===s||(0,A.x)(t),++f)t[f].d.$0()
if(a1)for(s=b.length,f=0;f<b.length;b.length===s||(0,A.x)(b),++f){e=b[f]
if(e.e)d.bT(e,c,a0)}},
bU(a,b,c,d){return this.bc(a,b,c,d,!0)},
bk(a,b,c){if(c<0||b>=a.c||c>=a.d)return!1
return a.L(b,c)===B.k},
bV(a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=a1.b,a=64+B.a.i(b.a)+a2,a0=56+B.a.i(b.b)+a3
if(!a1.e){c.bR(a1,a,a0)
return}b=a1.a===0
t=b?$.eb:$.ec
s=b?12:14
c.bd(a,a0+2,11)
r=a1.x&&Math.sin(a1.r)>0.35?-1:0
if(a1.x)q=Math.sin(a1.r)>0?1:-1
else q=0
p=a-4
o=a0-3
c.b8(p+q,o,s)
n=a+1
c.b8(n-q,o,s)
o=a1.c
m=c.a
m.bw(c.bN(o),p,a0-13+r,o.a<-0.3,t)
l=a1.c
k=new A.c(-l.b,l.a)
o=a0-9
j=new A.c(a,o)
i=j.u(0,l.E(0,6))
h=j.u(0,l.E(0,11.5))
s=b?12:14
b=a0-10
c.aE(new A.c(a,b),i,0)
c.aE(new A.c(n,b),i.u(0,new A.c(1,0)),s)
c.aE(j.u(0,l.E(0,3.4)),h,0)
c.aD(j,l,k,4,6.4,1)
c.aD(j,l,k,6.2,9.2,2)
c.aD(j,l,k,9,11.5,3)
g=j.u(0,l.E(0,11.2)).u(0,k)
m.h(B.a.i(g.a),B.a.i(g.b),4)
f=j.u(0,l.E(0,6)).u(0,k)
m.l(B.a.i(f.a)-1,B.a.i(f.b),2,1,3)
m.h(B.a.i(h.a),B.a.i(h.b),0)
if(a1.f>0){b=a1.c
e=B.a.i(a+b.a*11.5)
d=B.a.i(o+b.b*11.5)
m.l(e-1,d-1,3,3,10)
m.h(e,d,4)
m.h(e-2,d,15)
m.h(e+2,d,15)
m.h(e,d-2,15)
m.h(e,d+2,15)}},
bN(a){var t=a.b
if(t>0.4)return $.dO()
if(t<-0.4)return $.dQ()
return $.dP()},
b8(a,b,c){var t=this.a
t.l(a,b,3,4,0)
t.l(a+1,b,1,3,c)},
aE(a,b,c){this.a.F(B.a.i(a.a),B.a.i(a.b),B.a.i(b.a),B.a.i(b.b),c)},
aD(a,b,c,d,e,f){var t=a.u(0,b.E(0,d)).u(0,c),s=a.u(0,b.E(0,e)).u(0,c)
this.a.F(B.a.i(t.a),B.a.i(t.b),B.a.i(s.a),B.a.i(s.b),f)},
bT(a,b,c){var t,s,r,q=a.b,p=64+B.a.i(q.a)+b,o=56+B.a.i(q.b)+c-17
if(o<32)return
t=B.c.V(B.a.i(a.gbz()*7),0,7)
if(t<=0)return
s=a.a===0?12:14
q=this.a
r=p-3
q.l(r,o+1,7,1,1)
q.l(r,o,t,1,a.d<=0?s:10)
if(a.d<=0)q.h(p+3,o,4)},
bd(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i=c/2|0
for(t=-i,s=i*i,r=this.a,q=-1;q<=1;++q)for(p=b+q+1,o=(p&7)*8,n=q*q,m=t;m<=i;++m){if(m*m/s+n>1)continue
l=a+m+2
k=o+(l&7)
if(!(k<64))return A.b(B.e,k)
j=B.e[k]
if(j<18)r.h(l,p,1)
else if(j<30)r.h(l,p,2)}},
bR(a,b,c){var t,s,r,q,p,o,n,m
this.bd(b,c+2,11)
t=a.a===0
s=t?11:13
r=t?12:14
t=this.a
q=c-4
t.l(b-5,q,11,5,0)
t.l(b-4,q,9,3,s)
t.l(b-3,c-3,4,1,r)
t.l(b+2,q,3,2,r)
for(p=-3;p<=2;++p)for(q=c+p+1,o=p*p,n=-6;n<=6;++n){if(n*n+o>26)continue
m=b+n
if(B.c.C(m+c+p,3)!==0)continue
t.h(m,q,14)}},
ct(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h
for(t=a.r,s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.x)(t),++q){p=t[q]
o=p.b.N()
n=p.a
m=64+B.a.i(n.a)+b
l=56+B.a.i(n.b)+c
for(n=o.a,k=o.b,j=1;j<=6;++j){i=B.a.i(m-n*j)
h=B.a.i(l-k*j)
r.l(i,h,2,2,j<=3?10:4)}r.l(m-1,l-1,3,3,4)}},
cu(a,b,c){var t,s,r,q,p,o,n
for(t=a.w,s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.x)(t),++q){p=t[q]
o=p.c
if(o<=0)continue
if(o/p.d<0.3){o=p.a
o=(B.a.i(o.a)+B.a.i(o.b)&1)===0}else o=!1
if(o)continue
o=p.a
n=p.r
r.l(64+B.a.i(o.a)+b,56+B.a.i(o.b)+c,n,n,p.e)}},
b7(a,b){var t,s,r,q,p,o,n,m=this.a
m.l(0,0,320,32,5)
m.B(0,319,31,1)
A.u(m,"P1",6,5,12,2,1)
for(t=b.c,s=0;s<3;++s){if(0>=t.length)return A.b(t,0)
this.bb(31+s*10,7,12,t[0]>s)}A.u(m,"P2",314-A.a9("P2",2,1),5,14,2,1)
for(s=0;s<3;++s){if(1>=t.length)return A.b(t,1)
this.bb(264+s*10,7,14,t[1]>s)}t=b.e
t===$&&A.o()
r="R"+(t+1)
t=b.gaU()
q=""+B.c.a_(t,60)+":"+B.i.aT(B.c.k(B.c.C(t,60)),2,"0")
p=B.c.a_(320-(A.a9(r,2,1)+5+A.a9(q,2,1)),2)
A.u(m,r,p,5,0,2,1)
t=A.a9(r,2,1)
o=b.gaU()<=10?14:0
A.u(m,q,p+t+5,5,o,2,1)
n=a.d===B.o?"CPU":"2P"
t=b.d
t===$&&A.o()
A.D(m,n+"  SEED "+B.i.aT(B.c.k(B.c.C(t.a,1e5)),5,"0"),20,2,1)},
bb(a,b,c,d){var t=this.a,s=a+2
if(d){t.l(a,b,5,5,c)
t.h(s,b,4)
t.h(s,b+4,1)}else{t.ac(a,b,5,5,2)
t.h(s,b+2,5)}},
br(a,b){var t,s,r,q=this,p=a.e,o=u.W,n=a.b
if(p===B.j){n===$&&A.o()
p=n.r
t=new A.T(0,p,B.p)
s=n.w
r=new A.T(1,s,B.u)
t.c=s.T(0,p).N()
r.c=p.T(0,s).N()
s=q.b
s===$&&A.o()
o=u.R.a(A.e([t,r],o))
s.c=s.b=0
s.b4()
s.b6(n)
s.b5(n)
s.bg(n,o,!1)
q.bf(a,b)}else{n===$&&A.o()
q.ba()
q.be(n,0,0)
p=n.r
t=new A.T(0,p,B.p)
s=n.w
r=new A.T(1,s,B.u)
t.c=s.T(0,p).N()
r.c=p.T(0,s).N()
q.bc(n,A.e([t,r],o),0,0,!1)
q.bf(a,b)}},
bf(a,b){var t,s,r,q=this,p="SNIPER",o=q.a
o.P(0,0,320,240,4,56)
q.bm(32,36,256,168,1)
t=B.c.a_(320-A.a9(p,5,1),2)
A.u(o,p,t+3,53,1,5,1)
A.u(o,p,t,50,14,5,1)
A.D(o,"COVER FIRE",86,2,2)
o.B(80,240,104,1)
if(a.y){q.aI("VS CPU",114,!0)
A.D(o,"TOUCH CONTROLS",132,2,2)}else{q.aI("1  TWO PLAYERS",114,a.d===B.r)
q.aI("2  VS CPU",132,a.d===B.o)}s=B.c.C(B.a.t(b*2),2)
r=a.y?"TAP START":"ENTER  START"
A.D(o,r,152,s===0?14:7,2)
if(a.y){A.D(o,"PAD MOVE   FIRE SHOOT",172,2,1)
A.D(o,"VIEW CAMERA   NEW MAP",182,2,1)}else{A.D(o,"R  NEW MAP    M  "+(a.x?"SOUND OFF":"SOUND ON"),172,2,1)
A.D(o,"P1 ARROWS+Z   P2 WASD+SPACE   V VIEW",182,2,1)}s=a.a
s===$&&A.o()
s=B.i.aT(B.c.k(B.c.C(s,1e5)),5,"0")
r=a.e===B.j?"ISO":"3Q"
A.D(o,"SEED "+s+"  "+r,192,2,1)},
aI(a,b,c){var t=this.a
if(c){A.u(t,">",78,b,15,2,1)
A.u(t,a,94,b,7,2,1)}else A.u(t,a,94,b,2,2,1)},
bm(a,b,c,d,e){var t,s,r,q,p=this.a
p.P(a+6,b+8,c,d,1,8)
p.P(a+3,b+4,c,d,1,4)
p.l(a,b,c,d,5)
p.ac(a,b,c,d,e)
t=a+1
s=a+c
r=b+1
p.B(t,s-2,r,4)
q=b+d
p.Y(t,r,q-2,4)
p.h(a,b,10);--s
p.h(s,b,10);--q
p.h(a,q,10)
p.h(s,q,10)},
aN(a,b,c,d){return this.bm(a,b,c,d,1)},
a2(a,b,c,d){var t=B.c.a_(320-A.a9(a,d,1),2),s=this.a
A.u(s,a,t+1,b+1,1,d,1)
A.u(s,a,t,b,c,d,1)},
cq(a,b){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=a.f
if(h==null){t=i.a
t.l(8,40,150,22,5)
t.ac(8,40,150,22,1)
A.u(t,"DBG TITLE",12,44,7,1,1)
s=a.a
s===$&&A.o()
A.u(t,"SEED "+s,12,52,7,1,1)
return}t=h.f
s=t.length
if(0>=s)return A.b(t,0)
r=t[0]
if(1>=s)return A.b(t,1)
q=t[1]
if(a.e===B.j){t=i.b
t===$&&A.o()
t.cI(h)}else{for(t=i.a,p=8;p<192;p+=8)t.Y(64+p,56,215,2)
for(o=8;o<160;o+=8)t.B(64,255,56+o,2)
s=h.d
s===$&&A.o()
n=A.aP(s,r.b,q.b)
s=r.b
m=B.a.i(s.a)
s=B.a.i(s.b)
l=q.b
k=B.a.i(l.a)
l=B.a.i(l.b)
j=n?7:14
t.F(64+m,56+s,64+k,56+l,j)}t=i.a
t.l(0,32,180,40,5)
t.ac(0,32,180,40,1)
A.u(t,"DBG "+i.cm(h.x),3,35,7,1,1)
s=h.d
s===$&&A.o()
A.u(t,"SEED "+s.a,3,41,7,1,1)
s=r.b
A.u(t,"P1 "+B.a.i(s.a)+","+B.a.i(s.b)+" RL"+B.a.ad(r.d,1),3,47,12,1,1)
s=q.b
A.u(t,"P2 "+B.a.i(s.a)+","+B.a.i(s.b)+" RL"+B.a.ad(q.d,1),3,53,14,1,1)
s=B.a.ad(b,1)
m=a.e===B.j?"ISO":"3Q"
A.u(t,"T "+s+"  "+m,3,59,2,1,1)},
cm(a){switch(a.a){case 0:return"INTRO"
case 1:return"PLAY"
case 2:return"ROUND END"
case 3:return"MATCH END"}}}
A.cL.prototype={
$0(){var t,s,r,q,p,o=this,n=o.a,m=o.d,l=o.e,k=o.f,j=o.r,i=m*8,h=l*8
if(o.b){t=64+i+k
s=56+h+j
n=n.a
n.al(t,s+6,8,2,1)
m=s-6
n.l(t,m,8,3,2)
n.P(t,m,8,3,3,20)
l=t+7
n.B(t,l,m,4)
m=s-3
n.B(t,l,m,1)
n.l(t,m,8,11,2)
n.P(t,m,8,11,3,16)
k=s+7
n.Y(t,m,k,1)
n.Y(l,m,k,1)
n.B(t,l,s+1,1)
n.B(t,l,k,1)
n.Y(t+3,s-1,s,1)
n.Y(t+6,s+3,s+4,1)}else{r=o.c
t=64+i+k
s=56+h+j
q=n.bk(r,m,l-1)
p=r.b
k=!n.bk(r,m,l+1)
if(k)n.a.al(t,s+6,8,2,1)
if(!q){j=n.a
i=s-16
j.l(t,i,8,6,2)
j.P(t,i,8,6,3,22)
h=t+7
j.B(t,h,i,4)
if((m*7+l*5+p&3)===0){j.h(t+2,i,1)
j.h(t+3,i,1)}j.B(t,h,s-10,1)}n=n.a
j=s-10
n.l(t,j,8,18,2)
n.P(t,j,8,18,3,18)
i=s+7
n.Y(t,j,i,1)
h=t+7
n.Y(h,j,i,1)
n.B(t,h,s-4,1)
n.B(t,h,s+2,1)
n.B(t,h,i,1)
n.h(t+1,s-8,4)
n.h(t+4,s-1,4)
i=t+2
n.h(i,s+4,4)
if((m*11+l*5+p&15)===0)n.h(t+5,s+5,7)
if(k){m=s+8
n.h(t,m,2)
n.h(i,m,1)
n.h(t+5,m,3)
n.h(h,s+9,1)}}return null},
$S:0}
A.cM.prototype={
$0(){var t=this,s=t.c,r=t.d,q=64+s*8+t.e,p=56+r*8+t.f,o=t.b.b,n=$.dN(),m=B.c.C(s*7+r*13+o&2147483647,3),l=t.a.a,k=p+5
l.al(q+1,k,8,3,1)
l.bv(n[m],q-1,p-1)
if((s*5+r*3+o&7)===0){l.h(q+3,k,7)
l.h(q+4,k,8)}return null},
$S:0}
A.cN.prototype={
$0(){var t=this,s=64+t.b*8+t.d-3,r=56+(t.c+1)*8+t.e-19,q=t.a.a
q.al(s+4,r+16,7,3,1)
q.bv($.dR(),s,r)
return null},
$S:0}
A.cO.prototype={
$0(){var t=this
return t.a.bV(t.b,t.c,t.d)},
$S:0}
A.cP.prototype={
$2(a,b){var t,s,r=u.r
r.a(a)
r.a(b)
t=B.a.U(a.a,b.a)
if(t!==0)return t
s=B.c.U(a.b,b.b)
if(s!==0)return s
return B.a.U(a.c,b.c)},
$S:14}
A.L.prototype={}
A.c1.prototype={
cF(a,b){var t,s,r=this
if(a<0||b<0||a>=r.a||b>=r.b)return 255
t=r.c
s=b*r.a+a
if(!(s>=0&&s<t.length))return A.b(t,s)
return t[s]}}
A.c0.prototype={
bH(){var t,s,r,q,p=A.ea(),o=A.fC(p),n=this.f
n.y=o
if(o){t=A.a5(A.f(v.G.document).body)
if(t!=null)A.f(t.classList).add("touch")}if(p.p(0,"cpu")==="1")n.d=B.o
else if(p.p(0,"cpu")==="0")n.d=B.r
else if(o)n.d=B.o
if(p.p(0,"debug")==="1")n.w=!0
if(p.p(0,"mute")==="1")n.x=!0
s=p.p(0,"view")
if(s==null)s=""
if(s==="3q"||s==="oblique"||p.p(0,"iso")==="0")n.e=B.G
else if(s==="iso"||s==="isometric"||p.p(0,"iso")==="1")n.e=B.j
if(p.p(0,"autostart")==="1"){n.ae()
t=p.p(0,"warp")
r=A.dt(t==null?"":t,null)
for(t=(r==null?0:r)*60,q=0;q<t;++q)n.bE(0.016666666666666666,B.x)
n.bC()}this.bs()},
bs(){A.O(A.f(v.G.window).requestAnimationFrame(A.G(this.gcd())))},
ce(a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4=A.da(a6)/1000,a5=a3.w
a3.w=a4
t=a5==null?0:a4-a5
if(t<0||t>0.25)t=0
a3.r+=t
a3.x+=t
s=a3.d
r=s.b0("ArrowUp","ArrowDown","ArrowLeft","ArrowRight")
q=s.c
p=q.q(0,"left")?-1:0
if(q.q(0,"right"))++p
o=q.q(0,"up")?-1:0
n=new A.c(p,q.q(0,"down")?o+1:o).N()
m=n.a===0&&n.b===0?r:n
l=s.a
q=l.q(0,"KeyZ")||l.q(0,"KeyX")||q.q(0,"fire")
k=s.b0("KeyW","KeyS","KeyA","KeyD")
l=l.q(0,"Space")
j=s.b
i=j.q(0,"Enter")||j.q(0,"NumpadEnter")||j.q(0,"KeyZ")||j.q(0,"Space")||s.d.q(0,"start")
h=j.q(0,"Digit1")
g=j.q(0,"Digit2")
f=j.q(0,"Escape")||j.q(0,"KeyP")||s.d.q(0,"pause")
e=j.q(0,"F1")
d=j.q(0,"KeyM")||s.d.q(0,"mute")
c=j.q(0,"KeyR")||s.d.q(0,"map")
b=j.q(0,"KeyV")||s.d.q(0,"view")
j.I(0)
s.d.I(0)
s=a3.y
j=s.e||i
i=s.f||h
h=s.r||g
g=s.w||f
f=s.x||e
e=s.y||d
d=s.z||c
a=new A.aZ(m,q,k,l,j,i,h,g,f,e,d,s.Q||b)
a3.y=B.x
s=a3.f
a0=0
a1=!0
for(;;){if(!(a3.r>=0.016666666666666666&&a0<5))break
s.bE(0.016666666666666666,a1?a:new A.aZ(m,q,k,l,!1,!1,!1,!1,!1,!1,!1,!1))
a3.r-=0.016666666666666666;++a0
a1=!1}if(a0===5)a3.r=0
if(a0===0)a3.y=a
for(q=s.bC(),l=q.length,k=a3.e,a2=0;a2<q.length;q.length===l||(0,A.x)(q),++a2)k.cR(q[a2],s.x)
q=a3.c
q.cT(s,a3.x)
a3.b.cS(q.a)
a3.bs()},
c3(){var t=v.G
A.f(t.window).addEventListener("keydown",A.G(new A.cR(this)))
A.f(t.document).addEventListener("pointerdown",A.G(new A.cS(this)))}}
A.cR.prototype={
$1(a){A.f(a)
this.a.e.bD()},
$S:2}
A.cS.prototype={
$1(a){A.f(a)
this.a.e.bD()},
$S:2}
A.cn.prototype={
bD(){var t,s
try{t=this.a
if(t==null)t=this.a=A.f(new v.G.AudioContext())
A.f(t.resume())}catch(s){this.a=null}},
cR(a,b){var t=this,s="sawtooth",r="square",q="triangle"
if(b||t.a==null)return
if(a instanceof A.bj){t.a9(240,0.13,0.055,52,s)
t.a9(90,0.08,0.035,45,r)}else if(a instanceof A.be)t.cA(880,0.045,0.016,1320)
else if(a instanceof A.aS)t.a9(150,0.045,0.02,70,r)
else if(a instanceof A.bk){t.a9(520,0.28,0.06,70,s)
t.a9(130,0.16,0.04,40,r)}else if(a instanceof A.bh){t.aO(330,0.07,0.03)
t.a3(440,0.1,0.11,0.03)}else if(a instanceof A.bg)if(a.b==null){t.cB(220,0.16,0.035,q)
t.cC(180,0.16,0.16,0.035,q)}else{t.aO(392,0.09,0.03)
t.a3(523,0.09,0.1,0.03)
t.a3(659,0.14,0.2,0.03)}else if(a instanceof A.b7){t.aO(392,0.1,0.035)
t.a3(523,0.1,0.12,0.035)
t.a3(659,0.1,0.24,0.035)
t.a3(784,0.28,0.36,0.035)}},
a4(a,b,c,d,e,f){var t,s,r,q,p=this.a
if(p==null)return
t=A.da(p.currentTime)+c
s=A.f(p.createOscillator())
r=A.f(p.createGain())
s.type=f
A.f(A.f(s.frequency).setValueAtTime(a,t))
if(e!=null&&e>0)A.f(A.f(s.frequency).exponentialRampToValueAtTime(e,t+b))
A.f(A.f(r.gain).setValueAtTime(0.0001,t))
A.f(A.f(r.gain).exponentialRampToValueAtTime(d,t+0.005))
q=t+b
A.f(A.f(r.gain).exponentialRampToValueAtTime(0.0001,q))
A.a5(s.connect(r))
A.a5(r.connect(A.f(p.destination)))
s.start(t)
s.stop(q+0.03)},
a9(a,b,c,d,e){return this.a4(a,b,0,c,d,e)},
cA(a,b,c,d){return this.a4(a,b,0,c,d,"square")},
aO(a,b,c){return this.a4(a,b,0,c,null,"square")},
a3(a,b,c,d){return this.a4(a,b,c,d,null,"square")},
cB(a,b,c,d){return this.a4(a,b,0,c,null,d)},
cC(a,b,c,d,e){return this.a4(a,b,c,d,null,e)}}
A.cg.prototype={
bJ(a){var t,s,r,q,p=this,o=p.a
o.width=320
o.height=240
o=p.b
o.imageSmoothingEnabled=!1
o=A.f(o.createImageData(320,240))
p.c!==$&&A.dL()
p.c=o
o=u.c.a(o.data)
p.d!==$&&A.dL()
p.d=o
o=new Uint8Array(256)
p.e!==$&&A.dL()
p.e=o
for(t=0;t<16;++t){s=$.eU()[t]
r=t*4
if(!(r<256))return A.b(o,r)
o[r]=s&255
q=r+1
if(!(q<256))return A.b(o,q)
o[q]=s>>>8&255
q=r+2
if(!(q<256))return A.b(o,q)
o[q]=s>>>16&255
r+=3
if(!(r<256))return A.b(o,r)
o[r]=s>>>24&255}},
cS(a){var t,s,r,q,p,o,n,m,l,k=this,j=a.c
for(t=j.length,s=k.d,r=k.e,q=0;q<t;++q){p=j[q]*4
o=q*4
s===$&&A.o()
r===$&&A.o()
if(!(p<256))return A.b(r,p)
n=r[p]
s.$flags&2&&A.y(s)
m=s.length
if(!(o<m))return A.b(s,o)
s[o]=n
n=o+1
l=p+1
if(!(l<256))return A.b(r,l)
l=r[l]
if(!(n<m))return A.b(s,n)
s[n]=l
l=o+2
n=p+2
if(!(n<256))return A.b(r,n)
n=r[n]
if(!(l<m))return A.b(s,l)
s[l]=n
n=o+3
l=p+3
if(!(l<256))return A.b(r,l)
l=r[l]
if(!(n<m))return A.b(s,n)
s[n]=l}t=k.c
t===$&&A.o()
k.b.putImageData(t,0,0)}}
A.c6.prototype={
cg(a){var t
A.f(a)
t=A.ap(a.code)
if(B.b5.q(0,t))a.preventDefault()
if(A.d9(a.repeat))return
this.a.j(0,t)
this.b.j(0,t)},
cj(a){this.a.ap(0,A.ap(A.f(a).code))},
cb(a){var t,s=this
A.f(a)
s.a.I(0)
s.b.I(0)
s.c.I(0)
s.d.I(0)
t=s.e
if(t.a>0){t.b=t.c=t.d=t.e=t.f=null
t.a=0
t.au()}},
a6(a,b){var t,s,r=A.a5(A.f(v.G.document).getElementById(a))
if(r==null)return
r.addEventListener("pointerdown",A.G(new A.cX(this,b)))
for(t=this.gco(),s=0;s<3;++s)r.addEventListener(B.aJ[s],A.G(t))
r.addEventListener("contextmenu",A.G(this.gaM()))},
a7(a,b){var t=A.a5(A.f(v.G.document).getElementById(a))
if(t==null)return
t.addEventListener("pointerdown",A.G(new A.cY(this,b)))
t.addEventListener("contextmenu",A.G(this.gaM()))},
cl(a){this.bo(A.f(a))},
bo(a){var t=this.e.ap(0,A.O(A.f(a).pointerId))
if(t!=null)this.c.ap(0,t)},
cc(a){var t
A.f(a)
t=A.a5(A.f(v.G.document).body)
t=t==null?null:A.d9(A.f(t.classList).contains("touch"))
if(t===!0)a.preventDefault()},
b0(a,b,c,d){var t,s=this.a,r=s.q(0,c)?-1:0
if(s.q(0,d))++r
t=s.q(0,a)?-1:0
return new A.c(r,s.q(0,b)?t+1:t).N()}}
A.cX.prototype={
$1(a){var t,s
A.f(a)
a.preventDefault()
t=this.a
s=this.b
t.e.A(0,A.O(a.pointerId),s)
t.c.j(0,s)},
$S:2}
A.cY.prototype={
$1(a){A.f(a).preventDefault()
this.a.d.j(0,this.b)},
$S:2};(function aliases(){var t=J.a1.prototype
t.bI=t.k})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers.installStaticTearOff,r=hunkHelpers._instance_1u,q=hunkHelpers._static_1
t(J,"hk","fi",16)
s(A,"i0",2,null,["$1$2","$2"],["eO",function(a,b){return A.eO(a,b,u.H)}],5,0)
s(A,"i_",2,null,["$1$2","$2"],["eN",function(a,b){return A.eN(a,b,u.H)}],5,0)
r(A.c0.prototype,"gcd","ce",15)
var p
r(p=A.c6.prototype,"gcf","cg",1)
r(p,"gci","cj",1)
r(p,"gca","cb",1)
r(p,"gck","cl",1)
r(p,"gco","bo",1)
r(p,"gaM","cc",1)
q(A,"i2","bM",17)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.q,null)
r(A.q,[A.dp,J.bJ,A.bi,J.aR,A.ci,A.j,A.cQ,A.h,A.ae,A.B,A.ak,A.ax,A.bn,A.a2,A.A,A.aC,A.cz,A.P,A.c7,A.c9,A.ao,A.c8,A.am,A.bo,A.aT,A.bE,A.d5,A.cZ,A.cH,A.d0,A.ck,A.ag,A.bZ,A.bm,A.d1,A.cm,A.ce,A.aa,A.I,A.bF,A.ad,A.cC,A.S,A.a3,A.aG,A.aI,A.T,A.c,A.aZ,A.cl,A.cp,A.M,A.cK,A.L,A.c1,A.c0,A.cn,A.cg,A.c6])
r(J.bJ,[J.bL,J.b_,J.b2,J.b1,J.b3,J.aA,J.ac])
r(J.b2,[J.a1,J.l,A.aE,A.ba])
r(J.a1,[J.bX,J.aj,J.a0])
s(J.bK,A.bi)
s(J.cw,J.l)
r(J.aA,[J.az,J.b0])
r(A.ci,[A.b5,A.cJ,A.d_,A.cf,A.cT,A.av,A.c4,A.cU,A.bl,A.ch])
s(A.aK,A.j)
s(A.bD,A.aK)
r(A.h,[A.aX,A.aM])
s(A.aB,A.aX)
r(A.aB,[A.bf,A.b6])
r(A.ax,[A.aV,A.aY])
r(A.a2,[A.aU,A.bt])
s(A.aW,A.aU)
r(A.A,[A.bI,A.bB,A.bC,A.c3,A.df,A.dh,A.cD,A.cE,A.cF,A.cG,A.cR,A.cS,A.cX,A.cY])
s(A.ab,A.bI)
r(A.c3,[A.c2,A.aw])
s(A.X,A.aC)
s(A.b4,A.X)
r(A.bC,[A.dg,A.cB,A.cV,A.cu,A.cP])
r(A.ba,[A.bP,A.aF])
r(A.aF,[A.bp,A.br])
s(A.bq,A.bp)
s(A.b8,A.bq)
s(A.bs,A.br)
s(A.b9,A.bs)
r(A.b8,[A.bQ,A.bR])
r(A.b9,[A.bS,A.bT,A.bU,A.bV,A.bW,A.af,A.bb])
s(A.bu,A.d_)
s(A.al,A.bt)
r(A.bB,[A.d7,A.d6,A.cq,A.cr,A.cs,A.ct,A.cL,A.cM,A.cN,A.cO])
s(A.bG,A.aT)
s(A.c5,A.bG)
s(A.cW,A.bE)
r(A.av,[A.bd,A.co])
r(A.cZ,[A.ay,A.bH,A.bA,A.ai,A.R,A.aD])
r(A.I,[A.bj,A.be,A.aS,A.bk,A.bh,A.bg,A.b7])
t(A.aK,A.ak)
t(A.bp,A.j)
t(A.bq,A.B)
t(A.br,A.j)
t(A.bs,A.B)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",n:"double",z:"num",m:"String",U:"bool",ag:"Null",i:"List",q:"Object",K:"Map",p:"JSObject"},mangledNames:{},types:["~()","~(p)","ag(p)","@()","U(aa)","0^(0^,0^)<z>","@(@)","@(@,m)","@(m)","~(q?,q?)","K<m,m>(K<m,m>,m)","U(S)","a(a)","a(M,M)","a(L,L)","~(n)","a(@,@)","ad(a)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti")}
A.h_(v.typeUniverse,JSON.parse('{"bX":"a1","aj":"a1","a0":"a1","ia":"aE","bL":{"U":[],"k":[]},"b_":{"k":[]},"b2":{"p":[]},"a1":{"p":[]},"l":{"i":["1"],"p":[],"h":["1"]},"bK":{"bi":[]},"cw":{"l":["1"],"i":["1"],"p":[],"h":["1"]},"aR":{"J":["1"]},"aA":{"n":[],"z":[],"V":["z"]},"az":{"n":[],"a":[],"z":[],"V":["z"],"k":[]},"b0":{"n":[],"z":[],"V":["z"],"k":[]},"ac":{"m":[],"V":["m"],"e6":[],"k":[]},"bD":{"j":["a"],"ak":["a"],"i":["a"],"h":["a"],"j.E":"a","ak.E":"a"},"aX":{"h":["1"]},"aB":{"h":["1"]},"ae":{"J":["1"]},"aK":{"j":["1"],"ak":["1"],"i":["1"],"h":["1"]},"bf":{"aB":["1"],"h":["1"]},"ax":{"K":["1","2"]},"aV":{"ax":["1","2"],"K":["1","2"]},"bn":{"J":["1"]},"aY":{"ax":["1","2"],"K":["1","2"]},"aU":{"a2":["1"],"c_":["1"],"h":["1"]},"aW":{"aU":["1"],"a2":["1"],"c_":["1"],"h":["1"]},"bI":{"A":[],"W":[]},"ab":{"A":[],"W":[]},"A":{"W":[]},"bB":{"A":[],"W":[]},"bC":{"A":[],"W":[]},"c3":{"A":[],"W":[]},"c2":{"A":[],"W":[]},"aw":{"A":[],"W":[]},"X":{"aC":["1","2"],"dq":["1","2"],"K":["1","2"]},"b4":{"X":["1","2"],"aC":["1","2"],"dq":["1","2"],"K":["1","2"]},"af":{"dw":[],"j":["a"],"i":["a"],"E":["a"],"p":[],"h":["a"],"B":["a"],"k":[],"j.E":"a"},"aE":{"p":[],"k":[]},"ba":{"p":[]},"bP":{"p":[],"k":[]},"aF":{"E":["1"],"p":[]},"b8":{"j":["n"],"i":["n"],"E":["n"],"p":[],"h":["n"],"B":["n"]},"b9":{"j":["a"],"i":["a"],"E":["a"],"p":[],"h":["a"],"B":["a"]},"bQ":{"j":["n"],"i":["n"],"E":["n"],"p":[],"h":["n"],"B":["n"],"k":[],"j.E":"n"},"bR":{"j":["n"],"i":["n"],"E":["n"],"p":[],"h":["n"],"B":["n"],"k":[],"j.E":"n"},"bS":{"j":["a"],"i":["a"],"E":["a"],"p":[],"h":["a"],"B":["a"],"k":[],"j.E":"a"},"bT":{"j":["a"],"i":["a"],"E":["a"],"p":[],"h":["a"],"B":["a"],"k":[],"j.E":"a"},"bU":{"j":["a"],"i":["a"],"E":["a"],"p":[],"h":["a"],"B":["a"],"k":[],"j.E":"a"},"bV":{"j":["a"],"i":["a"],"E":["a"],"p":[],"h":["a"],"B":["a"],"k":[],"j.E":"a"},"bW":{"j":["a"],"i":["a"],"E":["a"],"p":[],"h":["a"],"B":["a"],"k":[],"j.E":"a"},"bb":{"dx":[],"j":["a"],"i":["a"],"E":["a"],"p":[],"h":["a"],"B":["a"],"k":[],"j.E":"a"},"ao":{"J":["1"]},"aM":{"h":["1"]},"al":{"a2":["1"],"e3":["1"],"c_":["1"],"h":["1"]},"am":{"J":["1"]},"j":{"i":["1"],"h":["1"]},"aC":{"K":["1","2"]},"b6":{"aB":["1"],"h":["1"]},"bo":{"J":["1"]},"a2":{"c_":["1"],"h":["1"]},"bt":{"a2":["1"],"c_":["1"],"h":["1"]},"bG":{"aT":["m","i<a>"]},"c5":{"aT":["m","i<a>"]},"n":{"z":[],"V":["z"]},"a":{"z":[],"V":["z"]},"i":{"h":["1"]},"z":{"V":["z"]},"m":{"V":["m"],"e6":[]},"bZ":{"J":["a"]},"bj":{"I":[]},"be":{"I":[]},"aS":{"I":[]},"bk":{"I":[]},"bh":{"I":[]},"bg":{"I":[]},"b7":{"I":[]},"fd":{"i":["a"],"h":["a"]},"dx":{"i":["a"],"h":["a"]},"dw":{"i":["a"],"h":["a"]},"fb":{"i":["a"],"h":["a"]},"fH":{"i":["a"],"h":["a"]},"fc":{"i":["a"],"h":["a"]},"fI":{"i":["a"],"h":["a"]},"f9":{"i":["n"],"h":["n"]},"fa":{"i":["n"],"h":["n"]}}'))
A.fZ(v.typeUniverse,JSON.parse('{"aX":1,"aK":1,"aF":1,"bt":1,"bE":2}'))
var u=(function rtii(){var t=A.aq
return{_:t("aa"),U:t("V<@>"),Z:t("W"),p:t("I"),v:t("ab<a>"),Y:t("h<@>"),q:t("l<aa>"),n:t("l<bF>"),o:t("l<I>"),I:t("l<S>"),W:t("l<T>"),s:t("l<m>"),j:t("l<c>"),V:t("l<L>"),D:t("l<M>"),w:t("l<n>"),b:t("l<@>"),t:t("l<a>"),T:t("b_"),m:t("p"),M:t("a0"),E:t("E<@>"),J:t("ad"),R:t("i<T>"),a:t("i<@>"),L:t("i<a>"),f:t("K<m,m>"),c:t("af"),P:t("ag"),K:t("q"),z:t("S"),O:t("ib"),Q:t("bf<c>"),N:t("m"),x:t("a3"),k:t("k"),A:t("aj"),r:t("L"),B:t("M"),d:t("aM<a3>"),y:t("U"),i:t("n"),S:t("a"),e:t("dY<ag>?"),C:t("p?"),u:t("i<a>?"),X:t("q?"),F:t("m?"),h:t("a3?"),g:t("c8?"),l:t("U?"),G:t("n?"),a3:t("a?"),ae:t("z?"),H:t("z")}})();(function constants(){var t=hunkHelpers.makeConstList
B.a5=J.bJ.prototype
B.b=J.l.prototype
B.c=J.az.prototype
B.a=J.aA.prototype
B.i=J.ac.prototype
B.a6=J.a0.prototype
B.a7=J.b2.prototype
B.b1=A.bb.prototype
B.Q=J.bX.prototype
B.C=J.aj.prototype
B.n=new A.ab(A.i_(),u.v)
B.m=new A.ab(A.i0(),u.v)
B.D=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.S=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.X=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.T=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.W=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.V=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.U=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.E=function(hooks) { return hooks; }

B.Y=new A.cH()
B.bk=new A.cQ()
B.F=new A.c5()
B.Z=new A.d1()
B.j=new A.bA(0,"isometric")
B.G=new A.bA(1,"oblique")
B.q=new A.R(0,"grass")
B.a_=new A.R(1,"flower")
B.H=new A.R(2,"pebble")
B.I=new A.R(3,"rubble")
B.a0=new A.R(4,"crater")
B.a1=new A.R(5,"bones")
B.a2=new A.R(6,"debris")
B.a3=new A.R(7,"track")
B.r=new A.bH(0,"twoPlayers")
B.o=new A.bH(1,"vsCpu")
B.a4=new A.ay(0,"title")
B.v=new A.ay(1,"playing")
B.J=new A.ay(2,"paused")
B.w=new A.ay(3,"results")
B.h=new A.c(0,0)
B.x=new A.aZ(B.h,!1,B.h,!1,!1,!1,!1,!1,!1,!1,!1,!1)
B.a8=t([0,0],u.t)
B.K=t(["###","..#",".#.","...",".#."],u.s)
B.e=t([0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21],u.t)
B.L=t([2761760,4864558,7826268,11049086,15985368,14997697,4476206,6844735,9082214,11845009,14202218,3886938,7705500,7619381,11031871,12876380],u.t)
B.d=new A.ai(0,"floor")
B.f=new A.ai(1,"rock")
B.k=new A.ai(2,"wall")
B.l=new A.ai(3,"tree")
B.M=t([B.d,B.f,B.k,B.l],A.aq("l<ai>"))
B.bj=new A.c(0,-1)
B.t=new A.c(0,1)
B.u=new A.c(-1,0)
B.p=new A.c(1,0)
B.y=t([B.bj,B.t,B.u,B.p],u.j)
B.aJ=t(["pointerup","pointercancel","pointerleave"],u.s)
B.aK=t([],u.j)
B.b3={}
B.b_=new A.aV(B.b3,[],A.aq("aV<m,m>"))
B.aP=t(["...","...","...","...","..."],u.s)
B.aT=t(["###","#.#","###","#.#","#.#"],u.s)
B.aU=t(["##.","#.#","##.","#.#","##."],u.s)
B.aa=t(["###","#..","#..","#..","###"],u.s)
B.aj=t(["##.","#.#","#.#","#.#","##."],u.s)
B.ao=t(["###","#..","##.","#..","###"],u.s)
B.aN=t(["###","#..","##.","#..","#.."],u.s)
B.aB=t(["###","#..","#.#","#.#","###"],u.s)
B.at=t(["#.#","#.#","###","#.#","#.#"],u.s)
B.aV=t(["###",".#.",".#.",".#.","###"],u.s)
B.aW=t(["..#","..#","..#","#.#","###"],u.s)
B.av=t(["#.#","#.#","##.","#.#","#.#"],u.s)
B.ab=t(["#..","#..","#..","#..","###"],u.s)
B.ap=t(["#.#","###","###","#.#","#.#"],u.s)
B.aQ=t(["##.","#.#","#.#","#.#","#.#"],u.s)
B.O=t(["###","#.#","#.#","#.#","###"],u.s)
B.ax=t(["###","#.#","###","#..","#.."],u.s)
B.aH=t(["###","#.#","#.#","###","..#"],u.s)
B.aR=t(["###","#.#","##.","#.#","#.#"],u.s)
B.N=t(["###","#..","###","..#","###"],u.s)
B.aO=t(["###",".#.",".#.",".#.",".#."],u.s)
B.aS=t(["#.#","#.#","#.#","#.#","###"],u.s)
B.aq=t(["#.#","#.#","#.#","#.#",".#."],u.s)
B.aG=t(["#.#","#.#","###","###","#.#"],u.s)
B.as=t(["#.#","#.#",".#.","#.#","#.#"],u.s)
B.aI=t(["#.#","#.#",".#.",".#.",".#."],u.s)
B.ay=t(["###","..#",".#.","#..","###"],u.s)
B.aA=t([".#.","##.",".#.",".#.","###"],u.s)
B.aL=t(["###","..#","###","#..","###"],u.s)
B.aE=t(["###","..#",".##","..#","###"],u.s)
B.ad=t(["#.#","#.#","###","..#","..#"],u.s)
B.ai=t(["###","#..","###","#.#","###"],u.s)
B.ak=t(["###","..#",".#.",".#.",".#."],u.s)
B.ag=t(["###","#.#","###","#.#","###"],u.s)
B.a9=t(["###","#.#","###","..#","###"],u.s)
B.aX=t(["...",".#.","...",".#.","..."],u.s)
B.aF=t(["...","...","...","...",".#."],u.s)
B.ar=t(["...","...","...",".#.","#.."],u.s)
B.ac=t(["...","...","###","...","..."],u.s)
B.aZ=t(["...","...","...","...","###"],u.s)
B.aw=t(["..#","..#",".#.","#..","#.."],u.s)
B.ae=t(["#.#","..#",".#.","#..","#.#"],u.s)
B.aY=t([".#.",".#.",".#.","...",".#."],u.s)
B.an=t(["...",".#.","###",".#.","..."],u.s)
B.aC=t(["...","###","...","###","..."],u.s)
B.aD=t(["...","#.#",".#.","#.#","..."],u.s)
B.aM=t([".#.",".#.","...","...","..."],u.s)
B.al=t(["..#",".#.",".#.",".#.","..#"],u.s)
B.ah=t(["#..",".#.",".#.",".#.","#.."],u.s)
B.am=t(["..#",".#.","#..",".#.","..#"],u.s)
B.az=t(["#..",".#.","..#",".#.","#.."],u.s)
B.au=t(["#.#","###","#.#","###","#.#"],u.s)
B.af=t(["#.#","#.#","...","...","..."],u.s)
B.b0=new A.aY([" ",B.aP,"A",B.aT,"B",B.aU,"C",B.aa,"D",B.aj,"E",B.ao,"F",B.aN,"G",B.aB,"H",B.at,"I",B.aV,"J",B.aW,"K",B.av,"L",B.ab,"M",B.ap,"N",B.aQ,"O",B.O,"P",B.ax,"Q",B.aH,"R",B.aR,"S",B.N,"T",B.aO,"U",B.aS,"V",B.aq,"W",B.aG,"X",B.as,"Y",B.aI,"Z",B.ay,"0",B.O,"1",B.aA,"2",B.aL,"3",B.aE,"4",B.ad,"5",B.N,"6",B.ai,"7",B.ak,"8",B.ag,"9",B.a9,":",B.aX,".",B.aF,",",B.ar,"-",B.ac,"_",B.aZ,"/",B.aw,"%",B.ae,"!",B.aY,"?",B.K,"+",B.an,"=",B.aC,"*",B.aD,"'",B.aM,"(",B.al,")",B.ah,"<",B.am,">",B.az,"#",B.au,'"',B.af],A.aq("aY<m,i<m>>"))
B.z=new A.aD(0,"intro")
B.P=new A.aD(1,"playing")
B.A=new A.aD(2,"roundOver")
B.B=new A.aD(3,"matchOver")
B.b4=new A.aG(B.h,!1,null)
B.b2={ArrowUp:0,ArrowDown:1,ArrowLeft:2,ArrowRight:3,Space:4,Tab:5,F1:6,KeyZ:7,KeyX:8,KeyW:9,KeyA:10,KeyS:11,KeyD:12,Escape:13,KeyP:14,KeyM:15,KeyR:16,KeyV:17,Enter:18,NumpadEnter:19,Digit1:20,Digit2:21}
B.b5=new A.aW(B.b2,22,A.aq("aW<m>"))
B.b6=A.Q("i5")
B.b7=A.Q("i6")
B.b8=A.Q("f9")
B.b9=A.Q("fa")
B.ba=A.Q("fb")
B.bb=A.Q("fc")
B.bc=A.Q("fd")
B.bd=A.Q("q")
B.be=A.Q("fH")
B.bf=A.Q("fI")
B.bg=A.Q("dw")
B.bh=A.Q("dx")
B.bi=new A.cW(!1)
B.R=new A.c(1,1)})();(function staticFields(){$.d2=null
$.H=A.e([],A.aq("l<q>"))
$.e7=null
$.dU=null
$.dT=null
$.eL=null
$.eH=null
$.eQ=null
$.dd=null
$.di=null
$.dH=null
$.eb=A.e([0,12,11,4,3,0,0,2,1,2,10,11,12,13,14,15],u.t)
$.ec=A.e([0,14,13,4,3,0,0,2,1,2,10,11,12,13,14,15],u.t)})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"i8","eT",()=>A.de("_$dart_dartClosure"))
t($,"i7","dM",()=>A.de("_$dart_dartClosure_dartJSInterop"))
t($,"im","eZ",()=>A.e([new J.bK()],A.aq("l<bi>")))
t($,"ik","eX",()=>A.fx(4096))
t($,"ii","eV",()=>new A.d7().$0())
t($,"ij","eW",()=>new A.d6().$0())
t($,"il","eY",()=>A.dK(B.bd))
t($,"i9","eU",()=>A.fw(16,new A.cG(),!1,u.S))
t($,"id","dO",()=>A.aJ(A.e(["..00000..",".0222220.","002233200",".0044400.","..01410..","011111110","019999910","019999910","011111110","001111100"],u.s)))
t($,"ig","dQ",()=>A.aJ(A.e(["..00000..",".0222220.","002233200","001111100","..01110..","011111110","019999910","019999910","011111110","001111100"],u.s)))
t($,"ie","dP",()=>A.aJ(A.e(["..00000..",".0222220.","002233200",".00144410","..0114100","011111110","019999110","019999110","011111110","001111100"],u.s)))
t($,"ih","dR",()=>A.aJ(A.e(["....0000000....","..0088998800...",".088999998880..",".089998f899980.","088998888899980","088888888888880","0899877777f8980","088877777778880","088777f22777880",".0777722277780.","..07777777770..","...00777700....","....011110.....","....011110.....","....011110.....","....011110.....","...00111100....","...00111100....","....000000....."],u.s)))
t($,"ic","dN",()=>{var s=u.s
return A.e([A.aJ(A.e(["..0000....",".033330...","03343330..","03433330..","03333330..",".03333330.","..033330..","...0000...",".........."],s)),A.aJ(A.e(["...0000...","..033330..",".03433330.","033433330.","033333330.",".03333330.","..033330..","...0000...",".........."],s)),A.aJ(A.e(["..........","..000000..",".03343330.","0343333330","0333333330",".03333330.","..000000..","..........",".........."],s))],A.aq("l<c1>"))})})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.aE,SharedArrayBuffer:A.aE,ArrayBufferView:A.ba,DataView:A.bP,Float32Array:A.bQ,Float64Array:A.bR,Int16Array:A.bS,Int32Array:A.bT,Int8Array:A.bU,Uint16Array:A.bV,Uint32Array:A.bW,Uint8ClampedArray:A.af,CanvasPixelArray:A.af,Uint8Array:A.bb})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aF.$nativeSuperclassTag="ArrayBufferView"
A.bp.$nativeSuperclassTag="ArrayBufferView"
A.bq.$nativeSuperclassTag="ArrayBufferView"
A.b8.$nativeSuperclassTag="ArrayBufferView"
A.br.$nativeSuperclassTag="ArrayBufferView"
A.bs.$nativeSuperclassTag="ArrayBufferView"
A.b9.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$0=function(){return this()}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.hY
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
//# sourceMappingURL=main.dart.js.map
