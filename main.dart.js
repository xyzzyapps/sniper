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
if(a[b]!==t){A.i6(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.f(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.dI(b)
return new t(c,this)}:function(){if(t===null)t=A.dI(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.dI(a).prototype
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
dN(a,b,c,d){return{i:a,p:b,e:c,x:d}},
dJ(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.dL==null){A.hV()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.e(A.ek("Return interceptor for "+A.r(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.d6
if(p==null)p=$.d6=A.dh(o)
q=r[p]}if(q!=null)return q
q=A.i_(a)
if(q!=null)return q
if(typeof a=="function")return B.a7
t=Object.getPrototypeOf(a)
if(t==null)return B.R
if(t===Object.prototype)return B.R
if(typeof r=="function"){p=$.d6
if(p==null)p=$.d6=A.dh(o)
Object.defineProperty(r,p,{value:B.C,enumerable:false,writable:true,configurable:true})
return B.C}return B.C},
e2(a,b){if(a<0||a>4294967295)throw A.e(A.ah(a,0,4294967295,"length",null))
return J.fk(new Array(a),b)},
fj(a,b){if(a<0)throw A.e(A.a9("Length must be a non-negative integer: "+a))
return A.f(new Array(a),b.m("l<0>"))},
fk(a,b){var t=A.f(a,b.m("l<0>"))
t.$flags=1
return t},
fl(a,b){var t=u.U
return J.f2(t.a(a),t.a(b))},
as(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aA.prototype
return J.b1.prototype}if(typeof a=="string")return J.ac.prototype
if(a==null)return J.b0.prototype
if(typeof a=="boolean")return J.bM.prototype
if(Array.isArray(a))return J.l.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a2.prototype
if(typeof a=="symbol")return J.b4.prototype
if(typeof a=="bigint")return J.b2.prototype
return a}if(a instanceof A.q)return a
return J.dJ(a)},
cb(a){if(typeof a=="string")return J.ac.prototype
if(a==null)return a
if(Array.isArray(a))return J.l.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a2.prototype
if(typeof a=="symbol")return J.b4.prototype
if(typeof a=="bigint")return J.b2.prototype
return a}if(a instanceof A.q)return a
return J.dJ(a)},
hP(a){if(a==null)return a
if(Array.isArray(a))return J.l.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a2.prototype
if(typeof a=="symbol")return J.b4.prototype
if(typeof a=="bigint")return J.b2.prototype
return a}if(a instanceof A.q)return a
return J.dJ(a)},
hQ(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aA.prototype
return J.b1.prototype}if(a==null)return a
if(!(a instanceof A.q))return J.aj.prototype
return a},
hR(a){if(typeof a=="number")return J.aB.prototype
if(typeof a=="string")return J.ac.prototype
if(a==null)return a
if(!(a instanceof A.q))return J.aj.prototype
return a},
dn(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.as(a).S(a,b)},
f2(a,b){return J.hR(a).U(a,b)},
av(a){return J.as(a).gJ(a)},
dp(a){return J.hP(a).gW(a)},
cd(a){return J.cb(a).gn(a)},
f3(a){return J.as(a).gK(a)},
ce(a){if(typeof a==="number")return a>0?1:a<0?-1:a
return J.hQ(a).gaV(a)},
bz(a){return J.as(a).k(a)},
bK:function bK(){},
bM:function bM(){},
b0:function b0(){},
b3:function b3(){},
a3:function a3(){},
bY:function bY(){},
aj:function aj(){},
a2:function a2(){},
b2:function b2(){},
b4:function b4(){},
l:function l(a){this.$ti=a},
bL:function bL(){},
cy:function cy(a){this.$ti=a},
aS:function aS(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aB:function aB(){},
aA:function aA(){},
b1:function b1(){},
ac:function ac(){}},A={ds:function ds(){},
fn(a){return new A.b6("Field '"+a+"' has not been initialized.")},
fm(a){return new A.b6("Field '"+a+"' has already been initialized.")},
ej(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
fJ(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
dM(a){var t,s
for(t=$.K.length,s=0;s<t;++s)if(a===$.K[s])return!0
return!1},
dr(){return new A.bm("No element")},
fh(){return new A.bm("Too few elements")},
b6:function b6(a){this.a=a},
bE:function bE(a){this.a=a},
cT:function cT(){},
aY:function aY(){},
aC:function aC(){},
ae:function ae(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
D:function D(){},
ak:function ak(){},
aL:function aL(){},
bg:function bg(a,b){this.a=a
this.$ti=b},
fb(){throw A.e(A.aM("Cannot modify unmodifiable Map"))},
eV(a){var t=A.eU(a)
if(t!=null)return t
return"minified:"+a},
is(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.E.b(a)},
r(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.bz(a)
return t},
bd(a){var t,s=$.eb
if(s==null)s=$.eb=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
dw(a,b){var t,s,r,q,p,o=null,n=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(n==null)return o
if(3>=n.length)return A.b(n,3)
t=n[3]
if(b==null){if(t!=null)return parseInt(a,10)
if(n[2]!=null)return parseInt(a,16)
return o}if(b<2||b>36)throw A.e(A.ah(b,2,36,"radix",o))
if(b===10&&t!=null)return parseInt(a,10)
if(b<10||t==null){s=b<=10?47+b:86+b
r=n[1]
for(q=r.length,p=0;p<q;++p)if((r.charCodeAt(p)|32)>s)return o}return parseInt(a,b)},
bZ(a){var t,s,r,q
if(a instanceof A.q)return A.E(A.at(a),null)
t=J.as(a)
if(t===B.a6||t===B.a8||u.A.b(a)){s=B.D(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.E(A.at(a),null)},
fB(a){var t,s,r
if(typeof a=="number"||A.dG(a))return J.bz(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.C)return a.k(0)
t=$.f1()
for(s=0;s<1;++s){r=t[s].d2(a)
if(r!=null)return r}return"Instance of '"+A.bZ(a)+"'"},
fC(a,b,c){var t,s,r,q
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(t=b,s="";t<c;t=r){r=t+500
q=r<c?r:c
s+=String.fromCharCode.apply(null,a.subarray(t,q))}return s},
aI(a){var t
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.c.cF(t,10)|55296)>>>0,t&1023|56320)}}throw A.e(A.ah(a,0,1114111,null,null))},
b(a,b){if(a==null)J.cd(a)
throw A.e(A.df(a,b))},
df(a,b){var t,s="index"
if(!A.eF(b))return new A.aw(!0,b,s,null)
t=A.y(J.cd(a))
if(b<0||b>=t)return A.dq(b,t,a,null,s)
return A.ec(b,s)},
hI(a){return new A.aw(!0,a,null,null)},
e(a){return A.w(a,new Error())},
w(a,b){var t
if(a==null)a=new A.cW()
b.dartException=a
t=A.i7
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
i7(){return J.bz(this.dartException)},
cc(a,b){throw A.w(a,b==null?new Error():b)},
z(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.cc(A.hf(a,b,c),t)},
hf(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.c5("'"+t+"': Cannot "+p+" "+m+l+o)},
x(a){throw A.e(A.a1(a))},
dO(a){if(a==null)return J.av(a)
if(typeof a=="object")return A.bd(a)
return J.av(a)},
hJ(a){if(typeof a=="number")return B.a.gJ(a)
if(a instanceof A.ca)return A.bd(a)
return A.dO(a)},
eN(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.A(0,a[t],a[s])}return b},
hN(a,b){var t,s=a.length
for(t=0;t<s;++t)b.j(0,a[t])
return b},
ho(a,b,c,d,e,f){u.Z.a(a)
switch(A.y(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.d4("Unsupported number of arguments for wrapped closure"))},
hK(a,b){var t=a.$identity
if(!!t)return t
t=A.hL(a,b)
a.$identity=t
return t},
hL(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.ho)},
fa(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.c3().constructor.prototype):Object.create(new A.ax(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.e_(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.f6(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.e_(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
f6(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.f4)}throw A.e("Error in functionType of tearoff")},
f7(a,b,c,d){var t=A.dZ
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
e_(a,b,c,d){if(c)return A.f9(a,b,d)
return A.f7(b.length,d,a,b)},
f8(a,b,c,d){var t=A.dZ,s=A.f5
switch(b?-1:a){case 0:throw A.e(new A.cL("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
f9(a,b,c){var t,s
if($.dX==null)$.dX=A.dW("interceptor")
if($.dY==null)$.dY=A.dW("receiver")
t=b.length
s=A.f8(t,c,a,b)
return s},
dI(a){return A.fa(a)},
f4(a,b){return A.d8(v.typeUniverse,A.at(a.a),b)},
dZ(a){return a.a},
f5(a){return a.b},
dW(a){var t,s,r,q=new A.ax("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.e(A.a9("Field name "+a+" not found."))},
dh(a){return v.getIsolateTag(a)},
ir(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
i_(a){var t,s,r,q,p,o=A.aq($.eO.$1(a)),n=$.dg[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.dl[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.eB($.eL.$2(a,o))
if(r!=null){n=$.dg[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.dl[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.dm(t)
$.dg[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.dl[o]=t
return t}if(q==="-"){p=A.dm(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.eS(a,t)
if(q==="*")throw A.e(A.ek(o))
if(v.leafTags[o]===true){p=A.dm(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.eS(a,t)},
eS(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.dN(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
dm(a){return J.dN(a,!1,null,!!a.$iG)},
i1(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.dm(t)
else return J.dN(t,c,null,null)},
hV(){if(!0===$.dL)return
$.dL=!0
A.hW()},
hW(){var t,s,r,q,p,o,n,m
$.dg=Object.create(null)
$.dl=Object.create(null)
A.hU()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.eT.$1(p)
if(o!=null){n=A.i1(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
hU(){var t,s,r,q,p,o,n=B.T()
n=A.aP(B.U,A.aP(B.V,A.aP(B.E,A.aP(B.E,A.aP(B.W,A.aP(B.X,A.aP(B.Y(B.D),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.eO=new A.di(q)
$.eL=new A.dj(p)
$.eT=new A.dk(o)},
aP(a,b){return a(b)||b},
hM(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
ay:function ay(){},
aW:function aW(a,b,c){this.a=a
this.b=b
this.$ti=c},
bo:function bo(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aZ:function aZ(a,b){this.a=a
this.$ti=b},
aV:function aV(){},
aX:function aX(a,b,c){this.a=a
this.b=b
this.$ti=c},
bJ:function bJ(){},
ab:function ab(a,b){this.a=a
this.$ti=b},
bj:function bj(){},
C:function C(){},
bC:function bC(){},
bD:function bD(){},
c4:function c4(){},
c3:function c3(){},
ax:function ax(a,b){this.a=a
this.b=b},
cL:function cL(a){this.a=a},
Y:function Y(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cB:function cB(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
b5:function b5(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
di:function di(a){this.a=a},
dj:function dj(a){this.a=a},
dk:function dk(a){this.a=a},
fA(a){return new Uint8Array(a)},
Z(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.df(b,a))},
aF:function aF(){},
bb:function bb(){},
bQ:function bQ(){},
aG:function aG(){},
b9:function b9(){},
ba:function ba(){},
bR:function bR(){},
bS:function bS(){},
bT:function bT(){},
bU:function bU(){},
bV:function bV(){},
bW:function bW(){},
bX:function bX(){},
af:function af(){},
bc:function bc(){},
bq:function bq(){},
br:function br(){},
bs:function bs(){},
bt:function bt(){},
dy(a,b){var t=b.c
return t==null?b.c=A.bx(a,"e1",[b.x]):t},
ed(a){var t=a.w
if(t===6||t===7)return A.ed(a.x)
return t===11||t===12},
fE(a){return a.as},
ar(a){return A.d7(v.typeUniverse,a,!1)},
hY(a,b){var t,s,r,q,p
if(a==null)return null
t=b.y
s=a.Q
if(s==null)s=a.Q=new Map()
r=b.as
q=s.get(r)
if(q!=null)return q
p=A.a8(v.typeUniverse,a.x,t,0)
s.set(r,p)
return p},
a8(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.a8(a0,t,a2,a3)
if(s===t)return a1
return A.es(a0,s,!0)
case 7:t=a1.x
s=A.a8(a0,t,a2,a3)
if(s===t)return a1
return A.er(a0,s,!0)
case 8:r=a1.y
q=A.aO(a0,r,a2,a3)
if(q===r)return a1
return A.bx(a0,a1.x,q)
case 9:p=a1.x
o=A.a8(a0,p,a2,a3)
n=a1.y
m=A.aO(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.dC(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.aO(a0,k,a2,a3)
if(j===k)return a1
return A.et(a0,l,j)
case 11:i=a1.x
h=A.a8(a0,i,a2,a3)
g=a1.y
f=A.hF(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.eq(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.aO(a0,e,a2,a3)
p=a1.x
o=A.a8(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.dD(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.e(A.bA("Attempted to substitute unexpected RTI kind "+a))}},
aO(a,b,c,d){var t,s,r,q,p=b.length,o=A.dc(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.a8(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
hG(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.dc(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.a8(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
hF(a,b,c,d){var t,s=b.a,r=A.aO(a,s,c,d),q=b.b,p=A.aO(a,q,c,d),o=b.c,n=A.hG(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.c8()
t.a=r
t.b=p
t.c=n
return t},
f(a,b){a[v.arrayRti]=b
return a},
de(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.hT(t)
return a.$S()}return null},
hX(a,b){var t
if(A.ed(b))if(a instanceof A.C){t=A.de(a)
if(t!=null)return t}return A.at(a)},
at(a){if(a instanceof A.q)return A.a7(a)
if(Array.isArray(a))return A.J(a)
return A.dF(J.as(a))},
J(a){var t=a[v.arrayRti],s=u.n
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
a7(a){var t=a.$ti
return t!=null?t:A.dF(a)},
dF(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.hm(a,t)},
hm(a,b){var t=a instanceof A.C?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.h4(v.typeUniverse,t.name)
b.$ccache=s
return s},
hT(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.d7(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
hS(a){return A.a_(A.a7(a))},
dK(a){var t=A.de(a)
return A.a_(t==null?A.at(a):t)},
hE(a){var t=a instanceof A.C?A.de(a):null
if(t!=null)return t
if(u.k.b(a))return J.f3(a).a
if(Array.isArray(a))return A.J(a)
return A.at(a)},
a_(a){var t=a.r
return t==null?a.r=new A.ca(a):t},
Q(a){return A.a_(A.d7(v.typeUniverse,a,!1))},
hl(a){var t=this
t.b=A.hD(t)
return t.b(a)},
hD(a){var t,s,r,q,p
if(a===u.K)return A.hu
if(A.au(a))return A.hy
t=a.w
if(t===6)return A.hj
if(t===1)return A.eH
if(t===7)return A.hp
s=A.hC(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.au)){a.f="$i"+r
if(r==="i")return A.hs
if(a===u.m)return A.hr
return A.hx}}else if(t===10){q=A.hM(a.x,a.y)
p=q==null?A.eH:q
return p==null?A.eA(p):p}return A.hh},
hC(a){if(a.w===8){if(a===u.S)return A.eF
if(a===u.i||a===u.H)return A.ht
if(a===u.N)return A.hw
if(a===u.y)return A.dG}return null},
hk(a){var t=this,s=A.hg
if(A.au(t))s=A.hd
else if(t===u.K)s=A.eA
else if(A.aR(t)){s=A.hi
if(t===u.a3)s=A.hc
else if(t===u.G)s=A.eB
else if(t===u.l)s=A.ha
else if(t===u.ae)s=A.ez
else if(t===u.dd)s=A.hb
else if(t===u.C)s=A.U}else if(t===u.S)s=A.y
else if(t===u.N)s=A.aq
else if(t===u.y)s=A.dd
else if(t===u.H)s=A.ey
else if(t===u.i)s=A.ap
else if(t===u.m)s=A.d
t.a=s
return t.a(a)},
hh(a){var t=this
if(a==null)return A.aR(t)
return A.eP(v.typeUniverse,A.hX(a,t),t)},
hj(a){if(a==null)return!0
return this.x.b(a)},
hx(a){var t,s=this
if(a==null)return A.aR(s)
t=s.f
if(a instanceof A.q)return!!a[t]
return!!J.as(a)[t]},
hs(a){var t,s=this
if(a==null)return A.aR(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.q)return!!a[t]
return!!J.as(a)[t]},
hr(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.q)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
eG(a){if(typeof a=="object"){if(a instanceof A.q)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
hg(a){var t=this
if(a==null){if(A.aR(t))return a}else if(t.b(a))return a
throw A.w(A.eC(a,t),new Error())},
hi(a){var t=this
if(a==null||t.b(a))return a
throw A.w(A.eC(a,t),new Error())},
eC(a,b){return new A.bv("TypeError: "+A.el(a,A.E(b,null)))},
eM(a,b,c,d){if(A.eP(v.typeUniverse,a,b))return a
throw A.w(A.fW("The type argument '"+A.E(a,null)+"' is not a subtype of the type variable bound '"+A.E(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
el(a,b){return A.ck(a)+": type '"+A.E(A.hE(a),null)+"' is not a subtype of type '"+b+"'"},
fW(a){return new A.bv("TypeError: "+a)},
O(a,b){return new A.bv("TypeError: "+A.el(a,b))},
hp(a){var t=this
return t.x.b(a)||A.dy(v.typeUniverse,t).b(a)},
hu(a){return a!=null},
eA(a){if(a!=null)return a
throw A.w(A.O(a,"Object"),new Error())},
hy(a){return!0},
hd(a){return a},
eH(a){return!1},
dG(a){return!0===a||!1===a},
dd(a){if(!0===a)return!0
if(!1===a)return!1
throw A.w(A.O(a,"bool"),new Error())},
ha(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.w(A.O(a,"bool?"),new Error())},
ap(a){if(typeof a=="number")return a
throw A.w(A.O(a,"double"),new Error())},
hb(a){if(typeof a=="number")return a
if(a==null)return a
throw A.w(A.O(a,"double?"),new Error())},
eF(a){return typeof a=="number"&&Math.floor(a)===a},
y(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.w(A.O(a,"int"),new Error())},
hc(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.w(A.O(a,"int?"),new Error())},
ht(a){return typeof a=="number"},
ey(a){if(typeof a=="number")return a
throw A.w(A.O(a,"num"),new Error())},
ez(a){if(typeof a=="number")return a
if(a==null)return a
throw A.w(A.O(a,"num?"),new Error())},
hw(a){return typeof a=="string"},
aq(a){if(typeof a=="string")return a
throw A.w(A.O(a,"String"),new Error())},
eB(a){if(typeof a=="string")return a
if(a==null)return a
throw A.w(A.O(a,"String?"),new Error())},
d(a){if(A.eG(a))return a
throw A.w(A.O(a,"JSObject"),new Error())},
U(a){if(a==null)return a
if(A.eG(a))return a
throw A.w(A.O(a,"JSObject?"),new Error())},
eJ(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.E(a[r],b)
return t},
hB(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.eJ(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.E(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
eD(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.f([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.b.j(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.b(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.E(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.E(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.E(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.E(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.E(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
E(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.E(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.E(a.x,b)+">"
if(m===8){q=A.hH(a.x)
p=a.y
return p.length>0?q+("<"+A.eJ(p,b)+">"):q}if(m===10)return A.hB(a,b)
if(m===11)return A.eD(a,b,null)
if(m===12)return A.eD(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.b(b,o)
return b[o]}return"?"},
hH(a){var t=A.eU(a)
if(t!=null)return t
return"minified:"+a},
h5(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
h4(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.d7(a,b,!1)
else if(typeof n=="number"){t=n
s=A.by(a,5,"#")
r=A.dc(t)
for(q=0;q<t;++q)r[q]=s
p=A.bx(a,b,r)
o[b]=p
return p}else return n},
h2(a,b){return A.ew(a.tR,b)},
h1(a,b){return A.ew(a.eT,b)},
d7(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.eu(a,null,b,!1)
s.set(b,t)
return t},
d8(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.eu(a,b,c,!0)
r.set(c,s)
return s},
h3(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.dC(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
eu(a,b,c,d){return A.fU(A.fO(a,b,c,d))},
a6(a,b){b.a=A.hk
b.b=A.hl
return b},
by(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.P(null,null)
t.w=b
t.as=c
s=A.a6(a,t)
a.eC.set(c,s)
return s},
es(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.h_(a,b,s,c)
a.eC.set(s,t)
return t},
h_(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.au(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.aR(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.P(null,null)
r.w=6
r.x=b
r.as=c
return A.a6(a,r)},
er(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.fY(a,b,s,c)
a.eC.set(s,t)
return t},
fY(a,b,c,d){var t,s
if(d){t=b.w
if(A.au(b)||b===u.K)return b
else if(t===1)return A.bx(a,"e1",[b])
else if(b===u.P||b===u.T)return u.e}s=new A.P(null,null)
s.w=7
s.x=b
s.as=c
return A.a6(a,s)},
h0(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.P(null,null)
t.w=13
t.x=b
t.as=r
s=A.a6(a,t)
a.eC.set(r,s)
return s},
bw(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
fX(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
bx(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.bw(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.P(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.a6(a,s)
a.eC.set(q,r)
return r},
dC(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.bw(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.P(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.a6(a,p)
a.eC.set(r,o)
return o},
et(a,b,c){var t,s,r="+"+(b+"("+A.bw(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.P(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.a6(a,t)
a.eC.set(r,s)
return s},
eq(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.bw(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.bw(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.fX(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.P(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.a6(a,q)
a.eC.set(s,p)
return p},
dD(a,b,c,d){var t,s=b.as+("<"+A.bw(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.fZ(a,b,c,s,d)
a.eC.set(s,t)
return t},
fZ(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.dc(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.a8(a,b,s,0)
n=A.aO(a,c,s,0)
return A.dD(a,o,n,c!==n)}}m=new A.P(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.a6(a,m)},
fO(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
fU(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.fQ(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.en(a,s,m,l,!1)
else if(r===46)s=A.en(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.an(a.u,a.e,l.pop()))
break
case 94:l.push(A.h0(a.u,l.pop()))
break
case 35:l.push(A.by(a.u,5,"#"))
break
case 64:l.push(A.by(a.u,2,"@"))
break
case 126:l.push(A.by(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.fS(a,l)
break
case 38:A.fR(a,l)
break
case 63:q=a.u
l.push(A.es(q,A.an(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.er(q,A.an(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.fP(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.eo(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.fV(a.u,a.e,p)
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
fQ(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
en(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.h5(t,p.x)[q]
if(o==null)A.cc('No "'+q+'" in "'+A.fE(p)+'"')
d.push(A.d8(t,p,o))}else d.push(q)
return n},
fS(a,b){var t,s=a.u,r=A.em(a,b),q=b.pop()
if(typeof q=="string")b.push(A.bx(s,q,r))
else{t=A.an(s,a.e,q)
switch(t.w){case 11:b.push(A.dD(s,t,r,a.n))
break
default:b.push(A.dC(s,t,r))
break}}},
fP(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.em(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.an(q,a.e,p)
r=new A.c8()
r.a=t
r.b=o
r.c=n
b.push(A.eq(q,s,r))
return
case-4:b.push(A.et(q,b.pop(),t))
return
default:throw A.e(A.bA("Unexpected state under `()`: "+A.r(p)))}},
fR(a,b){var t=b.pop()
if(0===t){b.push(A.by(a.u,1,"0&"))
return}if(1===t){b.push(A.by(a.u,4,"1&"))
return}throw A.e(A.bA("Unexpected extended operation "+A.r(t)))},
em(a,b){var t=b.splice(a.p)
A.eo(a.u,a.e,t)
a.p=b.pop()
return t},
an(a,b,c){if(typeof c=="string")return A.bx(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.fT(a,b,c)}else return c},
eo(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.an(a,b,c[t])},
fV(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.an(a,b,c[t])},
fT(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.e(A.bA("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.e(A.bA("Bad index "+c+" for "+b.k(0)))},
eP(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.v(a,b,null,c,null)
s.set(c,t)}return t},
v(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.au(d))return!0
t=b.w
if(t===4)return!0
if(A.au(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.v(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.v(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.v(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.v(a,b.x,c,d,e))return!1
return A.v(a,A.dy(a,b),c,d,e)}if(t===6)return A.v(a,q,c,d,e)&&A.v(a,b.x,c,d,e)
if(r===7){if(A.v(a,b,c,d.x,e))return!0
return A.v(a,b,c,A.dy(a,d),e)}if(r===6)return A.v(a,b,c,q,e)||A.v(a,b,c,d.x,e)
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
if(!A.v(a,k,c,j,e)||!A.v(a,j,e,k,c))return!1}return A.eE(a,b.x,c,d.x,e)}if(r===11){if(b===u.M)return!0
if(q)return!1
return A.eE(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.hq(a,b,c,d,e)}if(p&&r===10)return A.hv(a,b,c,d,e)
return!1},
eE(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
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
hq(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.d8(a,b,s[p])
return A.ex(a,q,null,c,d.y,e)}return A.ex(a,b.y,null,c,d.y,e)},
ex(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.v(a,b[t],d,e[t],f))return!1
return!0},
hv(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.v(a,s[t],c,r[t],e))return!1
return!0},
aR(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.au(a))if(t!==6)s=t===7&&A.aR(a.x)
return s},
au(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
ew(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
dc(a){return a>0?new Array(a):v.typeUniverse.sEA},
P:function P(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
c8:function c8(){this.c=this.b=this.a=null},
ca:function ca(a){this.a=a},
d3:function d3(){},
bv:function bv(a){this.a=a},
ep(a,b,c){return 0},
ao:function ao(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aN:function aN(a,b){this.a=a
this.$ti=b},
fv(a,b,c){return b.m("@<0>").af(c).m("dt<1,2>").a(A.eN(a,new A.Y(b.m("@<0>").af(c).m("Y<1,2>"))))},
e6(a,b){return new A.Y(a.m("@<0>").af(b).m("Y<1,2>"))},
bO(a){return new A.al(a.m("al<0>"))},
fw(a,b){return b.m("e7<0>").a(A.hN(a,new A.al(b.m("al<0>"))))},
dB(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
fN(a,b,c){var t=new A.am(a,b,c.m("am<0>"))
t.c=a.e
return t},
du(a){var t,s
if(A.dM(a))return"{...}"
t=new A.bn("")
try{s={}
B.b.j($.K,a)
t.a+="{"
s.a=!0
a.am(0,new A.cD(s,t))
t.a+="}"}finally{if(0>=$.K.length)return A.b($.K,-1)
$.K.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
e8(a){return new A.b7(A.bP(A.fx(null),null,!1,a.m("0?")),a.m("b7<0>"))},
fx(a){return 8},
al:function al(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
c9:function c9(a){this.a=a
this.c=this.b=null},
am:function am(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
j:function j(){},
aD:function aD(){},
cD:function cD(a,b){this.a=a
this.b=b},
b7:function b7(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.$ti=b},
bp:function bp(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.$ti=e},
a4:function a4(){},
bu:function bu(){},
h8(a,b,c){var t,s,r,q,p=c-b
if(p<=4096)t=$.f_()
else t=new Uint8Array(p)
for(s=J.cb(a),r=0;r<p;++r){q=s.p(a,b+r)
if((q&255)!==q)q=255
t[r]=q}return t},
h7(a,b,c,d){var t=a?$.eZ():$.eY()
if(t==null)return null
if(0===c&&d===b.length)return A.ev(t,b)
return A.ev(t,b.subarray(c,d))},
ev(a,b){var t,s
try{t=a.decode(b)
return t}catch(s){}return null},
h9(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
db:function db(){},
da:function da(){},
aU:function aU(){},
bF:function bF(){},
bH:function bH(){},
c6:function c6(){},
cZ:function cZ(a){this.a=a},
d9:function d9(a){this.a=a
this.b=16
this.c=0},
hZ(a,b){var t=A.dw(a,b)
if(t!=null)return t
throw A.e(A.e0(a,null,null))},
bP(a,b,c,d){var t,s=c?J.fj(a,d):J.e2(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
fy(a,b,c){var t,s,r=A.f([],c.m("l<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.x)(a),++s)B.b.j(r,c.a(a[s]))
r.$flags=1
return r},
cC(a,b){var t,s
if(Array.isArray(a))return A.f(a.slice(0),b.m("l<0>"))
t=A.f([],b.m("l<0>"))
for(s=J.dp(a);s.H();)B.b.j(t,s.gM())
return t},
fz(a,b,c,d){var t,s=J.e2(a,d)
for(t=0;t<a;++t)B.b.A(s,t,b.$1(t))
return s},
e9(a,b){var t=A.fy(a,!1,b)
t.$flags=3
return t},
fH(a,b,c){var t,s
A.dx(b,"start")
t=c-b
if(t<0)throw A.e(A.ah(c,b,null,"end",null))
if(t===0)return""
s=A.fI(a,b,c)
return s},
fI(a,b,c){var t=a.length
if(b>=t)return""
return A.fC(a,b,c==null||c>t?t:c)},
ei(a,b,c){var t=J.dp(b)
if(!t.H())return a
if(c.length===0){do a+=A.r(t.gM())
while(t.H())}else{a+=A.r(t.gM())
while(t.H())a=a+c+A.r(t.gM())}return a},
ck(a){if(typeof a=="number"||A.dG(a)||a==null)return J.bz(a)
if(typeof a=="string")return JSON.stringify(a)
return A.fB(a)},
bA(a){return new A.cg(a)},
a9(a){return new A.aw(!1,null,null,a)},
fD(a){var t=null
return new A.be(t,t,!1,t,t,a)},
ec(a,b){return new A.be(null,null,!0,a,b,"Value not in range")},
ah(a,b,c,d,e){return new A.be(b,c,!0,a,d,"Invalid value")},
cK(a,b,c){if(0>a||a>c)throw A.e(A.ah(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.ah(b,a,c,"end",null))
return b}return c},
dx(a,b){if(a<0)throw A.e(A.ah(a,0,null,b,null))
return a},
dq(a,b,c,d,e){return new A.cp(b,!0,a,e,"Index out of range")},
aM(a){return new A.c5(a)},
ek(a){return new A.cX(a)},
eh(a){return new A.bm(a)},
a1(a){return new A.ci(a)},
e0(a,b,c){return new A.cl(a,b,c)},
fi(a,b,c){var t,s
if(A.dM(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.f([],u.s)
B.b.j($.K,a)
try{A.hz(a,t)}finally{if(0>=$.K.length)return A.b($.K,-1)
$.K.pop()}s=A.ei(b,u.Y.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
cx(a,b,c){var t,s
if(A.dM(a))return b+"..."+c
t=new A.bn(b)
B.b.j($.K,a)
try{s=t
s.a=A.ei(s.a,a,", ")}finally{if(0>=$.K.length)return A.b($.K,-1)
$.K.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
hz(a,b){var t,s,r,q,p,o,n,m=a.gW(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.H())return
t=A.r(m.gM())
B.b.j(b,t)
l+=t.length+2;++k}if(!m.H()){if(k<=5)return
if(0>=b.length)return A.b(b,-1)
s=b.pop()
if(0>=b.length)return A.b(b,-1)
r=b.pop()}else{q=m.gM();++k
if(!m.H()){if(k<=4){B.b.j(b,A.r(q))
return}s=A.r(q)
if(0>=b.length)return A.b(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gM();++k
for(;m.H();q=p,p=o){o=m.gM();++k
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
dv(a,b){var t=J.av(a)
b=J.av(b)
b=A.fJ(A.ej(A.ej($.f0(),t),b))
return b},
fM(a){var t=u.N
return B.b.cR(A.f(a.split("&"),u.s),A.e6(t,t),new A.cY(B.F),u.f)},
h6(a,b){var t,s,r,q,p
for(t=a.length,s=0,r=0;r<2;++r){q=b+r
if(!(q<t))return A.b(a,q)
p=a.charCodeAt(q)
if(48<=p&&p<=57)s=s*16+p-48
else{p|=32
if(97<=p&&p<=102)s=s*16+p-87
else throw A.e(A.a9("Invalid URL encoding"))}}return s},
dE(a,b,c,d,e){var t,s,r,q,p=a.length,o=b
for(;;){if(!(o<c)){t=!0
break}if(!(o<p))return A.b(a,o)
s=a.charCodeAt(o)
r=!0
if(s<=127)if(s!==37)r=s===43
if(r){t=!1
break}++o}if(t)if(B.F===d)return B.i.ae(a,b,c)
else q=new A.bE(B.i.ae(a,b,c))
else{q=A.f([],u.t)
for(o=b;o<c;++o){if(!(o<p))return A.b(a,o)
s=a.charCodeAt(o)
if(s>127)throw A.e(A.a9("Illegal percent encoding in URI"))
if(s===37){if(o+3>p)throw A.e(A.a9("Truncated URI"))
B.b.j(q,A.h6(a,o+1))
o+=2}else if(s===43)B.b.j(q,32)
else B.b.j(q,s)}}u.L.a(q)
return B.bj.cN(q)},
d2:function d2(){},
cj:function cj(){},
cg:function cg(a){this.a=a},
cW:function cW(){},
aw:function aw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
be:function be(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
cp:function cp(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
c5:function c5(a){this.a=a},
cX:function cX(a){this.a=a},
bm:function bm(a){this.a=a},
ci:function ci(a){this.a=a},
cJ:function cJ(){},
d4:function d4(a){this.a=a},
cl:function cl(a,b,c){this.a=a
this.b=b
this.c=c},
h:function h(){},
ag:function ag(){},
q:function q(){},
c_:function c_(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bn:function bn(a){this.a=a},
cY:function cY(a){this.a=a},
eR(a,b,c){A.eM(c,u.H,"T","min")
return Math.min(c.a(a),c.a(b))},
eQ(a,b,c){A.eM(c,u.H,"T","max")
return Math.max(c.a(a),c.a(b))},
d5:function d5(){},
az:function az(a,b){this.a=a
this.b=b},
bI:function bI(a,b){this.a=a
this.b=b},
bB:function bB(a,b){this.a=a
this.b=b},
cn:function cn(a,b,c,d){var _=this
_.b=_.a=$
_.c=a
_.d=b
_.e=c
_.r=_.f=null
_.y=_.x=_.w=!1
_.z=0
_.Q=d},
cf:function cf(a,b,c){var _=this
_.d=a
_.e=b
_.f=null
_.w=_.r=0
_.x=!1
_.y=null
_.z=c
_.Q=0},
a0:function a0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=!1},
L:function L(){},
bk:function bk(){},
bf:function bf(){},
aT:function aT(){},
bl:function bl(){},
bi:function bi(){},
bh:function bh(a){this.b=a},
b8:function b8(){},
ai:function ai(a,b){this.a=a
this.b=b},
R:function R(a,b){this.a=a
this.b=b},
bG:function bG(a,b){this.a=a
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
aE:function aE(a,b){this.a=a
this.b=b},
cE:function cE(a,b,c,d,e,f,g,h,i){var _=this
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
cF:function cF(){},
cG:function cG(){},
cH:function cH(){},
cI:function cI(){},
S:function S(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
hO(a,b,c){var t,s,r,q,p,o,n,m,l,k,j=A.eK(b),i=A.eK(c)
if(a.L(j.a,j.b)!==B.e)return null
if(a.L(i.a,i.b)!==B.e)return null
if(j.S(0,i))return B.aL
t=u.q
s=A.e8(t)
r=A.fv([j,null],t,u.h)
t=s.$ti.c
s.a1(t.a(j))
for(;;){if(!!s.gbz(0)){q=!1
break}p=s.bB()
if(p.S(0,i)){q=!0
break}for(o=A.eI(a,p),n=o.$ti,o=new A.ao(o.a(),n.m("ao<1>")),n=n.c;o.H();){m=o.b
if(m==null)m=n.a(m)
if(r.aO(m))continue
r.A(0,m,p)
s.a1(t.a(m))}}if(!q)return null
l=A.f([],u.j)
k=i
for(;;){if(!(k!=null&&!k.S(0,j)))break
B.b.j(l,new A.c(k.a*8+4,k.b*8+4))
k=r.p(0,k)}t=u.Q
t=A.cC(new A.bg(l,t),t.c)
t.$flags=1
return t},
eI(a,b){return new A.aN(A.hA(a,b),u.d)},
hA(a,b){return function(){var t=a,s=b
var r=0,q=1,p=[],o,n,m,l,k,j,i,h
return function $async$eI(c,d,e){if(d===1){p.push(e)
r=q}for(;;)switch(r){case 0:o=s.a,n=s.b,m=t.c,l=t.d,k=0
case 2:if(!(k<4)){r=4
break}j=B.y[k]
i=o+B.a.X(j.a)
h=n+B.a.X(j.b)
if(i<0||h<0||i>=m||h>=l){r=3
break}if(t.L(i,h)!==B.e){r=3
break}r=5
return c.b=new A.a5(i,h),1
case 5:case 3:++k
r=2
break
case 4:return 0
case 1:return c.c=p.at(-1),3}}}},
eK(a){return new A.a5(B.a.q(a.a/8),B.a.q(a.b/8))},
a5:function a5(a,b){this.a=a
this.b=b},
aH:function aH(a,b,c){this.a=a
this.b=b
this.c=c},
aJ:function aJ(a){this.a=a},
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
b_:function b_(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
cm:function cm(a,b,c){this.a=a
this.b=b
this.c=c},
cq:function cq(a){this.a=a
this.c=this.b=0},
cr:function cr(a,b,c){this.a=a
this.b=b
this.c=c},
cs:function cs(a,b,c){this.a=a
this.b=b
this.c=c},
ct:function ct(a,b,c){this.a=a
this.b=b
this.c=c},
cu:function cu(a,b){this.a=a
this.b=b},
cv:function cv(a,b){this.a=a
this.b=b},
cw:function cw(){},
I:function I(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cM:function cM(a){this.a=a
this.b=$},
cN:function cN(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
cO:function cO(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cP:function cP(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
cQ:function cQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cR:function cR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cS:function cS(){},
H:function H(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aK(a){var t,s,r,q,p,o,n,m,l,k,j
if(a.length===0)throw A.e(A.a9("Sprite needs at least one row"))
t=B.b.gaQ(a).length
s=t*a.length
r=new Uint8Array(s)
for(q=0;p=a.length,q<p;++q){o=a[q]
p=o.length
if(p!==t)throw A.e(A.a9("Sprite rows must share one width"))
for(n=q*t,m=0;m<t;++m){if(!(m<p))return A.b(o,m)
l=o[m]
k=n+m
if(l==="."){if(!(k<s))return A.b(r,k)
r[k]=255}else{j=A.hZ(l,16)
if(!(k<s))return A.b(r,k)
r[k]=j}}}return new A.c2(t,p,r)},
c2:function c2(a,b,c){this.a=a
this.b=b
this.c=c},
fG(){var t=A.ee().p(0,"seed"),s=A.dw(t==null?"":t,null)
if(s!=null)return B.c.C(Math.abs(s),1e5)
return B.a_.cY(1e5)},
ee(){var t=A.aq(A.d(A.d(v.G.window).location).search)
if(t.length<=1)return B.b0
return A.fM(B.i.aW(t,1))},
fF(a){var t
if(a.p(0,"touch")==="1")return!0
if(a.p(0,"touch")==="0")return!1
t=v.G
return A.dd(A.d(A.d(t.window).matchMedia("(pointer: coarse)")).matches)||A.y(A.d(A.d(t.window).navigator).maxTouchPoints)>0},
c1:function c1(a,b,c,d,e,f){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.f=e
_.r=0
_.w=null
_.x=0
_.y=f},
cU:function cU(a){this.a=a},
cV:function cV(a){this.a=a},
co:function co(){this.a=null},
ch:function ch(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=$},
c7:function c7(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.w=_.r=_.f=null
_.x=f},
d1:function d1(a,b){this.a=a
this.b=b},
d_:function d_(a,b){this.a=a
this.b=b},
d0:function d0(a,b){this.a=a
this.b=b},
eU(a){return v.mangledGlobalNames[a]},
i6(a){throw A.w(new A.b6("Field '"+a+"' has been assigned during initialization."),new Error())},
o(){throw A.w(A.fn(""),new Error())},
dP(){throw A.w(A.fm(""),new Error())},
A(a){var t
if(typeof a=="function")throw A.e(A.a9("Attempting to rewrap a JS function."))
t=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.he,a)
t[$.dQ()]=a
return t},
he(a,b,c){u.Z.a(a)
if(A.y(c)>=1)return a.$1(b)
return a.$0()},
dH(a,b,c){var t,s,r,q,p,o,n,m,l=b.a,k=B.a.q((l-c)/8),j=B.a.q((l+c)/8),i=b.b,h=B.a.q((i-c)/8),g=B.a.q((i+c)/8)
for(t=c*c,s=h;s<=g;++s)for(r=s*8,q=r+8,p=k;p<=j;++p){if(a.L(p,s)===B.e)continue
o=p*8
n=l-B.a.V(l,o,o+8)
m=i-B.a.V(i,r,q)
if(n*n+m*m<t)return!0}return!1},
i4(a,b,c,d){var t,s,r,q,p,o,n,m=B.c.V(B.a.aa(c.gn(0)/1.5),1,16),l=c.E(0,1/m)
for(t=l.b,s=t!==0,r=l.a,q=r!==0,p=b,o=0;o<m;++o){if(q){n=new A.c(p.a+r,p.b)
if(!A.dH(a,n,d))p=n}if(s){n=new A.c(p.a,p.b+t)
if(!A.dH(a,n,d))p=n}}return p},
aQ(a,b,c){var t,s,r,q=b.a,p=c.a-q,o=b.b,n=c.b-o,m=Math.sqrt(p*p+n*n)
if(m<0.000001)return!0
t=B.a.aa(m/1)
for(s=1;s<t;++s){r=s/t
if(a.cW(q+p*r,o+n*r))return!1}return!0},
bN(a){var t,s,r
A.y(a)
for(t=0;t<250;++t){s=a^t*2654435769
s=((s^s>>>16)>>>0)*2146121005>>>0
s=((s^s>>>15)>>>0)*2221713035>>>0
s=(s^s>>>16)>>>0
r=A.fo(a,s===0?1:s)
if(A.fu(r))return r}return A.fq(a)},
fo(a,b){var t,s,r,q,p,o,n,m=new A.aJ(b===0?2654435769:b),l=A.bP(480,0,!1,u.S)
for(t=0;t<24;++t){B.b.A(l,t,2)
B.b.A(l,456+t,2)}for(s=0;s<20;++s){r=s*24
B.b.A(l,r,2)
B.b.A(l,r+23,2)}q=6+m.R(0,9)
A.fp(l,m,q)
p=9+m.R(0,5)
for(o=0;o<p;++o)A.ft(l,1+m.R(0,10),1+m.R(0,18),m.R(0,5))
n=1+((m.D()>>>8)/16777216<0.3?1:0)
for(o=0;o<n;++o)A.t(l,1+m.R(0,10),2+m.R(0,16),B.l,!0)
A.cz(l,2,q)
A.cz(l,21,q)
return new A.ad(a,b,24,20,l,A.e3(m,l,q),A.cA(2,q),A.cA(21,q))},
fp(a,b,c){var t,s,r,q,p,o,n,m,l,k=b.R(0,4)
if(k===3)t=c<4||c>15
else t=!1
if(t)k=1
s=A.f([],u.j)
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
A.t(a,m,l,B.k,!0)}if(k===3)A.t(a,11,c,B.h,!0)},
ft(a,b,c,d){var t,s,r,q,p,o=u.j
switch(d){case 0:t=A.f([B.d],o)
break
case 1:t=A.f([B.d,B.p],o)
break
case 2:t=A.f([B.d,B.t],o)
break
case 3:t=A.f([B.d,B.t,B.S],o)
break
default:t=A.f([B.d,B.p,B.t,B.S],o)}for(o=t.length,s=0;s<t.length;t.length===o||(0,A.x)(t),++s){r=t[s]
q=b+B.a.X(r.a)
p=c+B.a.X(r.b)
if(q>=23||p>=19)continue
A.t(a,q,p,B.h,!0)}},
t(a,b,c,d,e){var t,s,r,q,p,o
if(b<1||b>22||c<1||c>18)return
for(t=A.fw([b,23-b],u.S),t=A.fN(t,t.r,t.$ti.c),s=d.a,r=c*24,q=t.$ti.c;t.H();){p=t.d
o=r+(p==null?q.a(p):p)
if(e){if(!(o>=0&&o<480))return A.b(a,o)
p=a[o]!==0}else p=!1
if(p)continue
B.b.A(a,o,s)}},
cz(a,b,c){var t,s,r,q,p,o
for(t=-1;t<=1;++t)for(s=c+t,r=s>=1,q=s>18,p=-1;p<=1;++p){o=b+p
if(o<1||o>22||!r||q)continue
B.b.A(a,s*24+o,0)}},
e3(a,b,c){var t,s,r,q,p,o=A.f([],u.w),n=[B.q,B.q,B.q,B.q,B.H,B.H,B.I,B.I,B.a0,B.a3,B.a4,B.a1,B.a2]
for(t=n.length,s=0;s<70;++s){r=1+a.R(0,22)
q=1+a.R(0,18)
p=q*24+r
if(!(p>=0&&p<480))return A.b(b,p)
if(b[p]!==0)continue
if(Math.abs(r-2)<=1&&Math.abs(q-c)<=1)continue
if(Math.abs(r-21)<=1&&Math.abs(q-c)<=1)continue
p=a.R(0,13)
if(!(p>=0&&p<t))return A.b(n,p)
B.b.j(o,new A.bG(n[p],new A.c(r*8+2+a.R(0,5),q*8+3+a.R(0,4))))}return o},
fu(a){var t,s,r,q=a.r,p=B.a.q(q.b/8),o=a.w,n=B.a.q(o.b/8),m=B.a.q(q.a/8),l=B.a.q(o.a/8)
if(a.L(m,p)!==B.e||a.L(l,n)!==B.e)return!1
for(t=0,s=1;s<19;++s)for(r=1;r<23;++r)if(a.L(r,s)!==B.e)++t
if(t<40||t>150)return!1
if(A.e5(a,m,p)<2)return!1
if(A.e5(a,l,n)<2)return!1
if(!A.e4(a,m,p))return!1
if(!A.e4(a,l,n))return!1
if(A.aQ(a,q,o))return!1
if(!A.fr(a,m,p,l,n))return!1
if(A.fs(a)>0.86)return!1
return!0},
e5(a,b,c){var t,s,r
for(t=0,s=0;s<4;++s){r=B.y[s]
if(a.L(b+B.a.X(r.a),c+B.a.X(r.b))===B.e)++t}return t},
e4(a,b,c){var t,s,r,q,p,o
for(t=-4;t<=4;++t)for(s=c+t,r=s>=1,q=s>18,p=-4;p<=4;++p){o=b+p
if(o<1||o>22||!r||q)continue
if(a.L(o,s)!==B.e)return!0}return!1},
fr(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=u.S,k=A.e8(l),j=A.bO(l),i=c*24+b,h=e*24+d
l=k.$ti.c
k.a1(l.a(i))
j.j(0,i)
while(!k.gbz(0)){t=k.bB()
if(t===h)return!0
s=B.c.C(t,24)
r=B.c.a_(t,24)
for(q=0;q<4;++q){p=B.y[q]
o=s+B.a.X(p.a)
n=r+B.a.X(p.b)
if(o<0||n<0||o>=24||n>=20)continue
if(a.L(o,n)!==B.e)continue
m=n*24+o
if(j.j(0,m))k.a1(l.a(m))}}return!1},
fs(a){var t,s,r
for(t=0,s=1;s<19;++s)for(r=1;r<23;++r)if(a.L(r,s)===B.e)++t
return t/396},
fq(a){var t,s,r,q,p=A.bP(480,0,!1,u.S)
for(t=0;t<24;++t){B.b.A(p,t,2)
B.b.A(p,456+t,2)}for(s=0;s<20;++s){r=s*24
B.b.A(p,r,2)
B.b.A(p,r+23,2)}for(q=-2;q<=2;++q)A.t(p,10,10+q,B.k,!1)
A.t(p,4,5,B.h,!1)
A.t(p,4,14,B.h,!1)
A.t(p,5,5,B.h,!1)
A.t(p,3,6,B.h,!1)
A.t(p,3,13,B.h,!1)
A.t(p,9,4,B.h,!1)
A.t(p,9,15,B.h,!1)
A.t(p,8,6,B.h,!1)
A.t(p,8,13,B.h,!1)
A.t(p,8,3,B.l,!1)
A.t(p,8,16,B.l,!1)
A.t(p,7,4,B.l,!1)
A.t(p,7,15,B.l,!1)
A.t(p,9,7,B.k,!1)
A.t(p,9,13,B.k,!1)
A.t(p,6,8,B.h,!1)
A.t(p,6,12,B.h,!1)
A.cz(p,2,10)
A.cz(p,21,10)
r=(a^24301)>>>0
return new A.ad(a,a,24,20,p,A.e3(new A.aJ(r===0?2654435769:r),p,10),A.cA(2,10),A.cA(21,10))},
cA(a,b){return new A.c(a*8+4,b*8+4)},
u(a,b,c,d,e,f,g){var t,s,r,q,p,o,n,m,l,k,j,i
for(t=new A.c_(b.toUpperCase()),s=(3+g)*f,r=(5+g*2)*f,q=d,p=c;t.H();){o=t.d
if(o===10){q+=r
p=c
continue}n=B.b1.p(0,A.aI(o))
if(n==null)n=B.K
for(m=n.length,l=0;l<5;++l)for(k=q+l*f,j=0;j<3;++j){if(!(l<m))return A.b(n,l)
i=n[l]
if(!(j<i.length))return A.b(i,j)
if(i[j]==="#")a.l(p+j*f,k,f,f,e)}p+=s}},
aa(a,b,c){var t,s,r,q,p
for(t=a.split("\n"),s=t.length,r=0,q=0;q<s;++q){p=t[q].length
if(p>r)r=p}if(r===0)return 0
return r*(3+c)*b-c*b},
F(a,b,c,d,e){A.u(a,b,B.c.a_(a.a-A.aa(b,e,1),2),c,d,e,1)},
i0(){var t,s,r,q,p=v.G,o=A.U(A.d(p.document).querySelector("#screen"))
if(o==null)throw A.e(A.eh("Missing #screen canvas"))
t=A.U(o.getContext("2d"))
t.toString
t=new A.ch(o,t)
t.bK(o)
s=new A.cm(320,240,new Uint8Array(76800))
r=new A.cM(s)
r.b=new A.cq(s)
s=u.N
s=new A.c7(A.bO(s),A.bO(s),A.bO(s),A.bO(s),A.e6(u.S,s),B.d)
A.d(p.window).addEventListener("keydown",A.A(s.gcm()))
A.d(p.window).addEventListener("keyup",A.A(s.gco()))
A.d(p.window).addEventListener("blur",A.A(s.gcg()))
s.bO()
s.bN("touch-fire","fire")
s.a7("touch-start","start")
s.a7("touch-view","view")
s.a7("touch-pause","pause")
s.a7("touch-mute","mute")
s.a7("touch-map","map")
A.d(p.window).addEventListener("pointermove",A.A(s.gcs()))
q=s.gcq()
A.d(p.window).addEventListener("pointerup",A.A(q))
A.d(p.window).addEventListener("pointercancel",A.A(q))
A.d(p.document).addEventListener("contextmenu",A.A(s.gai()))
p=A.fG()
q=new A.cn(B.a5,B.r,B.j,A.f([],u.o))
q.a=p
q.b=A.bN(p)
q=new A.c1(t,r,s,new A.co(),q,B.x)
q.c8()
q.bI()}},B={}
var w=[A,J,B]
var $={}
A.ds.prototype={}
J.bK.prototype={
S(a,b){return a===b},
gJ(a){return A.bd(a)},
k(a){return"Instance of '"+A.bZ(a)+"'"},
gK(a){return A.a_(A.dF(this))}}
J.bM.prototype={
k(a){return String(a)},
gJ(a){return a?519018:218159},
gK(a){return A.a_(u.y)},
$ik:1,
$iV:1}
J.b0.prototype={
S(a,b){return null==b},
k(a){return"null"},
gJ(a){return 0},
$ik:1}
J.b3.prototype={$ip:1}
J.a3.prototype={
gJ(a){return 0},
k(a){return String(a)}}
J.bY.prototype={}
J.aj.prototype={}
J.a2.prototype={
k(a){var t=a[$.eW()]
if(t==null)t=a[$.dQ()]
if(t==null)return this.bJ(a)
return"JavaScript function for "+J.bz(t)},
$iX:1}
J.b2.prototype={
gJ(a){return 0},
k(a){return String(a)}}
J.b4.prototype={
gJ(a){return 0},
k(a){return String(a)}}
J.l.prototype={
j(a,b){A.J(a).c.a(b)
a.$flags&1&&A.z(a,29)
a.push(b)},
bC(a,b){A.J(a).m("V(1)").a(b)
a.$flags&1&&A.z(a,16)
this.bq(a,b,!0)},
bq(a,b,c){var t,s,r,q,p
A.J(a).m("V(1)").a(b)
t=[]
s=a.length
for(r=0;r<s;++r){q=a[r]
if(!b.$1(q))t.push(q)
if(a.length!==s)throw A.e(A.a1(a))}p=t.length
if(p===s)return
this.sn(a,p)
for(r=0;r<t.length;++r)a[r]=t[r]},
bw(a,b){A.J(a).m("h<1>").a(b)
a.$flags&1&&A.z(a,"addAll",2)
this.bM(a,b)
return},
bM(a,b){var t,s
u.n.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.e(A.a1(a))
for(s=0;s<t;++s)a.push(b[s])},
I(a){a.$flags&1&&A.z(a,"clear","clear")
a.length=0},
cX(a,b){var t,s=A.bP(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.A(s,t,A.r(a[t]))
return s.join(b)},
N(a,b){var t,s,r
A.J(a).m("1(1,1)").a(b)
t=a.length
if(t===0)throw A.e(A.dr())
if(0>=t)return A.b(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.e(A.a1(a))}return s},
cR(a,b,c,d){var t,s,r
d.a(b)
A.J(a).af(d).m("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.e(A.a1(a))}return s},
a6(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gaQ(a){if(a.length>0)return a[0]
throw A.e(A.dr())},
aU(a,b,c,d,e){var t,s,r,q
A.J(a).m("h<1>").a(d)
a.$flags&2&&A.z(a,5)
A.cK(b,c,a.length)
t=c-b
if(t===0)return
A.dx(e,"skipCount")
s=d
r=J.cb(s)
if(e+t>r.gn(s))throw A.e(A.fh())
if(e<b)for(q=t-1;q>=0;--q)a[b+q]=r.p(s,e+q)
else for(q=0;q<t;++q)a[b+q]=r.p(s,e+q)},
ar(a,b){var t,s,r,q,p,o=A.J(a)
o.m("a(1,1)?").a(b)
a.$flags&2&&A.z(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.hn()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.d6()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.hK(b,2))
if(q>0)this.cB(a,q)},
bH(a){return this.ar(a,null)},
cB(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
k(a){return A.cx(a,"[","]")},
gW(a){return new J.aS(a,a.length,A.J(a).m("aS<1>"))},
gJ(a){return A.bd(a)},
gn(a){return a.length},
sn(a,b){a.$flags&1&&A.z(a,"set length","change the length of")
if(b>a.length)A.J(a).c.a(null)
a.length=b},
p(a,b){if(!(b>=0&&b<a.length))throw A.e(A.df(a,b))
return a[b]},
A(a,b,c){A.J(a).c.a(c)
a.$flags&2&&A.z(a)
if(!(b>=0&&b<a.length))throw A.e(A.df(a,b))
a[b]=c},
$ih:1,
$ii:1}
J.bL.prototype={
d2(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.bZ(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.cy.prototype={}
J.aS.prototype={
gM(){var t=this.d
return t==null?this.$ti.c.a(t):t},
H(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.x(r)
throw A.e(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iM:1}
J.aB.prototype={
U(a,b){var t
A.ey(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gao(b)
if(this.gao(a)===t)return 0
if(this.gao(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gao(a){return a===0?1/a<0:a<0},
gaV(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
X(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.e(A.aM(""+a+".toInt()"))},
aa(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.e(A.aM(""+a+".ceil()"))},
q(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.e(A.aM(""+a+".floor()"))},
i(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.e(A.aM(""+a+".round()"))},
V(a,b,c){if(this.U(b,c)>0)throw A.e(A.hI(b))
if(this.U(a,b)<0)return b
if(this.U(a,c)>0)return c
return a},
a0(a,b){var t
if(b>20)throw A.e(A.ah(b,0,20,"fractionDigits",null))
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
a_(a,b){return(a|0)===a?a/b|0:this.cG(a,b)},
cG(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.e(A.aM("Result of truncating division is "+A.r(t)+": "+A.r(a)+" ~/ "+b))},
cF(a,b){var t
if(a>0)t=this.cE(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
cE(a,b){return b>31?0:a>>>b},
gK(a){return A.a_(u.H)},
$iW:1,
$in:1,
$iB:1}
J.aA.prototype={
gaV(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
gK(a){return A.a_(u.S)},
$ik:1,
$ia:1}
J.b1.prototype={
gK(a){return A.a_(u.i)},
$ik:1}
J.ac.prototype={
ae(a,b,c){return a.substring(b,A.cK(b,c,a.length))},
aW(a,b){return this.ae(a,b,null)},
E(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.e(B.Z)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
aS(a,b,c){var t=b-a.length
if(t<=0)return a
return this.E(c,t)+a},
cS(a,b){var t=a.indexOf(b,0)
return t},
U(a,b){var t
A.aq(b)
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
gK(a){return A.a_(u.N)},
gn(a){return a.length},
$ik:1,
$iW:1,
$iea:1,
$im:1}
A.b6.prototype={
k(a){return"LateInitializationError: "+this.a}}
A.bE.prototype={
gn(a){return this.a.length},
p(a,b){var t=this.a
if(!(b>=0&&b<t.length))return A.b(t,b)
return t.charCodeAt(b)}}
A.cT.prototype={}
A.aY.prototype={}
A.aC.prototype={
gW(a){var t=this
return new A.ae(t,t.gn(t),A.a7(t).m("ae<1>"))}}
A.ae.prototype={
gM(){var t=this.d
return t==null?this.$ti.c.a(t):t},
H(){var t,s=this,r=s.a,q=J.cb(r),p=q.gn(r)
if(s.b!==p)throw A.e(A.a1(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.a6(r,t);++s.c
return!0},
$iM:1}
A.D.prototype={}
A.ak.prototype={
A(a,b,c){A.a7(this).m("ak.E").a(c)
throw A.e(A.aM("Cannot modify an unmodifiable list"))}}
A.aL.prototype={}
A.bg.prototype={
gn(a){return J.cd(this.a)},
a6(a,b){var t=this.a,s=J.cb(t)
return s.a6(t,s.gn(t)-1-b)}}
A.ay.prototype={
k(a){return A.du(this)},
A(a,b,c){var t=A.a7(this)
t.c.a(b)
t.y[1].a(c)
A.fb()},
$iN:1}
A.aW.prototype={
gn(a){return this.b.length},
aO(a){if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
p(a,b){if(!this.aO(b))return null
return this.b[this.a[b]]},
am(a,b){var t,s,r,q,p=this
p.$ti.m("~(1,2)").a(b)
t=p.$keys
if(t==null){t=Object.keys(p.a)
p.$keys=t}t=t
s=p.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])}}
A.bo.prototype={
gM(){var t=this.d
return t==null?this.$ti.c.a(t):t},
H(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iM:1}
A.aZ.prototype={
aC(){var t=this,s=t.$map
if(s==null){s=new A.b5(t.$ti.m("b5<1,2>"))
A.eN(t.a,s)
t.$map=s}return s},
p(a,b){return this.aC().p(0,b)},
am(a,b){this.$ti.m("~(1,2)").a(b)
this.aC().am(0,b)},
gn(a){return this.aC().a}}
A.aV.prototype={}
A.aX.prototype={
gn(a){return this.b},
gW(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bo(t,t.length,s.$ti.m("bo<1>"))},
v(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.bJ.prototype={
S(a,b){if(b==null)return!1
return b instanceof A.ab&&this.a.S(0,b.a)&&A.dK(this)===A.dK(b)},
gJ(a){return A.dv(this.a,A.dK(this))},
k(a){var t=B.b.cX([A.a_(this.$ti.c)],", ")
return this.a.k(0)+" with "+("<"+t+">")}}
A.ab.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.hY(A.de(this.a),this.$ti)}}
A.bj.prototype={}
A.C.prototype={
k(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.eV(s==null?"unknown":s)+"'"},
$iX:1,
gd5(){return this},
$C:"$1",
$R:1,
$D:null}
A.bC.prototype={$C:"$0",$R:0}
A.bD.prototype={$C:"$2",$R:2}
A.c4.prototype={}
A.c3.prototype={
k(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.eV(t)+"'"}}
A.ax.prototype={
S(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.ax))return!1
return this.$_target===b.$_target&&this.a===b.a},
gJ(a){return(A.dO(this.a)^A.bd(this.$_target))>>>0},
k(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.bZ(this.a)+"'")}}
A.cL.prototype={
k(a){return"RuntimeError: "+this.a}}
A.Y.prototype={
gn(a){return this.a},
aO(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else{s=this.cT(a)
return s}},
cT(a){var t=this.d
if(t==null)return!1
return this.ab(this.bh(t,a),a)>=0},
p(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.cU(b)},
cU(a){var t,s,r=this.d
if(r==null)return null
t=this.bh(r,a)
s=this.ab(t,a)
if(s<0)return null
return t[s].b},
A(a,b,c){var t,s,r,q,p,o,n=this,m=A.a7(n)
m.c.a(b)
m.y[1].a(c)
if(typeof b=="string"){t=n.b
n.aX(t==null?n.b=n.aK():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=n.c
n.aX(s==null?n.c=n.aK():s,b,c)}else{r=n.d
if(r==null)r=n.d=n.aK()
q=n.an(b)
p=r[q]
if(p==null)r[q]=[n.av(b,c)]
else{o=n.ab(p,b)
if(o>=0)p[o].b=c
else p.push(n.av(b,c))}}},
ap(a,b){if((b&0x3fffffff)===b)return this.bL(this.c,b)
else return this.cV(b)},
cV(a){var t,s,r,q,p=this,o=p.d
if(o==null)return null
t=p.an(a)
s=o[t]
r=p.ab(s,a)
if(r<0)return null
q=s.splice(r,1)[0]
p.aY(q)
if(s.length===0)delete o[t]
return q.b},
am(a,b){var t,s,r=this
A.a7(r).m("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.e(A.a1(r))
t=t.c}},
aX(a,b,c){var t,s=A.a7(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.av(b,c)
else t.b=c},
bL(a,b){var t
if(a==null)return null
t=a[b]
if(t==null)return null
this.aY(t)
delete a[b]
return t.b},
au(){this.r=this.r+1&1073741823},
av(a,b){var t=this,s=A.a7(t),r=new A.cB(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else{s=t.f
s.toString
r.d=s
t.f=s.c=r}++t.a
t.au()
return r},
aY(a){var t=this,s=a.d,r=a.c
if(s==null)t.e=r
else s.c=r
if(r==null)t.f=s
else r.d=s;--t.a
t.au()},
an(a){return J.av(a)&1073741823},
bh(a,b){return a[this.an(b)]},
ab(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.dn(a[s].a,b))return s
return-1},
k(a){return A.du(this)},
aK(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$idt:1}
A.cB.prototype={}
A.b5.prototype={
an(a){return A.hJ(a)&1073741823},
ab(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.dn(a[s].a,b))return s
return-1}}
A.di.prototype={
$1(a){return this.a(a)},
$S:6}
A.dj.prototype={
$2(a,b){return this.a(a,b)},
$S:7}
A.dk.prototype={
$1(a){return this.a(A.aq(a))},
$S:8}
A.aF.prototype={
gK(a){return B.b7},
$ik:1}
A.bb.prototype={}
A.bQ.prototype={
gK(a){return B.b8},
$ik:1}
A.aG.prototype={
gn(a){return a.length},
$iG:1}
A.b9.prototype={
p(a,b){A.Z(b,a,a.length)
return a[b]},
A(a,b,c){A.ap(c)
a.$flags&2&&A.z(a)
A.Z(b,a,a.length)
a[b]=c},
$ih:1,
$ii:1}
A.ba.prototype={
A(a,b,c){A.y(c)
a.$flags&2&&A.z(a)
A.Z(b,a,a.length)
a[b]=c},
$ih:1,
$ii:1}
A.bR.prototype={
gK(a){return B.b9},
$ik:1}
A.bS.prototype={
gK(a){return B.ba},
$ik:1}
A.bT.prototype={
gK(a){return B.bb},
p(a,b){A.Z(b,a,a.length)
return a[b]},
$ik:1}
A.bU.prototype={
gK(a){return B.bc},
p(a,b){A.Z(b,a,a.length)
return a[b]},
$ik:1}
A.bV.prototype={
gK(a){return B.bd},
p(a,b){A.Z(b,a,a.length)
return a[b]},
$ik:1}
A.bW.prototype={
gK(a){return B.bf},
p(a,b){A.Z(b,a,a.length)
return a[b]},
$ik:1}
A.bX.prototype={
gK(a){return B.bg},
p(a,b){A.Z(b,a,a.length)
return a[b]},
$ik:1}
A.af.prototype={
gK(a){return B.bh},
gn(a){return a.length},
p(a,b){A.Z(b,a,a.length)
return a[b]},
$ik:1,
$iaf:1,
$idz:1}
A.bc.prototype={
gK(a){return B.bi},
gn(a){return a.length},
p(a,b){A.Z(b,a,a.length)
return a[b]},
$ik:1,
$idA:1}
A.bq.prototype={}
A.br.prototype={}
A.bs.prototype={}
A.bt.prototype={}
A.P.prototype={
m(a){return A.d8(v.typeUniverse,this,a)},
af(a){return A.h3(v.typeUniverse,this,a)}}
A.c8.prototype={}
A.ca.prototype={
k(a){return A.E(this.a,null)}}
A.d3.prototype={
k(a){return this.a}}
A.bv.prototype={}
A.ao.prototype={
gM(){var t=this.b
return t==null?this.$ti.c.a(t):t},
cC(a,b){var t,s,r
a=A.y(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
H(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.H()){p.b=t.gM()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.cC(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.ep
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
p.a=A.ep
throw o
return!1}if(0>=q.length)return A.b(q,-1)
p.a=q.pop()
n=1
continue}throw A.e(A.eh("sync*"))}return!1},
d7(a){var t,s,r=this
if(a instanceof A.aN){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.b.j(s,r.a)
r.a=t
return 2}else{r.d=J.dp(a)
return 2}},
$iM:1}
A.aN.prototype={
gW(a){return new A.ao(this.a(),this.$ti.m("ao<1>"))}}
A.al.prototype={
gW(a){var t=this,s=new A.am(t,t.r,t.$ti.m("am<1>"))
s.c=t.e
return s},
gn(a){return this.a},
v(a,b){var t,s
if(b!=="__proto__"){t=this.b
if(t==null)return!1
return u.g.a(t[b])!=null}else{s=this.bR(b)
return s}},
bR(a){var t=this.d
if(t==null)return!1
return this.aB(t[B.i.gJ(a)&1073741823],a)>=0},
j(a,b){var t,s,r=this
r.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.aZ(t==null?r.b=A.dB():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.aZ(s==null?r.c=A.dB():s,b)}else return r.a1(b)},
a1(a){var t,s,r,q=this
q.$ti.c.a(a)
t=q.d
if(t==null)t=q.d=A.dB()
s=J.av(a)&1073741823
r=t[s]
if(r==null)t[s]=[q.aL(a)]
else{if(q.aB(r,a)>=0)return!1
r.push(q.aL(a))}return!0},
ap(a,b){var t=this
if(typeof b=="string"&&b!=="__proto__")return t.bp(t.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return t.bp(t.c,b)
else return t.cz(b)},
cz(a){var t,s,r,q,p=this.d
if(p==null)return!1
t=J.av(a)&1073741823
s=p[t]
r=this.aB(s,a)
if(r<0)return!1
q=s.splice(r,1)[0]
if(0===s.length)delete p[t]
this.bu(q)
return!0},
I(a){var t=this
if(t.a>0){t.b=t.c=t.d=t.e=t.f=null
t.a=0
t.aJ()}},
aZ(a,b){this.$ti.c.a(b)
if(u.g.a(a[b])!=null)return!1
a[b]=this.aL(b)
return!0},
bp(a,b){var t
if(a==null)return!1
t=u.g.a(a[b])
if(t==null)return!1
this.bu(t)
delete a[b]
return!0},
aJ(){this.r=this.r+1&1073741823},
aL(a){var t,s=this,r=new A.c9(s.$ti.c.a(a))
if(s.e==null)s.e=s.f=r
else{t=s.f
t.toString
r.c=t
s.f=t.b=r}++s.a
s.aJ()
return r},
bu(a){var t=this,s=a.c,r=a.b
if(s==null)t.e=r
else s.b=r
if(r==null)t.f=s
else r.c=s;--t.a
t.aJ()},
aB(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.dn(a[s].a,b))return s
return-1},
$ie7:1}
A.c9.prototype={}
A.am.prototype={
gM(){var t=this.d
return t==null?this.$ti.c.a(t):t},
H(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.e(A.a1(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.m("1?").a(s.a)
t.c=s.b
return!0}},
$iM:1}
A.j.prototype={
gW(a){return new A.ae(a,this.gn(a),A.at(a).m("ae<j.E>"))},
a6(a,b){return this.p(a,b)},
cQ(a,b,c,d){var t,s,r=A.at(a)
r.m("j.E?").a(d)
t=d==null?r.m("j.E").a(d):d
A.cK(b,c,this.gn(a))
for(s=b;s<c;++s)this.A(a,s,t)},
k(a){return A.cx(a,"[","]")},
$ih:1,
$ii:1}
A.aD.prototype={
gn(a){return this.a},
k(a){return A.du(this)},
$iN:1}
A.cD.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.r(a)
s.a=(s.a+=t)+": "
t=A.r(b)
s.a+=t},
$S:9}
A.b7.prototype={
gW(a){var t=this
return new A.bp(t,t.c,t.d,t.b,t.$ti.m("bp<1>"))},
gbz(a){return this.b===this.c},
gn(a){return(this.c-this.b&this.a.length-1)>>>0},
a6(a,b){var t,s,r=this,q=r.gn(0)
if(0>b||b>=q)A.cc(A.dq(b,q,r,null,"index"))
q=r.a
t=q.length
s=(r.b+b&t-1)>>>0
if(!(s>=0&&s<t))return A.b(q,s)
s=q[s]
return s==null?r.$ti.c.a(s):s},
k(a){return A.cx(this,"{","}")},
bB(){var t,s,r=this,q=r.b
if(q===r.c)throw A.e(A.dr());++r.d
t=r.a
if(!(q<t.length))return A.b(t,q)
s=t[q]
if(s==null)s=r.$ti.c.a(s)
B.b.A(t,q,null)
r.b=(r.b+1&r.a.length-1)>>>0
return s},
a1(a){var t,s,r,q,p=this,o=p.$ti
o.c.a(a)
B.b.A(p.a,p.c,a)
t=p.c
s=p.a.length
t=(t+1&s-1)>>>0
p.c=t
if(p.b===t){r=A.bP(s*2,null,!1,o.m("1?"))
o=p.a
t=p.b
q=o.length-t
B.b.aU(r,0,q,o,t)
B.b.aU(r,q,q+p.b,p.a,0)
p.b=0
p.c=p.a.length
p.a=r}++p.d}}
A.bp.prototype={
gM(){var t=this.e
return t==null?this.$ti.c.a(t):t},
H(){var t,s,r=this,q=r.a
if(r.c!==q.d)A.cc(A.a1(q))
t=r.d
if(t===r.b){r.e=null
return!1}q=q.a
s=q.length
if(!(t<s))return A.b(q,t)
r.e=q[t]
r.d=(t+1&s-1)>>>0
return!0},
$iM:1}
A.a4.prototype={
k(a){return A.cx(this,"{","}")},
$ih:1,
$ic0:1}
A.bu.prototype={}
A.db.prototype={
$0(){var t,s
try{t=new TextDecoder("utf-8",{fatal:true})
return t}catch(s){}return null},
$S:3}
A.da.prototype={
$0(){var t,s
try{t=new TextDecoder("utf-8",{fatal:false})
return t}catch(s){}return null},
$S:3}
A.aU.prototype={}
A.bF.prototype={}
A.bH.prototype={}
A.c6.prototype={}
A.cZ.prototype={
cN(a){return new A.d9(this.a).bS(u.L.a(a),0,null,!0)}}
A.d9.prototype={
bS(a,b,c,d){var t,s,r,q,p,o,n,m=this
u.L.a(a)
t=A.cK(b,c,J.cd(a))
if(b===t)return""
if(a instanceof Uint8Array){s=a
r=s
q=0}else{r=A.h8(a,b,t)
t-=b
q=b
b=0}if(t-b>=15){p=m.a
o=A.h7(p,r,b,t)
if(o!=null){if(!p)return o
if(o.indexOf("\ufffd")<0)return o}}o=m.aw(r,b,t,!0)
p=m.b
if((p&1)!==0){n=A.h9(p)
m.b=0
throw A.e(A.e0(n,a,q+m.c))}return o},
aw(a,b,c,d){var t,s,r=this
if(c-b>1000){t=B.c.a_(b+c,2)
s=r.aw(a,b,t,!1)
if((r.b&1)!==0)return s
return s+r.aw(a,t,c,d)}return r.cO(a,b,c,d)},
cO(a,b,c,a0){var t,s,r,q,p,o,n,m,l=this,k="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",j=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",i=65533,h=l.b,g=l.c,f=new A.bn(""),e=b+1,d=a.length
if(!(b>=0&&b<d))return A.b(a,b)
t=a[b]
A:for(s=l.a;;){for(;;e=p){if(!(t>=0&&t<256))return A.b(k,t)
r=k.charCodeAt(t)&31
g=h<=32?t&61694>>>r:(t&63|g<<6)>>>0
q=h+r
if(!(q>=0&&q<144))return A.b(j,q)
h=j.charCodeAt(q)
if(h===0){q=A.aI(g)
f.a+=q
if(e===c)break A
break}else if((h&1)!==0){if(s)switch(h){case 69:case 67:q=A.aI(i)
f.a+=q
break
case 65:q=A.aI(i)
f.a+=q;--e
break
default:q=A.aI(i)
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
q=A.aI(a[m])
f.a+=q}else{q=A.fH(a,e,o)
f.a+=q}if(o===c)break A
e=p}else e=p}if(a0&&h>32)if(s){d=A.aI(i)
f.a+=d}else{l.b=77
l.c=c
return""}l.b=h
l.c=g
d=f.a
return d.charCodeAt(0)==0?d:d}}
A.d2.prototype={
k(a){return this.a2()}}
A.cj.prototype={}
A.cg.prototype={
k(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.ck(t)
return"Assertion failed"}}
A.cW.prototype={}
A.aw.prototype={
gaA(){return"Invalid argument"+(!this.a?"(s)":"")},
gaz(){return""},
k(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.r(q),o=t.gaA()+r+p
if(!t.a)return o
return o+t.gaz()+": "+A.ck(t.gaR())},
gaR(){return this.b}}
A.be.prototype={
gaR(){return A.ez(this.b)},
gaA(){return"RangeError"},
gaz(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.r(r):""
else if(r==null)t=": Not greater than or equal to "+A.r(s)
else if(r>s)t=": Not in inclusive range "+A.r(s)+".."+A.r(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.r(s)
return t}}
A.cp.prototype={
gaR(){return A.y(this.b)},
gaA(){return"RangeError"},
gaz(){if(A.y(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gn(a){return this.f}}
A.c5.prototype={
k(a){return"Unsupported operation: "+this.a}}
A.cX.prototype={
k(a){return"UnimplementedError: "+this.a}}
A.bm.prototype={
k(a){return"Bad state: "+this.a}}
A.ci.prototype={
k(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.ck(t)+"."}}
A.cJ.prototype={
k(a){return"Out of Memory"}}
A.d4.prototype={
k(a){return"Exception: "+this.a}}
A.cl.prototype={
k(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException",r=this.c
return r!=null?s+(" (at offset "+A.r(r)+")"):s}}
A.h.prototype={
gn(a){var t,s=this.gW(this)
for(t=0;s.H();)++t
return t},
a6(a,b){var t,s
A.dx(b,"index")
t=this.gW(this)
for(s=b;t.H();){if(s===0)return t.gM();--s}throw A.e(A.dq(b,b-s,this,null,"index"))},
k(a){return A.fi(this,"(",")")}}
A.ag.prototype={
gJ(a){return A.q.prototype.gJ.call(this,0)},
k(a){return"null"}}
A.q.prototype={$iq:1,
S(a,b){return this===b},
gJ(a){return A.bd(this)},
k(a){return"Instance of '"+A.bZ(this)+"'"},
gK(a){return A.hS(this)},
toString(){return this.k(this)}}
A.c_.prototype={
gM(){return this.d},
H(){var t,s,r,q=this,p=q.b=q.c,o=q.a,n=o.length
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
$iM:1}
A.bn.prototype={
gn(a){return this.a.length},
k(a){var t=this.a
return t.charCodeAt(0)==0?t:t}}
A.cY.prototype={
$2(a,b){var t,s,r,q
u.f.a(a)
A.aq(b)
t=B.i.cS(b,"=")
if(t===-1){if(b!=="")a.A(0,A.dE(b,0,b.length,this.a,!0),"")}else if(t!==0){s=B.i.ae(b,0,t)
r=B.i.aW(b,t+1)
q=this.a
a.A(0,A.dE(s,0,s.length,q,!0),A.dE(r,0,r.length,q,!0))}return a},
$S:10}
A.d5.prototype={
cY(a){if(a<=0||a>4294967296)throw A.e(A.fD("max must be in range 0 < max \u2264 2^32, was "+a))
return Math.random()*a>>>0}}
A.az.prototype={
a2(){return"GameScreen."+this.b}}
A.bI.prototype={
a2(){return"GameMode."+this.b}}
A.bB.prototype={
a2(){return"CameraMode."+this.b}}
A.cn.prototype={
ad(){var t,s,r,q,p,o=this,n=o.a
n===$&&A.o()
t=A.f([],u.W)
s=A.f([],u.b)
r=A.f([],u.I)
q=A.f([],u.o)
p=A.cC(B.a9,u.S)
n=new A.cE(n,A.i5(),p,t,s,r,B.z,q,new A.aJ(334494))
n.b0(0)
o.f=n
n=(o.a^24301)>>>0
t=A.f([],u.j)
o.r=new A.cf(new A.aJ(n===0?2654435769:n),t,new A.c(-999,-999))
B.b.I(o.Q)
o.c=B.v},
bD(){var t=this.Q,s=A.cC(t,u.p)
B.b.I(t)
return s},
bF(a,b){var t,s,r,q,p,o,n,m=this,l=1e5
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
m.b=A.bN(t)}if(b.e)m.ad()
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
o=s.d4(a,q[0],r,p)}else o=new A.aH(b.c,b.d,null)
t.d3(a,new A.aH(b.a,b.b,null),o)
s=t.at
n=A.cC(s,u.p)
B.b.I(s)
B.b.bw(m.Q,n)
if(t.x===B.B)m.c=B.w
break
case 2:if(b.w||b.e)m.c=B.v
else if(b.z){t=m.a
t===$&&A.o()
t=B.c.C(t+7919,l)
m.a=t
m.b=A.bN(t)
m.ad()}break
case 3:if(b.e||b.z){t=m.a
t===$&&A.o()
t=B.c.C(t+7919,l)
m.a=t
m.b=A.bN(t)
m.ad()}break}}}
A.cf.prototype={
d4(a,b,c,d){var t,s,r,q,p,o,n=this
if(c!==n.y){n.y=c
B.b.I(n.e)
n.f=null
n.w=n.r=0
n.x=!1
n.Q=0
n.z=new A.c(-999,-999)}if(!d.e||!b.e)return B.b5
t=b.b.T(0,d.b)
s=t.gn(0)
r=s>0.000001&&A.aQ(c,d.b,b.b)
if(r){if(!n.x)n.w=0.32
n.w=Math.max(0,n.w-a)}else n.w=0.32
n.x=r
if((n.r-=a)<=0){n.r=0.18+(n.d.D()>>>8)/16777216*0.12
n.cv(c,d,b,r)}q=n.c6(c,d)
p=d.b.T(0,n.z).gn(0)
n.z=d.b
if(n.f!=null){if((p<0.04?n.Q+=a:n.Q=0)>0.55){n.f=null
B.b.I(n.e)
n.r=n.Q=0}}else n.Q=0
o=r?n.ce(t.P()):null
return new A.aH(q,r&&d.d<=0&&n.w<=0&&s<150,o)},
cv(a,b,c,d){var t,s=this
if(!(b.d<=0)){if(d)s.aj(s.c4(a,b,c))
else s.aj(null)
return}if(d)s.aj(null)
else{t=s.c3(a,b,c)
s.aj(t==null?a.d1(B.a.q(c.b.a/8),B.a.q(c.b.b/8)):t)}},
aj(a){var t,s=this
if(a==null){s.f=null
B.b.I(s.e)
return}t=s.f
if(t!=null&&t.T(0,a).gn(0)<4)return
s.f=a
B.b.I(s.e)
s.Q=0},
c6(a,b){var t,s,r,q,p,o,n=this,m=n.f
if(m==null)return B.d
if(b.b.T(0,m).gn(0)<3){n.f=null
B.b.I(n.e)
return B.d}t=n.e
if(t.length===0){s=A.hO(a,b.b,m)
if(s==null){n.f=null
return B.d}B.b.bw(t,s)
if(t.length===0){n.f=null
return B.d}}r=t.$flags|0
for(;;){if(t.length!==0){q=b.b
p=B.b.gaQ(t)
o=q.a-p.a
p=q.b-p.b
p=Math.sqrt(o*o+p*p)<2.5
q=p}else q=!1
if(!q)break
r&1&&A.z(t,"removeAt",1)
q=t.length
if(0>=q)A.cc(A.ec(0,null))
t.splice(0,1)[0]}if(t.length===0){n.f=null
return B.d}return B.b.gaQ(t).T(0,b.b).P()},
c4(a,b,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.a.q(b.b.a/8),c=B.a.q(b.b.b/8)
for(t=a.c-1,s=a.d-1,r=null,q=1/0,p=-6;p<=6;++p)for(o=c+p,n=o>=1,m=o>=s,l=-6;l<=6;++l){k=d+l
if(k<1||!n||k>=t||m)continue
if(a.L(k,o)!==B.e)continue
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
if(A.aQ(a,h,a0.b))continue
if(!this.bi(a,k,o))continue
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
c3(a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=B.a.q(a1.b.a/8),a=B.a.q(a1.b.b/8)
for(t=a0.c-1,s=a0.d-1,r=null,q=1/0,p=-6;p<=6;++p)for(o=a+p,n=o>=1,m=o>=s,l=-6;l<=6;++l){k=b+l
if(k<1||!n||k>=t||m)continue
if(a0.L(k,o)!==B.e)continue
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
if(!A.aQ(a0,h,a2.b))continue
d=this.bi(a0,k,o)?-18:0
g=a1.b
j-=g.a
g=i-g.b
c=Math.sqrt(j*j+g*g)*0.7+Math.abs(e-78)*0.5+d
if(c<q){q=c
r=h}}return r},
bi(a,b,c){var t,s,r,q
for(t=-1;t<=1;++t)for(s=c+t,r=t===0,q=-1;q<=1;++q){if(q===0&&r)continue
if(a.L(b+q,s)!==B.e)return!0}return!1},
ce(a){var t=((this.d.D()>>>8)/16777216*2-1)*0.012,s=Math.cos(t),r=Math.sin(t),q=a.a,p=a.b
return new A.c(q*s-p*r,q*r+p*s)}}
A.a0.prototype={}
A.L.prototype={}
A.bk.prototype={}
A.bf.prototype={}
A.aT.prototype={}
A.bl.prototype={}
A.bi.prototype={}
A.bh.prototype={}
A.b8.prototype={}
A.ai.prototype={
a2(){return"Tile."+this.b}}
A.R.prototype={
a2(){return"DecorKind."+this.b}}
A.bG.prototype={}
A.ad.prototype={
L(a,b){var t,s,r=this
if(a<0||b<0||a>=r.c||b>=r.d)return B.k
t=r.e
s=b*r.c+a
if(!(s>=0&&s<480))return A.b(t,s)
s=t[s]
if(!(s<4))return A.b(B.M,s)
return B.M[s]},
cW(a,b){if(a<0||b<0||a>=this.c*8||b>=this.d*8)return!0
return this.L(B.a.q(a/8),B.a.q(b/8))!==B.e},
d1(a,b){return new A.c(a*8+4,b*8+4)}}
A.aE.prototype={
a2(){return"MatchPhase."+this.b}}
A.cE.prototype={
gaT(){var t=this.z
return t<=0?0:B.a.aa(t)},
d3(a,b,c){var t,s,r,q=this
q.ay=Math.max(0,q.ay-a*12)
switch(q.x.a){case 0:for(t=q.f,s=t.length,r=0;r<t.length;t.length===s||(0,A.x)(t),++r)t[r].aq(a)
q.ak(a)
if((q.y-=a)<=0)q.x=B.Q
break
case 1:q.cL(a,b,c)
q.cK(a)
q.ak(a)
if((q.z-=a)<=0&&q.x===B.Q)q.bg(null)
break
case 2:for(t=q.f,s=t.length,r=0;r<t.length;t.length===s||(0,A.x)(t),++r)t[r].aq(a)
q.ak(a)
if((q.y-=a)<=0)if(q.as!=null){q.x=B.B
A.e9(q.c,u.S)
B.b.j(q.at,new A.b8())}else{t=q.e
t===$&&A.o()
q.b0(t+1)}break
case 3:for(t=q.f,s=t.length,r=0;r<t.length;t.length===s||(0,A.x)(t),++r)t[r].aq(a)
q.ak(a)
break}},
b0(a){var t,s=this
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
B.b.j(s.at,new A.bi())},
cL(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=[b,c]
for(t=g.f,s=f.length,r=g.at,q=40*a,p=0;p<t.length;++p){o=t[p]
n=o.d
o.aq(a)
if(n>0&&o.d<=0&&o.e)B.b.j(r,new A.bf())
if(!o.e)continue
if(!(p<s))return A.b(f,p)
m=f[p]
o.x=!1
n=m.a
if(!(n.a===0&&n.b===0)){l=n.P()
k=o.b
n=g.d
n===$&&A.o()
n=o.b=A.i4(n,k,new A.c(l.a*q,l.b*q),2.5)
j=n.a-k.a
n=n.b-k.b
o.x=Math.sqrt(j*j+n*n)>0.01
o.c=l.bG()}i=m.c
if(i!=null){h=i.P()
if(!(h.a===0&&h.b===0))o.c=h}if(m.b&&o.d<=0)g.c5(o)}},
c5(a){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=a.c,g=i.f,f=a.a,e=1-f
if(!(e>=0&&e<g.length))return A.b(g,e)
t=g[e]
if(t.e){s=t.b.T(0,a.b)
if(s.gn(0)>0.000001){r=s.P()
if(Math.acos(B.a.V(h.a*r.a+h.b*r.b,-1,1))<=0.34){g=i.d
g===$&&A.o()
g=A.aQ(g,a.b,t.b)}else g=!1
if(g){a.c=r
h=r}}}q=a.b.u(0,h.E(0,2.2))
B.b.j(i.r,new A.a0(q,h.E(0,180),f,1.8))
a.d=1.5
a.f=0.09
i.ay=Math.max(i.ay,2.4)
a.b.u(0,a.c.E(0,4.5))
B.b.j(i.at,new A.bk())
for(g=i.w,f=i.ax,e=h.a,p=h.b,o=0;o<3;++o){n=8+(f.D()>>>8)/16777216*14
m=f.D()
l=f.D()
k=0.18+(f.D()>>>8)/16777216*0.16
j=(f.D()>>>8)/16777216<0.5?2:3
if(g.length<320)B.b.j(g,new A.S(q,new A.c(e*n+((m>>>8)/16777216-0.5)*14,p*n+((l>>>8)/16777216-0.5)*14),k,k,j,0,1))}},
cK(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(t=b.r,s=t.length,r=b.f,q=b.at,p=0;p<t.length;t.length===s||(0,A.x)(t),++p){o=t[p]
if(o.e)continue
n=o.b
m=n.a*a
n=n.b*a
l=Math.max(1,B.a.aa(Math.sqrt(m*m+n*n)/1.1))
k=1/l
m*=k
k=n*k
for(n=o.c,j=1-n,i=0;h=!1,i<l;++i){g=o.a
g=new A.c(g.a+m,g.b+k)
o.a=g
f=b.d
f===$&&A.o()
if(A.dH(f,g,1.1)){o.e=!0
B.b.j(q,new A.aT())
b.c7(o.a)
b.ay=Math.max(b.ay,0.8)
break}if(!(j>=0&&j<r.length))return A.b(r,j)
e=r[j]
if(e.e){g=o.a
f=e.b
d=g.a-f.a
c=g.b-f.b
f=d*d+c*c<=16.81
g=f}else g=!1
if(g){h=o.e=!0
b.cf(e,n)
break}}if(h){s=A.J(t).m("V(1)").a(new A.cF())
t.$flags&1&&A.z(t,16)
B.b.bq(t,s,!0)
return}if((o.d-=a)<=0)o.e=!0}B.b.bC(t,new A.cG())},
cf(a,b){var t,s=this
if(!a.e)return
a.x=a.e=!1
a.f=0
t=s.c
if(!(b<t.length))return A.b(t,b)
B.b.A(t,b,t[b]+1)
if(!(b<t.length))return A.b(t,b)
if(t[b]>=3)s.as=b
s.ay=Math.max(s.ay,4)
B.b.j(s.at,new A.bl())
s.bP(a.b,b)
s.bg(b)},
bg(a){var t=this,s=t.x
if(s===B.A||s===B.B)return
t.Q=a
t.x=B.A
t.y=2.2
t.e===$&&A.o()
A.e9(t.c,u.S)
B.b.j(t.at,new A.bh(a))},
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
p.c-=a}B.b.bC(t,new A.cH())},
bP(a,b){var t,s,r,q,p,o,n,m,l,k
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
c7(a){var t,s,r,q,p,o,n,m,l
for(t=this.w,s=this.ax,r=0;r<5;++r){q=(s.D()>>>8)/16777216*3.141592653589793*2
p=6+(s.D()>>>8)/16777216*22
o=Math.cos(q)
n=Math.sin(q)
m=0.12+(s.D()>>>8)/16777216*0.2
l=(s.D()>>>8)/16777216<0.5?10:3
if(t.length<320)B.b.j(t,new A.S(a,new A.c(o*p,n*p),m,m,l,30,1))}}}
A.cF.prototype={
$1(a){return u._.a(a).e},
$S:4}
A.cG.prototype={
$1(a){return u._.a(a).e},
$S:4}
A.cH.prototype={
$1(a){return u.z.a(a).c<=0},
$S:11}
A.cI.prototype={
$1(a){var t
if(!(a<16))return A.b(B.L,a)
t=B.L[a]
return((t&255)<<16|t&65280|t>>>16&255|4278190080)>>>0},
$S:12}
A.S.prototype={}
A.a5.prototype={
S(a,b){if(b==null)return!1
return b instanceof A.a5&&b.a===this.a&&b.b===this.b},
gJ(a){return A.dv(this.a,this.b)},
k(a){return"TilePos("+this.a+", "+this.b+")"}}
A.aH.prototype={}
A.aJ.prototype={
D(){var t=this.a
t^=t<<13
t^=t>>>17
return this.a=(t^t<<5)>>>0},
R(a,b){if(b<=a)return a
return a+B.c.C(this.D(),b-a)}}
A.T.prototype={
gbA(){return B.a.V(1-this.d/1.5,0,1)},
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
P(){var t=this.gn(0)
if(t<1e-9)return B.d
return new A.c(this.a/t,this.b/t)},
bG(){var t,s,r,q=this.a
if(q===0&&this.b===0)return B.d
t=Math.abs(q)
s=this.b
r=Math.abs(s)
if(t>r*2.414213562373095)return new A.c(J.ce(q),0)
if(r>t*2.414213562373095)return new A.c(0,J.ce(s))
return new A.c(J.ce(q)*0.7071067811865476,J.ce(s)*0.7071067811865476)},
k(a){return"Vec2("+B.a.a0(this.a,1)+", "+B.a.a0(this.b,1)+")"},
S(a,b){if(b==null)return!1
return b instanceof A.c&&b.a===this.a&&b.b===this.b},
gJ(a){return A.dv(this.a,this.b)}}
A.b_.prototype={}
A.cm.prototype={
h(a,b,c){var t,s,r=this
if(a<0||b<0||a>=r.a||b>=r.b)return
t=r.c
s=b*r.a+a
t.$flags&2&&A.z(t)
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
m&2&&A.z(q)
if(!(k>=0&&k<q.length))return A.b(q,k)
q[k]=n}},
Y(a,b,c,d){var t,s,r,q,p,o,n,m,l=this
if(a<0||a>=l.a)return
t=Math.max(0,Math.min(b,c))
s=Math.min(l.b-1,Math.max(b,c))
for(r=l.c,q=l.a,p=d&255,o=r.$flags|0,n=t;n<=s;++n){m=n*q+a
o&2&&A.z(r)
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
m&2&&A.z(o)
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
G(a,b,c,d,e){var t,s,r,q=Math.abs(c-a),p=a<c?1:-1,o=-Math.abs(d-b),n=b<d?1:-1,m=q+o
for(t=b,s=a;;){this.h(s,t,e)
if(s===c&&t===d)break
r=2*m
if(r>=o){m+=o
s+=p}if(r<=q){m+=q
t+=n}}},
by(a,a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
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
p&2&&A.z(r)
if(!(e>=0&&e<r.length))return A.b(r,e)
r[e]=b&255}}},
bx(a,b,c){return this.by(a,b,c,!1,null)},
aP(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=u.L
g.a(a)
g.a(b)
t=B.b.N(b,B.m)
s=B.b.N(b,B.n)
t=Math.max(0,t)
s=Math.min(this.b-1,s)
r=A.f([],u.x)
for(q=t;q<=s;++q){B.b.I(r)
for(p=0;p<4;p=o){o=p+1
n=o%4
m=b[p]
l=b[n]
if(!(m<=q&&l>q))g=l<=q&&m>q
else g=!0
if(g){g=a[p]
B.b.j(r,g+(q-m)/(l-m)*(a[n]-g))}}B.b.bH(r)
for(k=0;g=k+1,j=r.length,g<j;k+=2){if(!(k<j))return A.b(r,k)
i=B.a.aa(r[k])
if(!(g<r.length))return A.b(r,g)
h=B.a.q(r[g])
if(i<=h)this.B(i,h,q,c)}}},
al(a,b,c,d,e){var t,s,r
for(t=0;t<d;++t)for(s=b+t,r=0;r<c;++r)if(B.c.C(r+t,2)===0)this.h(a+r,s,e)},
O(a,b,c,d,e,f){var t,s,r,q,p,o
for(t=0;t<d;++t)for(s=b+t,r=(s&7)*8,q=0;q<c;++q){p=a+q
o=r+(p&7)
if(!(o<64))return A.b(B.f,o)
if(B.f[o]<f)this.h(p,s,e)}}}
A.cq.prototype={
t(a,b){return B.a.i(148+this.b+(a-b)*0.78)},
Z(a,b,c){return B.a.i(41+this.c+(a+b)*0.54-c)},
F(a,b){return this.Z(a,b,0)},
b3(){var t,s,r,q,p,o=this,n=o.a
n.l(0,32,320,208,4)
for(t=32;t<240;++t)for(s=t*19349663,r=0;r<320;++r)if(B.c.C((r*73856093^s)>>>0,503)===0)n.h(r,t,5)
o.b+=4
o.c+=6
n=u.t
q=A.f([o.t(0,0),o.t(192,0),o.t(192,160),o.t(0,160)],n)
p=A.f([o.F(0,0),o.F(192,0),o.F(192,160),o.F(0,160)],n)
o.b-=4
o.c-=6
o.c2(q,p,5,10)},
b5(a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=u.t,a=A.f([c.t(0,0),c.t(192,0),c.t(192,160),c.t(0,160)],b),a0=A.f([c.F(0,0),c.F(192,0),c.F(192,160),c.F(0,160)],b),a1=B.b.N(a,B.m),a2=B.b.N(a,B.n),a3=B.b.N(a0,B.m),a4=B.b.N(a0,B.n),a5=a6.b
for(b=c.a,t=a5*0.0001,s=a5*0.0007,r=a5+13,q=a3;q<=a4;++q)for(p=(q&7)*8,o=a1;o<=a2;++o){n=(o-(148+c.b))/0.78
m=(q-(41+c.c))/0.54
l=(n+m)/2
k=(m-n)/2
if(l<0||k<0||l>=192||k>=160)continue
j=Math.sin(l*0.07+k*0.05+t)
i=Math.sin(l*0.031-k*0.089+s)
h=Math.min(Math.min(l,192-l),Math.min(k,160-k))+(j*1.8+i*2.2)
if(h<13){g=B.c.V(B.a.i(h/13*64+(B.c.C(c.aF(B.a.q(l/6),B.a.q(k/6),r),17)-8)),0,64)
j=p+(o&7)
if(!(j<64))return A.b(B.f,j)
if(B.f[j]>=g)continue}j=p+(o&7)
if(!(j<64))return A.b(B.f,j)
f=B.f[j]
e=B.c.C(c.aF(B.a.q(l/20),B.a.q(k/20),a5),4)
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
if(B.c.C(c.aF(B.a.q(l),B.a.q(k),t),97)===0){b.h(o,q,6)
b.h(o+1,s,6)}}},
b4(a){var t,s,r,q,p,o,n,m,l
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
bf(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
u.R.a(b)
u.F.a(c)
t=A.f([],u.D)
for(s=a.d,r=a.c,q=r-1,p=s-1,o=0;o<s;++o)for(n=o!==0,m=o===p,l=0;l<r;++l){k=a.L(l,o)
if(k===B.e)continue
j=(l+o+1)*8
if(k===B.k){if(l===0||!n||l===q||m)continue
B.b.j(t,new A.I(j,0,l,new A.cr(f,l,o)))}else if(k===B.h)B.b.j(t,new A.I(j,0,l,new A.cs(f,l,o)))
else if(k===B.l)B.b.j(t,new A.I(j,1,l,new A.ct(f,l,o)))}for(s=b.length,i=0;i<b.length;b.length===s||(0,A.x)(b),++i){h=b[i]
r=h.b
q=r.a
B.b.j(t,new A.I(q+r.b,2,q,new A.cu(f,h)))}for(s=c.length,i=0;i<c.length;c.length===s||(0,A.x)(c),++i){g=c[i]
r=g.a
q=r.a
B.b.j(t,new A.I(q+r.b,3,q,new A.cv(f,g)))}B.b.ar(t,new A.cw())
for(s=t.length,i=0;i<t.length;t.length===s||(0,A.x)(t),++i)t[i].d.$0()
if(d)for(s=b.length,i=0;i<b.length;b.length===s||(0,A.x)(b),++i){h=b[i]
if(!h.e)continue
f.cc(h)
f.c_(h)}},
c0(a,b,c){return this.bf(a,b,c,!0)},
c1(a,b,c){return this.bf(a,b,B.O,c)},
cd(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=a0.b,a=c.t(b.a,b.b)
b=a0.b
t=c.F(b.a,b.b)
if(!a0.e){c.cb(a0,a,t)
return}b=a0.a===0
s=b?$.ef:$.eg
r=b?12:14
q=a0.c
p=q.a
q=q.b
o=new A.c(p-q,(p+q)*0.6923076923076923).P()
c.ah(a,t+2,11)
n=a0.x&&Math.sin(a0.r)>0.35?-1:0
if(a0.x)m=Math.sin(a0.r)>0?1:-1
else m=0
q=t-3
c.bk(a-4+m,q,r)
c.bk(a+1-m,q,r)
p=o.a
c.b2(c.c9(a0.c),a,q+n,1,p<-0.15,s)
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
c9(a){var t=a.b
if(t>0.4)return $.dS()
if(t<-0.4)return $.dU()
return $.dT()},
bk(a,b,c){var t=this.a
t.l(a,b,3,4,0)
t.l(a+1,b,1,3,c)},
aG(a,b,c,d,e,f){var t=a.u(0,b.E(0,d)).u(0,c),s=a.u(0,b.E(0,e)).u(0,c)
this.a.G(B.a.i(t.a),B.a.i(t.b),B.a.i(s.a),B.a.i(s.b),f)},
c_(a){var t,s,r=a.b,q=this.t(r.a,r.b)
r=a.b
t=this.F(r.a,r.b)-19
if(t-1<32)return
s=a.a===0?12:14
r=this.a
r.l(q-3,t,7,1,0)
r.l(q-2,t+1,5,1,s)
r.l(q-1,t+2,3,1,s)
r.h(q,t+3,s)
r.h(q,t,4)},
cc(a){var t,s,r,q,p=a.b,o=this.t(p.a,p.b)
p=a.b
t=this.F(p.a,p.b)-18
if(t<32)return
s=B.c.V(B.a.i(a.gbA()*7),0,7)
if(s<=0)return
r=a.a===0?12:14
p=this.a
q=o-3
p.l(q,t+1,7,1,1)
p.l(q,t,s,1,a.d<=0?r:10)
if(a.d<=0)p.h(o+3,t,4)},
ah(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i=c/2|0
for(t=-i,s=i*i,r=this.a,q=-1;q<=1;++q)for(p=b+q+1,o=(p&7)*8,n=q*q,m=t;m<=i;++m){if(m*m/s+n>1)continue
l=a+m+2
k=o+(l&7)
if(!(k<64))return A.b(B.f,k)
j=B.f[k]
if(j<18)r.h(l,p,1)
else if(j<30)r.h(l,p,2)}},
cb(a,b,c){var t,s,r,q,p,o,n,m
this.ah(b,c+2,11)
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
ca(a){var t,s,r,q,p,o,n,m=a.a,l=this.t(m.a,m.b)
m=a.a
t=this.F(m.a,m.b)
m=a.b
s=m.a
m=m.b
r=new A.c(s-m,(s+m)*0.6923076923076923).P()
for(m=r.a,s=r.b,q=this.a,p=1;p<=6;++p){o=B.a.i(l-m*p)
n=B.a.i(t-s*p)
q.l(o,n,2,2,p<=3?10:4)}q.l(l-1,t-1,3,3,4)},
bV(a){var t,s,r,q,p,o,n,m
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
cP(a){var t,s,r,q,p,o,n,m,l,k,j=this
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
t.G(p,B.a.i(o+r*0.54),B.a.i(q+(r-160)*0.78),B.a.i(o+(r+160)*0.54),2);++s}for(n=0;r=a.d,n<=r.d;++n){r=n*8
q=148+j.b
p=B.a.i(q+(0-r)*0.78)
o=41+j.c
t.G(p,B.a.i(o+r*0.54),B.a.i(q+(192-r)*0.78),B.a.i(o+(192+r)*0.54),2)}q=a.f
p=q.length
if(0>=p)return A.b(q,0)
m=q[0]
if(1>=p)return A.b(q,1)
l=q[1]
k=A.aQ(r,m.b,l.b)
r=m.b
r=j.t(r.a,r.b)
q=m.b
q=j.F(q.a,q.b)
p=l.b
p=j.t(p.a,p.b)
o=l.b
o=j.F(o.a,o.b)
t.G(r,q,p,o,k?7:14)},
b2(a,b,c,d,e,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
u.u.a(a0)
t=a.a
s=B.c.i(t*d)
r=a.b
q=B.c.i(r*d)
p=b-B.c.a_(s,2)
o=c-q
for(n=this.a,m=a0==null,--t,l=s-1,--r,k=0;k<q;++k){j=B.c.V(B.a.q(k/d),0,r)
for(i=o+k,h=0;h<s;++h){g=a.cM(B.c.V(B.a.q(h/d),0,t),j)
if(g===255)continue
f=m?g:a0[g&15]
n.h(p+(e?l-h:h),i,f)}}},
b1(a,b,c,d){return this.b2(a,b,c,d,!1,null)},
aH(a,b,c){this.a.G(B.a.i(a.a),B.a.i(a.b),B.a.i(b.a),B.a.i(b.b),c)},
aF(a,b,c){var t=a*374761393^b*668265263^c*1442695041
t=((t^t>>>13)>>>0)*1274126177
return(t^t>>>16)&2147483647},
c2(a,b,c,d){var t,s,r,q,p,o,n,m,l,k=u.L
k.a(a)
k.a(b)
t=B.b.N(a,B.m)
s=B.b.N(a,B.n)
r=B.b.N(b,B.m)
q=B.b.N(b,B.n)
for(k=this.a,p=r;p<=q;++p)for(o=(p&7)*8,n=p+0.5,m=t;m<=s;++m){if(!this.bm(m+0.5,n,a,b))continue
l=o+(m&7)
if(!(l<64))return A.b(B.f,l)
if(B.f[l]<d)k.h(m,p,c)}},
a8(a,b,c,d,e,f,g,h,a0,a1){var t,s,r,q,p,o=u.t,n=A.f([a,c,e,g],o),m=A.f([b,d,f,h],o),l=B.b.N(n,B.m),k=B.b.N(n,B.n),j=B.b.N(m,B.m),i=B.b.N(m,B.n)
for(o=this.a,t=j;t<=i;++t)for(s=(t&7)*8,r=t+0.5,q=l;q<=k;++q){if(!this.bm(q+0.5,r,n,m))continue
p=s+(q&7)
if(!(p<64))return A.b(B.f,p)
if(B.f[p]<a1)o.h(q,t,a0)}},
bm(a,b,c,d){var t,s,r,q,p,o,n,m,l=u.L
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
ag(a,b,c,d,e,f){var t=this,s=e*f
t.a.G(t.t(a,b),t.Z(a,b,s),t.t(c,d),t.Z(c,d,s),1)}}
A.cr.prototype={
$0(){var t,s,r,q,p,o=this.a,n=this.b,m=this.c,l=n*8,k=m*8,j=l+8,i=k+8,h=n*7+m*13&3,g=18+(h-1)*1.1,f=o.t(l,k),e=o.F(l,k),d=o.t(j,k),c=o.F(j,k),b=o.t(j,i),a=o.F(j,i),a0=o.t(l,i),a1=o.F(l,i),a2=o.t(l,k),a3=o.Z(l,k,g),a4=o.t(j,k),a5=o.Z(j,k,g),a6=o.t(j,i),a7=o.Z(j,i,g),a8=o.t(l,i),a9=o.Z(l,i,g)
o.a8(a0+3,a1+4,b+3,a+4,d+5,c+6,f+5,e+6,1,10)
o.a8(a0+5,a1+6,b+5,a+6,d+7,c+8,f+7,e+8,1,4)
t=o.a
s=u.t
t.aP(A.f([a0,b,a6,a8],s),A.f([a1,a,a7,a9],s),3)
o.a8(a0,a1,b,a,a6,a7,a8,a9,2,12)
t.aP(A.f([b,d,a4,a6],s),A.f([a,c,a5,a7],s),2)
o.a8(b,a,d,c,a4,a5,a6,a7,11,10)
t.aP(A.f([a2,a4,a6,a8],s),A.f([a3,a5,a7,a9],s),3)
o.a8(a2,a3,a4,a5,a6,a7,a8,a9,4,10)
o.ag(l,i,j,i,g,0.34)
o.ag(l,i,j,i,g,0.68)
o.ag(j,i,j,k,g,0.34)
o.ag(j,i,j,k,g,0.68)
if(h===0){h=l+5
t.h(o.t(h,i),o.Z(h,i,g*0.52),4)}if((n*3+m*5&7)===0){r=(l+j)/2
q=o.t(r,i)
p=o.Z(r,i,g*0.62)
o=q-1
t.l(o,p-1,3,2,0)
t.B(o,q+1,p-2,4)}if((n+m*2&3)===1)t.h(a0+1,a1-1,7)
t.G(a2,a3,a8,a9,4)
t.G(a2,a3,a4,a5,4)
t.G(a2,a3,a4,a5,1)
t.G(a4,a5,a6,a7,1)
t.G(a6,a7,a8,a9,1)
t.G(a8,a9,a2,a3,1)
t.G(a0,a1,a8,a9,1)
t.G(b,a,a6,a7,1)
t.G(d,c,a4,a5,1)
t.G(a0,a1,b,a,1)
t.G(b,a,d,c,1)
t.h(b,a+1,2)
t.h(a0,a1+1,1)
t.h(d,c+1,1)
t.h(b+1,a,3)
return null},
$S:0}
A.cs.prototype={
$0(){var t,s=this.a,r=this.b,q=this.c,p=r*8+4,o=q*8+4,n=s.t(p,o),m=s.F(p,o),l=$.dR(),k=B.c.C(r*7+q*13&2147483647,3)
s.ah(n,m+2,13)
t=m+1
s.b1(l[k],n,t,1)
if((r*5+q*3&1)===0){s=s.a
s.h(n-5,t,7)
s.h(n+5,t,6)}return null},
$S:0}
A.ct.prototype={
$0(){var t=this.a,s=this.b*8+4,r=this.c*8+4,q=t.t(s,r),p=t.F(s,r)
t.ah(q,p+2,15)
t.b1($.dV(),q,p,1)
return null},
$S:0}
A.cu.prototype={
$0(){return this.a.cd(this.b)},
$S:0}
A.cv.prototype={
$0(){return this.a.ca(this.b)},
$S:0}
A.cw.prototype={
$2(a,b){var t,s,r=u.B
r.a(a)
r.a(b)
t=B.a.U(a.a,b.a)
if(t!==0)return t
s=B.c.U(a.b,b.b)
if(s!==0)return s
return B.a.U(a.c,b.c)},
$S:13}
A.I.prototype={}
A.cM.prototype={
d0(a,b){var t,s,r,q,p=this,o=p.a.c
B.b2.cQ(o,0,o.length,4)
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
o.b3()
s=t.d
s===$&&A.o()
o.b5(s)
o.b4(t.d)
o.c0(t.d,t.f,t.r)
o.bV(t)
p.b6(a,t)
p.b8(a,t,b)}else{o=t.ay
if(o>0.2){o=Math.sin(b*91)
s=t.ay
r=B.a.i(o*s)
o=s}else r=0
q=o>0.2?B.a.i(Math.cos(b*73)*t.ay):0
p.b9()
o=t.d
o===$&&A.o()
p.bd(o,r,q)
p.bX(t.d,t.f,r,q,t.r)
p.cD(t,r,q)
p.b6(a,t)
p.b8(a,t,b)}else p.br(a,b)
break}if(a.w)p.cA(a,b)},
b9(){var t,s,r,q
for(t=this.a,s=32;s<240;++s)for(r=s*19349663,q=0;q<320;++q)if(B.c.C((q*73856093^r)>>>0,503)===0)t.h(q,s,5)
t.O(70,64,192,160,1,12)
t.O(67,60,192,160,1,5)},
b8(a,b,c){var t,s,r,q,p,o,n,m,l,k,j=this,i="BLUE WINS",h="RED WINS",g="MATCH OVER"
if(b.x===B.z&&a.c===B.v){t=j.a
t.O(0,96,320,56,4,52)
s=b.e
s===$&&A.o()
j.a3("ROUND "+(s+1),104,0,3)
r=b.y<0.55
s=r?"FIGHT!":"READY"
q=r?14:7
p=B.c.a_(t.a-A.aa(s,2,1),2)
A.u(t,s,p+1,135,0,2,1)
A.u(t,s,p,134,q,2,1)
if(r)t.B(128,192,144,14)}if(b.x===B.A&&a.c!==B.w&&b.y<1.6500000000000001){t=j.a
t.O(0,32,320,208,4,56)
j.aM(88,92,144,64)
o=b.Q
s=o==null
if(s)n="DRAW"
else n=o===0?i:h
if(s)m=7
else m=o===0?12:14
j.a3(n,100,m,2)
s=b.c
q=s.length
if(0>=q)return A.b(s,0)
l=s[0]
if(1>=q)return A.b(s,1)
j.a3(""+l+" - "+s[1],120,0,3)
A.F(t,b.as==null?"NEXT ROUND":g,145,2,1)}if(a.c===B.J){t=j.a
t.O(0,0,320,240,4,56)
j.aM(88,92,144,64)
j.a3("PAUSED",100,0,3)
A.F(t,"ESC RESUMES",132,2,1)
A.F(t,"R RESTARTS",142,2,1)}if(a.c===B.w){t=j.a
t.O(0,0,320,240,4,56)
j.aM(64,72,192,96)
A.F(t,g,82,2,1)
o=b.as
s=(o==null?0:o)===0
q=s?i:h
j.a3(q,98,s?12:14,3)
q=b.c
l=q.length
if(0>=l)return A.b(q,0)
k=q[0]
if(1>=l)return A.b(q,1)
j.a3(""+k+" - "+q[1],124,0,3)
A.F(t,"ENTER REMATCH",150,B.c.C(B.a.q(c*2),2)===0?14:7,2)}},
bd(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=64+b,f=56+c,e=this.a
e.l(g-3,f-3,198,166,8)
t=a.b
for(s=t*83492791,r=0;r<160;++r)for(q=r+f,p=(q&7)*8,o=r*19349663,n=0;n<192;++n){m=n+g
l=p+(m&7)
if(!(l<64))return A.b(B.f,l)
k=B.f[l]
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
bb(a,b,a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
u.R.a(b)
u.F.a(a2)
t=A.f([],u.V)
for(s=a.d,r=a.c,q=r-1,p=s-1,o=0;o<s;o=n)for(n=o+1,m=n*8,l=o*8,k=o!==0,j=o===p,i=0;i<r;++i){h=a.L(i,o)
if(h===B.k){g=i===0||!k||i===q||j
B.b.j(t,new A.H(l+(g?5:6),0,i,new A.cN(c,g,a,i,o,a0,a1)))}else if(h===B.h)B.b.j(t,new A.H(m,0,i,new A.cO(c,a,i,o,a0,a1)))
else if(h===B.l)B.b.j(t,new A.H(m,1,i,new A.cP(c,i,o,a0,a1)))}for(s=b.length,f=0;f<b.length;b.length===s||(0,A.x)(b),++f){e=b[f]
r=e.b
B.b.j(t,new A.H(r.b+2,2,r.a,new A.cQ(c,e,a0,a1)))}for(s=a2.length,f=0;f<a2.length;a2.length===s||(0,A.x)(a2),++f){d=a2[f]
r=d.a
B.b.j(t,new A.H(r.b+0.5,3,r.a,new A.cR(c,d,a0,a1)))}B.b.ar(t,new A.cS())
for(s=t.length,f=0;f<t.length;t.length===s||(0,A.x)(t),++f)t[f].d.$0()
if(a3)for(s=b.length,f=0;f<b.length;b.length===s||(0,A.x)(b),++f){e=b[f]
if(e.e)c.bW(e,a0,a1)}},
bX(a,b,c,d,e){return this.bb(a,b,c,d,e,!0)},
bY(a,b,c,d,e){return this.bb(a,b,c,d,B.O,e)},
bj(a,b,c){if(c<0||b>=a.c||c>=a.d)return!1
return a.L(b,c)===B.k},
bZ(a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=a1.b,a=64+B.a.i(b.a)+a2,a0=56+B.a.i(b.b)+a3
if(!a1.e){c.bU(a1,a,a0)
return}b=a1.a===0
t=b?$.ef:$.eg
s=b?12:14
c.bc(a,a0+2,11)
r=a1.x&&Math.sin(a1.r)>0.35?-1:0
if(a1.x)q=Math.sin(a1.r)>0?1:-1
else q=0
p=a-4
o=a0-3
c.b7(p+q,o,s)
n=a+1
c.b7(n-q,o,s)
o=a1.c
m=c.a
m.by(c.bQ(o),p,a0-13+r,o.a<-0.3,t)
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
bQ(a){var t=a.b
if(t>0.4)return $.dS()
if(t<-0.4)return $.dU()
return $.dT()},
b7(a,b,c){var t=this.a
t.l(a,b,3,4,0)
t.l(a+1,b,1,3,c)},
aE(a,b,c){this.a.G(B.a.i(a.a),B.a.i(a.b),B.a.i(b.a),B.a.i(b.b),c)},
aD(a,b,c,d,e,f){var t=a.u(0,b.E(0,d)).u(0,c),s=a.u(0,b.E(0,e)).u(0,c)
this.a.G(B.a.i(t.a),B.a.i(t.b),B.a.i(s.a),B.a.i(s.b),f)},
bW(a,b,c){var t,s,r,q=a.b,p=64+B.a.i(q.a)+b,o=56+B.a.i(q.b)+c-17
if(o<32)return
t=B.c.V(B.a.i(a.gbA()*7),0,7)
if(t<=0)return
s=a.a===0?12:14
q=this.a
r=p-3
q.l(r,o+1,7,1,1)
q.l(r,o,t,1,a.d<=0?s:10)
if(a.d<=0)q.h(p+3,o,4)},
bc(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i=c/2|0
for(t=-i,s=i*i,r=this.a,q=-1;q<=1;++q)for(p=b+q+1,o=(p&7)*8,n=q*q,m=t;m<=i;++m){if(m*m/s+n>1)continue
l=a+m+2
k=o+(l&7)
if(!(k<64))return A.b(B.f,k)
j=B.f[k]
if(j<18)r.h(l,p,1)
else if(j<30)r.h(l,p,2)}},
bU(a,b,c){var t,s,r,q,p,o,n,m
this.bc(b,c+2,11)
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
bT(a,b,c){var t,s,r,q,p,o=a.b.P(),n=a.a,m=64+B.a.i(n.a)+b,l=56+B.a.i(n.b)+c
for(n=o.a,t=o.b,s=this.a,r=1;r<=6;++r){q=B.a.i(m-n*r)
p=B.a.i(l-t*r)
s.l(q,p,2,2,r<=3?10:4)}s.l(m-1,l-1,3,3,4)},
cD(a,b,c){var t,s,r,q,p,o,n
for(t=a.w,s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.x)(t),++q){p=t[q]
o=p.c
if(o<=0)continue
if(o/p.d<0.3){o=p.a
o=(B.a.i(o.a)+B.a.i(o.b)&1)===0}else o=!1
if(o)continue
o=p.a
n=p.r
r.l(64+B.a.i(o.a)+b,56+B.a.i(o.b)+c,n,n,p.e)}},
b6(a,b){var t,s,r,q,p,o,n,m=this.a
m.l(0,0,320,32,5)
m.B(0,319,31,1)
A.u(m,"P1",6,5,12,2,1)
for(t=b.c,s=0;s<3;++s){if(0>=t.length)return A.b(t,0)
this.ba(31+s*10,7,12,t[0]>s)}A.u(m,"P2",314-A.aa("P2",2,1),5,14,2,1)
for(s=0;s<3;++s){if(1>=t.length)return A.b(t,1)
this.ba(264+s*10,7,14,t[1]>s)}t=b.e
t===$&&A.o()
r="R"+(t+1)
t=b.gaT()
q=""+B.c.a_(t,60)+":"+B.i.aS(B.c.k(B.c.C(t,60)),2,"0")
p=B.c.a_(320-(A.aa(r,2,1)+5+A.aa(q,2,1)),2)
A.u(m,r,p,5,0,2,1)
t=A.aa(r,2,1)
o=b.gaT()<=10?14:0
A.u(m,q,p+t+5,5,o,2,1)
n=a.d===B.o?"CPU":"2P"
t=b.d
t===$&&A.o()
A.F(m,n+"  SEED "+B.i.aS(B.c.k(B.c.C(t.a,1e5)),5,"0"),20,2,1)},
ba(a,b,c,d){var t=this.a,s=a+2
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
t.c=s.T(0,p).P()
r.c=p.T(0,s).P()
s=q.b
s===$&&A.o()
o=u.R.a(A.f([t,r],o))
s.c=s.b=0
s.b3()
s.b5(n)
s.b4(n)
s.c1(n,o,!1)
q.be(a,b)}else{n===$&&A.o()
q.b9()
q.bd(n,0,0)
p=n.r
t=new A.T(0,p,B.p)
s=n.w
r=new A.T(1,s,B.u)
t.c=s.T(0,p).P()
r.c=p.T(0,s).P()
q.bY(n,A.f([t,r],o),0,0,!1)
q.be(a,b)}},
be(a,b){var t,s,r,q=this,p="SNIPER",o=q.a
o.O(0,0,320,240,4,56)
q.bl(32,36,256,168,1)
t=B.c.a_(320-A.aa(p,5,1),2)
A.u(o,p,t+3,53,1,5,1)
A.u(o,p,t,50,14,5,1)
A.F(o,"COVER FIRE",86,2,2)
o.B(80,240,104,1)
if(a.y){q.aI("VS CPU",114,!0)
A.F(o,"TOUCH CONTROLS",132,2,2)}else{q.aI("1  TWO PLAYERS",114,a.d===B.r)
q.aI("2  VS CPU",132,a.d===B.o)}s=B.c.C(B.a.q(b*2),2)
r=a.y?"TAP START":"ENTER  START"
A.F(o,r,152,s===0?14:7,2)
if(a.y){A.F(o,"STICK MOVE   FIRE SHOOT",172,2,1)
A.F(o,"VIEW CAMERA   NEW MAP",182,2,1)}else{A.F(o,"R  NEW MAP    M  "+(a.x?"SOUND OFF":"SOUND ON"),172,2,1)
A.F(o,"P1 ARROWS+Z   P2 WASD+SPACE   V VIEW",182,2,1)}s=a.a
s===$&&A.o()
s=B.i.aS(B.c.k(B.c.C(s,1e5)),5,"0")
r=a.e===B.j?"ISO":"3Q"
A.F(o,"SEED "+s+"  "+r,192,2,1)},
aI(a,b,c){var t=this.a
if(c){A.u(t,">",78,b,15,2,1)
A.u(t,a,94,b,7,2,1)}else A.u(t,a,94,b,2,2,1)},
bl(a,b,c,d,e){var t,s,r,q,p=this.a
p.O(a+6,b+8,c,d,1,8)
p.O(a+3,b+4,c,d,1,4)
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
aM(a,b,c,d){return this.bl(a,b,c,d,1)},
a3(a,b,c,d){var t=B.c.a_(320-A.aa(a,d,1),2),s=this.a
A.u(s,a,t+1,b+1,1,d,1)
A.u(s,a,t,b,c,d,1)},
cA(a,b){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=a.f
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
t.cP(h)}else{for(t=i.a,p=8;p<192;p+=8)t.Y(64+p,56,215,2)
for(o=8;o<160;o+=8)t.B(64,255,56+o,2)
s=h.d
s===$&&A.o()
n=A.aQ(s,r.b,q.b)
s=r.b
m=B.a.i(s.a)
s=B.a.i(s.b)
l=q.b
k=B.a.i(l.a)
l=B.a.i(l.b)
j=n?7:14
t.G(64+m,56+s,64+k,56+l,j)}t=i.a
t.l(0,32,180,40,5)
t.ac(0,32,180,40,1)
A.u(t,"DBG "+i.cu(h.x),3,35,7,1,1)
s=h.d
s===$&&A.o()
A.u(t,"SEED "+s.a,3,41,7,1,1)
s=r.b
A.u(t,"P1 "+B.a.i(s.a)+","+B.a.i(s.b)+" RL"+B.a.a0(r.d,1),3,47,12,1,1)
s=q.b
A.u(t,"P2 "+B.a.i(s.a)+","+B.a.i(s.b)+" RL"+B.a.a0(q.d,1),3,53,14,1,1)
s=B.a.a0(b,1)
m=a.e===B.j?"ISO":"3Q"
A.u(t,"T "+s+"  "+m,3,59,2,1,1)},
cu(a){switch(a.a){case 0:return"INTRO"
case 1:return"PLAY"
case 2:return"ROUND END"
case 3:return"MATCH END"}}}
A.cN.prototype={
$0(){var t,s,r,q,p,o=this,n=o.a,m=o.d,l=o.e,k=o.f,j=o.r,i=m*8,h=l*8
if(o.b){t=64+i+k
s=56+h+j
n=n.a
n.al(t,s+6,8,2,1)
m=s-6
n.l(t,m,8,3,2)
n.O(t,m,8,3,3,20)
l=t+7
n.B(t,l,m,4)
m=s-3
n.B(t,l,m,1)
n.l(t,m,8,11,2)
n.O(t,m,8,11,3,16)
k=s+7
n.Y(t,m,k,1)
n.Y(l,m,k,1)
n.B(t,l,s+1,1)
n.B(t,l,k,1)
n.Y(t+3,s-1,s,1)
n.Y(t+6,s+3,s+4,1)}else{r=o.c
t=64+i+k
s=56+h+j
q=n.bj(r,m,l-1)
p=r.b
k=!n.bj(r,m,l+1)
if(k)n.a.al(t,s+6,8,2,1)
if(!q){j=n.a
i=s-16
j.l(t,i,8,6,2)
j.O(t,i,8,6,3,22)
h=t+7
j.B(t,h,i,4)
if((m*7+l*5+p&3)===0){j.h(t+2,i,1)
j.h(t+3,i,1)}j.B(t,h,s-10,1)}n=n.a
j=s-10
n.l(t,j,8,18,2)
n.O(t,j,8,18,3,18)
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
A.cO.prototype={
$0(){var t=this,s=t.c,r=t.d,q=64+s*8+t.e,p=56+r*8+t.f,o=t.b.b,n=$.dR(),m=B.c.C(s*7+r*13+o&2147483647,3),l=t.a.a,k=p+5
l.al(q+1,k,8,3,1)
l.bx(n[m],q-1,p-1)
if((s*5+r*3+o&7)===0){l.h(q+3,k,7)
l.h(q+4,k,8)}return null},
$S:0}
A.cP.prototype={
$0(){var t=this,s=64+t.b*8+t.d-3,r=56+(t.c+1)*8+t.e-19,q=t.a.a
q.al(s+4,r+16,7,3,1)
q.bx($.dV(),s,r)
return null},
$S:0}
A.cQ.prototype={
$0(){var t=this
return t.a.bZ(t.b,t.c,t.d)},
$S:0}
A.cR.prototype={
$0(){var t=this
return t.a.bT(t.b,t.c,t.d)},
$S:0}
A.cS.prototype={
$2(a,b){var t,s,r=u.r
r.a(a)
r.a(b)
t=B.a.U(a.a,b.a)
if(t!==0)return t
s=B.c.U(a.b,b.b)
if(s!==0)return s
return B.a.U(a.c,b.c)},
$S:14}
A.H.prototype={}
A.c2.prototype={
cM(a,b){var t,s,r=this
if(a<0||b<0||a>=r.a||b>=r.b)return 255
t=r.c
s=b*r.a+a
if(!(s>=0&&s<t.length))return A.b(t,s)
return t[s]}}
A.c1.prototype={
bI(){var t,s,r,q,p=A.ee(),o=A.fF(p),n=this.f
n.y=o
if(o){t=A.U(A.d(v.G.document).body)
if(t!=null)A.d(t.classList).add("touch")}if(p.p(0,"cpu")==="1")n.d=B.o
else if(p.p(0,"cpu")==="0")n.d=B.r
else if(o)n.d=B.o
if(p.p(0,"debug")==="1")n.w=!0
if(p.p(0,"mute")==="1")n.x=!0
s=p.p(0,"view")
if(s==null)s=""
if(s==="3q"||s==="oblique"||p.p(0,"iso")==="0")n.e=B.G
else if(s==="iso"||s==="isometric"||p.p(0,"iso")==="1")n.e=B.j
if(p.p(0,"autostart")==="1"){n.ad()
t=p.p(0,"warp")
r=A.dw(t==null?"":t,null)
for(t=(r==null?0:r)*60,q=0;q<t;++q)n.bF(0.016666666666666666,B.x)
n.bD()}this.bs()},
bs(){A.y(A.d(v.G.window).requestAnimationFrame(A.A(this.gck())))},
cl(a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=A.ap(a3)/1000,a2=a0.w
a0.w=a1
t=a2==null?0:a1-a2
if(t<0||t>0.25)t=0
a0.r+=t
a0.x+=t
s=a0.d
r=s.b_("ArrowUp","ArrowDown","ArrowLeft","ArrowRight")
q=s.x
if(q.a===0&&q.b===0)q=r
p=s.a
o=p.v(0,"KeyZ")||p.v(0,"KeyX")||s.c.v(0,"fire")
n=s.b_("KeyW","KeyS","KeyA","KeyD")
p=p.v(0,"Space")
m=s.b
l=m.v(0,"Enter")||m.v(0,"NumpadEnter")||m.v(0,"KeyZ")||m.v(0,"Space")||s.d.v(0,"start")
k=m.v(0,"Digit1")
j=m.v(0,"Digit2")
i=m.v(0,"Escape")||m.v(0,"KeyP")||s.d.v(0,"pause")
h=m.v(0,"F1")
g=m.v(0,"KeyM")||s.d.v(0,"mute")
f=m.v(0,"KeyR")||s.d.v(0,"map")
e=m.v(0,"KeyV")||s.d.v(0,"view")
m.I(0)
s.d.I(0)
s=a0.y
m=s.e||l
l=s.f||k
k=s.r||j
j=s.w||i
i=s.x||h
h=s.y||g
g=s.z||f
d=new A.b_(q,o,n,p,m,l,k,j,i,h,g,s.Q||e)
a0.y=B.x
s=a0.f
c=0
b=!0
for(;;){if(!(a0.r>=0.016666666666666666&&c<5))break
s.bF(0.016666666666666666,b?d:new A.b_(q,o,n,p,!1,!1,!1,!1,!1,!1,!1,!1))
a0.r-=0.016666666666666666;++c
b=!1}if(c===5)a0.r=0
if(c===0)a0.y=d
for(p=s.bD(),o=p.length,n=a0.e,a=0;a<p.length;p.length===o||(0,A.x)(p),++a)n.cZ(p[a],s.x)
p=a0.c
p.d0(s,a0.x)
a0.b.d_(p.a)
a0.bs()},
c8(){var t=v.G
A.d(t.window).addEventListener("keydown",A.A(new A.cU(this)))
A.d(t.document).addEventListener("pointerdown",A.A(new A.cV(this)))}}
A.cU.prototype={
$1(a){A.d(a)
this.a.e.bE()},
$S:2}
A.cV.prototype={
$1(a){A.d(a)
this.a.e.bE()},
$S:2}
A.co.prototype={
bE(){var t,s
try{t=this.a
if(t==null)t=this.a=A.d(new v.G.AudioContext())
A.d(t.resume())}catch(s){this.a=null}},
cZ(a,b){var t=this,s="sawtooth",r="square",q="triangle"
if(b||t.a==null)return
if(a instanceof A.bk){t.a9(240,0.13,0.055,52,s)
t.a9(90,0.08,0.035,45,r)}else if(a instanceof A.bf)t.cH(880,0.045,0.016,1320)
else if(a instanceof A.aT)t.a9(150,0.045,0.02,70,r)
else if(a instanceof A.bl){t.a9(520,0.28,0.06,70,s)
t.a9(130,0.16,0.04,40,r)}else if(a instanceof A.bi){t.aN(330,0.07,0.03)
t.a4(440,0.1,0.11,0.03)}else if(a instanceof A.bh)if(a.b==null){t.cI(220,0.16,0.035,q)
t.cJ(180,0.16,0.16,0.035,q)}else{t.aN(392,0.09,0.03)
t.a4(523,0.09,0.1,0.03)
t.a4(659,0.14,0.2,0.03)}else if(a instanceof A.b8){t.aN(392,0.1,0.035)
t.a4(523,0.1,0.12,0.035)
t.a4(659,0.1,0.24,0.035)
t.a4(784,0.28,0.36,0.035)}},
a5(a,b,c,d,e,f){var t,s,r,q,p=this.a
if(p==null)return
t=A.ap(p.currentTime)+c
s=A.d(p.createOscillator())
r=A.d(p.createGain())
s.type=f
A.d(A.d(s.frequency).setValueAtTime(a,t))
if(e!=null&&e>0)A.d(A.d(s.frequency).exponentialRampToValueAtTime(e,t+b))
A.d(A.d(r.gain).setValueAtTime(0.0001,t))
A.d(A.d(r.gain).exponentialRampToValueAtTime(d,t+0.005))
q=t+b
A.d(A.d(r.gain).exponentialRampToValueAtTime(0.0001,q))
A.U(s.connect(r))
A.U(r.connect(A.d(p.destination)))
s.start(t)
s.stop(q+0.03)},
a9(a,b,c,d,e){return this.a5(a,b,0,c,d,e)},
cH(a,b,c,d){return this.a5(a,b,0,c,d,"square")},
aN(a,b,c){return this.a5(a,b,0,c,null,"square")},
a4(a,b,c,d){return this.a5(a,b,c,d,null,"square")},
cI(a,b,c,d){return this.a5(a,b,0,c,null,d)},
cJ(a,b,c,d,e){return this.a5(a,b,c,d,null,e)}}
A.ch.prototype={
bK(a){var t,s,r,q,p=this,o=p.a
o.width=320
o.height=240
o=p.b
o.imageSmoothingEnabled=!1
o=A.d(o.createImageData(320,240))
p.c!==$&&A.dP()
p.c=o
o=u.c.a(o.data)
p.d!==$&&A.dP()
p.d=o
o=new Uint8Array(256)
p.e!==$&&A.dP()
p.e=o
for(t=0;t<16;++t){s=$.eX()[t]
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
d_(a){var t,s,r,q,p,o,n,m,l,k=this,j=a.c
for(t=j.length,s=k.d,r=k.e,q=0;q<t;++q){p=j[q]*4
o=q*4
s===$&&A.o()
r===$&&A.o()
if(!(p<256))return A.b(r,p)
n=r[p]
s.$flags&2&&A.z(s)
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
A.c7.prototype={
cn(a){var t
A.d(a)
t=A.aq(a.code)
if(B.b6.v(0,t))a.preventDefault()
if(A.dd(a.repeat))return
this.a.j(0,t)
this.b.j(0,t)},
cp(a){this.a.ap(0,A.aq(A.d(a).code))},
ci(a){var t,s=this
A.d(a)
s.a.I(0)
s.b.I(0)
s.c.I(0)
s.d.I(0)
t=s.e
if(t.a>0){t.b=t.c=t.d=t.e=t.f=null
t.a=0
t.au()}s.bn()},
bO(){var t,s=this,r=v.G,q=A.U(A.d(r.document).getElementById("touch-stick"))
if(q==null)return
s.f=q
t=A.U(A.d(r.document).getElementById("touch-knob"))
s.r=t==null?null:t
q.addEventListener("pointerdown",A.A(new A.d1(s,q)))
q.addEventListener("contextmenu",A.A(s.gai()))},
bN(a,b){var t,s,r=A.U(A.d(v.G.document).getElementById(a))
if(r==null)return
r.addEventListener("pointerdown",A.A(new A.d_(this,b)))
for(t=this.gcw(),s=0;s<3;++s)r.addEventListener(B.aK[s],A.A(t))
r.addEventListener("contextmenu",A.A(this.gai()))},
a7(a,b){var t=A.U(A.d(v.G.document).getElementById(a))
if(t==null)return
t.addEventListener("pointerdown",A.A(new A.d0(this,b)))
t.addEventListener("contextmenu",A.A(this.gai()))},
ct(a){var t
A.d(a)
t=this.w
if(t==null||A.y(a.pointerId)!==t)return
this.bv(A.y(a.clientX),A.y(a.clientY))},
cr(a){A.d(a)
this.bo(a)
if(A.y(a.pointerId)===this.w)this.bn()},
bo(a){var t=this.e.ap(0,A.y(A.d(a).pointerId))
if(t!=null)this.c.ap(0,t)},
bv(a,b){var t,s,r,q,p,o=this.f
if(o==null)return
t=A.d(o.getBoundingClientRect())
s=A.ap(t.width)/2
if(s<=0)return
r=(a-(A.ap(t.left)+s))/s
q=(b-(A.ap(t.top)+s))/s
p=Math.sqrt(r*r+q*q)
if(p<0.16){this.bt(B.d)
return}if(p>1){r/=p
q/=p}this.bt(new A.c(r,q))},
bt(a){var t,s,r,q
this.x=a
t=this.r
if(t==null)return
s=this.f
s=s==null?null:A.ap(A.d(s.getBoundingClientRect()).width)
r=(s==null?0:s)*0.26
s=A.d(t.style)
q=a.a
q=q===0&&a.b===0?"translate(0px, 0px)":"translate("+B.a.a0(q*r,1)+"px, "+B.a.a0(a.b*r,1)+"px)"
s.transform=q},
bn(){var t,s,r=this
r.w=null
r.x=B.d
t=r.f
if(t!=null)A.d(t.classList).remove("active")
s=r.r
if(s!=null)A.d(s.style).transform="translate(0px, 0px)"},
cj(a){var t
A.d(a)
t=A.U(A.d(v.G.document).body)
t=t==null?null:A.dd(A.d(t.classList).contains("touch"))
if(t===!0)a.preventDefault()},
b_(a,b,c,d){var t,s=this.a,r=s.v(0,c)?-1:0
if(s.v(0,d))++r
t=s.v(0,a)?-1:0
return new A.c(r,s.v(0,b)?t+1:t).P()}}
A.d1.prototype={
$1(a){var t
A.d(a)
a.preventDefault()
t=this.a
if(t.w!=null)return
t.w=A.y(a.pointerId)
A.d(this.b.classList).add("active")
t.bv(A.y(a.clientX),A.y(a.clientY))},
$S:2}
A.d_.prototype={
$1(a){var t,s
A.d(a)
a.preventDefault()
t=this.a
s=this.b
t.e.A(0,A.y(a.pointerId),s)
t.c.j(0,s)},
$S:2}
A.d0.prototype={
$1(a){A.d(a).preventDefault()
this.a.d.j(0,this.b)},
$S:2};(function aliases(){var t=J.a3.prototype
t.bJ=t.k})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers.installStaticTearOff,r=hunkHelpers._instance_1u,q=hunkHelpers._static_1
t(J,"hn","fl",16)
s(A,"i3",2,null,["$1$2","$2"],["eR",function(a,b){return A.eR(a,b,u.H)}],5,0)
s(A,"i2",2,null,["$1$2","$2"],["eQ",function(a,b){return A.eQ(a,b,u.H)}],5,0)
r(A.c1.prototype,"gck","cl",15)
var p
r(p=A.c7.prototype,"gcm","cn",1)
r(p,"gco","cp",1)
r(p,"gcg","ci",1)
r(p,"gcs","ct",1)
r(p,"gcq","cr",1)
r(p,"gcw","bo",1)
r(p,"gai","cj",1)
q(A,"i5","bN",17)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.q,null)
r(A.q,[A.ds,J.bK,A.bj,J.aS,A.cj,A.j,A.cT,A.h,A.ae,A.D,A.ak,A.ay,A.bo,A.a4,A.C,A.aD,A.cB,A.P,A.c8,A.ca,A.ao,A.c9,A.am,A.bp,A.aU,A.bF,A.d9,A.d2,A.cJ,A.d4,A.cl,A.ag,A.c_,A.bn,A.d5,A.cn,A.cf,A.a0,A.L,A.bG,A.ad,A.cE,A.S,A.a5,A.aH,A.aJ,A.T,A.c,A.b_,A.cm,A.cq,A.I,A.cM,A.H,A.c2,A.c1,A.co,A.ch,A.c7])
r(J.bK,[J.bM,J.b0,J.b3,J.b2,J.b4,J.aB,J.ac])
r(J.b3,[J.a3,J.l,A.aF,A.bb])
r(J.a3,[J.bY,J.aj,J.a2])
s(J.bL,A.bj)
s(J.cy,J.l)
r(J.aB,[J.aA,J.b1])
r(A.cj,[A.b6,A.cL,A.d3,A.cg,A.cW,A.aw,A.c5,A.cX,A.bm,A.ci])
s(A.aL,A.j)
s(A.bE,A.aL)
r(A.h,[A.aY,A.aN])
s(A.aC,A.aY)
r(A.aC,[A.bg,A.b7])
r(A.ay,[A.aW,A.aZ])
r(A.a4,[A.aV,A.bu])
s(A.aX,A.aV)
r(A.C,[A.bJ,A.bC,A.bD,A.c4,A.di,A.dk,A.cF,A.cG,A.cH,A.cI,A.cU,A.cV,A.d1,A.d_,A.d0])
s(A.ab,A.bJ)
r(A.c4,[A.c3,A.ax])
s(A.Y,A.aD)
s(A.b5,A.Y)
r(A.bD,[A.dj,A.cD,A.cY,A.cw,A.cS])
r(A.bb,[A.bQ,A.aG])
r(A.aG,[A.bq,A.bs])
s(A.br,A.bq)
s(A.b9,A.br)
s(A.bt,A.bs)
s(A.ba,A.bt)
r(A.b9,[A.bR,A.bS])
r(A.ba,[A.bT,A.bU,A.bV,A.bW,A.bX,A.af,A.bc])
s(A.bv,A.d3)
s(A.al,A.bu)
r(A.bC,[A.db,A.da,A.cr,A.cs,A.ct,A.cu,A.cv,A.cN,A.cO,A.cP,A.cQ,A.cR])
s(A.bH,A.aU)
s(A.c6,A.bH)
s(A.cZ,A.bF)
r(A.aw,[A.be,A.cp])
r(A.d2,[A.az,A.bI,A.bB,A.ai,A.R,A.aE])
r(A.L,[A.bk,A.bf,A.aT,A.bl,A.bi,A.bh,A.b8])
t(A.aL,A.ak)
t(A.bq,A.j)
t(A.br,A.D)
t(A.bs,A.j)
t(A.bt,A.D)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",n:"double",B:"num",m:"String",V:"bool",ag:"Null",i:"List",q:"Object",N:"Map",p:"JSObject"},mangledNames:{},types:["~()","~(p)","ag(p)","@()","V(a0)","0^(0^,0^)<B>","@(@)","@(@,m)","@(m)","~(q?,q?)","N<m,m>(N<m,m>,m)","V(S)","a(a)","a(I,I)","a(H,H)","~(n)","a(@,@)","ad(a)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti")}
A.h2(v.typeUniverse,JSON.parse('{"bY":"a3","aj":"a3","a2":"a3","id":"aF","bM":{"V":[],"k":[]},"b0":{"k":[]},"b3":{"p":[]},"a3":{"p":[]},"l":{"i":["1"],"p":[],"h":["1"]},"bL":{"bj":[]},"cy":{"l":["1"],"i":["1"],"p":[],"h":["1"]},"aS":{"M":["1"]},"aB":{"n":[],"B":[],"W":["B"]},"aA":{"n":[],"a":[],"B":[],"W":["B"],"k":[]},"b1":{"n":[],"B":[],"W":["B"],"k":[]},"ac":{"m":[],"W":["m"],"ea":[],"k":[]},"bE":{"j":["a"],"ak":["a"],"i":["a"],"h":["a"],"j.E":"a","ak.E":"a"},"aY":{"h":["1"]},"aC":{"h":["1"]},"ae":{"M":["1"]},"aL":{"j":["1"],"ak":["1"],"i":["1"],"h":["1"]},"bg":{"aC":["1"],"h":["1"]},"ay":{"N":["1","2"]},"aW":{"ay":["1","2"],"N":["1","2"]},"bo":{"M":["1"]},"aZ":{"ay":["1","2"],"N":["1","2"]},"aV":{"a4":["1"],"c0":["1"],"h":["1"]},"aX":{"aV":["1"],"a4":["1"],"c0":["1"],"h":["1"]},"bJ":{"C":[],"X":[]},"ab":{"C":[],"X":[]},"C":{"X":[]},"bC":{"C":[],"X":[]},"bD":{"C":[],"X":[]},"c4":{"C":[],"X":[]},"c3":{"C":[],"X":[]},"ax":{"C":[],"X":[]},"Y":{"aD":["1","2"],"dt":["1","2"],"N":["1","2"]},"b5":{"Y":["1","2"],"aD":["1","2"],"dt":["1","2"],"N":["1","2"]},"af":{"dz":[],"j":["a"],"i":["a"],"G":["a"],"p":[],"h":["a"],"D":["a"],"k":[],"j.E":"a"},"aF":{"p":[],"k":[]},"bb":{"p":[]},"bQ":{"p":[],"k":[]},"aG":{"G":["1"],"p":[]},"b9":{"j":["n"],"i":["n"],"G":["n"],"p":[],"h":["n"],"D":["n"]},"ba":{"j":["a"],"i":["a"],"G":["a"],"p":[],"h":["a"],"D":["a"]},"bR":{"j":["n"],"i":["n"],"G":["n"],"p":[],"h":["n"],"D":["n"],"k":[],"j.E":"n"},"bS":{"j":["n"],"i":["n"],"G":["n"],"p":[],"h":["n"],"D":["n"],"k":[],"j.E":"n"},"bT":{"j":["a"],"i":["a"],"G":["a"],"p":[],"h":["a"],"D":["a"],"k":[],"j.E":"a"},"bU":{"j":["a"],"i":["a"],"G":["a"],"p":[],"h":["a"],"D":["a"],"k":[],"j.E":"a"},"bV":{"j":["a"],"i":["a"],"G":["a"],"p":[],"h":["a"],"D":["a"],"k":[],"j.E":"a"},"bW":{"j":["a"],"i":["a"],"G":["a"],"p":[],"h":["a"],"D":["a"],"k":[],"j.E":"a"},"bX":{"j":["a"],"i":["a"],"G":["a"],"p":[],"h":["a"],"D":["a"],"k":[],"j.E":"a"},"bc":{"dA":[],"j":["a"],"i":["a"],"G":["a"],"p":[],"h":["a"],"D":["a"],"k":[],"j.E":"a"},"ao":{"M":["1"]},"aN":{"h":["1"]},"al":{"a4":["1"],"e7":["1"],"c0":["1"],"h":["1"]},"am":{"M":["1"]},"j":{"i":["1"],"h":["1"]},"aD":{"N":["1","2"]},"b7":{"aC":["1"],"h":["1"]},"bp":{"M":["1"]},"a4":{"c0":["1"],"h":["1"]},"bu":{"a4":["1"],"c0":["1"],"h":["1"]},"bH":{"aU":["m","i<a>"]},"c6":{"aU":["m","i<a>"]},"n":{"B":[],"W":["B"]},"a":{"B":[],"W":["B"]},"i":{"h":["1"]},"B":{"W":["B"]},"m":{"W":["m"],"ea":[]},"c_":{"M":["a"]},"bk":{"L":[]},"bf":{"L":[]},"aT":{"L":[]},"bl":{"L":[]},"bi":{"L":[]},"bh":{"L":[]},"b8":{"L":[]},"fg":{"i":["a"],"h":["a"]},"dA":{"i":["a"],"h":["a"]},"dz":{"i":["a"],"h":["a"]},"fe":{"i":["a"],"h":["a"]},"fK":{"i":["a"],"h":["a"]},"ff":{"i":["a"],"h":["a"]},"fL":{"i":["a"],"h":["a"]},"fc":{"i":["n"],"h":["n"]},"fd":{"i":["n"],"h":["n"]}}'))
A.h1(v.typeUniverse,JSON.parse('{"aY":1,"aL":1,"aG":1,"bu":1,"bF":2}'))
var u=(function rtii(){var t=A.ar
return{_:t("a0"),U:t("W<@>"),Z:t("X"),p:t("L"),v:t("ab<a>"),Y:t("h<@>"),b:t("l<a0>"),w:t("l<bG>"),o:t("l<L>"),I:t("l<S>"),W:t("l<T>"),s:t("l<m>"),j:t("l<c>"),V:t("l<H>"),D:t("l<I>"),x:t("l<n>"),n:t("l<@>"),t:t("l<a>"),T:t("b0"),m:t("p"),M:t("a2"),E:t("G<@>"),J:t("ad"),F:t("i<a0>"),R:t("i<T>"),a:t("i<@>"),L:t("i<a>"),f:t("N<m,m>"),c:t("af"),P:t("ag"),K:t("q"),z:t("S"),O:t("ie"),Q:t("bg<c>"),N:t("m"),q:t("a5"),k:t("k"),A:t("aj"),r:t("H"),B:t("I"),d:t("aN<a5>"),y:t("V"),i:t("n"),S:t("a"),e:t("e1<ag>?"),C:t("p?"),u:t("i<a>?"),X:t("q?"),G:t("m?"),h:t("a5?"),g:t("c9?"),l:t("V?"),dd:t("n?"),a3:t("a?"),ae:t("B?"),H:t("B")}})();(function constants(){var t=hunkHelpers.makeConstList
B.a6=J.bK.prototype
B.b=J.l.prototype
B.c=J.aA.prototype
B.a=J.aB.prototype
B.i=J.ac.prototype
B.a7=J.a2.prototype
B.a8=J.b3.prototype
B.b2=A.bc.prototype
B.R=J.bY.prototype
B.C=J.aj.prototype
B.n=new A.ab(A.i2(),u.v)
B.m=new A.ab(A.i3(),u.v)
B.D=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.T=function() {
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
B.Y=function(getTagFallback) {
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
B.U=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.X=function(hooks) {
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
B.W=function(hooks) {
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
B.V=function(hooks) {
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

B.Z=new A.cJ()
B.bl=new A.cT()
B.F=new A.c6()
B.a_=new A.d5()
B.j=new A.bB(0,"isometric")
B.G=new A.bB(1,"oblique")
B.q=new A.R(0,"grass")
B.a0=new A.R(1,"flower")
B.H=new A.R(2,"pebble")
B.I=new A.R(3,"rubble")
B.a1=new A.R(4,"crater")
B.a2=new A.R(5,"bones")
B.a3=new A.R(6,"debris")
B.a4=new A.R(7,"track")
B.r=new A.bI(0,"twoPlayers")
B.o=new A.bI(1,"vsCpu")
B.a5=new A.az(0,"title")
B.v=new A.az(1,"playing")
B.J=new A.az(2,"paused")
B.w=new A.az(3,"results")
B.d=new A.c(0,0)
B.x=new A.b_(B.d,!1,B.d,!1,!1,!1,!1,!1,!1,!1,!1,!1)
B.a9=t([0,0],u.t)
B.K=t(["###","..#",".#.","...",".#."],u.s)
B.f=t([0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21],u.t)
B.L=t([2761760,4864558,7826268,11049086,15985368,14997697,4476206,6844735,9082214,11845009,14202218,3886938,7705500,7619381,11031871,12876380],u.t)
B.e=new A.ai(0,"floor")
B.h=new A.ai(1,"rock")
B.k=new A.ai(2,"wall")
B.l=new A.ai(3,"tree")
B.M=t([B.e,B.h,B.k,B.l],A.ar("l<ai>"))
B.bk=new A.c(0,-1)
B.t=new A.c(0,1)
B.u=new A.c(-1,0)
B.p=new A.c(1,0)
B.y=t([B.bk,B.t,B.u,B.p],u.j)
B.aK=t(["pointerup","pointercancel","pointerleave"],u.s)
B.O=t([],u.b)
B.aL=t([],u.j)
B.b4={}
B.b0=new A.aW(B.b4,[],A.ar("aW<m,m>"))
B.aQ=t(["...","...","...","...","..."],u.s)
B.aU=t(["###","#.#","###","#.#","#.#"],u.s)
B.aV=t(["##.","#.#","##.","#.#","##."],u.s)
B.ab=t(["###","#..","#..","#..","###"],u.s)
B.ak=t(["##.","#.#","#.#","#.#","##."],u.s)
B.ap=t(["###","#..","##.","#..","###"],u.s)
B.aO=t(["###","#..","##.","#..","#.."],u.s)
B.aC=t(["###","#..","#.#","#.#","###"],u.s)
B.au=t(["#.#","#.#","###","#.#","#.#"],u.s)
B.aW=t(["###",".#.",".#.",".#.","###"],u.s)
B.aX=t(["..#","..#","..#","#.#","###"],u.s)
B.aw=t(["#.#","#.#","##.","#.#","#.#"],u.s)
B.ac=t(["#..","#..","#..","#..","###"],u.s)
B.aq=t(["#.#","###","###","#.#","#.#"],u.s)
B.aR=t(["##.","#.#","#.#","#.#","#.#"],u.s)
B.P=t(["###","#.#","#.#","#.#","###"],u.s)
B.ay=t(["###","#.#","###","#..","#.."],u.s)
B.aI=t(["###","#.#","#.#","###","..#"],u.s)
B.aS=t(["###","#.#","##.","#.#","#.#"],u.s)
B.N=t(["###","#..","###","..#","###"],u.s)
B.aP=t(["###",".#.",".#.",".#.",".#."],u.s)
B.aT=t(["#.#","#.#","#.#","#.#","###"],u.s)
B.ar=t(["#.#","#.#","#.#","#.#",".#."],u.s)
B.aH=t(["#.#","#.#","###","###","#.#"],u.s)
B.at=t(["#.#","#.#",".#.","#.#","#.#"],u.s)
B.aJ=t(["#.#","#.#",".#.",".#.",".#."],u.s)
B.az=t(["###","..#",".#.","#..","###"],u.s)
B.aB=t([".#.","##.",".#.",".#.","###"],u.s)
B.aM=t(["###","..#","###","#..","###"],u.s)
B.aF=t(["###","..#",".##","..#","###"],u.s)
B.ae=t(["#.#","#.#","###","..#","..#"],u.s)
B.aj=t(["###","#..","###","#.#","###"],u.s)
B.al=t(["###","..#",".#.",".#.",".#."],u.s)
B.ah=t(["###","#.#","###","#.#","###"],u.s)
B.aa=t(["###","#.#","###","..#","###"],u.s)
B.aY=t(["...",".#.","...",".#.","..."],u.s)
B.aG=t(["...","...","...","...",".#."],u.s)
B.as=t(["...","...","...",".#.","#.."],u.s)
B.ad=t(["...","...","###","...","..."],u.s)
B.b_=t(["...","...","...","...","###"],u.s)
B.ax=t(["..#","..#",".#.","#..","#.."],u.s)
B.af=t(["#.#","..#",".#.","#..","#.#"],u.s)
B.aZ=t([".#.",".#.",".#.","...",".#."],u.s)
B.ao=t(["...",".#.","###",".#.","..."],u.s)
B.aD=t(["...","###","...","###","..."],u.s)
B.aE=t(["...","#.#",".#.","#.#","..."],u.s)
B.aN=t([".#.",".#.","...","...","..."],u.s)
B.am=t(["..#",".#.",".#.",".#.","..#"],u.s)
B.ai=t(["#..",".#.",".#.",".#.","#.."],u.s)
B.an=t(["..#",".#.","#..",".#.","..#"],u.s)
B.aA=t(["#..",".#.","..#",".#.","#.."],u.s)
B.av=t(["#.#","###","#.#","###","#.#"],u.s)
B.ag=t(["#.#","#.#","...","...","..."],u.s)
B.b1=new A.aZ([" ",B.aQ,"A",B.aU,"B",B.aV,"C",B.ab,"D",B.ak,"E",B.ap,"F",B.aO,"G",B.aC,"H",B.au,"I",B.aW,"J",B.aX,"K",B.aw,"L",B.ac,"M",B.aq,"N",B.aR,"O",B.P,"P",B.ay,"Q",B.aI,"R",B.aS,"S",B.N,"T",B.aP,"U",B.aT,"V",B.ar,"W",B.aH,"X",B.at,"Y",B.aJ,"Z",B.az,"0",B.P,"1",B.aB,"2",B.aM,"3",B.aF,"4",B.ae,"5",B.N,"6",B.aj,"7",B.al,"8",B.ah,"9",B.aa,":",B.aY,".",B.aG,",",B.as,"-",B.ad,"_",B.b_,"/",B.ax,"%",B.af,"!",B.aZ,"?",B.K,"+",B.ao,"=",B.aD,"*",B.aE,"'",B.aN,"(",B.am,")",B.ai,"<",B.an,">",B.aA,"#",B.av,'"',B.ag],A.ar("aZ<m,i<m>>"))
B.z=new A.aE(0,"intro")
B.Q=new A.aE(1,"playing")
B.A=new A.aE(2,"roundOver")
B.B=new A.aE(3,"matchOver")
B.b5=new A.aH(B.d,!1,null)
B.b3={ArrowUp:0,ArrowDown:1,ArrowLeft:2,ArrowRight:3,Space:4,Tab:5,F1:6,KeyZ:7,KeyX:8,KeyW:9,KeyA:10,KeyS:11,KeyD:12,Escape:13,KeyP:14,KeyM:15,KeyR:16,KeyV:17,Enter:18,NumpadEnter:19,Digit1:20,Digit2:21}
B.b6=new A.aX(B.b3,22,A.ar("aX<m>"))
B.b7=A.Q("i8")
B.b8=A.Q("i9")
B.b9=A.Q("fc")
B.ba=A.Q("fd")
B.bb=A.Q("fe")
B.bc=A.Q("ff")
B.bd=A.Q("fg")
B.be=A.Q("q")
B.bf=A.Q("fK")
B.bg=A.Q("fL")
B.bh=A.Q("dz")
B.bi=A.Q("dA")
B.bj=new A.cZ(!1)
B.S=new A.c(1,1)})();(function staticFields(){$.d6=null
$.K=A.f([],A.ar("l<q>"))
$.eb=null
$.dY=null
$.dX=null
$.eO=null
$.eL=null
$.eT=null
$.dg=null
$.dl=null
$.dL=null
$.ef=A.f([0,12,11,4,3,0,0,2,1,2,10,11,12,13,14,15],u.t)
$.eg=A.f([0,14,13,4,3,0,0,2,1,2,10,11,12,13,14,15],u.t)})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"ib","eW",()=>A.dh("_$dart_dartClosure"))
t($,"ia","dQ",()=>A.dh("_$dart_dartClosure_dartJSInterop"))
t($,"iq","f1",()=>A.f([new J.bL()],A.ar("l<bj>")))
t($,"io","f_",()=>A.fA(4096))
t($,"il","eY",()=>new A.db().$0())
t($,"im","eZ",()=>new A.da().$0())
t($,"ip","f0",()=>A.dO(B.be))
t($,"ic","eX",()=>A.fz(16,new A.cI(),!1,u.S))
t($,"ih","dS",()=>A.aK(A.f(["..00000..",".0222220.","002233200",".0044400.","..01410..","011111110","019999910","019999910","011111110","001111100"],u.s)))
t($,"ij","dU",()=>A.aK(A.f(["..00000..",".0222220.","002233200","001111100","..01110..","011111110","019999910","019999910","011111110","001111100"],u.s)))
t($,"ii","dT",()=>A.aK(A.f(["..00000..",".0222220.","002233200",".00144410","..0114100","011111110","019999110","019999110","011111110","001111100"],u.s)))
t($,"ik","dV",()=>A.aK(A.f(["....0000000....","..0088998800...",".088999998880..",".089998f899980.","088998888899980","088888888888880","0899877777f8980","088877777778880","088777f22777880",".0777722277780.","..07777777770..","...00777700....","....011110.....","....011110.....","....011110.....","....011110.....","...00111100....","...00111100....","....000000....."],u.s)))
t($,"ig","dR",()=>{var s=u.s
return A.f([A.aK(A.f(["..0000....",".033330...","03343330..","03433330..","03333330..",".03333330.","..033330..","...0000...",".........."],s)),A.aK(A.f(["...0000...","..033330..",".03433330.","033433330.","033333330.",".03333330.","..033330..","...0000...",".........."],s)),A.aK(A.f(["..........","..000000..",".03343330.","0343333330","0333333330",".03333330.","..000000..","..........",".........."],s))],A.ar("l<c2>"))})})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.aF,SharedArrayBuffer:A.aF,ArrayBufferView:A.bb,DataView:A.bQ,Float32Array:A.bR,Float64Array:A.bS,Int16Array:A.bT,Int32Array:A.bU,Int8Array:A.bV,Uint16Array:A.bW,Uint32Array:A.bX,Uint8ClampedArray:A.af,CanvasPixelArray:A.af,Uint8Array:A.bc})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aG.$nativeSuperclassTag="ArrayBufferView"
A.bq.$nativeSuperclassTag="ArrayBufferView"
A.br.$nativeSuperclassTag="ArrayBufferView"
A.b9.$nativeSuperclassTag="ArrayBufferView"
A.bs.$nativeSuperclassTag="ArrayBufferView"
A.bt.$nativeSuperclassTag="ArrayBufferView"
A.ba.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$0=function(){return this()}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.i0
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
//# sourceMappingURL=main.dart.js.map
