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
if(a[b]!==t){A.i0(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.e(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.dB(b)
return new t(c,this)}:function(){if(t===null)t=A.dB(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.dB(a).prototype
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
dG(a,b,c,d){return{i:a,p:b,e:c,x:d}},
dC(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.dE==null){A.hP()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.d(A.ec("Return interceptor for "+A.r(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.d_
if(p==null)p=$.d_=A.da(o)
q=r[p]}if(q!=null)return q
q=A.hU(a)
if(q!=null)return q
if(typeof a=="function")return B.a6
t=Object.getPrototypeOf(a)
if(t==null)return B.Q
if(t===Object.prototype)return B.Q
if(typeof r=="function"){p=$.d_
if(p==null)p=$.d_=A.da(o)
Object.defineProperty(r,p,{value:B.C,enumerable:false,writable:true,configurable:true})
return B.C}return B.C},
dW(a,b){if(a<0||a>4294967295)throw A.d(A.af(a,0,4294967295,"length",null))
return J.fe(new Array(a),b)},
fd(a,b){if(a<0)throw A.d(A.a6("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.m("k<0>"))},
fe(a,b){var t=A.e(a,b.m("k<0>"))
t.$flags=1
return t},
ff(a,b){var t=u.U
return J.eX(t.a(a),t.a(b))},
ap(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.ax.prototype
return J.aZ.prototype}if(typeof a=="string")return J.aa.prototype
if(a==null)return J.aY.prototype
if(typeof a=="boolean")return J.bK.prototype
if(Array.isArray(a))return J.k.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a_.prototype
if(typeof a=="symbol")return J.b1.prototype
if(typeof a=="bigint")return J.b_.prototype
return a}if(a instanceof A.q)return a
return J.dC(a)},
c9(a){if(typeof a=="string")return J.aa.prototype
if(a==null)return a
if(Array.isArray(a))return J.k.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a_.prototype
if(typeof a=="symbol")return J.b1.prototype
if(typeof a=="bigint")return J.b_.prototype
return a}if(a instanceof A.q)return a
return J.dC(a)},
hJ(a){if(a==null)return a
if(Array.isArray(a))return J.k.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a_.prototype
if(typeof a=="symbol")return J.b1.prototype
if(typeof a=="bigint")return J.b_.prototype
return a}if(a instanceof A.q)return a
return J.dC(a)},
hK(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.ax.prototype
return J.aZ.prototype}if(a==null)return a
if(!(a instanceof A.q))return J.ah.prototype
return a},
hL(a){if(typeof a=="number")return J.ay.prototype
if(typeof a=="string")return J.aa.prototype
if(a==null)return a
if(!(a instanceof A.q))return J.ah.prototype
return a},
dg(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.ap(a).S(a,b)},
eX(a,b){return J.hL(a).U(a,b)},
as(a){return J.ap(a).gI(a)},
dh(a){return J.hJ(a).gW(a)},
cb(a){return J.c9(a).gn(a)},
eY(a){return J.ap(a).gJ(a)},
cc(a){if(typeof a==="number")return a>0?1:a<0?-1:a
return J.hK(a).gaQ(a)},
bx(a){return J.ap(a).k(a)},
bI:function bI(){},
bK:function bK(){},
aY:function aY(){},
b0:function b0(){},
a0:function a0(){},
bV:function bV(){},
ah:function ah(){},
a_:function a_(){},
b_:function b_(){},
b1:function b1(){},
k:function k(a){this.$ti=a},
bJ:function bJ(){},
cv:function cv(a){this.$ti=a},
aP:function aP(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ay:function ay(){},
ax:function ax(){},
aZ:function aZ(){},
aa:function aa(){}},A={dk:function dk(){},
fh(a){return new A.b3("Field '"+a+"' has not been initialized.")},
fg(a){return new A.b3("Field '"+a+"' has already been initialized.")},
eb(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
fD(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
dF(a){var t,s
for(t=$.F.length,s=0;s<t;++s)if(a===$.F[s])return!0
return!1},
dj(){return new A.bj("No element")},
fb(){return new A.bj("Too few elements")},
b3:function b3(a){this.a=a},
bC:function bC(a){this.a=a},
cP:function cP(){},
aV:function aV(){},
az:function az(){},
ac:function ac(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
B:function B(){},
ai:function ai(){},
aI:function aI(){},
bd:function bd(a,b){this.a=a
this.$ti=b},
f5(){throw A.d(A.aJ("Cannot modify unmodifiable Map"))},
eP(a){var t=A.eO(a)
if(t!=null)return t
return"minified:"+a},
il(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.E.b(a)},
r(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.bx(a)
return t},
ba(a){var t,s=$.e3
if(s==null)s=$.e3=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
dq(a,b){var t,s,r,q,p,o=null,n=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(n==null)return o
if(3>=n.length)return A.b(n,3)
t=n[3]
if(b==null){if(t!=null)return parseInt(a,10)
if(n[2]!=null)return parseInt(a,16)
return o}if(b<2||b>36)throw A.d(A.af(b,2,36,"radix",o))
if(b===10&&t!=null)return parseInt(a,10)
if(b<10||t==null){s=b<=10?47+b:86+b
r=n[1]
for(q=r.length,p=0;p<q;++p)if((r.charCodeAt(p)|32)>s)return o}return parseInt(a,b)},
bW(a){var t,s,r,q
if(a instanceof A.q)return A.C(A.aq(a),null)
t=J.ap(a)
if(t===B.a5||t===B.a7||u.A.b(a)){s=B.D(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.C(A.aq(a),null)},
fw(a){var t,s,r
if(typeof a=="number"||A.dA(a))return J.bx(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.A)return a.k(0)
t=$.eW()
for(s=0;s<1;++s){r=t[s].cJ(a)
if(r!=null)return r}return"Instance of '"+A.bW(a)+"'"},
fx(a,b,c){var t,s,r,q
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(t=b,s="";t<c;t=r){r=t+500
q=r<c?r:c
s+=String.fromCharCode.apply(null,a.subarray(t,q))}return s},
aF(a){var t
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.c.ck(t,10)|55296)>>>0,t&1023|56320)}}throw A.d(A.af(a,0,1114111,null,null))},
b(a,b){if(a==null)J.cb(a)
throw A.d(A.d8(a,b))},
d8(a,b){var t,s="index"
if(!A.ey(b))return new A.at(!0,b,s,null)
t=A.W(J.cb(a))
if(b<0||b>=t)return A.di(b,t,a,null,s)
return A.e4(b,s)},
hC(a){return new A.at(!0,a,null,null)},
d(a){return A.w(a,new Error())},
w(a,b){var t
if(a==null)a=new A.cS()
b.dartException=a
t=A.i1
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
i1(){return J.bx(this.dartException)},
ca(a,b){throw A.w(a,b==null?new Error():b)},
y(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.ca(A.h9(a,b,c),t)},
h9(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.c2("'"+t+"': Cannot "+p+" "+m+l+o)},
x(a){throw A.d(A.Z(a))},
dH(a){if(a==null)return J.as(a)
if(typeof a=="object")return A.ba(a)
return J.as(a)},
hD(a){if(typeof a=="number")return B.a.gI(a)
if(a instanceof A.c7)return A.ba(a)
return A.dH(a)},
eH(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.v(0,a[t],a[s])}return b},
hH(a,b){var t,s=a.length
for(t=0;t<s;++t)b.j(0,a[t])
return b},
hi(a,b,c,d,e,f){u.Z.a(a)
switch(A.W(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.d(new A.cY("Unsupported number of arguments for wrapped closure"))},
hE(a,b){var t=a.$identity
if(!!t)return t
t=A.hF(a,b)
a.$identity=t
return t},
hF(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.hi)},
f4(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.c0().constructor.prototype):Object.create(new A.au(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.dT(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.f0(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.dT(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
f0(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.eZ)}throw A.d("Error in functionType of tearoff")},
f1(a,b,c,d){var t=A.dS
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
dT(a,b,c,d){if(c)return A.f3(a,b,d)
return A.f1(b.length,d,a,b)},
f2(a,b,c,d){var t=A.dS,s=A.f_
switch(b?-1:a){case 0:throw A.d(new A.cI("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
f3(a,b,c){var t,s
if($.dQ==null)$.dQ=A.dP("interceptor")
if($.dR==null)$.dR=A.dP("receiver")
t=b.length
s=A.f2(t,c,a,b)
return s},
dB(a){return A.f4(a)},
eZ(a,b){return A.d1(v.typeUniverse,A.aq(a.a),b)},
dS(a){return a.a},
f_(a){return a.b},
dP(a){var t,s,r,q=new A.au("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.d(A.a6("Field name "+a+" not found."))},
da(a){return v.getIsolateTag(a)},
ik(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
hU(a){var t,s,r,q,p,o=A.an($.eI.$1(a)),n=$.d9[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.de[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.eu($.eE.$2(a,o))
if(r!=null){n=$.d9[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.de[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.df(t)
$.d9[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.de[o]=t
return t}if(q==="-"){p=A.df(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.eM(a,t)
if(q==="*")throw A.d(A.ec(o))
if(v.leafTags[o]===true){p=A.df(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.eM(a,t)},
eM(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.dG(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
df(a){return J.dG(a,!1,null,!!a.$iD)},
hW(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.df(t)
else return J.dG(t,c,null,null)},
hP(){if(!0===$.dE)return
$.dE=!0
A.hQ()},
hQ(){var t,s,r,q,p,o,n,m
$.d9=Object.create(null)
$.de=Object.create(null)
A.hO()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.eN.$1(p)
if(o!=null){n=A.hW(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
hO(){var t,s,r,q,p,o,n=B.S()
n=A.aM(B.T,A.aM(B.U,A.aM(B.E,A.aM(B.E,A.aM(B.V,A.aM(B.W,A.aM(B.X(B.D),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.eI=new A.db(q)
$.eE=new A.dc(p)
$.eN=new A.dd(o)},
aM(a,b){return a(b)||b},
hG(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
av:function av(){},
aT:function aT(a,b,c){this.a=a
this.b=b
this.$ti=c},
bl:function bl(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aW:function aW(a,b){this.a=a
this.$ti=b},
aS:function aS(){},
aU:function aU(a,b,c){this.a=a
this.b=b
this.$ti=c},
bH:function bH(){},
a9:function a9(a,b){this.a=a
this.$ti=b},
bg:function bg(){},
A:function A(){},
bA:function bA(){},
bB:function bB(){},
c1:function c1(){},
c0:function c0(){},
au:function au(a,b){this.a=a
this.b=b},
cI:function cI(a){this.a=a},
V:function V(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cy:function cy(a,b){this.a=a
this.b=b
this.c=null},
b2:function b2(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
db:function db(a){this.a=a},
dc:function dc(a){this.a=a},
dd:function dd(a){this.a=a},
fv(a){return new Uint8Array(a)},
X(a,b,c){if(a>>>0!==a||a>=c)throw A.d(A.d8(b,a))},
aC:function aC(){},
b8:function b8(){},
bN:function bN(){},
aD:function aD(){},
b6:function b6(){},
b7:function b7(){},
bO:function bO(){},
bP:function bP(){},
bQ:function bQ(){},
bR:function bR(){},
bS:function bS(){},
bT:function bT(){},
bU:function bU(){},
ad:function ad(){},
b9:function b9(){},
bn:function bn(){},
bo:function bo(){},
bp:function bp(){},
bq:function bq(){},
ds(a,b){var t=b.c
return t==null?b.c=A.bu(a,"dV",[b.x]):t},
e5(a){var t=a.w
if(t===6||t===7)return A.e5(a.x)
return t===11||t===12},
fz(a){return a.as},
ao(a){return A.d0(v.typeUniverse,a,!1)},
hS(a,b){var t,s,r,q,p
if(a==null)return null
t=b.y
s=a.Q
if(s==null)s=a.Q=new Map()
r=b.as
q=s.get(r)
if(q!=null)return q
p=A.a5(v.typeUniverse,a.x,t,0)
s.set(r,p)
return p},
a5(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.a5(a0,t,a2,a3)
if(s===t)return a1
return A.ek(a0,s,!0)
case 7:t=a1.x
s=A.a5(a0,t,a2,a3)
if(s===t)return a1
return A.ej(a0,s,!0)
case 8:r=a1.y
q=A.aL(a0,r,a2,a3)
if(q===r)return a1
return A.bu(a0,a1.x,q)
case 9:p=a1.x
o=A.a5(a0,p,a2,a3)
n=a1.y
m=A.aL(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.dw(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.aL(a0,k,a2,a3)
if(j===k)return a1
return A.el(a0,l,j)
case 11:i=a1.x
h=A.a5(a0,i,a2,a3)
g=a1.y
f=A.hz(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.ei(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.aL(a0,e,a2,a3)
p=a1.x
o=A.a5(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.dx(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.d(A.by("Attempted to substitute unexpected RTI kind "+a))}},
aL(a,b,c,d){var t,s,r,q,p=b.length,o=A.d5(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.a5(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
hA(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.d5(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.a5(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
hz(a,b,c,d){var t,s=b.a,r=A.aL(a,s,c,d),q=b.b,p=A.aL(a,q,c,d),o=b.c,n=A.hA(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.c5()
t.a=r
t.b=p
t.c=n
return t},
e(a,b){a[v.arrayRti]=b
return a},
d7(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.hN(t)
return a.$S()}return null},
hR(a,b){var t
if(A.e5(b))if(a instanceof A.A){t=A.d7(a)
if(t!=null)return t}return A.aq(a)},
aq(a){if(a instanceof A.q)return A.a4(a)
if(Array.isArray(a))return A.E(a)
return A.dz(J.ap(a))},
E(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
a4(a){var t=a.$ti
return t!=null?t:A.dz(a)},
dz(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.hg(a,t)},
hg(a,b){var t=a instanceof A.A?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.fZ(v.typeUniverse,t.name)
b.$ccache=s
return s},
hN(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.d0(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
hM(a){return A.Y(A.a4(a))},
dD(a){var t=A.d7(a)
return A.Y(t==null?A.aq(a):t)},
hy(a){var t=a instanceof A.A?A.d7(a):null
if(t!=null)return t
if(u.k.b(a))return J.eY(a).a
if(Array.isArray(a))return A.E(a)
return A.aq(a)},
Y(a){var t=a.r
return t==null?a.r=new A.c7(a):t},
N(a){return A.Y(A.d0(v.typeUniverse,a,!1))},
hf(a){var t=this
t.b=A.hx(t)
return t.b(a)},
hx(a){var t,s,r,q,p
if(a===u.K)return A.ho
if(A.ar(a))return A.hs
t=a.w
if(t===6)return A.hd
if(t===1)return A.eA
if(t===7)return A.hj
s=A.hw(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.ar)){a.f="$i"+r
if(r==="h")return A.hm
if(a===u.m)return A.hl
return A.hr}}else if(t===10){q=A.hG(a.x,a.y)
p=q==null?A.eA:q
return p==null?A.et(p):p}return A.hb},
hw(a){if(a.w===8){if(a===u.S)return A.ey
if(a===u.i||a===u.H)return A.hn
if(a===u.N)return A.hq
if(a===u.y)return A.dA}return null},
he(a){var t=this,s=A.ha
if(A.ar(t))s=A.h7
else if(t===u.K)s=A.et
else if(A.aO(t)){s=A.hc
if(t===u.a3)s=A.h6
else if(t===u.F)s=A.eu
else if(t===u.l)s=A.h4
else if(t===u.ae)s=A.es
else if(t===u.G)s=A.h5
else if(t===u.C)s=A.c8}else if(t===u.S)s=A.W
else if(t===u.N)s=A.an
else if(t===u.y)s=A.eq
else if(t===u.H)s=A.er
else if(t===u.i)s=A.d6
else if(t===u.m)s=A.m
t.a=s
return t.a(a)},
hb(a){var t=this
if(a==null)return A.aO(t)
return A.eJ(v.typeUniverse,A.hR(a,t),t)},
hd(a){if(a==null)return!0
return this.x.b(a)},
hr(a){var t,s=this
if(a==null)return A.aO(s)
t=s.f
if(a instanceof A.q)return!!a[t]
return!!J.ap(a)[t]},
hm(a){var t,s=this
if(a==null)return A.aO(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.q)return!!a[t]
return!!J.ap(a)[t]},
hl(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.q)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
ez(a){if(typeof a=="object"){if(a instanceof A.q)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
ha(a){var t=this
if(a==null){if(A.aO(t))return a}else if(t.b(a))return a
throw A.w(A.ev(a,t),new Error())},
hc(a){var t=this
if(a==null||t.b(a))return a
throw A.w(A.ev(a,t),new Error())},
ev(a,b){return new A.bs("TypeError: "+A.ed(a,A.C(b,null)))},
eF(a,b,c,d){if(A.eJ(v.typeUniverse,a,b))return a
throw A.w(A.fQ("The type argument '"+A.C(a,null)+"' is not a subtype of the type variable bound '"+A.C(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
ed(a,b){return A.ci(a)+": type '"+A.C(A.hy(a),null)+"' is not a subtype of type '"+b+"'"},
fQ(a){return new A.bs("TypeError: "+a)},
L(a,b){return new A.bs("TypeError: "+A.ed(a,b))},
hj(a){var t=this
return t.x.b(a)||A.ds(v.typeUniverse,t).b(a)},
ho(a){return a!=null},
et(a){if(a!=null)return a
throw A.w(A.L(a,"Object"),new Error())},
hs(a){return!0},
h7(a){return a},
eA(a){return!1},
dA(a){return!0===a||!1===a},
eq(a){if(!0===a)return!0
if(!1===a)return!1
throw A.w(A.L(a,"bool"),new Error())},
h4(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.w(A.L(a,"bool?"),new Error())},
d6(a){if(typeof a=="number")return a
throw A.w(A.L(a,"double"),new Error())},
h5(a){if(typeof a=="number")return a
if(a==null)return a
throw A.w(A.L(a,"double?"),new Error())},
ey(a){return typeof a=="number"&&Math.floor(a)===a},
W(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.w(A.L(a,"int"),new Error())},
h6(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.w(A.L(a,"int?"),new Error())},
hn(a){return typeof a=="number"},
er(a){if(typeof a=="number")return a
throw A.w(A.L(a,"num"),new Error())},
es(a){if(typeof a=="number")return a
if(a==null)return a
throw A.w(A.L(a,"num?"),new Error())},
hq(a){return typeof a=="string"},
an(a){if(typeof a=="string")return a
throw A.w(A.L(a,"String"),new Error())},
eu(a){if(typeof a=="string")return a
if(a==null)return a
throw A.w(A.L(a,"String?"),new Error())},
m(a){if(A.ez(a))return a
throw A.w(A.L(a,"JSObject"),new Error())},
c8(a){if(a==null)return a
if(A.ez(a))return a
throw A.w(A.L(a,"JSObject?"),new Error())},
eC(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.C(a[r],b)
return t},
hv(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.eC(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.C(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
ew(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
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
if(m===8){q=A.hB(a.x)
p=a.y
return p.length>0?q+("<"+A.eC(p,b)+">"):q}if(m===10)return A.hv(a,b)
if(m===11)return A.ew(a,b,null)
if(m===12)return A.ew(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.b(b,o)
return b[o]}return"?"},
hB(a){var t=A.eO(a)
if(t!=null)return t
return"minified:"+a},
h_(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
fZ(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.d0(a,b,!1)
else if(typeof n=="number"){t=n
s=A.bv(a,5,"#")
r=A.d5(t)
for(q=0;q<t;++q)r[q]=s
p=A.bu(a,b,r)
o[b]=p
return p}else return n},
fX(a,b){return A.eo(a.tR,b)},
fW(a,b){return A.eo(a.eT,b)},
d0(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.em(a,null,b,!1)
s.set(b,t)
return t},
d1(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.em(a,b,c,!0)
r.set(c,s)
return s},
fY(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.dw(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
em(a,b,c,d){return A.fO(A.fI(a,b,c,d))},
a3(a,b){b.a=A.he
b.b=A.hf
return b},
bv(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.M(null,null)
t.w=b
t.as=c
s=A.a3(a,t)
a.eC.set(c,s)
return s},
ek(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.fU(a,b,s,c)
a.eC.set(s,t)
return t},
fU(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.ar(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.aO(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.M(null,null)
r.w=6
r.x=b
r.as=c
return A.a3(a,r)},
ej(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.fS(a,b,s,c)
a.eC.set(s,t)
return t},
fS(a,b,c,d){var t,s
if(d){t=b.w
if(A.ar(b)||b===u.K)return b
else if(t===1)return A.bu(a,"dV",[b])
else if(b===u.P||b===u.T)return u.e}s=new A.M(null,null)
s.w=7
s.x=b
s.as=c
return A.a3(a,s)},
fV(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.M(null,null)
t.w=13
t.x=b
t.as=r
s=A.a3(a,t)
a.eC.set(r,s)
return s},
bt(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
fR(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
bu(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.bt(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.M(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.a3(a,s)
a.eC.set(q,r)
return r},
dw(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.bt(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.M(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.a3(a,p)
a.eC.set(r,o)
return o},
el(a,b,c){var t,s,r="+"+(b+"("+A.bt(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.M(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.a3(a,t)
a.eC.set(r,s)
return s},
ei(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.bt(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.bt(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.fR(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.M(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.a3(a,q)
a.eC.set(s,p)
return p},
dx(a,b,c,d){var t,s=b.as+("<"+A.bt(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.fT(a,b,c,s,d)
a.eC.set(s,t)
return t},
fT(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.d5(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.a5(a,b,s,0)
n=A.aL(a,c,s,0)
return A.dx(a,o,n,c!==n)}}m=new A.M(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.a3(a,m)},
fI(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
fO(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.fK(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.ef(a,s,m,l,!1)
else if(r===46)s=A.ef(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.al(a.u,a.e,l.pop()))
break
case 94:l.push(A.fV(a.u,l.pop()))
break
case 35:l.push(A.bv(a.u,5,"#"))
break
case 64:l.push(A.bv(a.u,2,"@"))
break
case 126:l.push(A.bv(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.fM(a,l)
break
case 38:A.fL(a,l)
break
case 63:q=a.u
l.push(A.ek(q,A.al(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.ej(q,A.al(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.fJ(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.eg(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.fP(a.u,a.e,p)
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
return A.al(a.u,a.e,n)},
fK(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
ef(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.h_(t,p.x)[q]
if(o==null)A.ca('No "'+q+'" in "'+A.fz(p)+'"')
d.push(A.d1(t,p,o))}else d.push(q)
return n},
fM(a,b){var t,s=a.u,r=A.ee(a,b),q=b.pop()
if(typeof q=="string")b.push(A.bu(s,q,r))
else{t=A.al(s,a.e,q)
switch(t.w){case 11:b.push(A.dx(s,t,r,a.n))
break
default:b.push(A.dw(s,t,r))
break}}},
fJ(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.ee(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.al(q,a.e,p)
r=new A.c5()
r.a=t
r.b=o
r.c=n
b.push(A.ei(q,s,r))
return
case-4:b.push(A.el(q,b.pop(),t))
return
default:throw A.d(A.by("Unexpected state under `()`: "+A.r(p)))}},
fL(a,b){var t=b.pop()
if(0===t){b.push(A.bv(a.u,1,"0&"))
return}if(1===t){b.push(A.bv(a.u,4,"1&"))
return}throw A.d(A.by("Unexpected extended operation "+A.r(t)))},
ee(a,b){var t=b.splice(a.p)
A.eg(a.u,a.e,t)
a.p=b.pop()
return t},
al(a,b,c){if(typeof c=="string")return A.bu(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.fN(a,b,c)}else return c},
eg(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.al(a,b,c[t])},
fP(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.al(a,b,c[t])},
fN(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.d(A.by("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.d(A.by("Bad index "+c+" for "+b.k(0)))},
eJ(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.v(a,b,null,c,null)
s.set(c,t)}return t},
v(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.ar(d))return!0
t=b.w
if(t===4)return!0
if(A.ar(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.v(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.v(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.v(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.v(a,b.x,c,d,e))return!1
return A.v(a,A.ds(a,b),c,d,e)}if(t===6)return A.v(a,q,c,d,e)&&A.v(a,b.x,c,d,e)
if(r===7){if(A.v(a,b,c,d.x,e))return!0
return A.v(a,b,c,A.ds(a,d),e)}if(r===6)return A.v(a,b,c,q,e)||A.v(a,b,c,d.x,e)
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
if(!A.v(a,k,c,j,e)||!A.v(a,j,e,k,c))return!1}return A.ex(a,b.x,c,d.x,e)}if(r===11){if(b===u.M)return!0
if(q)return!1
return A.ex(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.hk(a,b,c,d,e)}if(p&&r===10)return A.hp(a,b,c,d,e)
return!1},
ex(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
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
hk(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.d1(a,b,s[p])
return A.ep(a,q,null,c,d.y,e)}return A.ep(a,b.y,null,c,d.y,e)},
ep(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.v(a,b[t],d,e[t],f))return!1
return!0},
hp(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.v(a,s[t],c,r[t],e))return!1
return!0},
aO(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.ar(a))if(t!==6)s=t===7&&A.aO(a.x)
return s},
ar(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
eo(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
d5(a){return a>0?new Array(a):v.typeUniverse.sEA},
M:function M(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
c5:function c5(){this.c=this.b=this.a=null},
c7:function c7(a){this.a=a},
cX:function cX(){},
bs:function bs(a){this.a=a},
eh(a,b,c){return 0},
am:function am(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aK:function aK(a,b){this.a=a
this.$ti=b},
fq(a,b,c){return b.m("@<0>").ad(c).m("dl<1,2>").a(A.eH(a,new A.V(b.m("@<0>").ad(c).m("V<1,2>"))))},
fp(a,b){return new A.V(a.m("@<0>").ad(b).m("V<1,2>"))},
dm(a){return new A.aj(a.m("aj<0>"))},
fr(a,b){return b.m("e_<0>").a(A.hH(a,new A.aj(b.m("aj<0>"))))},
dv(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
fH(a,b,c){var t=new A.ak(a,b,c.m("ak<0>"))
t.c=a.e
return t},
dn(a){var t,s
if(A.dF(a))return"{...}"
t=new A.bk("")
try{s={}
B.b.j($.F,a)
t.a+="{"
s.a=!0
a.aj(0,new A.cA(s,t))
t.a+="}"}finally{if(0>=$.F.length)return A.b($.F,-1)
$.F.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
e0(a){return new A.b4(A.bM(A.fs(null),null,!1,a.m("0?")),a.m("b4<0>"))},
fs(a){return 8},
aj:function aj(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
c6:function c6(a){this.a=a
this.c=this.b=null},
ak:function ak(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
i:function i(){},
aA:function aA(){},
cA:function cA(a,b){this.a=a
this.b=b},
b4:function b4(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.$ti=b},
bm:function bm(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.$ti=e},
a1:function a1(){},
br:function br(){},
h2(a,b,c){var t,s,r,q,p=c-b
if(p<=4096)t=$.eU()
else t=new Uint8Array(p)
for(s=J.c9(a),r=0;r<p;++r){q=s.q(a,b+r)
if((q&255)!==q)q=255
t[r]=q}return t},
h1(a,b,c,d){var t=a?$.eT():$.eS()
if(t==null)return null
if(0===c&&d===b.length)return A.en(t,b)
return A.en(t,b.subarray(c,d))},
en(a,b){var t,s
try{t=a.decode(b)
return t}catch(s){}return null},
h3(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
d4:function d4(){},
d3:function d3(){},
aR:function aR(){},
bD:function bD(){},
bF:function bF(){},
c3:function c3(){},
cV:function cV(a){this.a=a},
d2:function d2(a){this.a=a
this.b=16
this.c=0},
hT(a,b){var t=A.dq(a,b)
if(t!=null)return t
throw A.d(A.dU(a,null,null))},
bM(a,b,c,d){var t,s=c?J.fd(a,d):J.dW(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
ft(a,b,c){var t,s,r=A.e([],c.m("k<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.x)(a),++s)B.b.j(r,c.a(a[s]))
r.$flags=1
return r},
cz(a,b){var t,s
if(Array.isArray(a))return A.e(a.slice(0),b.m("k<0>"))
t=A.e([],b.m("k<0>"))
for(s=J.dh(a);s.G();)B.b.j(t,s.gM())
return t},
fu(a,b,c,d){var t,s=J.dW(a,d)
for(t=0;t<a;++t)B.b.v(s,t,b.$1(t))
return s},
e1(a,b){var t=A.ft(a,!1,b)
t.$flags=3
return t},
fB(a,b,c){var t,s
A.dr(b,"start")
t=c-b
if(t<0)throw A.d(A.af(c,b,null,"end",null))
if(t===0)return""
s=A.fC(a,b,c)
return s},
fC(a,b,c){var t=a.length
if(b>=t)return""
return A.fx(a,b,c==null||c>t?t:c)},
ea(a,b,c){var t=J.dh(b)
if(!t.G())return a
if(c.length===0){do a+=A.r(t.gM())
while(t.G())}else{a+=A.r(t.gM())
while(t.G())a=a+c+A.r(t.gM())}return a},
ci(a){if(typeof a=="number"||A.dA(a)||a==null)return J.bx(a)
if(typeof a=="string")return JSON.stringify(a)
return A.fw(a)},
by(a){return new A.ce(a)},
a6(a){return new A.at(!1,null,null,a)},
fy(a){var t=null
return new A.bb(t,t,!1,t,t,a)},
e4(a,b){return new A.bb(null,null,!0,a,b,"Value not in range")},
af(a,b,c,d,e){return new A.bb(b,c,!0,a,d,"Invalid value")},
cH(a,b,c){if(0>a||a>c)throw A.d(A.af(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.af(b,a,c,"end",null))
return b}return c},
dr(a,b){if(a<0)throw A.d(A.af(a,0,null,b,null))
return a},
di(a,b,c,d,e){return new A.cn(b,!0,a,e,"Index out of range")},
aJ(a){return new A.c2(a)},
ec(a){return new A.cT(a)},
e9(a){return new A.bj(a)},
Z(a){return new A.cg(a)},
dU(a,b,c){return new A.cj(a,b,c)},
fc(a,b,c){var t,s
if(A.dF(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.e([],u.s)
B.b.j($.F,a)
try{A.ht(a,t)}finally{if(0>=$.F.length)return A.b($.F,-1)
$.F.pop()}s=A.ea(b,u.Y.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
cu(a,b,c){var t,s
if(A.dF(a))return b+"..."+c
t=new A.bk(b)
B.b.j($.F,a)
try{s=t
s.a=A.ea(s.a,a,", ")}finally{if(0>=$.F.length)return A.b($.F,-1)
$.F.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
ht(a,b){var t,s,r,q,p,o,n,m=a.gW(a),l=0,k=0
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
dp(a,b){var t=J.as(a)
b=J.as(b)
b=A.fD(A.eb(A.eb($.eV(),t),b))
return b},
fG(a){var t=u.N
return B.b.cw(A.e(a.split("&"),u.s),A.fp(t,t),new A.cU(B.F),u.f)},
h0(a,b){var t,s,r,q,p
for(t=a.length,s=0,r=0;r<2;++r){q=b+r
if(!(q<t))return A.b(a,q)
p=a.charCodeAt(q)
if(48<=p&&p<=57)s=s*16+p-48
else{p|=32
if(97<=p&&p<=102)s=s*16+p-87
else throw A.d(A.a6("Invalid URL encoding"))}}return s},
dy(a,b,c,d,e){var t,s,r,q,p=a.length,o=b
for(;;){if(!(o<c)){t=!0
break}if(!(o<p))return A.b(a,o)
s=a.charCodeAt(o)
r=!0
if(s<=127)if(s!==37)r=s===43
if(r){t=!1
break}++o}if(t)if(B.F===d)return B.i.ac(a,b,c)
else q=new A.bC(B.i.ac(a,b,c))
else{q=A.e([],u.t)
for(o=b;o<c;++o){if(!(o<p))return A.b(a,o)
s=a.charCodeAt(o)
if(s>127)throw A.d(A.a6("Illegal percent encoding in URI"))
if(s===37){if(o+3>p)throw A.d(A.a6("Truncated URI"))
B.b.j(q,A.h0(a,o+1))
o+=2}else if(s===43)B.b.j(q,32)
else B.b.j(q,s)}}u.L.a(q)
return B.bh.cs(q)},
cW:function cW(){},
ch:function ch(){},
ce:function ce(a){this.a=a},
cS:function cS(){},
at:function at(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bb:function bb(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
cn:function cn(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
c2:function c2(a){this.a=a},
cT:function cT(a){this.a=a},
bj:function bj(a){this.a=a},
cg:function cg(a){this.a=a},
cG:function cG(){},
cY:function cY(a){this.a=a},
cj:function cj(a,b,c){this.a=a
this.b=b
this.c=c},
f:function f(){},
ae:function ae(){},
q:function q(){},
bX:function bX(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bk:function bk(a){this.a=a},
cU:function cU(a){this.a=a},
eL(a,b,c){A.eF(c,u.H,"T","min")
return Math.min(c.a(a),c.a(b))},
eK(a,b,c){A.eF(c,u.H,"T","max")
return Math.max(c.a(a),c.a(b))},
cZ:function cZ(){},
aw:function aw(a,b){this.a=a
this.b=b},
bG:function bG(a,b){this.a=a
this.b=b},
bz:function bz(a,b){this.a=a
this.b=b},
cl:function cl(a,b,c,d){var _=this
_.b=_.a=$
_.c=a
_.d=b
_.e=c
_.r=_.f=null
_.x=_.w=!1
_.y=0
_.z=d},
cd:function cd(a,b,c){var _=this
_.d=a
_.e=b
_.f=null
_.w=_.r=0
_.x=!1
_.y=null
_.z=c
_.Q=0},
a8:function a8(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=!1},
G:function G(){},
bh:function bh(){},
bc:function bc(){},
aQ:function aQ(){},
bi:function bi(){},
bf:function bf(){},
be:function be(a){this.b=a},
b5:function b5(){},
ag:function ag(a,b){this.a=a
this.b=b},
P:function P(a,b){this.a=a
this.b=b},
bE:function bE(a,b){this.a=a
this.b=b},
ab:function ab(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
aB:function aB(a,b){this.a=a
this.b=b},
cB:function cB(a,b,c,d,e,f,g,h,i){var _=this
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
cC:function cC(){},
cD:function cD(){},
cE:function cE(){},
cF:function cF(){},
Q:function Q(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
hI(a,b,c){var t,s,r,q,p,o,n,m,l,k,j=A.eD(b),i=A.eD(c)
if(a.K(j.a,j.b)!==B.d)return null
if(a.K(i.a,i.b)!==B.d)return null
if(j.S(0,i))return B.aJ
t=u.x
s=A.e0(t)
r=A.fq([j,null],t,u.h)
t=s.$ti.c
s.a0(t.a(j))
for(;;){if(!!s.gbq(0)){q=!1
break}p=s.bt()
if(p.S(0,i)){q=!0
break}for(o=A.eB(a,p),n=o.$ti,o=new A.am(o.a(),n.m("am<1>")),n=n.c;o.G();){m=o.b
if(m==null)m=n.a(m)
if(r.aI(m))continue
r.v(0,m,p)
s.a0(t.a(m))}}if(!q)return null
l=A.e([],u.j)
k=i
for(;;){if(!(k!=null&&!k.S(0,j)))break
B.b.j(l,new A.c(k.a*8+4,k.b*8+4))
k=r.q(0,k)}t=u.Q
t=A.cz(new A.bd(l,t),t.c)
t.$flags=1
return t},
eB(a,b){return new A.aK(A.hu(a,b),u.d)},
hu(a,b){return function(){var t=a,s=b
var r=0,q=1,p=[],o,n,m,l,k,j,i,h
return function $async$eB(c,d,e){if(d===1){p.push(e)
r=q}for(;;)switch(r){case 0:o=s.a,n=s.b,m=t.c,l=t.d,k=0
case 2:if(!(k<4)){r=4
break}j=B.y[k]
i=o+B.a.X(j.a)
h=n+B.a.X(j.b)
if(i<0||h<0||i>=m||h>=l){r=3
break}if(t.K(i,h)!==B.d){r=3
break}r=5
return c.b=new A.a2(i,h),1
case 5:case 3:++k
r=2
break
case 4:return 0
case 1:return c.c=p.at(-1),3}}}},
eD(a){return new A.a2(B.a.p(a.a/8),B.a.p(a.b/8))},
a2:function a2(a,b){this.a=a
this.b=b},
aE:function aE(a,b,c){this.a=a
this.b=b
this.c=c},
aG:function aG(a){this.a=a},
R:function R(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=0
_.e=!0
_.w=_.r=_.f=0
_.x=!1},
c:function c(a,b){this.a=a
this.b=b},
aX:function aX(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
ck:function ck(a,b,c){this.a=a
this.b=b
this.c=c},
co:function co(a){this.a=a
this.c=this.b=0},
cp:function cp(a,b,c){this.a=a
this.b=b
this.c=c},
cq:function cq(a,b,c){this.a=a
this.b=b
this.c=c},
cr:function cr(a,b,c){this.a=a
this.b=b
this.c=c},
cs:function cs(a,b){this.a=a
this.b=b},
ct:function ct(){},
K:function K(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cJ:function cJ(a){this.a=a
this.b=$},
cK:function cK(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
cL:function cL(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cM:function cM(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
cN:function cN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cO:function cO(){},
J:function J(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aH(a){var t,s,r,q,p,o,n,m,l,k,j
if(a.length===0)throw A.d(A.a6("Sprite needs at least one row"))
t=B.b.gaK(a).length
s=t*a.length
r=new Uint8Array(s)
for(q=0;p=a.length,q<p;++q){o=a[q]
p=o.length
if(p!==t)throw A.d(A.a6("Sprite rows must share one width"))
for(n=q*t,m=0;m<t;++m){if(!(m<p))return A.b(o,m)
l=o[m]
k=n+m
if(l==="."){if(!(k<s))return A.b(r,k)
r[k]=255}else{j=A.hT(l,16)
if(!(k<s))return A.b(r,k)
r[k]=j}}}return new A.c_(t,p,r)},
c_:function c_(a,b,c){this.a=a
this.b=b
this.c=c},
fA(){var t=A.e6().q(0,"seed"),s=A.dq(t==null?"":t,null)
if(s!=null)return B.c.B(Math.abs(s),1e5)
return B.Z.cD(1e5)},
e6(){var t=A.an(A.m(A.m(v.G.window).location).search)
if(t.length<=1)return B.aZ
return A.fG(B.i.aR(t,1))},
bZ:function bZ(a,b,c,d,e,f){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.f=e
_.r=0
_.w=null
_.x=0
_.y=f},
cQ:function cQ(a){this.a=a},
cR:function cR(a){this.a=a},
cm:function cm(){this.a=null},
cf:function cf(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=$},
c4:function c4(a,b){this.a=a
this.b=b},
eO(a){return v.mangledGlobalNames[a]},
i0(a){throw A.w(new A.b3("Field '"+a+"' has been assigned during initialization."),new Error())},
o(){throw A.w(A.fh(""),new Error())},
dI(){throw A.w(A.fg(""),new Error())},
bw(a){var t
if(typeof a=="function")throw A.d(A.a6("Attempting to rewrap a JS function."))
t=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.h8,a)
t[$.dJ()]=a
return t},
h8(a,b,c){u.Z.a(a)
if(A.W(c)>=1)return a.$1(b)
return a.$0()},
eG(a,b,c){var t,s,r,q,p,o,n,m,l=b.a,k=B.a.p((l-c)/8),j=B.a.p((l+c)/8),i=b.b,h=B.a.p((i-c)/8),g=B.a.p((i+c)/8)
for(t=c*c,s=h;s<=g;++s)for(r=s*8,q=r+8,p=k;p<=j;++p){if(a.K(p,s)===B.d)continue
o=p*8
n=l-B.a.V(l,o,o+8)
m=i-B.a.V(i,r,q)
if(n*n+m*m<t)return!0}return!1},
hZ(a,b,c,d){var t,s,r,q,p,o,n,m=B.c.V(B.a.a8(c.gn(0)/1.5),1,16),l=c.E(0,1/m)
for(t=l.b,s=t!==0,r=l.a,q=r!==0,p=b,o=0;o<m;++o){if(q){n=new A.c(p.a+r,p.b)
if(!A.eG(a,n,d))p=n}if(s){n=new A.c(p.a,p.b+t)
if(!A.eG(a,n,d))p=n}}return p},
aN(a,b,c){var t,s,r,q=b.a,p=c.a-q,o=b.b,n=c.b-o,m=Math.sqrt(p*p+n*n)
if(m<0.000001)return!0
t=B.a.a8(m/1)
for(s=1;s<t;++s){r=s/t
if(a.br(q+p*r,o+n*r))return!1}return!0},
bL(a){var t,s,r
A.W(a)
for(t=0;t<250;++t){s=a^t*2654435769
s=((s^s>>>16)>>>0)*2146121005>>>0
s=((s^s>>>15)>>>0)*2221713035>>>0
s=(s^s>>>16)>>>0
r=A.fi(a,s===0?1:s)
if(A.fo(r))return r}return A.fk(a)},
fi(a,b){var t,s,r,q,p,o,n,m=new A.aG(b===0?2654435769:b),l=A.bM(480,0,!1,u.S)
for(t=0;t<24;++t){B.b.v(l,t,2)
B.b.v(l,456+t,2)}for(s=0;s<20;++s){r=s*24
B.b.v(l,r,2)
B.b.v(l,r+23,2)}q=6+m.R(0,9)
A.fj(l,m,q)
p=9+m.R(0,5)
for(o=0;o<p;++o)A.fn(l,1+m.R(0,10),1+m.R(0,18),m.R(0,5))
n=1+((m.D()>>>8)/16777216<0.3?1:0)
for(o=0;o<n;++o)A.t(l,1+m.R(0,10),2+m.R(0,16),B.l,!0)
A.cw(l,2,q)
A.cw(l,21,q)
return new A.ab(a,b,24,20,l,A.dX(m,l,q),A.cx(2,q),A.cx(21,q))},
fj(a,b,c){var t,s,r,q,p,o,n,m,l,k=b.R(0,4)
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
fn(a,b,c,d){var t,s,r,q,p,o=u.j
switch(d){case 0:t=A.e([B.h],o)
break
case 1:t=A.e([B.h,B.o],o)
break
case 2:t=A.e([B.h,B.r],o)
break
case 3:t=A.e([B.h,B.r,B.R],o)
break
default:t=A.e([B.h,B.o,B.r,B.R],o)}for(o=t.length,s=0;s<t.length;t.length===o||(0,A.x)(t),++s){r=t[s]
q=b+B.a.X(r.a)
p=c+B.a.X(r.b)
if(q>=23||p>=19)continue
A.t(a,q,p,B.f,!0)}},
t(a,b,c,d,e){var t,s,r,q,p,o
if(b<1||b>22||c<1||c>18)return
for(t=A.fr([b,23-b],u.S),t=A.fH(t,t.r,t.$ti.c),s=d.a,r=c*24,q=t.$ti.c;t.G();){p=t.d
o=r+(p==null?q.a(p):p)
if(e){if(!(o>=0&&o<480))return A.b(a,o)
p=a[o]!==0}else p=!1
if(p)continue
B.b.v(a,o,s)}},
cw(a,b,c){var t,s,r,q,p,o
for(t=-1;t<=1;++t)for(s=c+t,r=s>=1,q=s>18,p=-1;p<=1;++p){o=b+p
if(o<1||o>22||!r||q)continue
B.b.v(a,s*24+o,0)}},
dX(a,b,c){var t,s,r,q,p,o=A.e([],u.n),n=[B.q,B.q,B.q,B.q,B.H,B.H,B.I,B.I,B.a_,B.a2,B.a3,B.a0,B.a1]
for(t=n.length,s=0;s<70;++s){r=1+a.R(0,22)
q=1+a.R(0,18)
p=q*24+r
if(!(p>=0&&p<480))return A.b(b,p)
if(b[p]!==0)continue
if(Math.abs(r-2)<=1&&Math.abs(q-c)<=1)continue
if(Math.abs(r-21)<=1&&Math.abs(q-c)<=1)continue
p=a.R(0,13)
if(!(p>=0&&p<t))return A.b(n,p)
B.b.j(o,new A.bE(n[p],new A.c(r*8+2+a.R(0,5),q*8+3+a.R(0,4))))}return o},
fo(a){var t,s,r,q=a.r,p=B.a.p(q.b/8),o=a.w,n=B.a.p(o.b/8),m=B.a.p(q.a/8),l=B.a.p(o.a/8)
if(a.K(m,p)!==B.d||a.K(l,n)!==B.d)return!1
for(t=0,s=1;s<19;++s)for(r=1;r<23;++r)if(a.K(r,s)!==B.d)++t
if(t<40||t>150)return!1
if(A.dZ(a,m,p)<2)return!1
if(A.dZ(a,l,n)<2)return!1
if(!A.dY(a,m,p))return!1
if(!A.dY(a,l,n))return!1
if(A.aN(a,q,o))return!1
if(!A.fl(a,m,p,l,n))return!1
if(A.fm(a)>0.86)return!1
return!0},
dZ(a,b,c){var t,s,r
for(t=0,s=0;s<4;++s){r=B.y[s]
if(a.K(b+B.a.X(r.a),c+B.a.X(r.b))===B.d)++t}return t},
dY(a,b,c){var t,s,r,q,p,o
for(t=-4;t<=4;++t)for(s=c+t,r=s>=1,q=s>18,p=-4;p<=4;++p){o=b+p
if(o<1||o>22||!r||q)continue
if(a.K(o,s)!==B.d)return!0}return!1},
fl(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=u.S,k=A.e0(l),j=A.dm(l),i=c*24+b,h=e*24+d
l=k.$ti.c
k.a0(l.a(i))
j.j(0,i)
while(!k.gbq(0)){t=k.bt()
if(t===h)return!0
s=B.c.B(t,24)
r=B.c.a_(t,24)
for(q=0;q<4;++q){p=B.y[q]
o=s+B.a.X(p.a)
n=r+B.a.X(p.b)
if(o<0||n<0||o>=24||n>=20)continue
if(a.K(o,n)!==B.d)continue
m=n*24+o
if(j.j(0,m))k.a0(l.a(m))}}return!1},
fm(a){var t,s,r
for(t=0,s=1;s<19;++s)for(r=1;r<23;++r)if(a.K(r,s)===B.d)++t
return t/396},
fk(a){var t,s,r,q,p=A.bM(480,0,!1,u.S)
for(t=0;t<24;++t){B.b.v(p,t,2)
B.b.v(p,456+t,2)}for(s=0;s<20;++s){r=s*24
B.b.v(p,r,2)
B.b.v(p,r+23,2)}for(q=-2;q<=2;++q)A.t(p,10,10+q,B.k,!1)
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
A.cw(p,2,10)
A.cw(p,21,10)
r=(a^24301)>>>0
return new A.ab(a,a,24,20,p,A.dX(new A.aG(r===0?2654435769:r),p,10),A.cx(2,10),A.cx(21,10))},
cx(a,b){return new A.c(a*8+4,b*8+4)},
u(a,b,c,d,e,f,g){var t,s,r,q,p,o,n,m,l,k,j,i
for(t=new A.bX(b.toUpperCase()),s=(3+g)*f,r=(5+g*2)*f,q=d,p=c;t.G();){o=t.d
if(o===10){q+=r
p=c
continue}n=B.b_.q(0,A.aF(o))
if(n==null)n=B.K
for(m=n.length,l=0;l<5;++l)for(k=q+l*f,j=0;j<3;++j){if(!(l<m))return A.b(n,l)
i=n[l]
if(!(j<i.length))return A.b(i,j)
if(i[j]==="#")a.l(p+j*f,k,f,f,e)}p+=s}},
a7(a,b,c){var t,s,r,q,p
for(t=a.split("\n"),s=t.length,r=0,q=0;q<s;++q){p=t[q].length
if(p>r)r=p}if(r===0)return 0
return r*(3+c)*b-c*b},
O(a,b,c,d,e){A.u(a,b,B.c.a_(a.a-A.a7(b,e,1),2),c,d,e,1)},
hV(){var t,s,r,q,p=v.G,o=A.c8(A.m(p.document).querySelector("#screen"))
if(o==null)throw A.d(A.e9("Missing #screen canvas"))
t=A.c8(o.getContext("2d"))
t.toString
t=new A.cf(o,t)
t.bC(o)
s=new A.ck(320,240,new Uint8Array(76800))
r=new A.cJ(s)
r.b=new A.co(s)
s=u.N
s=new A.c4(A.dm(s),A.dm(s))
A.m(p.window).addEventListener("keydown",A.bw(s.gc6()))
A.m(p.window).addEventListener("keyup",A.bw(s.gc8()))
A.m(p.window).addEventListener("blur",A.bw(s.gc2()))
p=A.fA()
q=new A.cl(B.a4,B.u,B.j,A.e([],u.o))
q.a=p
q.b=A.bL(p)
q=new A.bZ(t,r,s,new A.cm(),q,B.x)
q.bW()
q.bA()}},B={}
var w=[A,J,B]
var $={}
A.dk.prototype={}
J.bI.prototype={
S(a,b){return a===b},
gI(a){return A.ba(a)},
k(a){return"Instance of '"+A.bW(a)+"'"},
gJ(a){return A.Y(A.dz(this))}}
J.bK.prototype={
k(a){return String(a)},
gI(a){return a?519018:218159},
gJ(a){return A.Y(u.y)},
$ij:1,
$iS:1}
J.aY.prototype={
S(a,b){return null==b},
k(a){return"null"},
gI(a){return 0},
$ij:1}
J.b0.prototype={$ip:1}
J.a0.prototype={
gI(a){return 0},
k(a){return String(a)}}
J.bV.prototype={}
J.ah.prototype={}
J.a_.prototype={
k(a){var t=a[$.eQ()]
if(t==null)t=a[$.dJ()]
if(t==null)return this.bB(a)
return"JavaScript function for "+J.bx(t)},
$iU:1}
J.b_.prototype={
gI(a){return 0},
k(a){return String(a)}}
J.b1.prototype={
gI(a){return 0},
k(a){return String(a)}}
J.k.prototype={
j(a,b){A.E(a).c.a(b)
a.$flags&1&&A.y(a,29)
a.push(b)},
bu(a,b){A.E(a).m("S(1)").a(b)
a.$flags&1&&A.y(a,16)
this.bj(a,b,!0)},
bj(a,b,c){var t,s,r,q,p
A.E(a).m("S(1)").a(b)
t=[]
s=a.length
for(r=0;r<s;++r){q=a[r]
if(!b.$1(q))t.push(q)
if(a.length!==s)throw A.d(A.Z(a))}p=t.length
if(p===s)return
this.sn(a,p)
for(r=0;r<t.length;++r)a[r]=t[r]},
bn(a,b){A.E(a).m("f<1>").a(b)
a.$flags&1&&A.y(a,"addAll",2)
this.bD(a,b)
return},
bD(a,b){var t,s
u.b.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.d(A.Z(a))
for(s=0;s<t;++s)a.push(b[s])},
L(a){a.$flags&1&&A.y(a,"clear","clear")
a.length=0},
cC(a,b){var t,s=A.bM(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.v(s,t,A.r(a[t]))
return s.join(b)},
N(a,b){var t,s,r
A.E(a).m("1(1,1)").a(b)
t=a.length
if(t===0)throw A.d(A.dj())
if(0>=t)return A.b(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.d(A.Z(a))}return s},
cw(a,b,c,d){var t,s,r
d.a(b)
A.E(a).ad(d).m("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.d(A.Z(a))}return s},
a5(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gaK(a){if(a.length>0)return a[0]
throw A.d(A.dj())},
aP(a,b,c,d,e){var t,s,r,q
A.E(a).m("f<1>").a(d)
a.$flags&2&&A.y(a,5)
A.cH(b,c,a.length)
t=c-b
if(t===0)return
A.dr(e,"skipCount")
s=d
r=J.c9(s)
if(e+t>r.gn(s))throw A.d(A.fb())
if(e<b)for(q=t-1;q>=0;--q)a[b+q]=r.q(s,e+q)
else for(q=0;q<t;++q)a[b+q]=r.q(s,e+q)},
an(a,b){var t,s,r,q,p,o=A.E(a)
o.m("a(1,1)?").a(b)
a.$flags&2&&A.y(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.hh()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.cN()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.hE(b,2))
if(q>0)this.ce(a,q)},
bz(a){return this.an(a,null)},
ce(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
k(a){return A.cu(a,"[","]")},
gW(a){return new J.aP(a,a.length,A.E(a).m("aP<1>"))},
gI(a){return A.ba(a)},
gn(a){return a.length},
sn(a,b){a.$flags&1&&A.y(a,"set length","change the length of")
if(b>a.length)A.E(a).c.a(null)
a.length=b},
q(a,b){if(!(b>=0&&b<a.length))throw A.d(A.d8(a,b))
return a[b]},
v(a,b,c){A.E(a).c.a(c)
a.$flags&2&&A.y(a)
if(!(b>=0&&b<a.length))throw A.d(A.d8(a,b))
a[b]=c},
$if:1,
$ih:1}
J.bJ.prototype={
cJ(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.bW(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.cv.prototype={}
J.aP.prototype={
gM(){var t=this.d
return t==null?this.$ti.c.a(t):t},
G(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.x(r)
throw A.d(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iH:1}
J.ay.prototype={
U(a,b){var t
A.er(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gal(b)
if(this.gal(a)===t)return 0
if(this.gal(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gal(a){return a===0?1/a<0:a<0},
gaQ(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
X(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.d(A.aJ(""+a+".toInt()"))},
a8(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.d(A.aJ(""+a+".ceil()"))},
p(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.d(A.aJ(""+a+".floor()"))},
i(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.d(A.aJ(""+a+".round()"))},
V(a,b,c){if(this.U(b,c)>0)throw A.d(A.hC(b))
if(this.U(a,b)<0)return b
if(this.U(a,c)>0)return c
return a},
aa(a,b){var t
if(b>20)throw A.d(A.af(b,0,20,"fractionDigits",null))
t=a.toFixed(b)
if(a===0&&this.gal(a))return"-"+t
return t},
k(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gI(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
B(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
if(b<0)return t-b
else return t+b},
a_(a,b){return(a|0)===a?a/b|0:this.cl(a,b)},
cl(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.d(A.aJ("Result of truncating division is "+A.r(t)+": "+A.r(a)+" ~/ "+b))},
ck(a,b){var t
if(a>0)t=this.cj(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
cj(a,b){return b>31?0:a>>>b},
gJ(a){return A.Y(u.H)},
$iT:1,
$in:1,
$iz:1}
J.ax.prototype={
gaQ(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
gJ(a){return A.Y(u.S)},
$ij:1,
$ia:1}
J.aZ.prototype={
gJ(a){return A.Y(u.i)},
$ij:1}
J.aa.prototype={
ac(a,b,c){return a.substring(b,A.cH(b,c,a.length))},
aR(a,b){return this.ac(a,b,null)},
E(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.d(B.Y)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
aN(a,b,c){var t=b-a.length
if(t<=0)return a
return this.E(c,t)+a},
cz(a,b){var t=a.indexOf(b,0)
return t},
U(a,b){var t
A.an(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
k(a){return a},
gI(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gJ(a){return A.Y(u.N)},
gn(a){return a.length},
$ij:1,
$iT:1,
$ie2:1,
$il:1}
A.b3.prototype={
k(a){return"LateInitializationError: "+this.a}}
A.bC.prototype={
gn(a){return this.a.length},
q(a,b){var t=this.a
if(!(b>=0&&b<t.length))return A.b(t,b)
return t.charCodeAt(b)}}
A.cP.prototype={}
A.aV.prototype={}
A.az.prototype={
gW(a){var t=this
return new A.ac(t,t.gn(t),A.a4(t).m("ac<1>"))}}
A.ac.prototype={
gM(){var t=this.d
return t==null?this.$ti.c.a(t):t},
G(){var t,s=this,r=s.a,q=J.c9(r),p=q.gn(r)
if(s.b!==p)throw A.d(A.Z(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.a5(r,t);++s.c
return!0},
$iH:1}
A.B.prototype={}
A.ai.prototype={
v(a,b,c){A.a4(this).m("ai.E").a(c)
throw A.d(A.aJ("Cannot modify an unmodifiable list"))}}
A.aI.prototype={}
A.bd.prototype={
gn(a){return J.cb(this.a)},
a5(a,b){var t=this.a,s=J.c9(t)
return s.a5(t,s.gn(t)-1-b)}}
A.av.prototype={
k(a){return A.dn(this)},
v(a,b,c){var t=A.a4(this)
t.c.a(b)
t.y[1].a(c)
A.f5()},
$iI:1}
A.aT.prototype={
gn(a){return this.b.length},
aI(a){if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
q(a,b){if(!this.aI(b))return null
return this.b[this.a[b]]},
aj(a,b){var t,s,r,q,p=this
p.$ti.m("~(1,2)").a(b)
t=p.$keys
if(t==null){t=Object.keys(p.a)
p.$keys=t}t=t
s=p.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])}}
A.bl.prototype={
gM(){var t=this.d
return t==null?this.$ti.c.a(t):t},
G(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iH:1}
A.aW.prototype={
av(){var t=this,s=t.$map
if(s==null){s=new A.b2(t.$ti.m("b2<1,2>"))
A.eH(t.a,s)
t.$map=s}return s},
q(a,b){return this.av().q(0,b)},
aj(a,b){this.$ti.m("~(1,2)").a(b)
this.av().aj(0,b)},
gn(a){return this.av().a}}
A.aS.prototype={}
A.aU.prototype={
gn(a){return this.b},
gW(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bl(t,t.length,s.$ti.m("bl<1>"))},
C(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.bH.prototype={
S(a,b){if(b==null)return!1
return b instanceof A.a9&&this.a.S(0,b.a)&&A.dD(this)===A.dD(b)},
gI(a){return A.dp(this.a,A.dD(this))},
k(a){var t=B.b.cC([A.Y(this.$ti.c)],", ")
return this.a.k(0)+" with "+("<"+t+">")}}
A.a9.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.hS(A.d7(this.a),this.$ti)}}
A.bg.prototype={}
A.A.prototype={
k(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.eP(s==null?"unknown":s)+"'"},
$iU:1,
gcM(){return this},
$C:"$1",
$R:1,
$D:null}
A.bA.prototype={$C:"$0",$R:0}
A.bB.prototype={$C:"$2",$R:2}
A.c1.prototype={}
A.c0.prototype={
k(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.eP(t)+"'"}}
A.au.prototype={
S(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.au))return!1
return this.$_target===b.$_target&&this.a===b.a},
gI(a){return(A.dH(this.a)^A.ba(this.$_target))>>>0},
k(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.bW(this.a)+"'")}}
A.cI.prototype={
k(a){return"RuntimeError: "+this.a}}
A.V.prototype={
gn(a){return this.a},
aI(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else{s=this.cA(a)
return s}},
cA(a){var t=this.d
if(t==null)return!1
return this.ak(this.bb(t,a),a)>=0},
q(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.cB(b)},
cB(a){var t,s,r=this.d
if(r==null)return null
t=this.bb(r,a)
s=this.ak(t,a)
if(s<0)return null
return t[s].b},
v(a,b,c){var t,s,r,q,p,o,n=this,m=A.a4(n)
m.c.a(b)
m.y[1].a(c)
if(typeof b=="string"){t=n.b
n.aS(t==null?n.b=n.aE():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=n.c
n.aS(s==null?n.c=n.aE():s,b,c)}else{r=n.d
if(r==null)r=n.d=n.aE()
q=n.aL(b)
p=r[q]
if(p==null)r[q]=[n.ao(b,c)]
else{o=n.ak(p,b)
if(o>=0)p[o].b=c
else p.push(n.ao(b,c))}}},
aj(a,b){var t,s,r=this
A.a4(r).m("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.d(A.Z(r))
t=t.c}},
aS(a,b,c){var t,s=A.a4(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.ao(b,c)
else t.b=c},
ao(a,b){var t=this,s=A.a4(t),r=new A.cy(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
aL(a){return J.as(a)&1073741823},
bb(a,b){return a[this.aL(b)]},
ak(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.dg(a[s].a,b))return s
return-1},
k(a){return A.dn(this)},
aE(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$idl:1}
A.cy.prototype={}
A.b2.prototype={
aL(a){return A.hD(a)&1073741823},
ak(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.dg(a[s].a,b))return s
return-1}}
A.db.prototype={
$1(a){return this.a(a)},
$S:6}
A.dc.prototype={
$2(a,b){return this.a(a,b)},
$S:7}
A.dd.prototype={
$1(a){return this.a(A.an(a))},
$S:8}
A.aC.prototype={
gJ(a){return B.b5},
$ij:1}
A.b8.prototype={}
A.bN.prototype={
gJ(a){return B.b6},
$ij:1}
A.aD.prototype={
gn(a){return a.length},
$iD:1}
A.b6.prototype={
q(a,b){A.X(b,a,a.length)
return a[b]},
v(a,b,c){A.d6(c)
a.$flags&2&&A.y(a)
A.X(b,a,a.length)
a[b]=c},
$if:1,
$ih:1}
A.b7.prototype={
v(a,b,c){A.W(c)
a.$flags&2&&A.y(a)
A.X(b,a,a.length)
a[b]=c},
$if:1,
$ih:1}
A.bO.prototype={
gJ(a){return B.b7},
$ij:1}
A.bP.prototype={
gJ(a){return B.b8},
$ij:1}
A.bQ.prototype={
gJ(a){return B.b9},
q(a,b){A.X(b,a,a.length)
return a[b]},
$ij:1}
A.bR.prototype={
gJ(a){return B.ba},
q(a,b){A.X(b,a,a.length)
return a[b]},
$ij:1}
A.bS.prototype={
gJ(a){return B.bb},
q(a,b){A.X(b,a,a.length)
return a[b]},
$ij:1}
A.bT.prototype={
gJ(a){return B.bd},
q(a,b){A.X(b,a,a.length)
return a[b]},
$ij:1}
A.bU.prototype={
gJ(a){return B.be},
q(a,b){A.X(b,a,a.length)
return a[b]},
$ij:1}
A.ad.prototype={
gJ(a){return B.bf},
gn(a){return a.length},
q(a,b){A.X(b,a,a.length)
return a[b]},
$ij:1,
$iad:1,
$idt:1}
A.b9.prototype={
gJ(a){return B.bg},
gn(a){return a.length},
q(a,b){A.X(b,a,a.length)
return a[b]},
$ij:1,
$idu:1}
A.bn.prototype={}
A.bo.prototype={}
A.bp.prototype={}
A.bq.prototype={}
A.M.prototype={
m(a){return A.d1(v.typeUniverse,this,a)},
ad(a){return A.fY(v.typeUniverse,this,a)}}
A.c5.prototype={}
A.c7.prototype={
k(a){return A.C(this.a,null)}}
A.cX.prototype={
k(a){return this.a}}
A.bs.prototype={}
A.am.prototype={
gM(){var t=this.b
return t==null?this.$ti.c.a(t):t},
cf(a,b){var t,s,r
a=A.W(a)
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
p.d=null}r=p.cf(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.eh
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
p.a=A.eh
throw o
return!1}if(0>=q.length)return A.b(q,-1)
p.a=q.pop()
n=1
continue}throw A.d(A.e9("sync*"))}return!1},
cO(a){var t,s,r=this
if(a instanceof A.aK){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.b.j(s,r.a)
r.a=t
return 2}else{r.d=J.dh(a)
return 2}},
$iH:1}
A.aK.prototype={
gW(a){return new A.am(this.a(),this.$ti.m("am<1>"))}}
A.aj.prototype={
gW(a){var t=this,s=new A.ak(t,t.r,t.$ti.m("ak<1>"))
s.c=t.e
return s},
gn(a){return this.a},
C(a,b){var t,s
if(b!=="__proto__"){t=this.b
if(t==null)return!1
return u.g.a(t[b])!=null}else{s=this.bG(b)
return s}},
bG(a){var t=this.d
if(t==null)return!1
return this.au(t[B.i.gI(a)&1073741823],a)>=0},
j(a,b){var t,s,r=this
r.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.aT(t==null?r.b=A.dv():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.aT(s==null?r.c=A.dv():s,b)}else return r.a0(b)},
a0(a){var t,s,r,q=this
q.$ti.c.a(a)
t=q.d
if(t==null)t=q.d=A.dv()
s=J.as(a)&1073741823
r=t[s]
if(r==null)t[s]=[q.aF(a)]
else{if(q.au(r,a)>=0)return!1
r.push(q.aF(a))}return!0},
cG(a,b){var t=this
if(typeof b=="string"&&b!=="__proto__")return t.bi(t.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return t.bi(t.c,b)
else return t.cc(b)},
cc(a){var t,s,r,q,p=this.d
if(p==null)return!1
t=J.as(a)&1073741823
s=p[t]
r=this.au(s,a)
if(r<0)return!1
q=s.splice(r,1)[0]
if(0===s.length)delete p[t]
this.bm(q)
return!0},
L(a){var t=this
if(t.a>0){t.b=t.c=t.d=t.e=t.f=null
t.a=0
t.aD()}},
aT(a,b){this.$ti.c.a(b)
if(u.g.a(a[b])!=null)return!1
a[b]=this.aF(b)
return!0},
bi(a,b){var t
if(a==null)return!1
t=u.g.a(a[b])
if(t==null)return!1
this.bm(t)
delete a[b]
return!0},
aD(){this.r=this.r+1&1073741823},
aF(a){var t,s=this,r=new A.c6(s.$ti.c.a(a))
if(s.e==null)s.e=s.f=r
else{t=s.f
t.toString
r.c=t
s.f=t.b=r}++s.a
s.aD()
return r},
bm(a){var t=this,s=a.c,r=a.b
if(s==null)t.e=r
else s.b=r
if(r==null)t.f=s
else r.c=s;--t.a
t.aD()},
au(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.dg(a[s].a,b))return s
return-1},
$ie_:1}
A.c6.prototype={}
A.ak.prototype={
gM(){var t=this.d
return t==null?this.$ti.c.a(t):t},
G(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.d(A.Z(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.m("1?").a(s.a)
t.c=s.b
return!0}},
$iH:1}
A.i.prototype={
gW(a){return new A.ac(a,this.gn(a),A.aq(a).m("ac<i.E>"))},
a5(a,b){return this.q(a,b)},
cv(a,b,c,d){var t,s,r=A.aq(a)
r.m("i.E?").a(d)
t=d==null?r.m("i.E").a(d):d
A.cH(b,c,this.gn(a))
for(s=b;s<c;++s)this.v(a,s,t)},
k(a){return A.cu(a,"[","]")},
$if:1,
$ih:1}
A.aA.prototype={
gn(a){return this.a},
k(a){return A.dn(this)},
$iI:1}
A.cA.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.r(a)
s.a=(s.a+=t)+": "
t=A.r(b)
s.a+=t},
$S:9}
A.b4.prototype={
gW(a){var t=this
return new A.bm(t,t.c,t.d,t.b,t.$ti.m("bm<1>"))},
gbq(a){return this.b===this.c},
gn(a){return(this.c-this.b&this.a.length-1)>>>0},
a5(a,b){var t,s,r=this,q=r.gn(0)
if(0>b||b>=q)A.ca(A.di(b,q,r,null,"index"))
q=r.a
t=q.length
s=(r.b+b&t-1)>>>0
if(!(s>=0&&s<t))return A.b(q,s)
s=q[s]
return s==null?r.$ti.c.a(s):s},
k(a){return A.cu(this,"{","}")},
bt(){var t,s,r=this,q=r.b
if(q===r.c)throw A.d(A.dj());++r.d
t=r.a
if(!(q<t.length))return A.b(t,q)
s=t[q]
if(s==null)s=r.$ti.c.a(s)
B.b.v(t,q,null)
r.b=(r.b+1&r.a.length-1)>>>0
return s},
a0(a){var t,s,r,q,p=this,o=p.$ti
o.c.a(a)
B.b.v(p.a,p.c,a)
t=p.c
s=p.a.length
t=(t+1&s-1)>>>0
p.c=t
if(p.b===t){r=A.bM(s*2,null,!1,o.m("1?"))
o=p.a
t=p.b
q=o.length-t
B.b.aP(r,0,q,o,t)
B.b.aP(r,q,q+p.b,p.a,0)
p.b=0
p.c=p.a.length
p.a=r}++p.d}}
A.bm.prototype={
gM(){var t=this.e
return t==null?this.$ti.c.a(t):t},
G(){var t,s,r=this,q=r.a
if(r.c!==q.d)A.ca(A.Z(q))
t=r.d
if(t===r.b){r.e=null
return!1}q=q.a
s=q.length
if(!(t<s))return A.b(q,t)
r.e=q[t]
r.d=(t+1&s-1)>>>0
return!0},
$iH:1}
A.a1.prototype={
k(a){return A.cu(this,"{","}")},
$if:1,
$ibY:1}
A.br.prototype={}
A.d4.prototype={
$0(){var t,s
try{t=new TextDecoder("utf-8",{fatal:true})
return t}catch(s){}return null},
$S:2}
A.d3.prototype={
$0(){var t,s
try{t=new TextDecoder("utf-8",{fatal:false})
return t}catch(s){}return null},
$S:2}
A.aR.prototype={}
A.bD.prototype={}
A.bF.prototype={}
A.c3.prototype={}
A.cV.prototype={
cs(a){return new A.d2(this.a).bH(u.L.a(a),0,null,!0)}}
A.d2.prototype={
bH(a,b,c,d){var t,s,r,q,p,o,n,m=this
u.L.a(a)
t=A.cH(b,c,J.cb(a))
if(b===t)return""
if(a instanceof Uint8Array){s=a
r=s
q=0}else{r=A.h2(a,b,t)
t-=b
q=b
b=0}if(t-b>=15){p=m.a
o=A.h1(p,r,b,t)
if(o!=null){if(!p)return o
if(o.indexOf("\ufffd")<0)return o}}o=m.ap(r,b,t,!0)
p=m.b
if((p&1)!==0){n=A.h3(p)
m.b=0
throw A.d(A.dU(n,a,q+m.c))}return o},
ap(a,b,c,d){var t,s,r=this
if(c-b>1000){t=B.c.a_(b+c,2)
s=r.ap(a,b,t,!1)
if((r.b&1)!==0)return s
return s+r.ap(a,t,c,d)}return r.ct(a,b,c,d)},
ct(a,b,c,a0){var t,s,r,q,p,o,n,m,l=this,k="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",j=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",i=65533,h=l.b,g=l.c,f=new A.bk(""),e=b+1,d=a.length
if(!(b>=0&&b<d))return A.b(a,b)
t=a[b]
A:for(s=l.a;;){for(;;e=p){if(!(t>=0&&t<256))return A.b(k,t)
r=k.charCodeAt(t)&31
g=h<=32?t&61694>>>r:(t&63|g<<6)>>>0
q=h+r
if(!(q>=0&&q<144))return A.b(j,q)
h=j.charCodeAt(q)
if(h===0){q=A.aF(g)
f.a+=q
if(e===c)break A
break}else if((h&1)!==0){if(s)switch(h){case 69:case 67:q=A.aF(i)
f.a+=q
break
case 65:q=A.aF(i)
f.a+=q;--e
break
default:q=A.aF(i)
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
q=A.aF(a[m])
f.a+=q}else{q=A.fB(a,e,o)
f.a+=q}if(o===c)break A
e=p}else e=p}if(a0&&h>32)if(s){d=A.aF(i)
f.a+=d}else{l.b=77
l.c=c
return""}l.b=h
l.c=g
d=f.a
return d.charCodeAt(0)==0?d:d}}
A.cW.prototype={
k(a){return this.a1()}}
A.ch.prototype={}
A.ce.prototype={
k(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.ci(t)
return"Assertion failed"}}
A.cS.prototype={}
A.at.prototype={
gar(){return"Invalid argument"+(!this.a?"(s)":"")},
gaq(){return""},
k(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.r(q),o=t.gar()+r+p
if(!t.a)return o
return o+t.gaq()+": "+A.ci(t.gaM())},
gaM(){return this.b}}
A.bb.prototype={
gaM(){return A.es(this.b)},
gar(){return"RangeError"},
gaq(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.r(r):""
else if(r==null)t=": Not greater than or equal to "+A.r(s)
else if(r>s)t=": Not in inclusive range "+A.r(s)+".."+A.r(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.r(s)
return t}}
A.cn.prototype={
gaM(){return A.W(this.b)},
gar(){return"RangeError"},
gaq(){if(A.W(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gn(a){return this.f}}
A.c2.prototype={
k(a){return"Unsupported operation: "+this.a}}
A.cT.prototype={
k(a){return"UnimplementedError: "+this.a}}
A.bj.prototype={
k(a){return"Bad state: "+this.a}}
A.cg.prototype={
k(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.ci(t)+"."}}
A.cG.prototype={
k(a){return"Out of Memory"}}
A.cY.prototype={
k(a){return"Exception: "+this.a}}
A.cj.prototype={
k(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException",r=this.c
return r!=null?s+(" (at offset "+A.r(r)+")"):s}}
A.f.prototype={
gn(a){var t,s=this.gW(this)
for(t=0;s.G();)++t
return t},
a5(a,b){var t,s
A.dr(b,"index")
t=this.gW(this)
for(s=b;t.G();){if(s===0)return t.gM();--s}throw A.d(A.di(b,b-s,this,null,"index"))},
k(a){return A.fc(this,"(",")")}}
A.ae.prototype={
gI(a){return A.q.prototype.gI.call(this,0)},
k(a){return"null"}}
A.q.prototype={$iq:1,
S(a,b){return this===b},
gI(a){return A.ba(this)},
k(a){return"Instance of '"+A.bW(this)+"'"},
gJ(a){return A.hM(this)},
toString(){return this.k(this)}}
A.bX.prototype={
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
$iH:1}
A.bk.prototype={
gn(a){return this.a.length},
k(a){var t=this.a
return t.charCodeAt(0)==0?t:t}}
A.cU.prototype={
$2(a,b){var t,s,r,q
u.f.a(a)
A.an(b)
t=B.i.cz(b,"=")
if(t===-1){if(b!=="")a.v(0,A.dy(b,0,b.length,this.a,!0),"")}else if(t!==0){s=B.i.ac(b,0,t)
r=B.i.aR(b,t+1)
q=this.a
a.v(0,A.dy(s,0,s.length,q,!0),A.dy(r,0,r.length,q,!0))}return a},
$S:10}
A.cZ.prototype={
cD(a){if(a<=0||a>4294967296)throw A.d(A.fy("max must be in range 0 < max \u2264 2^32, was "+a))
return Math.random()*a>>>0}}
A.aw.prototype={
a1(){return"GameScreen."+this.b}}
A.bG.prototype={
a1(){return"GameMode."+this.b}}
A.bz.prototype={
a1(){return"CameraMode."+this.b}}
A.cl.prototype={
ab(){var t,s,r,q,p,o=this,n=o.a
n===$&&A.o()
t=A.e([],u.W)
s=A.e([],u.q)
r=A.e([],u.I)
q=A.e([],u.o)
p=A.cz(B.a8,u.S)
n=new A.cB(n,A.i_(),p,t,s,r,B.z,q,new A.aG(334494))
n.aV(0)
o.f=n
n=(o.a^24301)>>>0
t=A.e([],u.j)
o.r=new A.cd(new A.aG(n===0?2654435769:n),t,new A.c(-999,-999))
B.b.L(o.z)
o.c=B.v},
bv(){var t=this.z,s=A.cz(t,u.p)
B.b.L(t)
return s},
bx(a,b){var t,s,r,q,p,o,n,m=this,l=1e5
m.y+=a
if(b.x)m.w=!m.w
if(b.y)m.x=!m.x
if(b.Q)m.e=m.e===B.j?B.G:B.j
switch(m.c.a){case 0:if(b.f)m.d=B.u
if(b.r)m.d=B.p
if(b.z){t=m.a
t===$&&A.o()
t=B.c.B(t+7919,l)
m.a=t
m.b=A.bL(t)}if(b.e)m.ab()
break
case 1:if(b.w){m.c=B.J
return}t=m.f
t.toString
if(m.d===B.p){s=m.r
s.toString
r=t.d
r===$&&A.o()
q=t.f
if(1>=q.length)return A.b(q,1)
p=q[1]
o=s.cL(a,q[0],r,p)}else o=new A.aE(b.c,b.d,null)
t.cK(a,new A.aE(b.a,b.b,null),o)
s=t.at
n=A.cz(s,u.p)
B.b.L(s)
B.b.bn(m.z,n)
if(t.x===B.B)m.c=B.w
break
case 2:if(b.w||b.e)m.c=B.v
else if(b.z){t=m.a
t===$&&A.o()
t=B.c.B(t+7919,l)
m.a=t
m.b=A.bL(t)
m.ab()}break
case 3:if(b.e||b.z){t=m.a
t===$&&A.o()
t=B.c.B(t+7919,l)
m.a=t
m.b=A.bL(t)
m.ab()}break}}}
A.cd.prototype={
cL(a,b,c,d){var t,s,r,q,p,o,n=this
if(c!==n.y){n.y=c
B.b.L(n.e)
n.f=null
n.w=n.r=0
n.x=!1
n.Q=0
n.z=new A.c(-999,-999)}if(!d.e||!b.e)return B.b3
t=b.b.T(0,d.b)
s=t.gn(0)
r=s>0.000001&&A.aN(c,d.b,b.b)
if(r){if(!n.x)n.w=0.32
n.w=Math.max(0,n.w-a)}else n.w=0.32
n.x=r
if((n.r-=a)<=0){n.r=0.18+(n.d.D()>>>8)/16777216*0.12
n.cb(c,d,b,r)}q=n.bU(c,d)
p=d.b.T(0,n.z).gn(0)
n.z=d.b
if(n.f!=null){if((p<0.04?n.Q+=a:n.Q=0)>0.55){n.f=null
B.b.L(n.e)
n.r=n.Q=0}}else n.Q=0
o=r?n.c0(t.P()):null
return new A.aE(q,r&&d.d<=0&&n.w<=0&&s<150,o)},
cb(a,b,c,d){var t,s=this
if(!(b.d<=0)){if(d)s.ag(s.bS(a,b,c))
else s.ag(null)
return}if(d)s.ag(null)
else{t=s.bR(a,b,c)
s.ag(t==null?a.cI(B.a.p(c.b.a/8),B.a.p(c.b.b/8)):t)}},
ag(a){var t,s=this
if(a==null){s.f=null
B.b.L(s.e)
return}t=s.f
if(t!=null&&t.T(0,a).gn(0)<4)return
s.f=a
B.b.L(s.e)
s.Q=0},
bU(a,b){var t,s,r,q,p,o,n=this,m=n.f
if(m==null)return B.h
if(b.b.T(0,m).gn(0)<3){n.f=null
B.b.L(n.e)
return B.h}t=n.e
if(t.length===0){s=A.hI(a,b.b,m)
if(s==null){n.f=null
return B.h}B.b.bn(t,s)
if(t.length===0){n.f=null
return B.h}}r=t.$flags|0
for(;;){if(t.length!==0){q=b.b
p=B.b.gaK(t)
o=q.a-p.a
p=q.b-p.b
p=Math.sqrt(o*o+p*p)<2.5
q=p}else q=!1
if(!q)break
r&1&&A.y(t,"removeAt",1)
q=t.length
if(0>=q)A.ca(A.e4(0,null))
t.splice(0,1)[0]}if(t.length===0){n.f=null
return B.h}return B.b.gaK(t).T(0,b.b).P()},
bS(a,b,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.a.p(b.b.a/8),c=B.a.p(b.b.b/8)
for(t=a.c-1,s=a.d-1,r=null,q=1/0,p=-6;p<=6;++p)for(o=c+p,n=o>=1,m=o>=s,l=-6;l<=6;++l){k=d+l
if(k<1||!n||k>=t||m)continue
if(a.K(k,o)!==B.d)continue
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
if(A.aN(a,h,a0.b))continue
if(!this.bc(a,k,o))continue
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
bR(a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=B.a.p(a1.b.a/8),a=B.a.p(a1.b.b/8)
for(t=a0.c-1,s=a0.d-1,r=null,q=1/0,p=-6;p<=6;++p)for(o=a+p,n=o>=1,m=o>=s,l=-6;l<=6;++l){k=b+l
if(k<1||!n||k>=t||m)continue
if(a0.K(k,o)!==B.d)continue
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
if(!A.aN(a0,h,a2.b))continue
d=this.bc(a0,k,o)?-18:0
g=a1.b
j-=g.a
g=i-g.b
c=Math.sqrt(j*j+g*g)*0.7+Math.abs(e-78)*0.5+d
if(c<q){q=c
r=h}}return r},
bc(a,b,c){var t,s,r,q
for(t=-1;t<=1;++t)for(s=c+t,r=t===0,q=-1;q<=1;++q){if(q===0&&r)continue
if(a.K(b+q,s)!==B.d)return!0}return!1},
c0(a){var t=((this.d.D()>>>8)/16777216*2-1)*0.012,s=Math.cos(t),r=Math.sin(t),q=a.a,p=a.b
return new A.c(q*s-p*r,q*r+p*s)}}
A.a8.prototype={}
A.G.prototype={}
A.bh.prototype={}
A.bc.prototype={}
A.aQ.prototype={}
A.bi.prototype={}
A.bf.prototype={}
A.be.prototype={}
A.b5.prototype={}
A.ag.prototype={
a1(){return"Tile."+this.b}}
A.P.prototype={
a1(){return"DecorKind."+this.b}}
A.bE.prototype={}
A.ab.prototype={
K(a,b){var t,s,r=this
if(a<0||b<0||a>=r.c||b>=r.d)return B.k
t=r.e
s=b*r.c+a
if(!(s>=0&&s<480))return A.b(t,s)
s=t[s]
if(!(s<4))return A.b(B.M,s)
return B.M[s]},
br(a,b){if(a<0||b<0||a>=this.c*8||b>=this.d*8)return!0
return this.K(B.a.p(a/8),B.a.p(b/8))!==B.d},
cI(a,b){return new A.c(a*8+4,b*8+4)}}
A.aB.prototype={
a1(){return"MatchPhase."+this.b}}
A.cB.prototype={
gaO(){var t=this.z
return t<=0?0:B.a.a8(t)},
cK(a,b,c){var t,s,r,q=this
q.ay=Math.max(0,q.ay-a*12)
switch(q.x.a){case 0:for(t=q.f,s=t.length,r=0;r<t.length;t.length===s||(0,A.x)(t),++r)t[r].am(a)
q.ah(a)
if((q.y-=a)<=0)q.x=B.P
break
case 1:q.cq(a,b,c)
q.cp(a)
q.ah(a)
if((q.z-=a)<=0&&q.x===B.P)q.ba(null)
break
case 2:for(t=q.f,s=t.length,r=0;r<t.length;t.length===s||(0,A.x)(t),++r)t[r].am(a)
q.ah(a)
if((q.y-=a)<=0)if(q.as!=null){q.x=B.B
A.e1(q.c,u.S)
B.b.j(q.at,new A.b5())}else{t=q.e
t===$&&A.o()
q.aV(t+1)}break
case 3:for(t=q.f,s=t.length,r=0;r<t.length;t.length===s||(0,A.x)(t),++r)t[r].am(a)
q.ah(a)
break}},
aV(a){var t,s=this
s.e=a
s.d=u.J.a(s.b.$1(s.a+a*7919>>>0))
t=s.f
B.b.L(t)
B.b.j(t,new A.R(0,s.d.r,B.o))
B.b.j(t,new A.R(1,s.d.w,B.t))
B.b.L(s.r)
B.b.L(s.w)
s.Q=null
s.x=B.z
s.y=1.5
s.z=90
s.ay=0
B.b.j(s.at,new A.bf())},
cq(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=[b,c]
for(t=g.f,s=f.length,r=g.at,q=40*a,p=0;p<t.length;++p){o=t[p]
n=o.d
o.am(a)
if(n>0&&o.d<=0&&o.e)B.b.j(r,new A.bc())
if(!o.e)continue
if(!(p<s))return A.b(f,p)
m=f[p]
o.x=!1
n=m.a
if(!(n.a===0&&n.b===0)){l=n.P()
k=o.b
n=g.d
n===$&&A.o()
n=o.b=A.hZ(n,k,new A.c(l.a*q,l.b*q),2.5)
j=n.a-k.a
n=n.b-k.b
o.x=Math.sqrt(j*j+n*n)>0.01
o.c=l.by()}i=m.c
if(i!=null){h=i.P()
if(!(h.a===0&&h.b===0))o.c=h}if(m.b&&o.d<=0)g.bT(o)}},
bT(a){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=a.c,g=i.f,f=a.a,e=1-f
if(!(e>=0&&e<g.length))return A.b(g,e)
t=g[e]
if(t.e){s=t.b.T(0,a.b)
if(s.gn(0)>0.000001){r=s.P()
if(Math.acos(B.a.V(h.a*r.a+h.b*r.b,-1,1))<=0.34){g=i.d
g===$&&A.o()
g=A.aN(g,a.b,t.b)}else g=!1
if(g){a.c=r
h=r}}}q=a.b.t(0,h.E(0,2.2))
B.b.j(i.r,new A.a8(q,h.E(0,180),f,1.8))
a.d=1.5
a.f=0.09
i.ay=Math.max(i.ay,2.4)
a.b.t(0,a.c.E(0,4.5))
B.b.j(i.at,new A.bh())
for(g=i.w,f=i.ax,e=h.a,p=h.b,o=0;o<3;++o){n=8+(f.D()>>>8)/16777216*14
m=f.D()
l=f.D()
k=0.18+(f.D()>>>8)/16777216*0.16
j=(f.D()>>>8)/16777216<0.5?2:3
if(g.length<320)B.b.j(g,new A.Q(q,new A.c(e*n+((m>>>8)/16777216-0.5)*14,p*n+((l>>>8)/16777216-0.5)*14),k,k,j,0,1))}},
cp(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this
for(t=a.r,s=t.length,r=a.f,q=a.at,p=0;p<t.length;t.length===s||(0,A.x)(t),++p){o=t[p]
if(o.e)continue
n=o.b
m=n.a*a0
n=n.b*a0
l=Math.max(1,B.a.a8(Math.sqrt(m*m+n*n)/1.1))
k=1/l
m*=k
k=n*k
for(n=o.c,j=1-n,i=0;h=!1,i<l;++i){g=o.a
f=g.a+m
g=g.b+k
o.a=new A.c(f,g)
e=a.d
e===$&&A.o()
if(e.br(f,g)){o.e=!0
B.b.j(q,new A.aQ())
a.bV(o.a)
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
a.c1(d,n)
break}}if(h){s=A.E(t).m("S(1)").a(new A.cC())
t.$flags&1&&A.y(t,16)
B.b.bj(t,s,!0)
return}if((o.d-=a0)<=0)o.e=!0}B.b.bu(t,new A.cD())},
c1(a,b){var t,s=this
if(!a.e)return
a.x=a.e=!1
a.f=0
t=s.c
if(!(b<t.length))return A.b(t,b)
B.b.v(t,b,t[b]+1)
if(!(b<t.length))return A.b(t,b)
if(t[b]>=3)s.as=b
s.ay=Math.max(s.ay,4)
B.b.j(s.at,new A.bi())
s.bE(a.b,b)
s.ba(b)},
ba(a){var t=this,s=t.x
if(s===B.A||s===B.B)return
t.Q=a
t.x=B.A
t.y=2.2
t.e===$&&A.o()
A.e1(t.c,u.S)
B.b.j(t.at,new A.be(a))},
ah(a){var t,s,r,q,p,o,n,m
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
p.c-=a}B.b.bu(t,new A.cE())},
bE(a,b){var t,s,r,q,p,o,n,m,l,k
for(t=this.w,s=this.ax,r=0;r<14;++r){q=(s.D()>>>8)/16777216*3.141592653589793*2
p=8+(s.D()>>>8)/16777216*34
o=Math.cos(q)
n=Math.sin(q)
m=0.35+(s.D()>>>8)/16777216*0.5
l=(s.D()>>>8)/16777216<0.7?14:1
k=(s.D()>>>8)/16777216<0.35?2:1
if(t.length<320)B.b.j(t,new A.Q(a,new A.c(o*p,n*p),m,m,l,46,k))}for(r=0;r<6;++r){o=s.D()
n=s.D()
m=0.3+(s.D()>>>8)/16777216*0.3
if(t.length<320)B.b.j(t,new A.Q(a,new A.c(((o>>>8)/16777216-0.5)*20,-6-(n>>>8)/16777216*12),m,m,3,0,1))}},
bV(a){var t,s,r,q,p,o,n,m,l
for(t=this.w,s=this.ax,r=0;r<5;++r){q=(s.D()>>>8)/16777216*3.141592653589793*2
p=6+(s.D()>>>8)/16777216*22
o=Math.cos(q)
n=Math.sin(q)
m=0.12+(s.D()>>>8)/16777216*0.2
l=(s.D()>>>8)/16777216<0.5?10:3
if(t.length<320)B.b.j(t,new A.Q(a,new A.c(o*p,n*p),m,m,l,30,1))}}}
A.cC.prototype={
$1(a){return u._.a(a).e},
$S:3}
A.cD.prototype={
$1(a){return u._.a(a).e},
$S:3}
A.cE.prototype={
$1(a){return u.z.a(a).c<=0},
$S:11}
A.cF.prototype={
$1(a){var t
if(!(a<16))return A.b(B.L,a)
t=B.L[a]
return((t&255)<<16|t&65280|t>>>16&255|4278190080)>>>0},
$S:12}
A.Q.prototype={}
A.a2.prototype={
S(a,b){if(b==null)return!1
return b instanceof A.a2&&b.a===this.a&&b.b===this.b},
gI(a){return A.dp(this.a,this.b)},
k(a){return"TilePos("+this.a+", "+this.b+")"}}
A.aE.prototype={}
A.aG.prototype={
D(){var t=this.a
t^=t<<13
t^=t>>>17
return this.a=(t^t<<5)>>>0},
R(a,b){if(b<=a)return a
return a+B.c.B(this.D(),b-a)}}
A.R.prototype={
gbs(){return B.a.V(1-this.d/1.5,0,1)},
am(a){var t=this,s=t.d
if(s>0)t.d=Math.max(0,s-a)
s=t.f
if(s>0)t.f=Math.max(0,s-a)
if(!t.e){t.w+=a
return}if(t.x)t.r=t.r+a*9
else t.r=0}}
A.c.prototype={
t(a,b){return new A.c(this.a+b.a,this.b+b.b)},
T(a,b){return new A.c(this.a-b.a,this.b-b.b)},
E(a,b){return new A.c(this.a*b,this.b*b)},
gn(a){var t=this.a,s=this.b
return Math.sqrt(t*t+s*s)},
P(){var t=this.gn(0)
if(t<1e-9)return B.h
return new A.c(this.a/t,this.b/t)},
by(){var t,s,r,q=this.a
if(q===0&&this.b===0)return B.h
t=Math.abs(q)
s=this.b
r=Math.abs(s)
if(t>r*2.414213562373095)return new A.c(J.cc(q),0)
if(r>t*2.414213562373095)return new A.c(0,J.cc(s))
return new A.c(J.cc(q)*0.7071067811865476,J.cc(s)*0.7071067811865476)},
k(a){return"Vec2("+B.a.aa(this.a,1)+", "+B.a.aa(this.b,1)+")"},
S(a,b){if(b==null)return!1
return b instanceof A.c&&b.a===this.a&&b.b===this.b},
gI(a){return A.dp(this.a,this.b)}}
A.aX.prototype={}
A.ck.prototype={
h(a,b,c){var t,s,r=this
if(a<0||b<0||a>=r.a||b>=r.b)return
t=r.c
s=b*r.a+a
t.$flags&2&&A.y(t)
if(!(s>=0&&s<t.length))return A.b(t,s)
t[s]=c&255},
A(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j=this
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
a9(a,b,c,d,e){var t,s,r=this
if(c<=0||d<=0)return
t=a+c-1
r.A(a,t,b,e)
s=b+d-1
r.A(a,t,s,e)
r.Y(a,b,s,e)
r.Y(t,b,s,e)},
F(a,b,c,d,e){var t,s,r,q=Math.abs(c-a),p=a<c?1:-1,o=-Math.abs(d-b),n=b<d?1:-1,m=q+o
for(t=b,s=a;;){this.h(s,t,e)
if(s===c&&t===d)break
r=2*m
if(r>=o){m+=o
s+=p}if(r<=q){m+=q
t+=n}}},
bp(a,a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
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
bo(a,b,c){return this.bp(a,b,c,!1,null)},
aJ(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=u.L
g.a(a)
g.a(b)
t=B.b.N(b,B.m)
s=B.b.N(b,B.n)
t=Math.max(0,t)
s=Math.min(this.b-1,s)
r=A.e([],u.w)
for(q=t;q<=s;++q){B.b.L(r)
for(p=0;p<4;p=o){o=p+1
n=o%4
m=b[p]
l=b[n]
if(!(m<=q&&l>q))g=l<=q&&m>q
else g=!0
if(g){g=a[p]
B.b.j(r,g+(q-m)/(l-m)*(a[n]-g))}}B.b.bz(r)
for(k=0;g=k+1,j=r.length,g<j;k+=2){if(!(k<j))return A.b(r,k)
i=B.a.a8(r[k])
if(!(g<r.length))return A.b(r,g)
h=B.a.p(r[g])
if(i<=h)this.A(i,h,q,c)}}},
ai(a,b,c,d,e){var t,s,r
for(t=0;t<d;++t)for(s=b+t,r=0;r<c;++r)if(B.c.B(r+t,2)===0)this.h(a+r,s,e)},
O(a,b,c,d,e,f){var t,s,r,q,p,o
for(t=0;t<d;++t)for(s=b+t,r=(s&7)*8,q=0;q<c;++q){p=a+q
o=r+(p&7)
if(!(o<64))return A.b(B.e,o)
if(B.e[o]<f)this.h(p,s,e)}}}
A.co.prototype={
u(a,b){return B.a.i(148+this.b+(a-b)*0.78)},
Z(a,b,c){return B.a.i(41+this.c+(a+b)*0.54-c)},
H(a,b){return this.Z(a,b,0)},
aY(){var t,s,r,q,p,o=this,n=o.a
n.l(0,32,320,208,4)
for(t=32;t<240;++t)for(s=t*19349663,r=0;r<320;++r)if(B.c.B((r*73856093^s)>>>0,503)===0)n.h(r,t,5)
o.b+=4
o.c+=6
n=u.t
q=A.e([o.u(0,0),o.u(192,0),o.u(192,160),o.u(0,160)],n)
p=A.e([o.H(0,0),o.H(192,0),o.H(192,160),o.H(0,160)],n)
o.b-=4
o.c-=6
o.bQ(q,p,5,10)},
b_(a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=u.t,a=A.e([c.u(0,0),c.u(192,0),c.u(192,160),c.u(0,160)],b),a0=A.e([c.H(0,0),c.H(192,0),c.H(192,160),c.H(0,160)],b),a1=B.b.N(a,B.m),a2=B.b.N(a,B.n),a3=B.b.N(a0,B.m),a4=B.b.N(a0,B.n),a5=a6.b
for(b=c.a,t=a5*0.0001,s=a5*0.0007,r=a5+13,q=a3;q<=a4;++q)for(p=(q&7)*8,o=a1;o<=a2;++o){n=(o-(148+c.b))/0.78
m=(q-(41+c.c))/0.54
l=(n+m)/2
k=(m-n)/2
if(l<0||k<0||l>=192||k>=160)continue
j=Math.sin(l*0.07+k*0.05+t)
i=Math.sin(l*0.031-k*0.089+s)
h=Math.min(Math.min(l,192-l),Math.min(k,160-k))+(j*1.8+i*2.2)
if(h<13){g=B.c.V(B.a.i(h/13*64+(B.c.B(c.aA(B.a.p(l/6),B.a.p(k/6),r),17)-8)),0,64)
j=p+(o&7)
if(!(j<64))return A.b(B.e,j)
if(B.e[j]>=g)continue}j=p+(o&7)
if(!(j<64))return A.b(B.e,j)
f=B.e[j]
e=B.c.B(c.aA(B.a.p(l/20),B.a.p(k/20),a5),4)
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
if(B.c.B(c.aA(B.a.p(l),B.a.p(k),t),97)===0){b.h(o,q,6)
b.h(o+1,s,6)}}},
aZ(a){var t,s,r,q,p,o,n,m,l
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
r.A(o,n,l,1)
r.A(m-1,m+1,l-1,2)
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
b9(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
u.R.a(b)
t=A.e([],u.D)
for(s=a.d,r=a.c,q=r-1,p=s-1,o=0;o<s;++o)for(n=o!==0,m=o===p,l=0;l<r;++l){k=a.K(l,o)
if(k===B.d)continue
j=(l+o+1)*8
if(k===B.k){if(l===0||!n||l===q||m)continue
B.b.j(t,new A.K(j,0,l,new A.cp(g,l,o)))}else if(k===B.f)B.b.j(t,new A.K(j,0,l,new A.cq(g,l,o)))
else if(k===B.l)B.b.j(t,new A.K(j,1,l,new A.cr(g,l,o)))}for(s=b.length,i=0;i<b.length;b.length===s||(0,A.x)(b),++i){h=b[i]
r=h.b
q=r.a
B.b.j(t,new A.K(q+r.b,2,q,new A.cs(g,h)))}B.b.an(t,new A.ct())
for(s=t.length,i=0;i<t.length;t.length===s||(0,A.x)(t),++i)t[i].d.$0()
if(c)for(s=b.length,i=0;i<b.length;b.length===s||(0,A.x)(b),++i){h=b[i]
if(!h.e)continue
g.bZ(h)
g.bO(h)}},
bP(a,b){return this.b9(a,b,!0)},
c_(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=a0.b,a=c.u(b.a,b.b)
b=a0.b
t=c.H(b.a,b.b)
if(!a0.e){c.bY(a0,a,t)
return}b=a0.a===0
s=b?$.e7:$.e8
r=b?12:14
q=a0.c
p=q.a
q=q.b
o=new A.c(p-q,(p+q)*0.6923076923076923).P()
c.af(a,t+2,11)
n=a0.x&&Math.sin(a0.r)>0.35?-1:0
if(a0.x)m=Math.sin(a0.r)>0?1:-1
else m=0
q=t-3
c.be(a-4+m,q,r)
c.be(a+1-m,q,r)
p=o.a
c.aX(c.bX(a0.c),a,q+n,1,p<-0.15,s)
q=o.b
l=new A.c(-q,p)
k=t-9
j=new A.c(a,k)
i=j.t(0,o.E(0,6))
h=j.t(0,o.E(0,11.5))
r=b?12:14
c.aC(j.T(0,new A.c(0,1)),i,0)
c.aC(j.t(0,new A.c(1,-1)),i.t(0,new A.c(1,0)),r)
c.aC(j.t(0,o.E(0,3.4)),h,0)
c.aB(j,o,l,4,6.4,1)
c.aB(j,o,l,6.2,9.2,2)
c.aB(j,o,l,9,11.5,3)
g=j.t(0,o.E(0,11.2)).t(0,l)
b=c.a
b.h(B.a.i(g.a),B.a.i(g.b),4)
f=j.t(0,o.E(0,6)).t(0,l)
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
bX(a){var t=a.b
if(t>0.4)return $.dL()
if(t<-0.4)return $.dN()
return $.dM()},
be(a,b,c){var t=this.a
t.l(a,b,3,4,0)
t.l(a+1,b,1,3,c)},
aB(a,b,c,d,e,f){var t=a.t(0,b.E(0,d)).t(0,c),s=a.t(0,b.E(0,e)).t(0,c)
this.a.F(B.a.i(t.a),B.a.i(t.b),B.a.i(s.a),B.a.i(s.b),f)},
bO(a){var t,s,r=a.b,q=this.u(r.a,r.b)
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
bZ(a){var t,s,r,q,p=a.b,o=this.u(p.a,p.b)
p=a.b
t=this.H(p.a,p.b)-18
if(t<32)return
s=B.c.V(B.a.i(a.gbs()*7),0,7)
if(s<=0)return
r=a.a===0?12:14
p=this.a
q=o-3
p.l(q,t+1,7,1,1)
p.l(q,t,s,1,a.d<=0?r:10)
if(a.d<=0)p.h(o+3,t,4)},
af(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i=c/2|0
for(t=-i,s=i*i,r=this.a,q=-1;q<=1;++q)for(p=b+q+1,o=(p&7)*8,n=q*q,m=t;m<=i;++m){if(m*m/s+n>1)continue
l=a+m+2
k=o+(l&7)
if(!(k<64))return A.b(B.e,k)
j=B.e[k]
if(j<18)r.h(l,p,1)
else if(j<30)r.h(l,p,2)}},
bY(a,b,c){var t,s,r,q,p,o,n,m
this.af(b,c+2,11)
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
if(B.c.B(m+c+p,3)!==0)continue
t.h(m,q,14)}},
bI(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
for(t=a.r,s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.x)(t),++q){p=t[q]
o=p.a
n=o.a
o=o.b
m=B.a.i(148+this.b+(n-o)*0.78)
l=B.a.i(41+this.c+(n+o)*0.54)
o=p.b
n=o.a
o=o.b
k=new A.c(n-o,(n+o)*0.6923076923076923).P()
for(o=k.a,n=k.b,j=1;j<=6;++j){i=B.a.i(m-o*j)
h=B.a.i(l-n*j)
r.l(i,h,2,2,j<=3?10:4)}r.l(m-1,l-1,3,3,4)}},
bK(a){var t,s,r,q,p,o,n,m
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
cu(a){var t,s,r,q,p,o,n,m,l,k,j=this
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
k=A.aN(r,m.b,l.b)
r=m.b
r=j.u(r.a,r.b)
q=m.b
q=j.H(q.a,q.b)
p=l.b
p=j.u(p.a,p.b)
o=l.b
o=j.H(o.a,o.b)
t.F(r,q,p,o,k?7:14)},
aX(a,b,c,d,e,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
u.u.a(a0)
t=a.a
s=B.c.i(t*d)
r=a.b
q=B.c.i(r*d)
p=b-B.c.a_(s,2)
o=c-q
for(n=this.a,m=a0==null,--t,l=s-1,--r,k=0;k<q;++k){j=B.c.V(B.a.p(k/d),0,r)
for(i=o+k,h=0;h<s;++h){g=a.cr(B.c.V(B.a.p(h/d),0,t),j)
if(g===255)continue
f=m?g:a0[g&15]
n.h(p+(e?l-h:h),i,f)}}},
aW(a,b,c,d){return this.aX(a,b,c,d,!1,null)},
aC(a,b,c){this.a.F(B.a.i(a.a),B.a.i(a.b),B.a.i(b.a),B.a.i(b.b),c)},
aA(a,b,c){var t=a*374761393^b*668265263^c*1442695041
t=((t^t>>>13)>>>0)*1274126177
return(t^t>>>16)&2147483647},
bQ(a,b,c,d){var t,s,r,q,p,o,n,m,l,k=u.L
k.a(a)
k.a(b)
t=B.b.N(a,B.m)
s=B.b.N(a,B.n)
r=B.b.N(b,B.m)
q=B.b.N(b,B.n)
for(k=this.a,p=r;p<=q;++p)for(o=(p&7)*8,n=p+0.5,m=t;m<=s;++m){if(!this.bh(m+0.5,n,a,b))continue
l=o+(m&7)
if(!(l<64))return A.b(B.e,l)
if(B.e[l]<d)k.h(m,p,c)}},
a6(a,b,c,d,e,f,g,h,a0,a1){var t,s,r,q,p,o=u.t,n=A.e([a,c,e,g],o),m=A.e([b,d,f,h],o),l=B.b.N(n,B.m),k=B.b.N(n,B.n),j=B.b.N(m,B.m),i=B.b.N(m,B.n)
for(o=this.a,t=j;t<=i;++t)for(s=(t&7)*8,r=t+0.5,q=l;q<=k;++q){if(!this.bh(q+0.5,r,n,m))continue
p=s+(q&7)
if(!(p<64))return A.b(B.e,p)
if(B.e[p]<a1)o.h(q,t,a0)}},
bh(a,b,c,d){var t,s,r,q,p,o,n,m,l=u.L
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
ae(a,b,c,d,e,f){var t=this,s=e*f
t.a.F(t.u(a,b),t.Z(a,b,s),t.u(c,d),t.Z(c,d,s),1)}}
A.cp.prototype={
$0(){var t,s,r,q,p,o=this.a,n=this.b,m=this.c,l=n*8,k=m*8,j=l+8,i=k+8,h=n*7+m*13&3,g=18+(h-1)*1.1,f=o.u(l,k),e=o.H(l,k),d=o.u(j,k),c=o.H(j,k),b=o.u(j,i),a=o.H(j,i),a0=o.u(l,i),a1=o.H(l,i),a2=o.u(l,k),a3=o.Z(l,k,g),a4=o.u(j,k),a5=o.Z(j,k,g),a6=o.u(j,i),a7=o.Z(j,i,g),a8=o.u(l,i),a9=o.Z(l,i,g)
o.a6(a0+3,a1+4,b+3,a+4,d+5,c+6,f+5,e+6,1,10)
o.a6(a0+5,a1+6,b+5,a+6,d+7,c+8,f+7,e+8,1,4)
t=o.a
s=u.t
t.aJ(A.e([a0,b,a6,a8],s),A.e([a1,a,a7,a9],s),3)
o.a6(a0,a1,b,a,a6,a7,a8,a9,2,12)
t.aJ(A.e([b,d,a4,a6],s),A.e([a,c,a5,a7],s),2)
o.a6(b,a,d,c,a4,a5,a6,a7,11,10)
t.aJ(A.e([a2,a4,a6,a8],s),A.e([a3,a5,a7,a9],s),3)
o.a6(a2,a3,a4,a5,a6,a7,a8,a9,4,10)
o.ae(l,i,j,i,g,0.34)
o.ae(l,i,j,i,g,0.68)
o.ae(j,i,j,k,g,0.34)
o.ae(j,i,j,k,g,0.68)
if(h===0){h=l+5
t.h(o.u(h,i),o.Z(h,i,g*0.52),4)}if((n*3+m*5&7)===0){r=(l+j)/2
q=o.u(r,i)
p=o.Z(r,i,g*0.62)
o=q-1
t.l(o,p-1,3,2,0)
t.A(o,q+1,p-2,4)}if((n+m*2&3)===1)t.h(a0+1,a1-1,7)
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
A.cq.prototype={
$0(){var t,s=this.a,r=this.b,q=this.c,p=r*8+4,o=q*8+4,n=s.u(p,o),m=s.H(p,o),l=$.dK(),k=B.c.B(r*7+q*13&2147483647,3)
s.af(n,m+2,13)
t=m+1
s.aW(l[k],n,t,1)
if((r*5+q*3&1)===0){s=s.a
s.h(n-5,t,7)
s.h(n+5,t,6)}return null},
$S:0}
A.cr.prototype={
$0(){var t=this.a,s=this.b*8+4,r=this.c*8+4,q=t.u(s,r),p=t.H(s,r)
t.af(q,p+2,15)
t.aW($.dO(),q,p,1)
return null},
$S:0}
A.cs.prototype={
$0(){return this.a.c_(this.b)},
$S:0}
A.ct.prototype={
$2(a,b){var t,s,r=u.B
r.a(a)
r.a(b)
t=B.a.U(a.a,b.a)
if(t!==0)return t
s=B.c.U(a.b,b.b)
if(s!==0)return s
return B.a.U(a.c,b.c)},
$S:13}
A.K.prototype={}
A.cJ.prototype={
cH(a,b){var t,s,r,q,p=this,o=p.a.c
B.b0.cv(o,0,o.length,4)
t=a.f
switch(a.c.a){case 0:p.bk(a,b)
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
o.aY()
s=t.d
s===$&&A.o()
o.b_(s)
o.aZ(t.d)
o.bP(t.d,t.f)
o.bI(t)
o.bK(t)
p.b0(a,t)
p.b2(a,t,b)}else{o=t.ay
if(o>0.2){o=Math.sin(b*91)
s=t.ay
r=B.a.i(o*s)
o=s}else r=0
q=o>0.2?B.a.i(Math.cos(b*73)*t.ay):0
p.b3()
o=t.d
o===$&&A.o()
p.b7(o,r,q)
p.bM(t.d,t.f,r,q)
p.cg(t,r,q)
p.ci(t,r,q)
p.b0(a,t)
p.b2(a,t,b)}else p.bk(a,b)
break}if(a.w)p.cd(a,b)},
b3(){var t,s,r,q
for(t=this.a,s=32;s<240;++s)for(r=s*19349663,q=0;q<320;++q)if(B.c.B((q*73856093^r)>>>0,503)===0)t.h(q,s,5)
t.O(70,64,192,160,1,12)
t.O(67,60,192,160,1,5)},
b2(a,b,c){var t,s,r,q,p,o,n,m,l,k,j=this,i="BLUE WINS",h="RED WINS",g="MATCH OVER"
if(b.x===B.z&&a.c===B.v){t=j.a
t.O(0,96,320,56,4,52)
s=b.e
s===$&&A.o()
j.a2("ROUND "+(s+1),104,0,3)
r=b.y<0.55
s=r?"FIGHT!":"READY"
q=r?14:7
p=B.c.a_(t.a-A.a7(s,2,1),2)
A.u(t,s,p+1,135,0,2,1)
A.u(t,s,p,134,q,2,1)
if(r)t.A(128,192,144,14)}if(b.x===B.A&&a.c!==B.w&&b.y<1.6500000000000001){t=j.a
t.O(0,32,320,208,4,56)
j.aG(88,92,144,64)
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
A.O(t,b.as==null?"NEXT ROUND":g,145,2,1)}if(a.c===B.J){t=j.a
t.O(0,0,320,240,4,56)
j.aG(88,92,144,64)
j.a2("PAUSED",100,0,3)
A.O(t,"ESC RESUMES",132,2,1)
A.O(t,"R RESTARTS",142,2,1)}if(a.c===B.w){t=j.a
t.O(0,0,320,240,4,56)
j.aG(64,72,192,96)
A.O(t,g,82,2,1)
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
A.O(t,"ENTER REMATCH",150,B.c.B(B.a.p(c*2),2)===0?14:7,2)}},
b7(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=64+b,f=56+c,e=this.a
e.l(g-3,f-3,198,166,8)
t=a.b
for(s=t*83492791,r=0;r<160;++r)for(q=r+f,p=(q&7)*8,o=r*19349663,n=0;n<192;++n){m=n+g
l=p+(m&7)
if(!(l<64))return A.b(B.e,l)
k=B.e[l]
j=k<14?9:8
if(k<4)j=7
e.h(m,q,B.c.B((n*73856093^o^s)>>>0,211)===0?10:j)}for(s=t*1442695041,r=1;r<160;++r)for(q=r*668265263,p=r+f,o=p-1,n=0;n<192;++n)if(B.c.B((n*374761393^q^s)>>>0,113)===0){m=n+g
e.h(m,p,6)
e.h(m+1,o,6)}e.a9(g-1,f-1,194,162,1)
e.A(g,g+192-1,f+160-1,1)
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
e.A(p,o,m,1)
e.A(n-3,n+3,r,2)
e.A(p,o,r+1,3)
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
b5(a,b,c,a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
u.R.a(b)
t=A.e([],u.V)
for(s=a.d,r=a.c,q=r-1,p=s-1,o=0;o<s;o=n)for(n=o+1,m=n*8,l=o*8,k=o!==0,j=o===p,i=0;i<r;++i){h=a.K(i,o)
if(h===B.k){g=i===0||!k||i===q||j
B.b.j(t,new A.J(l+(g?5:6),0,i,new A.cK(d,g,a,i,o,c,a0)))}else if(h===B.f)B.b.j(t,new A.J(m,0,i,new A.cL(d,a,i,o,c,a0)))
else if(h===B.l)B.b.j(t,new A.J(m,1,i,new A.cM(d,i,o,c,a0)))}for(s=b.length,f=0;f<b.length;b.length===s||(0,A.x)(b),++f){e=b[f]
r=e.b
B.b.j(t,new A.J(r.b+2,2,r.a,new A.cN(d,e,c,a0)))}B.b.an(t,new A.cO())
for(s=t.length,f=0;f<t.length;t.length===s||(0,A.x)(t),++f)t[f].d.$0()
if(a1)for(s=b.length,f=0;f<b.length;b.length===s||(0,A.x)(b),++f){e=b[f]
if(e.e)d.bL(e,c,a0)}},
bM(a,b,c,d){return this.b5(a,b,c,d,!0)},
bd(a,b,c){if(c<0||b>=a.c||c>=a.d)return!1
return a.K(b,c)===B.k},
bN(a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=a1.b,a=64+B.a.i(b.a)+a2,a0=56+B.a.i(b.b)+a3
if(!a1.e){c.bJ(a1,a,a0)
return}b=a1.a===0
t=b?$.e7:$.e8
s=b?12:14
c.b6(a,a0+2,11)
r=a1.x&&Math.sin(a1.r)>0.35?-1:0
if(a1.x)q=Math.sin(a1.r)>0?1:-1
else q=0
p=a-4
o=a0-3
c.b1(p+q,o,s)
n=a+1
c.b1(n-q,o,s)
o=a1.c
m=c.a
m.bp(c.bF(o),p,a0-13+r,o.a<-0.3,t)
l=a1.c
k=new A.c(-l.b,l.a)
o=a0-9
j=new A.c(a,o)
i=j.t(0,l.E(0,6))
h=j.t(0,l.E(0,11.5))
s=b?12:14
b=a0-10
c.az(new A.c(a,b),i,0)
c.az(new A.c(n,b),i.t(0,new A.c(1,0)),s)
c.az(j.t(0,l.E(0,3.4)),h,0)
c.aw(j,l,k,4,6.4,1)
c.aw(j,l,k,6.2,9.2,2)
c.aw(j,l,k,9,11.5,3)
g=j.t(0,l.E(0,11.2)).t(0,k)
m.h(B.a.i(g.a),B.a.i(g.b),4)
f=j.t(0,l.E(0,6)).t(0,k)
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
bF(a){var t=a.b
if(t>0.4)return $.dL()
if(t<-0.4)return $.dN()
return $.dM()},
b1(a,b,c){var t=this.a
t.l(a,b,3,4,0)
t.l(a+1,b,1,3,c)},
az(a,b,c){this.a.F(B.a.i(a.a),B.a.i(a.b),B.a.i(b.a),B.a.i(b.b),c)},
aw(a,b,c,d,e,f){var t=a.t(0,b.E(0,d)).t(0,c),s=a.t(0,b.E(0,e)).t(0,c)
this.a.F(B.a.i(t.a),B.a.i(t.b),B.a.i(s.a),B.a.i(s.b),f)},
bL(a,b,c){var t,s,r,q=a.b,p=64+B.a.i(q.a)+b,o=56+B.a.i(q.b)+c-17
if(o<32)return
t=B.c.V(B.a.i(a.gbs()*7),0,7)
if(t<=0)return
s=a.a===0?12:14
q=this.a
r=p-3
q.l(r,o+1,7,1,1)
q.l(r,o,t,1,a.d<=0?s:10)
if(a.d<=0)q.h(p+3,o,4)},
b6(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i=c/2|0
for(t=-i,s=i*i,r=this.a,q=-1;q<=1;++q)for(p=b+q+1,o=(p&7)*8,n=q*q,m=t;m<=i;++m){if(m*m/s+n>1)continue
l=a+m+2
k=o+(l&7)
if(!(k<64))return A.b(B.e,k)
j=B.e[k]
if(j<18)r.h(l,p,1)
else if(j<30)r.h(l,p,2)}},
bJ(a,b,c){var t,s,r,q,p,o,n,m
this.b6(b,c+2,11)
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
if(B.c.B(m+c+p,3)!==0)continue
t.h(m,q,14)}},
cg(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h
for(t=a.r,s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.x)(t),++q){p=t[q]
o=p.b.P()
n=p.a
m=64+B.a.i(n.a)+b
l=56+B.a.i(n.b)+c
for(n=o.a,k=o.b,j=1;j<=6;++j){i=B.a.i(m-n*j)
h=B.a.i(l-k*j)
r.l(i,h,2,2,j<=3?10:4)}r.l(m-1,l-1,3,3,4)}},
ci(a,b,c){var t,s,r,q,p,o,n
for(t=a.w,s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.x)(t),++q){p=t[q]
o=p.c
if(o<=0)continue
if(o/p.d<0.3){o=p.a
o=(B.a.i(o.a)+B.a.i(o.b)&1)===0}else o=!1
if(o)continue
o=p.a
n=p.r
r.l(64+B.a.i(o.a)+b,56+B.a.i(o.b)+c,n,n,p.e)}},
b0(a,b){var t,s,r,q,p,o,n,m=this.a
m.l(0,0,320,32,5)
m.A(0,319,31,1)
A.u(m,"P1",6,5,12,2,1)
for(t=b.c,s=0;s<3;++s){if(0>=t.length)return A.b(t,0)
this.b4(31+s*10,7,12,t[0]>s)}A.u(m,"P2",314-A.a7("P2",2,1),5,14,2,1)
for(s=0;s<3;++s){if(1>=t.length)return A.b(t,1)
this.b4(264+s*10,7,14,t[1]>s)}t=b.e
t===$&&A.o()
r="R"+(t+1)
t=b.gaO()
q=""+B.c.a_(t,60)+":"+B.i.aN(B.c.k(B.c.B(t,60)),2,"0")
p=B.c.a_(320-(A.a7(r,2,1)+5+A.a7(q,2,1)),2)
A.u(m,r,p,5,0,2,1)
t=A.a7(r,2,1)
o=b.gaO()<=10?14:0
A.u(m,q,p+t+5,5,o,2,1)
n=a.d===B.p?"CPU":"2P"
t=b.d
t===$&&A.o()
A.O(m,n+"  SEED "+B.i.aN(B.c.k(B.c.B(t.a,1e5)),5,"0"),20,2,1)},
b4(a,b,c,d){var t=this.a,s=a+2
if(d){t.l(a,b,5,5,c)
t.h(s,b,4)
t.h(s,b+4,1)}else{t.a9(a,b,5,5,2)
t.h(s,b+2,5)}},
bk(a,b){var t,s,r,q=this,p=a.e,o=u.W,n=a.b
if(p===B.j){n===$&&A.o()
p=n.r
t=new A.R(0,p,B.o)
s=n.w
r=new A.R(1,s,B.t)
t.c=s.T(0,p).P()
r.c=p.T(0,s).P()
s=q.b
s===$&&A.o()
o=u.R.a(A.e([t,r],o))
s.c=s.b=0
s.aY()
s.b_(n)
s.aZ(n)
s.b9(n,o,!1)
q.b8(a,b)}else{n===$&&A.o()
q.b3()
q.b7(n,0,0)
p=n.r
t=new A.R(0,p,B.o)
s=n.w
r=new A.R(1,s,B.t)
t.c=s.T(0,p).P()
r.c=p.T(0,s).P()
q.b5(n,A.e([t,r],o),0,0,!1)
q.b8(a,b)}},
b8(a,b){var t,s,r,q=this,p="SNIPER",o=q.a
o.O(0,0,320,240,4,56)
q.bg(32,36,256,168,1)
t=B.c.a_(320-A.a7(p,5,1),2)
A.u(o,p,t+3,53,1,5,1)
A.u(o,p,t,50,14,5,1)
A.O(o,"COVER FIRE",86,2,2)
o.A(80,240,104,1)
q.bf("1  TWO PLAYERS",114,a.d===B.u)
q.bf("2  VS CPU",132,a.d===B.p)
A.O(o,"ENTER  START",152,B.c.B(B.a.p(b*2),2)===0?14:7,2)
A.O(o,"R  NEW MAP    M  "+(a.x?"SOUND OFF":"SOUND ON"),172,2,1)
A.O(o,"P1 ARROWS+Z   P2 WASD+SPACE   V VIEW",182,2,1)
s=a.a
s===$&&A.o()
s=B.i.aN(B.c.k(B.c.B(s,1e5)),5,"0")
r=a.e===B.j?"ISO":"3Q"
A.O(o,"SEED "+s+"  "+r,192,2,1)},
bf(a,b,c){var t=this.a
if(c){A.u(t,">",78,b,15,2,1)
A.u(t,a,94,b,7,2,1)}else A.u(t,a,94,b,2,2,1)},
bg(a,b,c,d,e){var t,s,r,q,p=this.a
p.O(a+6,b+8,c,d,1,8)
p.O(a+3,b+4,c,d,1,4)
p.l(a,b,c,d,5)
p.a9(a,b,c,d,e)
t=a+1
s=a+c
r=b+1
p.A(t,s-2,r,4)
q=b+d
p.Y(t,r,q-2,4)
p.h(a,b,10);--s
p.h(s,b,10);--q
p.h(a,q,10)
p.h(s,q,10)},
aG(a,b,c,d){return this.bg(a,b,c,d,1)},
a2(a,b,c,d){var t=B.c.a_(320-A.a7(a,d,1),2),s=this.a
A.u(s,a,t+1,b+1,1,d,1)
A.u(s,a,t,b,c,d,1)},
cd(a,b){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=a.f
if(h==null){t=i.a
t.l(8,40,150,22,5)
t.a9(8,40,150,22,1)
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
t.cu(h)}else{for(t=i.a,p=8;p<192;p+=8)t.Y(64+p,56,215,2)
for(o=8;o<160;o+=8)t.A(64,255,56+o,2)
s=h.d
s===$&&A.o()
n=A.aN(s,r.b,q.b)
s=r.b
m=B.a.i(s.a)
s=B.a.i(s.b)
l=q.b
k=B.a.i(l.a)
l=B.a.i(l.b)
j=n?7:14
t.F(64+m,56+s,64+k,56+l,j)}t=i.a
t.l(0,32,180,40,5)
t.a9(0,32,180,40,1)
A.u(t,"DBG "+i.ca(h.x),3,35,7,1,1)
s=h.d
s===$&&A.o()
A.u(t,"SEED "+s.a,3,41,7,1,1)
s=r.b
A.u(t,"P1 "+B.a.i(s.a)+","+B.a.i(s.b)+" RL"+B.a.aa(r.d,1),3,47,12,1,1)
s=q.b
A.u(t,"P2 "+B.a.i(s.a)+","+B.a.i(s.b)+" RL"+B.a.aa(q.d,1),3,53,14,1,1)
s=B.a.aa(b,1)
m=a.e===B.j?"ISO":"3Q"
A.u(t,"T "+s+"  "+m,3,59,2,1,1)},
ca(a){switch(a.a){case 0:return"INTRO"
case 1:return"PLAY"
case 2:return"ROUND END"
case 3:return"MATCH END"}}}
A.cK.prototype={
$0(){var t,s,r,q,p,o=this,n=o.a,m=o.d,l=o.e,k=o.f,j=o.r,i=m*8,h=l*8
if(o.b){t=64+i+k
s=56+h+j
n=n.a
n.ai(t,s+6,8,2,1)
m=s-6
n.l(t,m,8,3,2)
n.O(t,m,8,3,3,20)
l=t+7
n.A(t,l,m,4)
m=s-3
n.A(t,l,m,1)
n.l(t,m,8,11,2)
n.O(t,m,8,11,3,16)
k=s+7
n.Y(t,m,k,1)
n.Y(l,m,k,1)
n.A(t,l,s+1,1)
n.A(t,l,k,1)
n.Y(t+3,s-1,s,1)
n.Y(t+6,s+3,s+4,1)}else{r=o.c
t=64+i+k
s=56+h+j
q=n.bd(r,m,l-1)
p=r.b
k=!n.bd(r,m,l+1)
if(k)n.a.ai(t,s+6,8,2,1)
if(!q){j=n.a
i=s-16
j.l(t,i,8,6,2)
j.O(t,i,8,6,3,22)
h=t+7
j.A(t,h,i,4)
if((m*7+l*5+p&3)===0){j.h(t+2,i,1)
j.h(t+3,i,1)}j.A(t,h,s-10,1)}n=n.a
j=s-10
n.l(t,j,8,18,2)
n.O(t,j,8,18,3,18)
i=s+7
n.Y(t,j,i,1)
h=t+7
n.Y(h,j,i,1)
n.A(t,h,s-4,1)
n.A(t,h,s+2,1)
n.A(t,h,i,1)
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
A.cL.prototype={
$0(){var t=this,s=t.c,r=t.d,q=64+s*8+t.e,p=56+r*8+t.f,o=t.b.b,n=$.dK(),m=B.c.B(s*7+r*13+o&2147483647,3),l=t.a.a,k=p+5
l.ai(q+1,k,8,3,1)
l.bo(n[m],q-1,p-1)
if((s*5+r*3+o&7)===0){l.h(q+3,k,7)
l.h(q+4,k,8)}return null},
$S:0}
A.cM.prototype={
$0(){var t=this,s=64+t.b*8+t.d-3,r=56+(t.c+1)*8+t.e-19,q=t.a.a
q.ai(s+4,r+16,7,3,1)
q.bo($.dO(),s,r)
return null},
$S:0}
A.cN.prototype={
$0(){var t=this
return t.a.bN(t.b,t.c,t.d)},
$S:0}
A.cO.prototype={
$2(a,b){var t,s,r=u.r
r.a(a)
r.a(b)
t=B.a.U(a.a,b.a)
if(t!==0)return t
s=B.c.U(a.b,b.b)
if(s!==0)return s
return B.a.U(a.c,b.c)},
$S:14}
A.J.prototype={}
A.c_.prototype={
cr(a,b){var t,s,r=this
if(a<0||b<0||a>=r.a||b>=r.b)return 255
t=r.c
s=b*r.a+a
if(!(s>=0&&s<t.length))return A.b(t,s)
return t[s]}}
A.bZ.prototype={
bA(){var t,s,r,q,p,o=this,n=A.e6()
if(n.q(0,"cpu")==="1")o.f.d=B.p
if(n.q(0,"debug")==="1")o.f.w=!0
if(n.q(0,"mute")==="1")o.f.x=!0
t=n.q(0,"view")
if(t==null)t=""
if(t==="3q"||t==="oblique"||n.q(0,"iso")==="0")o.f.e=B.G
else if(t==="iso"||t==="isometric"||n.q(0,"iso")==="1")o.f.e=B.j
if(n.q(0,"autostart")==="1"){s=o.f
s.ab()
r=n.q(0,"warp")
q=A.dq(r==null?"":r,null)
for(r=(q==null?0:q)*60,p=0;p<r;++p)s.bx(0.016666666666666666,B.x)
s.bv()}o.bl()},
bl(){A.W(A.m(v.G.window).requestAnimationFrame(A.bw(this.gc4())))},
c5(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=A.d6(a1)/1000,a0=b.w
b.w=a
t=a0==null?0:a-a0
if(t<0||t>0.25)t=0
b.r+=t
b.x+=t
s=b.d
r=s.aU("ArrowUp","ArrowDown","ArrowLeft","ArrowRight")
q=s.a
p=q.C(0,"KeyZ")||q.C(0,"KeyX")
o=s.aU("KeyW","KeyS","KeyA","KeyD")
q=q.C(0,"Space")
s=s.b
n=s.C(0,"Enter")||s.C(0,"NumpadEnter")||s.C(0,"KeyZ")||s.C(0,"Space")
m=s.C(0,"Digit1")
l=s.C(0,"Digit2")
k=s.C(0,"Escape")||s.C(0,"KeyP")
j=s.C(0,"F1")
i=s.C(0,"KeyM")
h=s.C(0,"KeyR")
g=s.C(0,"KeyV")
s.L(0)
s=b.y
n=s.e||n
m=s.f||m
l=s.r||l
k=s.w||k
j=s.x||j
i=s.y||i
h=s.z||h
f=new A.aX(r,p,o,q,n,m,l,k,j,i,h,s.Q||g)
b.y=B.x
s=b.f
e=0
d=!0
for(;;){if(!(b.r>=0.016666666666666666&&e<5))break
s.bx(0.016666666666666666,d?f:new A.aX(r,p,o,q,!1,!1,!1,!1,!1,!1,!1,!1))
b.r-=0.016666666666666666;++e
d=!1}if(e===5)b.r=0
if(e===0)b.y=f
for(r=s.bv(),q=r.length,p=b.e,c=0;c<r.length;r.length===q||(0,A.x)(r),++c)p.cE(r[c],s.x)
r=b.c
r.cH(s,b.x)
b.b.cF(r.a)
b.bl()},
bW(){var t=v.G
A.m(t.window).addEventListener("keydown",A.bw(new A.cQ(this)))
A.m(t.document).addEventListener("pointerdown",A.bw(new A.cR(this)))}}
A.cQ.prototype={
$1(a){A.m(a)
this.a.e.bw()},
$S:4}
A.cR.prototype={
$1(a){A.m(a)
this.a.e.bw()},
$S:4}
A.cm.prototype={
bw(){var t,s
try{t=this.a
if(t==null)t=this.a=A.m(new v.G.AudioContext())
A.m(t.resume())}catch(s){this.a=null}},
cE(a,b){var t=this,s="sawtooth",r="square",q="triangle"
if(b||t.a==null)return
if(a instanceof A.bh){t.a7(240,0.13,0.055,52,s)
t.a7(90,0.08,0.035,45,r)}else if(a instanceof A.bc)t.cm(880,0.045,0.016,1320)
else if(a instanceof A.aQ)t.a7(150,0.045,0.02,70,r)
else if(a instanceof A.bi){t.a7(520,0.28,0.06,70,s)
t.a7(130,0.16,0.04,40,r)}else if(a instanceof A.bf){t.aH(330,0.07,0.03)
t.a3(440,0.1,0.11,0.03)}else if(a instanceof A.be)if(a.b==null){t.cn(220,0.16,0.035,q)
t.co(180,0.16,0.16,0.035,q)}else{t.aH(392,0.09,0.03)
t.a3(523,0.09,0.1,0.03)
t.a3(659,0.14,0.2,0.03)}else if(a instanceof A.b5){t.aH(392,0.1,0.035)
t.a3(523,0.1,0.12,0.035)
t.a3(659,0.1,0.24,0.035)
t.a3(784,0.28,0.36,0.035)}},
a4(a,b,c,d,e,f){var t,s,r,q,p=this.a
if(p==null)return
t=A.d6(p.currentTime)+c
s=A.m(p.createOscillator())
r=A.m(p.createGain())
s.type=f
A.m(A.m(s.frequency).setValueAtTime(a,t))
if(e!=null&&e>0)A.m(A.m(s.frequency).exponentialRampToValueAtTime(e,t+b))
A.m(A.m(r.gain).setValueAtTime(0.0001,t))
A.m(A.m(r.gain).exponentialRampToValueAtTime(d,t+0.005))
q=t+b
A.m(A.m(r.gain).exponentialRampToValueAtTime(0.0001,q))
A.c8(s.connect(r))
A.c8(r.connect(A.m(p.destination)))
s.start(t)
s.stop(q+0.03)},
a7(a,b,c,d,e){return this.a4(a,b,0,c,d,e)},
cm(a,b,c,d){return this.a4(a,b,0,c,d,"square")},
aH(a,b,c){return this.a4(a,b,0,c,null,"square")},
a3(a,b,c,d){return this.a4(a,b,c,d,null,"square")},
cn(a,b,c,d){return this.a4(a,b,0,c,null,d)},
co(a,b,c,d,e){return this.a4(a,b,c,d,null,e)}}
A.cf.prototype={
bC(a){var t,s,r,q,p=this,o=p.a
o.width=320
o.height=240
o=p.b
o.imageSmoothingEnabled=!1
o=A.m(o.createImageData(320,240))
p.c!==$&&A.dI()
p.c=o
o=u.c.a(o.data)
p.d!==$&&A.dI()
p.d=o
o=new Uint8Array(256)
p.e!==$&&A.dI()
p.e=o
for(t=0;t<16;++t){s=$.eR()[t]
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
cF(a){var t,s,r,q,p,o,n,m,l,k=this,j=a.c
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
A.c4.prototype={
c7(a){var t
A.m(a)
t=A.an(a.code)
if(B.b4.C(0,t))a.preventDefault()
if(A.eq(a.repeat))return
this.a.j(0,t)
this.b.j(0,t)},
c9(a){this.a.cG(0,A.an(A.m(a).code))},
c3(a){A.m(a)
this.a.L(0)
this.b.L(0)},
aU(a,b,c,d){var t,s=this.a,r=s.C(0,c)?-1:0
if(s.C(0,d))++r
t=s.C(0,a)?-1:0
return new A.c(r,s.C(0,b)?t+1:t).P()}};(function aliases(){var t=J.a0.prototype
t.bB=t.k})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers.installStaticTearOff,r=hunkHelpers._instance_1u,q=hunkHelpers._static_1
t(J,"hh","ff",16)
s(A,"hY",2,null,["$1$2","$2"],["eL",function(a,b){return A.eL(a,b,u.H)}],5,0)
s(A,"hX",2,null,["$1$2","$2"],["eK",function(a,b){return A.eK(a,b,u.H)}],5,0)
r(A.bZ.prototype,"gc4","c5",15)
var p
r(p=A.c4.prototype,"gc6","c7",1)
r(p,"gc8","c9",1)
r(p,"gc2","c3",1)
q(A,"i_","bL",17)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.q,null)
r(A.q,[A.dk,J.bI,A.bg,J.aP,A.ch,A.i,A.cP,A.f,A.ac,A.B,A.ai,A.av,A.bl,A.a1,A.A,A.aA,A.cy,A.M,A.c5,A.c7,A.am,A.c6,A.ak,A.bm,A.aR,A.bD,A.d2,A.cW,A.cG,A.cY,A.cj,A.ae,A.bX,A.bk,A.cZ,A.cl,A.cd,A.a8,A.G,A.bE,A.ab,A.cB,A.Q,A.a2,A.aE,A.aG,A.R,A.c,A.aX,A.ck,A.co,A.K,A.cJ,A.J,A.c_,A.bZ,A.cm,A.cf,A.c4])
r(J.bI,[J.bK,J.aY,J.b0,J.b_,J.b1,J.ay,J.aa])
r(J.b0,[J.a0,J.k,A.aC,A.b8])
r(J.a0,[J.bV,J.ah,J.a_])
s(J.bJ,A.bg)
s(J.cv,J.k)
r(J.ay,[J.ax,J.aZ])
r(A.ch,[A.b3,A.cI,A.cX,A.ce,A.cS,A.at,A.c2,A.cT,A.bj,A.cg])
s(A.aI,A.i)
s(A.bC,A.aI)
r(A.f,[A.aV,A.aK])
s(A.az,A.aV)
r(A.az,[A.bd,A.b4])
r(A.av,[A.aT,A.aW])
r(A.a1,[A.aS,A.br])
s(A.aU,A.aS)
r(A.A,[A.bH,A.bA,A.bB,A.c1,A.db,A.dd,A.cC,A.cD,A.cE,A.cF,A.cQ,A.cR])
s(A.a9,A.bH)
r(A.c1,[A.c0,A.au])
s(A.V,A.aA)
s(A.b2,A.V)
r(A.bB,[A.dc,A.cA,A.cU,A.ct,A.cO])
r(A.b8,[A.bN,A.aD])
r(A.aD,[A.bn,A.bp])
s(A.bo,A.bn)
s(A.b6,A.bo)
s(A.bq,A.bp)
s(A.b7,A.bq)
r(A.b6,[A.bO,A.bP])
r(A.b7,[A.bQ,A.bR,A.bS,A.bT,A.bU,A.ad,A.b9])
s(A.bs,A.cX)
s(A.aj,A.br)
r(A.bA,[A.d4,A.d3,A.cp,A.cq,A.cr,A.cs,A.cK,A.cL,A.cM,A.cN])
s(A.bF,A.aR)
s(A.c3,A.bF)
s(A.cV,A.bD)
r(A.at,[A.bb,A.cn])
r(A.cW,[A.aw,A.bG,A.bz,A.ag,A.P,A.aB])
r(A.G,[A.bh,A.bc,A.aQ,A.bi,A.bf,A.be,A.b5])
t(A.aI,A.ai)
t(A.bn,A.i)
t(A.bo,A.B)
t(A.bp,A.i)
t(A.bq,A.B)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",n:"double",z:"num",l:"String",S:"bool",ae:"Null",h:"List",q:"Object",I:"Map",p:"JSObject"},mangledNames:{},types:["~()","~(p)","@()","S(a8)","ae(p)","0^(0^,0^)<z>","@(@)","@(@,l)","@(l)","~(q?,q?)","I<l,l>(I<l,l>,l)","S(Q)","a(a)","a(K,K)","a(J,J)","~(n)","a(@,@)","ab(a)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti")}
A.fX(v.typeUniverse,JSON.parse('{"bV":"a0","ah":"a0","a_":"a0","i7":"aC","bK":{"S":[],"j":[]},"aY":{"j":[]},"b0":{"p":[]},"a0":{"p":[]},"k":{"h":["1"],"p":[],"f":["1"]},"bJ":{"bg":[]},"cv":{"k":["1"],"h":["1"],"p":[],"f":["1"]},"aP":{"H":["1"]},"ay":{"n":[],"z":[],"T":["z"]},"ax":{"n":[],"a":[],"z":[],"T":["z"],"j":[]},"aZ":{"n":[],"z":[],"T":["z"],"j":[]},"aa":{"l":[],"T":["l"],"e2":[],"j":[]},"bC":{"i":["a"],"ai":["a"],"h":["a"],"f":["a"],"i.E":"a","ai.E":"a"},"aV":{"f":["1"]},"az":{"f":["1"]},"ac":{"H":["1"]},"aI":{"i":["1"],"ai":["1"],"h":["1"],"f":["1"]},"bd":{"az":["1"],"f":["1"]},"av":{"I":["1","2"]},"aT":{"av":["1","2"],"I":["1","2"]},"bl":{"H":["1"]},"aW":{"av":["1","2"],"I":["1","2"]},"aS":{"a1":["1"],"bY":["1"],"f":["1"]},"aU":{"aS":["1"],"a1":["1"],"bY":["1"],"f":["1"]},"bH":{"A":[],"U":[]},"a9":{"A":[],"U":[]},"A":{"U":[]},"bA":{"A":[],"U":[]},"bB":{"A":[],"U":[]},"c1":{"A":[],"U":[]},"c0":{"A":[],"U":[]},"au":{"A":[],"U":[]},"V":{"aA":["1","2"],"dl":["1","2"],"I":["1","2"]},"b2":{"V":["1","2"],"aA":["1","2"],"dl":["1","2"],"I":["1","2"]},"ad":{"dt":[],"i":["a"],"h":["a"],"D":["a"],"p":[],"f":["a"],"B":["a"],"j":[],"i.E":"a"},"aC":{"p":[],"j":[]},"b8":{"p":[]},"bN":{"p":[],"j":[]},"aD":{"D":["1"],"p":[]},"b6":{"i":["n"],"h":["n"],"D":["n"],"p":[],"f":["n"],"B":["n"]},"b7":{"i":["a"],"h":["a"],"D":["a"],"p":[],"f":["a"],"B":["a"]},"bO":{"i":["n"],"h":["n"],"D":["n"],"p":[],"f":["n"],"B":["n"],"j":[],"i.E":"n"},"bP":{"i":["n"],"h":["n"],"D":["n"],"p":[],"f":["n"],"B":["n"],"j":[],"i.E":"n"},"bQ":{"i":["a"],"h":["a"],"D":["a"],"p":[],"f":["a"],"B":["a"],"j":[],"i.E":"a"},"bR":{"i":["a"],"h":["a"],"D":["a"],"p":[],"f":["a"],"B":["a"],"j":[],"i.E":"a"},"bS":{"i":["a"],"h":["a"],"D":["a"],"p":[],"f":["a"],"B":["a"],"j":[],"i.E":"a"},"bT":{"i":["a"],"h":["a"],"D":["a"],"p":[],"f":["a"],"B":["a"],"j":[],"i.E":"a"},"bU":{"i":["a"],"h":["a"],"D":["a"],"p":[],"f":["a"],"B":["a"],"j":[],"i.E":"a"},"b9":{"du":[],"i":["a"],"h":["a"],"D":["a"],"p":[],"f":["a"],"B":["a"],"j":[],"i.E":"a"},"am":{"H":["1"]},"aK":{"f":["1"]},"aj":{"a1":["1"],"e_":["1"],"bY":["1"],"f":["1"]},"ak":{"H":["1"]},"i":{"h":["1"],"f":["1"]},"aA":{"I":["1","2"]},"b4":{"az":["1"],"f":["1"]},"bm":{"H":["1"]},"a1":{"bY":["1"],"f":["1"]},"br":{"a1":["1"],"bY":["1"],"f":["1"]},"bF":{"aR":["l","h<a>"]},"c3":{"aR":["l","h<a>"]},"n":{"z":[],"T":["z"]},"a":{"z":[],"T":["z"]},"h":{"f":["1"]},"z":{"T":["z"]},"l":{"T":["l"],"e2":[]},"bX":{"H":["a"]},"bh":{"G":[]},"bc":{"G":[]},"aQ":{"G":[]},"bi":{"G":[]},"bf":{"G":[]},"be":{"G":[]},"b5":{"G":[]},"fa":{"h":["a"],"f":["a"]},"du":{"h":["a"],"f":["a"]},"dt":{"h":["a"],"f":["a"]},"f8":{"h":["a"],"f":["a"]},"fE":{"h":["a"],"f":["a"]},"f9":{"h":["a"],"f":["a"]},"fF":{"h":["a"],"f":["a"]},"f6":{"h":["n"],"f":["n"]},"f7":{"h":["n"],"f":["n"]}}'))
A.fW(v.typeUniverse,JSON.parse('{"aV":1,"aI":1,"aD":1,"br":1,"bD":2}'))
var u=(function rtii(){var t=A.ao
return{_:t("a8"),U:t("T<@>"),Z:t("U"),p:t("G"),v:t("a9<a>"),Y:t("f<@>"),q:t("k<a8>"),n:t("k<bE>"),o:t("k<G>"),I:t("k<Q>"),W:t("k<R>"),s:t("k<l>"),j:t("k<c>"),V:t("k<J>"),D:t("k<K>"),w:t("k<n>"),b:t("k<@>"),t:t("k<a>"),T:t("aY"),m:t("p"),M:t("a_"),E:t("D<@>"),J:t("ab"),R:t("h<R>"),a:t("h<@>"),L:t("h<a>"),f:t("I<l,l>"),c:t("ad"),P:t("ae"),K:t("q"),z:t("Q"),O:t("i8"),Q:t("bd<c>"),N:t("l"),x:t("a2"),k:t("j"),A:t("ah"),r:t("J"),B:t("K"),d:t("aK<a2>"),y:t("S"),i:t("n"),S:t("a"),e:t("dV<ae>?"),C:t("p?"),u:t("h<a>?"),X:t("q?"),F:t("l?"),h:t("a2?"),g:t("c6?"),l:t("S?"),G:t("n?"),a3:t("a?"),ae:t("z?"),H:t("z")}})();(function constants(){var t=hunkHelpers.makeConstList
B.a5=J.bI.prototype
B.b=J.k.prototype
B.c=J.ax.prototype
B.a=J.ay.prototype
B.i=J.aa.prototype
B.a6=J.a_.prototype
B.a7=J.b0.prototype
B.b0=A.b9.prototype
B.Q=J.bV.prototype
B.C=J.ah.prototype
B.n=new A.a9(A.hX(),u.v)
B.m=new A.a9(A.hY(),u.v)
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

B.Y=new A.cG()
B.bj=new A.cP()
B.F=new A.c3()
B.Z=new A.cZ()
B.j=new A.bz(0,"isometric")
B.G=new A.bz(1,"oblique")
B.q=new A.P(0,"grass")
B.a_=new A.P(1,"flower")
B.H=new A.P(2,"pebble")
B.I=new A.P(3,"rubble")
B.a0=new A.P(4,"crater")
B.a1=new A.P(5,"bones")
B.a2=new A.P(6,"debris")
B.a3=new A.P(7,"track")
B.u=new A.bG(0,"twoPlayers")
B.p=new A.bG(1,"vsCpu")
B.a4=new A.aw(0,"title")
B.v=new A.aw(1,"playing")
B.J=new A.aw(2,"paused")
B.w=new A.aw(3,"results")
B.h=new A.c(0,0)
B.x=new A.aX(B.h,!1,B.h,!1,!1,!1,!1,!1,!1,!1,!1,!1)
B.a8=t([0,0],u.t)
B.K=t(["###","..#",".#.","...",".#."],u.s)
B.e=t([0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21],u.t)
B.L=t([2761760,4864558,7826268,11049086,15985368,14997697,4476206,6844735,9082214,11845009,14202218,3886938,7705500,7619381,11031871,12876380],u.t)
B.d=new A.ag(0,"floor")
B.f=new A.ag(1,"rock")
B.k=new A.ag(2,"wall")
B.l=new A.ag(3,"tree")
B.M=t([B.d,B.f,B.k,B.l],A.ao("k<ag>"))
B.bi=new A.c(0,-1)
B.r=new A.c(0,1)
B.t=new A.c(-1,0)
B.o=new A.c(1,0)
B.y=t([B.bi,B.r,B.t,B.o],u.j)
B.aJ=t([],u.j)
B.b2={}
B.aZ=new A.aT(B.b2,[],A.ao("aT<l,l>"))
B.aO=t(["...","...","...","...","..."],u.s)
B.aS=t(["###","#.#","###","#.#","#.#"],u.s)
B.aT=t(["##.","#.#","##.","#.#","##."],u.s)
B.aa=t(["###","#..","#..","#..","###"],u.s)
B.aj=t(["##.","#.#","#.#","#.#","##."],u.s)
B.ao=t(["###","#..","##.","#..","###"],u.s)
B.aM=t(["###","#..","##.","#..","#.."],u.s)
B.aB=t(["###","#..","#.#","#.#","###"],u.s)
B.at=t(["#.#","#.#","###","#.#","#.#"],u.s)
B.aU=t(["###",".#.",".#.",".#.","###"],u.s)
B.aV=t(["..#","..#","..#","#.#","###"],u.s)
B.av=t(["#.#","#.#","##.","#.#","#.#"],u.s)
B.ab=t(["#..","#..","#..","#..","###"],u.s)
B.ap=t(["#.#","###","###","#.#","#.#"],u.s)
B.aP=t(["##.","#.#","#.#","#.#","#.#"],u.s)
B.O=t(["###","#.#","#.#","#.#","###"],u.s)
B.ax=t(["###","#.#","###","#..","#.."],u.s)
B.aH=t(["###","#.#","#.#","###","..#"],u.s)
B.aQ=t(["###","#.#","##.","#.#","#.#"],u.s)
B.N=t(["###","#..","###","..#","###"],u.s)
B.aN=t(["###",".#.",".#.",".#.",".#."],u.s)
B.aR=t(["#.#","#.#","#.#","#.#","###"],u.s)
B.aq=t(["#.#","#.#","#.#","#.#",".#."],u.s)
B.aG=t(["#.#","#.#","###","###","#.#"],u.s)
B.as=t(["#.#","#.#",".#.","#.#","#.#"],u.s)
B.aI=t(["#.#","#.#",".#.",".#.",".#."],u.s)
B.ay=t(["###","..#",".#.","#..","###"],u.s)
B.aA=t([".#.","##.",".#.",".#.","###"],u.s)
B.aK=t(["###","..#","###","#..","###"],u.s)
B.aE=t(["###","..#",".##","..#","###"],u.s)
B.ad=t(["#.#","#.#","###","..#","..#"],u.s)
B.ai=t(["###","#..","###","#.#","###"],u.s)
B.ak=t(["###","..#",".#.",".#.",".#."],u.s)
B.ag=t(["###","#.#","###","#.#","###"],u.s)
B.a9=t(["###","#.#","###","..#","###"],u.s)
B.aW=t(["...",".#.","...",".#.","..."],u.s)
B.aF=t(["...","...","...","...",".#."],u.s)
B.ar=t(["...","...","...",".#.","#.."],u.s)
B.ac=t(["...","...","###","...","..."],u.s)
B.aY=t(["...","...","...","...","###"],u.s)
B.aw=t(["..#","..#",".#.","#..","#.."],u.s)
B.ae=t(["#.#","..#",".#.","#..","#.#"],u.s)
B.aX=t([".#.",".#.",".#.","...",".#."],u.s)
B.an=t(["...",".#.","###",".#.","..."],u.s)
B.aC=t(["...","###","...","###","..."],u.s)
B.aD=t(["...","#.#",".#.","#.#","..."],u.s)
B.aL=t([".#.",".#.","...","...","..."],u.s)
B.al=t(["..#",".#.",".#.",".#.","..#"],u.s)
B.ah=t(["#..",".#.",".#.",".#.","#.."],u.s)
B.am=t(["..#",".#.","#..",".#.","..#"],u.s)
B.az=t(["#..",".#.","..#",".#.","#.."],u.s)
B.au=t(["#.#","###","#.#","###","#.#"],u.s)
B.af=t(["#.#","#.#","...","...","..."],u.s)
B.b_=new A.aW([" ",B.aO,"A",B.aS,"B",B.aT,"C",B.aa,"D",B.aj,"E",B.ao,"F",B.aM,"G",B.aB,"H",B.at,"I",B.aU,"J",B.aV,"K",B.av,"L",B.ab,"M",B.ap,"N",B.aP,"O",B.O,"P",B.ax,"Q",B.aH,"R",B.aQ,"S",B.N,"T",B.aN,"U",B.aR,"V",B.aq,"W",B.aG,"X",B.as,"Y",B.aI,"Z",B.ay,"0",B.O,"1",B.aA,"2",B.aK,"3",B.aE,"4",B.ad,"5",B.N,"6",B.ai,"7",B.ak,"8",B.ag,"9",B.a9,":",B.aW,".",B.aF,",",B.ar,"-",B.ac,"_",B.aY,"/",B.aw,"%",B.ae,"!",B.aX,"?",B.K,"+",B.an,"=",B.aC,"*",B.aD,"'",B.aL,"(",B.al,")",B.ah,"<",B.am,">",B.az,"#",B.au,'"',B.af],A.ao("aW<l,h<l>>"))
B.z=new A.aB(0,"intro")
B.P=new A.aB(1,"playing")
B.A=new A.aB(2,"roundOver")
B.B=new A.aB(3,"matchOver")
B.b3=new A.aE(B.h,!1,null)
B.b1={ArrowUp:0,ArrowDown:1,ArrowLeft:2,ArrowRight:3,Space:4,Tab:5,F1:6,KeyZ:7,KeyX:8,KeyW:9,KeyA:10,KeyS:11,KeyD:12,Escape:13,KeyP:14,KeyM:15,KeyR:16,KeyV:17,Enter:18,NumpadEnter:19,Digit1:20,Digit2:21}
B.b4=new A.aU(B.b1,22,A.ao("aU<l>"))
B.b5=A.N("i2")
B.b6=A.N("i3")
B.b7=A.N("f6")
B.b8=A.N("f7")
B.b9=A.N("f8")
B.ba=A.N("f9")
B.bb=A.N("fa")
B.bc=A.N("q")
B.bd=A.N("fE")
B.be=A.N("fF")
B.bf=A.N("dt")
B.bg=A.N("du")
B.bh=new A.cV(!1)
B.R=new A.c(1,1)})();(function staticFields(){$.d_=null
$.F=A.e([],A.ao("k<q>"))
$.e3=null
$.dR=null
$.dQ=null
$.eI=null
$.eE=null
$.eN=null
$.d9=null
$.de=null
$.dE=null
$.e7=A.e([0,12,11,4,3,0,0,2,1,2,10,11,12,13,14,15],u.t)
$.e8=A.e([0,14,13,4,3,0,0,2,1,2,10,11,12,13,14,15],u.t)})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"i5","eQ",()=>A.da("_$dart_dartClosure"))
t($,"i4","dJ",()=>A.da("_$dart_dartClosure_dartJSInterop"))
t($,"ij","eW",()=>A.e([new J.bJ()],A.ao("k<bg>")))
t($,"ih","eU",()=>A.fv(4096))
t($,"ie","eS",()=>new A.d4().$0())
t($,"ig","eT",()=>new A.d3().$0())
t($,"ii","eV",()=>A.dH(B.bc))
t($,"i6","eR",()=>A.fu(16,new A.cF(),!1,u.S))
t($,"ia","dL",()=>A.aH(A.e(["..00000..",".0222220.","002233200",".0044400.","..01410..","011111110","019999910","019999910","011111110","001111100"],u.s)))
t($,"ic","dN",()=>A.aH(A.e(["..00000..",".0222220.","002233200","001111100","..01110..","011111110","019999910","019999910","011111110","001111100"],u.s)))
t($,"ib","dM",()=>A.aH(A.e(["..00000..",".0222220.","002233200",".00144410","..0114100","011111110","019999110","019999110","011111110","001111100"],u.s)))
t($,"id","dO",()=>A.aH(A.e(["....0000000....","..0088998800...",".088999998880..",".089998f899980.","088998888899980","088888888888880","0899877777f8980","088877777778880","088777f22777880",".0777722277780.","..07777777770..","...00777700....","....011110.....","....011110.....","....011110.....","....011110.....","...00111100....","...00111100....","....000000....."],u.s)))
t($,"i9","dK",()=>{var s=u.s
return A.e([A.aH(A.e(["..0000....",".033330...","03343330..","03433330..","03333330..",".03333330.","..033330..","...0000...",".........."],s)),A.aH(A.e(["...0000...","..033330..",".03433330.","033433330.","033333330.",".03333330.","..033330..","...0000...",".........."],s)),A.aH(A.e(["..........","..000000..",".03343330.","0343333330","0333333330",".03333330.","..000000..","..........",".........."],s))],A.ao("k<c_>"))})})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.aC,SharedArrayBuffer:A.aC,ArrayBufferView:A.b8,DataView:A.bN,Float32Array:A.bO,Float64Array:A.bP,Int16Array:A.bQ,Int32Array:A.bR,Int8Array:A.bS,Uint16Array:A.bT,Uint32Array:A.bU,Uint8ClampedArray:A.ad,CanvasPixelArray:A.ad,Uint8Array:A.b9})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aD.$nativeSuperclassTag="ArrayBufferView"
A.bn.$nativeSuperclassTag="ArrayBufferView"
A.bo.$nativeSuperclassTag="ArrayBufferView"
A.b6.$nativeSuperclassTag="ArrayBufferView"
A.bp.$nativeSuperclassTag="ArrayBufferView"
A.bq.$nativeSuperclassTag="ArrayBufferView"
A.b7.$nativeSuperclassTag="ArrayBufferView"})()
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
var t=A.hV
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
//# sourceMappingURL=main.dart.js.map
