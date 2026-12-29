var mf=0,Uu=1,gf=2;var Ou=0,Qs=1,xf=2,Jr=3,Fi=0,wn=1,nn=2,fs=0,Zr=1,er=2,ku=3,Bu=4,tr=5;var nr=100,bf=101,vf=102,_f=103,yf=104,Mf=200,ps=201,Sf=202,wf=203,Ja=204,zu=205,Tf=206,Ef=207,Af=208,Rf=209,Cf=210,Pf=211,If=212,Nc=213,Fc=214,hc=0,dc=1,fc=2,Pr=3,pc=4,mc=5,gc=6,xc=7,Za=0,Lf=1,Df=2,Ui=0,Hu=1,Gu=2,Vu=3,$a=4,Wu=5,qu=6,Xu=7,Su="attached",Nf="detached",ju=300,ms=301,Ps=302,Qa=303,eo=304,vn=1e3,oi=1001,Ir=1002,Ft=1003,$r=1004;var to=1005;var qt=1006,Uc=1007;var Vn=1008;var Wn=1009,Ku=1010,Yu=1011,Qr=1012,Oc=1013,yi=1014,Nn=1015,Fn=1016,kc=1017,Bc=1018,ir=1020,Ju=35902,no=35899,Zu=1021,io=1022,hi=1023,Pi=1026,Oi=1027,sr=1028,zc=1029,Is=1030,Hc=1031;var Gc=1033,so=33776,ro=33777,ao=33778,oo=33779,Vc=35840,Wc=35841,qc=35842,Xc=35843,jc=36196,Kc=37492,Yc=37496,Jc=37488,Zc=37489,co=37490,$c=37491,Qc=37808,el=37809,tl=37810,nl=37811,il=37812,sl=37813,rl=37814,al=37815,ol=37816,cl=37817,ll=37818,ul=37819,hl=37820,dl=37821,fl=36492,pl=36494,ml=36495,gl=36283,xl=36284,lo=36285,bl=36286;var Gs=2300,Vs=2301,lc=2302,wu=2303,Tu=2400,Eu=2401,Au=2402,Ff=2500;var $u=0,uo=1,ea=2,Uf=3200;var ta=0,Of=1,Qn="",Gt="srgb",In="srgb-linear",Ta="linear",Rt="srgb";var uc=7680;var kf=519,Bf=512,zf=513,Hf=514,Qu=515,Gf=516,Vf=517,eh=518,th=519,nh=35044,vl=35048;var ih="300 es",ci=2e3,Lr=2001;function Hm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Gm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gm.Float16Array=Float16Array);function Vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wf(){let i=Dr("canvas");return i.style.display="block",i}var Sd={},Nr=null;function Ea(...i){let e="THREE."+i.shift();Nr?Nr("log",e,...i):console.log(e,...i)}function qf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=qf(i);let e="THREE."+i.shift();if(Nr)Nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=qf(i);let e="THREE."+i.shift();if(Nr)Nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function li(...i){let e=i.join(" ");e in Sd||(Sd[e]=!0,Ve(...i))}function Xf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var jf={[hc]:hc,[fc]:gc,[pc]:pc,[Pr]:mc,[dc]:dc,[gc]:fc,[xc]:xc,[mc]:Pr},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wd=1234567,Sa=Math.PI/180,Ws=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function sh(i,e){return(i%e+e)%e}function Wm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qm(i,e,t){return i!==e?(t-i)/(e-i):0}function wa(i,e,t){return(1-t)*i+t*e}function Xm(i,e,t,n){return wa(i,e,1-Math.exp(-t*n))}function jm(i,e=1){return e-Math.abs(sh(i,e*2)-e)}function Km(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ym(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zm(i,e){return i+Math.random()*(e-i)}function $m(i){return i*(.5-Math.random())}function Qm(i){i!==void 0&&(wd=i);let e=wd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function e0(i){return i*Sa}function t0(i){return i*Ws}function n0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function i0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ho(i){return Math.pow(2,Math.floor(Math.log2(i)))}function s0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*d,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*m,o*l);break;case"YXY":i.set(c*m,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*m,o*u,o*l);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=_l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ah(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=_l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var di={DEG2RAD:Sa,RAD2DEG:Ws,generateUUID:ki,clamp:mt,euclideanModulo:sh,mapLinear:Wm,inverseLerp:qm,lerp:wa,damp:Xm,pingpong:jm,smoothstep:Km,smootherstep:Ym,randInt:Jm,randFloat:Zm,randFloatSpread:$m,seededRandom:Qm,degToRad:e0,radToDeg:t0,isPowerOfTwo:n0,ceilPowerOfTwo:i0,floorPowerOfTwo:ho,setQuaternionFromProperEuler:s0,normalize:ah,denormalize:rh},Le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||c!==f||l!==m||u!==g){let x=c*f+l*m+u*g+d*y;x<0&&(f=-f,m=-m,g=-g,y=-y,x=-x);let p=1-o;if(x<.9995){let v=Math.acos(x),S=Math.sin(v);p=Math.sin(p*v)/S,o=Math.sin(o*v)/S,c=c*p+f*o,l=l*p+m*o,u=u*p+g*o,d=d*p+y*o}else{c=c*p+f*o,l=l*p+m*o,u=u*p+g*o,d=d*p+y*o;let v=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=v,l*=v,u*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+u*d+c*m-l*f,e[t+1]=c*g+u*f+l*d-o*m,e[t+2]=l*g+u*m+o*f-c*d,e[t+3]=u*g-o*d-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),f=c(n/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*d+l*m*g,this._y=l*m*d-f*u*g,this._z=l*u*g+f*m*d,this._w=l*u*d-f*m*g;break;case"YXZ":this._x=f*u*d+l*m*g,this._y=l*m*d-f*u*g,this._z=l*u*g-f*m*d,this._w=l*u*d+f*m*g;break;case"ZXY":this._x=f*u*d-l*m*g,this._y=l*m*d+f*u*g,this._z=l*u*g+f*m*d,this._w=l*u*d-f*m*g;break;case"ZYX":this._x=f*u*d-l*m*g,this._y=l*m*d+f*u*g,this._z=l*u*g-f*m*d,this._w=l*u*d+f*m*g;break;case"YZX":this._x=f*u*d+l*m*g,this._y=l*m*d+f*u*g,this._z=l*u*g-f*m*d,this._w=l*u*d-f*m*g;break;case"XZY":this._x=f*u*d-l*m*g,this._y=l*m*d-f*u*g,this._z=l*u*g+f*m*d,this._w=l*u*d+f*m*g;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=n+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new G,Td=new Ln,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],m=n[5],g=n[8],y=s[0],x=s[3],p=s[6],v=s[1],S=s[4],M=s[7],A=s[2],b=s[5],h=s[8];return r[0]=a*y+o*v+c*A,r[3]=a*x+o*S+c*b,r[6]=a*p+o*M+c*h,r[1]=l*y+u*v+d*A,r[4]=l*x+u*S+d*b,r[7]=l*p+u*M+d*h,r[2]=f*y+m*v+g*A,r[5]=f*x+m*S+g*b,r[8]=f*p+m*M+g*h,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,f=o*c-u*r,m=l*r-a*c,g=t*d+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*l-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=m*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(e,t)),this}rotate(e){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-e)),this}translate(e,t){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$l=new $e,Ed=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r0(){let i={enabled:!0,workingColorSpace:In,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[In]:{primaries:e,whitePoint:n,transfer:Ta,toXYZ:Ed,fromXYZ:Ad,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Ed,fromXYZ:Ad,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var dt=r0();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,bc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Dr("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(is(t[n]/255)*255):t[n]=is(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},a0=0,Fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ql(s[a].image)):r.push(Ql(s[a]))}else r=Ql(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var o0=0,eu=new G,mn=class i extends Ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=oi,s=oi,r=qt,a=Vn,o=hi,c=Wn,l=i.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=ki(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eu).x}get height(){return this.source.getSize(eu).y}get depth(){return this.source.getSize(eu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=ju;mn.DEFAULT_ANISOTROPY=1;var ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],m=c[5],g=c[9],y=c[2],x=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(g+x)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,M=(m+1)/2,A=(p+1)/2,b=(u+f)/4,h=(d+y)/4,_=(g+x)/4;return S>M&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=h/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=_/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=h/r,s=_/r),this.set(n,s,r,t),this}let v=Math.sqrt((x-g)*(x-g)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(x-g)/v,this.y=(d-y)/v,this.z=(f-u)/v,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends Ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends vc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Aa=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ra=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ca=class extends _n{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ra(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Xe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,d,f,m,g,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,d,f,m,g,y,x)}set(e,t,n,s,r,a,o,c,l,u,d,f,m,g,y,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=f,p[3]=m,p[7]=g,p[11]=y,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*u,m=a*d,g=o*u,y=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=m+g*l,t[5]=f-y*l,t[9]=-o*c,t[2]=y-f*l,t[6]=g+m*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,m=c*d,g=l*u,y=l*d;t[0]=f+y*o,t[4]=g*o-m,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=y+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,m=c*d,g=l*u,y=l*d;t[0]=f-y*o,t[4]=-a*d,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=y-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,m=a*d,g=o*u,y=o*d;t[0]=c*u,t[4]=g*l-m,t[8]=f*l+y,t[1]=c*d,t[5]=y*l+f,t[9]=m*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,m=a*l,g=o*c,y=o*l;t[0]=c*u,t[4]=y-f*d,t[8]=g*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=m*d+g,t[10]=f-y*d}else if(e.order==="XZY"){let f=a*c,m=a*l,g=o*c,y=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+y,t[5]=a*u,t[9]=m*d-g,t[2]=g*d-m,t[6]=o*u,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(c0,e,l0)}lookAt(e,t,n){let s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),ys.crossVectors(n,jn),ys.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),ys.crossVectors(n,jn)),ys.normalize(),Do.crossVectors(jn,ys),s[0]=ys.x,s[4]=Do.x,s[8]=jn.x,s[1]=ys.y,s[5]=Do.y,s[9]=jn.y,s[2]=ys.z,s[6]=Do.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],m=n[13],g=n[2],y=n[6],x=n[10],p=n[14],v=n[3],S=n[7],M=n[11],A=n[15],b=s[0],h=s[4],_=s[8],C=s[12],R=s[1],U=s[5],z=s[9],E=s[13],D=s[2],k=s[6],H=s[10],O=s[14],W=s[3],L=s[7],N=s[11],X=s[15];return r[0]=a*b+o*R+c*D+l*W,r[4]=a*h+o*U+c*k+l*L,r[8]=a*_+o*z+c*H+l*N,r[12]=a*C+o*E+c*O+l*X,r[1]=u*b+d*R+f*D+m*W,r[5]=u*h+d*U+f*k+m*L,r[9]=u*_+d*z+f*H+m*N,r[13]=u*C+d*E+f*O+m*X,r[2]=g*b+y*R+x*D+p*W,r[6]=g*h+y*U+x*k+p*L,r[10]=g*_+y*z+x*H+p*N,r[14]=g*C+y*E+x*O+p*X,r[3]=v*b+S*R+M*D+A*W,r[7]=v*h+S*U+M*k+A*L,r[11]=v*_+S*z+M*H+A*N,r[15]=v*C+S*E+M*O+A*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],m=e[14],g=e[3],y=e[7],x=e[11],p=e[15],v=c*m-l*f,S=o*m-l*d,M=o*f-c*d,A=a*m-l*u,b=a*f-c*u,h=a*d-o*u;return t*(y*v-x*S+p*M)-n*(g*v-x*A+p*b)+s*(g*S-y*A+p*h)-r*(g*M-y*b+x*h)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],m=e[11],g=e[12],y=e[13],x=e[14],p=e[15],v=t*o-n*a,S=t*c-s*a,M=t*l-r*a,A=n*c-s*o,b=n*l-r*o,h=s*l-r*c,_=u*y-d*g,C=u*x-f*g,R=u*p-m*g,U=d*x-f*y,z=d*p-m*y,E=f*p-m*x,D=v*E-S*z+M*U+A*R-b*C+h*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return e[0]=(o*E-c*z+l*U)*k,e[1]=(s*z-n*E-r*U)*k,e[2]=(y*h-x*b+p*A)*k,e[3]=(f*b-d*h-m*A)*k,e[4]=(c*R-a*E-l*C)*k,e[5]=(t*E-s*R+r*C)*k,e[6]=(x*M-g*h-p*S)*k,e[7]=(u*h-f*M+m*S)*k,e[8]=(a*z-o*R+l*_)*k,e[9]=(n*R-t*z-r*_)*k,e[10]=(g*b-y*M+p*v)*k,e[11]=(d*M-u*b-m*v)*k,e[12]=(o*C-a*U-c*_)*k,e[13]=(t*U-n*C+s*_)*k,e[14]=(y*S-g*A-x*v)*k,e[15]=(u*A-d*S+f*v)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,f=r*l,m=r*u,g=r*d,y=a*u,x=a*d,p=o*d,v=c*l,S=c*u,M=c*d,A=n.x,b=n.y,h=n.z;return s[0]=(1-(y+p))*A,s[1]=(m+M)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(m-M)*b,s[5]=(1-(f+p))*b,s[6]=(x+v)*b,s[7]=0,s[8]=(g+S)*h,s[9]=(x-v)*h,s[10]=(1-(f+y))*h,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),c=gr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let l=1/a,u=1/o,d=1/c;return gi.elements[0]*=l,gi.elements[1]*=l,gi.elements[2]*=l,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,t.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=ci,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),g,y;if(c)g=r/(a-r),y=a*r/(a-r);else if(o===ci)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Lr)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ci,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),g,y;if(c)g=1/(a-r),y=a/(a-r);else if(o===ci)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Lr)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new G,gi=new Xe,c0=new G(0,0,0),l0=new G(1,1,1),ys=new G,Do=new G,jn=new G,Rd=new Xe,Cd=new Ln,Jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cd.setFromEuler(this),this.setFromQuaternion(Cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},u0=0,Pd=new G,xr=new Ln,Zi=new Xe,No=new G,fa=new G,h0=new G,d0=new Ln,Id=new G(1,0,0),Ld=new G(0,1,0),Dd=new G(0,0,1),Nd={type:"added"},f0={type:"removed"},br={type:"childadded",child:null},tu={type:"childremoved",child:null},nu=!0,iu=!0,tn=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Jn,n=new Ln,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new $e}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=nu,this.matrixWorldAutoUpdate=iu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Id,e)}rotateY(e){return this.rotateOnAxis(Ld,e)}rotateZ(e){return this.rotateOnAxis(Dd,e)}translateOnAxis(e,t){return Pd.copy(e).applyQuaternion(this.quaternion),this.position.add(Pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Id,e)}translateY(e){return this.translateOnAxis(Ld,e)}translateZ(e){return this.translateOnAxis(Dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?No.copy(e):No.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(fa,No,this.up):Zi.lookAt(No,fa,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Zi),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nd),br.child=e,this.dispatchEvent(br),br.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(f0),tu.child=e,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nd),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,h0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,d0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu=e}};tn.DEFAULT_UP=new G(0,1,0);var Mn=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},p0={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,n),p=this._getHandJoint(l,y);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Os={h:0,s:0,l:0};function su(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=sh(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=su(a,r,e+1/3),this.g=su(a,r,e),this.b=su(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=Kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return dt.workingToColorSpace(An.copy(this),e),Math.round(mt(An.r*255,0,255))*65536+Math.round(mt(An.g*255,0,255))*256+Math.round(mt(An.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Gt){dt.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Os),xi.s===0&&(xi.h=Os.h),Os.s===0&&(Os.h=xi.h);let n=wa(xi.h,Os.h,t),s=wa(xi.s,Os.s,t),r=wa(xi.l,Os.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Ce;Ce.NAMES=Kf;var Pa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ss=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new G,$i=new G,ru=new G,Qi=new G,vr=new G,_r=new G,Fd=new G,au=new G,ou=new G,cu=new G,lu=new ct,uu=new ct,hu=new ct,Ia=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bi.subVectors(s,t),$i.subVectors(n,t),ru.subVectors(e,t);let a=bi.dot(bi),o=bi.dot($i),c=bi.dot(ru),l=$i.dot($i),u=$i.dot(ru),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(a,Qi.y),c.addScaledVector(o,Qi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return lu.setScalar(0),uu.setScalar(0),hu.setScalar(0),lu.fromBufferAttribute(e,t),uu.fromBufferAttribute(e,n),hu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lu,r.x),a.addScaledVector(uu,r.y),a.addScaledVector(hu,r.z),a}static isFrontFacing(e,t,n,s){return bi.subVectors(n,t),$i.subVectors(e,t),bi.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),bi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;vr.subVectors(s,n),_r.subVectors(r,n),au.subVectors(e,n);let c=vr.dot(au),l=_r.dot(au);if(c<=0&&l<=0)return t.copy(n);ou.subVectors(e,s);let u=vr.dot(ou),d=_r.dot(ou);if(u>=0&&d<=u)return t.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(vr,a);cu.subVectors(e,r);let m=vr.dot(cu),g=_r.dot(cu);if(g>=0&&m<=g)return t.copy(r);let y=m*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(_r,o);let x=u*g-m*d;if(x<=0&&d-u>=0&&m-g>=0)return Fd.subVectors(r,s),o=(d-u)/(d-u+(m-g)),t.copy(s).addScaledVector(Fd,o);let p=1/(x+y+f);return a=y*p,o=f*p,t.copy(n).addScaledVector(vr,a).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(e.matrixWorld),this.union(Fo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pa),Uo.subVectors(this.max,pa),yr.subVectors(e.a,pa),Mr.subVectors(e.b,pa),Sr.subVectors(e.c,pa),!du(m0,yr,Mr,Sr,Uo)))return!1;Ms.subVectors(Mr,yr),Ss.subVectors(Sr,Mr),ks.subVectors(yr,Sr);let t=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-ks.z,ks.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,ks.z,0,-ks.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-ks.y,ks.x,0];return du(t,yr,Mr,Sr,Uo)?(Oo.crossVectors(Ms,Ss),t=[Oo.x,Oo.y,Oo.z],du(t,yr,Mr,Sr,Uo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new G,new G,new G,new G,new G,new G,new G,new G],vi=new G,Fo=new Zn,yr=new G,Mr=new G,Sr=new G,Ms=new G,Ss=new G,ks=new G,pa=new G,Uo=new G,Oo=new G,Bs=new G,m0=[1,0,0,0,1,0,0,0,1];function du(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bs.fromArray(i,r);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),c=e.dot(Bs),l=t.dot(Bs),u=n.dot(Bs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var ln=new G,ko=new Le,g0=0,Mt=class extends Ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nh,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?_l(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ko.fromBufferAttribute(this,t),ko.applyMatrix3(e),this.setXY(t,ko.x,ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ah(e,this.array)}};var kr=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Br=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},x0=new Zn,ma=new G,fu=new G,zn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):x0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ma,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(fu)),this.expandByPoint(ma.copy(e.center).sub(fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},b0=0,ai=new Xe,pu=new tn,wr=new G,Kn=new Zn,ga=new Zn,Ai=new G,Bo=new G,zo=new G,Pt=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hm(e)?Br:kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return pu.lookAt(e),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bo.addVectors(this.boundingBox.min,Kn.min),zo.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Bo),this.boundingBox.expandByPoint(zo)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(Bo.addVectors(Kn.min,ga.min),zo.addVectors(Kn.max,ga.max),Kn.expandByPoint(Bo),Kn.expandByPoint(zo)):(Kn.expandByPoint(ga.min),Kn.expandByPoint(ga.max))}Kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ai.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ai));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ai.fromBufferAttribute(o,l),c&&(wr.fromBufferAttribute(e,l),Ai.add(wr)),s=Math.max(s,n.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new G,c[C]=new G;let u=new G,d=new G,f=new G,m=new Le,g=new Le,y=new Le,x=new G,p=new G;function v(C,R,U){l[C]=l[R]=l[U]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,U),m.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),y.fromBufferAttribute(r,U),d.sub(u),f.sub(u),g.sub(m),y.sub(m);let z=1/(g.x*y.y-y.x*g.y);isFinite(z)&&(x.copy(d).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(z),p.copy(f).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(z),o[C].add(x),o[R].add(x),o[U].add(x),c[C].add(p),c[R].add(p),c[U].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,R=S.length;C<R;++C){let U=S[C],z=U.start,E=U.count;for(let D=z,k=Math.min(e.count,z+E);D<k;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new G,A=new G,b=new G,h=new G;function _(C){b.fromBufferAttribute(s,C),h.copy(b);let R=o[C];M.copy(R),M.sub(b.multiplyScalar(b.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(h.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(h,M).normalize()),A.crossVectors(h,R);let z=A.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,z)}for(let C=0,R=n.count;C<R;++C)l[C]&&_(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,u=new G,d=new G;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),y=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,x),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,x),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ai.fromBufferAttribute(e,t),Ai.normalize(),e.setXYZ(t,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u),m=0,g=0;for(let y=0,x=c.length;y<x;y++){o.isInterleavedBufferAttribute?m=c[y]*o.data.stride+o.offset:m=c[y]*u;for(let p=0;p<u;p++)f[g++]=l[m++]}return new Mt(f,u,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let f=l[u],m=e(f,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let m=l[d];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ud(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ki()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Pn=new G,Hr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?_l(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ah(e,this.data.array)}},mu=new G,v0=new G,_0=new $e,Yn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=mu.subVectors(n,t).cross(v0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_0.getNormalMatrix(e),s=this.coplanarPoint(mu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},y0=0,Rn=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Zr,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=zu,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uc,this.stencilZFail=uc,this.stencilZPass=uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new G,gu=new G,Ho=new G,Go=new G,Es=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gu.copy(e).add(t).multiplyScalar(.5),Ho.copy(t).sub(e).normalize(),Go.copy(this.origin).sub(gu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ho),o=Go.dot(this.direction),c=-Go.dot(Ho),l=Go.lengthSq(),u=Math.abs(1-a*a),d,f,m,g;if(u>0)if(d=a*c-o,f=a*o-c,g=r*u,d>=0)if(f>=-g)if(f<=g){let y=1/u;d*=y,f*=y,m=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gu).addScaledVector(Ho,f),m}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,m=e.z-a.z,g=t.x-a.x,y=t.y-a.y,x=t.z-a.z,p=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(c),A=Math.abs(l),b=Math.abs(u),h,_,C,R,U,z,E,D,k,H,O,W;if(M>=A&&M>=b?(C=c,z=d,k=g,W=p,c>=0?(h=l,_=u,R=f,U=m,E=y,D=x,H=v,O=S):(h=u,_=l,R=m,U=f,E=x,D=y,H=S,O=v)):A>=b?(C=l,z=f,k=y,W=v,l>=0?(h=u,_=c,R=m,U=d,E=x,D=g,H=S,O=p):(h=c,_=u,R=d,U=m,E=g,D=x,H=p,O=S)):(C=u,z=m,k=x,W=S,u>=0?(h=c,_=l,R=d,U=f,E=g,D=y,H=p,O=v):(h=l,_=c,R=f,U=d,E=y,D=g,H=v,O=p)),C===0)return null;let L=h/C,N=_/C,X=1/C,Q=R-L*z,de=U-N*z,q=E-L*k,Z=D-N*k,ie=H-L*W,me=O-N*W,ae=ie*Z-me*q,fe=Q*me-de*ie,Ue=q*de-Z*Q;if(s){if(ae<0||fe<0||Ue<0)return null}else if((ae<0||fe<0||Ue<0)&&(ae>0||fe>0||Ue>0))return null;let he=ae+fe+Ue;if(he===0)return null;let Oe=X*(ae*z+fe*k+Ue*W);return(he>0?Oe<0:Oe>0)?null:this.at(Oe/he,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Od=new Xe,zs=new Es,Vo=new zn,kd=new G,Wo=new G,qo=new G,Xo=new G,Bd=new G,zd=new G,Hd=new G,jo=new Le,Ko=new Le,Yo=new Le,xu=new ct,Jo=new ct,Gd=new G,Zo=new G,st=class extends tn{constructor(e=new Pt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Jo.setScalar(0);for(let l=0,u=a.length;l<u;l++){let d=c[l];d!==0&&(xu.fromBufferAttribute(a[l],t),o?Jo.addScaledVector(xu,d):Jo.addScaledVector(xu.sub(n),d))}n.add(Jo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Vo.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Vo,kd)===null||zs.origin.distanceToSquared(kd)>(e.far-e.near)**2))&&(Od.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Od),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let x=f[g],p=a[x.materialIndex],v=Math.max(x.start,m.start),S=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let M=v,A=S;M<A;M+=3){let b=o.getX(M),h=o.getX(M+1),_=o.getX(M+2);s=$o(this,p,e,n,l,u,d,b,h,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let x=g,p=y;x<p;x+=3){let v=o.getX(x),S=o.getX(x+1),M=o.getX(x+2);s=$o(this,a,e,n,l,u,d,v,S,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let x=f[g],p=a[x.materialIndex],v=Math.max(x.start,m.start),S=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let M=v,A=S;M<A;M+=3){let b=M,h=M+1,_=M+2;s=$o(this,p,e,n,l,u,d,b,h,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let x=g,p=y;x<p;x+=3){let v=x,S=x+1,M=x+2;s=$o(this,a,e,n,l,u,d,v,S,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function M0(i,e,t,n,s,r,a,o){let c;if(e.side===wn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Fi,o),c===null)return null;Zo.copy(o),Zo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Zo);return l<t.near||l>t.far?null:{distance:l,point:Zo.clone(),object:i}}function $o(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Wo),i.getVertexAttribute("position",c,qo),i.getVertexAttribute("position",l,Xo);let u=M0(i,e,t,n,Wo,qo,Xo,Gd);if(u){let d=new G;Ia.getBarycoord(Gd,Wo,qo,Xo,d),s&&(i.getVertexAttribute("uv",o,jo),i.getVertexAttribute("uv",c,Ko),i.getVertexAttribute("uv",l,Yo),u.uv=new Le().addScaledVector(jo,d.x).addScaledVector(Ko,d.y).addScaledVector(Yo,d.z)),r&&(i.getVertexAttribute("uv1",o,jo),i.getVertexAttribute("uv1",c,Ko),i.getVertexAttribute("uv1",l,Yo),u.uv1=new Le().addScaledVector(jo,d.x).addScaledVector(Ko,d.y).addScaledVector(Yo,d.z)),a&&(i.getVertexAttribute("normal",o,Bd),i.getVertexAttribute("normal",c,zd),i.getVertexAttribute("normal",l,Hd),u.normal=new G().addScaledVector(Bd,d.x).addScaledVector(zd,d.y).addScaledVector(Hd,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new G,materialIndex:0};Ia.getNormal(Wo,qo,Xo,f.normal),u.face=f,u.barycoord=d}return u}var xa=new ct,Vd=new ct,Wd=new ct,qd=new ct,ba=new ct,Qo=new G,bu=new zn,Xd=new Xe,vu=new Es,La=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Su,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qo),this.boundingBox.expandByPoint(Qo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qo),this.boundingSphere.expandByPoint(Qo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bu.copy(this.boundingSphere),bu.applyMatrix4(s),e.ray.intersectsSphere(bu)!==!1&&(Xd.copy(s).invert(),vu.copy(e.ray).applyMatrix4(Xd),!(this.boundingBox!==null&&vu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ba.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ba),n.x=ba.x,n.y=ba.y,n.z=ba.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Su?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Vd.fromBufferAttribute(s.attributes.skinIndex,e),Wd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(xa.copy(t),t.set(0,0,0,0)):(xa.set(t.x,t.y,t.z,1),t.set(0,0,0)),xa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Wd.getComponent(r);if(a!==0){let o=Vd.getComponent(r);qd.copy(xa).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(qd,a)}}return t.isVector4&&(t.w=xa.w),t.applyMatrix4(this.bindMatrixInverse)}},Gr=class extends tn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vr=class extends mn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ft,u=Ft,d,f){super(null,a,o,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jd=new Xe,S0=new Xe,Da=class i{constructor(e=[],t=[]){this.uuid=ki(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:S0;jd.multiplyMatrices(o,t[r]),jd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vr(t,e,e,hi,Nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ve("Skeleton: No bone found with UUID:",r),a=new Gr),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},_i=class extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new Xe,Kd=new Xe,ec=[],Yd=new Zn,w0=new Xe,va=new st,_a=new zn,qs=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,w0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),Yd.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),_a.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(n),e.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Kd.multiplyMatrices(n,Tr),va.matrixWorld=Kd,va.raycast(e,ec);for(let a=0,o=ec.length;a<o;a++){let c=ec[a];c.instanceId=r,c.object=this,t.push(c)}ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,sr,Nn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hs=new zn,T0=new Le(.5,.5),tc=new G,As=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],m=r[7],g=r[8],y=r[9],x=r[10],p=r[11],v=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-a,m-u,p-g,A-v).normalize(),s[1].setComponents(l+a,m+u,p+g,A+v).normalize(),s[2].setComponents(l+o,m+d,p+y,A+S).normalize(),s[3].setComponents(l-o,m-d,p-y,A-S).normalize(),n)s[4].setComponents(c,f,x,M).normalize(),s[5].setComponents(l-c,m-f,p-x,A-M).normalize();else if(s[4].setComponents(l-c,m-f,p-x,A-M).normalize(),t===ci)s[5].setComponents(l+c,m+f,p+x,A+M).normalize();else if(t===Lr)s[5].setComponents(c,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);let t=T0.distanceTo(e.center);return Hs.radius=.7071067811865476+t,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(tc.x=s.normal.x>0?e.max.x:e.min.x,tc.y=s.normal.y>0?e.max.y:e.min.y,tc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jd=new Xe,_c=class i{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new As),n[s].setFromProjectionMatrix(Jd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new As),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Wr=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yc=new G,Mc=new G,Zd=new Xe,ya=new Es,nc=new zn,_u=new G,$d=new G,Xs=class extends tn{constructor(e=new Pt,t=new Wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)yc.fromBufferAttribute(t,s-1),Mc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=yc.distanceTo(Mc);e.setAttribute("lineDistance",new bt(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(s),nc.radius+=r,e.ray.intersectsSphere(nc)===!1)return;Zd.copy(s).invert(),ya.copy(e.ray).applyMatrix4(Zd);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=m,x=g-1;y<x;y+=l){let p=u.getX(y),v=u.getX(y+1),S=ic(this,e,ya,c,p,v,y);S&&t.push(S)}if(this.isLineLoop){let y=u.getX(g-1),x=u.getX(m),p=ic(this,e,ya,c,y,x,g-1);p&&t.push(p)}}else{let m=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let y=m,x=g-1;y<x;y+=l){let p=ic(this,e,ya,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=ic(this,e,ya,c,g-1,m,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ic(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(yc.fromBufferAttribute(o,s),Mc.fromBufferAttribute(o,r),t.distanceSqToSegment(yc,Mc,_u,$d)>n)return;_u.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_u);if(!(l<e.near||l>e.far))return{distance:l,point:$d.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Qd=new G,ef=new G,Na=class extends Xs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Qd.fromBufferAttribute(t,s),ef.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qd.distanceTo(ef);e.setAttribute("lineDistance",new bt(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fa=class extends Xs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},qr=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tf=new Xe,Ru=new Es,sc=new zn,rc=new G,js=class extends tn{constructor(e=new Pt,t=new qr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(s),sc.radius+=r,e.ray.intersectsSphere(sc)===!1)return;tf.copy(s).invert(),Ru.copy(e.ray).applyMatrix4(tf);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=f,y=m;g<y;g++){let x=l.getX(g);rc.fromBufferAttribute(d,x),nf(rc,x,c,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=f,y=m;g<y;g++)rc.fromBufferAttribute(d,g),nf(rc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nf(i,e,t,n,s,r,a){let o=Ru.distanceSqToPoint(i);if(o<t){let c=new G;Ru.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ua=class extends mn{constructor(e=[],t=ms,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Li=class extends mn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends mn{constructor(e,t,n=yi,s,r,a,o=Ft,c=Ft,l,u=Pi,d=1){if(u!==Pi&&u!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oa=class extends rs{constructor(e,t=yi,n=ms,s,r,a=Ft,o=Ft,c,l=Pi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ka=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Hn=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function g(y,x,p,v,S,M,A,b,h,_,C){let R=M/h,U=A/_,z=M/2,E=A/2,D=b/2,k=h+1,H=_+1,O=0,W=0,L=new G;for(let N=0;N<H;N++){let X=N*U-E;for(let Q=0;Q<k;Q++){let de=Q*R-z;L[y]=de*v,L[x]=X*S,L[p]=D,l.push(L.x,L.y,L.z),L[y]=0,L[x]=0,L[p]=b>0?1:-1,u.push(L.x,L.y,L.z),d.push(Q/h),d.push(1-N/_),O+=1}}for(let N=0;N<_;N++)for(let X=0;X<h;X++){let Q=f+X+k*N,de=f+X+k*(N+1),q=f+(X+1)+k*(N+1),Z=f+(X+1)+k*N;c.push(Q,de,Z),c.push(de,q,Z),W+=6}o.addGroup(m,W,C),m+=W,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var as=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new G,u=new Le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let m=n+d/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(o,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ui=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],m=[],g=0,y=[],x=n/2,p=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new bt(d,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(m,2));function v(){let M=new G,A=new G,b=0,h=(t-e)/n;for(let _=0;_<=r;_++){let C=[],R=_/r,U=R*(t-e)+e;for(let z=0;z<=s;z++){let E=z/s,D=E*c+o,k=Math.sin(D),H=Math.cos(D);A.x=U*k,A.y=-R*n+x,A.z=U*H,d.push(A.x,A.y,A.z),M.set(k,h,H).normalize(),f.push(M.x,M.y,M.z),m.push(E,1-R),C.push(g++)}y.push(C)}for(let _=0;_<s;_++)for(let C=0;C<r;C++){let R=y[C][_],U=y[C+1][_],z=y[C+1][_+1],E=y[C][_+1];(e>0||C!==0)&&(u.push(R,U,E),b+=3),(t>0||C!==r-1)&&(u.push(U,z,E),b+=3)}l.addGroup(p,b,0),p+=b}function S(M){let A=g,b=new Le,h=new G,_=0,C=M===!0?e:t,R=M===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,x*R,0),f.push(0,R,0),m.push(.5,.5),g++;let U=g;for(let z=0;z<=s;z++){let D=z/s*c+o,k=Math.cos(D),H=Math.sin(D);h.x=C*H,h.y=x*R,h.z=C*k,d.push(h.x,h.y,h.z),f.push(0,R,0),b.x=k*.5+.5,b.y=H*.5*R+.5,m.push(b.x,b.y),g++}for(let z=0;z<s;z++){let E=A+z,D=U+z;M===!0?u.push(D,D+1,E):u.push(D+1,D,E),_+=3}l.addGroup(p,_,M===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Sc=class i extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(r.slice(),3)),this.setAttribute("uv",new bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new G,M=new G,A=new G;for(let b=0;b<t.length;b+=3)m(t[b+0],S),m(t[b+1],M),m(t[b+2],A),c(S,M,A,v)}function c(v,S,M,A){let b=A+1,h=[];for(let _=0;_<=b;_++){h[_]=[];let C=v.clone().lerp(M,_/b),R=S.clone().lerp(M,_/b),U=b-_;for(let z=0;z<=U;z++)z===0&&_===b?h[_][z]=C:h[_][z]=C.clone().lerp(R,z/U)}for(let _=0;_<b;_++)for(let C=0;C<2*(b-_)-1;C++){let R=Math.floor(C/2);C%2===0?(f(h[_][R+1]),f(h[_+1][R]),f(h[_][R])):(f(h[_][R+1]),f(h[_+1][R+1]),f(h[_+1][R]))}}function l(v){let S=new G;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function u(){let v=new G;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=x(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;a.push(M,1-A)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],A=a[v+4],b=Math.max(S,M,A),h=Math.min(S,M,A);b>.9&&h<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function m(v,S){let M=v*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){let v=new G,S=new G,M=new G,A=new G,b=new Le,h=new Le,_=new Le;for(let C=0,R=0;C<r.length;C+=9,R+=6){v.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),b.set(a[R+0],a[R+1]),h.set(a[R+2],a[R+3]),_.set(a[R+4],a[R+5]),A.copy(v).add(S).add(M).divideScalar(3);let U=x(A);y(b,R+0,v,U),y(h,R+2,S,U),y(_,R+4,M,U)}}function y(v,S,M,A){A<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=A/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ba=class i extends Sc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Dn=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=e/o,f=t/c,m=[],g=[],y=[],x=[];for(let p=0;p<u;p++){let v=p*f-a;for(let S=0;S<l;S++){let M=S*d-r;g.push(M,-v,0),y.push(0,0,1),x.push(S/o),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let S=v+l*p,M=v+l*(p+1),A=v+1+l*(p+1),b=v+1+l*p;m.push(S,M,b),m.push(M,A,b)}this.setIndex(m),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ks=class i extends Pt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],d=e,f=(t-e)/s,m=new G,g=new Le;for(let y=0;y<=s;y++){for(let x=0;x<=n;x++){let p=r+x/n*a;m.x=d*Math.cos(p),m.y=d*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,u.push(g.x,g.y)}d+=f}for(let y=0;y<s;y++){let x=y*(n+1);for(let p=0;p<n;p++){let v=p+x,S=v,M=v+n+1,A=v+n+2,b=v+1;o.push(S,M,b),o.push(M,A,b)}}this.setIndex(o),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var za=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new G,f=new G,m=[],g=[],y=[],x=[];for(let p=0;p<=n;p++){let v=[],S=p/n,M=a+S*o,A=e*Math.cos(M),b=Math.sqrt(e*e-A*A),h=0;p===0&&a===0?h=.5/t:p===n&&c===Math.PI&&(h=-.5/t);for(let _=0;_<=t;_++){let C=_/t,R=s+C*r;d.x=-b*Math.cos(R),d.y=A,d.z=b*Math.sin(R),g.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),x.push(C+h,1-S),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let S=u[p][v+1],M=u[p][v],A=u[p+1][v],b=u[p+1][v+1];(p!==0||a>0)&&m.push(S,M,b),(p!==n-1||c<Math.PI)&&m.push(M,A,b)}this.setIndex(m),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(sf(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(sf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=rr(i[t]);for(let s in n)e[s]=n[s]}return e}function sf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function E0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function oh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Yf={clone:rr,merge:Cn},A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=E0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wc=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$n=class extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends $n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ha=class extends Rn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ce(16777215),this.specular=new Ce(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ga=class extends Rn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tc=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ec=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ts(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function C0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function rf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function P0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ac=class extends Di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tu,endingEnd:Tu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eu:r=e,o=2*t-n;break;case Au:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Eu:a=e,c=2*n-t;break;case Au:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),y=g*g,x=y*g,p=-f*x+2*f*y-f*g,v=(1+f)*x+(-1.5-2*f)*y+(-.5+f)*g+1,S=(-1-m)*x+(1.5+m)*y+.5*g,M=m*x-m*y;for(let A=0;A!==o;++A)r[A]=p*a[u+A]+v*a[l+A]+S*a[c+A]+M*a[d+A];return r}},Rc=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),d=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*u;return r}},Cc=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pc=class extends Di{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(s-t),y=1-g;for(let x=0;x!==o;++x)r[x]=a[l+x]*y+a[c+x]*g;return r}let f=o*2,m=e-1;for(let g=0;g!==o;++g){let y=a[l+g],x=a[c+g],p=m*f+g*2,v=d[p],S=d[p+1],M=e*f+g*2,A=u[M],b=u[M+1],h=L0(n,t,v,A,s);r[g]=Jf(h,y,S,b,x)}return r}};function Jf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function I0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function L0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Jf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=I0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ma(e.settings)&&(n.settings={inTangents:Ts(e.settings.inTangents,Array),outTangents:Ts(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case Vs:t=this.InterpolantFactoryMethodLinear;break;case lc:t=this.InterpolantFactoryMethodSmooth;break;case wu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return lc;case this.InterpolantFactoryMethodBezier:return wu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ma(this.settings)&&(af(this.settings.inTangents,e),af(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ma(this.settings)&&(of(this.settings.inTangents,e),of(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ze("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Vm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ze("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,f=d-n,m=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[f+g]||y!==t[m+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function af(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function of(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Vs;var os=class extends Gn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Gs;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="color";var cs=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};cs.prototype.ValueTypeName="number";var Ic=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Ln.slerpFlat(r,0,a,l-o,a,l,c);return r}},ls=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}};ls.prototype.ValueTypeName="quaternion";ls.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Gn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Gs;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};Rs.prototype.ValueTypeName="vector";var Wa=class{constructor(e="",t=-1,n=[],s=Ff){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ki(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(N0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Gn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=C0(c);c=rf(c,1,u),l=rf(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new cs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let d=u[1],f=s[d];f||(s[d]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function D0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cs;case"vector":case"vector2":case"vector3":case"vector4":return Rs;case"color":return Va;case"quaternion":return ls;case"bool":case"boolean":return os;case"string":return us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function N0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=D0(i.type);if(i.times===void 0){let n=[],s=[];P0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ma(i.settings)&&(t.settings={inTangents:Ts(i.settings.inTangents,Float32Array),outTangents:Ts(i.settings.outTangents,Float32Array)}),t}var Ci={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(cf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!cf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function cf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Lc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let m=l[d],g=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zf=new Lc,Ni=class{constructor(e){this.manager=e!==void 0?e:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ni.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns={},Cu=class extends Error{constructor(e,t){super(e),this.response=t}},Xr=class extends Ni{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ci.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ns[e]!==void 0){ns[e].push({onLoad:t,onProgress:n,onError:s});return}ns[e]=[],ns[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ns[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=f?parseInt(f):0,g=m!==0,y=0,x=new ReadableStream({start(p){v();function v(){d.read().then(({done:S,value:M})=>{if(S)p.close();else{y+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:m});for(let b=0,h=u.length;b<h;b++){let _=u[b];_.onProgress&&_.onProgress(A)}p.enqueue(M),v()}},S=>{p.error(S)})}}});return new Response(x)}else throw new Cu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,m=new TextDecoder(f);return l.arrayBuffer().then(g=>m.decode(g))}}}).then(l=>{Ci.add(`file:${e}`,l);let u=ns[e];delete ns[e];for(let d=0,f=u.length;d<f;d++){let m=u[d];m.onLoad&&m.onLoad(l)}}).catch(l=>{let u=ns[e];if(u===void 0)throw this.manager.itemError(e),l;delete ns[e];for(let d=0,f=u.length;d<f;d++){let m=u[d];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Er=new WeakMap,jr=class extends Ni{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ci.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Er.get(a);d===void 0&&(d=[],Er.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Dr("img");function c(){u(),t&&t(this);let d=Er.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onLoad&&m.onLoad(this)}Er.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),Ci.remove(`image:${e}`);let f=Er.get(this)||[];for(let m=0;m<f.length;m++){let g=f[m];g.onError&&g.onError(d)}Er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ci.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ys=class extends Ni{constructor(e){super(e)}load(e,t,n,s){let r=new mn,a=new jr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Js=class extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qa=class extends Js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yu=new Xe,lf=new G,uf=new G,Kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(lf),uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){yu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Lr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ac=new G,oc=new Ln,Ri=new G,Zs=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ac,oc,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,oc,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ac,oc,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,oc,Ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ws=new G,hf=new Le,df=new Le,Jt=class extends Zs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,hf,df),t.subVectors(df,hf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pu=class extends Kr{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ws*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},$s=class extends Js{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Pu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Iu=class extends Kr{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},Xa=class extends Js{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hs=class extends Zs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lu=class extends Kr{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Lu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ds=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ja=class extends Pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Mu=new WeakMap,Ka=class extends Ni{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ci.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Mu.has(a)===!0?(s&&s(Mu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ci.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Mu.set(c,l),Ci.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ci.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ar=-90,Rr=1,Yr=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Ar,Rr,e,t);s.layers=this.layers,this.add(s);let r=new Jt(Ar,Rr,e,t);r.layers=this.layers,this.add(r);let a=new Jt(Ar,Rr,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Ar,Rr,e,t);o.layers=this.layers,this.add(o);let c=new Jt(Ar,Rr,e,t);c.layers=this.layers,this.add(c);let l=new Jt(Ar,Rr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Dc=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ch="\\[\\]\\.:\\/",F0=new RegExp("["+ch+"]","g"),lh="[^"+ch+"]",U0="[^"+ch.replace("\\.","")+"]",O0=/((?:WC+[\/:])*)/.source.replace("WC",lh),k0=/(WCOD+)?/.source.replace("WCOD",U0),B0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),H0=new RegExp("^"+O0+k0+B0+z0+"$"),G0=["material","materials","bones","map"],cc=["__proto__","constructor","prototype"],Du=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(e){let t=H0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);G0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(cc.includes(n)||cc.includes(t.objectIndex)||cc.includes(s)||cc.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Du;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xy=new Float32Array(1);var ff=new Xe,Ya=class{constructor(e,t,n=0,s=1/0){this.ray=new Es(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ff.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ff),this}intersectObject(e,t=!0,n=[]){return Nu(e,this,n,t),n.sort(pf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nu(e[s],this,n,t);return n.sort(pf),n}};function pf(i,e){return i.distance-e.distance}function Nu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nu(r[a],e,t,!0)}}var Fu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function uh(i,e,t,n){let s=V0(n);switch(t){case Zu:return i*e;case sr:return i*e/s.components*s.byteLength;case zc:return i*e/s.components*s.byteLength;case Is:return i*e*2/s.components*s.byteLength;case Hc:return i*e*2/s.components*s.byteLength;case io:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case Gc:return i*e*4/s.components*s.byteLength;case so:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:case Xc:return Math.max(i,16)*Math.max(e,8)/4;case Vc:case qc:return Math.max(i,8)*Math.max(e,8)/2;case jc:case Kc:case Jc:case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yc:case co:case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gl:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case lo:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function V0(i){switch(i){case Wn:case Ku:return{byteLength:1,components:1};case Qr:case Yu:case Fn:return{byteLength:2,components:1};case kc:case Bc:return{byteLength:2,components:4};case yi:case Oc:case Nn:return{byteLength:4,components:1};case Ju:case no:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function q0(i){let e=new WeakMap;function t(c,l){let u=c.array,d=c.usage,f=u.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,u,d),c.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,u){let d=l.array,f=l.updateRanges;if(i.bindBuffer(u,c),f.length===0)i.bufferSubData(u,0,d);else{f.sort(s);let m=0;for(let g=1;g<f.length;g++){let y=f[m],x=f[g];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++m,f[m]=x)}f.length=m+1;for(let g=0,y=f.length;g<y;g++){let x=f[g];i.bufferSubData(u,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var X0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,K0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ag=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,mg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ug=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Og=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Wg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,px=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_x=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Px=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$x=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,eb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ab=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ob=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ub=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,db=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_b=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:X0,alphahash_pars_fragment:j0,alphamap_fragment:K0,alphamap_pars_fragment:Y0,alphatest_fragment:J0,alphatest_pars_fragment:Z0,aomap_fragment:$0,aomap_pars_fragment:Q0,batching_pars_vertex:eg,batching_vertex:tg,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:sg,iridescence_fragment:rg,bumpmap_pars_fragment:ag,clipping_planes_fragment:og,clipping_planes_pars_fragment:cg,clipping_planes_pars_vertex:lg,clipping_planes_vertex:ug,color_fragment:hg,color_pars_fragment:dg,color_pars_vertex:fg,color_vertex:pg,common:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:xg,displacementmap_vertex:bg,emissivemap_fragment:vg,emissivemap_pars_fragment:_g,colorspace_fragment:yg,colorspace_pars_fragment:Mg,envmap_fragment:Sg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Tg,envmap_pars_vertex:Eg,envmap_physical_pars_fragment:Og,envmap_vertex:Ag,fog_vertex:Rg,fog_pars_vertex:Cg,fog_fragment:Pg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Dg,lights_lambert_fragment:Ng,lights_lambert_pars_fragment:Fg,lights_pars_begin:Ug,lights_toon_fragment:kg,lights_toon_pars_fragment:Bg,lights_phong_fragment:zg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Wg,lights_fragment_maps:qg,lights_fragment_end:Xg,lightprobes_pars_fragment:jg,logdepthbuf_fragment:Kg,logdepthbuf_pars_fragment:Yg,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:Zg,map_fragment:$g,map_pars_fragment:Qg,map_particle_fragment:ex,map_particle_pars_fragment:tx,metalnessmap_fragment:nx,metalnessmap_pars_fragment:ix,morphinstance_vertex:sx,morphcolor_vertex:rx,morphnormal_vertex:ax,morphtarget_pars_vertex:ox,morphtarget_vertex:cx,normal_fragment_begin:lx,normal_fragment_maps:ux,normal_pars_fragment:hx,normal_pars_vertex:dx,normal_vertex:fx,normalmap_pars_fragment:px,clearcoat_normal_fragment_begin:mx,clearcoat_normal_fragment_maps:gx,clearcoat_pars_fragment:xx,iridescence_pars_fragment:bx,opaque_fragment:vx,packing:_x,premultiplied_alpha_fragment:yx,project_vertex:Mx,dithering_fragment:Sx,dithering_pars_fragment:wx,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Ex,shadowmap_pars_fragment:Ax,shadowmap_pars_vertex:Rx,shadowmap_vertex:Cx,shadowmask_pars_fragment:Px,skinbase_vertex:Ix,skinning_pars_vertex:Lx,skinning_vertex:Dx,skinnormal_vertex:Nx,specularmap_fragment:Fx,specularmap_pars_fragment:Ux,tonemapping_fragment:Ox,tonemapping_pars_fragment:kx,transmission_fragment:Bx,transmission_pars_fragment:zx,uv_pars_fragment:Hx,uv_pars_vertex:Gx,uv_vertex:Vx,worldpos_vertex:Wx,background_vert:qx,background_frag:Xx,backgroundCube_vert:jx,backgroundCube_frag:Kx,cube_vert:Yx,cube_frag:Jx,depth_vert:Zx,depth_frag:$x,distance_vert:Qx,distance_frag:eb,equirect_vert:tb,equirect_frag:nb,linedashed_vert:ib,linedashed_frag:sb,meshbasic_vert:rb,meshbasic_frag:ab,meshlambert_vert:ob,meshlambert_frag:cb,meshmatcap_vert:lb,meshmatcap_frag:ub,meshnormal_vert:hb,meshnormal_frag:db,meshphong_vert:fb,meshphong_frag:pb,meshphysical_vert:mb,meshphysical_frag:gb,meshtoon_vert:xb,meshtoon_frag:bb,points_vert:vb,points_frag:_b,shadow_vert:yb,shadow_frag:Mb,sprite_vert:Sb,sprite_frag:wb},mo=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ua(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Hn(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:fs});r.uniforms.tEquirect.value=t;let a=new st(s,r),o=t.minFilter;return t.minFilter===Vn&&(t.minFilter=qt),new Yr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Sl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new st(new Hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ms||e.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$f(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wl(i,e,t){return new mo(i,{minFilter:Vn,generateMipmaps:e,type:Fn,colorSpace:In,depthBuffer:t})}function sa(i,e,t){return new jt({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:wn,blending:fs,depthTest:!1,depthWrite:!1})}function $f(i){return sa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Qf(i){return sa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tb=256,ep=256,Eb=512,fh=class{constructor(e){this._cubeMapGenerator=new Sl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ho(6/r),16),Tb),o=Math.min(2*a,ep),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wl(a,!1,!1),n.texture.minFilter=qt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ab());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ms||e.mapping===Ps?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ho(s),ep),Eb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ab(){return sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Pe={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},zi={basic:{uniforms:Cn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Cn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Cn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Cn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Cn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Cn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Cn([Pe.points,Pe.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Cn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Cn([Pe.common,Pe.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Cn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Cn([Pe.sprite,Pe.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Cn([Pe.common,Pe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Cn([Pe.lights,Pe.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};zi.physical={uniforms:Cn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var yl={r:0,b:0,g:0},Rb=new Xe,_p=new $e;_p.set(-1,0,0,0,1,0,0,0,1);function Cb(i,e,t,n,s,r){let a=new Ce(0),o=s===!0?0:1,c,l,u=null,d=0,f=null,m=new WeakMap,g=null;function y(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let h=b.mapping;(h===ms||h===Ps||h===Qa||h===eo)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(A):b=e.get(b)}return b}function x(A){let b=A.background,h=m.get(A);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},m.set(A,h));let _=A.backgroundBlurriness;if(h.texture!==b||h.version!==b.pmremVersion||h.blurriness!==_){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new fh(i)),h.renderTarget=g.fromTexture(b,_,h.renderTarget),h.texture!==b&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),b.addEventListener("dispose",h.onTextureDispose),h.texture=b),h.version=b.pmremVersion,h.blurriness=_}return h.renderTarget.texture}function p(A){let b=!1,h=y(A);h===null?S(a,o):h&&h.isColor&&(S(h,1),b=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,b){let h=y(b);h&&h.isCubeTexture?(l===void 0&&(l=new st(new Hn(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:rr(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=h,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rb.makeRotationFromEuler(b.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_p),l.material.toneMapped=dt.getTransfer(h.colorSpace)!==Rt,(u!==h||d!==h.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=h,d=h.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new st(new Dn(2,2),new jt({name:"BackgroundMaterial",uniforms:rr(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=dt.getTransfer(h.colorSpace)!==Rt,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(u!==h||d!==h.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=h,d=h.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function S(A,b){A.getRGB(yl,oh(i)),t.buffers.color.setClear(yl.r,yl.g,yl.b,b,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:p,addToRenderList:v,dispose:M}}function Pb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(U,z,E,D,k){let H=!1,O=d(U,D,E,z);r!==O&&(r=O,l(r.object)),H=m(U,D,E,k),H&&g(U,D,E,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(U,z,E,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function d(U,z,E,D){let k=D.wireframe===!0,H=n[z.id];H===void 0&&(H={},n[z.id]=H);let O=U.isInstancedMesh===!0?U.id:0,W=H[O];W===void 0&&(W={},H[O]=W);let L=W[E.id];L===void 0&&(L={},W[E.id]=L);let N=L[k];return N===void 0&&(N=f(c()),L[k]=N),N}function f(U){let z=[],E=[],D=[];for(let k=0;k<t;k++)z[k]=0,E[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:E,attributeDivisors:D,object:U,attributes:{},index:null}}function m(U,z,E,D){let k=r.attributes,H=z.attributes,O=0,W=E.getAttributes();for(let L in W)if(W[L].location>=0){let X=k[L],Q=H[L];if(Q===void 0&&(L==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),L==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),X===void 0||X.attribute!==Q||Q&&X.data!==Q.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function g(U,z,E,D){let k={},H=z.attributes,O=0,W=E.getAttributes();for(let L in W)if(W[L].location>=0){let X=H[L];X===void 0&&(L==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),L==="instanceColor"&&U.instanceColor&&(X=U.instanceColor));let Q={};Q.attribute=X,X&&X.data&&(Q.data=X.data),k[L]=Q,O++}r.attributes=k,r.attributesNum=O,r.index=D}function y(){let U=r.newAttributes;for(let z=0,E=U.length;z<E;z++)U[z]=0}function x(U){p(U,0)}function p(U,z){let E=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;E[U]=1,D[U]===0&&(i.enableVertexAttribArray(U),D[U]=1),k[U]!==z&&(i.vertexAttribDivisor(U,z),k[U]=z)}function v(){let U=r.newAttributes,z=r.enabledAttributes;for(let E=0,D=z.length;E<D;E++)z[E]!==U[E]&&(i.disableVertexAttribArray(E),z[E]=0)}function S(U,z,E,D,k,H,O){O===!0?i.vertexAttribIPointer(U,z,E,k,H):i.vertexAttribPointer(U,z,E,D,k,H)}function M(U,z,E,D){y();let k=D.attributes,H=E.getAttributes(),O=z.defaultAttributeValues;for(let W in H){let L=H[W];if(L.location>=0){let N=k[W];if(N===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(N=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(N=U.instanceColor)),N!==void 0){let X=N.normalized,Q=N.itemSize,de=e.get(N);if(de===void 0)continue;let q=de.buffer,Z=de.type,ie=de.bytesPerElement,me=Z===i.INT||Z===i.UNSIGNED_INT||N.gpuType===Oc;if(N.isInterleavedBufferAttribute){let ae=N.data,fe=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Ue=N.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let he=0;he<L.locationSize;he++)p(L.location+he,ae.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let he=0;he<L.locationSize;he++)x(L.location+he);i.bindBuffer(i.ARRAY_BUFFER,q);for(let he=0;he<L.locationSize;he++)S(L.location+he,Q/L.locationSize,Z,X,fe*ie,(Ue+Q/L.locationSize*he)*ie,me)}else{if(N.isInstancedBufferAttribute){for(let ae=0;ae<L.locationSize;ae++)p(L.location+ae,N.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ae=0;ae<L.locationSize;ae++)x(L.location+ae);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ae=0;ae<L.locationSize;ae++)S(L.location+ae,Q/L.locationSize,Z,X,Q*ie,Q/L.locationSize*ae*ie,me)}}else if(O!==void 0){let X=O[W];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(L.location,X);break;case 3:i.vertexAttrib3fv(L.location,X);break;case 4:i.vertexAttrib4fv(L.location,X);break;default:i.vertexAttrib1fv(L.location,X)}}}}v()}function A(){C();for(let U in n){let z=n[U];for(let E in z){let D=z[E];for(let k in D){let H=D[k];for(let O in H)u(H[O].object),delete H[O];delete D[k]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let z=n[U.id];for(let E in z){let D=z[E];for(let k in D){let H=D[k];for(let O in H)u(H[O].object),delete H[O];delete D[k]}}delete n[U.id]}function h(U){for(let z in n){let E=n[z];for(let D in E){let k=E[D];if(k[U.id]===void 0)continue;let H=k[U.id];for(let O in H)u(H[O].object),delete H[O];delete k[U.id]}}}function _(U){for(let z in n){let E=n[z],D=U.isInstancedMesh===!0?U.id:0,k=E[D];if(k!==void 0){for(let H in k){let O=k[H];for(let W in O)u(O[W].object),delete O[W];delete k[H]}delete E[D],Object.keys(E).length===0&&delete n[z]}}}function C(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:h,initAttributes:y,enableAttribute:x,disableUnusedAttributes:v}}function Ib(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let m=0;m<u;m++)f+=l[m];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Lb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(h){return!(h!==hi&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(h){let _=h===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==Wn&&h!==Nn&&!_&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ve("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:b}}function Db(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Yn,o=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){let g=d.clippingPlanes,y=d.clipIntersection,x=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!x)r?u(null):l();else{let v=r?0:n,S=v*4,M=p.clippingState||null;c.value=M,M=u(g,f,S,m);for(let A=0;A!==S;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,g){let y=d!==null?d.length:0,x=null;if(y!==0){if(x=c.value,g!==!0||x===null){let p=m+y*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<p)&&(x=new Float32Array(p));for(let S=0,M=m;S!==y;++S,M+=4)a.copy(d[S]).applyMatrix4(v,o),a.normal.toArray(x,M),x[M+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}var tp=256,Nb=3,Fb=20,yp=256,Mp=16,Ub=3,Ob=new G,kb=new Ce,ia=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ob}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(kb));let x=new Yr(n,s,u);return x.position.copy(o),x.update(c,e),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=m,c.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tp,ho(e))}_fromTexture(e,t){e.mapping===ms||e.mapping===Ps?this._setSize(e.image.length===0?tp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wl(e,!1,!1),n=Math.log2(e)-Nb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Bb(),this._integrationMaterial=zb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Mp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ub)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(yp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Hb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Bb(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zb(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Hb(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Gb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===Qa||m===eo)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new mo(g.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,g=m===Qa||m===eo,y=m===ms||m===Ps;if(g||y){let x=t.get(f),p=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new ia(i)),x=g?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let v=f.image;return g&&v&&v.height>0||y&&v&&c(v)?(n===null&&(n=new ia(i)),x=g?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",u),x.texture):null}}}return f}function o(f,m){return m===Qa?f.mapping=ms:m===eo&&(f.mapping=Ps),f}function c(f){let m=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&m++;return m===g}function l(f){let m=f.target;m.removeEventListener("dispose",l);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(f){let m=f.target;m.removeEventListener("dispose",u);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Vb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&li("WebGLRenderer: "+n+" extension not supported."),s}}}function Wb(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let x in y)e.update(y[x],i.ARRAY_BUFFER)}function d(g){let y=g.index,x=g.attributes.position,p=0;if(x===void 0)return;let v=y!==null?y.count:x.count-1,S=x.count>=65535?Br:kr,M=new S(Math.ceil(v/3)*6,1),A=M.array;if(y!==null){let h=y.array;p=y.version;for(let _=0,C=0;_<v;_+=3){let R=h[_+0],U=h[_+1],z=h[_+2];A[C++]=R,A[C++]=U,A[C++]=U,A[C++]=z,A[C++]=z,A[C++]=R}}else{p=x.version;for(let h=0,_=0;h<v;h+=3){let C=h+0,R=h+1,U=h+2;A[_++]=C,A[_++]=R,A[_++]=R,A[_++]=U,A[_++]=U,A[_++]=C}}M.version=p;let b=r.get(g);b&&e.remove(b),r.set(g,M)}function f(g){let y=r.get(g);if(y){let x=g.index;x!==null&&y.version<x.version&&d(g)}else d(g);return r.get(g)}function m(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:f,dispose:m}}function qb(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let y=0;for(let x=0;x<m;x++)y+=f[x];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Xb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jb(i,e,t){let n=new WeakMap,s=new ct;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let C=function(){h.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let M=o.attributes.position.count*S,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*A*4*d),h=new Aa(b,M,A,d);h.type=Nn,h.needsUpdate=!0;let _=S*4;for(let R=0;R<d;R++){let U=x[R],z=p[R],E=v[R],D=M*A*4*R;for(let k=0;k<U.count;k++){let H=k*_;m===!0&&(s.fromBufferAttribute(U,k),b[D+H+0]=s.x,b[D+H+1]=s.y,b[D+H+2]=s.z,b[D+H+3]=0),g===!0&&(s.fromBufferAttribute(z,k),b[D+H+4]=s.x,b[D+H+5]=s.y,b[D+H+6]=s.z,b[D+H+7]=0),y===!0&&(s.fromBufferAttribute(E,k),b[D+H+8]=s.x,b[D+H+9]=s.y,b[D+H+10]=s.z,b[D+H+11]=E.itemSize===4?s.w:1)}}f={count:d,texture:h,size:new Le(M,A)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let y=0;y<l.length;y++)m+=l[y];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Kb(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,f=e.get(l,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Yb={[Hu]:"LINEAR_TONE_MAPPING",[Gu]:"REINHARD_TONE_MAPPING",[Vu]:"CINEON_TONE_MAPPING",[$a]:"ACES_FILMIC_TONE_MAPPING",[qu]:"AGX_TONE_MAPPING",[Xu]:"NEUTRAL_TONE_MAPPING",[Wu]:"CUSTOM_TONE_MAPPING"};function Jb(i,e,t,n,s,r){let a=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Pt;u.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new bt([0,2,0,0,2,0],2));let d=new wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new st(u,d),m=new hs(-1,1,1,-1,0,1),g=null,y=null,x=!1,p,v=null,S=[],M=!1,A=performance.now();this.setSize=function(b,h){a.setSize(b,h),o!==null&&o.setSize(b,h),c!==null&&c.setSize(b,h);for(let _=0;_<S.length;_++){let C=S[_];C.setSize&&C.setSize(b,h)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let h=a.width,_=a.height;S.length>0&&o===null&&(o=new _n(h,_,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),c=new _n(h,_,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new rs(h,_),r===!0&&(l.format=Oi,l.type=ir)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<S.length;R++){let U=S[R];U.setSize&&U.setSize(h,_),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(b,h){if(x||b.toneMapping===Ui&&S.length===0)return!1;if(v=h,h!==null){let _=h.width,C=h.height;(a.width!==_||a.height!==C)&&this.setSize(_,C)}return M===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=Ui,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=p,x=!0;let h=performance.now(),_=(h-A)/1e3;A=h;let C=a,R=o;for(let U=0;U<S.length;U++){let z=S[U];z.enabled!==!1&&(z.render(b,R,C,_),z.needsSwap!==!1&&(C=R,R=R===o?c:o))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,d.defines={},dt.getTransfer(g)===Rt&&(d.defines.SRGB_TRANSFER="");let U=Yb[y];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(v),b.render(f,m),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Sp=new mn,wp=new rs(1,1),Tp=new Oa(1),Ep=new Aa,Ap=new Ra,Rp=new Ua,np=[],ip=[],sp=new Float32Array(16),rp=new Float32Array(9),ap=new Float32Array(4);function ra(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=np[s];if(r===void 0&&(r=new Float32Array(s),np[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function El(i,e){let t=ip[e];t===void 0&&(t=new Int32Array(e),ip[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $b(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function Qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;ap.set(n),i.uniformMatrix2fv(this.addr,!1,ap),xn(t,n)}}function nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;rp.set(n),i.uniformMatrix3fv(this.addr,!1,rp),xn(t,n)}}function iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;sp.set(n),i.uniformMatrix4fv(this.addr,!1,sp),xn(t,n)}}function sv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function Al(i){return i.version===0&&(i.compareFunction=th,i.needsUpdate=!0),i}function dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Al(wp):r=Sp,t.setTexture2D(e||r,s)}function fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ap,s)}function pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Al(Tp):r=Rp,t.setTextureCube(e||r,s)}function mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ep,s)}function gv(i){switch(i){case 5126:return Zb;case 35664:return $b;case 35665:return Qb;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return cv;case 36294:return lv;case 36295:return uv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function xv(i,e){i.uniform1fv(this.addr,e)}function bv(i,e){let t=ra(e,this.size,2);i.uniform2fv(this.addr,t)}function vv(i,e){let t=ra(e,this.size,3);i.uniform3fv(this.addr,t)}function _v(i,e){let t=ra(e,this.size,4);i.uniform4fv(this.addr,t)}function yv(i,e){let t=ra(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mv(i,e){let t=ra(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sv(i,e){let t=ra(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wv(i,e){i.uniform1iv(this.addr,e)}function Tv(i,e){i.uniform2iv(this.addr,e)}function Ev(i,e){i.uniform3iv(this.addr,e)}function Av(i,e){i.uniform4iv(this.addr,e)}function Rv(i,e){i.uniform1uiv(this.addr,e)}function Cv(i,e){i.uniform2uiv(this.addr,e)}function Pv(i,e){i.uniform3uiv(this.addr,e)}function Iv(i,e){i.uniform4uiv(this.addr,e)}function Lv(i,e,t){let n=this.cache,s=e.length,r=El(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Al(wp):a=Sp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Dv(i,e,t){let n=this.cache,s=e.length,r=El(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ap,r[a])}function Nv(i,e,t){let n=this.cache,s=e.length,r=El(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Al(Tp):a=Rp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Fv(i,e,t){let n=this.cache,s=e.length,r=El(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ep,r[a])}function Uv(i){switch(i){case 5126:return xv;case 35664:return bv;case 35665:return vv;case 35666:return _v;case 35674:return yv;case 35675:return Mv;case 35676:return Sv;case 5124:case 35670:return wv;case 35667:case 35671:return Tv;case 35668:case 35672:return Ev;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Fv}}var ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gv(t.type)}},mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uv(t.type)}},gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},hh=/(\w+)(\])?(\[|\.)?/g;function op(i,e){i.seq.push(e),i.map[e.id]=e}function Ov(i,e,t){let n=i.name,s=n.length;for(hh.lastIndex=0;;){let r=hh.exec(n),a=hh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){op(t,l===void 0?new ph(o,i,e):new mh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new gh(o),op(t,d)),t=d}}}var na=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Ov(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function cp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var kv=37297,Bv=0;function zv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var lp=new $e;function Hv(i){dt._getMatrix(lp,dt.workingColorSpace,i);let e=`mat3( ${lp.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Ta:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function up(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+zv(i.getShaderSource(e),o)}else return r}function Gv(i,e){let t=Hv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vv={[Hu]:"Linear",[Gu]:"Reinhard",[Vu]:"Cineon",[$a]:"ACESFilmic",[qu]:"AgX",[Xu]:"Neutral",[Wu]:"Custom"};function Wv(i,e){let t=Vv[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ml=new G;function qv(){dt.getLuminanceCoefficients(Ml);let i=Ml.x.toFixed(4),e=Ml.y.toFixed(4),t=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function jv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Kv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function po(i){return i!==""}function hp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(i){return i.replace(Yv,Jv)}function Jv(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xh(t)}var Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fp(i){return i.replace(Zv,$v)}function $v(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Qv={[Qs]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function e_(i){return Qv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var t_={[Ps]:"ENVMAP_MODE_REFRACTION"};function n_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":t_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i_={[Za]:"ENVMAP_BLENDING_MULTIPLY",[Lf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function s_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":i_[i.combine]||"ENVMAP_BLENDING_NONE"}function r_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=e_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=n_(t),d=s_(t),f=Xv(t),m=jv(r),g=s.createProgram(),y,x,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(po).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(po).join(`
`),x.length>0&&(x+=`
`)):(y=[pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),x=[pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?at.tonemapping_pars_fragment:"",t.toneMapping!==Ui?Wv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Gv("linearToOutputTexel",t.outputColorSpace),qv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),a=xh(a),a=hp(a,t),a=dp(a,t),o=xh(o),o=hp(o,t),o=dp(o,t),a=fp(a),o=fp(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=p+y+a,S=p+x+o,M=cp(s,s.VERTEX_SHADER,v),A=cp(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(M)||"",E=s.getShaderInfoLog(A)||"",D=U.trim(),k=z.trim(),H=E.trim(),O=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,A);else{let L=up(s,M,"vertex"),N=up(s,A,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+L+`
`+N)}else D!==""?Ve("WebGLProgram: Program Info Log:",D):(k===""||H==="")&&(W=!1);W&&(R.diagnostics={runnable:O,programLog:D,vertexShader:{log:k,prefix:y},fragmentShader:{log:H,prefix:x}})}s.deleteShader(M),s.deleteShader(A),h=new na(s,g),_=Kv(s,g)}let h;this.getUniforms=function(){return h===void 0&&b(this),h};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,kv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var a_=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vh(e),t.set(e,n)),n}},vh=class{constructor(e){this.id=a_++,this.code=e,this.usedTimes=0}};function o_(i){return i===Is||i===co||i===lo}function c_(i,e,t,n,s,r){let a=new Ur,o=new bh,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(h){return c.add(h),h===0?"uv":`uv${h}`}function g(h,_,C,R,U,z){let E=R.fog,D=U.geometry,k=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?R.environment:null,H=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,O=e.get(h.envMap||k,H),W=f[h.type],L=n.precision;h.precision!==null&&(L=n.getMaxPrecision(h.precision),L!==h.precision&&Ve("WebGLProgram.getParameters:",h.precision,"not supported, using",L,"instead."));let N=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,X=N!==void 0?N.length:0,Q=0;D.morphAttributes.position!==void 0&&(Q=1),D.morphAttributes.normal!==void 0&&(Q=2),D.morphAttributes.color!==void 0&&(Q=3);let de,q,Z,ie;if(W){let Ee=zi[W];de=Ee.vertexShader,q=Ee.fragmentShader}else{de=h.vertexShader,q=h.fragmentShader;let Ee=o.getVertexShaderStage(h),et=o.getFragmentShaderStage(h);o.update(h,Ee,et),Z=Ee.id,ie=et.id}let me=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),fe=U.isInstancedMesh===!0,Ue=U.isBatchedMesh===!0,he=!!h.map,Oe=!!h.matcap,ke=!!O,be=ke&&O.isPMREMTexture===!0,tt=!!h.aoMap,qe=!!h.lightMap,St=!!h.bumpMap&&h.wireframe===!1,gt=!!h.normalMap,pt=!!h.displacementMap,Qe=!!h.emissiveMap,$t=!!h.metalnessMap,Vt=!!h.roughnessMap,Qt=h.anisotropy>0,V=h.clearcoat>0,sn=h.diffuseRoughness>0,yt=h.dispersion>0,wt=h.retroreflectivity>0,ve=h.iridescence>0,It=h.sheen>0,We=h.transmission>0,je=Qt&&!!h.anisotropyMap,I=V&&!!h.clearcoatMap,w=V&&!!h.clearcoatNormalMap,j=V&&!!h.clearcoatRoughnessMap,te=sn&&!!h.diffuseRoughnessMap,ce=ve&&!!h.iridescenceMap,xe=ve&&!!h.iridescenceThicknessMap,pe=It&&!!h.sheenColorMap,se=It&&!!h.sheenRoughnessMap,re=!!h.specularMap,_e=!!h.specularColorMap,Se=!!h.specularIntensityMap,F=We&&!!h.transmissionMap,ne=We&&!!h.thicknessMap,le=!!h.gradientMap,ge=!!h.alphaMap,we=h.alphaTest>0,Te=!!h.alphaHash,He=!!h.extensions,ue=Ui;h.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ge=be?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ie={shaderID:W,shaderType:h.type,shaderName:h.name,vertexShader:de,fragmentShader:q,defines:h.defines,customVertexShaderID:Z,customFragmentShaderID:ie,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:L,batching:Ue,batchingColor:Ue&&U._colorsTexture!==null,instancing:fe,instancingColor:fe&&U.instanceColor!==null,instancingMorph:fe&&U.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:he,matcap:Oe,envMap:ke,envMapMode:ke&&O.mapping,envMapPMREM:be,envMapMaxLod:be?Ge.length-1:null,envMapSize:be?Ge[0].width:null,aoMap:tt,lightMap:qe,bumpMap:St,normalMap:gt,displacementMap:pt,emissiveMap:Qe,normalMapObjectSpace:gt&&h.normalMapType===Of,normalMapTangentSpace:gt&&h.normalMapType===ta,packedNormalMap:gt&&h.normalMapType===ta&&o_(h.normalMap.format),metalnessMap:$t,roughnessMap:Vt,anisotropy:Qt,anisotropyMap:je,clearcoat:V,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:j,diffuseRoughness:sn,diffuseRoughnessMap:te,dispersion:yt,retroreflection:wt,iridescence:ve,iridescenceMap:ce,iridescenceThicknessMap:xe,sheen:It,sheenColorMap:pe,sheenRoughnessMap:se,specularMap:re,specularColorMap:_e,specularIntensityMap:Se,transmission:We,transmissionMap:F,thicknessMap:ne,gradientMap:le,opaque:h.transparent===!1&&h.blending===Zr&&h.alphaToCoverage===!1,alphaMap:ge,alphaTest:we,alphaHash:Te,combine:h.combine,mapUv:he&&m(h.map.channel),aoMapUv:tt&&m(h.aoMap.channel),lightMapUv:qe&&m(h.lightMap.channel),bumpMapUv:St&&m(h.bumpMap.channel),normalMapUv:gt&&m(h.normalMap.channel),displacementMapUv:pt&&m(h.displacementMap.channel),emissiveMapUv:Qe&&m(h.emissiveMap.channel),metalnessMapUv:$t&&m(h.metalnessMap.channel),roughnessMapUv:Vt&&m(h.roughnessMap.channel),anisotropyMapUv:je&&m(h.anisotropyMap.channel),clearcoatMapUv:I&&m(h.clearcoatMap.channel),clearcoatNormalMapUv:w&&m(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&m(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&m(h.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&m(h.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(h.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&m(h.sheenColorMap.channel),sheenRoughnessMapUv:se&&m(h.sheenRoughnessMap.channel),specularMapUv:re&&m(h.specularMap.channel),specularColorMapUv:_e&&m(h.specularColorMap.channel),specularIntensityMapUv:Se&&m(h.specularIntensityMap.channel),transmissionMapUv:F&&m(h.transmissionMap.channel),thicknessMapUv:ne&&m(h.thicknessMap.channel),alphaMapUv:ge&&m(h.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(gt||Qt),vertexNormals:!!D.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(he||ge),fog:!!E,useFog:h.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||D.attributes.normal===void 0&&gt===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Q,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:he&&h.map.isVideoTexture===!0&&dt.getTransfer(h.map.colorSpace)===Rt,decodeVideoTextureEmissive:Qe&&h.emissiveMap.isVideoTexture===!0&&dt.getTransfer(h.emissiveMap.colorSpace)===Rt,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===nn,flipSided:h.side===wn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:He&&h.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&h.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function y(h){let _=[];if(h.shaderID?_.push(h.shaderID):(_.push(h.customVertexShaderID),_.push(h.customFragmentShaderID)),h.defines!==void 0)for(let C in h.defines)_.push(C),_.push(h.defines[C]);return h.isRawShaderMaterial===!1&&(x(_,h),p(_,h)),_.push(h.customProgramCacheKey),_.join()}function x(h,_){h.push(_.precision),h.push(_.outputColorSpace),h.push(_.envMapMode),h.push(_.envMapPMREM),h.push(_.envMapMaxLod),h.push(_.envMapSize),h.push(_.mapUv),h.push(_.alphaMapUv),h.push(_.lightMapUv),h.push(_.aoMapUv),h.push(_.bumpMapUv),h.push(_.normalMapUv),h.push(_.displacementMapUv),h.push(_.emissiveMapUv),h.push(_.metalnessMapUv),h.push(_.roughnessMapUv),h.push(_.anisotropyMapUv),h.push(_.clearcoatMapUv),h.push(_.clearcoatNormalMapUv),h.push(_.clearcoatRoughnessMapUv),h.push(_.diffuseRoughnessMapUv),h.push(_.iridescenceMapUv),h.push(_.iridescenceThicknessMapUv),h.push(_.sheenColorMapUv),h.push(_.sheenRoughnessMapUv),h.push(_.specularMapUv),h.push(_.specularColorMapUv),h.push(_.specularIntensityMapUv),h.push(_.transmissionMapUv),h.push(_.thicknessMapUv),h.push(_.combine),h.push(_.fogExp2),h.push(_.sizeAttenuation),h.push(_.morphTargetsCount),h.push(_.numSunLights),h.push(_.numDirLights),h.push(_.numPointLights),h.push(_.numSpotLights),h.push(_.numSpotLightMaps),h.push(_.numHemiLights),h.push(_.numRectAreaLights),h.push(_.numSunLightShadows),h.push(_.numDirLightShadows),h.push(_.numPointLightShadows),h.push(_.numSpotLightShadows),h.push(_.numSpotLightShadowsWithMaps),h.push(_.numLightProbeGrids),h.push(_.shadowMapType),h.push(_.toneMapping),h.push(_.numClippingPlanes),h.push(_.numClipIntersection),h.push(_.depthPacking)}function p(h,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),h.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),h.push(a.mask)}function v(h){let _=f[h.type],C;if(_){let R=zi[_];C=Yf.clone(R.uniforms)}else C=h.uniforms;return C}function S(h,_){let C=u.get(_);return C!==void 0?++C.usedTimes:(C=new r_(i,_,h,s),l.push(C),u.set(_,C)),C}function M(h){if(--h.usedTimes===0){let _=l.indexOf(h);l[_]=l[l.length-1],l.pop(),u.delete(h.cacheKey),h.destroy()}}function A(h){o.remove(h)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:b}}function l_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function u_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function mp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,g,y,x,p){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:m,material:g,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:x,group:p},i[e]=v):(v.id=f.id,v.object=f,v.geometry=m,v.material=g,v.materialVariant=a(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=x,v.group=p),e++,v}function c(f,m,g,y,x,p,v){v.reversedDepth===!0&&(x=-x);let S=o(f,m,g,y,x,p);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function l(f,m,g,y,x,p){let v=o(f,m,g,y,x,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(f,m){t.length>1&&t.sort(f||u_),n.length>1&&n.sort(m||mp),s.length>1&&s.sort(m||mp)}function d(){for(let f=e,m=i.length;f<m;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function h_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new gp,i.set(n,[a])):s>=r.length?(a=new gp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function d_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ce};break;case"SpotLight":t={position:new G,direction:new G,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function f_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var p_=0;function m_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function g_(i){let e=new d_,t=f_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Xe,a=new Xe;function o(l){let u=0,d=0,f=0,m=0,g=0,y=0,x=0,p=0,v=0,S=0,M=0,A=0,b=0,h=0,_=0,C=0;l.sort(m_);for(let U=0,z=l.length;U<z;U++){let E=l[U],D=E.color,k=E.intensity,H=E.distance,O=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Is?O=E.shadow.map.texture:O=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=D.r*k,d+=D.g*k,f+=D.b*k;else if(E.isSunLight){let W=e.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let L=E.shadow,N=t.get(E);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[g]=N,n.sunShadowMap[g]=O;let X=L.getViewportCount();for(let Q=0;Q<X;Q++)n.sunShadowMatrix[y+Q]=L.getMatrix(Q),n.sunShadowCascade[y+Q]=L._cascadeData[Q];y+=X,g++}n.sun[m]=W,m++}else if(E.isDirectionalLight){let W=e.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let L=E.shadow,N=t.get(E);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,n.directionalShadow[x]=N,n.directionalShadowMap[x]=O,n.directionalShadowMatrix[x]=E.shadow.matrix,A++}n.directional[x]=W,x++}else if(E.isSpotLight){let W=e.get(E);W.position.setFromMatrixPosition(E.matrixWorld),W.color.copy(D).multiplyScalar(k),W.distance=H,W.coneCos=Math.cos(E.angle),W.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),W.decay=E.decay,n.spot[v]=W;let L=E.shadow;if(E.map&&(n.spotLightMap[_]=E.map,_++,L.updateMatrices(E),E.castShadow&&C++),n.spotLightMatrix[v]=L.matrix,E.castShadow){let N=t.get(E);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=O,h++}v++}else if(E.isRectAreaLight){let W=e.get(E);W.color.copy(D).multiplyScalar(k),W.halfWidth.set(E.width*.5,0,0),W.halfHeight.set(0,E.height*.5,0),n.rectArea[S]=W,S++}else if(E.isPointLight){let W=e.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),W.distance=E.distance,W.decay=E.decay,E.castShadow){let L=E.shadow,N=t.get(E);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,N.shadowCameraNear=L.camera.near,N.shadowCameraFar=L.camera.far,n.pointShadow[p]=N,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=E.shadow.matrix,b++}n.point[p]=W,p++}else if(E.isHemisphereLight){let W=e.get(E);W.skyColor.copy(E.color).multiplyScalar(k),W.groundColor.copy(E.groundColor).multiplyScalar(k),n.hemi[M]=W,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let R=n.hash;(R.sunLength!==m||R.directionalLength!==x||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==S||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==h||R.numSpotMaps!==_)&&(n.sun.length=m,n.directional.length=x,n.spot.length=v,n.rectArea.length=S,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+_-C,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=C,R.sunLength=m,R.directionalLength=x,R.pointLength=p,R.spotLength=v,R.rectAreaLength=S,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=h,R.numSpotMaps=_,n.version=p_++)}function c(l,u){let d=0,f=0,m=0,g=0,y=0,x=0,p=u.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let M=l[v];if(M.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),f++}else if(M.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){let A=n.hemi[x];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),x++}}}return{setup:o,setupView:c,state:n}}function xp(i){let e=new g_(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function x_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new xp(i),e.set(s,[o])):r>=a.length?(o=new xp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,__=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],y_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],bp=new Xe,fo=new G,dh=new G;function M_(i,e,t){let n=new As,s=new Le,r=new Le,a=new ct,o=new Tc,c=new Ec,l={},u=t.maxTextureSize,d={[Fi]:wn,[wn]:Fi,[nn]:nn},f=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:b_,fragmentShader:v_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new st(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let p=this.type;this.render=function(b,h,_){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===xf&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),z=i.state;z.setBlending(fs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let E=p!==this.type;E&&h.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=b.length;D<k;D++){let H=b[D],O=H.shadow;if(O===void 0){Ve("WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let W=O.getFrameExtents();s.multiply(W),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,O.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=L,O.map===null||E===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Jr){if(H.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new _n(s.x,s.y,{format:Is,type:Fn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),O.map.texture.name=H.name+".shadowMap",O.map.depthTexture=new rs(s.x,s.y,Nn),O.map.depthTexture.name=H.name+".shadowMapDepth",O.map.depthTexture.format=Pi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ft,O.map.depthTexture.magFilter=Ft}else H.isPointLight?(O.map=new mo(s.x),O.map.depthTexture=new Oa(s.x,yi)):(O.map=new _n(s.x,s.y),O.map.depthTexture=new rs(s.x,s.y,yi)),O.map.depthTexture.name=H.name+".shadowMap",O.map.depthTexture.format=Pi,this.type===Qs?(O.map.depthTexture.compareFunction=L?eh:Qu,O.map.depthTexture.minFilter=qt,O.map.depthTexture.magFilter=qt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ft,O.map.depthTexture.magFilter=Ft);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let N=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();H.isPointLight!==!0&&O.updateMatrices(H,_);let X=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:_.layers;for(let Q=0;Q<N;Q++){let de=O.getCamera(Q);if(H.isPointLight){let q=O.camera,Z=O.matrix,ie=H.distance||q.far;ie!==q.far&&(q.far=ie,q.updateProjectionMatrix()),fo.setFromMatrixPosition(H.matrixWorld),q.position.copy(fo),dh.copy(q.position),dh.add(__[Q]),q.up.copy(y_[Q]),q.lookAt(dh),q.updateMatrixWorld(),Z.makeTranslation(-fo.x,-fo.y,-fo.z),bp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(bp,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(O.map),i.clear());let q=O.getViewport(Q);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),z.viewport(a)}n=O.getFrustum(Q),M(h,_,de,H,X,this.type)}O.isPointLightShadow!==!0&&this.type===Jr&&v(O,_),O.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(C,R,U)};function v(b,h){let _=e.update(y);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new _n(s.x,s.y,{format:Is,type:Fn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(h,null,_,f,y,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(h,null,_,m,y,null)}function S(b,h,_,C){let R=null,U=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)R=U;else if(R=_.isPointLight===!0?c:o,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let z=R.uuid,E=h.uuid,D=l[z];D===void 0&&(D={},l[z]=D);let k=D[E];k===void 0&&(k=R.clone(),D[E]=k,h.addEventListener("dispose",A)),R=k}if(R.visible=h.visible,R.wireframe=h.wireframe,C===Jr?R.side=h.shadowSide!==null?h.shadowSide:h.side:R.side=h.shadowSide!==null?h.shadowSide:d[h.side],R.alphaMap=h.alphaMap,R.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,R.map=h.map,R.clipShadows=h.clipShadows,R.clippingPlanes=h.clippingPlanes,R.clipIntersection=h.clipIntersection,R.displacementMap=h.displacementMap,R.displacementScale=h.displacementScale,R.displacementBias=h.displacementBias,R.wireframeLinewidth=h.wireframeLinewidth,R.linewidth=h.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=i.properties.get(R);z.light=_}return R}function M(b,h,_,C,R,U){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Jr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let D=e.update(b),k=b.material;if(Array.isArray(k)){let H=D.groups;for(let O=0,W=H.length;O<W;O++){let L=H[O],N=k[L.materialIndex];if(N&&N.visible){let X=S(b,N,C,U);b.onBeforeShadow(i,b,h,_,D,X,L),i.renderBufferDirect(_,null,D,X,b,L),b.onAfterShadow(i,b,h,_,D,X,L)}}}else if(k.visible){let H=S(b,k,C,U);b.onBeforeShadow(i,b,h,_,D,H,null),i.renderBufferDirect(_,null,D,H,b,null),b.onAfterShadow(i,b,h,_,D,H,null)}}let E=b.children;for(let D=0,k=E.length;D<k;D++)M(E[D],h,_,C,R,U)}function A(b){b.target.removeEventListener("dispose",A);for(let _ in l){let C=l[_],R=b.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function S_(i,e){function t(){let F=!1,ne=new ct,le=null,ge=new ct(0,0,0,0);return{setMask:function(we){le!==we&&!F&&(i.colorMask(we,we,we,we),le=we)},setLocked:function(we){F=we},setClear:function(we,Te,He,ue,Ge){Ge===!0&&(we*=ue,Te*=ue,He*=ue),ne.set(we,Te,He,ue),ge.equals(ne)===!1&&(i.clearColor(we,Te,He,ue),ge.copy(ne))},reset:function(){F=!1,le=null,ge.set(-1,0,0,0)}}}function n(){let F=!1,ne=!1,le=null,ge=null,we=null;return{setReversed:function(Te){if(ne!==Te){let He=e.get("EXT_clip_control");Te?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ne=Te;let ue=we;we=null,this.setClear(ue)}},getReversed:function(){return ne},setTest:function(Te){Te?ae(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Te){le!==Te&&!F&&(i.depthMask(Te),le=Te)},setFunc:function(Te){if(ne&&(Te=jf[Te]),ge!==Te){switch(Te){case hc:i.depthFunc(i.NEVER);break;case dc:i.depthFunc(i.ALWAYS);break;case fc:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case pc:i.depthFunc(i.EQUAL);break;case mc:i.depthFunc(i.GEQUAL);break;case gc:i.depthFunc(i.GREATER);break;case xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Te}},setLocked:function(Te){F=Te},setClear:function(Te){we!==Te&&(we=Te,ne&&(Te=1-Te),i.clearDepth(Te))},reset:function(){F=!1,le=null,ge=null,we=null,ne=!1}}}function s(){let F=!1,ne=null,le=null,ge=null,we=null,Te=null,He=null,ue=null,Ge=null;return{setTest:function(Ie){F||(Ie?ae(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Ie){ne!==Ie&&!F&&(i.stencilMask(Ie),ne=Ie)},setFunc:function(Ie,Ee,et){(le!==Ie||ge!==Ee||we!==et)&&(i.stencilFunc(Ie,Ee,et),le=Ie,ge=Ee,we=et)},setOp:function(Ie,Ee,et){(Te!==Ie||He!==Ee||ue!==et)&&(i.stencilOp(Ie,Ee,et),Te=Ie,He=Ee,ue=et)},setLocked:function(Ie){F=Ie},setClear:function(Ie){Ge!==Ie&&(i.clearStencil(Ie),Ge=Ie)},reset:function(){F=!1,ne=null,le=null,ge=null,we=null,Te=null,He=null,ue=null,Ge=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},d={},f={},m=new WeakMap,g=[],y=null,x=!1,p=null,v=null,S=null,M=null,A=null,b=null,h=null,_=new Ce(0,0,0),C=0,R=!1,U=null,z=null,E=null,D=null,k=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,W=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(L)[1]),O=W>=1):L.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),O=W>=2);let N=null,X={},Q=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),q=new ct().fromArray(Q),Z=new ct().fromArray(de);function ie(F,ne,le,ge){let we=new Uint8Array(4),Te=i.createTexture();i.bindTexture(F,Te),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<le;He++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(ne+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Te}let me={};me[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(Pr),gt(!1),pt(Uu),ae(i.CULL_FACE),qe(fs);function ae(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function fe(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Ue(F,ne){return F===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ne&&f[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),f[i.DRAW_FRAMEBUFFER]=ne,f[i.READ_FRAMEBUFFER]=ne,!0):f[F]===ne?!1:(i.bindFramebuffer(F,ne),f[F]=ne,!0)}function he(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),f[F]||null}function Oe(F,ne){let le=g,ge=!1;if(F){le=m.get(ne),le===void 0&&(le=[],m.set(ne,le));let we=F.textures;if(le.length!==we.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,He=we.length;Te<He;Te++)le[Te]=i.COLOR_ATTACHMENT0+Te;le.length=we.length,ge=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,ge=!0);ge&&i.drawBuffers(le)}function ke(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let be={[nr]:i.FUNC_ADD,[bf]:i.FUNC_SUBTRACT,[vf]:i.FUNC_REVERSE_SUBTRACT};be[_f]=i.MIN,be[yf]=i.MAX;let tt={[Mf]:i.ZERO,[ps]:i.ONE,[Sf]:i.SRC_COLOR,[Ja]:i.SRC_ALPHA,[Cf]:i.SRC_ALPHA_SATURATE,[Af]:i.DST_COLOR,[Tf]:i.DST_ALPHA,[wf]:i.ONE_MINUS_SRC_COLOR,[zu]:i.ONE_MINUS_SRC_ALPHA,[Rf]:i.ONE_MINUS_DST_COLOR,[Ef]:i.ONE_MINUS_DST_ALPHA,[Pf]:i.CONSTANT_COLOR,[If]:i.ONE_MINUS_CONSTANT_COLOR,[Nc]:i.CONSTANT_ALPHA,[Fc]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(F,ne,le,ge,we,Te,He,ue,Ge,Ie){if(F===fs){x===!0&&(fe(i.BLEND),x=!1);return}if(x===!1&&(ae(i.BLEND),x=!0),F!==tr){if(F!==p||Ie!==R){if((v!==nr||A!==nr)&&(i.blendEquation(i.FUNC_ADD),v=nr,A=nr),Ie)switch(F){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFunc(i.ONE,i.ONE);break;case ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",F);break}else switch(F){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ku:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",F);break}S=null,M=null,b=null,h=null,_.set(0,0,0),C=0,p=F,R=Ie}return}we=we||ne,Te=Te||le,He=He||ge,(ne!==v||we!==A)&&(i.blendEquationSeparate(be[ne],be[we]),v=ne,A=we),(le!==S||ge!==M||Te!==b||He!==h)&&(i.blendFuncSeparate(tt[le],tt[ge],tt[Te],tt[He]),S=le,M=ge,b=Te,h=He),(ue.equals(_)===!1||Ge!==C)&&(i.blendColor(ue.r,ue.g,ue.b,Ge),_.copy(ue),C=Ge),p=F,R=!1}function St(F,ne){F.side===nn?fe(i.CULL_FACE):ae(i.CULL_FACE);let le=F.side===wn;ne&&(le=!le),gt(le),F.blending===Zr&&F.transparent===!1?qe(fs):qe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ge=F.stencilWrite;o.setTest(ge),ge&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),$t(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(F){U!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),U=F)}function pt(F){F!==mf?(ae(i.CULL_FACE),F!==z&&(F===Uu?i.cullFace(i.BACK):F===gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),z=F}function Qe(F){F!==E&&(O&&i.lineWidth(F),E=F)}function $t(F,ne,le){F?(ae(i.POLYGON_OFFSET_FILL),(D!==ne||k!==le)&&(D=ne,k=le,a.getReversed()&&(ne=-ne,le=-le),i.polygonOffset(ne,le))):fe(i.POLYGON_OFFSET_FILL)}function Vt(F){F?ae(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Qt(F){F===void 0&&(F=i.TEXTURE0+H-1),N!==F&&(i.activeTexture(F),N=F)}function V(F,ne,le){le===void 0&&(N===null?le=i.TEXTURE0+H-1:le=N);let ge=X[le];ge===void 0&&(ge={type:void 0,texture:void 0},X[le]=ge),(ge.type!==F||ge.texture!==ne)&&(N!==le&&(i.activeTexture(le),N=le),i.bindTexture(F,ne||me[F]),ge.type=F,ge.texture=ne)}function sn(){let F=X[N];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function yt(){try{i.compressedTexImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function wt(){try{i.compressedTexImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function ve(){try{i.texSubImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function It(){try{i.texSubImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function I(){try{i.texStorage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function w(){try{i.texStorage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function j(){try{i.texImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function te(){try{i.texImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function ce(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function xe(F,ne){d[F]!==ne&&(i.pixelStorei(F,ne),d[F]=ne)}function pe(F){q.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),q.copy(F))}function se(F){Z.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function re(F,ne){let le=l.get(ne);le===void 0&&(le=new WeakMap,l.set(ne,le));let ge=le.get(F);ge===void 0&&(ge=i.getUniformBlockIndex(ne,F.name),i.uniformBlockBinding(ne,ge,ge),le.set(F,ge))}function _e(F,ne,le){let we=l.get(ne).get(F);c[we]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,le),c[we]=le)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,X={},f={},c={},m=new WeakMap,g=[],y=null,x=!1,p=null,v=null,S=null,M=null,A=null,b=null,h=null,_=new Ce(0,0,0),C=0,R=!1,U=null,z=null,E=null,D=null,k=null,q.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:fe,bindFramebuffer:Ue,getBoundFramebuffer:he,drawBuffers:Oe,useProgram:ke,setBlending:qe,setMaterial:St,setFlipSided:gt,setCullFace:pt,setLineWidth:Qe,setPolygonOffset:$t,setScissorTest:Vt,activeTexture:Qt,bindTexture:V,unbindTexture:sn,compressedTexImage2D:yt,compressedTexImage3D:wt,texImage2D:j,texImage3D:te,pixelStorei:xe,getParameter:ce,updateUBOMapping:re,uniformBlockBinding:_e,texStorage2D:I,texStorage3D:w,texSubImage2D:ve,texSubImage3D:It,compressedTexSubImage2D:We,compressedTexSubImage3D:je,scissor:pe,viewport:se,reset:Se}}function w_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,u=new WeakMap,d=new Set,f,m=new WeakMap,g=new Set,y=new FinalizationRegistry(I=>g.delete(I)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,w){return x?new OffscreenCanvas(I,w):Dr("canvas")}function v(I,w,j){let te=1,ce=je(I);if((ce.width>j||ce.height>j)&&(te=j/Math.max(ce.width,ce.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let xe=Math.floor(te*ce.width),pe=Math.floor(te*ce.height);f===void 0&&(f=p(xe,pe));let se=w?p(xe,pe):f;return se.width=xe,se.height=pe,se.getContext("2d").drawImage(I,0,0,xe,pe),Ve("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+xe+"x"+pe+")."),se}else return"data"in I&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),I;return I}function S(I){return I.type===Nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,w,j,te,ce,xe=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pe;te&&(pe=e.get("EXT_texture_norm16"),pe||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=w;if(w===i.RED&&(j===i.FLOAT&&(se=i.R32F),j===i.HALF_FLOAT&&(se=i.R16F),j===i.UNSIGNED_BYTE&&(se=i.R8),j===i.UNSIGNED_SHORT&&pe&&(se=pe.R16_EXT),j===i.SHORT&&pe&&(se=pe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.R8UI),j===i.UNSIGNED_SHORT&&(se=i.R16UI),j===i.UNSIGNED_INT&&(se=i.R32UI),j===i.BYTE&&(se=i.R8I),j===i.SHORT&&(se=i.R16I),j===i.INT&&(se=i.R32I)),w===i.RG&&(j===i.FLOAT&&(se=i.RG32F),j===i.HALF_FLOAT&&(se=i.RG16F),j===i.UNSIGNED_BYTE&&(se=i.RG8),j===i.UNSIGNED_SHORT&&pe&&(se=pe.RG16_EXT),j===i.SHORT&&pe&&(se=pe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.RG8UI),j===i.UNSIGNED_SHORT&&(se=i.RG16UI),j===i.UNSIGNED_INT&&(se=i.RG32UI),j===i.BYTE&&(se=i.RG8I),j===i.SHORT&&(se=i.RG16I),j===i.INT&&(se=i.RG32I)),w===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.RGB8UI),j===i.UNSIGNED_SHORT&&(se=i.RGB16UI),j===i.UNSIGNED_INT&&(se=i.RGB32UI),j===i.BYTE&&(se=i.RGB8I),j===i.SHORT&&(se=i.RGB16I),j===i.INT&&(se=i.RGB32I)),w===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),j===i.UNSIGNED_INT&&(se=i.RGBA32UI),j===i.BYTE&&(se=i.RGBA8I),j===i.SHORT&&(se=i.RGBA16I),j===i.INT&&(se=i.RGBA32I)),w===i.RGB&&(j===i.UNSIGNED_SHORT&&pe&&(se=pe.RGB16_EXT),j===i.SHORT&&pe&&(se=pe.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),w===i.RGBA){let re=xe?Ta:dt.getTransfer(ce);j===i.FLOAT&&(se=i.RGBA32F),j===i.HALF_FLOAT&&(se=i.RGBA16F),j===i.UNSIGNED_BYTE&&(se=re===Rt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&pe&&(se=pe.RGBA16_EXT),j===i.SHORT&&pe&&(se=pe.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function h(I,w){let j;return I?w===null||w===yi||w===ir?j=i.DEPTH24_STENCIL8:w===Nn?j=i.DEPTH32F_STENCIL8:w===Qr&&(j=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===yi||w===ir?j=i.DEPTH_COMPONENT24:w===Nn?j=i.DEPTH_COMPONENT32F:w===Qr&&(j=i.DEPTH_COMPONENT16),j}function _(I,w){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ft&&I.minFilter!==qt?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function C(I){let w=new WeakRef(I);n.get(I).__ref=w,g.add(w),y.register(I,w,w)}function R(I){let w=n.get(I).__ref;w!==void 0&&(g.delete(w),y.unregister(w))}function U(I){E(I.target)}function z(I){D(I.target)}function E(I){I.removeEventListener("dispose",U),R(I),H(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function D(I){I.removeEventListener("dispose",z),R(I),W(I)}function k(){for(let I of g){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):E(w))}g.clear(),d.clear()}function H(I){let w=n.get(I);if(w.__webglInit===void 0)return;let j=I.source,te=m.get(j);if(te){let ce=te[w.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&O(I),Object.keys(te).length===0&&m.delete(j)}n.remove(I)}function O(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let j=I.source,te=m.get(j);delete te[w.__cacheKey],a.memory.textures--}function W(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let j=I.depthTexture;if(j&&j.renderTarget===I&&E(j),I.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(w.__webglFramebuffer[ce]))for(let xe=0;xe<w.__webglFramebuffer[ce].length;xe++)i.deleteFramebuffer(w.__webglFramebuffer[ce][xe]);else i.deleteFramebuffer(w.__webglFramebuffer[ce]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ce])}else{if(Array.isArray(w.__webglFramebuffer))for(let ce=0;ce<w.__webglFramebuffer.length;ce++)i.deleteFramebuffer(w.__webglFramebuffer[ce]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ce=0;ce<w.__webglColorRenderbuffer.length;ce++)w.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ce]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let te=I.textures;for(let ce=0,xe=te.length;ce<xe;ce++){let pe=n.get(te[ce]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(te[ce])}n.remove(I)}let L=0;function N(){L=0}function X(){return L}function Q(I){L=I}function de(){let I=L;return I>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function q(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function Z(I,w){let j=n.get(I);if(I.isVideoTexture&&It(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&j.__version!==I.version){let te=I.image;if(te===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{qe(j,I,w);return}}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+w)}function ie(I,w){let j=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){qe(j,I,w);return}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+w)}function me(I,w){let j=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){qe(j,I,w);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+w)}function ae(I,w){let j=n.get(I);if(I.version>0&&j.__version!==I.version){St(j,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+w)}let fe={[vn]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Ir]:i.MIRRORED_REPEAT},Ue={[Ft]:i.NEAREST,[$r]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[Uc]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},he={[Bf]:i.NEVER,[th]:i.ALWAYS,[zf]:i.LESS,[Qu]:i.LEQUAL,[Hf]:i.EQUAL,[eh]:i.GEQUAL,[Gf]:i.GREATER,[Vf]:i.NOTEQUAL};function Oe(I,w){let j=w.magFilter,te=w.minFilter;if(w.type===Nn&&w.format!==Pi&&w.format!==Oi&&e.has("OES_texture_float_linear")===!1&&((j!==Ft||te!==Ft&&te!==$r)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Ft,te=te!==Ft&&te!==qt&&w.mipmaps.length>0?$r:Ft),i.texParameteri(I,i.TEXTURE_WRAP_S,fe[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,fe[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,fe[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ue[j]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ue[te]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,he[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ft||w.minFilter!==to&&w.minFilter!==Vn||w.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ke(I,w){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",U),C(w));let te=w.source,ce=m.get(te);ce===void 0&&(ce={},m.set(te,ce));let xe=q(w);if(xe!==I.__cacheKey){ce[xe]===void 0&&(ce[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ce[xe].usedTimes++;let pe=ce[I.__cacheKey];pe!==void 0&&(ce[I.__cacheKey].usedTimes--,pe.usedTimes===0&&O(w)),I.__cacheKey=xe,I.__webglTexture=ce[xe].texture}return j}function be(I,w,j){return Math.floor(Math.floor(I/j)/w)}function tt(I,w,j,te){let xe=I.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,j,te,w.data);else{xe.sort((Se,F)=>Se.start-F.start);let pe=0;for(let Se=1;Se<xe.length;Se++){let F=xe[pe],ne=xe[Se],le=F.start+F.count,ge=be(ne.start,w.width,4),we=be(F.start,w.width,4);ne.start<=le+1&&ge===we&&be(ne.start+ne.count-1,w.width,4)===ge?F.count=Math.max(F.count,ne.start+ne.count-F.start):(++pe,xe[pe]=ne)}xe.length=pe+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Se=0,F=xe.length;Se<F;Se++){let ne=xe[Se],le=Math.floor(ne.start/4),ge=Math.ceil(ne.count/4),we=le%w.width,Te=Math.floor(le/w.width),He=ge,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,we,Te,He,ue,j,te,w.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function qe(I,w,j){let te=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(te=i.TEXTURE_3D);let ce=ke(I,w),xe=w.source;t.bindTexture(te,I.__webglTexture,i.TEXTURE0+j);let pe=n.get(xe);if(xe.version!==pe.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ue=dt.getPrimaries(dt.workingColorSpace),Ge=w.colorSpace===Qn?null:dt.getPrimaries(w.colorSpace),Ie=w.colorSpace===Qn||ue===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let re=v(w.image,!1,s.maxTextureSize);re=We(w,re);let _e=r.convert(w.format,w.colorSpace),Se=r.convert(w.type),F=b(w.internalFormat,_e,Se,w.normalized,w.colorSpace,w.isVideoTexture);Oe(te,w);let ne,le=w.mipmaps,ge=w.isVideoTexture!==!0,we=pe.__version===void 0||ce===!0,Te=xe.dataReady,He=_(w,re);if(w.isDepthTexture)F=h(w.format===Oi,w.type),we&&(ge?t.texStorage2D(i.TEXTURE_2D,1,F,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,F,re.width,re.height,0,_e,Se,null));else if(w.isDataTexture)if(le.length>0){ge&&we&&t.texStorage2D(i.TEXTURE_2D,He,F,le[0].width,le[0].height);for(let ue=0,Ge=le.length;ue<Ge;ue++)ne=le[ue],ge?Te&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ne.width,ne.height,_e,Se,ne.data):t.texImage2D(i.TEXTURE_2D,ue,F,ne.width,ne.height,0,_e,Se,ne.data);w.generateMipmaps=!1}else ge?(we&&t.texStorage2D(i.TEXTURE_2D,He,F,re.width,re.height),Te&&tt(w,re,_e,Se)):t.texImage2D(i.TEXTURE_2D,0,F,re.width,re.height,0,_e,Se,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ge&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,F,le[0].width,le[0].height,re.depth);for(let ue=0,Ge=le.length;ue<Ge;ue++)if(ne=le[ue],w.format!==hi)if(_e!==null)if(ge){if(Te)if(w.layerUpdates.size>0){let Ie=uh(ne.width,ne.height,w.format,w.type);for(let Ee of w.layerUpdates){let et=ne.data.subarray(Ee*Ie/ne.data.BYTES_PER_ELEMENT,(Ee+1)*Ie/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ee,ne.width,ne.height,1,_e,et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,re.depth,_e,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,F,ne.width,ne.height,re.depth,0,ne.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,re.depth,_e,Se,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,F,ne.width,ne.height,re.depth,0,_e,Se,ne.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ge&&we&&t.texStorage2D(i.TEXTURE_2D,He,F,le[0].width,le[0].height);for(let ue=0,Ge=le.length;ue<Ge;ue++)ne=le[ue],w.format!==hi?_e!==null?ge?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,ne.width,ne.height,_e,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,F,ne.width,ne.height,0,ne.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Te&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ne.width,ne.height,_e,Se,ne.data):t.texImage2D(i.TEXTURE_2D,ue,F,ne.width,ne.height,0,_e,Se,ne.data)}else if(w.isDataArrayTexture)if(ge){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,F,re.width,re.height,re.depth),Te)if(w.layerUpdates.size>0){let ue=uh(re.width,re.height,w.format,w.type);for(let Ge of w.layerUpdates){let Ie=re.data.subarray(Ge*ue/re.data.BYTES_PER_ELEMENT,(Ge+1)*ue/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,re.width,re.height,1,_e,Se,Ie)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,_e,Se,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,re.width,re.height,re.depth,0,_e,Se,re.data);else if(w.isData3DTexture)ge?(we&&t.texStorage3D(i.TEXTURE_3D,He,F,re.width,re.height,re.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,_e,Se,re.data)):t.texImage3D(i.TEXTURE_3D,0,F,re.width,re.height,re.depth,0,_e,Se,re.data);else if(w.isFramebufferTexture){if(we)if(ge)t.texStorage2D(i.TEXTURE_2D,He,F,re.width,re.height);else{let ue=re.width,Ge=re.height;for(let Ie=0;Ie<He;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,F,ue,Ge,0,_e,Se,null),ue>>=1,Ge>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==ue){ue.appendChild(re),d.add(w),ue.onpaint=et=>{let Lt=et.changedElements;for(let oe of d)Lt.includes(oe.image)&&(oe.needsUpdate=!0)},ue.requestPaint();return}let Ge;try{Ge=ue.getElementImageDefaultSize(re)}catch(et){if(et.name!=="InvalidStateError")throw et;ue.requestPaint();return}let Ie=Math.ceil(Ge.width),Ee=Math.ceil(Ge.height);if(Ie===0||Ee===0)return;(we||I.__width!==Ie||I.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ie,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ie,I.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:Ie,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(ge&&we){let ue=je(le[0]);t.texStorage2D(i.TEXTURE_2D,He,F,ue.width,ue.height)}for(let ue=0,Ge=le.length;ue<Ge;ue++)ne=le[ue],ge?Te&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,_e,Se,ne):t.texImage2D(i.TEXTURE_2D,ue,F,_e,Se,ne);w.generateMipmaps=!1}else if(ge){if(we){let ue=je(re);t.texStorage2D(i.TEXTURE_2D,He,F,ue.width,ue.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Se,re)}else t.texImage2D(i.TEXTURE_2D,0,F,_e,Se,re);S(w)&&w.mipmapsAutoUpdate===!0&&M(te),pe.__version=xe.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function St(I,w,j){if(w.image.length!==6)return;let te=ke(I,w),ce=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+j);let xe=n.get(ce);if(ce.version!==xe.__version||te===!0){t.activeTexture(i.TEXTURE0+j);let pe=dt.getPrimaries(dt.workingColorSpace),se=w.colorSpace===Qn?null:dt.getPrimaries(w.colorSpace),re=w.colorSpace===Qn||pe===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let _e=w.isCompressedTexture||w.image[0].isCompressedTexture,Se=w.image[0]&&w.image[0].isDataTexture,F=[];for(let Ee=0;Ee<6;Ee++)!_e&&!Se?F[Ee]=v(w.image[Ee],!0,s.maxCubemapSize):F[Ee]=Se?w.image[Ee].image:w.image[Ee],F[Ee]=We(w,F[Ee]);let ne=F[0],le=r.convert(w.format,w.colorSpace),ge=r.convert(w.type),we=b(w.internalFormat,le,ge,w.normalized,w.colorSpace),Te=w.isVideoTexture!==!0,He=xe.__version===void 0||te===!0,ue=ce.dataReady,Ge=_(w,ne);Oe(i.TEXTURE_CUBE_MAP,w);let Ie;if(w.isDepthTexture){if(we=h(w.format===Oi,w.type),He)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,ne.width,ne.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,ne.width,ne.height,0,le,ge,null)}else if(_e){Te&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,we,ne.width,ne.height);for(let Ee=0;Ee<6;Ee++){Ie=F[Ee].mipmaps;for(let et=0;et<Ie.length;et++){let Lt=Ie[et];w.format!==hi?le!==null?Te?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et,0,0,Lt.width,Lt.height,le,Lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et,we,Lt.width,Lt.height,0,Lt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et,0,0,Lt.width,Lt.height,le,ge,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et,we,Lt.width,Lt.height,0,le,ge,Lt.data)}}}else{if(Ie=w.mipmaps,Te&&He){Ie.length>0&&Ge++;let Ee=je(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,we,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Se){Te?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,F[Ee].width,F[Ee].height,le,ge,F[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,F[Ee].width,F[Ee].height,0,le,ge,F[Ee].data);for(let et=0;et<Ie.length;et++){let oe=Ie[et].image[Ee].image;Te?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et+1,0,0,oe.width,oe.height,le,ge,oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et+1,we,oe.width,oe.height,0,le,ge,oe.data)}}else{Te?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,le,ge,F[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,le,ge,F[Ee]);for(let et=0;et<Ie.length;et++){let Lt=Ie[et];Te?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et+1,0,0,le,ge,Lt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et+1,we,le,ge,Lt.image[Ee])}}}S(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),xe.__version=ce.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function gt(I,w,j,te,ce,xe){let pe=r.convert(j.format,j.colorSpace),se=r.convert(j.type),re=b(j.internalFormat,pe,se,j.normalized,j.colorSpace),_e=n.get(w),Se=n.get(j);if(Se.__renderTarget=w,!_e.__hasExternalTextures){let F=Math.max(1,w.width>>xe),ne=Math.max(1,w.height>>xe);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,xe,re,F,ne,w.depth,0,pe,se,null):t.texImage2D(ce,xe,re,F,ne,0,pe,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ve(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ce,Se.__webglTexture,0,wt(w)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ce,Se.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(I,w,j){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let te=w.depthTexture,ce=te&&te.isDepthTexture?te.type:null,xe=h(w.stencilBuffer,ce),pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(w),xe,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(w),xe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,I)}else{let te=w.textures;for(let ce=0;ce<te.length;ce++){let xe=te[ce],pe=r.convert(xe.format,xe.colorSpace),se=r.convert(xe.type),re=b(xe.internalFormat,pe,se,xe.normalized,xe.colorSpace);ve(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(w),re,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(w),re,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,re,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(I,w,j){let te=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(w.depthTexture);ce.__renderTarget=w;let xe=te?w.depthTexture.image[0]:w.depthTexture.image;(!ce.__webglTexture||xe.width!==w.width||xe.height!==w.height)&&(xe.width=w.width,xe.height=w.height,w.depthTexture.needsUpdate=!0),te?ae(w.depthTexture,0):Z(w.depthTexture,0);let pe=ce.__webglTexture,se=wt(w),re=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,_e=w.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Pi)ve(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,re,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,_e,re,pe,0);else if(w.depthTexture.format===Oi)ve(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,re,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,_e,re,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(I){let w=n.get(I),j=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let te=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),te){let ce=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,te.removeEventListener("dispose",ce)};te.addEventListener("dispose",ce),w.__depthDisposeCallback=ce}w.__boundDepthTexture=te}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(j)for(let te=0;te<6;te++)Qe(w.__webglFramebuffer[te],I,te);else I.texture.mipmaps.length>0?Qe(w.__webglFramebuffer[0],I,0):Qe(w.__webglFramebuffer,I,0);else if(j){w.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[te]),w.__webglDepthbuffer[te]===void 0)w.__webglDepthbuffer[te]=i.createRenderbuffer(),pt(w.__webglDepthbuffer[te],I,!1);else{let ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,xe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),pt(w.__webglDepthbuffer,I,!1);else{let ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(I,w,j){let te=n.get(I);w!==void 0&&gt(te.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&$t(I)}function Qt(I){let w=I.texture,j=n.get(I),te=n.get(w);I.addEventListener("dispose",z),C(I);let ce=I.textures,xe=I.isWebGLCubeRenderTarget===!0,pe=ce.length>1;if(pe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=w.version,a.memory.textures++),xe){j.__webglFramebuffer=[];for(let se=0;se<6;se++)if(w.mipmaps.length>0){j.__webglFramebuffer[se]=[];for(let re=0;re<w.mipmaps.length;re++)j.__webglFramebuffer[se][re]=i.createFramebuffer()}else j.__webglFramebuffer[se]=i.createFramebuffer()}else{if(w.mipmaps.length>0){j.__webglFramebuffer=[];for(let se=0;se<w.mipmaps.length;se++)j.__webglFramebuffer[se]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(pe)for(let se=0,re=ce.length;se<re;se++){let _e=n.get(ce[se]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ve(I)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let se=0;se<ce.length;se++){let re=ce[se];j.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[se]);let _e=r.convert(re.format,re.colorSpace),Se=r.convert(re.type),F=b(re.internalFormat,_e,Se,re.normalized,re.colorSpace,I.isXRRenderTarget===!0),ne=wt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,F,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,j.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(j.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,w);for(let se=0;se<6;se++)if(w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)gt(j.__webglFramebuffer[se][re],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,re);else gt(j.__webglFramebuffer[se],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);S(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let se=0,re=ce.length;se<re;se++){let _e=ce[se],Se=n.get(_e),F=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(F=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Se.__webglTexture),Oe(F,_e),gt(j.__webglFramebuffer,I,_e,i.COLOR_ATTACHMENT0+se,F,0),S(_e)&&M(F)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(se=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,te.__webglTexture),Oe(se,w),w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)gt(j.__webglFramebuffer[re],I,w,i.COLOR_ATTACHMENT0,se,re);else gt(j.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,se,0);S(w)?M(se):w.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&$t(I)}function V(I){let w=I.textures;for(let j=0,te=w.length;j<te;j++){let ce=w[j];if(S(ce)&&ce.mipmapsAutoUpdate===!0){let xe=A(I),pe=n.get(ce).__webglTexture;t.bindTexture(xe,pe),M(xe),t.unbindTexture()}}}let sn=[];function yt(I){if(I.samples>0){if(ve(I)===!1){let w=I.textures,j=I.width,te=I.height,ce=i.COLOR_BUFFER_BIT,xe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(I),se=w.length>1;if(se)for(let _e=0;_e<w.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let _e=0;_e<w.length;_e++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[_e]);let Se=n.get(w[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,j,te,0,0,j,te,ce,i.NEAREST),c===!0&&(sn.length=0,sn.push(i.COLOR_ATTACHMENT0+_e),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&sn.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,sn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let _e=0;_e<w.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,pe.__webglColorRenderbuffer[_e]);let Se=n.get(w[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function wt(I){return Math.min(s.maxSamples,I.samples)}function ve(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function It(I){let w=a.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function We(I,w){let j=I.colorSpace,te=I.format,ce=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==In&&j!==Qn&&(dt.getTransfer(j)===Rt?(te!==hi||ce!==Wn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",j)),w}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=de,this.resetTextureUnits=N,this.getTextureUnits=X,this.setTextureUnits=Q,this.setTexture2D=Z,this.setTexture2DArray=ie,this.setTexture3D=me,this.setTextureCube=ae,this.rebindTextures=Vt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ve,this.dispose=k}function T_(i,e){function t(n,s=Qn){let r,a=dt.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===no)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ku)return i.BYTE;if(n===Yu)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===Oc)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===Zu)return i.ALPHA;if(n===io)return i.RGB;if(n===hi)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===sr)return i.RED;if(n===zc)return i.RED_INTEGER;if(n===Is)return i.RG;if(n===Hc)return i.RG_INTEGER;if(n===Gc)return i.RGBA_INTEGER;if(n===so||n===ro||n===ao||n===oo)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Wc||n===qc||n===Xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Kc||n===Yc||n===Jc||n===Zc||n===co||n===$c)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===Kc)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jc)return r.COMPRESSED_R11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===co)return r.COMPRESSED_RG11_EAC;if(n===$c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===ul||n===hl||n===dl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===pl||n===ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fl)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===xl||n===lo||n===bl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var E_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ka(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:E_,fragmentShader:A_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends Ii{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,m=null,g=null,y=typeof XRWebGLBinding<"u",x=new _h,p={},v=t.getContextAttributes(),S=null,M=null,A=[],b=[],h=new Le,_=null,C=null,R=new Jt;R.viewport=new ct;let U=new Jt;U.viewport=new ct;let z=[R,U],E=new Dc,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=A[q];return Z===void 0&&(Z=new Or,A[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=A[q];return Z===void 0&&(Z=new Or,A[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=A[q];return Z===void 0&&(Z=new Or,A[q]=Z),Z.getHandSpace()};function H(q){let Z=b.indexOf(q.inputSource);if(Z===-1)return;let ie=A[Z];ie!==void 0&&(ie.update(q.inputSource,q.frame,l||a),ie.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let q=0;q<A.length;q++){let Z=b[q];Z!==null&&(b[q]=null,A[q].disconnect(Z))}D=null,k=null,x.reset();for(let q in p)delete p[q];if(e.setRenderTarget(S),m=null,f=null,d=null,s=null,M=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(h.width,h.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(h),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,me=null,ae=null;v.depth&&(ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=v.stencil?Oi:Pi,me=v.stencil?ir:yi);let fe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new _n(f.textureWidth,f.textureHeight,{format:hi,type:Wn,depthTexture:new rs(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new _n(m.framebufferWidth,m.framebufferHeight,{format:hi,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(q){for(let Z=0;Z<q.removed.length;Z++){let ie=q.removed[Z],me=b.indexOf(ie);me>=0&&(b[me]=null,A[me].disconnect(ie))}for(let Z=0;Z<q.added.length;Z++){let ie=q.added[Z],me=b.indexOf(ie);if(me===-1){for(let fe=0;fe<A.length;fe++)if(fe>=b.length){b.push(ie),me=fe;break}else if(b[fe]===null){b[fe]=ie,me=fe;break}if(me===-1)break}let ae=A[me];ae&&ae.connect(ie)}}function L(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Z=q.near,ie=q.far;x.texture!==null&&(x.depthNear>0&&(Z=x.depthNear),x.depthFar>0&&(ie=x.depthFar)),E.near=U.near=R.near=Z,E.far=U.far=R.far=ie,(D!==E.near||k!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,k=E.far),E.layers.mask=q.layers.mask|6,R.layers.mask=E.layers.mask&-5,U.layers.mask=E.layers.mask&-3;let me=q.parent,ae=E.cameras;L(E,me);for(let fe=0;fe<ae.length;fe++)L(ae[fe],me);E.projectionMatrix.copy(R.projectionMatrix),E.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),N(q,E,me)};function N(q,Z,ie){ie===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(ie.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ws*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)},this.getCameraTexture=function(q){return p[q]};let X=null;function Q(q,Z){if(u=Z.getViewerPose(l||a),g=Z,u!==null){let ie=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let me=!1;ie.length!==E.cameras.length&&(E.cameras.length=0,me=!0);for(let he=0;he<ie.length;he++){let Oe=ie[he],ke=null;if(m!==null)ke=m.getViewport(Oe);else{let tt=d.getViewSubImage(f,Oe);ke=tt.viewport,he===0&&(e.setRenderTargetTextures(M,tt.colorTexture,tt.depthStencilTexture),e.setRenderTarget(M))}let be=z[he];be===void 0&&(be=new Jt,be.layers.enable(he),be.viewport=new ct,z[he]=be),be.matrix.fromArray(Oe.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Oe.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(ke.x,ke.y,ke.width,ke.height),he===0&&(E.matrix.copy(be.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),me===!0&&E.cameras.push(be)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let he=d.getDepthInformation(ie[0]);he&&he.isValid&&he.texture&&x.init(he,s.renderState)}if(ae&&ae.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let he=0;he<ie.length;he++){let Oe=ie[he].camera;if(Oe){let ke=p[Oe];ke||(ke=new ka,p[Oe]=ke);let be=d.getCameraImage(Oe);ke.sourceTexture=be}}}}for(let ie=0;ie<A.length;ie++){let me=b[ie],ae=A[ie];me!==null&&ae!==void 0&&ae.update(me,Z,l||a)}X&&X(q,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let de=new vp;de.setAnimationLoop(Q),this.setAnimationLoop=function(q){X=q},this.dispose=function(){}}},R_=new Xe,Cp=new $e;Cp.set(-1,0,0,0,1,0,0,0,1);function C_(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,oh(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,v,S,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),d(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&m(x,p,M)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),y(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?c(x,p,v,S):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===wn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===wn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let v=e.get(p),S=v.envMap,M=v.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(R_.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Cp),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,v,S){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*v,x.scale.value=S*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function d(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function m(x,p,v){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function y(x,p){let v=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P_(i,e,t,n){let s={},r={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(g(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",x));let A=S.program;n.updateUBOMapping(v,A);let b=e.render.frame;r[v.id]!==b&&(l(v),r[v.id]=b)}function c(v){let S=i.createBuffer(),M=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],M=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,h=M.length;b<h;b++){let _=M[b];if(Array.isArray(_))for(let C=0,R=_.length;C<R;C++)u(_[C],b,C,A);else u(_,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,S,M,A){if(f(v,S,M,A)===!0){let b=v.__offset,h=v.value;if(Array.isArray(h)){let _=0;for(let C=0;C<h.length;C++){let R=h[C],U=y(R,!0);d(R,v.__data,_),_+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(h,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function d(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function f(v,S,M,A){let b=v.value,h=S+"_"+M;if(Array.isArray(b)){A[h]===void 0&&(A[h]=[]);let _=A[h],C=!1;for(let R=0;R<b.length;R++)m(b[R],_,R)===!0&&(C=!0);return C}return m(b,A,h)}function m(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let A=S[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let S=v.uniforms,M=0,A=16;for(let h=0,_=S.length;h<_;h++){let C=Array.isArray(S[h])?S[h]:[S[h]];for(let R=0,U=C.length;R<U;R++){let z=C[R],E=Array.isArray(z.value)?z.value:[z.value],D=Array.isArray(S[h])||Array.isArray(z.value),k=M;for(let O=0,W=E.length;O<W;O++){let L=E[O],N=y(L,D),X=M%A,Q=X%N.boundary,de=X+Q;M+=Q,de!==0&&A-de<N.storage&&(M+=A-de),O===0&&(k=M),M+=N.storage}let H=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new H((M-k)/Float32Array.BYTES_PER_ELEMENT),z.__offset=k}}let b=M%A;return b>0&&(M+=A-b),v.__size=M,v.__cache={},this}function y(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(v){let S=v.target;S.removeEventListener("dispose",x),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var I_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function L_(){return Bi===null&&(Bi=new Vr(I_,16,16,Is,Fn),Bi.name="DFG_LUT",Bi.minFilter=qt,Bi.magFilter=qt,Bi.wrapS=oi,Bi.wrapT=oi,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var Tl=class{constructor(e={}){let{canvas:t=Wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=Wn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=m,x=new Set([Gc,Hc,zc]),p=new Set([Wn,yi,Qr,ir,kc,Bc]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,h=[],_=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,z=null,E=null,D=null,k=null;this._outputColorSpace=Gt;let H=0,O=0,W=null,L=-1,N=null,X=new ct,Q=new ct,de=null,q=new Ce(0),Z=0,ie=t.width,me=t.height,ae=1,fe=null,Ue=null,he=new ct(0,0,ie,me),Oe=new ct(0,0,ie,me),ke=!1,be=new As,tt=new _c,qe=!1,St=!1,gt=new Xe,pt=new G,Qe=new ct,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function Qt(){return W===null?ae:1}let V=n;function sn(T,B){return t.getContext(T,B)}let yt,wt,ve,It,We,je,I,w,j,te,ce,xe,pe,se,re,_e,Se,F,ne,le,ge,we,Te;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),V===null){let B="webgl2";if(V=sn(B,T),V===null)throw sn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(T){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ze("WebGLRenderer: "+T.message),T}function He(){yt=new Vb(V),yt.init(),ge=new T_(V,yt),wt=new Lb(V,yt,e,ge),ve=new S_(V,yt),wt.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),E=V.createFramebuffer(),D=V.createFramebuffer(),k=V.createFramebuffer(),It=new Xb(V),We=new l_,je=new w_(V,yt,ve,We,wt,ge,It),I=new Gb(R),w=new q0(V),we=new Pb(V,w),j=new Wb(V,w,It,we),te=new Kb(V,j,w,we,It),F=new jb(V,wt,je),re=new Db(We),ce=new c_(R,I,yt,wt,we,re),xe=new C_(R,We),pe=new h_,se=new x_(yt),Se=new Cb(R,I,ve,te,g,c),_e=new M_(R,te,wt),Te=new P_(V,It,wt,ve),ne=new Ib(V,yt,It),le=new qb(V,yt,It),It.programs=ce.programs,R.capabilities=wt,R.extensions=yt,R.properties=We,R.renderLists=pe,R.shadowMap=_e,R.state=ve,R.info=It}y!==Wn&&(C=new Jb(y,t.width,t.height,o,s,r));let ue=new yh(R,V);this.xr=ue,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=yt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=yt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(T){T===void 0||T===ae||(ae=T,this.setSize(ie,me,!1))},this.getSize=function(T){return T.set(ie,me)},this.setSize=function(T,B,$=!0){if(ue.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=T,me=B,t.width=Math.floor(T*ae),t.height=Math.floor(B*ae),$===!0&&(t.style.width=T+"px",t.style.height=B+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(ie*ae,me*ae).floor()},this.setDrawingBufferSize=function(T,B,$){ie=T,me=B,ae=$,t.width=Math.floor(T*$),t.height=Math.floor(B*$),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(y===Wn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(X)},this.getViewport=function(T){return T.copy(he)},this.setViewport=function(T,B,$,Y){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,B,$,Y),ve.viewport(X.copy(he).multiplyScalar(Qt()).round())},this.getScissor=function(T){return T.copy(Oe)},this.setScissor=function(T,B,$,Y){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,B,$,Y),ve.scissor(Q.copy(Oe).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(T){ve.setScissorTest(ke=T)},this.setOpaqueSort=function(T){fe=T},this.setTransparentSort=function(T){Ue=T},this.getClearColor=function(T){return T.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,$=!0){let Y=0;if(T){let J=!1;if(W!==null){let ye=W.texture.format;J=x.has(ye)}if(J){let ye=W.texture.type,Ne=p.has(ye),Me=Se.getClearColor(),Re=Se.getClearAlpha(),Ae=Me.r,Ke=Me.g,ut=Me.b;Ne?(v[0]=Ae,v[1]=Ke,v[2]=ut,v[3]=Re,V.clearBufferuiv(V.COLOR,0,v)):(S[0]=Ae,S[1]=Ke,S[2]=ut,S[3]=Re,V.clearBufferiv(V.COLOR,0,S))}else Y|=V.COLOR_BUFFER_BIT}B&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),z=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),C!==null&&C.dispose(),Se.dispose(),pe.dispose(),se.dispose(),je.dispose(),We.dispose(),I.dispose(),te.dispose(),j.dispose(),we.dispose(),Te.dispose(),ce.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Dt),ue.removeEventListener("sessionend",Je),un.stop()};function Ge(T){T.preventDefault(),Ea("WebGLRenderer: Context Lost."),U=!0}function Ie(){Ea("WebGLRenderer: Context Restored."),U=!1;let T=It.autoReset,B=_e.enabled,$=_e.autoUpdate,Y=_e.needsUpdate,J=_e.type;He(),It.autoReset=T,_e.enabled=B,_e.autoUpdate=$,_e.needsUpdate=Y,_e.type=J}function Ee(T){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function et(T){let B=T.target;B.removeEventListener("dispose",et),Lt(B)}function Lt(T){oe(T),We.remove(T)}function oe(T){let B=We.get(T).programs;B!==void 0&&(B.forEach(function($){ce.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,$,Y,J,ye){B===null&&(B=$t);let Ne=J.isMesh&&J.matrixWorld.determinantAffine()<0,Me=wi(T,B,$,Y,J);ve.setMaterial(Y,Ne);let Re=$.index,Ae=1;if(Y.wireframe===!0){if(Re=j.getWireframeAttribute($),Re===void 0)return;Ae=2}let Ke=$.drawRange,ut=$.attributes.position,Be=Ke.start*Ae,ot=(Ke.start+Ke.count)*Ae;ye!==null&&(Be=Math.max(Be,ye.start*Ae),ot=Math.min(ot,(ye.start+ye.count)*Ae)),Re!==null?(Be=Math.max(Be,0),ot=Math.min(ot,Re.count)):ut!=null&&(Be=Math.max(Be,0),ot=Math.min(ot,ut.count));let rt=ot-Be;if(rt<0||rt===1/0)return;we.setup(J,Y,Me,$,Re);let Et,At=ne;if(Re!==null&&(Et=w.get(Re),At=le,At.setIndex(Et)),J.isMesh)Y.wireframe===!0?(ve.setLineWidth(Y.wireframeLinewidth*Qt()),At.setMode(V.LINES)):At.setMode(V.TRIANGLES);else if(J.isLine){let rn=Y.linewidth;rn===void 0&&(rn=1),ve.setLineWidth(rn*Qt()),J.isLineSegments?At.setMode(V.LINES):J.isLineLoop?At.setMode(V.LINE_LOOP):At.setMode(V.LINE_STRIP)}else J.isPoints?At.setMode(V.POINTS):J.isSprite&&At.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))At.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let rn=J._multiDrawStarts,Fe=J._multiDrawCounts,cn=J._multiDrawCount,lt=Re?w.get(Re).bytesPerElement:1,Ti=We.get(Y).currentProgram.getUniforms();for(let pn=0;pn<cn;pn++)Ti.setValue(V,"_gl_DrawID",pn),At.render(rn[pn]/lt,Fe[pn])}else if(J.isInstancedMesh)At.renderInstances(Be,rt,J.count);else if($.isInstancedBufferGeometry){let rn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Fe=Math.min($.instanceCount,rn);At.renderInstances(Be,rt,Fe)}else At.render(Be,rt)};function Ye(T,B,$,Y){z!==null&&T.isNodeMaterial&&z.setObject(Y,T),qe===!0&&re.setState(T,$,!1),T.transparent===!0&&T.side===nn&&T.forceSinglePass===!1?(T.side=wn,T.needsUpdate=!0,kn(T,B,Y),T.side=Fi,T.needsUpdate=!0,kn(T,B,Y),T.side=nn):kn(T,B,Y)}this.compile=function(T,B,$=null){$===null&&($=T),z!==null&&z.renderStart(T,B,$),b=se.get($),b.init(B),_.push(b),$.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),T!==$&&T.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),St=this.localClippingEnabled,qe=re.init(this.clippingPlanes,St),qe===!0&&re.setGlobalState(this.clippingPlanes,B),z!==null&&_e.render(b.state.shadowsArray,$,B);let Y=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ye=J.material;if(ye)if(Array.isArray(ye))for(let Ne=0;Ne<ye.length;Ne++){let Me=ye[Ne];Ye(Me,$,B,J),Y.add(Me)}else Ye(ye,$,B,J),Y.add(ye)}),b=_.pop(),z!==null&&z.renderEnd(),Y},this.compileAsync=function(T,B,$=null){let Y=this.compile(T,B,$);return new Promise(J=>{function ye(){if(Y.forEach(function(Ne){let Re=We.get(Ne).currentProgram;(Re===void 0||Re.isReady())&&Y.delete(Ne)}),Y.size===0){J(T);return}setTimeout(ye,10)}yt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Tt=null;function it(T){Tt&&Tt(T)}function Dt(){un.stop()}function Je(){un.start()}let un=new vp;un.setAnimationLoop(it),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(T){Tt=T,ue.setAnimationLoop(T),T===null?un.stop():un.start()},ue.addEventListener("sessionstart",Dt),ue.addEventListener("sessionend",Je),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(T,B);let $=ue.enabled===!0&&ue.isPresenting===!0,Y=C!==null&&(W===null||$)&&C.begin(R,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(B),B=ue.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,B,W),b=se.get(T,_.length),b.init(B),b.state.textureUnits=je.getTextureUnits(),_.push(b),gt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?tt.setFromArrayCamera(B):be.setFromProjectionMatrix(gt,ci,B.reversedDepth),St=this.localClippingEnabled,qe=re.init(this.clippingPlanes,St),A=pe.get(T,h.length),A.init(),h.push(A),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ne=R.xr.getDepthSensingMesh();Ne!==null&&Wt(Ne,B,-1/0,R.sortObjects)}Wt(T,B,0,R.sortObjects),A.finish(),z!==null&&z.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort(fe,Ue),Vt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Vt&&Se.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),qe===!0&&re.beginShadows();let J=b.state.shadowsArray;if(_e.render(J,T,B),qe===!0&&re.endShadows(),(Y&&C.hasRenderPass())===!1){let Ne=A.opaque,Me=A.transmissive;if(b.setupLights(),B.isArrayCamera){let Re=B.cameras;if(Me.length>0)for(let Ae=0,Ke=Re.length;Ae<Ke;Ae++){let ut=Re[Ae];hn(Ne,Me,T,ut)}Vt&&Se.render(T);for(let Ae=0,Ke=Re.length;Ae<Ke;Ae++){let ut=Re[Ae];vt(A,T,ut,ut.viewport)}}else Me.length>0&&hn(Ne,Me,T,B),Vt&&Se.render(T),vt(A,T,B)}W!==null&&O===0&&(je.updateMultisampleRenderTarget(W),je.updateRenderTargetMipmap(W)),Y&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,B),we.resetDefaultState(),L=-1,N=null,_.pop(),_.length>0?(b=_[_.length-1],je.setTextureUnits(b.state.textureUnits),qe===!0&&re.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,h.pop(),h.length>0?A=h[h.length-1]:A=null,z!==null&&z.renderEnd()};function Wt(T,B,$,Y){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Ne=B.isArrayCamera?tt:be;if(!T.frustumCulled||T.intersectsFrustum(Ne)){Y&&Qe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(gt);let Me=te.update(T),Re=T.material;Re.visible&&A.push(T,Me,Re,$,Qe.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Ne=B.isArrayCamera?tt:be;if(!T.frustumCulled||T.intersectsFrustum(Ne)){let Me=te.update(T),Re=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Qe.copy(T.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Qe.copy(Me.boundingSphere.center)),Qe.applyMatrix4(T.matrixWorld).applyMatrix4(gt)),Array.isArray(Re)){let Ae=Me.groups;for(let Ke=0,ut=Ae.length;Ke<ut;Ke++){let Be=Ae[Ke],ot=Re[Be.materialIndex];ot&&ot.visible&&A.push(T,Me,ot,$,Qe.z,Be,B)}}else Re.visible&&A.push(T,Me,Re,$,Qe.z,null,B)}}}let ye=T.children;for(let Ne=0,Me=ye.length;Ne<Me;Ne++)Wt(ye[Ne],B,$,Y)}function vt(T,B,$,Y){let{opaque:J,transmissive:ye,transparent:Ne}=T;b.setupLightsView($),qe===!0&&re.setGlobalState(R.clippingPlanes,$),Y&&ve.viewport(X.copy(Y)),J.length>0&&dn(J,B,$),ye.length>0&&dn(ye,B,$),Ne.length>0&&dn(Ne,B,$),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function hn(T,B,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let Be=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new _n(1,1,{generateMipmaps:!0,type:Be?Fn:Wn,minFilter:Vn,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let ye=b.state.transmissionRenderTarget[Y.id],Ne=Y.viewport||X;ye.setSize(Ne.z*R.transmissionResolutionScale,Ne.w*R.transmissionResolutionScale);let Me=R.getRenderTarget(),Re=R.getActiveCubeFace(),Ae=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(q),Z=R.getClearAlpha(),Z<1&&R.setClearColor(16777215,.5),R.clear(),Vt&&Se.render($);let Ke=R.toneMapping;R.toneMapping=Ui;let ut=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),qe===!0&&re.setGlobalState(R.clippingPlanes,Y),dn(T,$,Y),je.updateMultisampleRenderTarget(ye),je.updateRenderTargetMipmap(ye),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ot=0,rt=B.length;ot<rt;ot++){let Et=B[ot],{object:At,geometry:rn,material:Fe,group:cn}=Et;if(Fe.side===nn&&At.layers.test(Y.layers)){let lt=Fe.side;Fe.side=wn,Fe.needsUpdate=!0,On(At,$,Y,rn,Fe,cn),Fe.side=lt,Fe.needsUpdate=!0,Be=!0}}Be===!0&&(je.updateMultisampleRenderTarget(ye),je.updateRenderTargetMipmap(ye))}R.setRenderTarget(Me,Re,Ae),R.setClearColor(q,Z),ut!==void 0&&(Y.viewport=ut),R.toneMapping=Ke}function dn(T,B,$){let Y=B.isScene===!0?B.overrideMaterial:null;for(let J=0,ye=T.length;J<ye;J++){let Ne=T[J],{object:Me,geometry:Re,group:Ae}=Ne,Ke=Ne.material;Ke.allowOverride===!0&&Y!==null&&(Ke=Y),Me.layers.test($.layers)&&On(Me,B,$,Re,Ke,Ae)}}function On(T,B,$,Y,J,ye){z!==null&&J.isNodeMaterial&&z.setObject(T,J),T.onBeforeRender(R,B,$,Y,J,ye),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(R,B,$,Y,T,ye),J.transparent===!0&&J.side===nn&&J.forceSinglePass===!1?(J.side=wn,J.needsUpdate=!0,R.renderBufferDirect($,B,Y,J,T,ye),J.side=Fi,J.needsUpdate=!0,R.renderBufferDirect($,B,Y,J,T,ye),J.side=nn):R.renderBufferDirect($,B,Y,J,T,ye),T.onAfterRender(R,B,$,Y,J,ye)}function Nt(T){let B=0;for(let $ of T)$.texture!==null&&B++;return B}function kn(T,B,$){B.isScene!==!0&&(B=$t);let Y=We.get(T),J=b.state.lights,ye=b.state.shadowsArray,Ne=J.state.version,Me=ce.getParameters(T,J.state,ye,B,$,b.state.lightProbeGridArray),Re=ce.getProgramCacheKey(Me),Ae=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let Ke=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=I.get(T.envMap||Y.environment,Ke),Y.envMapRotation=Y.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Ae===void 0&&(T.addEventListener("dispose",et),Ae=new Map,Y.programs=Ae,Y.programVariants=new Map);let ut=Ae.get(Re);if(ut!==void 0){if(Y.currentProgram===ut&&Y.lightsStateVersion===Ne)return Si(T,Me),ut}else Me.uniforms=ce.getUniforms(T),z!==null&&T.isNodeMaterial&&z.build(T,$,Me),T.onBeforeCompile(Me,R),ut=ce.acquireProgram(Me,Re),Ae.set(Re,ut),Y.uniforms=Me.uniforms;let Be=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Be.clippingPlanes=re.uniform),Si(T,Me),Y.needsLights=Wl(T),Y.lightsStateVersion=Ne,Y.needsLights&&(Be.ambientLightColor.value=J.state.ambient,Be.sunLights.value=J.state.sun,Be.sunLightShadows.value=J.state.sunShadow,Be.directionalLights.value=J.state.directional,Be.directionalLightShadows.value=J.state.directionalShadow,Be.spotLights.value=J.state.spot,Be.spotLightShadows.value=J.state.spotShadow,Be.rectAreaLights.value=J.state.rectArea,Be.ltc_1.value=J.state.rectAreaLTC1,Be.ltc_2.value=J.state.rectAreaLTC2,Be.pointLights.value=J.state.point,Be.pointLightShadows.value=J.state.pointShadow,Be.hemisphereLights.value=J.state.hemi,Be.sunShadowMatrix.value=J.state.sunShadowMatrix,Be.sunShadowCascade.value=J.state.sunShadowCascade,Be.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Be.spotLightMatrix.value=J.state.spotLightMatrix,Be.spotLightMap.value=J.state.spotLightMap,Be.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=Nt(b.state.lightProbeGridArray),Y.currentProgram=ut,Y.uniformsList=null,ut}function mi(T,B,$,Y,J){let ye=We.get(T),Ne=ye.currentProgram.id+","+Y+","+J,Me=ye.programVariants.get(Ne);return Me===void 0?(Me=kn(T,B,$),ye.programVariants.set(Ne,Me)):(ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=Y,ye.toneMapping=J),Me}function qi(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=na.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Si(T,B){let $=We.get(T);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function wi(T,B,$,Y,J){B.isScene!==!0&&(B=$t),je.resetTextureUnits();let ye=B.fog,Ne=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,Me=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:dt.workingColorSpace,Re=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ae=I.get(Y.envMap||Ne,Re),Ke=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ut=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Be=!!$.morphAttributes.position,ot=!!$.morphAttributes.normal,rt=!!$.morphAttributes.color,Et=Ui;Y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Et=R.toneMapping);let At=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,rn=At!==void 0?At.length:0,Fe=We.get(Y),cn=b.state.lights;if(qe===!0&&(St===!0||T!==N)){let Ot=T===N&&Y.id===L;re.setState(Y,T,Ot)}let lt=!1,Ti=!1;Y.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==cn.state.version||J.isBatchedMesh&&Fe.batching===!1||!J.isBatchedMesh&&Fe.batching===!0||J.isBatchedMesh&&Fe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Fe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Fe.instancing===!1||!J.isInstancedMesh&&Fe.instancing===!0||J.isSkinnedMesh&&Fe.skinning===!1||!J.isSkinnedMesh&&Fe.skinning===!0||J.isInstancedMesh&&Fe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Fe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Fe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Fe.instancingMorph===!1&&J.morphTexture!==null||Fe.envMap!==Ae||Y.fog===!0&&Fe.fog!==ye||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==re.numPlanes||Fe.numIntersection!==re.numIntersection)||Fe.vertexAlphas!==Ke||Fe.vertexTangents!==ut||Fe.morphTargets!==Be||Fe.morphNormals!==ot||Fe.morphColors!==rt||Fe.morphTargetsCount!==rn||Fe.numLightProbeGrids!==Nt(b.state.lightProbeGridArray)?lt=!0:(Fe.outputColorSpace!==Me||Fe.toneMapping!==Et)&&(Ti=!0):(lt=!0,Fe.__version=Y.version);let pn=Fe.currentProgram;(lt===!0||Ti===!0)&&(pn=Ti===!0?mi(Y,B,J,Me,Et):kn(Y,B,J),z&&Y.isNodeMaterial&&z.onUpdateProgram(Y,pn,Fe));let pr=!1,ri=!1,Xi=!1,xt=pn.getUniforms(),en=Fe.uniforms;if(ve.useProgram(pn.program)&&(pr=!0,ri=!0,Xi=!0),Y.id!==L&&(L=Y.id,ri=!0),pr||N!==T){ve.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xt.setValue(V,"projectionMatrix",T.projectionMatrix),xt.setValue(V,"viewMatrix",T.matrixWorldInverse);let P=xt.map.cameraPosition;P!==void 0&&P.setValue(V,pt.setFromMatrixPosition(T.matrixWorld)),wt.logarithmicDepthBuffer&&xt.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&xt.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),N!==T&&(N=T,ri=!0,Xi=!0)}if(Fe.needsLights&&(cn.state.sunShadowMap.length>0&&xt.setValue(V,"sunShadowMap",cn.state.sunShadowMap,je),cn.state.directionalShadowMap.length>0&&xt.setValue(V,"directionalShadowMap",cn.state.directionalShadowMap,je),cn.state.spotShadowMap.length>0&&xt.setValue(V,"spotShadowMap",cn.state.spotShadowMap,je),cn.state.pointShadowMap.length>0&&xt.setValue(V,"pointShadowMap",cn.state.pointShadowMap,je)),J.isSkinnedMesh){xt.setOptional(V,J,"bindMatrix"),xt.setOptional(V,J,"bindMatrixInverse");let Ot=J.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),xt.setValue(V,"boneTexture",Ot.boneTexture,je))}J.isBatchedMesh&&(xt.setOptional(V,J,"batchingTexture"),xt.setValue(V,"batchingTexture",J._matricesTexture,je),xt.setOptional(V,J,"batchingIdTexture"),xt.setValue(V,"batchingIdTexture",J._indirectTexture,je),xt.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&xt.setValue(V,"batchingColorTexture",J._colorsTexture,je));let Bn=$.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&F.update(J,$,pn),(ri||Fe.receiveShadow!==J.receiveShadow)&&(Fe.receiveShadow=J.receiveShadow,xt.setValue(V,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(en.envMapIntensity.value=B.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=L_()),ri){if(xt.setValue(V,"toneMappingExposure",R.toneMappingExposure),Fe.needsLights&&Eo(en,Xi),ye&&Y.fog===!0&&xe.refreshFogUniforms(en,ye),xe.refreshMaterialUniforms(en,Y,ae,me,b.state.transmissionRenderTarget[T.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Ot=M,P=0;for(let K of b.state.lightProbeGridArray)K.texture!==null&&(Ot.textures[P]=K.texture,Ot.min[P]=K.boundingBox.min,Ot.max[P]=K.boundingBox.max,Ot.resolution[P]=K.resolution,Ot.intensity[P]=K.intensity,P++);for(let K in Ot)Ot[K].length=P;en.probesSH.value=Ot.textures,en.probesMin.value=Ot.min,en.probesMax.value=Ot.max,en.probesResolution.value=Ot.resolution,en.probesIntensity.value=Ot.intensity}na.upload(V,qi(Fe),en,je)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(na.upload(V,qi(Fe),en,je),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&xt.setValue(V,"center",J.center),xt.setValue(V,"modelViewMatrix",J.modelViewMatrix),xt.setValue(V,"normalMatrix",J.normalMatrix),xt.setValue(V,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let Ot=Y.uniformsGroups;for(let P=0,K=Ot.length;P<K;P++){let ee=Ot[P];Te.update(ee,pn),Te.bind(ee,pn)}}return pn}function Eo(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Wl(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,B,$){let Y=We.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),We.get(T.texture).__webglTexture=B,We.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let $=We.get(T);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,$=0){W=T,H=B,O=$;let Y=null,J=!1,ye=!1;if(T){let Me=We.get(T);if(Me.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(V.FRAMEBUFFER,Me.__webglFramebuffer),X.copy(T.viewport),Q.copy(T.scissor),de=T.scissorTest,ve.viewport(X),ve.scissor(Q),ve.setScissorTest(de),L=-1;return}else if(Me.__webglFramebuffer===void 0)je.setupRenderTarget(T);else if(Me.__hasExternalTextures)je.rebindTextures(T,We.get(T.texture).__webglTexture,We.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ke=T.depthTexture;if(Me.__boundDepthTexture!==Ke){if(Ke!==null&&We.has(Ke)&&(T.width!==Ke.image.width||T.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(T)}}let Re=T.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ye=!0);let Ae=We.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ae[B])?Y=Ae[B][$]:Y=Ae[B],J=!0):T.samples>0&&je.useMultisampledRTT(T)===!1?Y=We.get(T).__webglMultisampledFramebuffer:Array.isArray(Ae)?Y=Ae[$]:Y=Ae,X.copy(T.viewport),Q.copy(T.scissor),de=T.scissorTest}else X.copy(he).multiplyScalar(ae).round(),Q.copy(Oe).multiplyScalar(ae).round(),de=ke;if($!==0&&(Y=E),ve.bindFramebuffer(V.FRAMEBUFFER,Y)&&ve.drawBuffers(T,Y),ve.viewport(X),ve.scissor(Q),ve.setScissorTest(de),J){let Me=We.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,Me.__webglTexture,$)}else if(ye){let Me=B;for(let Re=0;Re<T.textures.length;Re++){let Ae=We.get(T.textures[Re]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Re,Ae.__webglTexture,$,Me)}}else if(T!==null&&$!==0){let Me=We.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Me.__webglTexture,$)}L=-1};function fn(T){let B=We.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=wt.textureFormatReadable(T.format),B.__typeReadable=wt.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,$,Y,J,ye,Ne,Me=0){if(!(T&&T.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne]),Array.isArray(Re)&&(Re=Re[0]),Re){let Ae=ve.getBoundFramebuffer(V.READ_FRAMEBUFFER);ve.bindFramebuffer(V.READ_FRAMEBUFFER,Re);try{let Ke=T.textures[Me],ut=Ke.format,Be=Ke.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Me);let ot=fn(Ke);if(ot.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Y&&$>=0&&$<=T.height-J&&V.readPixels(B,$,Y,J,ge.convert(ut),ge.convert(Be),ye)}finally{ve.bindFramebuffer(V.READ_FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,B,$,Y,J,ye,Ne,Me=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne]),Array.isArray(Re)&&(Re=Re[0]),Re)if(B>=0&&B<=T.width-Y&&$>=0&&$<=T.height-J){let Ae=ve.getBoundFramebuffer(V.READ_FRAMEBUFFER);ve.bindFramebuffer(V.READ_FRAMEBUFFER,Re);let Ke=T.textures[Me],ut=Ke.format,Be=Ke.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Me);let ot=fn(Ke);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,rt),V.bufferData(V.PIXEL_PACK_BUFFER,ye.byteLength,V.STREAM_READ),V.readPixels(B,$,Y,J,ge.convert(ut),ge.convert(Be),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(V.READ_FRAMEBUFFER,Ae);let Et=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Xf(V,Et,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,rt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ye),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(rt),V.deleteSync(Et),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,$=0){let Y=Math.pow(2,-$),J=Math.floor(T.image.width*Y),ye=Math.floor(T.image.height*Y),Ne=B!==null?B.x:0,Me=B!==null?B.y:0;je.setTexture2D(T,0),ve.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,Ne,Me,J,ye),ve.unbindTexture()},this.copyTextureToTexture=function(T,B,$=null,Y=null,J=0,ye=0){let Ne,Me,Re,Ae,Ke,ut,Be,ot,rt,Et=T.isCompressedTexture?T.mipmaps[ye]:T.image;if($!==null)Ne=$.max.x-$.min.x,Me=$.max.y-$.min.y,Re=$.isBox3?$.max.z-$.min.z:1,Ae=$.min.x,Ke=$.min.y,ut=$.isBox3?$.min.z:0;else{let xt=Math.pow(2,-J);Ne=Math.floor(T.width*xt),Me=Math.floor(T.height*xt),T.isDataArrayTexture?Re=Et.depth:T.isData3DTexture?Re=Math.floor(Et.depth*xt):Re=1,Ae=0,Ke=0,ut=0}Y!==null?(Be=Y.x,ot=Y.y,rt=Y.z):(Be=0,ot=0,rt=0);let At=ge.convert(B.format),rn=ge.convert(B.type),Fe;B.isData3DTexture?(je.setTexture3D(B,0),Fe=V.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(je.setTexture2DArray(B,0),Fe=V.TEXTURE_2D_ARRAY):(je.setTexture2D(B,0),Fe=V.TEXTURE_2D),ve.activeTexture(V.TEXTURE0),ve.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,B.flipY),ve.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ve.pixelStorei(V.UNPACK_ALIGNMENT,B.unpackAlignment);let cn=ve.getParameter(V.UNPACK_ROW_LENGTH),lt=ve.getParameter(V.UNPACK_IMAGE_HEIGHT),Ti=ve.getParameter(V.UNPACK_SKIP_PIXELS),pn=ve.getParameter(V.UNPACK_SKIP_ROWS),pr=ve.getParameter(V.UNPACK_SKIP_IMAGES);ve.pixelStorei(V.UNPACK_ROW_LENGTH,Et.width),ve.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Et.height),ve.pixelStorei(V.UNPACK_SKIP_PIXELS,Ae),ve.pixelStorei(V.UNPACK_SKIP_ROWS,Ke),ve.pixelStorei(V.UNPACK_SKIP_IMAGES,ut);let ri=T.isDataArrayTexture||T.isData3DTexture,Xi=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let xt=We.get(T),en=We.get(B),Bn=We.get(xt.__renderTarget),Ot=We.get(en.__renderTarget);ve.bindFramebuffer(V.READ_FRAMEBUFFER,Bn.__webglFramebuffer),ve.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let P=0;P<Re;P++)ri&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,We.get(T).__webglTexture,J,ut+P),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,We.get(B).__webglTexture,ye,rt+P)),V.blitFramebuffer(Ae,Ke,Ae+Ne,Ke+Me,Be,ot,Be+Ne,ot+Me,V.DEPTH_BUFFER_BIT,V.NEAREST);ve.bindFramebuffer(V.READ_FRAMEBUFFER,null),ve.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||We.has(T)){let xt=We.get(T),en=We.get(B);ve.bindFramebuffer(V.READ_FRAMEBUFFER,D),ve.bindFramebuffer(V.DRAW_FRAMEBUFFER,k);for(let Bn=0;Bn<Re;Bn++)ri?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xt.__webglTexture,J,ut+Bn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xt.__webglTexture,J),Xi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,en.__webglTexture,ye,rt+Bn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,en.__webglTexture,ye),J!==0?V.blitFramebuffer(Ae,Ke,Ae+Ne,Ke+Me,Be,ot,Be+Ne,ot+Me,V.COLOR_BUFFER_BIT,V.NEAREST):Xi?V.copyTexSubImage3D(Fe,ye,Be,ot,rt+Bn,Ae,Ke,Ne,Me):V.copyTexSubImage2D(Fe,ye,Be,ot,Ae,Ke,Ne,Me);ve.bindFramebuffer(V.READ_FRAMEBUFFER,null),ve.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Xi?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(Fe,ye,Be,ot,rt,Ne,Me,Re,At,rn,Et.data):B.isCompressedArrayTexture?V.compressedTexSubImage3D(Fe,ye,Be,ot,rt,Et.width,Et.height,Re,At,Et.data):V.texSubImage3D(Fe,ye,Be,ot,rt,Ne,Me,Re,At,rn,Et):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ye,Be,ot,Ne,Me,At,rn,Et.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ye,Be,ot,Et.width,Et.height,At,Et.data):V.texSubImage2D(V.TEXTURE_2D,ye,Be,ot,Ne,Me,At,rn,Et);ve.pixelStorei(V.UNPACK_ROW_LENGTH,cn),ve.pixelStorei(V.UNPACK_IMAGE_HEIGHT,lt),ve.pixelStorei(V.UNPACK_SKIP_PIXELS,Ti),ve.pixelStorei(V.UNPACK_SKIP_ROWS,pn),ve.pixelStorei(V.UNPACK_SKIP_IMAGES,pr),ye===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&V.generateMipmap(Fe),ve.unbindTexture()},this.initRenderTarget=function(T){We.get(T).__webglFramebuffer===void 0&&je.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?je.setTextureCube(T,0):T.isData3DTexture?je.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?je.setTexture2DArray(T,0):je.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){H=0,O=0,W=null,ve.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Sh=Math.PI/180,D_=.0693,N_=Math.tan(13*Sh),F_=[4,0,8,2,6,1,7,3,5],U_=[{h:0,sun:[-50,.1],moon:[13.4,-.15],moonE:.45,gain:9,sat:.8,tint:10469631,cover:.1,thick:.4,haze:.8,chop:.62,stars:1,sea:133650,key:12177663,keyI:.5,fill:6262752,fillI:.55,zenith:1716060,glow:8365280,glowI:.3,rim:11126527,rimI:1.1},{h:3.5,sun:[-26,-.2],moon:[5,.05],moonE:.27,gain:9,sat:.9,tint:10469631,cover:.22,thick:.6,haze:1.6,chop:.55,stars:.9,sea:133650,key:11848959,keyI:.42,fill:5799888,fillI:.5,zenith:1451596,glow:7311568,glowI:.28,rim:10468607,rimI:.8},{h:5.1,sun:[-4.6,-.2],moon:[-6,.12],moonE:0,gain:110,sat:.7,tint:9416959,cover:.42,thick:.6,haze:2.4,chop:.5,stars:.35,sea:266008,key:13226751,keyI:.52,fill:7309007,fillI:.55,zenith:2504812,glow:13668256,glowI:.45,rim:14723256,rimI:.9},{h:6,sun:[1.7,-.182],moon:[-14,.12],moonE:0,gain:3.6,sat:.72,tint:16768998,cover:.44,thick:.7,haze:3.4,chop:.45,stars:.02,sea:463900,key:16767436,keyI:.66,fill:9347288,fillI:.6,zenith:3885688,glow:16754820,glowI:.75,rim:16757900,rimI:1.7},{h:7.2,sun:[8,-.21],moon:[-20,.1],moonE:0,gain:1.7,sat:.7,tint:16772829,cover:.42,thick:.75,haze:2.4,chop:.55,stars:0,sea:530463,key:16770770,keyI:.8,fill:10138844,fillI:.6,zenith:4216956,glow:16765092,glowI:.72,rim:16765606,rimI:1.5},{h:9,sun:[27,-.12],moon:[-30,0],moonE:0,gain:2,sat:.58,tint:14086399,cover:.46,thick:.9,haze:1.5,chop:.8,stars:0,sea:399906,key:16774374,keyI:.95,fill:11128044,fillI:.68,zenith:4220030,glow:14216436,glowI:.62,rim:15135487,rimI:.9},{h:12,sun:[56,.05],moon:[-40,0],moonE:0,gain:1.7,sat:.36,tint:12904170,cover:.62,thick:1.5,haze:1.6,chop:1.05,stars:0,sea:268574,key:16055295,keyI:1,fill:10274514,fillI:.7,zenith:3561055,glow:13624550,glowI:.6,rim:14217460,rimI:.75},{h:15,sun:[31,-.1],moon:[-30,0],moonE:0,gain:1.9,sat:.55,tint:15920344,cover:.52,thick:1.1,haze:1.9,chop:.95,stars:0,sea:465181,key:16773336,keyI:.95,fill:10468556,fillI:.62,zenith:4348010,glow:16047284,glowI:.68,rim:16770748,rimI:1.1},{h:17,sun:[8.2,-.2],moon:[-16,-.1],moonE:0,gain:1.5,sat:.8,tint:16769728,cover:.44,thick:.9,haze:2.4,chop:.8,stars:0,sea:661274,key:16768168,keyI:.84,fill:9348292,fillI:.55,zenith:4214894,glow:16758888,glowI:.95,rim:16760432,rimI:2},{h:17.6,sun:[4.2,-.19],moon:[-12,-.1],moonE:0,gain:1.8,sat:.85,tint:16768180,cover:.45,thick:.9,haze:2.7,chop:.75,stars:0,sea:660760,key:16764820,keyI:.78,fill:8425656,fillI:.5,zenith:3818600,glow:16751176,glowI:1.05,rim:16754256,rimI:2.3},{h:18.4,sun:[-.6,-.178],moon:[-6,-.1],moonE:0,gain:6,sat:.9,tint:16768208,cover:.48,thick:.8,haze:2.6,chop:.7,stars:0,sea:528922,key:16762032,keyI:.62,fill:7636160,fillI:.5,zenith:3160170,glow:16742992,glowI:.85,rim:16749672,rimI:1.6},{h:19.5,sun:[-4.4,-.17],moon:[-3,-.12],moonE:0,gain:230,sat:.85,tint:8365823,cover:.26,thick:.65,haze:2,chop:.65,stars:.22,sea:266268,key:12374015,keyI:.54,fill:6063832,fillI:.58,zenith:2111596,glow:12618384,glowI:.45,rim:10138864,rimI:.9},{h:20.6,sun:[-8,-.1],moon:[3.5,-.19],moonE:.36,gain:60,sat:.9,tint:11060479,cover:.42,thick:.7,haze:1.8,chop:.7,stars:.75,sea:199702,key:11585791,keyI:.48,fill:5538008,fillI:.55,zenith:1716320,glow:8034e3,glowI:.34,rim:10797311,rimI:1},{h:22,sun:[-24,0],moon:[8.2,-.185],moonE:.54,gain:9,sat:.72,tint:11061503,cover:.52,thick:.9,haze:1.8,chop:.8,stars:.8,sea:133907,key:12375295,keyI:.52,fill:6065372,fillI:.55,zenith:1584728,glow:8825056,glowI:.36,rim:11849983,rimI:1.3}],wh={},Rl=0,Mh=U_.map(i=>Object.entries(i).flatMap(([e,t])=>{let n=/^(tint|sea|key|fill|zenith|glow|rim)$/.test(e)?new Ce(t).toArray():e==="gain"?[Math.log(t)]:[t].flat();return wh[e]||(wh[e]=[Rl,n.length],Rl+=n.length),n}));function O_(i,e){let t=Mh.length,n=f=>Mh[(f%t+t)%t][0]+24*Math.floor(f/t),s=f=>Mh[(f%t+t)%t],r=t-1;for(;r>0&&n(r)>i;)r--;let a=n(r+1)-n(r),o=(i-n(r))/a,c=n(r)-n(r-1),l=n(r+2)-n(r+1),u=o*o,d=u*o;for(let f=1;f<Rl;f++){let m=s(r)[f],g=s(r+1)[f],y=(g-m)/a,x=(m-s(r-1)[f])/c,p=(s(r+2)[f]-g)/l,v=x*y<=0?0:2*x*y/(x+y),S=y*p<=0?0:2*y*p/(y+p);e[f]=m*(2*d-3*u+1)+a*v*(d-2*u+o)+g*(3*u-2*d)+a*S*(d-u)}}var k_="varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",go=`
  const float SKY_A = .76, SKY_K = .35;
  vec2 skyUv(vec3 d){ return vec2(.5 + atan(d.x, -d.z) / (2. * SKY_A), 1. - exp(-asin(clamp(d.y, 0., 1.)) / SKY_K)); }
  vec3 skyDir(vec2 uv){ float a = (uv.x - .5) * 2. * SKY_A, e = -SKY_K * log(max(1. - uv.y, 1e-4)); return vec3(sin(a) * cos(e), sin(e), -cos(a) * cos(e)); }
  float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }`,aa=`
  const float RG = 6360., RT = 6460.;
  const vec3 BR = vec3(5.802, 13.558, 33.1) * 1e-3, BO = vec3(.650, 1.881, .085) * 1e-3; const float BM = 4.0e-3, BA = 4.4e-4;
  void medium(float alt, float haze, out vec3 sR, out float sM, out vec3 ext){
    float m = haze * exp(-alt / 1.2); sR = BR * exp(-alt / 8.); sM = BM * m; ext = sR + sM + BA * m + BO * max(0., 1. - abs(alt - 25.) / 15.); }
  float shell(float r, float mu, float R){ return -r * mu + sqrt(max(0., r * r * (mu * mu - 1.) + R * R)); }
  bool ground(float r, float mu){ return mu < 0. && r * r * (mu * mu - 1.) + RG * RG > 0.; }
  const float HT = 1132.2;
  vec2 airUv(float r, float mu){ float rho = sqrt(max(0., r * r - RG * RG)), d = shell(r, mu, RT), a = RT - r; return vec2((d - a) / max(rho + HT - a, 1e-3), rho / HT); }
  // Light that reaches a point. The disc is soft at the horizon, so nothing switches off at once.
  vec3 sunAt(sampler2D t, float r, float mu){ float dip = -sqrt(max(0., 1. - RG * RG / (r * r))); return textureLod(t, airUv(r, max(mu, dip)), 0.).rgb * smoothstep(dip - .012, dip + .008, mu); }`,B_=`varying vec2 vUv; ${aa}
  void main(){
    vec2 q = (vUv * vec2(256., 64.) - .5) / vec2(255., 63.); float rho = HT * q.y, r = sqrt(rho * rho + RG * RG), a = RT - r, d = a + q.x * (rho + HT - a);
    float mu = d < 1e-3 ? 1. : clamp((HT * HT - rho * rho - d * d) / (2. * r * d), -1., 1.); vec3 od = vec3(0.), sR, ext; float sM;
    for (int i = 0; i < 40; i++) { float t = (float(i) + .5) / 40. * d, h = sqrt(r * r + t * t + 2. * r * mu * t) - RG; medium(h, 1.6, sR, sM, ext); od += ext * d / 40.; }
    gl_FragColor = vec4(exp(-od), 1.); }`,z_=`varying vec2 vUv; uniform sampler2D tAir; ${aa}
  void main(){
    vec2 q = (vUv * 32. - .5) / 31.; float mus = q.x * 2. - 1., r = RG + .01 + q.y * (RT - RG - .02); vec3 sun = vec3(sqrt(1. - mus * mus), mus, 0.), L = vec3(0.), F = vec3(0.);
    for (int j = 0; j < 64; j++) {
      float ct = 1. - (float(j / 8) + .5) / 4., ph = (float(j % 8) + .5) * .785398; vec3 d = vec3(sqrt(1. - ct * ct) * vec2(cos(ph), sin(ph)), ct).xzy;
      bool g = ground(r, d.y); float len = g ? -r * d.y - sqrt(r * r * (d.y * d.y - 1.) + RG * RG) : shell(r, d.y, RT), dt = len / 20.; vec3 T = vec3(1.);
      for (int i = 0; i < 20; i++) {
        vec3 p = vec3(0., r, 0.) + d * (float(i) + .5) * dt, sR, ext; float sM, rr = length(p); medium(rr - RG, 1.6, sR, sM, ext);
        vec3 a = exp(-ext * dt), s = sR + sM, k = (1. - a) / ext; L += T * s * sunAt(tAir, rr, dot(p, sun) / rr) * k / 12.566; F += T * s * k; T *= a; }
      if (g) { vec3 p = vec3(0., r, 0.) + d * len; L += T * sunAt(tAir, RG + .01, dot(p, sun) / RG) * max(0., dot(p, sun) / RG) * .06 / 3.1416; }
    }
    gl_FragColor = vec4(L / 64. / (1. - F / 64.), 1.); }`,H_=`varying vec2 vUv; uniform sampler2D tAir, tBounce; uniform vec3 uSun, uMoon; uniform float uMoonE, uHaze; ${aa} ${go}
  vec3 light(vec3 p, vec3 d, vec3 l, vec3 sR, float sM){
    float r = length(p), mu = dot(p, l) / r, c = dot(d, l), g = .78;
    float pR = .0596831 * (1. + c * c), pM = .1193662 * (1. - g * g) * (1. + c * c) / ((2. + g * g) * pow(1. + g * g - 2. * g * c, 1.5));
    return sunAt(tAir, r, mu) * (sR * pR + sM * pM) + texture2D(tBounce, vec2(mu * .5 + .5, (r - RG) / (RT - RG))).rgb * (sR + sM); }
  void main(){
    vec3 d = skyDir((vUv * vec2(128., 64.) - .5) / vec2(127., 63.4)), o = vec3(0., RG + .05, 0.), L = vec3(0.), T = vec3(1.); float len = shell(o.y, d.y, RT), was = 0.;
    for (int i = 0; i < 36; i++) {
      float t = pow((float(i) + 1.) / 36., 2.) * len, dt = t - was; vec3 p = o + d * (was + dt * .5), sR, ext; float sM; was = t; medium(length(p) - RG, uHaze, sR, sM, ext);
      vec3 s = light(p, d, uSun, sR, sM) + uMoonE * vec3(.62, .80, 1.12) * light(p, d, uMoon, sR, sM), a = exp(-ext * dt); L += T * s * (1. - a) / ext; T *= a; }
    gl_FragColor = vec4(L, 1.); }`,G_=`varying vec2 vUv; uniform float uSlice;
  vec3 h33(vec3 p){ uvec3 q = uvec3(ivec3(p)) * uvec3(1597334673u, 3812015801u, 2798796415u); q = (q.x ^ q.y ^ q.z) * uvec3(1597334673u, 3812015801u, 2798796415u); return vec3(q) / 4294967295.; }
  float worley(vec3 p, float f){ p *= f; vec3 i = floor(p), w = fract(p); float m = 1e4; for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) for (int z = -1; z < 2; z++) { vec3 o = vec3(x, y, z), r = o - w + h33(mod(i + o, f)); m = min(m, dot(r, r)); } return 1. - sqrt(m); }
  float perlin(vec3 p, float f){ p *= f; vec3 i = floor(p), w = fract(p), u = w * w * w * (w * (w * 6. - 15.) + 10.); float g[8];
    for (int k = 0; k < 8; k++) { vec3 o = vec3(k & 1, (k >> 1) & 1, k >> 2); g[k] = dot(h33(mod(i + o, f)) * 2. - 1., w - o); }
    return mix(mix(mix(g[0], g[1], u.x), mix(g[2], g[3], u.x), u.y), mix(mix(g[4], g[5], u.x), mix(g[6], g[7], u.x), u.y), u.z); }
  float pfbm(vec3 p, float f){ float s = 0., a = 1.; for (int i = 0; i < 5; i++) { s += a * perlin(p, f); f *= 2.; a *= .52; } return s; }
  float wfbm(vec3 p, float f){ return worley(p, f) * .625 + worley(p, f * 2.) * .25 + worley(p, f * 4.) * .125; }
  void main(){ vec3 p = vec3(vUv, uSlice); float a = clamp(pfbm(p, 4.) * .85 + .5, 0., 1.), w = wfbm(p, 4.);
    gl_FragColor = vec4(clamp((a - (w - 1.)) / (2. - w), 0., 1.), wfbm(p, 8.), clamp(pfbm(p + .37, 3.) * .9 + .5, 0., 1.), wfbm(p, 16.)); }`,V_=`varying vec2 vUv; uniform highp sampler3D tNoise; uniform sampler2D tAir, tView;
  uniform vec3 uLamp, uLampE, uTint; uniform vec2 uWind, uWeave, uSkySize; uniform float uCover, uGap, uThick, uGain, uSat, uSeed, uStars; ${aa} ${go}
  const float LOW = 2., HIGH = 4.4; float gCover;
  float alt(vec3 p){ return p.y + dot(p.xz, p.xz) / (2. * RG); }
  float reach(float mu, float h){ return -RG * mu + sqrt(RG * RG * mu * mu + 2. * RG * h); }
  float weather(vec3 p){ return clamp(gCover + (textureLod(tNoise, vec3((p.xz + uWind) / 56., .31), 0.).b - .5) * 1.5, 0., 1.); }
  float density(vec3 p, float lod, float cover, bool fine){
    float h = (alt(p) - LOW) / (HIGH - LOW); if (h < 0. || h > 1.) return 0.; vec3 q = vec3(p.x + uWind.x, p.y, p.z + uWind.y);
    float shape = smoothstep(0., .10, h) * (1. - smoothstep(.25 + .6 * cover, 1., h) );
    float n = textureLod(tNoise, q / 9.3333, lod - 3.2).r, d = (n * shape - (1. - cover)) / max(cover, .05); if (d <= 0.) return 0.;
    if (fine) { vec4 e = textureLod(tNoise, q / 2.8 + vec3(0., h * .2, 0.), lod - 1.5), k = textureLod(tNoise, q / .7, lod + .5); d -= (1. - d) * (.30 * (1. - e.g) + .12 * (1. - e.a) + .10 * (1. - k.g)); }
    return max(d, 0.) * mix(.6, 1.5, h); }
  float hg(float c, float g){ return (1. - g * g) / (12.566 * pow(1. + g * g - 2. * g * c, 1.5)); }
  void main(){
    vec2 at = (floor(gl_FragCoord.xy) * WEAVE + uWeave + .5) / uSkySize; vec3 d = skyDir(at), sky = texture2D(tView, at).rgb, col = vec3(0.); float T = 1., mean = 0., sum = 1e-4, c = dot(d, uLamp); gCover = uCover - 1.1 * uGap * exp(-dot(d - uLamp, d - uLamp) * 70.);   // the sky opens around the sun
    vec3 up = textureLod(tView, vec2(.5, .9), 3.).rgb, side = textureLod(tView, vec2(.5, .12), 4.).rgb;
    vec3 lamp = sunAt(tAir, RG + 5., uLamp.y) * uLampE;
    float t0 = reach(d.y, LOW), t1 = min(reach(d.y, HIGH), t0 + 46.), dt = (t1 - t0) / float(STEPS), t = t0 + dt * fract(ign(gl_FragCoord.xy) + uSeed);
    for (int i = 0; i < STEPS; i++, t += dt) {
      vec3 p = d * t; float lod = log2(t * .0018 * float(VOXELS)), cover = weather(p); if (cover < .02) continue; float s = density(p, lod, cover, true) * uThick; if (s <= .001) continue;
      float tau = 0., l = .22; for (int k = 0; k < 3; k++) { tau += density(p + uLamp * l, lod + float(k), cover, false) * l * 1.25; l *= 2.9; } tau *= uThick * 11.;
      float h = clamp((alt(p) - LOW) / (HIGH - LOW), 0., 1.);
      // Three orders of scattering: each one is weaker, wider and goes deeper.
      float e = exp(-tau) * (hg(c, .82) * .55 + hg(c, .2) * .45) + .42 * exp(-tau * .28) * hg(c, .42) + .16 * exp(-tau * .07) * .0796;
      vec3 S = lamp * e * 9. + mix(side * .55, up, .25 + .75 * h) * (.35 + .65 * h) * 1.05; float a = exp(-s * 14. * dt);
      col += T * (1. - a) * S; mean += T * (1. - a) * t; sum += T * (1. - a); T *= a; if (T < .01) { T = 0.; break; }
    }
    mean /= sum; col /= sum; float air = exp(-mean / 46.); col = mix(sky, col, air);
    // High ice clouds, long and thin.
    float hi = reach(d.y, 9.); vec2 q = (d.xz * hi + uWind * 1.6) * mat2(.86, -.5, .5, .86); float ci = textureLod(tNoise, vec3(q * vec2(.006, .021), .7), 0.).b * .65 + textureLod(tNoise, vec3(q * vec2(.021, .10), .2), 0.).b * .35;
    ci = smoothstep(.47, .86, ci) * exp(-hi / 160.) * .75; sky = mix(sky, lamp * (hg(c, .7) * 3.2 + .10) + up * .9, ci * .55);
    vec3 o = mix(sky, col, 1. - T) * uGain;
    o += uStars * vec3(.0010, .0016, .0030);                                    // airglow
    o = mix(vec3(dot(o, vec3(.2126, .7152, .0722))), o, uSat) * uTint;
    o *= mix(1., .50, smoothstep(.02, .42, d.x)) * mix(1., .72, smoothstep(.10, .32, d.y));   // the side of the text stays quiet
    gl_FragColor = vec4(o, T * (1. - ci * .7)); }`,W_=`varying vec2 vUv; uniform sampler2D tMarch; uniform vec2 uWeave; uniform float uSpread;
  void main(){ if (uSpread > .5) { gl_FragColor = textureLod(tMarch, vUv, 0.); return; } ivec2 p = ivec2(gl_FragCoord.xy), b = p / int(WEAVE); if (ivec2(uWeave) != p - b * int(WEAVE)) discard; gl_FragColor = texelFetch(tMarch, b, 0); }`,q_="uniform sampler2D tSky, tAir; uniform mat4 uUnproject, uCamera; uniform mat3 uSea; uniform vec3 uSun, uMoon, uSunE, uMoonL; uniform float uPresence, uStars, uTurn, uTime, uPixel;",X_=`
  vec4 soft(sampler2D s, vec2 uv, vec2 n){ vec2 p = uv * n - .5, f = fract(p); p -= f; vec2 f2 = f * f, f3 = f2 * f, w0 = (1. - f) * (1. - f) * (1. - f) / 6., w1 = (4. - 6. * f2 + 3. * f3) / 6., w3 = f3 / 6., w2 = 1. - w0 - w1 - w3;
    vec2 a = w0 + w1, b = w2 + w3, x = (p - .5 + w1 / a) / n, y = (p + 1.5 + w3 / b) / n;
    return (textureLod(s, x, 0.) * a.x + textureLod(s, vec2(y.x, x.y), 0.) * b.x) * a.y + (textureLod(s, vec2(x.x, y.y), 0.) * a.x + textureLod(s, y, 0.) * b.x) * b.y; }`,j_={vertexShader:`uniform mat4 uUnproject, uCamera; uniform mat3 uSea; uniform float uSkyline; varying vec3 vRay; varying vec3 vDisc; uniform sampler2D tAir; uniform vec3 uSun, uSunE; ${aa}
    void main(){ vec2 at = vec2(position.x, mix(uSkyline - .004, 1., position.y * .5 + .5)); vec4 v = uUnproject * vec4(at, 1., 1.); vRay = (mat3(uCamera) * v.xyz) * uSea; vDisc = sqrt(sunAt(tAir, RG + .05, uSun.y)) * uSunE; gl_Position = vec4(at, .999999, 1.); }`,fragmentShader:`${q_} uniform highp sampler3D tNoise; varying vec3 vRay, vDisc; ${go} ${X_}
    vec3 h3(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
    vec3 stars(vec3 d, float n, float rare, float size){
      vec3 a = abs(d); vec2 uv = a.y > max(a.x, a.z) ? d.xz / a.y : a.x > a.z ? d.yz / a.x + 7. : d.xy / a.z + 3.; uv *= n; vec2 id = floor(uv), f = fract(uv) - .5; vec3 h = h3(id + n); vec2 o = (h.xy - .5) * .7;
      float m = step(rare, h.z), k = pow((h.z - rare) / (1. - rare), 5.), r = length(f - o) / (n * uPixel * size); float tw = .75 + .25 * sin(uTime * (2. + h.x * 5.) + h.y * 40.);
      return mix(vec3(1., .80, .62), vec3(.70, .84, 1.25), h.x) * m * (.10 + 2.6 * k) * exp(-r * r) * tw; }
    void main(){
      vec3 d = normalize(vRay); vec4 s = soft(tSky, skyUv(d), vec2(textureSize(tSky, 0))); vec3 c = s.rgb; float open = s.a * smoothstep(-.001, .006, d.y);
      float sd = acos(clamp(dot(d, uSun), -1., 1.)), R = .0078, disc = smoothstep(R + uPixel, R - uPixel, sd), mu = sqrt(max(0., 1. - sd * sd / (R * R)));
      c += vDisc * open * (disc * (.45 + .55 * mu) * 26. + .10 * exp(-sd / .020) + .030 * exp(-sd / .07));
      if (uMoonL.b > .001) {
        vec3 x = normalize(cross(uMoon, vec3(0., 1., 0.))), y = cross(x, uMoon); vec2 m = vec2(dot(d, x), dot(d, y)) / .0125; float r2 = dot(m, m), front = step(0., dot(d, uMoon));
        if (r2 < 1.3) { vec3 n = vec3(m, sqrt(max(0., 1. - r2))); float sea = textureLod(tNoise, n * .23 + .12, 1.).b, small = textureLod(tNoise, n * .8 + .4, 0.).g;
          float lit = smoothstep(-.12, .55, dot(n, normalize(vec3(.42, .22, .75)))), face = mix(.34, 1., smoothstep(.34, .60, sea)) * (.62 + .6 * small);
          c += vec3(1., .96, .88) * uMoonL * 3.2 * face * lit * front * open * smoothstep(1., 1. - 2.5 * uPixel / .0125, sqrt(r2)); }
        float g = length(d - uMoon); c += uMoonL * open * (.16 * exp(-g / .012) + .035 * exp(-g / .05)); open *= smoothstep(.95, 1.1, sqrt(r2) + 9. * (1. - front));
      }
      if (uStars > .01) {
        float ca = cos(uTurn), sa = sin(uTurn); vec3 pole = vec3(.36, .80, -.48), e = d * ca + cross(pole, d) * sa + pole * dot(pole, d) * (1. - ca);
        float band = dot(e, normalize(vec3(.75, .42, .5))), milk = exp(-band * band * 34.) * smoothstep(.30, .75, textureLod(tNoise, e * .9 + .5, 0.).b * .6 + textureLod(tNoise, e * 2.7, 0.).b * .4);
        float air = smoothstep(.01, .16, d.y); vec3 st = stars(e, 46., .80, 1.15) + stars(e, 110., .72, .85) * .42; c += uStars * open * air * (st * .55 + milk * vec3(.012, .014, .020)); }
      c += c * (ign(gl_FragCoord.xy) + ign(gl_FragCoord.yx + 47.) - 1.) * .02;
      gl_FragColor = vec4(c * uPresence, 0.); }`},K_=`varying vec2 vUv; uniform vec4 uWave[WAVES];
  void main(){ vec2 s = vec2(0.); float h = 0.; for (int i = 0; i < WAVES; i++) { vec4 w = uWave[i]; float p = dot(vUv, w.xy) * 6.2831853 + w.z; s += w.xy * (w.w * cos(p)); h += w.w * sin(p); } gl_FragColor = vec4(s * 6.2831853, h, dot(s, s) * 39.478); }`,Y_={vertexShader:`uniform mat4 uUnproject, uCamera; uniform mat3 uSea; uniform vec3 uOrigin, uSun, uSunE, uLamp, uMoonL; uniform sampler2D tSwell, tAir, tSky; uniform float uChop, uSkyline; uniform highp sampler3D tNoise; uniform float uTime; varying vec3 vP, vLampL, vAmb, vNear; varying float vGust; ${aa} ${go}
    void main(){
      vec4 v = uUnproject * vec4(position.x, mix(-1.25, uSkyline, position.y), 1., 1.); vec3 d = normalize((mat3(uCamera) * v.xyz) * uSea), c = (uCamera[3].xyz - uOrigin) * uSea;
      float t = min(-c.y / min(d.y, -1e-5), 6000.); vec3 p = c + d * t; p.y = 0.; vP = p; vGust = mix(.35, 1.7, smoothstep(.34, .66, textureLod(tNoise, vec3(p.xz * vec2(.018, .034) + uTime * .0015, .62), 0.).b * .65 + textureLod(tNoise, vec3(p.xz * vec2(.05, .11) - uTime * .002, .13), 0.).b * .35));
      vAmb = textureLod(tSky, vec2(.45, .6), 6.).rgb; vNear = textureLod(tSky, skyUv(vec3(d.x, .012, d.z)), 2.5).rgb;
      p.y = textureLod(tSwell, p.xz / 23., clamp(log2(t * .06), 0., 7.)).b * 23. * uChop * (1. - smoothstep(30., 90., t));
      vLampL = (sqrt(sunAt(tAir, RG + .05, uSun.y)) * uSunE * .15 + uMoonL * .10) * textureLod(tSky, skyUv(uLamp), 3.).a;
      gl_Position = projectionMatrix * viewMatrix * vec4(uOrigin + uSea * p, 1.); gl_Position.z = min(gl_Position.z, gl_Position.w * .99999); }`,fragmentShader:`uniform sampler2D tSky, tSwell, tRipple, tMirror; uniform mat4 uCamera, uMirrorVP; uniform mat3 uSea; uniform vec3 uOrigin, uLamp, uBody; uniform vec4 uCrop, uContact; uniform float uChop, uPresence, uTime, uFog; varying vec3 vP, vLampL, vAmb, vNear; varying float vGust; ${go}
    vec2 mirrorAt(vec3 p){ p.y = -p.y; vec4 q = uMirrorVP * vec4(uOrigin + uSea * p, 1.); return (q.xy / q.w - uCrop.xy) / uCrop.zw * vec2(.5, -.5) + .5; }
    float glint(vec3 l, vec3 v, vec2 s, float var){ vec3 h = l + v; vec2 e = -h.xz / h.y - s; float c = max(dot(normalize(h), v), 0.); return exp(-dot(e, e) / (2. * var)) / (6.2832 * var) * (.02 + .98 * pow(1. - c, 5.)) * .25 / max(v.y, .03); }
    void main(){
      vec3 c = (uCamera[3].xyz - uOrigin) * uSea, d = vP - c; float t = length(d); d /= t; vec3 v = -d;
      vec2 p = vP.xz; float gust = vGust;
      vec4 A = texture2D(tSwell, p / 23.), B = texture2D(tRipple, p * mat2(.80, .60, -.60, .80) / 5.3), C = texture2D(tRipple, p * mat2(.31, -.95, .95, .31) / 1.37 + uTime * .013);
      vec2 b = B.xy * mat2(.80, -.60, .60, .80), k = C.xy * mat2(.31, .95, -.95, .31), s = (A.xy + (b + k * .55) * gust) * uChop;
      float var = (max(A.a - dot(A.xy, A.xy), 0.) + (max(B.a - dot(B.xy, B.xy), 0.) + .3 * max(C.a - dot(C.xy, C.xy), 0.)) * gust * gust) * .5 * uChop * uChop + .00022;
      // Rings where the bracelet meets the water.
      vec2 r = p - uContact.xy, q = abs(r) - uContact.zw; float e = length(max(q, 0.)) + min(max(q.x, q.y), 0.), ring = exp(-max(e, 0.) * 1.25) * smoothstep(-.1, .05, e); vec2 out2 = normalize(max(q, 1e-3) * sign(r));
      s += out2 * ring * (.060 * cos(e * 17. - uTime * 5.2) + .035 * cos(e * 29. - uTime * 7.9 + 1.)) * (.6 + .8 * gust);
      vec3 n = normalize(vec3(-s.x, 1., -s.y)), R = reflect(d, n); float sig = sqrt(var);
      R.y = abs(R.y) + sig * .85; R = normalize(R);
      float cv = max(dot(n, v), 0.) , F = .02 + .98 * pow(1. - min(cv + sig * .35, 1.), 5.) / (1. + 10. * sig);
      vec3 sky = textureLod(tSky, skyUv(R), clamp(log2(1. + sig * 90.), 0., 6.)).rgb;
      float grow = var + .0005;
      vec3 sun = vLampL * min(glint(uLamp, v, s, grow), 24.);
      vec3 col = sky * F + (uBody * 2.2 + vAmb * vec3(.10, .22, .24) * .30) * (1. - F) * (.25 + dot(vAmb, vec3(1.2)));
      // The mirror image is exact for flat water. The waves move the look-up by as much as they move the ray at the depth of the watch.
      vec3 W = uSea * vec3(0., 0., 1.); float z = vP.z * W.z + uOrigin.z, wall = -.35, seen = 0.; vec4 m = vec4(0.);
      vec2 here = mirrorAt(vP);
      if (z > wall - .4 && abs(here.x - .5) < .56) {
        vec3 f = vec3(d.x, -d.y, d.z); vec3 g = vP + f * (max(z - wall, .02) / max(-(uSea * f).z, .05)), w = vP + R * (max(z - wall, .02) / max(-(uSea * R).z, .05)); vec2 uv = here + mirrorAt(w) - mirrorAt(g);
        vec2 px = fwidth(uv) * vec2(textureSize(tMirror, 0)); float far = length(w - vP), lod = clamp(max(log2(1. + sig * far * 26.), log2(max(px.x, px.y) + .01)), 0., 5.); vec2 st = vec2(0., .010 + sig * far * .10);
        m = textureLod(tMirror, uv, lod) * .5 + (textureLod(tMirror, uv + st, lod + .5) + textureLod(tMirror, uv - st, lod + .5)) * .25; m.a = min(m.a, 1.); m *= smoothstep(wall - .4, wall, z); }   // the additive crystal pushes alpha past 1
      col = mix(col, m.rgb / max(m.a, .001) * (F * .92 + .03) + uBody * .4 * uPresence, m.a) + sun * smoothstep(.7, 0., m.a) * .9;
      float fog = 1. - exp(-t * uFog); col = mix(col, vNear, fog); col *= mix(1., .62, smoothstep(.02, .42, d.x));
      vec3 keep = m.rgb * (F * .92 + .03); col = mix(keep, col, uPresence);
      float sub = clamp((-d.y) * max(z - wall, 0.) , 0., 9.);
      col += col * (ign(gl_FragCoord.xy) + ign(gl_FragCoord.yx + 47.) - 1.) * .02;
      gl_FragColor = vec4(col, (1. - F) * .55 * exp(-sub * 6.) * exp(-max(e, 0.) * 9.)); }`},J_=`varying vec3 vD; uniform int uSet;
  float box(vec3 d, vec3 p, float w, float h, float soft){ vec3 n = normalize(p), x = normalize(cross(vec3(0., 1., 0.), -n)), y = cross(-n, x); float k = dot(d, n); if (k <= 0.) return 0.; vec3 q = d * (length(p) / k) - p; vec2 u = vec2(dot(q, x) / w, dot(q, y) / h) + .5, e = smoothstep(vec2(0.), vec2(soft), u) * smoothstep(vec2(0.), vec2(soft), 1. - u); return e.x * e.y * (.55 + .45 * u.y); }
  float h1(vec3 p){ p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h1(i), h1(i + vec3(1,0,0)), f.x), mix(h1(i + vec3(0,1,0)), h1(i + vec3(1,1,0)), f.x), f.y), mix(mix(h1(i + vec3(0,0,1)), h1(i + vec3(1,0,1)), f.x), mix(h1(i + vec3(0,1,1)), h1(i + vec3(1,1,1)), f.x), f.y), f.z); }
  void main(){ vec3 d = normalize(vD), c;
    if (uSet == 0) c = vec3(box(d, vec3(-7., 11., 9.), 13., 8., .10) * 9., box(d, vec3(13., 3., 5.), 2.2, 15., .14) * 11. + box(d, vec3(4., 5., 16.), 5., 1.1, .4) * 5., box(d, vec3(-14., -1., 3.), 3.2, 13., .14) * 5.);
    else if (uSet == 1) c = vec3(box(d, vec3(0., 15., 1.), 12., 7., .14) * 6., box(d, vec3(2., -13., 7.), 15., 5., .4) * 4.2 + box(d, vec3(0., -6.5, 16.), 15., 5., .5) * 2.4, box(d, vec3(0., 6., -14.), 18., 5., .35) * 5.5 + box(d, vec3(9., -6., -9.), 3., 9., .35) * 4. + (box(d, vec3(12., 1., -7.), 5., 13., .4) + box(d, vec3(-12., 2., -7.), 5., 13., .4)) * 7. + box(d, vec3(0., -7., -11.), 26., 8., .5) * 3.6); // the last three draw the sides of the case
    else { float cloud = vn(d * vec3(2.2, 4.5, 2.2)) * .6 + vn(d * vec3(5., 11., 5.)) * .4, up = smoothstep(-.02, .02, d.y);
      c = vec3(up * mix(.55, 1.35, cloud) * smoothstep(-.1, .9, d.y) + .06, up * exp(-max(d.y, 0.) * 7.) * mix(.6, 1.2, cloud) + (1. - up) * .10 * exp(d.y * 5.), exp(-acos(clamp(dot(d, normalize(vec3(-.42, .10, -.9))), -1., 1.)) * 3.2) * (.12 + .88 * up)); }
    gl_FragColor = vec4(c, 1.); }`,Z_=`varying vec2 vUv; uniform samplerCube tLayer0, tLayer1, tLayer2; uniform int uFace; uniform vec3 uLod, uLayer[9];
  void main(){ vec2 s = vUv * 2. - 1.; vec3 d = uFace == 0 ? vec3(1., -s.y, -s.x) : uFace == 1 ? vec3(-1., -s.y, s.x) : uFace == 2 ? vec3(s.x, 1., s.y) : uFace == 3 ? vec3(s.x, -1., -s.y) : uFace == 4 ? vec3(s.x, -s.y, 1.) : vec3(-s.x, -s.y, -1.);
    vec3 a = textureLod(tLayer0, d, uLod.x).rgb, b = textureLod(tLayer1, d, uLod.y).rgb, c = textureLod(tLayer2, d, uLod.z).rgb;
    gl_FragColor = vec4(uLayer[0] * a.r + uLayer[1] * a.g + uLayer[2] * a.b + uLayer[3] * b.r + uLayer[4] * b.g + uLayer[5] * b.b + uLayer[6] * c.r + uLayer[7] * c.g + uLayer[8] * c.b, 1.); }`;function Pp({renderer:i,scene:e,camera:t,mobile:n}){let s=oe=>({value:oe}),r=()=>new G,a=()=>new Ce,o=Fn,c=qt,l=Vn,u=(oe,Ye,Tt)=>new _n(oe,Ye,{type:o,depthBuffer:!1,magFilter:c,minFilter:c,...Tt}),d=u(256,64),f=u(32,32),m=u(128,64,{generateMipmaps:!0,minFilter:l}),g=3,y=u(n?768:1536,n?288:576,{generateMipmaps:!0,minFilter:l}),x=u(y.width/g,y.height/g),p=n?64:128,v=new Ca(p,p,p,{depthBuffer:!1,magFilter:c,minFilter:l,wrapS:vn,wrapT:vn});v.texture.wrapR=vn;let S=()=>u(n?128:256,n?128:256,{generateMipmaps:!0,minFilter:l,wrapS:vn,wrapT:vn,anisotropy:n?2:4}),M=S(),A=S(),b=u(n?512:896,n?224:384,{depthBuffer:!0,samples:n?0:2,generateMipmaps:!0,minFilter:l}),h={tAir:s(d.texture),tBounce:s(f.texture),tView:s(m.texture),tSky:s(y.texture),tMarch:s(x.texture),uSkySize:s(new Le(y.width,y.height)),uWeave:s(new Le),uSpread:s(0),tNoise:s(v.texture),tSwell:s(M.texture),tRipple:s(A.texture),tMirror:s(b.texture),uSun:s(r()),uMoon:s(r()),uLamp:s(r()),uLampE:s(r()),uSunE:s(r()),uMoonL:s(r()),uTint:s(a()),uBody:s(a()),uWind:s(new Le),uMoonE:s(0),uHaze:s(1),uCover:s(0),uGap:s(0),uThick:s(0),uGain:s(1),uSat:s(1),uSeed:s(0),uStars:s(0),uTurn:s(0),uTime:s(0),uPixel:s(.001),uPresence:s(1),uChop:s(1),uFog:s(0),uSlice:s(0),uUnproject:s(t.projectionMatrixInverse),uCamera:s(t.matrixWorld),uSea:s(new $e),uOrigin:s(r()),uSkyline:s(-.3),uMirrorVP:s(new Xe),uCrop:s(new ct(0,0,1,1)),uContact:s(new ct(0,0,1,.2)),uWave:s(null),uSet:s(0),uFace:s(0),uLod:s(r()),uLayer:s(Array.from({length:9},r))},_=new Pt;_.setAttribute("position",new Mt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let C=(oe,Ye)=>new jt({uniforms:h,vertexShader:k_,fragmentShader:oe,depthTest:!1,depthWrite:!1,blending:fs,...Ye}),R=new st(_),U=new Zs;R.frustumCulled=!1;let z=(oe,Ye,Tt=0,it=0)=>{R.material=oe,i.setRenderTarget(Ye,Tt,it),i.render(R,U)},E={rt:i.getRenderTarget(),clear:i.autoClear};i.autoClear=!1;let D=[C(G_),C(B_),C(z_)];for(let oe=0;oe<p;oe++)h.uSlice.value=(oe+.5)/p,v.texture.generateMipmaps=oe===p-1,z(D[0],v,oe);z(D[1],d),z(D[2],f),D.forEach(oe=>oe.dispose());let k=new ia(i),H=new ss,O=n?256:512,W=new st(new Hn(2,2,2),new jt({uniforms:h,side:wn,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:J_}));H.add(W),i.autoClear=!0;let L=[O,O,256].map((oe,Ye)=>(h.uSet.value=Ye,k.fromScene(H,0,.1,10,{size:oe}))),N=k.fromScene(H,0,.1,10,{size:O});k.dispose(),W.material.dispose(),W.geometry.dispose(),i.autoClear=!1,L.forEach((oe,Ye)=>{h["tLayer"+Ye]=s(oe.texture)});let X={view:C(H_),mix:C(Z_),waves:C(K_,{defines:{WAVES:n?32:64}}),clouds:C(V_,{defines:{STEPS:n?16:26,VOXELS:p,WEAVE:"3."}}),weave:C(W_,{defines:{WEAVE:"3."},blending:tr,blendSrc:Nc,blendDst:Fc})};t.layers.enable(1);let Q=new st(_,new jt({uniforms:h,...j_,depthWrite:!1}));Q.renderOrder=10;let de=n?40:80,q=n?28:40,Z=new Dn(2.1,1,de,q);Z.translate(0,.5,0);let ie=new st(Z,new jt({uniforms:h,...Y_,transparent:!0,side:nn,blending:tr,blendSrc:ps,blendDst:Ja,blendSrcAlpha:ps,blendDstAlpha:ps}));ie.renderOrder=-8;for(let oe of[Q,ie])oe.frustumCulled=!1,oe.layers.set(1),e.add(oe);let me=7,ae=()=>(me=me*16807%2147483647)/2147483647;function fe(oe,Ye,Tt,it,Dt){let Je=[];for(;Je.length<X.waves.defines.WAVES;){let Wt=(Je.length+ae())/X.waves.defines.WAVES,vt=oe*(Ye/oe)**Wt,hn=1.95+(ae()+ae()+ae()-1.5)*Dt,dn=Math.round(vt*Math.cos(hn)),On=Math.round(vt*Math.sin(hn));if(!dn&&!On)continue;let Nt=Math.hypot(dn,On);Je.push({v:new ct(dn,On,0,Tt/(Nt*Math.PI*2*Math.sqrt(X.waves.defines.WAVES/2))),w:Math.sqrt(3.2*Nt*Math.PI*2/it),p:ae()*6.283})}return{list:Je,v:Je.map(Wt=>Wt.v)}}let Ue=fe(1.6,n?14:22,.05,23,1.5),he=fe(3,n?26:46,.052,5.3,2.4),Oe=(oe,Ye,Tt)=>{for(let it of oe.list)it.v.z=it.p-it.w*Tt%6.2831853;h.uWave.value=oe.v,z(X.waves,Ye)},ke=new Float32Array(Rl),be=(oe,Ye=0)=>ke[wh[oe][0]+Ye],tt=(oe,Ye)=>Ye.setRGB(be(oe),be(oe,1),be(oe,2)),qe=-1,St=12,gt=0,pt=0,Qe=!0,$t=1,Vt={dir:r().set(-3.4,5.2,8).normalize(),color:a(),intensity:1,rimDir:r().set(-.75,.35,-.55).normalize(),rimColor:a(),rimIntensity:1,night:0},Qt={ndc:r(),visible:0,color:a()},V=r(),sn=a(),yt=a(),wt=a(),ve=a(),It=a(),We=new Ce(1,1,1),je=(oe,Ye,Tt)=>{let it=Tt*Math.min(1,gt/1.6),Dt=Math.cos(Ye*Sh);return oe.set(Dt*it/Math.hypot(1,it),Math.sin(Ye*Sh),-Dt/Math.hypot(1,it))},I=0,w=!1;function j(oe,Ye){let Tt=Math.log2(O)-3;for(let it=0;it<=Tt;it++){N.viewport.set(0,0,O>>it,O>>it),h.uLod.value.set(it,it,it/Tt*5);for(let Dt=oe;Dt<Ye;Dt++)h.uFace.value=Dt,z(X.mix,N,Dt,it)}}function te(oe){O_(qe,ke);let Ye=be("sun"),Tt=di.smoothstep(-Ye,4,14),it=Math.exp(be("gain"));je(h.uSun.value,Ye,be("sun",1)),je(h.uMoon.value,be("moon"),be("moon",1));let Dt=Ye>-4.5;h.uLamp.value.copy(Dt?h.uSun.value:h.uMoon.value);let Je=Dt?di.smoothstep(Ye,-4.4,-1):be("moonE")/it;h.uLampE.value.set(1,Dt?1:1.25,Dt?1:1.6).multiplyScalar(Je),h.uGap.value=Dt?Je:Math.min(1,be("moonE")/.3),h.uSunE.value.setScalar(it),h.uMoonE.value=be("moonE")/it,h.uMoonL.value.set(.72,.88,1.1).multiplyScalar(be("moonE")*di.smoothstep(be("moon"),-1,2)),h.uGain.value=it,h.uSat.value=be("sat"),tt("tint",h.uTint.value),h.uCover.value=be("cover"),h.uThick.value=be("thick"),h.uHaze.value=be("haze"),h.uChop.value=be("chop"),h.uStars.value=be("stars"),tt("sea",h.uBody.value),h.uTurn.value=qe/24*Math.PI*2,h.uFog.value=.0011*be("haze"),z(X.view,m),tt("key",sn),tt("fill",yt),tt("zenith",wt),tt("glow",ve),tt("rim",It);let un=h.uLayer.value,Wt=(On,Nt,kn)=>un[On].set(Nt.r,Nt.g,Nt.b).multiplyScalar(kn),vt=be("keyI"),hn=be("fillI"),dn=be("glowI");Wt(0,sn,vt),Wt(1,xe(sn,.5),vt*.92),Wt(2,yt,hn),Wt(3,xe(sn,.35),vt*.8),Wt(4,yt,hn*.8),Wt(5,ve,dn),Wt(6,wt,1.1),Wt(7,ve,dn*1.5),Wt(8,It,be("rimI")*1.5),j(oe?0:I,oe?6:I+3),I=3-I,w=!oe,Vt.color.copy(sn),Vt.intensity=.35+3*vt,Vt.rimColor.copy(It),Vt.rimIntensity=be("rimI"),Vt.night=Tt,Vt.dir.set(-3.4+1.6*Math.sin(qe/12*Math.PI),5.2-.9*Math.cos(qe/12*Math.PI),8).normalize(),Qt.color.copy(It)}let ce=a(),xe=(oe,Ye)=>ce.copy(oe).lerp(We,Ye),pe=new Jt,se=new Xe,re=new Xe().makeScale(1,-1,1),_e=new Xe,Se=new Yn,F=new ct,ne=new ct,le=r();pe.matrixAutoUpdate=pe.matrixWorldAutoUpdate=!1;let ge=new Ce(0),we=a();function Te(){let oe=le,Ye=h.uOrigin.value,Tt=2*oe.dot(Ye),it=h.uCrop.value;se.set(1-2*oe.x*oe.x,-2*oe.x*oe.y,-2*oe.x*oe.z,Tt*oe.x,-2*oe.x*oe.y,1-2*oe.y*oe.y,-2*oe.y*oe.z,Tt*oe.y,-2*oe.x*oe.z,-2*oe.y*oe.z,1-2*oe.z*oe.z,Tt*oe.z,0,0,0,1),h.uMirrorVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let Dt=V.set(-3.3,He,1).project(t).x,Je=V.set(3.3,He,1).project(t).x,un=V.set(0,He,-.9).project(t).y+.03,Wt=Math.min(-1.5,un-.5);it.set((Dt+Je)/2,(Wt+un)/2,(Je-Dt)/2,(un-Wt)/2),_e.set(1/it.z,0,0,-it.x/it.z,0,-1/it.w,0,it.y/it.w,0,0,1,0,0,0,0,1),pe.projectionMatrix.multiplyMatrices(_e,t.projectionMatrix).multiply(re),pe.matrixWorld.multiplyMatrices(se,t.matrixWorld).multiply(re),pe.matrixWorldInverse.copy(pe.matrixWorld).invert(),Se.setFromNormalAndCoplanarPoint(oe,Ye).applyMatrix4(pe.matrixWorldInverse),F.set(Se.normal.x,Se.normal.y,Se.normal.z,Se.constant-.012),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),ne.set(Math.sign(F.x),Math.sign(F.y),1,1).applyMatrix4(pe.projectionMatrixInverse),F.multiplyScalar(2/F.dot(ne));let vt=pe.projectionMatrix.elements;vt[2]=F.x,vt[6]=F.y,vt[10]=F.z+1,vt[14]=F.w,pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert();let hn=i.shadowMap.autoUpdate,dn=i.getClearAlpha();i.getClearColor(we),i.shadowMap.autoUpdate=!1,i.setClearColor(ge,0),i.setRenderTarget(b),i.clear(),i.render(e,pe),i.setClearColor(we,dn),i.shadowMap.autoUpdate=hn}let He=-2.45,ue=null,Ge=r();function Ie(){le.set(0,1,-D_).normalize();let oe=h.uOrigin.value.set(0,He,0);if(h.uSea.value.set(1,0,0,0,le.y,-le.z,0,le.z,le.y),V.set(0,le.z,-le.y).multiplyScalar(1e4).add(t.position).project(t),h.uSkyline.value=V.y,h.uPixel.value=2*N_/i.getDrawingBufferSize(Ee).y,ue??=e.getObjectByName("watch"),!ue)return;Ge.set(0,-1,0).transformDirection(ue.matrixWorld);let Ye=ue.localToWorld(V.set(0,0,-.45)),Tt=(He-Ye.y)/Math.min(Ge.y,-.2);h.uContact.value.set(Ye.x+Ge.x*Tt,Ye.z+Ge.z*Tt,1,.18)}let Ee=new Le,et=-9;function Lt(oe,Ye){let Tt=i.getRenderTarget(),it=i.autoClear;i.autoClear=!1;let Dt=t.aspect,Je=Math.abs(St-qe),un=!(Je<=.004)||Dt!==gt,Wt=Je<.02&&Dt===gt&&Ye-et>2;gt=Dt;let vt=Qe||Je>.1;if(un&&(qe=St,et=Ye),Ie(),h.uTime.value=Ye,h.uPresence.value=$t,un?(te(vt),Wt||(pt=0,Qe=vt)):w&&(j(I,I+3),I=3-I,w=!1),$t>.001){h.uWind.value.set(Ye*.006+qe/24*112,Ye*.002);let Nt=pt>3,kn=Math.max(0,pt-4),mi=F_[Math.floor(kn/4)%9],qi=x.height/4,Si=kn%4*qi;h.uWeave.value.set(mi%3,Math.floor(mi/3)),h.uSpread.value=Nt?0:1,h.uSeed.value=Nt?(Math.floor(kn/36)*.61803+mi/9)%1:pt*.61803%1,x.scissorTest=y.scissorTest=Nt,x.scissor.set(0,Si,x.width,qi),y.scissor.set(0,Si*g,y.width,qi*g),X.weave.blendAlpha=Nt?Math.max(1/(3+Math.floor(kn/36)),.12):Qe?1:.6,Qe=!1,pt++,z(X.clouds,x),z(X.weave,y)}Oe(Ue,M,Ye),Oe(he,A,Ye),ie.visible&&Te(),i.setRenderTarget(Tt),i.autoClear=it;let hn=be("sun")>-2?h.uSun.value:h.uMoon.value,dn=hn.y;V.set(hn.x,le.y*hn.y-le.z*hn.z,le.z*hn.y+le.y*hn.z),Qt.ndc.copy(V.multiplyScalar(1e3).add(t.position)).project(t);let On=Math.max(Math.abs(Qt.ndc.x),Math.abs(Qt.ndc.y));Qt.visible=$t*di.smoothstep(dn,-.012,.012)*(1-di.smoothstep(On,1,1.6))*(be("sun")>-2?1:Math.min(1,be("moonE")*3))}return i.setRenderTarget(E.rt),i.autoClear=E.clear,{setHour(oe){St=(oe%24+24)%24},setPresence(oe){$t=oe,Q.visible=ie.visible=oe>.001},light:Vt,environment:N.texture,cube:N.texture,sun:Qt,get waterY(){return He},set waterY(oe){He=oe},beforeRender:Lt}}var $_=1/60,Q_="varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",Ip="float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }",ey=`
  uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThreshold; varying vec2 vUv;
  vec4 at(float x, float y, float w){
    vec3 c = min(max(texture2D(tSrc, vUv + uTexel * vec2(x, y)).rgb, 0.), 900.);
    float l = dot(c, vec3(.2126, .7152, .0722)); w /= 1. + .01 * l;
    return vec4(c * smoothstep(uThreshold * .5, uThreshold * 1.25 + 1e-4, l) * w, w);
  }
  void main(){
    vec4 s = at(0., 0., 4.) + at(-1., -1., 1.) + at(1., -1., 1.) + at(-1., 1., 1.) + at(1., 1., 1.);
    gl_FragColor = vec4(s.rgb / s.a, 1.);
  }`,ty=`
  uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
  vec3 at(float x, float y){ return texture2D(tSrc, vUv + uTexel * vec2(x, y)).rgb; }
  void main(){
    vec3 a = at(-2., 2.), b = at(0., 2.), c = at(2., 2.), d = at(-2., 0.), e = at(0., 0.), f = at(2., 0.), g = at(-2., -2.), h = at(0., -2.), i = at(2., -2.);
    vec3 inner = at(-1., 1.) + at(1., 1.) + at(-1., -1.) + at(1., -1.);
    gl_FragColor = vec4(inner * .125 + e * .125 + (b + d + f + h) * .0625 + (a + c + g + i) * .03125, 1.);
  }`,ny=`
  uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uScale; varying vec2 vUv;
  vec3 at(float x, float y){ return texture2D(tSrc, vUv + uTexel * vec2(x, y)).rgb; }
  void main(){
    vec3 o = at(0., 0.) * 4. + (at(-1., 0.) + at(1., 0.) + at(0., -1.) + at(0., 1.)) * 2. + at(-1., -1.) + at(1., -1.) + at(-1., 1.) + at(1., 1.);
    gl_FragColor = vec4(o * uScale / 16., 1.);
  }`,iy=`
  uniform sampler2D tSrc; uniform vec2 uTexel, uSun; uniform float uAspect; varying vec2 vUv;
  float cover(float x, float y){ return texture2D(tSrc, vUv + uTexel * vec2(x, y)).a; }
  void main(){
    vec2 d = vUv - uSun; d.x *= uAspect; float r2 = dot(d, d);
    float vis = 1. - clamp((cover(-1., -1.) + cover(1., -1.) + cover(-1., 1.) + cover(1., 1.)) * .25, 0., 1.);
    gl_FragColor = vec4(vis * (exp(-r2 * 220.) + .12 * exp(-r2 * 14.)), 0., 0., 1.);
  }`,sy=`
  uniform sampler2D tSrc; uniform vec2 uSun; uniform float uStride, uDecay; varying vec2 vUv;
  ${Ip}
  void main(){
    vec2 ray = (uSun - vUv) * uStride * (.95 / 64.); float j = uStride > 1. ? .5 : ign(gl_FragCoord.xy);
    float sum = 0., total = 0., w = 1.;
    for (int i = 0; i < 8; i++) { sum += texture2D(tSrc, vUv + ray * (float(i) + j - .5)).r * w; total += w; w *= uDecay; }
    gl_FragColor = vec4(sum / total, 0., 0., 1.);
  }`,ry=`
  uniform sampler2D tDiffuse, tBloom, tShafts; uniform vec2 uRes, uVel, uCenter;
  uniform float uPixel, uRetro, uTime, uFlash, uFade, uSplit, uRatio, uZoom, uBloom;
  uniform vec3 uShaftColor, uLift, uGamma, uGain; uniform float uSaturation, uContrast, uVignette, uGrain; varying vec2 vUv;
  float bayer(vec2 p){ ivec2 q = ivec2(mod(p, 4.)); int m[16] = int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5); return (float(m[q.x + q.y * 4]) + .5) / 16. - .5; }
  float hash(vec2 p){ vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  ${Ip}
  void main(){
    vec2 uv = vUv, cell = vec2(max(uPixel, 1.)) / uRes;
    if (uPixel > 1.01) uv = (floor(uv / cell) + .5) * cell;
    vec2 d = uv - .5; float r2 = dot(d, d);
    vec2 o = d * r2 * .006 * uSplit;

    vec2 vel = uVel + (uv - uCenter) * uZoom;
    float speed = length(vel * uRes) / uRatio, smear = smoothstep(1.5, 4., speed);
    vec3 c = vec3(0.);
    if (smear < 1.) c = vec3(texture2D(tDiffuse, uv + o).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - o).b);
    if (smear > 0.) {
      vel *= min(1., 24. / speed);
      vec3 m = vec3(0.); float j = ign(gl_FragCoord.xy);
      for (int i = 0; i < 8; i++) m += texture2D(tDiffuse, uv + vel * ((float(i) + j) / 8. - .5)).rgb;
      c = mix(c, m / 8., smear);
    }
    if (uBloom > 0.) c += texture2D(tBloom, uv).rgb * uBloom;
    if (dot(uShaftColor, vec3(1.)) > 0.) {
      c += uShaftColor * texture2D(tShafts, uv).r;
    }
    c *= 1. - r2 * uVignette * uSplit;
    gl_FragColor = vec4(c, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    vec3 q = gl_FragColor.rgb;

    if (uRetro < 1.) {
      vec3 g = pow(max(q * uGain + uLift * (1. - q), 0.), 1. / uGamma);
      g = clamp(mix(vec3(dot(g, vec3(.2126, .7152, .0722))), g, uSaturation), 0., 1.);
      q = mix(mix(g, g * g * (3. - 2. * g), uContrast - 1.), q, uRetro);
    }

    if (uRetro > 0.) q = mix(q, floor(q * 31. + .5 + bayer(floor(vUv / cell)) * .9) / 31., uRetro);

    // New noise 24 times a second, as film does. It is redrawn, never slid, so it cannot swim.
    float l = clamp(dot(q, vec3(.2126, .7152, .0722)), 0., 1.);
    float n = hash(gl_FragCoord.xy + mod(floor(uTime * 24.), 97.) * vec2(17.31, 41.77));
    q += (n - .5) * uGrain * (.35 + 2.6 * l * (1. - l)) * (1. - uRetro);
    gl_FragColor = vec4(mix(q * uFade, vec3(1.), uFlash), 1.);
  }`;function Lp({renderer:i,mobile:e}){let t=e?5:6,n=e?6:4,s={enabled:!0,strength:.055,radius:.5,threshold:2.2},r={enabled:!1,pos:new Le(.5,.7),strength:.6,color:new Ce(16767400),decay:.965},a={enabled:!e,shift:new Le,zoom:0,center:new Le(.5,.5)},o={lift:new Ce(0,0,0),gamma:new Ce(1,1,1),gain:new Ce(1,1,1),saturation:1,contrast:1,vignette:.75,grain:.022},c=H=>new _n(4,4,{type:Fn,depthBuffer:!1,...H}),l=c({depthBuffer:!0,samples:4}),u=Array.from({length:t},()=>c({format:io,type:no})),d=c({format:sr}),f=c({format:sr}),m=new Pt;m.setAttribute("position",new Mt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let g=new st(m);g.frustumCulled=!1;let y=new hs(-1,1,1,-1,0,1),x=(H,O,W)=>new jt({vertexShader:Q_,fragmentShader:H,uniforms:O,depthTest:!1,depthWrite:!1,...W}),p=()=>({tSrc:{value:null},uTexel:{value:new Le}}),v=x(ey,{...p(),uThreshold:{value:1}}),S=x(ty,p()),M=x(ny,{...p(),uScale:{value:1}},{blending:tr,blendSrc:ps,blendDst:ps}),A=x(iy,{tSrc:{value:l.texture},uTexel:{value:new Le},uSun:{value:r.pos},uAspect:{value:1}}),b=x(sy,{tSrc:{value:null},uSun:{value:r.pos},uStride:{value:1},uDecay:{value:1}}),h=Object.fromEntries(Object.entries({uPixel:1,uRetro:0,uTime:0,uFlash:0,uFade:1,uSplit:1}).map(([H,O])=>[H,{value:O}])),_={...h,tDiffuse:{value:l.texture},tBloom:{value:u[0].texture},tShafts:{value:null},uRes:{value:new Le(4,4)},uRatio:{value:1},uBloom:{value:0},uShaftColor:{value:new Ce(0,0,0)},uVel:{value:new Le},uZoom:{value:0},uCenter:{value:a.center},uLift:{value:o.lift},uGamma:{value:o.gamma},uGain:{value:o.gain},uSaturation:{value:1},uContrast:{value:1},uVignette:{value:.75},uGrain:{value:0}},C=x(ry,_);function R(H,O){g.material=H,i.setRenderTarget(O),i.render(g,y)}function U(H,O,W){let L=H.uniforms;L.tSrc.value=O.texture,L.uTexel?.value.set(1/O.width,1/O.height),R(H,W)}function z(H,O,W){let L=Math.max(1,Math.floor(H*W)),N=Math.max(1,Math.floor(O*W));l.setSize(L,N),_.uRes.value.set(L,N),_.uRatio.value=W,u.forEach((de,q)=>de.setSize(Math.max(1,L>>q+1),Math.max(1,N>>q+1)));let X=Math.max(1,Math.round(L/n)),Q=Math.max(1,Math.round(N/n));d.setSize(X,Q),f.setSize(X,Q),A.uniforms.uTexel.value.set(1/L,1/N),A.uniforms.uAspect.value=L/N}function E(){v.uniforms.uThreshold.value=Math.max(0,s.threshold),U(v,l,u[0]);for(let W=1;W<t;W++)U(S,u[W-1],u[W]);let H=2*s.radius,O=1;M.uniforms.uScale.value=H,i.autoClear=!1;for(let W=t-2;W>=0;W--)U(M,u[W+1],u[W]),O=O*H+1;i.autoClear=!0,_.uBloom.value=s.strength*9/O}function D(H){R(A,d);let O=r.decay;b.uniforms.uStride.value=1,b.uniforms.uDecay.value=O,U(b,d,f),b.uniforms.uStride.value=8,b.uniforms.uDecay.value=O**8,U(b,f,d),_.tShafts.value=d.texture,_.uShaftColor.value.copy(r.color).multiplyScalar(r.strength*H)}function k(H,O,W){let L=Math.max(Math.abs(r.pos.x-.5),Math.abs(r.pos.y-.5)),N=r.enabled&&r.strength>0?1-di.smoothstep(L,.45,.85):0,X=i.getClearAlpha();i.setClearAlpha(0),i.setRenderTarget(l),i.render(H,O),i.setClearAlpha(X),s.enabled&&s.strength>0?E():_.uBloom.value=0,N>0?D(N):_.uShaftColor.value.setRGB(0,0,0);let Q=!e&&a.enabled&&h.uPixel.value<=1.01&&W<.1?$_/Math.max(W,1/240):0;_.uVel.value.copy(a.shift).multiplyScalar(Q),_.uZoom.value=a.zoom*Q,_.uSaturation.value=o.saturation,_.uContrast.value=o.contrast,_.uVignette.value=o.vignette,_.uGrain.value=o.grain,R(C,null)}return z(4,4,1),R(v,u[0]),R(S,u[1]),R(M,u[0]),R(A,d),R(b,f),R(C,null),i.setRenderTarget(null),{setSize:z,render:k,uniforms:h,bloom:s,shafts:r,motion:a,grade:o}}var xo=[[0,0,.008,.024,.96,.98,1.05,.89,.97,1.09,.76,1.22,.95,.034],[6,.026,.008,.022,1.02,.97,1,1.08,.97,.95,.9,1.08,.82,.028],[9,.008,.012,.018,1,1,1.02,.98,1,1.03,.8,1.18,.7,.022],[12,0,.018,.024,.95,1.01,1.02,.92,1.03,1.02,.84,1.25,.82,.024],[15,.012,.008,.008,1.01,1,.98,1.04,1,.95,.96,1.15,.75,.022],[17.5,.008,.006,.018,1.05,.98,.92,1.11,.99,.83,1.05,1.22,.86,.026],[19.5,.006,.008,.034,1.02,.96,1.02,1.07,.96,1.03,.94,1.16,.88,.03],[22,0,.004,.028,.95,.95,1.04,.9,.94,1.09,.85,1.2,.95,.032]],bo,Th,Dp=0,ei=i=>bo[i]+(Th[i]-bo[i])*Dp;function Np(i,e){let t=(i%24+24)%24,n=xo.length-1;for(;xo[n][0]>t;)n--;bo=xo[n],Th=xo[(n+1)%xo.length];let s=(t-bo[0])/((Th[0]||24)-bo[0]);return Dp=s*s*(3-2*s),e.lift.setRGB(ei(1),ei(2),ei(3)),e.gamma.setRGB(ei(4),ei(5),ei(6)),e.gain.setRGB(ei(7),ei(8),ei(9)),e.saturation=ei(10),e.contrast=ei(11),e.vignette=ei(12),e.grain=ei(13),e}function Fp(i,{mobile:e}){let t=new Tl({canvas:i,antialias:!1,powerPreference:"high-performance"});t.toneMapping=$a,t.toneMappingExposure=.95,t.shadowMap.enabled=!0,t.shadowMap.type=e?Qs:Ou;let n=new ss,s=new Jt(26,1,.1,400),r=Pp({renderer:t,scene:n,camera:s,mobile:e}),a=Lp({renderer:t,mobile:e});n.environment=r.environment;let o=new Cs,c=new Cs;o.castShadow=!0,o.shadow.mapSize.setScalar(e?1024:2048),Object.assign(o.shadow.camera,{left:-3.2,right:3.2,top:3.2,bottom:-3.2,near:1,far:20}),o.shadow.bias=-4e-4,o.shadow.normalBias=.012,o.shadow.radius=5;let l=new $s(16764822,0,0,.27,1,0);n.add(o,c,l,l.target);let u=Math.min(window.devicePixelRatio||1,e?1.75:2),d=u;function f(){let v=window.innerWidth,S=window.innerHeight;t.setPixelRatio(d),t.setSize(v,S,!1),a.setSize(v,S,d)}f(),window.addEventListener("resize",f);let m=1/60,g=1/60,y=1.5,x=0;function p(v){if(v>.1||(m=Math.max(1/144,Math.min(m*1.0005,v>.004?Math.min(m,v*1.02):m)),g+=(v-g)*.05,y-=v,y>0))return;let S=Math.max(m,1/120);g>S*1.3&&d>.85?(d=Math.max(.85,d*.86),y=1.2,x=0,f()):g<S*1.06&&d<u&&(x+=v,x>8&&(d=Math.min(u,d*1.1),x=-20,y=1.2,f()))}return{renderer:t,scene:n,camera:s,world:r,post:a,key:o,rim:c,spot:l,resize:f,pace:p,get ratio(){return d}}}var ay=new Float64Array(1),XS=new Int32Array(ay.buffer);function Eh(i,e){if(e===$u)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ea||e===uo){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ea)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Up(i){let e=new Map,t=new Map,n=i.clone();return Op(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Op(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Op(i.children[n],e.children[n],t)}var Cl=class extends Ni{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Pl(t,ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Pl(t,ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new jh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ds.extractUrlBase(e);a=ds.resolveURL(l,this.path)}else a=ds.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Xr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Gp){try{a[ft.KHR_BINARY_GLTF]=new Kh(e)}catch(d){s&&s(d);return}r=JSON.parse(a[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new td(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(d){case ft.KHR_MATERIALS_UNLIT:a[d]=new Ih;break;case ft.KHR_DRACO_MESH_COMPRESSION:a[d]=new Yh(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:a[d]=new Jh;break;case ft.KHR_MESH_QUANTIZATION:a[d]=new Zh;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function oy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ph=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ce(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],In);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Cs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Xa(u),l.distance=d;break;case"spot":l=new $s(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Ih=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Xt}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],In),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Gt))}return Promise.all(s)}},Lh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Dh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(r,r)}return Promise.all(s)}},Nh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Fh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Uh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Oh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],In)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Gt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},kh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Bh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],In),Promise.all(s)}},zh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Hh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],In),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Gt)),Promise.all(s)}},Gh=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Vh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Wh=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},qh=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Xh=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Pl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,f,s.mode,s.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(m),u,d,f,s.mode,s.filter),m})})}else return null}},jh=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==fi.TRIANGLES&&l.mode!==fi.TRIANGLE_STRIP&&l.mode!==fi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],f=l[0].count,m=[];for(let g of d){let y=new Xe,x=new G,p=new Ln,v=new G(1,1,1),S=new qs(g.geometry,g.material,f);for(let A=0;A<f;A++)c.TRANSLATION&&x.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,A),c.SCALE&&v.fromBufferAttribute(c.SCALE,A),S.setMatrixAt(A,y.compose(x,p,v));let M=null;for(let A in c)if(A==="_COLOR_0"){let b=c[A];S.instanceColor=new _i(b.array,b.itemSize,b.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(M===null){let h=S.geometry;M=new Pt,M.name=h.name;for(let _ in h.attributes)M.setAttribute(_,h.attributes[_]);for(let _ in h.morphAttributes)M.morphAttributes[_]=h.morphAttributes[_];h.index!==null&&M.setIndex(h.index),M.morphTargetsRelative=h.morphTargetsRelative;for(let _ of h.groups)M.addGroup(_.start,_.count,_.materialIndex);h.boundingBox!==null&&(M.boundingBox=h.boundingBox.clone()),h.boundingSphere!==null&&(M.boundingSphere=h.boundingSphere.clone()),M.drawRange.start=h.drawRange.start,M.drawRange.count=h.drawRange.count,M.userData=Object.assign({},h.userData),S.geometry=M}let b=c[A];M.setAttribute(A,new _i(b.array,b.itemSize,b.normalized))}tn.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),m.push(S)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}},Gp="glTF",vo=12,kp={JSON:1313821514,BIN:5130562},Kh=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-vo,r=new DataView(e,vo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===kp.JSON){let l=new Uint8Array(e,vo+a,o);this.content=n.decode(l)}else if(c===kp.BIN){let l=vo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Yh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let d=Qh[u]||u.toLowerCase();o[d]=a[u]}for(let u in e.attributes){let d=Qh[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],m=oa[f.componentType];l[d]=m.name,c[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,f){s.decodeDracoFile(u,function(m){for(let g in m.attributes){let y=m.attributes[g],x=c[g];x!==void 0&&(y.normalized=x)}d(m)},o,l,In,f)})})}},Jh=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Zh=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},Il=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,d=(n-t)/u,f=d*d,m=f*d,g=e*l,y=g-l,x=-2*m+3*f,p=m-f,v=1-x,S=p-f+d;for(let M=0;M!==o;M++){let A=a[y+M+o],b=a[y+M+c]*u,h=a[g+M+o],_=a[g+M]*u;r[M]=v*A+S*b+x*h+p*_}return r}},cy=new Ln,$h=class extends Il{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return cy.fromArray(r).normalize().toArray(r),r}},fi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},oa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bp={9728:Ft,9729:qt,9984:$r,9985:Uc,9986:to,9987:Vn},zp={33071:oi,33648:Ir,10497:vn},Ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ly={CUBICSPLINE:void 0,LINEAR:Vs,STEP:Gs},Rh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function uy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new $n({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fi})),i.DefaultMaterial}function ar(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(f)}if(s){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function dy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fy(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ch(t.attributes):e=i.indices+":"+Ch(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ch(i.targets[n]);return e}function Ch(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ed(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function py(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var my=new Xe,td=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new oy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Ys(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ka(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ar(r,o,s),Gi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ds.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ah[s.type],o=oa[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Mt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Ah[s.type],l=oa[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,f=s.byteOffset||0,m=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,x;if(m&&m!==d){let p=Math.floor(f/m),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(v);S||(y=new l(o,p*m,s.count*m/u),S=new zr(y,m/u),t.cache.add(v,S)),x=new Hr(S,c,f%m/u,g)}else o===null?y=new l(s.count*c):y=new l(o,f,s.count*c),x=new Mt(y,c,g);if(s.sparse!==void 0){let p=Ah.SCALAR,v=oa[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,A=new v(a[1],S,s.sparse.count*p),b=new l(a[2],M,s.sparse.count*c);o!==null&&(x=new Mt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let h=0,_=A.length;h<_;h++){let C=A[h];if(x.setX(C,b[h*c]),c>=2&&x.setY(C,b[h*c+1]),c>=3&&x.setZ(C,b[h*c+2]),c>=4&&x.setW(C,b[h*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=g}return x})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Bp[f.magFilter]||qt,u.minFilter=Bp[f.minFilter]||Vn,u.wrapS=zp[f.wrapS]||vn,u.wrapT=zp[f.wrapT]||vn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ft&&u.minFilter!==qt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(m,g){t.parse(f,m,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let m=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(m),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(m,g){let y=m;t.isImageBitmapLoader===!0&&(y=function(x){let p=new mn(x);p.needsUpdate=!0,m(p)}),t.load(ds.resolveURL(f,r.path),y,void 0,g)})})}let d=u.then(function(f){return l===!0&&o.revokeObjectURL(c),Gi(f,a),f.userData.mimeType=a.mimeType||py(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new qr,Rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Wr,Rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return $n}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ft.KHR_MATERIALS_UNLIT]){let d=s[ft.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],In),o.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,Gt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=nn);let u=r.alphaMode||Rh.OPAQUE;if(u===Rh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Rh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Xt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Xt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Xt){let d=r.emissiveFactor;o.emissive=new Ce().setRGB(d[0],d[1],d[2],In)}return r.emissiveTexture!==void 0&&a!==Xt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Gt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Gi(d,r),t.associations.set(d,{materials:e}),r.extensions&&ar(s,d,r),d})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Hp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=fy(l),d=s[u];if(d)a.push(d.promise);else{let f;l.extensions&&l.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Hp(new Pt,l,t),l.mode===fi.TRIANGLE_STRIP?f=f.then(m=>Eh(m,uo)):l.mode===fi.TRIANGLE_FAN&&(f=f.then(m=>Eh(m,ea))),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?uy(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let m=0,g=u.length;m<g;m++){let y=u[m],x=a[m],p,v=l[m];if(x.mode===fi.TRIANGLES||x.mode===fi.TRIANGLE_STRIP||x.mode===fi.TRIANGLE_FAN||x.mode===void 0){let S=r.isSkinnedMesh===!0,M=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=S&&M?new La(y,v):new st(y,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(x.mode===fi.LINES)p=new Na(y,v);else if(x.mode===fi.LINE_STRIP)p=new Xs(y,v);else if(x.mode===fi.LINE_LOOP)p=new Fa(y,v);else if(x.mode===fi.POINTS)p=new js(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(p.geometry.morphAttributes).length>0&&dy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Gi(p,r),x.extensions&&ar(s,p,x),t.assignFinalMaterial(p),d.push(p)}for(let m=0,g=d.length;m<g;m++)t.associations.set(d[m],{meshes:e,primitives:m});if(d.length===1)return r.extensions&&ar(s,d[0],r),d[0];let f=new Mn;r.extensions&&ar(s,f,r),t.associations.set(f,{meshes:e});for(let m=0,g=d.length;m<g;m++)f.add(d[m]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(di.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new hs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let d=a[l];if(d){o.push(d);let f=new Xe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Da(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let d=0,f=s.channels.length;d<f;d++){let m=s.channels[d],g=s.samplers[m.sampler],y=m.target,x=y.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(a.push(this.getDependency("node",x)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let f=d[0],m=d[1],g=d[2],y=d[3],x=d[4],p=[];for(let S=0,M=f.length;S<M;S++){let A=f[S],b=m[S],h=g[S],_=y[S],C=x[S];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let R=n._createAnimationTracks(A,b,h,_,C);if(R)for(let U=0;U<R.length;U++)p.push(R[U])}let v=new Wa(r,void 0,p);return Gi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],d=l[1],f=l[2];f!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(f,my)});for(let m=0,g=d.length;m<g;m++)u.add(d[m]);if(u.userData.pivot!==void 0&&d.length>0){let m=u.userData.pivot,g=d[0];u.pivot=new G().fromArray(m),u.position.x-=m[0],u.position.y-=m[1],u.position.z-=m[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Gr:l.length>1?u=new Mn:l.length===1?u=l[0]:u=new tn,u!==l[0])for(let d=0,f=l.length;d<f;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=a),Gi(u,r),r.extensions&&ar(n,u,r),r.matrix!==void 0){let d=new Xe;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Mn;n.name&&(r.name=s.createUniqueName(n.name)),Gi(r,n),n.extensions&&ar(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,d=c.length;u<d;u++){let f=c[u];f.parent!==null?r.add(Up(f)):r.add(f)}let l=u=>{let d=new Map;for(let[f,m]of s.associations)(f instanceof Rn||f instanceof mn)&&d.set(f,m);return u.traverse(f=>{let m=s.associations.get(f);m!=null&&d.set(f,m)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(m){m.morphTargetInfluences&&c.push(m.name?m.name:m.uuid)}Ls[r.path]===Ls.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Ls[r.path]){case Ls.weights:u=cs;break;case Ls.rotation:u=ls;break;case Ls.translation:case Ls.scale:u=Rs;break;default:n.itemSize===1?u=cs:u=Rs;break}let d=s.interpolation!==void 0?ly[s.interpolation]:Vs,f=this._getArrayFromAccessor(n);for(let m=0,g=c.length;m<g;m++){let y=new u(c[m]+"."+Ls[r.path],t.array,f,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ed(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ls?$h:Il;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function gy(i,e,t){let n=e.attributes,s=new Zn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new G(c[0],c[1],c[2]),new G(l[0],l[1],l[2])),o.normalized){let u=ed(oa[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new G,c=new G;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],m=f.min,g=f.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),f.normalized){let y=ed(oa[f.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new zn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Hp(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Qh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return dt.workingColorSpace!==In&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Gi(i,e),gy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?hy(i,e.targets,t):i})}var Vp=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),S=0;S<p.length;++S){var M=p.charCodeAt(S);v[S]=M>96?M-97:M>64?M-39:M+4}for(var A=0,S=0;S<p.length;++S)v[A++]=v[S]<60?n[v[S]]:(v[S]-60)*64+v[++S];return v.buffer.slice(0,A)}function c(p,v,S,M,A,b,h){var _=p.exports.sbrk,C=M+3&-4,R=_(C*A),U=_(b.length),z=new Uint8Array(p.exports.memory.buffer);z.set(b,U);var E=v(R,M,A,U,b.length);if(E==0&&h&&h(R,C,A),S.set(z.subarray(R,R+M*A)),_(R-_(0)),E!=0)throw new Error("Malformed buffer data: "+E)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function m(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(S){var M=S.data;v.pending-=M.count,v.requests[M.id][M.action](M.value),delete v.requests[M.id]},v}function g(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+x.name+";"+c.toString()+x.toString(),S=new Blob([v],{type:"text/javascript"}),M=URL.createObjectURL(S),A=d.length;A<p;++A)d[A]=m(M);for(var A=p;A<d.length;++A)d[A].object.postMessage({});d.length=p,URL.revokeObjectURL(M)}function y(p,v,S,M,A){for(var b=d[0],h=1;h<d.length;++h)d[h].pending<b.pending&&(b=d[h]);return new Promise(function(_,C){var R=new Uint8Array(S),U=++f;b.pending+=p,b.requests[U]={resolve:_,reject:C},b.object.postMessage({id:U,count:p,size:v,source:R,mode:M,filter:A},[R.buffer])})}function x(p){var v=p.data;self.ready.then(function(S){if(!v.id)return self.close();try{var M=new Uint8Array(v.count*v.size);c(S,S.exports[v.mode],M,v.count,v.size,v.source,S.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:M},[M.buffer])}catch(A){self.postMessage({id:v.id,count:v.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,v,S,M,A){c(r,r.exports.meshopt_decodeVertexBuffer,p,v,S,M,r.exports[l[A]])},decodeIndexBuffer:function(p,v,S,M){c(r,r.exports.meshopt_decodeIndexBuffer,p,v,S,M)},decodeIndexSequence:function(p,v,S,M){c(r,r.exports.meshopt_decodeIndexSequence,p,v,S,M)},decodeGltfBuffer:function(p,v,S,M,A,b){c(r,r.exports[u[A]],p,v,S,M,r.exports[l[b]])},decodeGltfBufferAsync:function(p,v,S,M,A){return d.length>0?y(p,v,S,u[M],l[A]):a.then(function(){var b=new Uint8Array(p*v);return c(r,r.exports[u[M]],b,p,v,S,r.exports[l[A]]),b})}}})();var yn={uTime:{value:0},uLume:{value:0},uBrush:{value:1},uLamp:{value:1},uPick:{value:0},uWater:{value:0},uPip:{value:0},uClosed:{value:1},uSeat:{value:0},uHands:{value:new ct},uCount:{value:new Le},uDay:{value:0}},xy=`
  float keyLit = 1.; // the shadow of the key light, which the occlusion reads too
  #if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_BASIC)
    const mat2 GOLDEN = mat2(-.737369, .675490, -.675490, -.737369); // the next tap of a Vogel disk
    float reach(int i, int n){ return sqrt((float(i) + .5) / float(n)); }
    float softShadow(sampler2D map, vec3 c, float size, float spread){
      // The plane of the receiver gives the depth at each tap, so a wide filter needs almost no bias.
      vec3 dx = dFdx(c), dy = dFdy(c); float det = dx.x * dy.y - dx.y * dy.x; det = abs(det) < 1e-13 ? 1e-13 : det;
      vec2 slope = clamp(vec2(dy.y * dx.z - dx.y * dy.z, dx.x * dy.z - dy.x * dx.z) / det, -1.2, 1.2);
      const float WIDEST = .0125;
      #ifdef DIAL
        const int SEEK = 8, TAPS = 14;
      #else
        const int SEEK = 5, TAPS = 7;
      #endif
      float phi = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2831853, gap = 0., n = 0.; vec2 tap = vec2(cos(phi), sin(phi));
      for (int i = 0; i < SEEK; i++) {
        vec2 o = tap * reach(i, SEEK) * WIDEST; tap = GOLDEN * tap; float d = c.z + dot(slope, o) - textureLod(map, c.xy + o, 0.).r;
        if (d > 0.) { gap += d; n++; }
      }
      if (n < .5) return 1.;
      float w = min(gap / n * spread, WIDEST), lit = 0.;
      if (w * size < 2.5) {
        w = max(w, .7 / size);
        for (int i = 0; i < 5; i++) {
          vec2 o = tap * reach(i, 5) * w, q = (c.xy + o) * size - .5, f = fract(q); ivec2 t = ivec2(floor(q)); tap = GOLDEN * tap;
          vec4 z = vec4(texelFetch(map, t, 0).r, texelFetch(map, t + ivec2(1, 0), 0).r, texelFetch(map, t + ivec2(0, 1), 0).r, texelFetch(map, t + ivec2(1, 1), 0).r);
          vec4 s = step(vec4(c.z + dot(slope, o)), z); lit += mix(mix(s.x, s.y, f.x), mix(s.z, s.w, f.x), f.y) * .2;
        }
      } else for (int i = 0; i < TAPS; i++) { vec2 o = tap * reach(i, TAPS) * w; tap = GOLDEN * tap; lit += step(c.z + dot(slope, o), textureLod(map, c.xy + o, 0.).r) / float(TAPS); }
      return lit;
    }
  #endif
`,Xp=/float depth = textureLod\( shadowMap, shadowCoord\.xy, 0\.0 \)\.r;[\s\S]*?#endif/,sd=at;if(!Xp.test(sd.shadowmap_pars_fragment))throw new Error("three has a new shadow shader: update HARD in materials.js");sd.shadowmap_pars_fragment=xy+sd.shadowmap_pars_fragment.replace(Xp,"shadow = softShadow( shadowMap, shadowCoord.xyz, shadowMapSize.x, shadowRadius );").replaceAll("return mix( 1.0, shadow, shadowIntensity );","return keyLit = mix( 1.0, shadow, shadowIntensity );");function jp(i,e){let t=i.shadow,n=t.camera;n.right!==e&&(n.left=n.bottom=-e,n.right=n.top=e,n.updateProjectionMatrix(),t.radius=.25*(n.far-n.near)/(2*e),t.bias=-.0015/(n.far-n.near),t.normalBias=.002)}var by=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float soft(float width){ return 1. - smoothstep(.3, 1., width); } // 1 while a detail is wider than a pixel`,vy=`
  #ifdef MOVE
    float occ = pow(clamp(mix(vAo.y, vAo.x, uSeat), 0., 1.), 1.6) * cover;
  #else
    float occ = pow(clamp(mix(vAo.y, vAo.x, uClosed), 0., 1.), 1.6) * cover;
  #endif
  #if NUM_DIR_LIGHTS > 0
    // The key light is also the largest soft box of the environment, so its shadow takes a part of that light too.
    float hidden = (1. - keyLit) * saturate(dot(geometryNormal, directionalLights[0].direction) * 2.);
    occ *= 1. - .30 * hidden; reflectedLight.indirectSpecular *= 1. - .50 * hidden; reflectedLight.indirectDiffuse *= 1. - .30 * hidden;
    #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect *= 1. - .40 * hidden;
    #endif
  #endif
  float occV = saturate(dot(geometryNormal, geometryViewDir));
  const vec3 DEEP = vec3(.030, .046, .070);
  reflectedLight.indirectDiffuse *= mix(DEEP, vec3(1.), computeMultiBounceOcclusion(occ, material.diffuseContribution));
  reflectedLight.indirectSpecular *= mix(DEEP, vec3(1.), computeMultiBounceOcclusion(computeSpecularOcclusion(occV, occ, material.roughness), material.specularColorBlended));
  reflectedLight.directSpecular *= mix(.35, 1., occ); reflectedLight.directDiffuse *= mix(.6, 1., occ);
  #ifdef USE_CLEARCOAT
    clearcoatSpecularIndirect *= computeSpecularOcclusion(saturate(dot(geometryClearcoatNormal, geometryViewDir)), occ, .2);
  #endif`;function an(i,{uniforms:e={},vertex:t="",vertexPars:n="",pars:s="",color:r="",rough:a="",normal:o="",emissive:c="",physical:l="",light:u=""},d){return i.onBeforeCompile=f=>{Object.assign(f.uniforms,yn,e),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ao;
varying vec3 vObj;
varying vec2 vAo;
`+n).replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position; vAo = ao.xy;
`+t),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vObj;
varying vec2 vAo;
uniform mat3 normalMatrix;
uniform vec4 uHands;
uniform vec2 uCount;
uniform float uDay,uTime,uLume,uBrush,uLamp,uPick,uWater,uPip,uClosed,uSeat;
${by}
#define toView(v) (normalMatrix * (v))
#define toPart(v) ((v) * normalMatrix)
${s}`).replace("#include <color_fragment>",`#include <color_fragment>
float cover = 1.;
${r}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
${a}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${o}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${c}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${l}`).replace("#include <aomap_fragment>",`${u}
${vy}`)},i.customProgramCacheKey=()=>d,i}var on=i=>new Sn(i),nd=i=>({rough:`
    ${i==="circular"?"vec2 bq = vec2(length(vObj.xy) * 150., abs(atan(vObj.y, vObj.x)) * 5.);":"vec2 bq = vec2((vObj.x + vObj.z * .73) * 130., vObj.y * 2.2);"}
    float bf = 1. - smoothstep(.35, 1.1, fwidth(bq.x));
    float bn = (vnoise(bq) * .6 + vnoise(bq * vec2(2.7, 1.6)) * .4 - .5) * bf * uBrush;
    roughnessFactor = clamp(roughnessFactor + bn * .24, .05, 1.);`,normal:`
    vec3 bdir = ${i==="circular"?"vec3(normalize(vObj.xy + 1e-5), 0.)":"vec3(1., 0., .3)"};
    normal = normalize(normal + toView(bdir) * bn * .085);`}),Dl=(i,e)=>({rough:`
    vec2 wq = vec2(dot(vObj, vec3(.83, .42, .90)), dot(vObj, vec3(-.39, .87, 1.10))); float wf = soft(length(fwidth(wq)) * 300.);
    float wm = vnoise(wq * 2.7 + 7.), wn = vnoise(wq * 8.1 + wm * 2.);
    float hair = 0.;
    if (wf > 0.) {
      vec2 w1 = vec2(dot(wq, vec2(.91, .41)), dot(wq, vec2(-.41, .91))), w2 = vec2(dot(wq, vec2(.33, -.94)), dot(wq, vec2(.94, .33)));
      hair = smoothstep(.90, .99, vnoise(w1 * vec2(2.3, 390.))) * smoothstep(.35, .7, wn) + smoothstep(.92, .99, vnoise(w2 * vec2(3.1, 330.))) * smoothstep(.5, .8, wm);
    }
    hair *= wf * uBrush;
    roughnessFactor += hair * ${i} + smoothstep(.42, .85, wm * .6 + wn * .4) * ${e};`,normal:"normal = normalize(normal + toView(vec3(wm - .5, wn - .5, .5 - wm)) * .010 + toView(vec3(.4, .9, .2)) * hair * .03);"}),Wp=`
  float under(vec2 p, float a, float from, float to, float w, float h){
    vec2 d = vec2(-sin(a), cos(a)); float x = length(p - d * clamp(dot(p, d), from, to));
    return (1. - smoothstep(w * .4, w + h * 1.7, x)) * w / (w + h * .8); }
  float handCover(vec2 p, float drop){
    float r = length(p);
    return (1. - .70 * under(p, uHands.x, 0., .72, .075, .050 + drop)) * (1. - .70 * under(p, uHands.y, 0., 1.18, .060, .082 + drop))
      * (1. - .60 * under(p, uHands.z, -.36, 1.38, .012, .115 + drop))
      * (1. - .55 * (1. - smoothstep(.09, .17, r))); }`,qp=`uniform sampler2D uPrint;
  // Pad printing leaves a film of paint with a thickness: it has an edge, and it throws a hair of shadow.
  float printEdge(vec4 ink, vec2 p, vec3 L, out vec2 tilt){
    tilt = -vec2(dFdx(ink.a), dFdy(ink.a)) * soft(fwidth(p.x) * 240.);
    return texture2D(uPrint, (p + L.xy / max(L.z, .3) * .0032) / 3. + .5).a * (1. - ink.a) * soft(fwidth(p.x) * 220.); }`,Ll=`
  #if NUM_DIR_LIGHTS > 0
    vec3 keyDir = toPart(directionalLights[0].direction);
  #else
    vec3 keyDir = vec3(0., 0., 1.);
  #endif
  vec3 eyeDir = toPart(normalize(vViewPosition));`,id=`
  float opening(vec2 p){
    float c = cos(uDay), s = sin(uDay); p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
    float d = min(.274 - length(p), length(vec2(abs(p.x) - .170, p.y + .020)) - .096);
    return mix(.16, 1., smoothstep(-.012, .050, abs(p.x) < .074 ? min(d, p.y + .078) : d)); }`;function Kp({dialTex:i,bezelTex:e,backTex:t,wallTex:n}){let s={};s.steel_polished=an(on({color:14277600,metalness:1,roughness:.055}),Dl(".30",".075"),"polished"),s.steel_linear=an(on({color:12172224,metalness:1,roughness:.3,anisotropy:.75}),nd("linear"),"linear"),s.steel_circular=an(on({color:12172224,metalness:1,roughness:.3,anisotropy:.7}),nd("circular"),"circular"),s.white_gold=an(on({color:15263980,metalness:1,roughness:.09}),Dl(".16",".05"),"gold"),s.hand=an(on({color:14474722,metalness:1,roughness:.09}),{rough:`vec3 on = toPart(normalize(vNormal)); float face = smoothstep(.93, .985, on.z), hs = vObj.x * 420.;
      float hn = vnoise(vec2(hs, vObj.y * 9.)) * soft(fwidth(hs) * .8); roughnessFactor = mix(.09, .34 + .16 * hn, face);`,normal:"normal = normalize(normal + toView(vec3(1., 0., 0.)) * (hn - .5) * .10 * face);"},"hand"),s.dial=an(on({color:998524,metalness:.92,roughness:.3,clearcoat:.42,clearcoatRoughness:.05,anisotropy:.62}),{uniforms:{uPrint:{value:i}},pars:`${qp}
${Wp}
      const float CUT = .0038; // depth of the laser cut
      vec2 waveField(vec2 p){
        float wob = .62 * sin(p.x * 5.4 + .5 * sin(p.y * 1.7) + uTime * 1.4 * uWater) + .16 * sin(p.x * 11.3 - uTime * uWater);
        return vec2(p.y * 7.6 + wob, .62 * 5.4 * cos(p.x * 5.4 + uTime * 1.4 * uWater));
      }
      float slot(float x, float a){ x = fract(x); return smoothstep(.30 - a, .30 + a, x) * (1. - smoothstep(.72 - a, .72 + a, x)); }`,color:`${Ll}
      vec2 wf = waveField(vObj.xy); float waa = fwidth(wf.x) * .75 + .004, near = soft(waa * 4.);
      // The floor of a cut lies deeper, so the eye and the light reach it at a different point. Between them stands the wall.
      vec2 grad = vec2(wf.y, 7.6);
      float eyeShift = -dot(grad, eyeDir.xy) / max(eyeDir.z, .3) * CUT, sunShift = dot(grad, keyDir.xy) / max(keyDir.z, .3) * CUT;
      float open = slot(wf.x, waa), groove = open * slot(wf.x + eyeShift, waa), wall = open - groove;
      float shade = groove * (1. - slot(wf.x + eyeShift + sunShift, waa + .012));
      vec4 ink = texture2D(uPrint, vObj.xy / 3. + .5); vec2 inkTilt; float inkShade = printEdge(ink, vObj.xy, keyDir, inkTilt);
      float rad = length(vObj.xy), ang = atan(vObj.y, vObj.x);
      float rays = (vnoise(vec2(ang * 150., rad * 2.)) * .6 + vnoise(vec2(ang * 410., rad * 5. + 9.)) * .4) - .5; rays *= soft(fwidth(ang) * 90.);
      diffuseColor.rgb *= mix(1.20, .20, smoothstep(.40, 1.50, rad)) * (1. + rays * .5);
      diffuseColor.rgb *= mix(1., .74, groove) * (1. - .38 * shade * near) * (1. - .55 * inkShade);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.30, .46, .70) * mix(1., .25, smoothstep(.6, 1.45, rad)), wall * near * .38);
      diffuseColor.rgb = mix(diffuseColor.rgb, ink.rgb / max(ink.a, .001) * .90, ink.a);
      cover = handCover(vObj.xy, 0.) * (1. - .35 * groove) * (1. - .4 * inkShade);`,rough:"roughnessFactor = mix(mix(roughnessFactor + rays * .16, .46, groove), .42, ink.a); metalnessFactor *= 1. - ink.a;",normal:`
      float edge = .045, ex = fract(wf.x);
      float up = smoothstep(.30 - edge, .30, ex) * (1. - smoothstep(.30, .30 + edge * .4, ex)), dn = smoothstep(.72 - edge * .4, .72, ex) * (1. - smoothstep(.72, .72 + edge, ex));
      vec2 wg = normalize(grad); float wk = (up - dn) * .46 * (1. - ink.a) * soft(waa * 3.);
      vec2 tang = vec2(-vObj.y, vObj.x) / max(rad, .05);
      normal = normalize(normal + toView(vec3(wg * wk + tang * rays * .13 * (1. - ink.a) * (1. - groove), 0.)) + vec3(inkTilt * .8, 0.));`,emissive:"totalEmissiveRadiance += mix(vec3(.75, .06, .03), vec3(.07, .50, .86), smoothstep(.2, .7, ink.b / max(ink.r, .01))) * ink.a * uLume * .42;",physical:"material.clearcoat *= 1. - ink.a * .7; material.anisotropy *= 1. - max(ink.a, groove); material.alphaT = mix(pow2(material.roughness), 1., pow2(material.anisotropy));"},"dial"),s.dial.shadowSide=nn,s.subdial=an(on({color:731736,metalness:1,roughness:.24,clearcoat:.25,clearcoatRoughness:.06,anisotropy:.72}),{uniforms:{uPrint:{value:i}},pars:`${qp}
${Wp}`,color:`${Ll}
      bool six = abs(vObj.x) < .40 && vObj.y < -.30; vec2 sc = six ? vec2(0., -.745) : vec2(sign(vObj.x) * .745, 0.), sq = vObj.xy - sc; float sr = length(sq);
      float az = sr / .0062, azf = soft(fwidth(az) * .8), azs = fract(az) - .5;
      vec4 ink = texture2D(uPrint, vObj.xy / 3. + .5); vec2 inkTilt; float inkShade = printEdge(ink, vObj.xy, keyDir, inkTilt);
      diffuseColor.rgb *= mix(1., .45, smoothstep(.24, .39, sr)) * (1. - .45 * azf * smoothstep(.30, .5, abs(azs))) * (1. - .6 * inkShade);
      // The counters have a silver ring with dark numerals, like a chronograph.
      float band = six ? 0. : smoothstep(.205, .205 + fwidth(sr) + .001, sr), groove2 = six ? 0. : 1. - smoothstep(.002, .005 + fwidth(sr), abs(sr - .205));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.70, .72, .75) * (1. - .16 * azf * smoothstep(.30, .5, abs(azs))) * (1. - .5 * inkShade), band) * (1. - .6 * groove2);
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(ink.rgb / max(ink.a, .001) * .90, vec3(.006, .012, .035), band), ink.a);
      cover = handCover(vObj.xy, .04) * (1. - .4 * inkShade);
      if (!six) cover *= (1. - .75 * under(sq, vObj.x > 0. ? uCount.x : uCount.y, -.08, .29, .020, .016)) * (1. - .7 * (1. - smoothstep(.030, .075, sr)));`,rough:"roughnessFactor = mix(roughnessFactor, .42, ink.a); metalnessFactor *= 1. - ink.a;",normal:"normal = normalize(normal + toView(vec3(sq / max(sr, .001) * azs * .75 * azf * (1. - ink.a), 0.)) + vec3(inkTilt * .8, 0.));",emissive:"totalEmissiveRadiance += vec3(.07, .50, .86) * ink.a * uLume * .46;",physical:"material.clearcoat *= 1. - ink.a * .7; material.anisotropy *= (1. - ink.a) * mix(1., .55, azf); material.alphaT = mix(pow2(material.roughness), 1., pow2(material.anisotropy));"},"subdial"),s.subdial.shadowSide=nn;let r=[[-.215,-.075,.013],[-.15,-.05,.008],[-.105,-.235,.012],[-.235,-.16,.009],[.11,-.055,.01],[.18,-.09,.014],[.235,-.175,.008],[.13,-.24,.01],[.055,-.262,.008],[-.045,-.06,.007],[.262,-.06,.007],[-.165,-.215,.007]];s.sky=an(on({color:16777215,metalness:1,roughness:.2,clearcoat:1,clearcoatRoughness:.03}),{uniforms:{uStars:{value:r.map(o=>new G(...o))}},pars:`${id}
uniform vec3 uStars[${r.length}];`,color:`${Ll}
      cover = opening(vObj.xy);
      float dayside = smoothstep(-.010, .010, vObj.y); vec2 dq = vObj.xy - vec2(0., .164); float da = atan(dq.x, dq.y), dl = length(dq);
      float turnF = soft(fwidth(dl) * 90.), rose = sin(da * 36. + sin(dl * 95.) * .9);
      vec3 dayC = mix(vec3(.62, .74, .80), vec3(.16, .36, .55), smoothstep(.05, .30, dl)); dayC = mix(vec3(.70, .47, .33), dayC, smoothstep(.0, .10, vObj.y)) * (.86 + .14 * rose * turnF);
      vec2 fc = vObj.xy * 95., fi = floor(fc), fo = fract(fc) - vec2(h21(fi + 3.), h21(fi + 8.)) * .7 - .15; float fr = h21(fi);
      float fleck = step(.55, fr) * (1. - smoothstep(.04, .16, length(fo))) * soft(fwidth(fc.x) * .9), spark = pow(.5 + .5 * sin(fr * 90. + dot(eyeDir, vec3(37., 29., 11.)) * (2. + fr * 3.)), 4.);
      float star = 0.;
      for (int i = 0; i < ${r.length}; i++) { vec2 q = abs(vObj.xy - uStars[i].xy) / uStars[i].z; float aa = fwidth(vObj.x) / uStars[i].z; star = max(star, 1. - smoothstep(.0, .05 + aa, sqrt(q.x) + sqrt(q.y) - 1.)); }
      star *= 1. - dayside;
      diffuseColor.rgb = mix(vec3(.010, .026, .085) + vec3(.9, .62, .30) * fleck * (.12 + .88 * spark), dayC, dayside);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .74, .36), star);`,rough:"roughnessFactor = mix(mix(.34, .33, dayside), .16, star);",normal:`
      vec2 dd = dq / max(dl, .001), dt = vec2(dd.y, -dd.x);
      normal = normalize(normal + toView(vec3(dt * cos(da * 36. + sin(dl * 95.) * .9) * .10 + dd * cos(dl * 95.) * .03, 0.)) * dayside * turnF);`,emissive:"totalEmissiveRadiance += vec3(.14, .85, .64) * star * uLume * .8;"},"sky"),s.gold=an(on({color:16760929,metalness:1,roughness:.17}),{pars:id,color:"cover = opening(vObj.xy);",rough:`vec2 gq = vObj.xy - vec2(0., .164); float gr = length(gq), ga = atan(gq.y, gq.x), gface = 1. - smoothstep(.043, .046, gr), gf = soft(fwidth(gr) * 160.);
      float g1 = ga * 18. + gr * 150., g2 = ga * 18. - gr * 150.; roughnessFactor += (.10 * abs(sin(g1 * .5)) * gface + .08) * gf;`,normal:`vec2 gd = gq / max(gr, .001), gt = vec2(-gd.y, gd.x);
      normal = normalize(normal + toView(vec3((gd + gt) * cos(g1) + (gt - gd) * cos(g2), 0.)) * .13 * gface * gf * smoothstep(.003, .012, gr));`},"sungold"),s.moon=an(on({color:15659252,metalness:1,roughness:.12}),{pars:id,color:"cover = opening(vObj.xy);",rough:`vec2 mq = (vObj.xy + vec2(0., .164)) / .072; float mf = soft(fwidth(mq.x) * 5.);
      float sea = smoothstep(.46, .66, vnoise(mq * 1.9 + 4.3) * .65 + vnoise(mq * 4.7 + 1.7) * .35);
      vec2 mt = vec2(0.); for (int i = 0; i < 7; i++) { float fi = float(i); vec2 c = vec2(h21(vec2(fi, 2.)), h21(vec2(fi, 5.))) * 1.5 - .75; float s = .07 + .13 * h21(vec2(fi, 9.)); vec2 o = mq - c; float l = length(o) / s; mt += o / max(length(o), .01) * (smoothstep(.55, .85, l) - smoothstep(.85, 1.25, l) * 1.) * step(l, 1.25); }
      roughnessFactor += .20 * sea; diffuseColor.rgb *= 1. - .34 * sea;`,normal:"normal = normalize(normal + toView(vec3(mt, 0.)) * .10 * mf);",emissive:"totalEmissiveRadiance += vec3(.12, .80, .60) * uLume * .42 * (1. - .5 * sea);"},"moon"),s.wall=an(on({color:12172224,metalness:1,roughness:.26,anisotropy:.7}),{uniforms:{uPrint:{value:n}},pars:"uniform sampler2D uPrint;",color:`float wa = atan(vObj.x, vObj.y) * 1.2732395; vec2 wu = vec2(wa, (vObj.z - .078) / .147); vec2 wx = vec2(dFdx(vObj.x) * vObj.y - dFdx(vObj.y) * vObj.x, dFdy(vObj.x) * vObj.y - dFdy(vObj.y) * vObj.x) / dot(vObj.xy, vObj.xy) * 1.2732395;
      float cutIn = step(0., wu.y) * step(wu.y, 1.) * textureGrad(uPrint, wu, vec2(wx.x, dFdx(wu.y)), vec2(wx.y, dFdy(wu.y))).r; diffuseColor.rgb *= mix(1., .16, cutIn);`,rough:"roughnessFactor = mix(roughnessFactor, .55, cutIn);",normal:"normal = normalize(normal + vec3(dFdx(cutIn), dFdy(cutIn), 0.) * .5);"},"wall"),s.bezel_insert=an(on({color:199198,metalness:0,roughness:.3,specularIntensity:.3,clearcoat:1,clearcoatRoughness:.03}),{uniforms:{uPrint:{value:e}},pars:"uniform sampler2D uPrint;",color:`
      float bk = texture2D(uPrint, vObj.xy / 3.9 + .5).r;
      // The floor of each letter lies deeper, so one wall is in the shade and the other wall takes the light.
      ${Ll} vec2 dip = vObj.xy - (eyeDir.xy / max(eyeDir.z, .35)) * .010; float deep = bk * texture2D(uPrint, dip / 3.9 + .5).r;
      float lit = texture2D(uPrint, (dip + keyDir.xy / max(keyDir.z, .35) * .012) / 3.9 + .5).r, grain = vnoise(vObj.xy * 210.) * soft(fwidth(vObj.x) * 210.);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16, .17, .20), bk); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .73, .71) * (.92 + .16 * grain) * mix(.42, 1., lit), deep);`,rough:"roughnessFactor = mix(roughnessFactor, .42, bk);",normal:"normal = normalize(normal + vec3(dFdx(bk), dFdy(bk), 0.) * .35);",emissive:`
      float top = smoothstep(.965, .985, dot(normalize(vObj.xy), vec2(sin(uPick), cos(uPick))));
      totalEmissiveRadiance += bk * (vec3(.05, .46, .74) * uLume * .72 + vec3(1., .93, .78) * top * .55 * uLamp);`,physical:"material.clearcoat *= 1. - bk * .6;"},"bezel");let a=(o="",c=".07, .50, .86")=>({rough:`vec3 on = toPart(normalize(vNormal)); float thin = 1. - smoothstep(.55, .99, on.z), lf = soft(fwidth(vObj.x) * 260.), lg = (vnoise(vObj.xy * 260.) * .6 + vnoise(vObj.xy * 90. + 5.) * .4 - .5) * lf;
      diffuseColor.rgb *= (1. + lg * .22) * (1. - .6 * uLume); roughnessFactor += lg * .3;`,normal:"normal = normalize(normal + toView(vec3(vnoise(vObj.xy * 230. + 3.) - .5, vnoise(vObj.xy * 230. + 19.) - .5, 0.)) * .22 * lf);",emissive:`totalEmissiveRadiance += vec3(${c}) * uLume * .98 * (1. - .42 * thin + lg * .35)${o};`,light:`
      #if NUM_DIR_LIGHTS > 0
        float wn = dot(normal, directionalLights[0].direction);
        reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * RECIPROCAL_PI * (saturate((wn + .7) / 1.7) - saturate(wn)) * .55 * vec3(.92, 1., .78);
      #endif
      reflectedLight.indirectDiffuse *= 1. + thin * vec3(.55, .75, .35);`});s.lume=an(on({color:13028536,metalness:0,roughness:.55,clearcoat:.5,clearcoatRoughness:.3}),a(),"lume"),s.lume_hand=an(on({color:13028536,metalness:0,roughness:.55,clearcoat:.5,clearcoatRoughness:.3}),a("",".08, .84, .46"),"lumehand"),s.pip=an(on({color:11845030,metalness:0,roughness:.4,clearcoat:1}),a(" + vec3(9., .25, .08) * uPip",".08, .84, .46"),"pip"),s.red=an(on({color:12849672,metalness:0,roughness:.32,clearcoat:1,clearcoatRoughness:.08}),{},"red"),s.blued=an(on({color:1192096,metalness:1,roughness:.16}),{},"blued"),s.gasket=an(on({color:328965,roughness:.8}),{},"gasket"),s.back_ring=an(on({color:12172224,metalness:1,roughness:.3,anisotropy:.6}),{...nd("circular"),uniforms:{uPrint:{value:t}},pars:"uniform sampler2D uPrint;",color:"float bk = texture2D(uPrint, vec2(-vObj.x, vObj.y) / 3.5 + .5).r * step(vObj.z, -.5); diffuseColor.rgb *= mix(1., .10, bk);"},"backring");for(let o of[s.dial,s.subdial,s.sky])o.defines.DIAL="";return s}function Yp(i){return new jt({transparent:!0,depthWrite:!1,blending:er,uniforms:{uEnv:{value:i},uRot:{value:new $e},uGain:{value:1}},vertexShader:"varying vec3 vN, vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform samplerCube uEnv; uniform mat3 uRot; uniform float uGain; varying vec3 vN, vW;
      void main(){
        vec3 v = normalize(vW - cameraPosition), n = normalize(vN); if (dot(n, v) > 0.) n = -n;
        vec3 r = uRot * reflect(v, n); r.x *= -1.;
        float f = .0035 + .85 * pow(1. - abs(dot(n, v)), 5.);
        vec3 c = textureLod(uEnv, r, 0.).rgb;
        // The anti-reflective coating leaves a violet cast.
        gl_FragColor = vec4(c * f * mix(vec3(.55, .70, 1.30), vec3(1.), smoothstep(.01, .2, f)) * uGain, 1.);
      }`})}var ca=(i,e=i)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},pi=Math.PI*2;function gs(i,{srgb:e=!0,aniso:t=16}={}){let n=new Li(i);return n.colorSpace=e?Gt:Qn,n.anisotropy=t,n.generateMipmaps=!0,n.minFilter=Vn,n}function or(i,e,t,n,s,{spacing:r=.1,weight:a=600,family:o="Jost",flip:c=!1}={}){i.font=`${a} ${s}px ${o}`,i.textAlign="center",i.textBaseline="middle";let l=[...e].map(f=>i.measureText(f).width+s*r),u=l.reduce((f,m)=>f+m,0)-s*r,d=-u/2;return[...e].forEach((f,m)=>{let g=l[m]-s*r,y=(d+g/2)/t;d+=l[m],i.save(),i.rotate(c?n-y:n+y),i.translate(0,-t),c&&i.rotate(Math.PI),i.fillText(f,0,s*.04),i.restore()}),u/2/t}function Jp(i,e,t,n,s,r,a){i.font=a,i.textAlign="left",i.textBaseline="middle";let o=[...e].reduce((l,u)=>l+i.measureText(u).width+s*r,-s*r),c=t-o/2;for(let l of e)i.fillText(l,c,n),c+=i.measureText(l).width+s*r}var _y=1.5;function Zp(i){let e=ca(i),t=e.getContext("2d"),n=i/(2*_y);t.translate(i/2,i/2);let s="#f1efe6",r="#e2331f";t.fillStyle=s;for(let l=0;l<300;l++){let u=l%25===0,d=l%5===0;t.save(),t.rotate(l/300*pi);let f=(u?.016:d?.0085:.004)*n,m=(u?.075:d?.06:.032)*n;t.globalAlpha=d?1:.6,t.fillRect(-f/2,-1.485*n,f,m),t.restore()}t.globalAlpha=1,t.fillStyle=r,t.font=`italic 500 ${.112*n}px "Bodoni Moda"`,t.textAlign="center",t.fillText("Jack of all trades",0,-.715*n),t.fillStyle=s,Jp(t,"PROFESSIONAL",0,-.607*n,.05*n,.22,`500 ${.05*n}px Jost`);for(let[l,u]of[["INDIA",.118],["MADE",-.118]])or(t,l,1.385*n,Math.PI+u,.046*n,{flip:!0,spacing:.14,weight:500});let a=(l,u,d)=>{t.save(),t.translate(l*n,u*n),d(),t.restore()},o=(l,u,d)=>{for(let f=0;f<l;f++){let[m,g]=d(f);m&&(t.save(),t.rotate(f/l*pi),t.fillRect(-g/2*n,-u*n,g*n,m*n),t.restore())}},c=(l,u,d,f,m=500)=>{t.font=`${m} ${f*n}px Jost`,t.textAlign="center",t.textBaseline="middle",t.fillText(l,Math.sin(d)*u*n,(f*.045-Math.cos(d)*u)*n)};return a(.745,0,()=>{o(50,.374,l=>l%5?[.018,.0045]:[.036,.0095]);for(let l=1;l<=10;l++)c(String(l),.272,l/10*pi,.088)}),a(-.745,0,()=>{o(72,.374,l=>l%12===0?[.036,.0095]:l%3===0?[.022,.0045]:[.014,.0035]);for(let l=0;l<6;l++)c(String(21+l),.268,l/6*pi,.088)}),a(0,.745,()=>{[6,9,12,3,6].forEach((l,u)=>c(String(l),.334,(u-2)/8*pi,.06)),o(24,.345,l=>(l<6||l>18)&&l%3?[.02,.0045]:[0,0])}),gs(e)}var yy=1.95;function $p(i){let e=ca(i),t=e.getContext("2d"),n=i/(2*yy);t.translate(i/2,i/2),t.fillStyle="#fff",t.rotate(pi/12);let s=1.748;t.beginPath(),t.moveTo(-.15*n,-(s+.108)*n),t.lineTo(.15*n,-(s+.108)*n),t.lineTo(0,-(s-.118)*n),t.closePath(),t.fill();for(let r=1;r<60;r++){let a=r/60*pi;if(r%10===0){or(t,String(r),s*n,a,.212*n,{spacing:.04,weight:500});continue}[1,9].includes(r%10)||(t.save(),t.rotate(a),r%5===0?t.fillRect(-.02*n,-(s+.075)*n,.04*n,.15*n):r<15?t.fillRect(-.0095*n,-(s+.045)*n,.019*n,.09*n):(t.beginPath(),t.arc(0,-s*n,.0145*n,0,pi),t.fill()),t.restore())}return gs(e,{srgb:!1})}function Qp(i){let e=ca(i),t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,i/2);t.fillStyle="#060d2c",t.fillRect(0,0,i,i),n.addColorStop(0,"#4f86ad"),n.addColorStop(.8,"#a9c6d4"),n.addColorStop(1,"#d9a878"),t.fillStyle=n,t.fillRect(0,0,i,i/2),t.fillStyle="#ffd98c";for(let[s,r]of[[.18,.62],[.27,.7],[.34,.86],[.68,.6],[.78,.68],[.83,.78],[.6,.9]])t.fillRect(s*i,r*i,i/40,i/40);return e}var My=1.75;function em(i){let e=ca(i),t=e.getContext("2d"),n=i/(2*My);t.translate(i/2,i/2),t.fillStyle="#fff",or(t,"VIDHAN MERTIYA",1.415*n,0,.15*n,{spacing:.22,weight:500}),or(t,"ETHICS FIRST",1.415*n,Math.PI,.15*n,{spacing:.22,weight:500,flip:!0});for(let s of[-1,1])t.save(),t.rotate(s*pi/4),t.beginPath(),t.arc(0,-1.415*n,.026*n,0,pi),t.fill(),t.restore();return gs(e,{srgb:!1})}function tm(i,e,t=512){let n=ca(t),s=n.getContext("2d"),r=e.root,a=t/(2*r);s.translate(t/2,t/2),s.fillStyle="#fff";let o=.04*a,c=(e.root-.0275)*a,l=Math.max(1,Math.floor(pi*c/(o*.78*(i.length+4))));for(let u=0;u<l;u++)or(s,i.toUpperCase(),c,u/l*pi,o,{spacing:.14,weight:600});return gs(n,{srgb:!1,aniso:8})}function nm(){let i=ca(1024,128),e=i.getContext("2d");e.fillStyle="#fff",e.translate(512,64),e.scale(.62,.62),e.translate(-512,-64),Jp(e,"VIDHAN MERTIYA",440,66,82,.16,"500 82px Jost"),e.lineWidth=8,e.strokeStyle="#fff";for(let n of[[934,96,934,36,968,88,1002,36,1002,96],[950,32,968,60,986,32]]){e.beginPath();for(let s=0;s<n.length;s+=2)e.lineTo(n[s],n[s+1]);e.stroke()}let t=gs(i,{srgb:!1});return t.wrapS=vn,t}var xs={first:"Vidhan",last:"Mertiya",line:"Engineer at Identity Labs. Projects, work and a watch that holds them.",email:"vidhanmertiya.vm@gmail.com",timeZone:"Asia/Kolkata",links:[["GitHub","https://github.com/vidhanm"],["LinkedIn","https://linkedin.com/in/vidhanmertiya"],["X","https://x.com/vidhanmertiya"]]},cr=[{slug:"jobspy",name:"JobSpy",short:"search engine for jobs",about:"A search engine for jobs. Go scrapers collect from more than 3,200 companies, and the search forgives typos in 50 ms.",tech:["Go","Python","PostgreSQL","Next.js","Docker"],clip:"jobspy",facts:[["3,200+","companies scraped"],["50 ms","typo-tolerant search"],["95%","query accuracy"]],links:[]},{slug:"rl-voice-agent",name:"RL Voice Agent",short:"learns to talk by self-play",about:"A reinforcement learning agent that finds the best conversation strategy by self-play. It speaks Hindi and Hinglish.",tech:["PyTorch","FastAPI","Reinforcement learning","NLU"],facts:[["DDQ","Dyna-style agent"],["13","enhancements"],["Live","evaluation dashboard"]],links:[["Repo","https://github.com/vidhanm/RL-DDQ"]]},{slug:"coincraft",name:"CoinCraft",short:"money lessons for children",about:"Teaches children about money. AI writes the lessons, and coins and achievements keep them going.",tech:["Vue","Flask","SQLite","TypeScript"],shot:"coincraft",links:[["Visit","https://coincraft-two.vercel.app/"]]},{slug:"browser-haptics",name:"Browser Haptics",short:"video you can feel",about:"Apple made a film trailer vibrate in sync with an F1 car. This video player tries the same thing in a browser.",tech:["Web Vibration API","Interaction"],shot:"browser-haptics",links:[["Visit","https://browser-haptics.pages.dev/"],["Repo","https://github.com/vidhanm/browser-haptics"],["Read the story","/blog/browser-haptics/"]]},{slug:"100-days-of-cuda",name:"100 Days of CUDA",short:"a learning log",about:"A learning log of CUDA practice and experiments.",tech:["CUDA","GPU"],shot:"100daysofcuda",links:[["Visit","https://100daysofcuda.vercel.app/"]]},{slug:"iitm-quizzes",name:"IITM Quizzes",short:"practice for IIT Madras",about:"Quizzes for IIT Madras students. An LLM explains each answer.",tech:["React","Flask","Go","SQLite"],facts:[["LLM","explains each answer"],["CI","deploys from GitHub Actions"],["Docker","ships it"]],links:[["Repo","https://github.com/vidhanm/IITM-quizzes"]]},{slug:"ml-flashcards",name:"ML Flashcards",short:"interview practice",about:"Flashcards that prepare you for a machine learning interview.",tech:["Machine learning","Web app"],shot:"ml-flashcards",links:[["Visit","https://ml-flashcards.vercel.app/"]]},{slug:"card-pick",name:"Card Pick",short:"finds your credit card",about:"Recommends a credit card. The same answers always give the same card, from a database of 145.",tech:["Recommendation engine","Search"],shot:"card-pick",links:[["Visit","https://card--pick.vercel.app/cards"]]},{slug:"household-services",name:"Household Services",short:"home services on demand",about:"Household services on demand. It verifies documents, and gives professionals and admins their own dashboards.",tech:["Vue","Flask","Redis","Celery"],facts:[["25%","faster API with Redis"],["JWT","role-based access"],["Celery","monitors the services"]],links:[["Repo","https://github.com/vidhanm/Household-Services-Application"]]},{slug:"talkbook",name:"TalkBook",short:"a landing page",about:"A landing page for a conversational product.",tech:["Landing page","Messaging"],facts:[["Commercial","landing page"]],links:[]}];var im=[{where:"Identity Labs",logo:"identity-labs",now:!0,roles:[["Engineer","June 2026 to present"]]},{where:"Riverline",logo:"riverline",roles:[["Software Engineering Intern","Jan 2026"]]},{where:"Ground Zero",logo:"ground-zero",roles:[["Social Media Intern","Jul 2024"]]},{where:"Quest Alliance",logo:"quest-alliance",roles:[["Data Intern","Dec 2023 to Feb 2024"],["Intern","Sep to Nov 2021"]]}];var _o=["training","record","missions","intel","offduty","contact"];function sm(i){let e=s=>{let r=document.createElement("canvas");r.width=2048,r.height=420;let a=r.getContext("2d");a.font="300 400px Jost",a.letterSpacing="36px",a.textAlign="center",a.textBaseline="alphabetic";let o=Math.min(1,2e3/a.measureText(s).width);a.setTransform(o,0,0,1,1024+18*o,0),a.fillStyle="#fff",a.fillText(s,0,350);let c=new st(new Dn(1,420/2048),new jt({transparent:!0,depthWrite:!1,uniforms:{t:{value:gs(r,{srgb:!1})},on:{value:0},sweep:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D t; uniform float on, sweep; varying vec2 u; void main(){ float a = texture2D(t, u).r; float s = exp(-pow((u.x + (u.y - .5) * .25 - sweep) * 5., 2.));
        float r = smoothstep(0., .35, on * 1.35 - abs(u.x - .5) * 2. * .35 - (1. - on) * .2); vec3 c = mix(vec3(.62,.66,.70), vec3(1.15,1.14,1.08), u.y) + vec3(1.5,1.35,1.1) * s * .8; gl_FragColor = vec4(c, a * r * on); }`}));return c.renderOrder=-5,i.add(c),c},t=e("VIDHAN"),n=e("MERTIYA");return{update(s,r){let o=52*Math.tan(i.fov*Math.PI/360),c=o*i.aspect,l=c*.365,u=c*.3;t.position.set(-u,o*.015,-26),n.position.set(u,o*.015,-26);for(let d of[t,n])d.scale.setScalar(l),d.material.uniforms.on.value=s,d.material.uniforms.sweep.value=r-(d===n?1:0),d.visible=s>.004}}}var Sy={vertexShader:"attribute vec4 data; varying float vA; uniform float px; void main(){ vA = data.x; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = data.y * px / -p.z; }",fragmentShader:"varying float vA; uniform vec3 col; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(col * vA, smoothstep(.5, 0., d) * min(vA, 1.)); }"};function wy(i,e){let t=new Pt;t.setAttribute("position",new Mt(new Float32Array(i*3),3).setUsage(vl)),t.setAttribute("data",new Mt(new Float32Array(i*4),4).setUsage(vl));let n=new js(t,new jt({...Sy,transparent:!0,depthWrite:!1,blending:er,uniforms:{px:{value:1},col:{value:new Ce(...e)}}}));return n.frustumCulled=!1,n}function rm(i){let e=wy(i,[.55,.68,.85]),t=Array.from({length:i},()=>({x:(Math.random()-.5)*16,y:(Math.random()-.5)*9,z:Math.random()*11-4,k:Math.random()*9,w:.012+Math.random()**4*.1}));return{mesh:e,update(n,s,r){let a=e.geometry.attributes.position,o=e.geometry.attributes.data;e.material.uniforms.px.value=s,t.forEach((c,l)=>{a.setXYZ(l,c.x+Math.sin(n*.13+c.k)*.6,(c.y+n*.05+4.5)%9-4.5,c.z+Math.cos(n*.1+c.k*2)*.4),o.setXYZW(l,r*(.12+.25*(.5+.5*Math.sin(n*.7+c.k*5))),c.w,0,0)}),a.needsUpdate=o.needsUpdate=!0}}}function am(i){return i.colorSpace=Qn,i.generateMipmaps=!1,i.minFilter=qt,new jt({uniforms:{t:{value:i},turn:{value:0},lamp:{value:1}},side:nn,vertexShader:"varying vec3 p; varying vec3 n; varying vec3 v; void main(){ p = position; vec4 w = modelViewMatrix * vec4(position, 1.); v = -w.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * w; }",fragmentShader:`uniform sampler2D t; uniform float turn, lamp; varying vec3 p, n, v;
      void main(){
        vec2 q = vec2(-p.x, p.y) / 1.16; float r = length(q), S = 132., N = 8.;
        float a = atan(q.y, q.x) / 6.2831853 * S + r * 11.;     // the slices follow a spiral
        float cell = fract(a) * N, frame = floor(cell);          // which frame is printed at this point
        float slit = fract(a - turn), aa = max(fwidth(a), .002);  // where the mask is open
        float open = smoothstep(0., aa, slit) * (1. - smoothstep(1. / N, 1. / N + aa, slit)); open = mix(open, 1. / N, smoothstep(.35, .9, aa));
        vec2 uv = q * .56 + vec2(.5, .47); vec2 inb = step(vec2(.004), uv) * step(uv, vec2(.996));
        float live = floor(mod(turn * N + .5, N));
        vec3 im = mix(vec3(1., 0., 0.), texture2D(t, vec2((clamp(uv.x, .004, .996) + frame) / N, uv.y)).rgb, inb.x * inb.y);
        vec3 near = mix(vec3(1., 0., 0.), texture2D(t, vec2((clamp(uv.x, .004, .996) + live) / N, uv.y)).rgb, inb.x * inb.y);
        float field = .78 + .22 * smoothstep(1., .1, r);
        vec3 paper = vec3(.86, .88, .90) * field;
        vec3 c = paper * im.r * open * 2.6 + paper * near.r * .30;  // light also leaks through the mask
        c = mix(c, vec3(.004), 1. - smoothstep(0., .2, near.r + open * im.r));
        c += vec3(1.6, 5., 3.6) * near.g * .9;
        float ring = smoothstep(.012, .0, abs(r - .965)); c += ring * vec3(.5, .52, .55) * .4;
        float spec = pow(max(0., dot(normalize(n), normalize(normalize(v) + vec3(-.3, .5, .4)))), 60.);
        gl_FragColor = vec4(c * lamp + spec * .0, 1.);
      }`})}function om(i){let e=i.length,t=Math.max(...i),n=new ja,s=new Hn(1,1,1).translate(0,.5,0);n.index=s.index,n.setAttribute("position",s.attributes.position);let r=new Float32Array(e*2);i.forEach((o,c)=>r.set([c/e,Math.sqrt(o/t)],c*2)),n.setAttribute("day",new _i(r,2)),n.instanceCount=e;let a=new st(n,new jt({transparent:!0,uniforms:{on:{value:0},pick:{value:-1},time:{value:0}},vertexShader:`attribute vec2 day; uniform float on, pick, time; varying float vH, vC, vP; void main(){
      float a = day.x * 6.2831853, grow = smoothstep(day.x * .7, day.x * .7 + .3, on); vP = 1. - smoothstep(.0, .0016, abs(day.x - pick)); vC = day.y; vH = position.y;
      float len = (.035 + 1.25 * day.y * (1. + .05 * sin(time * 1.7 + day.x * 60.)) + .10 * vP) * grow; vec3 p = vec3(position.x * mix(.021, .034, vP), 2.42 + position.y * len, position.z * .05 + .02);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x * cos(a) + p.y * sin(a), p.y * cos(a) - p.x * sin(a), p.z, 1.); }`,fragmentShader:`uniform float on; varying float vH, vC, vP; void main(){ vec3 c = mix(vec3(.05,.16,.14), mix(vec3(.10,.85,.60), vec3(1.5,2.6,1.9), vC * vC), step(.001, vC)) * (.45 + .75 * vH);
      gl_FragColor = vec4(mix(c, vec3(3.2, .55, .30), vP), min(1., on * 3.)); }`}));return a.frustumCulled=!1,a.visible=!1,a}function cm(){let i={at:{value:new Le},hole:{value:1},aspect:{value:1},on:{value:0},t:{value:0},time:{value:0},lean:{value:new Le}},e=a=>`varying vec2 q; uniform float aspect; void main(){ q = vec2(position.x * aspect, position.y); gl_Position = vec4(position.xy, ${a}, 1.); }`,t=`varying vec2 q; uniform vec2 at, lean; uniform float hole, aspect, on, t, time;
    float open(){ float k = clamp((t - 1.25) / .85, 0., 1.); return 1. - pow(1. - k, 4.); }
    vec2 mouth(){ float k = clamp(t / 1.15, 0., 1.); return vec2(mix(-aspect - .2, at.x, k), at.y); }
    float size(){ return mix(.085, hole, open()); }`,n=(a,o,c,l)=>{let u=new st(new Dn(2,2),new jt({transparent:!0,depthWrite:!1,depthTest:l,uniforms:i,vertexShader:e(a),fragmentShader:t+c}));return u.frustumCulled=!1,u.renderOrder=o,u.layers.set(1),u.visible=!1,u},s=n(".99999",-30,`void main(){ vec2 p = q - mouth(); float r = length(p) / hole; vec3 c = mix(vec3(.93, .92, .88), vec3(.30, .33, .37), smoothstep(.15, 1.05, r + .10 * p.y / hole));
      c = mix(vec3(.95), c, open()); gl_FragColor = vec4(c, on); }`,!0),r=n("-.99",60,`
    float n1(float x){ float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(fract(sin(i * 127.1) * 43758.5), fract(sin((i + 1.) * 127.1) * 43758.5), f); }
    void main(){
      vec2 p = q - mouth(); float s = size(), o = open(), r = length(p), aa = fwidth(r) * 1.2, inside = 1. - smoothstep(s - aa, s + aa, r);
      // The wall of a tube in perspective: the depth is one divided by the radius. The far rings lean with the pointer.
      vec2 w = p - lean * (s / max(r, s)); float wr = max(length(w), .001), depth = s / wr, ang = atan(w.y, w.x);
      float turn = ang * 7. + depth * 11. + time * .22, land = sin(turn), edge = fwidth(turn) + .10, groove = smoothstep(-edge, edge, land);
      float wall = pow(abs(cos(turn)), 14.) * sign(cos(turn));
      float grain = n1(depth * 260.) * .5 + n1(depth * 71. + 9.) * .5, sheen = .55 + .45 * sin(ang * 2. + 1.1 + time * .1);
      vec3 c = mix(vec3(.060, .070, .085), vec3(.30, .325, .36), groove) * (.55 + .45 * grain) * (.45 + .75 * sheen);
      c += vec3(.75, .80, .86) * max(wall, 0.) * .55; c *= 1. - .75 * max(-wall, 0.);
      c *= pow(depth, 1.75) * 1.5;                                   // the light comes from the far end
      c += vec3(.95, .94, .90) * exp(-(r - s) * 26. / max(s, .1)) * .55;   // the polished lip
      c *= o * smoothstep(1.3, 2.0, t);
      // Dots that stay for a moment behind the running one.
      float dots = 0.; for (int i = 0; i < 4; i++) { float x = mix(-aspect - .2, at.x, (float(i) + .35) / 4.15), born = (float(i) + .35) / 4.15 * 1.15; dots += (1. - smoothstep(.085 - aa, .085 + aa, length(q - vec2(x, at.y)))) * step(born, t) * exp(-(t - born) * 5.5); }
      c += vec3(.95) * min(dots, 1.);
      float plug = inside * (1. - smoothstep(1.2, 1.55, t)); c = mix(c, vec3(.95), plug);   // the running dot is only light
      gl_FragColor = vec4(c, max(1. - inside, plug) * on); }`,!1);return{meshes:[s,r],u:i,get shown(){return i.on.value>.003},update(a,o,c){let l=i;a&&l.on.value<.003&&(l.t.value=c?9:0),l.on.value=a?1:l.on.value*Math.exp(-o*9),!a&&l.on.value<.003&&(l.on.value=0),l.t.value+=o,c||(l.time.value+=o);for(let u of this.meshes)u.visible=l.on.value>0}}}var rd={value:0},hm=1.55;function Ty(i){let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i/(2*hm),s=`${xs.first} ${xs.last}`.toUpperCase(),r=Math.PI/180;t.fillStyle="#000",t.fillRect(0,0,i,i),t.translate(i/2,i/2),t.globalCompositeOperation="lighter";let a=(o,c,l,u,d,f,m=.16)=>{t.fillStyle=o,or(t,c,l*n,(90-u)*r,d*n,{spacing:m,weight:600,flip:f})};return a("#f00",xs.first.toUpperCase(),1.335,218.5,.082,!0),a("#f00",xs.last.toUpperCase(),1.335,245.5,.082,!0),a("#f00","TEN PROJECTS",1.345,65.8,.062,!1),a("#f00","INDIA MADE",1.345,36,.062,!1),a("#0f0",s,1.312,270,.165,!0,.26),a("#0f0","TEN PROJECTS",1.312,214,.085,!0,.2),a("#0f0","INDIA MADE",1.312,326,.085,!0,.2),gs(e,{srgb:!1})}var la="vec3 on = toPart(normalize(vNormal)); float face = smoothstep(.93, .985, abs(on.z)), bevel = (1. - face) * smoothstep(.12, .35, abs(on.z)), side = 1. - face - bevel;",lm="uniform sampler2D uPrint;",um=(i,e)=>`
  vec2 pu = vObj.xy / ${(2*hm).toFixed(2)} + .5; float cutIn = texture2D(uPrint, pu).${i} * step(.9, toPart(normalize(vNormal)).z);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${e}), cutIn);`;function dm({mobile:i}){let e={value:Ty(i?1024:2048)},t={},n=(a,o,c)=>{let l=an(on({metalness:1,...o}),c,"mv-"+a);l.defines.MOVE="",t[a]=l};n("bridge",{color:12896206,roughness:.2},{uniforms:{uPrint:e},pars:lm,color:um("r","1., .60, .16"),rough:`${la}
      const vec2 SD = vec2(.819, .574); vec2 sp = vec2(dot(vObj.xy, SD), dot(vObj.xy, vec2(-SD.y, SD.x))); float st = sp.x / .155, sn = fract(st) - .5, sw = soft(fwidth(st) * 2.5);
      float sq = (sp.y + sn * sn * .13) * 210., sg = (vnoise(vec2(sq, floor(st) * 7. + sn * 2.)) * .65 + vnoise(vec2(sq * 2.3, floor(st) * 3.)) * .35 - .5) * soft(fwidth(sq) * .8);
      roughnessFactor = mix(mix(.05, .32, side), .21 + .20 * sg, face); roughnessFactor = mix(roughnessFactor, .30, cutIn);`,normal:"normal = normalize(normal + face * (1. - cutIn) * toView(vec3(SD * sn * .25 * sw + vec2(-SD.y, SD.x) * sg * .13, 0.)) + vec3(dFdx(cutIn), dFdy(cutIn), 0.) * .5);"}),n("plate",{color:10659245,roughness:.34},{pars:`float perl(vec2 p, out vec2 g){ vec2 q = p * 8.4, id = floor(q); float best = -1e9, r = 0.; g = vec2(0.);
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 c = id + vec2(float(x), float(y)); vec2 o = q - c - vec2(.5 + .5 * mod(c.y, 2.), .5); float l = length(o), rank = c.x + c.y * 97.;
        if (l < .74 && rank > best) { best = rank; r = l; g = o / max(l, .01); } }
      return r; }`,rough:`${la} vec2 pg; float pr = perl(vObj.xy, pg), ring = vnoise(vec2(pr * 46., 3.)); roughnessFactor = mix(mix(.07, .30, side), .24 + .22 * ring, face);`,normal:"float pf = 1. - smoothstep(.3, 1., fwidth(pr) * 46.); normal = normalize(normal + face * toView(vec3(pg * (sin(pr * 70.) * .07 * pf + pr * .11 * soft(fwidth(pr) * 4.)), 0.)));"});let s={rough:`${la} float wr = length(vObj.xy), wn = vnoise(vec2(wr * 260., 1.)) * (1. - smoothstep(.4, 1.2, fwidth(wr) * 260.)); roughnessFactor = mix(mix(.07, .26, side), .15 + .20 * wn, face);`,normal:"normal = normalize(normal + face * toView(vec3(normalize(vObj.xy + 1e-5) * (wn - .5) * .10, 0.)));"};n("brass",{color:16235874,roughness:.2},s),n("violet",{color:12590968,roughness:.2},s),n("rhodium",{color:14080221,roughness:.2},s),n("balance",{color:16759178,roughness:.16},s);let r={rough:`${la} float wr = length(vObj.xy), wa = atan(vObj.y, vObj.x), sl = (wa + wr * 5.) * 95., sf = soft(fwidth(wr) * 140.) * step(.02, wr), wn = (vnoise(vec2(sl, wr * 9.)) - .5) * sf;
      roughnessFactor = mix(mix(.06, .28, side), .20 + .16 * wn, face);`,normal:"vec2 wd = normalize(vObj.xy + 1e-5); normal = normalize(normal + face * toView(vec3(vec2(-wd.y, wd.x) * (wn * .30 + .10 * sin(wa * 2. + wr * 9.)) + wd * wn * .10, 0.)));"};return n("snail",{color:13225171,roughness:.2},r),n("gold_snail",{color:16760412,roughness:.2},r),n("steel_polished",{color:14277600,roughness:.06},Dl(".16",".05")),n("steel_brushed_part",{color:13027534,roughness:.25},{rough:`${la} float bq = dot(vObj.xy, vec2(.5, .866)) * 240., bn = (vnoise(vec2(bq, dot(vObj.xy, vec2(-.866, .5)) * 4.)) - .5) * soft(fwidth(bq) * .8); roughnessFactor = mix(mix(.05, .22, side), .24 + .22 * bn, face);`,normal:"normal = normalize(normal + face * toView(vec3(.5, .866, 0.)) * bn * .14);"}),n("gold_part",{color:16760152,roughness:.1},{}),n("blued",{color:4884202,roughness:.17},{}),n("spring",{color:9413572,roughness:.18},{}),n("hairspring",{color:4881663,roughness:.16},{uniforms:{uSwing:rd},vertexPars:`uniform float uSwing;
`,vertex:"float hr = length(position.xy), hs = clamp((hr - .040) / .175, 0., 1.), ha = -uSwing * hs, hk = 1. - .055 * uSwing * sin(3.14159 * hs); transformed.xy = mat2(cos(ha), sin(ha), -sin(ha), cos(ha)) * position.xy * hk;"}),n("rotor",{color:16103258,roughness:.2},{uniforms:{uPrint:e},pars:lm,color:um("g",".012, .030, .11"),rough:`${la} float wr = length(vObj.xy), ra = (atan(vObj.y, vObj.x) + .16 * sin(wr * 7.)) * 13., rs = fract(ra) - .5, rn = (vnoise(vec2(wr * 230., floor(ra) * 5. + rs * 3.)) - .5) * soft(fwidth(wr) * 190.);
      roughnessFactor = mix(mix(mix(.06, .26, side), .20 + .18 * rn, face), .34, cutIn);`,normal:"vec2 wd = normalize(vObj.xy + 1e-5); normal = normalize(normal + face * (1. - cutIn) * toView(vec3(vec2(-wd.y, wd.x) * rs * .42 + wd * rn * .12, 0.)) + vec3(dFdx(cutIn), dFdy(cutIn), 0.) * .5);"}),n("rotor_web",{color:12896206,roughness:.2},r),n("ruby",{color:7995926,metalness:0,roughness:.03,clearcoat:1,clearcoatRoughness:.02},{light:`
      #if NUM_DIR_LIGHTS > 0
        vec3 rn = toPart(normal), rl = toPart(directionalLights[0].direction); float glow = pow(saturate(.55 - .9 * dot(rn.xy, rl.xy)), 2.) + .25 * (1. - saturate(rn.z));
        totalEmissiveRadiance += vec3(1., .035, .11) * directionalLights[0].color * glow * .24;
      #endif`}),t}var Ds={projects:[{unit:"barrel",x:-.46,y:.72,z:-.245,r:.62,root:.543,face:.0585},{unit:"balance",x:.6186633362380345,y:-.8015819935263288,z:-.16,r:.435,root:.4165,face:.0176},{unit:"crown",x:.11182808916312842,y:.8732208747006922,z:-.06,r:.228,root:.176,face:.0176},{unit:"escape",x:.08805242610448222,y:-.701322021218117,z:-.245,r:.245,root:.115,face:.0115},{unit:"column",x:1.1,y:-.36,z:-.06,r:.225,root:.184,face:-.0024},{unit:"third",x:-.6182004406426997,y:-.3299514445070527,z:-.245,r:.38,root:.34,face:.0126},{unit:"chrono",x:0,y:0,z:-.06,r:.36000000000000004,root:.331,face:.0096},{unit:"fourth",x:-.24874804003872086,y:-.5297136123165683,z:-.16,r:.34400000000000003,root:.304,face:.0116},{unit:"ratchet",x:-.46,y:.72,z:-.06,r:.404,root:.352,face:.0166},{unit:"second",x:-.7997722564713923,y:.11945456980146918,z:-.16,r:.43920000000000003,root:.392,face:.0146}],at:{barrel:[-.46,.72],second:[-.799772,.119455],third:[-.6182,-.329951],fourth:[-.248748,-.529714],escape:[.088052,-.701322],fork:[.343532,-.749595],balance:[.618663,-.801582],ratchet:[-.46,.72],crown:[.111828,.873221],t1:[.450117,.750094],t2:[.682048,.518163],t3:[.90831,.248515],chrono:[0,0],driver:[-.248748,-.529714],coupling:[-.024555,-.44983],column:[1.1,-.36],auto0:[0,0],auto1:[.29523,.305719],auto2:[.541494,.620924],auto3:[.391652,.991797]},teeth:{barrel:80,second:64,second_p:12,third:60,third_p:10,fourth:60,fourth_p:10,escape:15,escape_p:10,ratchet:48,crown:26,t1:19,t2:22,t3:22,driver:45,coupling:39,chrono:120,auto0:36,auto1:32,auto2:32,auto3:32},line:-.18675022996339324,units:["mainplate","barrel","second","third","fourth","escape","fork","balance","bridge","train_bridge","escape_cock","fork_cock","balance_cock","regulator","ratchet","crown","t1","t2","t3","click","click_spring","chrono","driver","coupling","chrono_bridge","column","coupling_lever","lever_post","brake","levers","keyless","rotor","winding"],screws:[{unit:"mainplate",x:-.7149999999999997,y:1.2384163274117472,z:-.314,s:.8,blued:!1,a:2.2437359270908086},{unit:"mainplate",x:-1.4082750868074574,y:-.24831689406371057,z:-.314,s:.8,blued:!1,a:2.6712376101473403},{unit:"mainplate",x:-1.1268553776576125,y:-.8803959097156911,z:-.314,s:.8,blued:!1,a:.8511170667940178},{unit:"mainplate",x:.32168000771172683,y:-1.3933491926428863,z:-.314,s:.8,blued:!1,a:2.590051285908533},{unit:"mainplate",x:1.3063700044289193,y:-.5816333995983942,z:-.314,s:.8,blued:!1,a:3.080370296788934},{unit:"mainplate",x:1.3875228885746749,y:.34594831070752485,z:-.314,s:.8,blued:!1,a:1.4025727210894807},{unit:"bridge",x:-1.17,y:.8,z:-.115,s:1,blued:!0,a:.3390000000000022},{unit:"bridge",x:.22,y:1.31,z:-.115,s:1,blued:!0,a:.4390367320510329},{unit:"bridge",x:.82,y:1.02,z:-.115,s:1,blued:!0,a:1.6000367320510342},{unit:"bridge",x:1.22,y:.47,z:-.115,s:1,blued:!0,a:1.556629385640825},{unit:"bridge",x:1.37,y:-.28,z:-.115,s:1,blued:!0,a:.6098146928204145},{unit:"train_bridge",x:-1.3136254929915332,y:.2080578385035072,z:-.115,s:1,blued:!0,a:2.144753869320116},{unit:"train_bridge",x:-1.2053893567587446,y:-.5620822881151301,z:-.115,s:1,blued:!0,a:.6695075655321858},{unit:"train_bridge",x:-.8188297621831253,y:-1.0480543022969404,z:-.115,s:1,blued:!0,a:1.2386959021059063},{unit:"train_bridge",x:-.25377596385080436,y:-1.305564153985393,z:-.115,s:1,blued:!0,a:2.5052292761900254},{unit:"train_bridge",x:-.739254745464993,y:.1702347909667058,z:-.08900000000000001,s:.26,blued:!0,a:2.776231845015572},{unit:"train_bridge",x:-.874007973513479,y:.14647416112419703,z:-.08900000000000001,s:.26,blued:!0,a:1.5287902890097769},{unit:"train_bridge",x:-.7860540504357048,y:.04165475731350474,z:-.08900000000000001,s:.26,blued:!0,a:1.0073585451788443},{unit:"train_bridge",x:-.5576829296363005,y:-.2791712233418161,z:-.08900000000000001,s:.26,blued:!0,a:2.2548919953302278},{unit:"train_bridge",x:-.6924361576847865,y:-.30293185318432486,z:-.08900000000000001,s:.26,blued:!0,a:1.0074504393244315},{unit:"train_bridge",x:-.6044822346070122,y:-.40775125699501713,z:-.08900000000000001,s:.26,blued:!0,a:.48601869549349885},{unit:"escape_cock",x:.03,y:-1.27,z:-.115,s:.94,blued:!0,a:1.8299632679489655},{unit:"fork_cock",x:.375,y:-.41,z:-.207,s:.52,blued:!0,a:1.3280926535897937},{unit:"balance_cock",x:1.205,y:-.705,z:-.08,s:.9,blued:!0,a:.971000000000001},{unit:"balance_cock",x:1.13,y:-.895,z:-.08,s:.9,blued:!0,a:1.456092653589792},{unit:"regulator",x:1.085,y:-.7,z:-.044000000000000004,s:.4,blued:!0,a:.15050000000000008},{unit:"ratchet",x:-.46,y:.72,z:-.048,s:1.25,blued:!0,a:1.4924073464102054,spin:8},{unit:"crown",x:.0823832254344575,y:.8562208747006922,z:-.052,s:.44,blued:!0,a:.6806712940798434,spin:2},{unit:"crown",x:.14127295289179934,y:.8902208747006922,z:-.052,s:.44,blued:!0,a:1.487966304518439,spin:2},{unit:"t1",x:.4501174326460554,y:.7500936231034515,z:-.048,s:.66,blued:!1,a:2.187118513995136},{unit:"t2",x:.6820484568752431,y:.518162598874264,z:-.048,s:.66,blued:!1,a:1.3057806219242245},{unit:"t3",x:.9083096954849049,y:.2485149548963837,z:-.048,s:.66,blued:!1,a:3.1059914692100783},{unit:"click",x:-.965,y:1.015,z:-.049999999999999996,s:.52,blued:!0,a:1.0804073464102064},{unit:"click_spring",x:-.5,y:1.285,z:-.054,s:.44,blued:!0,a:1.188722039230619},{unit:"chrono_bridge",x:-.4,y:.26,z:-.024,s:.66,blued:!0,a:3.1075926535897933},{unit:"chrono_bridge",x:.4,y:.26,z:-.024,s:.66,blued:!0,a:2.664407346410207},{unit:"column",x:1.1,y:-.36,z:-.055999999999999994,s:.92,blued:!0,a:.8924073464102085,spin:4},{unit:"coupling_lever",x:.42,y:-.33,z:-.031,s:.56,blued:!0,a:2.5445926535897927},{unit:"brake",x:.63,y:-.165,z:-.043,s:.54,blued:!0,a:2.7675},{unit:"levers",x:1.33,y:-.14,z:-.053,s:.5,blued:!0,a:1.8718146928204131},{unit:"levers",x:.84,y:-.128,z:-.057999999999999996,s:.36,blued:!0,a:1.5696073464102067},{unit:"keyless",x:1.06,y:.33,z:-.168,s:.48,blued:!0,a:1.9762220392306205},{unit:"keyless",x:1.3,y:.2,z:-.168,s:.52,blued:!0,a:2.2852220392306215},{unit:"rotor",x:.058,y:0,z:-.43,s:.44,blued:!0,a:.4234},{unit:"rotor",x:-.02899999999999999,y:.05022947341949745,z:-.43,s:.44,blued:!0,a:.3458471549564217},{unit:"rotor",x:-.029000000000000026,y:-.05022947341949743,z:-.43,s:.44,blued:!0,a:2.3723454986333716}],jewels:[{unit:"mainplate",x:-.7997722564713923,y:.11945456980146918,z:-.282,s:1,gold:!0},{unit:"mainplate",x:-.6182004406426997,y:-.3299514445070527,z:-.32,s:1,gold:!0},{unit:"mainplate",x:-.24874804003872086,y:-.5297136123165683,z:-.282,s:1,gold:!0},{unit:"mainplate",x:.08805242610448222,y:-.701322021218117,z:-.32,s:.9,gold:!0},{unit:"mainplate",x:.3435317532058222,y:-.7495953412183671,z:-.32,s:.8,gold:!0},{unit:"mainplate",x:.6186633362380345,y:-.8015819935263288,z:-.32,s:1.15,gold:!0},{unit:"mainplate",x:.2952298074450739,y:.30571941514392675,z:-.282,s:.8,gold:!0},{unit:"mainplate",x:.5414943975753372,y:.6209237165866156,z:-.282,s:.8,gold:!0},{unit:"mainplate",x:.3916517602089724,y:.9917972584133306,z:-.282,s:.8,gold:!0},{unit:"bridge",x:0,y:0,z:-.09100000000000001,s:1,gold:!0},{unit:"train_bridge",x:-.7997722564713923,y:.11945456980146918,z:-.09100000000000001,s:1,gold:!0},{unit:"train_bridge",x:-.6182004406426997,y:-.3299514445070527,z:-.09100000000000001,s:1,gold:!0},{unit:"train_bridge",x:-.24874804003872086,y:-.5297136123165683,z:-.09100000000000001,s:1,gold:!0},{unit:"escape_cock",x:.08805242610448222,y:-.701322021218117,z:-.09100000000000001,s:.86,gold:!0},{unit:"fork_cock",x:.3435317532058222,y:-.7495953412183671,z:-.199,s:.48,gold:!0},{unit:"regulator",x:.6186633362380345,y:-.8015819935263288,z:-.04,s:1.05,gold:!0},{unit:"chrono_bridge",x:0,y:0,z:-.009000000000000001,s:.72,gold:!0},{unit:"coupling_lever",x:-.024554686634980866,y:-.4498303206368574,z:-.031,s:.42,gold:!0}]};var ur=Math.PI*2,od=(i,e,t)=>Math.max(e,Math.min(t,i)),ii=i=>(i=od(i,0,1),i*i*(3-2*i)),{at:ua,teeth:Ut}=Ds,Ay={crystal:[5.6,0],bezel:[4.8,.08],hands:[4.32,.16],dial:[3.9,.24],chrono_bridge:[2.85,.36],regulator:[2.65,.4],coupling_lever:[2.52,.42],brake:[2.48,.44],levers:[2.44,.44],click:[2.48,.44],click_spring:[2.44,.44],ratchet:[2.24,.5],crown:[2.24,.5],t1:[2.2,.51],t2:[2.2,.51],t3:[2.2,.51],chrono:[2.26,.5],column:[2.24,.5],driver:[2.18,.52],coupling:[2.24,.5],balance_cock:[1.62,.6],lever_post:[1.6,.6],bridge:[1.5,.62],train_bridge:[1.5,.62],escape_cock:[1.5,.62],balance:[.8,.78],second:[.8,.78],fourth:[.8,.78],fork_cock:[.55,.82],third:[.42,.88],escape:[.42,.88],fork:[.4,.88],barrel:[.36,.9],winding:[.42,.89],keyless:[.2,.92],mainplate:[-.35,1],rotor:[-1,.8],case:[-1.6,.4],caseback:[-2.5,0]},fm=.34;function yo(i,e){let[t,n]=Ay[i];return t*(ii((e-fm*n)/(1-fm))+Math.max(0,e-1))}var pm=.26,Nl=["train_bridge","driver","coupling","coupling_lever"],Fl=["chrono_bridge","coupling_lever","brake","levers","click","click_spring","ratchet","crown","t1","t2","t3","chrono","column","coupling","lever_post","bridge"],mm={barrel:{off:Fl,lift:["second",...Nl]},balance:{off:[],lift:["balance_cock","regulator"]},crown:{off:[],lift:[]},escape:{off:["escape_cock","coupling","coupling_lever","driver"],lift:["fourth","balance","balance_cock","regulator","train_bridge"]},column:{off:[],lift:["coupling_lever","brake"]},third:{off:Nl,lift:["second","fourth",...Fl]},chrono:{off:[],lift:["chrono_bridge","coupling_lever","brake"]},fourth:{off:Nl,lift:Fl},ratchet:{off:[],lift:[]},second:{off:Nl,lift:Fl}},Ry={barrel:6,balance:5.4,crown:4.7,escape:4.4,column:4.7,third:5.6,chrono:5.2,fourth:5.4,ratchet:5.4,second:5.8},ti=(i,e)=>Math.atan2(ua[e][1]-ua[i][1],ua[e][0]-ua[i][0]),ni=(i,e,t,n)=>n+Math.PI-ur*(.5-(n-i)*e/ur)/t,ad=4,Cy=1.9,gm=.0873,Py=.07/.21,xm=Ds.line-Math.PI/6-.116,Vi=9,lr=2.5,bm=ur/Ut.chrono;function vm({root:i,mats:e,mobile:t}){let n=E=>i.getObjectByName(E),s=n("movement"),r={};for(let E of Ds.units)r[E]={node:n("u_"+E),z:0,y:0,x:0,away:0};let a=Ds.projects.map((E,D)=>{let k=n(`gear_${D}`),H=.055,O=E.root,W=new st(new Ks(O-H,O,96),new $n({color:1182725,roughness:.7,transparent:!0,alphaMap:tm(cr[D].name,E,t?512:1024),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));W.position.z=E.face,W.receiveShadow=!0,k.add(W);let L=new st(new ui(E.r+.02,E.r+.02,.12,24),new Xt({visible:!1}));return L.rotation.x=Math.PI/2,L.userData={kind:"gear",index:D},k.add(L),{o:k,hit:L,unit:E.unit,base:k.position.clone(),view:Ry[E.unit],lift:0}}),o=[],c=new Xe,l=new Ln,u=new G,d=new G,f=new G(0,0,1);function m(E,D,k,H){let O=n(E),W=O.isMesh?[O]:O.children.filter(L=>L.isMesh);for(let L of W){let N=new qs(L.geometry,k(L.userData.src),D.length);N.frustumCulled=!1,N.castShadow=N.receiveShadow=!0,s.add(N),o.push({m:N,list:D,rise:H})}}m("proto_screw",Ds.screws.filter(E=>E.blued),()=>e.blued,pm),m("proto_screw",Ds.screws.filter(E=>!E.blued),()=>e.steel_polished,pm),m("proto_jewel",Ds.jewels,E=>e[E],0);let g=["proto_screw","proto_jewel"].map(n);for(let E of g)E.removeFromParent();let y=E=>a.reduce((D,k)=>mm[k.unit].lift.includes(E)?Math.max(D,k.lift):D,0),x={e:0,u:0,t:0,open:-1};function p(E){let{e:D,u:k}=x,H=a[x.open]?.unit,O=1-od(k,0,1);for(let[L,N]of Object.entries(r)){let X=H&&mm[H].off.includes(L)?1:0;N.away+=(X-N.away)*(1-Math.exp(-E*7)),Math.abs(X-N.away)<.001&&(N.away=X);let Q=y(L),de=Q>.3?ii((Q-.3)/.62):0,q=N.away*k;N.z=yo(L,D)*O+Math.max(1.7*ii(q*1.6),Q*1.35),N.y=9*Math.max(ii((q-.25)/.75),de),N.x=L==="keyless"?.34*O*ii((D-.7)/.3):0,N.node.position.set(N.x,N.y,N.z),N.node.visible=N.y<8.8}yn.uSeat.value=1-O*ii(D*1.6);let W=O*ii((D-.45)/.55);for(let{m:L,list:N,rise:X}of o)N.forEach((Q,de)=>{let q=r[Q.unit],Z=Q.spin===void 0?null:a[Q.spin],{x:ie,y:me,a:ae=0}=Q;if(Z){let fe=Z.base,Ue=Z.o.rotation.z,he=Q.x-fe.x,Oe=Q.y-fe.y;ie=fe.x+he*Math.cos(Ue)-Oe*Math.sin(Ue),me=fe.y+he*Math.sin(Ue)+Oe*Math.cos(Ue),ae+=Ue}if(Q.unit==="rotor"){let fe=v.rotation.z;ie=Q.x*Math.cos(fe)-Q.y*Math.sin(fe),me=Q.x*Math.sin(fe)+Q.y*Math.cos(fe),ae+=fe}u.set(ie+q.x,me+q.y,Q.z+q.z+(Z?Z.lift:0)+X*W*(.6+.4*Q.s)),l.setFromAxisAngle(f,ae+X*W*9),c.compose(u,l,d.setScalar(q.node.visible?Q.s:0)),L.setMatrixAt(de,c)}),L.instanceMatrix.needsUpdate=!0}let v=n("rotor"),S=n("fork"),M=n("click"),A=n("brake"),b=n("coupling_lever"),h=Object.fromEntries(["t1","t2","t3","driver","coupling","auto0","auto1","auto2","auto3"].map(E=>[E,n(E)])),_=[ua.coupling[0]-b.position.x,ua.coupling[1]-b.position.y],C=Object.fromEntries(a.map(E=>[E.unit,E.o.rotation])),R=E=>{let D=E*(ur/30)+xm;return ni(D,Ut.escape_p,Ut.fourth,ti("escape","fourth"))},U=E=>ni(ni(E,Ut.driver,Ut.coupling,ti("driver","coupling")),Ut.coupling,Ut.chrono,ti("coupling","chrono"));function z(E,D,k){let H=x.t+E*D;D>.98&&E<.06&&(H+=(((k-H+.5)%1+1)%1-.5)*Math.min(1,E*1.5)),x.t=H;let O=H*ad,W=Math.round(O),L=Cy*D*Math.sin(Math.PI*O),N=od(L*Py/gm,-1,1),X=W-1+(W%2?1-N:1+N)/2;C.balance.z=L,rd.value=L,S.rotation.z=-N*gm,C.escape.z=X*(ur/30)+xm;let Q=C.fourth.z=ni(C.escape.z,Ut.escape_p,Ut.fourth,ti("escape","fourth")),de=C.third.z=ni(Q,Ut.fourth_p,Ut.third,ti("fourth","third")),q=C.second.z=ni(de,Ut.third_p,Ut.second,ti("third","second"));C.barrel.z=ni(q,Ut.second_p,Ut.barrel,ti("second","barrel"));let Z=Math.floor(H/(Vi+lr)),ie=H-Z*(Vi+lr),me=ii((ie-Vi)/.14)*(1-ii((ie-Vi-lr+.14)/.14));C.column.z=(Z*2+ii((ie-Vi)/.14)+ii((ie-Vi-lr+.14)/.14))*(ur/12),b.rotation.z=.045*me,A.rotation.z=-.055*(1-me);let ae=b.rotation.z;h.coupling.position.x=b.position.x+_[0]*Math.cos(ae)-_[1]*Math.sin(ae),h.coupling.position.y=b.position.y+_[0]*Math.sin(ae)+_[1]*Math.cos(ae),h.driver.rotation.z=Q,h.coupling.rotation.z=ni(Q,Ut.driver,Ut.coupling,ti("driver","coupling"));let fe=qe=>Math.round(qe*(U(R(ad*lr))-U(R(0)))/bm)*bm,Ue=U(R((Z*(Vi+lr)+Vi)*ad))-fe(Z);C.chrono.z=ie<Vi?U(Q)-fe(Z):Ue+(U(Q)-fe(Z+1)-Ue)*ii((ie-Vi-lr+.14)/.14),v.rotation.z=.42*Math.sin(H*.42)+.16*Math.sin(H*.97+1);let he=H*.1,Oe=((he-2.6)*Ut.ratchet/ur%1+1)%1;h.auto0.rotation.z=v.rotation.z;for(let[qe,St]of[["auto0","auto1"],["auto1","auto2"],["auto2","auto3"]])h[St].rotation.z=ni(h[qe].rotation.z,Ut[qe],Ut[St],ti(qe,St));C.ratchet.z=he,M.rotation.z=-.07*Oe*ii((1-Oe)*8);let ke=C.crown.z=ni(he,Ut.ratchet,Ut.crown,ti("ratchet","crown")),be=h.t1.rotation.z=ni(ke,Ut.crown,Ut.t1,ti("crown","t1")),tt=h.t2.rotation.z=ni(be,Ut.t1,Ut.t2,ti("t1","t2"));h.t3.rotation.z=ni(tt,Ut.t2,Ut.t3,ti("t2","t3"))}return{gears:a,explode(E,D){x.e=E,x.u=D},turn(E,D,k,H){if(!s.visible){x.t+=E*D;return}z(E,D,k),x.open=H,p(E)}}}var si=Math.PI*2,_m=/^(case|bracelet)/,ym=[/hand_(hour|minute|second|cap)/,/bezel|pip/,/markers|hand_/,/dial|rehaut|day/],Mm={dial:1.5,subdial:1.5,sky:.34,bezel_insert:1.95};function Iy(i){let e=i.geometry.clone();for(let s of["position","normal"]){let r=e.attributes[s],a=new Float32Array(r.count*3);for(let o=0;o<r.count;o++)a[o*3]=r.getX(o),a[o*3+1]=r.getY(o),a[o*3+2]=r.getZ(o);e.setAttribute(s,new Mt(a,3))}let t=e.attributes.color,n=new Uint8Array(e.attributes.position.count*4).fill(255);if(e.deleteAttribute("color"),t)for(let s=0;s<t.count;s++)n[s*4]=Math.round(t.getX(s)*255),n[s*4+1]=Math.round(t.getY(s)*255);return e.setAttribute("ao",new Mt(n,4,!0)),i.updateMatrix(),e.applyMatrix4(i.matrix),i.parent.isGroup&&(i.parent.updateMatrix(),e.applyMatrix4(i.parent.matrix)),i.position.set(0,0,0),i.quaternion.identity(),i.scale.setScalar(1),i.updateMatrix(),i.geometry=e,e}var Ly=(i,e)=>Math.abs(i)<.4&&e<-.3?[i,e+.745]:[i-Math.sign(i)*.745,e],Dy={linear:()=>[1,0],circular:(i,e)=>[i,e],sunray:(i,e)=>[-e,i],azurage:Ly};function cd(i,e){let t=i.attributes.position,n=i.attributes.normal,s=new Float32Array(t.count*4),r=new G,a=new G;for(let o=0;o<t.count;o++)r.fromBufferAttribute(n,o),a.set(...Dy[e](t.getX(o),t.getY(o)),0),a.addScaledVector(r,-a.dot(r)),a.lengthSq()<1e-4&&a.set(0,0,1).addScaledVector(r,-r.z),a.normalize(),s.set([a.x,a.y,a.z,1],o*4);i.setAttribute("tangent",new Mt(s,4))}async function Sm(i,{mobile:e}){await Promise.all(["500 40px Jost","600 40px Jost",'italic 500 40px "Bodoni Moda"'].map(E=>document.fonts.load(E)));let n=await new Cl().setMeshoptDecoder(Vp).loadAsync("/watch/assets/watch.glb?v=2a62f96e45"),s=am(await new Ys().loadAsync("/watch/assets/figure.png")),r=Zp(e?1536:3072),a=$p(e?2048:4096),o={...Kp({dialTex:r,bezelTex:a,backTex:em(2048),wallTex:nm()}),dialPrint:r,bezelPrint:a},c=Yp(i.cube),l=dm({mobile:e}),u=n.scene.getObjectByName("watch"),d=[];u.traverse(E=>{E.isMesh&&d.push(E)});for(let E of d){let D=E.material.name,k=Iy(E),H=E.name+" "+(E.parent?.name||""),O=_m.test(E.name)||_m.test(E.parent?.name||""),W=E;for(;W.parent&&W.name!=="movement";)W=W.parent;if(W.name==="movement"?E.material=l[D]:D==="steel_brushed"?(E.material=H.includes("back_ring")?o.back_ring:/rehaut/.test(H)?o.wall:O?o.steel_linear:o.steel_circular,cd(k,O?"linear":"circular")):D==="crystal"?E.material=c:D==="back_disc"?E.material=s:D==="lume"&&/hand_minute/.test(H)?E.material=o.lume_hand:D==="lume"&&H.includes("pip")?E.material=o.pip:D==="white_gold"&&/hand_(project|year)/.test(H)&&!/_dial/.test(H)?E.material=o.blued:D==="white_gold"&&/hand_(hour|minute|second)/.test(H)?E.material=o.hand:E.material=o[D]||o.steel_polished,D==="dial"&&cd(k,"sunray"),D==="subdial"&&cd(k,"azurage"),Mm[D]){let N=k.attributes.position,X=new Float32Array(N.count*2),Q=Mm[D];for(let de=0;de<N.count;de++)X[de*2]=N.getX(de)/(2*Q)+.5,X[de*2+1]=N.getY(de)/(2*Q)+.5;k.setAttribute("uv",new Mt(X,2))}E.userData.src=D,E.userData.real=E.material;let L=ym.findIndex(N=>N.test(H));E.renderOrder=L<0?0:(L-ym.length)/10,E.castShadow=D!=="crystal",E.receiveShadow=D!=="crystal"}for(let E of d)E.parent.isGroup&&(E.parent.position.set(0,0,0),E.parent.quaternion.identity(),E.parent.scale.setScalar(1));let f=d.filter(E=>/dial$/.test(E.userData.src)),m=E=>u.getObjectByName(E),g=Object.fromEntries(["case","bezel","crystal","crown","valve","pusher_start","pusher_reset","dial","hands","hand_hour","hand_minute","hand_second","hand_project","hand_year","day","day_dial","movement","mainplate","caseback","back_disc","bracelet_top","bracelet_bottom"].map(E=>[E,m(E)])),y={};for(let[E,D]of Object.entries(g))y[E]=D.position.clone();let x=vm({root:u,mats:l,mobile:e}),{gears:p}=x,v=[],S=(E,D,k,H,O)=>{let W=new st(E,new Xt({visible:!1}));return W.userData={kind:k},H&&W.position.set(...H),O&&W.rotation.set(...O),D.add(W),v.push(W),W};S(new ui(.42,.42,.7,12),g.crown,"crown",[2.25,0,0],[0,0,Math.PI/2]),S(new ui(.32,.32,.6,12),g.valve,"valve",[2.3,0,0],[0,0,Math.PI/2]);let M=[["pusher_start",1],["pusher_reset",-1]],A={pusher_start:0,pusher_reset:0};for(let[E,D]of M)S(new za(.27,12,8),g[E],E,[2.27*.875,D*2.27*.485,0]);let b=await Promise.all(im.map(async(E,D)=>{let k=[1,2,4,5][D],H=k/12*si,O=new Mn,W=await new jr().loadAsync(`/watch/assets/logos/${E.logo}.png`),L=document.createElement("canvas");L.width=L.height=256;let N=L.getContext("2d");N.drawImage(W,72,5,1,1,0,0,256,256),N.drawImage(W,34,34,188,188);let X=new Li(L);X.colorSpace=Gt,X.anisotropy=8;let Q=new st(new ui(.15,.158,.016,64).rotateX(Math.PI/2),new $n({color:15263980,metalness:1,roughness:.12})),de=new st(new as(.139,64),new $n({map:X,roughness:.5,emissive:16777215,emissiveMap:X,emissiveIntensity:.12}));de.position.z=.0085,O.add(Q,de),O.position.set(1.245*Math.sin(H),1.245*Math.cos(H),.049),O.scale.setScalar(.001),O.visible=!1,g.dial.add(O);let q=S(new as(.2,24),O,"job",[0,0,.02]);return q.userData.index=D,{o:O,face:de,hour:k,s:0,speed:{s:0}}}));S(new Ks(1.56,2.12,48),g.bezel,"bezel",[0,0,.5]),S(new as(1.5,48),g.dial,"dial",[0,0,.02]);let h={steel_polished:12172486,steel_brushed:9277592,dial:16777215,subdial:16777215,sky:16777215,bezel_insert:16777215,lume:15001812,white_gold:14211808,red:12849672,gold:15773770,moon:15132910},_=(E,D,k)=>{let H=document.createElement("canvas");H.width=H.height=D;let O=H.getContext("2d");O.fillStyle=k,O.fillRect(0,0,D,D),O.drawImage(E,0,0,D,D);let W=new Li(H);return W.colorSpace=Gt,W.anisotropy=4,W},C={};function R(E,D){let k=E+D;if(C[k])return C[k];let H={color:h[E]??7830146};return(E==="dial"||E==="subdial")&&(H.map=_(o.dialPrint.image,[0,96,256,1024][D],E==="dial"?"#0c2c66":"#07183a")),E==="sky"&&(H.map=_(Qp(256),[0,32,64,256][D],"#000")),E==="bezel_insert"&&(H.map=_(o.bezelPrint.image,[0,128,384,1024][D],"#0a1024")),C[k]=D===1?new Ga({...H,flatShading:!0}):D===2?new Ha({...H,shininess:60,specular:8947848}):new $n({...H,metalness:/steel|gold|moon/.test(E)?1:0,roughness:.42})}let U=new G,z=!0;return{root:u,P:g,rest:y,gears:p,hits:v,pressed:A,jobs:b,mats:o,crystal:c,shared:yn,disc:s,generation(E){for(let D of d){let{src:k,real:H}=D.userData;k==="crystal"?D.visible=z=E>2:D.material=E>3||k==="back_disc"?H:R(k,E)}},explode(E,D=0,k=0,H=0){let O=(L,N=yo(L,E))=>{g[L].position.z=y[L].z+N},W=yo("case",E)*(1-D)-.55*E*D;yn.uClosed.value=Math.max(0,1-E*5);for(let L of f)L.castShadow=E<.02;g.movement.visible=E>.002,!e&&i.key&&jp(i.key,2.45+E*(3.4*(1-D)+.35*D));for(let L of["crystal","bezel","hands","dial"])O(L);O("caseback",yo("caseback",E)*(1-D)-1.9*E*D);for(let L of["case","crown","valve","pusher_start","pusher_reset","bracelet_top","bracelet_bottom"])O(L,W);x.explode(E,D);for(let L of["crystal","hands","dial"])g[L].position.y=y[L].y+D*9,g[L].visible=D<.93&&(L!=="crystal"||z);g.bezel.position.set(k*D,H*D,g.bezel.position.z*(1-D)+.75*D),g.crown.position.x=y.crown.x+E*.5;{let L=g.crown.rotation.x;g.crown.position.y=y.crown.y-.03*Math.sin(L),g.crown.position.z-=.03*(1-Math.cos(L))}for(let[L,N]of M){let X=A[L]*.05;g[L].position.x=y[L].x+E*.3-.875*X,g[L].position.y=y[L].y-N*.485*X}g.valve.position.x=y.valve.x-E*.43,g.valve.position.y=y.valve.y+E*.25,g.bracelet_top.position.y=y.bracelet_top.y+E*.5,g.bracelet_bottom.position.y=y.bracelet_bottom.y-E*.5},turnGears:x.turn,setTime(E,D){g.hand_hour.rotation.z=-(E/12)*si,g.hand_minute.rotation.z=-E*si,g.hand_second.rotation.z=-(D/60)*si,yn.uHands.value.set(g.hand_hour.rotation.z%si,g.hand_minute.rotation.z%si,g.hand_second.rotation.z%si,0)},setCounters({project:E,year:D,hour:k}){g.hand_project.rotation.z=-(E/10)*si,g.hand_year.rotation.z=-((D-2021)/6)*si,g.day.rotation.z=(.5-k/24)*si,yn.uCount.value.set(g.hand_project.rotation.z%si,g.hand_year.rotation.z%si),yn.uDay.value=g.day.rotation.z%si},pip(){let E=Math.PI/3;return U.set(1.752*Math.cos(E),1.752*Math.sin(E),.51).applyMatrix4(g.bezel.matrixWorld)}}}var Mo=Math.PI*2,Ny=[{p:[0,2.85,1.4],c:[1,.86,.62],k:.55},{p:[0,2.85,-3.6],c:[1,.84,.58],k:.5},{p:[0,1.35,-5],c:[.25,.62,.95],k:1.6},{p:[-3.1,1.2,-2.2],c:[.12,.85,.42],k:1.5},{p:[3.7,2.3,-.6],c:[1.1,.12,.08],k:1.4}],Fy=[.055,.065,.085];function Uy(i,e){let t=[...Fy];for(let s of Ny){let r=[s.p[0]-i[0],s.p[1]-i[1],s.p[2]-i[2]],a=r[0]**2+r[1]**2+r[2]**2,o=Math.sqrt(a)||1,c=Math.max(.06,(r[0]*e[0]+r[1]*e[1]+r[2]*e[2])/o)/(1+s.k*a)*2.3;for(let l=0;l<3;l++)t[l]+=s.c[l]*c}let n=Math.min(1,.55+.45*Math.min(1,i[1]/.7));return t.map(s=>s*n)}var Ul=(i,e=64,t=64)=>{let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let s=new Li(n);return s.colorSpace=Gt,s.wrapS=s.wrapT=vn,s.generateMipmaps=!1,s.minFilter=s.magFilter=qt,s},Wi=(i,e,t,n,s,r=900)=>{i.fillStyle=n,i.fillRect(0,0,e,t);for(let a=0;a<r;a++)i.fillStyle=Math.random()>.5?`rgba(255,255,255,${Math.random()*s})`:`rgba(0,0,0,${Math.random()*s})`,i.fillRect(Math.random()*e|0,Math.random()*t|0,1+(Math.random()*2|0),1)},Oy={wall:(i,e,t)=>{Wi(i,e,t,"#8d8f8a",.16),i.fillStyle="rgba(0,0,0,.45)",i.fillRect(0,0,e,1),i.fillRect(0,0,1,t),i.fillStyle="rgba(255,255,255,.2)",i.fillRect(1,1,e,1),i.fillStyle="#4a4c4a";for(let[n,s]of[[5,5],[58,5],[5,58],[58,58]])i.fillRect(n,s,2,2)},stripe:(i,e,t)=>{Wi(i,e,t,"#c9a227",.12),i.fillStyle="#16171a";for(let n=-2;n<5;n++)i.beginPath(),i.moveTo(n*22,t),i.lineTo(n*22+11,t),i.lineTo(n*22+43,0),i.lineTo(n*22+32,0),i.fill()},floor:(i,e,t)=>{Wi(i,e,t,"#5a5d63",.2),i.fillStyle="rgba(0,0,0,.5)";for(let n=0;n<64;n+=32)i.fillRect(n,0,1,t),i.fillRect(0,n,e,1);i.fillStyle="rgba(255,255,255,.08)",i.fillRect(1,1,31,31),i.fillRect(33,33,31,31)},ceil:(i,e,t)=>{Wi(i,e,t,"#4b4e55",.12),i.fillStyle="rgba(0,0,0,.5)",i.fillRect(0,0,e,3),i.fillRect(0,0,3,t)},crate:(i,e,t)=>{Wi(i,e,t,"#6f7a4c",.18),i.strokeStyle="#3b4128",i.lineWidth=5,i.strokeRect(2,2,60,60),i.fillStyle="#e4e0cb",i.font="bold 22px Jost",i.textAlign="center",i.fillText("VM",32,34),i.font="bold 9px Jost",i.fillText("HANDLE",32,45),i.fillText("WITH CARE",32,54)},metal:(i,e,t)=>{Wi(i,e,t,"#6d7078",.12);for(let n=0;n<t;n+=8)i.fillStyle="rgba(0,0,0,.28)",i.fillRect(0,n,e,1),i.fillStyle="rgba(255,255,255,.12)",i.fillRect(0,n+1,e,1)},door:(i,e,t)=>{Wi(i,e,t,"#50647a",.12),i.strokeStyle="#26313d",i.lineWidth=3,i.strokeRect(4,4,56,56),i.fillStyle="#1a222b",i.fillRect(14,10,36,14),i.fillStyle="#d7e4ee",i.font="bold 10px Jost",i.textAlign="center",i.fillText("BLOG",32,44),i.fillStyle="#d33",i.fillRect(50,34,4,8)},wood:(i,e,t)=>{Wi(i,e,t,"#6a4527",.14),i.fillStyle="rgba(0,0,0,.2)";for(let n=0;n<t;n+=7)i.fillRect(0,n,e,1)},plastic:(i,e,t)=>Wi(i,e,t,"#b9b29c",.08),rack:(i,e,t)=>{Wi(i,e,t,"#22252b",.1);for(let n=4;n<62;n+=10){i.fillStyle="#383c45",i.fillRect(4,n,56,7),i.fillStyle="#0b0c0e";for(let s=24;s<58;s+=4)i.fillRect(s,n+2,2,3)}},poster1:(i,e,t)=>{i.fillStyle="#d8402a",i.fillRect(0,0,e,t),i.fillStyle="#f3e3c0",i.beginPath(),i.arc(32,26,15,0,Mo),i.fill(),i.fillStyle="#17120f",i.beginPath(),i.moveTo(20,64),i.lineTo(29,26),i.lineTo(35,26),i.lineTo(44,64),i.fill(),i.beginPath(),i.arc(32,22,5,0,Mo),i.fill(),i.fillStyle="#f3e3c0",i.font="bold 9px Jost",i.textAlign="center",i.fillText("PRODUCT",32,53),i.fillText("MARKET FIT",32,61)},poster2:(i,e,t)=>{i.fillStyle="#eceae4",i.fillRect(0,0,e,t),i.fillStyle="#111",i.beginPath(),i.arc(32,27,12,0,Mo),i.fill(),i.fillStyle="#eceae4",i.font="bold 15px Jost",i.textAlign="center",i.fillText("1",32,32),i.fillStyle="#111",i.font="bold 9px Jost",i.fillText("MORE",32,51),i.fillText("THING",32,60)}};function ky(i){let e=[[2.2,10,8,9.5,14.5,9,13.6,4.6,10.6,6.2],[2.2,11,7,13.5,13.5,15,15.6,11.4,12.4,11.2],[1.6,11.5,4.5,15.5,8.5,19.5,12.2,17.6,9.6,15.6],[.7,12,1.2,16,2.2,20.5,5.8,19.6,4.4,17.2]],t=(n,s,r,a,o)=>(1-n)**3*s+3*(1-n)**2*n*r+3*(1-n)*n*n*a+n**3*o;i.fillStyle="#e8ead8",i.beginPath(),i.ellipse(0,6.4,3.9,4.6,0,0,7),i.fill(),i.beginPath(),i.ellipse(0,11,3,2.6,0,0,7),i.fill();for(let n of[-1,1])for(let[s,r,a,o,c,l,u,d,f,m]of e)for(let g=0;g<=60;g++){let y=g/60,x=y<.7?y/.7:1,p=y<.7?0:(y-.7)/.3,v=t(x,s,a,c,u),S=t(x,r,o,l,d);i.beginPath(),i.arc(n*(v+(f-u)*p),S+(m-d)*p,1.25-.75*y,0,7),i.fill()}i.fillStyle="#0d2f86";for(let n of[-1,1])i.beginPath(),i.ellipse(n*1.55,9,1.05,.7,n*.5,0,7),i.fill()}function wm(){let i=new ss;i.background=new Ce(329482),i.fog=new Pa(329482,4,15);let e=new Jt(60,1,.02,40);i.add(e);let t={},n=[];function s(L,N,X,Q,de,q=1,Z=1,ie=[1,1,1]){let me=t[L]||={p:[],c:[],t:[],i:[]},ae=Math.hypot(...X),fe=Math.hypot(...Q),Ue=Math.max(1,Math.round(ae/.5)),he=Math.max(1,Math.round(fe/.5)),Oe=me.p.length/3;for(let ke=0;ke<=he;ke++)for(let be=0;be<=Ue;be++){let tt=be/Ue,qe=ke/he,St=[0,1,2].map(pt=>N[pt]+X[pt]*tt+Q[pt]*qe),gt=Z==="lit"?ie:Uy(St,de).map((pt,Qe)=>pt*Z*ie[Qe]);me.p.push(...St),me.c.push(...gt),me.t.push(q?tt*ae/q:tt,q?qe*fe/q:qe)}for(let ke=0;ke<he;ke++)for(let be=0;be<Ue;be++){let tt=Oe+ke*(Ue+1)+be;me.i.push(tt,tt+1,tt+Ue+2,tt,tt+Ue+2,tt+Ue+1)}}function r(L,N,X,Q,de,q,Z,{solid:ie=!0,scale:me=1,faces:ae={},light:fe=1,tint:Ue}={}){let he=N-de/2,Oe=Q-Z/2,ke=tt=>ae[tt]||L,be=tt=>ae[tt]?0:me;s(ke("front"),[he,X,Oe+Z],[de,0,0],[0,q,0],[0,0,1],be("front"),fe,Ue),s(ke("back"),[he+de,X,Oe],[-de,0,0],[0,q,0],[0,0,-1],be("back"),fe,Ue),s(ke("left"),[he,X,Oe],[0,0,Z],[0,q,0],[-1,0,0],be("left"),fe,Ue),s(ke("right"),[he+de,X,Oe+Z],[0,0,-Z],[0,q,0],[1,0,0],be("right"),fe,Ue),s(ke("top"),[he,X+q,Oe+Z],[de,0,0],[0,0,-Z],[0,1,0],be("top"),fe,Ue),s(ke("bottom"),[he,X,Oe],[de,0,0],[0,0,Z],[0,-1,0],be("bottom"),fe,Ue),ie&&n.push([he-.32,he+de+.32,Oe-.32,Oe+Z+.32])}let a=4,o=-6,c=4.5,l=3;s("floor",[-a,0,c],[2*a,0,0],[0,0,o-c],[0,1,0]),s("ceil",[-a,l,o],[2*a,0,0],[0,0,c-o],[0,-1,0],1.3),s("wall",[-a,0,o],[2*a,0,0],[0,l,0],[0,0,1],1.5),s("wall",[a,0,c],[-2*a,0,0],[0,l,0],[0,0,-1],1.5),s("wall",[-a,0,c],[0,0,o-c],[0,l,0],[1,0,0],1.5),s("wall",[a,0,o],[0,0,c-o],[0,l,0],[-1,0,0],1.5);for(let L of[-3.2,.6])for(let N of[-1,1])r("metal",N*3.8,0,L,.42,l,.42,{scale:.8});r("metal",0,2.72,-3.2,8,.28,.42,{solid:!1}),r("metal",0,2.72,.6,8,.28,.42,{solid:!1});for(let L of[1.9,-1.3,-4.4])r("plastic",0,2.9,L,1.9,.07,.3,{solid:!1,light:"lit",tint:[1.9,1.75,1.4]});r("wood",0,.74,-5.1,3.9,.07,1,{scale:1});for(let L of[-1.8,1.8])r("metal",L,0,-5.1,.12,.74,.9,{solid:!1});for(let[L,N,X]of[[2.95,-1.3,0],[3,-2.35,0]])r("crate",L,0,N,.95,.95,.95,{scale:.95});r("crate",2.95,.95,-1.75,.8,.8,.8,{solid:!1,scale:.8}),r("crate",-3.1,0,2.6,1.1,1.1,1.1,{scale:1.1});for(let L=0;L<3;L++)r("metal",-3.45,0,-1.3-L*.92,.8,2.1,.86,{faces:{right:"rack"},scale:.8});s("door",[a-.02,0,-.2],[0,0,1.3],[0,2.3,0],[-1,0,0],0,1.5),s("stripe",[a-.03,2.32,-.3],[0,0,1.5],[0,.18,0],[-1,0,0],.4,1.4),s("poster1",[-a+.03,.95,1.5],[0,0,-1],[0,1.4,0],[1,0,0],0,2),s("poster2",[a-.03,.95,1.9],[0,0,1],[0,1.4,0],[-1,0,0],0,1.8),s("stripe",[-a,.005,-4.1],[8,0,0],[0,0,-.16],[0,1,0],.4,1.1);for(let[L,N]of Object.entries(t)){let X=new Pt;X.setAttribute("position",new bt(N.p,3)),X.setAttribute("color",new bt(N.c,3)),X.setAttribute("uv",new bt(N.t,2)),X.setIndex(N.i),i.add(new st(X,new Xt({map:Ul(Oy[L]),vertexColors:!0,side:nn})))}let u=[],d=(L,N,X,Q,de,q,Z)=>{let ie=Ul(()=>{},X,Q),me=ie.image.getContext("2d"),ae=new st(new Dn(L,N),new Xt({map:ie,fog:!1,color:new Ce(1.7,1.7,1.7)}));ae.position.set(...de),ae.rotation.y=q,i.add(ae),u.push(fe=>{Z(me,X,Q,fe),ie.needsUpdate=!0})};[-1.25,0,1.25].forEach((L,N)=>{let X=-L*.22,Q=new Mn;Q.position.set(L,.81,-5.15),Q.rotation.y=X,i.add(Q);let de=new st(new Hn(.92,.76,.62),new Xt({color:5131074}));de.position.set(0,.42,-.06),Q.add(de);let q=new st(new Hn(.98,.82,.08),new Xt({color:8222823}));q.position.set(0,.42,.25),Q.add(q);let Z=new G(0,.43,.296).applyAxisAngle(new G(0,1,0),X).add(Q.position);d(.8,.62,80,62,[Z.x,Z.y,Z.z],X,(ie,me,ae,fe)=>{ie.fillStyle=["#04140a","#050f1c","#160a04"][N],ie.fillRect(0,0,me,ae);let Ue=["#46ff8e","#7cc8ff","#ffb04a"][N];if(ie.fillStyle=Ue,ie.font="bold 9px Jost",ie.textAlign="left",N===1)ie.font="bold 15px Jost",ie.textAlign="center",ie.fillText("VIDHAN",40,25),ie.font="bold 9px Jost",ie.fillText("MERTIYA",40,36),fe%2&&ie.fillRect(28,45,24,3);else if(N===0)for(let he=0;he<6;he++)ie.fillText(cr[(he+(fe>>1))%cr.length].name.toUpperCase().slice(0,14),4,10+he*9.4);else{ie.beginPath();for(let he=0;he<me;he++){let Oe=31+Math.sin((he+fe*5)*.23)*13*Math.sin((he+fe)*.06);he?ie.lineTo(he,Oe):ie.moveTo(he,Oe)}ie.strokeStyle=Ue,ie.stroke(),ie.fillText("EVALS",4,57)}ie.fillStyle="rgba(0,0,0,.28)";for(let he=0;he<ae;he+=2)ie.fillRect(0,he,me,1)})}),d(3.6,1.25,180,62,[0,2.12,-5.96],0,(L,N,X,Q)=>{L.fillStyle="#06121c",L.fillRect(0,0,N,X),L.fillStyle="#2f86a8";let de=[[8,8,40,20],[20,24,18,10],[34,34,18,24],[78,9,24,14],[80,24,28,26],[100,8,58,18],[112,24,12,13],[130,22,22,14],[142,42,20,11]];for(let[q,Z,ie,me]of de)for(let ae=0;ae<ie;ae+=3)for(let fe=0;fe<me;fe+=3){let Ue=(ae/ie-.5)*2,he=(fe/me-.5)*2;Ue*Ue+he*he<.92+.3*Math.sin(ae*7.1+fe*3.3)&&L.fillRect(q+ae,Z+fe,2,2)}L.fillStyle=Q%2?"#ff4a2e":"#7a1c10",L.fillRect(116,28,5,5),L.fillStyle="#ffd9b0",L.font="bold 8px Jost",L.fillText("INDIA",124,40)});let f=new Dn(.035,.035),m=[];for(let L=0;L<40;L++){let N=new st(f,new Xt({color:[3800968,16756782,3800968,16726824][L%4]}));N.position.set(-3.04,.3+Math.random()*1.6,-.95-Math.random()*2.5),N.rotation.y=Math.PI/2,N.userData.r=Math.random()*7,i.add(N),m.push(N)}let g=new st(new Ba(.11,0),new Xt({color:16722456}));g.position.set(3.85,2.68,.45),i.add(g);let y=new G(-.35,.75,.65).normalize(),x=(L,N)=>{let X=L.index?L.toNonIndexed():L;X.computeVertexNormals();let Q=X.attributes.normal,de=new Float32Array(Q.count*3),q=new Ce(N),Z=new G;for(let ie=0;ie<Q.count;ie++){let me=.26+.95*Math.max(0,Z.fromBufferAttribute(Q,ie).dot(y));de.set([q.r*me,q.g*me,q.b*me],ie*3)}return X.setAttribute("color",new Mt(de,3)),new st(X,new Xt({vertexColors:!0,fog:!1}))},p=(L,N,X)=>{let Q=[],de=[];L.forEach(([ie,me,ae,fe=0])=>{for(let Ue=0;Ue<N;Ue++){let he=(Ue+.5)/N*Mo;Q.push(ie,Math.cos(he)*me,fe+Math.sin(he)*ae)}});for(let ie=0;ie<L.length-1;ie++)for(let me=0;me<N;me++){let ae=ie*N+me,fe=ie*N+(me+1)%N;de.push(ae,fe,fe+N,ae,fe+N,ae+N)}for(let[ie,me]of[[0,1],[L.length-1,-1]])for(let ae=1;ae<N-1;ae++){let fe=ie*N;me>0?de.push(fe,fe+ae+1,fe+ae):de.push(fe,fe+ae,fe+ae+1)}let q=new Pt;q.setAttribute("position",new bt(Q,3)),q.setIndex(de);let Z=x(q,X);return Z.material.side=nn,Z},v=new Mn;e.add(v);let S=12089938;v.add(p([[-14,2.6,2.2,-1.9],[-6,1.95,1.7,-1.5],[-2,1.5,1.25,-1.25],[-1.75,1.52,1.28,-1.25]],7,1776934),p([[-1.8,1.38,1.14,-1.22],[-1.32,1.36,1.12,-1.22]],8,15329774)),v.add(p([[-1.5,1.02,.82,-1.1],[0,.98,.78,-1.08],[1.3,1.08,.78,-1.05],[2.3,1.38,.74,-1],[3.3,1.46,.66,-.98],[3.9,1.34,.6,-1.08]],8,S)),[[.98,0],[.33,.12],[-.33,.1],[-.96,-.08]].forEach(([L,N])=>{let X=p([[3.7,.33,.36,-1],[4.7+N,.31,.33,-1.12],[5.2+N,.28,.3,-1.6],[5.1+N,.24,.26,-2.2]],5,S);X.position.y=L,v.add(X)});let M=p([[1.7,.42,.42,-.95],[2.8,.36,.38,-.8],[3.9,.28,.3,-.85]],5,S);M.position.y=-1.32,M.rotation.z=-.12,v.add(M);let A=new Mn;v.add(A);let b=(L,N,X,Q,de,q=12)=>{let Z=new ui(N,L,X,q);return Z.rotateX(Math.PI/2),Z.translate(0,0,Q),x(Z,de)};A.add(b(.94,.94,.42,-.12,10132902),b(1,.97,.14,.14,12172486),b(.955,.93,.03,.22,659492));for(let L of[-1,1])for(let N=0;N<4;N++){let X=new Hn(.98-N*.03,.3,.16),Q=.28+N*.42;X.rotateX(-L*Q),X.translate(0,L*(.98+N*.21),-.12-N*N*.09-N*.06),A.add(x(X,N%2?9277592:11054004))}{let L=new ui(.15,.15,.2,7);L.rotateZ(Math.PI/2);let N=x(L,13225172);N.position.set(1.06,0,-.04),A.add(N),A.userData.crown=N}let h=new st(new as(.77,12),new Xt({fog:!1,map:Ul((L,N)=>{L.fillStyle="#0d2f86",L.fillRect(0,0,N,N),L.translate(N/2,N/2),L.scale(N/64,N/64),L.fillStyle="#e8ead8";for(let X=0;X<12;X++)L.save(),L.rotate(X/12*Mo),L.fillRect(-2,-28,4,X%3?4:8),L.restore();L.translate(0,2.3),L.scale(.84,.84),ky(L)},192,192)}));h.position.z=.245,A.add(h);for(let[L,N,X,Q]of[[.42,.09,.97,15658720],[.64,.07,-.95,15658720]]){let de=new st(new Dn(N,L).translate(0,L/2-.05,0),new Xt({color:Q,fog:!1}));de.rotation.z=X,de.position.z=.26,A.add(de)}let _=Ul(()=>{},640,480),C=_.image.getContext("2d");_.magFilter=Ft;let R=new st(new Dn(1,1),new Xt({map:_,transparent:!0,depthTest:!1,fog:!1}));R.renderOrder=50,R.position.z=-.1,e.add(R);let U="";function z(L,N){let X=JSON.stringify([L,N]);if(X!==U){if(U=X,C.clearRect(0,0,640,480),!N){_.needsUpdate=!0;return}for(let[Q,de,q,Z,ie,me="center"]of L)C.font=`700 ${Z}px Jost`,C.textAlign=me,C.fillStyle="rgba(0,0,0,.75)",C.fillText(Q,de+3,q+3),C.fillStyle=ie,C.fillText(Q,de,q);_.needsUpdate=!0}}let E=new G(.55,1.62,3.3),D={yaw:.1,pitch:-.05},k=new Le,H=0,O=-1,W=.205;return{scene:i,camera:e,arm:v,setHud:z,turn(L,N){D.yaw+=L,D.pitch=Math.max(-.7,Math.min(.6,D.pitch+N))},update(L,N,X,Q,de,q){let Z=(X.has("up")?1:0)-(X.has("down")?1:0),ie=(X.has("right")?1:0)-(X.has("left")?1:0),me=Q<.02?1:0,ae=1-Math.exp(-L*9);k.x+=((-Math.sin(D.yaw)*Z+Math.cos(D.yaw)*ie)*2.7*me-k.x)*ae,k.y+=((-Math.cos(D.yaw)*Z-Math.sin(D.yaw)*ie)*2.7*me-k.y)*ae;let fe=(qe,St)=>Math.abs(qe)>3.6||St<-5.4||St>4.1||n.some(([gt,pt,Qe,$t])=>qe>gt&&qe<pt&&St>Qe&&St<$t);fe(E.x+k.x*L,E.z)||(E.x+=k.x*L),fe(E.x,E.z+k.y*L)||(E.z+=k.y*L);let Ue=k.length();H+=Ue*L*3.3,e.position.set(E.x,E.y+Math.sin(H*2)*.035*Math.min(1,Ue)+Math.sin(N*1.1)*.008,E.z),e.rotation.set(D.pitch-Q*.16,D.yaw+Math.sin(N*.35)*.012,Math.cos(H)*.006*Math.min(1,Ue),"YXZ");let he=Math.tan(e.fov*Math.PI/360),Oe=W/(he*de),ke=Q;v.visible=ke>.001,v.scale.setScalar(W),v.position.set(-.55*(1-ke),-1.05*(1-ke)**1.3,-Oe-.12*(1-ke)),v.rotation.set(-.9*(1-ke),.55*(1-ke),.75*(1-ke)),A.userData.crown.position.x=1.06+q*.12;let be=.1*he*2;R.scale.set(be*Math.min(e.aspect,4/3),be*Math.min(1,e.aspect/(4/3)),1),R.position.y=e.aspect<1?-be*.22:0;let tt=Math.floor(N*2);tt!==O&&(O=tt,u.forEach(qe=>qe(tt)));for(let qe of m)qe.visible=Math.sin(N*5+qe.userData.r*9)>-.2;g.scale.setScalar(.8+.35*Math.sin(N*6)),g.rotation.y=N*3}}}var So=i=>440*2**((i-69)/12),By=[[38,[53,57,60,64]],[34,[53,57,58,62]],[31,[53,58,62,64]],[33,[55,58,61,64]]],zy=[[0,0,.42,1],[6,12,.1,.6],[8,0,.22,.85],[11,7,.12,.7],[14,10,.14,.75]],Hy=[[[0,74,1],[3,77,.8],[6,76,.9],[10,73,.8]],[[0,74,.9],[8,69,.6]],[[0,70,1],[3,74,.7],[6,77,.9],[10,76,.7]],[[0,74,.8],[6,72,.6],[8,70,.7]],[[0,79,1],[3,77,.8],[6,74,.9],[10,70,.7]],[[2,69,.6],[6,70,.7],[10,74,.8]],[[0,73,1],[3,76,.8],[6,79,.9],[10,82,1]],[[0,81,1],[1,81,.5],[2,81,.6],[3,81,.7],[4,79,.9],[8,76,.8],[12,73,.8]]],Tm={hero:{pad:.8,bass:.8,lead:.5,perc:.35,cut:16e3},missions:{pad:.5,bass:1,lead:.3,perc:1,cut:16e3},training:{pad:.9,bass:.45,lead:.7,perc:.15,cut:5200},intel:{pad:.9,bass:.7,lead:.5,perc:.2,cut:2600},record:{pad:.7,bass:.7,lead:1,perc:.5,cut:16e3},offduty:{pad:1,bass:.6,lead:.4,perc:0,cut:780},contact:{pad:.8,bass:.5,lead:.8,perc:.25,cut:9e3},secret:{pad:1,bass:0,lead:0,perc:0,cut:1200}};function Gy(i){let e=(b,h={},_)=>{let C=i["create"+b]();for(let[R,U]of Object.entries(h))C[R]instanceof AudioParam?C[R].value=U:C[R]=U;return _&&C.connect(_),C},t=e("DynamicsCompressor",{threshold:-9,knee:6,ratio:12,attack:.003,release:.18},i.destination),n=e("Gain",{gain:.9},t),s=e("Gain",{gain:1},n),r=e("Delay",{delayTime:0},s),a=e("BiquadFilter",{type:"lowpass",frequency:16e3,Q:.6},r),o=e("Gain",{gain:.8},n),c=Math.floor(i.sampleRate*2.6),l=i.createBuffer(2,c,i.sampleRate);for(let b=0;b<2;b++){let h=l.getChannelData(b),_=0;for(let C=0;C<c;C++){let R=(1-C/c)**3.2;_+=(Math.random()*2-1-_)*(.25+.6*R),h[C]=_*R}}let u=e("Convolver",{buffer:l}),d=e("Gain",{gain:.55});u.connect(d),d.connect(a);let f=e("Convolver",{buffer:l}),m=e("Gain",{gain:.5});f.connect(m),m.connect(n);let g={};for(let b of["pad","bass","lead","perc"])g[b]=e("Gain",{gain:0},a);g.tick=e("Gain",{gain:1},n);let y=(b,h,_=u)=>{let C=e("Gain",{gain:h},_);b.connect(C)};y(g.pad,.5),y(g.lead,.7),y(g.perc,.35),y(g.tick,.12,f);let x=i.createBuffer(1,i.sampleRate,i.sampleRate);{let b=x.getChannelData(0);for(let h=0;h<b.length;h++)b[h]=Math.random()*2-1}let p=(b,h,_,C,R)=>{let U=e("Gain",{gain:0},R);return U.gain.setValueAtTime(1e-4,b),U.gain.exponentialRampToValueAtTime(Math.max(h,2e-4),b+_),U.gain.exponentialRampToValueAtTime(1e-4,b+_+C),U},v=(b,h,_,C,R,U=0)=>{let z=e("Oscillator",{type:b,detune:U},R);return z.frequency.setValueAtTime(h,_),z.start(_),z.stop(_+C),z},S=(b,h,_,C=1)=>{let R=e("BufferSource",{buffer:x,loop:!0},_);return R.playbackRate.value=C,R.start(b,Math.random()*.5),R.stop(b+h),R},M={pad(b,h,_){let C=e("BiquadFilter",{type:"lowpass",Q:1.2},g.pad);C.frequency.setValueAtTime(320,b),C.frequency.linearRampToValueAtTime(1150,b+_*.55),C.frequency.linearRampToValueAtTime(360,b+_);let R=e("Gain",{gain:0},C);R.gain.setValueAtTime(0,b),R.gain.linearRampToValueAtTime(.036,b+.9),R.gain.setValueAtTime(.036,b+_-.3),R.gain.linearRampToValueAtTime(0,b+_+.9);for(let U of h)for(let z of[-7,6])v("sawtooth",So(U),b,_+1,R,z)},bass(b,h,_,C){let R=p(b,.34*C,.006,_+.12,g.bass),U=e("BiquadFilter",{type:"lowpass",Q:5},R);U.frequency.setValueAtTime(900*C+200,b),U.frequency.exponentialRampToValueAtTime(140,b+.22),v("sawtooth",So(h),b,_+.3,U),v("sine",So(h),b,_+.3,R)},lead(b,h,_){for(let[R,U,z]of[[0,0,1],[1,.011,.6]])for(let[E,D,k]of[[1,.11,1.5],[2.005,.055,.8],[3.02,.035,.45],[5.43,.02,.16]])v("sine",So(h)*E,b+U,k+.1,p(b+U,D*_*z,.0015,k,g.lead),R?7:-4);let C=e("BiquadFilter",{type:"bandpass",frequency:3800,Q:1.4},p(b,.07*_,.001,.03,g.lead));S(b,.05,C)},kick(b,h){v("sine",118,b,.4,p(b,.55*h,.002,.3,g.perc)).frequency.exponentialRampToValueAtTime(42,b+.11)},rim(b,h){let _=e("BiquadFilter",{type:"bandpass",frequency:1750,Q:7},p(b,.75*h,.001,.07,g.perc));S(b,.1,_)},shaker(b,h){let _=e("BiquadFilter",{type:"highpass",frequency:7200},p(b,.055*h,.004,.045,g.perc));S(b,.07,_)},anvil(b,h){for(let[_,C]of[[1,1.2],[1.51,.9],[2.32,.7],[3.87,.4]])v("triangle",523*_,b,C+.1,p(b,.07*h,.001,C,g.perc))},tick(b,h){let _=e("BiquadFilter",{type:"bandpass",frequency:h?3100:4300,Q:4.5},p(b,.55,8e-4,.022,g.tick));S(b,.04,_),v("sine",h?1450:1900,b,.03,p(b,.05,8e-4,.02,g.tick))}};return{ctx:i,master:n,music:s,tape:r,lp:a,sfx:o,sfxVerb:f,layer:g,env:p,osc:v,noise:S,node:e,step:(b,h)=>{let _=b%16,C=Math.floor(b/16)%8,R=C>>1,[U,z]=By[R];_===0&&C%2===0&&M.pad(h,z,16*.125*2);for(let[E,D,k,H]of zy)E===_&&M.bass(h,U+(D===10&&R===3?4:D),k,H);for(let[E,D,k]of Hy[C])E===_&&M.lead(h,D,k);(_===0||_===10)&&M.kick(h,_?.7:1),(_===4||_===12)&&M.rim(h,_===12?.9:.6),M.shaker(h,_%4===2?1:.45),_===12&&C%4===3&&M.anvil(h,1),_%8===0&&M.tick(h,_===8)},v:M}}function Em(i=()=>0){let e=null,t=0,n=0,s=0,r="hero",a=localStorage.getItem("watch-muted")==="1",o=!1,c=!1,l=!0,u=null,d=()=>e.ctx.currentTime,f=(v,S,M=.35)=>{v.cancelScheduledValues(d()),v.setTargetAtTime(S,d(),M)},m=()=>{e&&f(e.master.gain,a||o||document.hidden?0:.9,.08)},g=v=>{let S=Tm[r];for(let M of["pad","bass","lead","perc"])f(e.layer[M].gain,l?S[M]:0,v);f(e.lp.frequency,S.cut,v),!l&&f(e.lp.frequency,16e3,v)};function y(){if(!c){if(s<d()-.1){let v=Math.ceil((d()-s)/.125);n+=v,s+=v*.125}for(;s<d()+.18;)e.step(n,s),n++,s+=.125}}function x(){let v=i();n=0,s=d()+(v<.08?.05:1-v)}document.addEventListener("visibilitychange",m);let p={get muted(){return a},get running(){return!!e},get stopped(){return c},get track(){return u},song(v){p.unlock(),!(!e||u)&&(u=new Audio(v),u.loop=!0,u.onplaying=()=>{l=!1,g(.3)},u.onerror=()=>{l=!0,g(.3)},e.ctx.createMediaElementSource(u).connect(e.node("Gain",{gain:.55},e.tape)),u.play().catch(()=>{}))},unlock(){if(!e){let v=window.AudioContext||window.webkitAudioContext;if(!v)return;e=Gy(new v),e.master.gain.value=a?0:.9}e.ctx.state!=="running"&&e.ctx.resume()},play(){p.unlock(),!(!e||t)&&(g(.5),x(),t=setInterval(y,40),y())},section(v){r=Tm[v]?v:"hero",e&&g(.6)},mute(v){a=v,localStorage.setItem("watch-muted",v?"1":"0"),m()},duck(v){o=v,m()},stop(){if(!e||c)return;c=!0,setTimeout(()=>{c&&u?.pause()},1600);let v=new Float32Array(64),S=1.5;for(let M=0;M<64;M++)v[M]=.72*(M/63)**2;e.tape.delayTime.cancelScheduledValues(d()),e.tape.delayTime.setValueCurveAtTime(v,d(),S),e.music.gain.setTargetAtTime(0,d()+S*.55,.22)},restart(){if(!e||!c)return;c=!1,u?.play().catch(()=>{});let v=d();e.tape.delayTime.cancelScheduledValues(v),e.tape.delayTime.setValueAtTime(0,v+.02),e.music.gain.cancelScheduledValues(v),e.music.gain.setTargetAtTime(1,v+.03,.05),x()},click(v=1){if(!e)return;let S=d();e.noise(S,.03,e.node("BiquadFilter",{type:"bandpass",frequency:5200+Math.random()*900,Q:5},e.env(S,.38*v,6e-4,.013,e.sfx))),e.osc("sine",2400,S,.02,e.env(S,.035*v,6e-4,.012,e.sfx))},pusher(v){if(!e)return;let S=d();for(let[M,A,b]of v?[[0,1900,.5],[.028,3400,1]]:[[0,2700,.35]])e.noise(S+M,.05,e.node("BiquadFilter",{type:"bandpass",frequency:A,Q:4},e.env(S+M,.8*b,6e-4,.018,e.sfx))),e.osc("sine",A*.42,S+M,.04,e.env(S+M,.08*b,6e-4,.022,e.sfx))},crown(){if(!e)return;let v=d();for(let[S,M]of[[0,2600],[.055,1500]])e.noise(v+S,.06,e.node("BiquadFilter",{type:"bandpass",frequency:M,Q:3},e.env(v+S,.9,.001,.04,e.sfx)))},whoosh(v=.7){if(!e)return;let S=d(),M=e.node("BiquadFilter",{type:"bandpass",Q:1.1},e.env(S,.35,v*.5,v*.6,e.sfx));M.frequency.setValueAtTime(240,S),M.frequency.exponentialRampToValueAtTime(2600,S+v*.6),M.frequency.exponentialRampToValueAtTime(300,S+v*1.1),e.noise(S,v*1.2,M)},laser(v){if(!e)return;let S=d(),M=e.node("Gain",{gain:0},e.sfx);M.gain.setValueAtTime(0,S),M.gain.linearRampToValueAtTime(.1,S+.05),M.gain.setValueAtTime(.1,S+v-.06),M.gain.linearRampToValueAtTime(0,S+v);let A=e.node("BiquadFilter",{type:"bandpass",frequency:2100,Q:1.8},M);for(let h of[-9,0,11])e.osc("sawtooth",466,S,v,A,h);let b=e.node("BiquadFilter",{type:"highpass",frequency:5200},M);e.noise(S,v,b)},clank(){if(!e)return;let v=d();for(let[S,M]of[[0,1],[.13,.5],[.21,.28]])for(let[A,b]of[[311,.9],[523,.7],[847,.5],[1423,.35],[2291,.2]]){let h=e.env(v+S,.11*M,.001,b,e.sfx);h.connect(e.sfxVerb),e.osc("triangle",A*(1+S*.03),v+S,b+.1,h)}},generation(v){if(!e)return;let S=d();[62,69,74,77,81].slice(0,v+1).forEach((M,A)=>e.osc(v<2?"square":v<3?"triangle":"sine",So(M),S+A*.02,.5,e.env(S+A*.02,v<2?.035:.08,.003,.35,e.sfx)))}};return p}var Am=Math.PI*2;function ld(i,e,t){let n=i.width,s=i.height,r=i.getContext("2d");r.globalCompositeOperation="source-over",r.clearRect(0,0,n,s);let a=r.createLinearGradient(0,0,n,s);[[0,"#a5a9b0"],[.3,"#6d7178"],[.52,"#c3c6cc"],[.75,"#73777e"],[1,"#494c52"]].forEach(([u,d])=>a.addColorStop(u,d)),r.fillStyle=a,r.fillRect(0,0,n,s);for(let u=0;u<s*1.4;u++)r.globalAlpha=Math.random()*.1,r.fillStyle=Math.random()>.5?"#fff":"#000",r.fillRect(Math.random()*n-n*.3,Math.random()*s,n*(.3+Math.random()),1);r.globalAlpha=1,r.strokeStyle="rgba(255,255,255,.35)",r.lineWidth=2,r.strokeRect(1,1,n-2,s-2);for(let[u,d]of[[.035,.055],[.965,.055],[.035,.945],[.965,.945]]){let f=s*.022,m=u*n,g=d*s,y=r.createRadialGradient(m-f*.4,g-f*.4,0,m,g,f);y.addColorStop(0,"#e9ebee"),y.addColorStop(1,"#4b4e54"),r.fillStyle=y,r.beginPath(),r.arc(m,g,f,0,Am),r.fill(),r.strokeStyle="#2b2d31",r.lineWidth=f*.28;let x=u*9+d*5;r.beginPath(),r.moveTo(m-Math.cos(x)*f*.75,g-Math.sin(x)*f*.75),r.lineTo(m+Math.cos(x)*f*.75,g+Math.sin(x)*f*.75),r.stroke()}let o=s*.17;r.textAlign="center",r.textBaseline="middle",r.font=`600 ${o}px Jost`,r.letterSpacing=`${o*.1}px`;let c=n*.76/r.measureText(e.toUpperCase()).width;c<1&&(o*=c,r.font=`600 ${o}px Jost`,r.letterSpacing=`${o*.1}px`);let l=o*.025;for(let[u,d,f]of[[-l,-l,"rgba(0,0,0,.55)"],[l,l,"rgba(255,255,255,.55)"],[0,0,"rgba(52,55,61,.92)"]])r.fillStyle=f,r.fillText(e.toUpperCase(),n/2+u+o*.05,s/2+d);r.letterSpacing="0px",t&&(r.globalCompositeOperation=t==="keep"?"destination-in":"destination-out",Rm(r,n,s),r.fillStyle="#000",r.fill(),r.globalCompositeOperation="source-over")}var kl=.075;function Rm(i,e,t,n=1){let s=e*kl*.75,r=t*kl*1.15,a=e-2*s,o=t-2*r,c=t*.07;if(i.beginPath(),n>=1){i.roundRect(s,r,a,o,c);return}for(let l=0,u=Math.ceil(n*160);l<=u;l++){let d=Ol(Math.min(l/160,n),e,t);l?i.lineTo(d.x,d.y):i.moveTo(d.x,d.y)}}function Ol(i,e,t){let n=e*kl*.75,s=t*kl*1.15,r=e-2*n,a=t-2*s,o=2*(r+a),c=(i+0)%1*o;return c<r?{x:n+c,y:s}:(c-=r,c<a?{x:n+r,y:s+c}:(c-=a,c<r?{x:n+r-c,y:s+a}:(c-=r,{x:n,y:s+a-c})))}function Cm(i){let e=i.getContext("2d"),t=null,n=[],s=1,r=()=>{s=Math.min(devicePixelRatio||1,2),i.width=innerWidth*s,i.height=innerHeight*s};return r(),addEventListener("resize",r),{get busy(){return!!t},cancel(){t=null,n=[],e.clearRect(0,0,i.width,i.height)},cut(a,o){return new Promise(c=>{t={frame:a,seconds:o,t:0,done:c}})},update(a,o){if(!t&&!n.length)return!1;if(e.setTransform(s,0,0,s,0,0),e.clearRect(0,0,innerWidth,innerHeight),e.globalCompositeOperation="lighter",t){t.t=Math.min(1,t.t+a/t.seconds);let c=t.frame.getBoundingClientRect(),l=Ol(t.t,c.width,c.height),u=c.left+l.x,d=c.top+l.y;e.lineCap="round",e.lineJoin="round";let f=t.t;for(let g=0;g<46;g++){let y=f-(g+1)*.007,x=f-g*.007;if(x<=0)break;let p=Ol(Math.max(y,0),c.width,c.height),v=Ol(x,c.width,c.height),S=1-g/46;e.strokeStyle=`rgba(255,${Math.floor(60+190*S*S)},${Math.floor(150*S**4)},${S})`,e.lineWidth=1.5+3*S,e.beginPath(),e.moveTo(c.left+p.x,c.top+p.y),e.lineTo(c.left+v.x,c.top+v.y),e.stroke()}e.globalCompositeOperation="source-over",e.save(),e.translate(c.left,c.top),Rm(e,c.width,c.height,Math.max(0,f-.3)),e.strokeStyle="rgba(10,6,4,.85)",e.lineWidth=2,f>.3&&e.stroke(),e.restore(),e.globalCompositeOperation="lighter";let m=.8+Math.random()*.4;for(let[g,y]of[[14,`rgba(255,20,10,${.1*m})`],[6,`rgba(255,30,18,${.35*m})`],[1.8,"rgba(255,220,210,1)"]])e.strokeStyle=y,e.lineWidth=g,e.beginPath(),e.moveTo(o.x,o.y),e.lineTo(u,d),e.stroke();for(let[g,y,x]of[[u,d,46*m],[o.x,o.y,26*m]]){let p=e.createRadialGradient(g,y,0,g,y,x);p.addColorStop(0,"rgba(255,240,225,1)"),p.addColorStop(.2,"rgba(255,90,40,.65)"),p.addColorStop(1,"rgba(255,20,0,0)"),e.fillStyle=p,e.fillRect(g-x,y-x,x*2,x*2)}for(let g=0;g<5;g++){let y=Math.random()*Am,x=90+Math.random()*380;n.push({x:u,y:d,vx:Math.cos(y)*x,vy:Math.sin(y)*x-140,l:.35+Math.random()*.6,t:0})}if(t.t>=1){let g=t.done;t=null,g()}}n=n.filter(c=>(c.t+=a)<c.l);for(let c of n){c.vy+=1300*a;let l=c.x,u=c.y;c.x+=c.vx*a,c.y+=c.vy*a;let d=1-c.t/c.l;e.strokeStyle=`rgba(255,${Math.floor(120+120*d)},${Math.floor(120*d*d)},${d})`,e.lineWidth=.6+1.5*d,e.beginPath(),e.moveTo(l,u),e.lineTo(c.x+c.vx*.012,c.y+c.vy*.012),e.stroke()}return!t&&!n.length&&e.clearRect(0,0,innerWidth,innerHeight),!0}}}var Pm=(i,e)=>Object.assign(document.createElement("canvas"),{width:i,height:e});function ud(i){let e=Math.round(i.clientWidth*Math.min(devicePixelRatio,2)),t=Math.round(e*.625);if(!e||i.dataset.w===String(e)||i.classList.contains("done"))return;i.dataset.w=e;let n=i.querySelector(".frame"),s=i.querySelector(".slab"),r=Pm(e,t),a=Pm(e,t);ld(r,i.dataset.name),ld(a,i.dataset.name,"keep");for(let[o,c]of[[n,"destination-out"],[s,"destination-in"]]){o.width=e,o.height=t;let l=o.getContext("2d");l.drawImage(r,0,0),l.globalCompositeOperation=c,l.drawImage(a,0,0)}}var hr={from:"2025-12-28",to:"2026-12-28",total:6159,active:257,streak:34,best:{date:"2026-12-25",count:204},repos:34,days:[0,0,0,0,0,0,0,0,2,2,0,2,6,0,2,13,3,1,0,7,0,0,11,0,0,0,6,0,0,0,2,0,0,0,1,3,1,0,0,1,4,0,0,0,0,0,0,2,0,1,5,0,0,2,0,0,4,0,0,0,0,0,0,12,0,2,0,0,2,0,0,0,0,1,9,7,0,0,0,13,13,0,0,0,6,24,17,19,12,3,0,0,1,5,0,0,0,0,0,0,0,0,0,0,0,0,4,0,0,0,0,0,3,19,2,0,0,0,0,0,0,0,0,8,9,6,0,4,14,10,2,2,0,0,0,5,21,10,8,3,13,15,17,2,1,17,30,1,28,19,16,12,7,2,26,64,20,44,40,58,12,30,28,5,11,11,3,1,0,18,13,12,7,4,6,6,14,44,47,20,34,3,3,17,43,49,57,63,47,9,33,44,31,34,20,21,4,28,58,10,38,43,1,0,18,26,11,5,20,0,0,14,51,52,29,31,5,0,12,1,29,22,37,16,4,39,20,53,66,44,18,2,20,47,18,12,61,31,59,44,73,36,24,3,24,0,11,5,10,32,10,26,23,7,11,1,3,3,3,0,18,51,27,49,26,14,0,38,37,39,17,17,4,10,11,6,11,1,10,0,0,5,4,1,4,13,21,11,10,5,2,0,0,2,1,1,0,27,21,47,39,0,33,17,79,12,17,61,9,5,61,1,5,0,87,0,0,4,0,0,0,86,1,6,27,0,12,55,88,81,82,78,32,120,101,40,24,4,38,37,6,1,0,0,18,31,81,77,5,21,85,129,64,10,23,15,44,0,24,31,117,142,204,56,14,65]};var dr=(i,e,t,n=2026)=>({section:i,hour:e,slug:i,title:t,year:n}),qn=[dr("hero",4+50/60,"Vidhan Mertiya"),dr("training",6,"Education",2022),dr("record",9,"Work"),dr("missions",12,"Projects"),dr("intel",22.5,"GitHub"),dr("offduty",23,"Off duty"),dr("contact",24,"Contact")],Im=i=>13+i,Lm=i=>{let e=Math.round(Yt(i,24)-13);return Yt(i,24)>=12.5&&e<cr.length&&Yt(i,24)<22.25?e:-1},Ct=qn.length,Yt=(i,e)=>(i%e+e)%e;var Bl=i=>qn.findIndex(e=>e.section===i),fd=i=>{let e=qn.findIndex(t=>t.slug===i);return e>0?e:Bl(i)},Un=(i,e,t)=>i+t*Math.round((e-i)/t);function wo(i){let e=Math.floor(i),t=qn[Yt(e,Ct)].hour,n=qn[Yt(e+1,Ct)].hour;return t+(Un(n,t,24)-t)*(i-e)}var dd=qn.map((i,e)=>{let t=qn[(e+1)%Ct].hour;return Un(t,i.hour,24)-i.hour}),Wy=dd.reduce((i,e)=>i+e,0);function pd(i){let e=Math.floor(i),t=Yt(e,Ct);return Math.floor(e/Ct)*Wy+dd.slice(0,t).reduce((n,s)=>n+s,0)+dd[t]*(i-e)}var hd=[[0,0],[qn[0].hour,1.5],[5.3,3.5],[5.42,5.3],[6,6]],Dm=i=>{let e=Yt(i,24);if(e>=6)return e;let t=hd.findIndex(o=>o[0]>e),[n,s]=hd[t-1],[r,a]=hd[t];return s+(a-s)*(e-n)/(r-n)};function Nm(i,e){let t=Yt(i,24);t<6&&(t=t<3?24:6);let n=1;for(;n<Ct-1&&qn[n+1].hour<=t;)n++;return Un(n,e,Ct)}var nt=(i,e=document)=>e.querySelector(i),vs=(i,e=document)=>[...e.querySelectorAll(i)],Mi=document.body,Fs=Math.PI*2,zl=Fs/6,md=Bl("missions"),bs=matchMedia("(pointer: coarse)").matches,zt=matchMedia("(prefers-reduced-motion: reduce)").matches,Ns=i=>{navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(i)},Hl=i=>new Promise(e=>setTimeout(e,i*1e3)),bn=(i,e,t)=>Math.max(e,Math.min(t,i)),fr=(i,e,t)=>i+(e-i)*t,Fm=i=>i*i*(3-2*i);function Um(i){console.error(i),Mi.classList.add("plain"),Mi.dataset.phase="watch",vs("[inert]").forEach(e=>e.inert=!1)}qy().catch(Um);var Vl={rx:0,ry:0,rz:0,d:13,e:0,u:0,bx:0,by:3,side:0,up:0,lamp:1,spot:1,lume:0,water:0,type:0,year:0,fx:0,fy:0,fz:0},ha={front:{d:12},hero:{rx:-.34,ry:.3,rz:-.07,d:13.2,type:1,lamp:1.4,spot:1.15},training:{rx:-.12,ry:-.4,rz:.05,d:13.6,side:.95},record:{rx:-.62,ry:.4,rz:.1,d:8.8,side:1.26,fx:-.42,fy:.05,fz:.1},project:{rx:-.52,ry:.16,rz:.1,d:6.6,e:1,u:1,side:1.05,up:.42,lamp:1.2},missions:{rx:-.98,ry:.12,rz:.34,d:19.4,e:1,side:1,up:.05,fz:1.75,lamp:1.8},intel:{rx:-.38,ry:-.2,rz:0,d:18.5,side:.98,lamp:.55,spot:.5,lume:.35,year:1},offduty:{rx:-.22,ry:-.42,rz:.1,d:10.6,side:1.1,lamp:.27,spot:.08,lume:1,water:1},contact:{rx:-.14,ry:Math.PI+.26,d:11.4,side:1},secret:{rx:-.16,ry:.2,d:15.2,side:1,lamp:1.5,spot:0,lume:.12,water:1}},Gl=Object.keys(Vl),To=i=>({...Vl,...i});async function qy(){let i={at:performance.now(),sec:new Date().getSeconds()},e=Fp(nt("#stage"),{mobile:bs}),{scene:t,camera:n,world:s,post:r}=e,a=r.uniforms;await document.fonts.load("700 20px Jost");let o=null,c=null,l=null,u=Sm({cube:s.cube,renderer:e.renderer,key:e.key},{mobile:bs}).then(async P=>{o=P,t.add(P.root),P.root.add(f),c=qn.map(K=>To(ha[K.section])),l=P.gears.map(({base:K,view:ee})=>To({...ha.project,d:ee,fx:K.x,fy:K.y,fz:K.z,bx:K.x-.35,by:K.y+3.05})),await e.renderer.compileAsync(t,n)}),d=cm();t.add(...d.meshes);let f=om(hr.days),m=nt("#day"),g=m.textContent,y=-2,x=wm(),p=Em(()=>(performance.now()-i.at)/1e3%1),v=Cm(nt("#beam"));t.add(n);let S=sm(n),M=rm(bs?60:160);t.add(M.mesh);let A=new qa(16777215,3359829,0);t.add(A);let b={phase:"level",stop:0,sheet:"",open:-1,wheelOut:-1,gen:4,raise:0,raiseTo:0,crown:0,crownTo:0,flash:0},h={pos:0,v:0,to:0,idle:0,dir:0,off:0,held:null,pose:0},_=new Set,C={x:0,y:0,sx:0,sy:0,used:!1},R=[];for(let P of vs(".card"))R[+P.dataset.stop]=P;let U=vs(".project"),z=()=>qn[b.stop],E=()=>innerWidth/innerHeight<1||innerWidth<=860&&innerHeight>480;function D(P,{focus:K=!1}={}){de(),b.wantFocus=K,pt(""),h.to=Un(P,h.to,Ct),h.idle=9}function k(P){de(),z().section!=="missions"&&D(md),pt(U[P].id)}function H(P,K=!0){if(b.open>=0)return k(Yt(b.open+P,U.length));de(),b.wantFocus=K,pt(""),h.to=Math.round(h.to)+P,h.idle=9}function O(P){let K=_o.indexOf(z().section);D(Bl(_o[Yt(K<0?P>0?0:5:K+P,6)]),{focus:!0})}let W=0,L=0;function N(P){if(b.set)return q(P*.45);let K=performance.now();if(b.open>=0){W=K-L>400?0:W,L=K,W+=Math.abs(P),W>.6&&(pt(""),W=0);return}if(K-L<500){L=Math.max(L,K-350);return}pt(""),h.dir=Math.sign(P)||h.dir,h.to+=P,h.idle=0}let X={a:0,to:0,notch:0};function Q(){b.set||b.phase!=="watch"||(pt(""),b.set=!0,b.crownTo=1.5,h.to=h.pos,p.crown(),p.stop(),Ns(12))}function de(){b.set&&(b.set=!1,b.crownTo=0,h.to=Math.round(h.to),h.idle=9,p.crown(),p.restart(),Ns(12))}function q(P){h.to+=P,h.idle=9,X.to-=P*7;let K=Math.round(h.to*14);K!==X.notch&&(X.notch=K,p.click(.5),Ns(4))}let Z={on:!1,ms:0,at:0,seen:new Set,done:0,text:""},ie=nt("#spent"),me=Object.fromEntries(qn.map(P=>[P.section,P.title]));function ae(P){P==="hero"||Z.seen.has(P)||(Z.seen.add(P),nt(`#rail li[data-section="${P}"]`).dataset.seen="",Z.seen.size===_o.length&&(Z.done=Z.ms))}function fe(){let P=Math.floor((Z.on&&Z.done||Z.ms)/1e3),K=Math.floor(P/60),ee=K?`${K} min ${P%60} s`:`${P} s`,De=_o.filter(_t=>!Z.seen.has(_t)).map(_t=>me[_t]),ht=Z.on?Z.done?`Mission complete in ${ee}.`:`${ee} on the mission. Still to find: ${De.join(", ")}.`:`You spent ${ee} with me.`;ht!==Z.text&&(Z.text=ht,ie.textContent=ht,ie.classList.toggle("done",Z.on&&!!Z.done))}let Ue=vs("[data-job]"),he=-1,Oe=-1;function ke(P){P!==he&&(he=P,Ue.forEach((K,ee)=>K.classList.toggle("on",ee===P)),Ue[0].parentNode.classList.toggle("one",P>=0),P>=0&&p.click(.6))}let be=P=>{Oe=Oe===P?-1:P,ke(Oe)};Ue.forEach((P,K)=>{P.addEventListener("pointerenter",ee=>{ee.pointerType!=="touch"&&ke(K)}),P.addEventListener("pointerleave",()=>ke(Oe)),P.addEventListener("focusin",ee=>{ee.target.matches(":focus-visible")&&ke(K)}),P.addEventListener("focusout",()=>ke(Oe)),P.addEventListener("click",()=>be(K))});let tt=()=>{h.to=h.dir>0?Math.ceil(h.to-.18):Math.floor(h.to+.18)};function qe(P){let K=qn[P],ee=z();bs&&(C.used=!1),b.stop=P,R.forEach((De,ht)=>De.inert=ht!==P||!!b.sheet),vs("#rail a").forEach(De=>De.setAttribute("aria-current",String(+De.dataset.stop===P))),vs("#rail li").forEach(De=>De.toggleAttribute("data-on",De.dataset.section===K.section)),K.section!=="record"&&(Oe=-1,ke(-1)),ee.section==="missions"&&K.section!=="missions"&&ve(!1),K.section!==ee.section&&p.section(K.section),p.click(1),Ns(8),Vt(!1)}function St(P){let K=U.findIndex(De=>De.id===`project-${P}`),ee=fd(P);K>=0?k(K):ee>0&&D(ee)}function gt(){let P=z();ae(P.section),history.replaceState(null,"",P.section==="hero"?location.pathname:`#${P.slug}`),nt("#say").textContent=P.section==="hero"?P.title:`${String(P.hour%24).padStart(2,"0")}:00, ${P.title}`,b.wantFocus&&(b.wantFocus=!1,nt("h2",R[b.stop])?.focus({preventScroll:!0}))}function pt(P){if(b.sheet!==P){if(b.open>=0&&(wt(),v.cancel(),yn.uPip.value=0,Vt(!1),nt(".plate",U[b.open]).classList.remove("busy"),nt("video",U[b.open])?.pause()),b.sheet=P,Mi.classList.toggle("secret",P==="secret"),b.open=U.findIndex(K=>K.id===P),ge.fill(9),We(-1),b.open>=0){let K=U[b.open],ee=nt("video",K);history.replaceState(null,"",`#${K.id.slice(8)}`),ud(nt(".plate",K)),nt(".plate",K).classList.contains("done")&&ee?.play().catch(()=>{}),p.click(1)}for(let K of vs(".sheet"))K.classList.toggle("on",K.id===P),K.inert=K.id!==P;R.forEach((K,ee)=>K.inert=ee!==b.stop||!!P),P||gt(),p.section(P==="secret"?P:z().section),P&&nt(`#${P} h2`).focus({preventScroll:!0})}}let Qe={a:zl/2,v:0,to:zl/2,held:!1,aim:!1,notch:0,last:0},$t=-2.21;function Vt(P){Qe.aim=P}function Qt(){return Un(Qe.aim?$t:zl/2,Qe.a,Fs)}function V(P){let K=Math.round(Qe.a/(Fs/60));K!==Qe.notch&&(Qe.notch=K,P-Qe.last>.022&&(Qe.last=P,p.click(Qe.held?1:.4),Qe.held&&Ns(6)))}async function sn(P){if(P.classList.contains("done")||P.classList.contains("busy"))return;P.classList.add("busy"),p.unlock();let K=nt("video",P);if(K&&(K.preload="auto"),!zt){if(Vt(!0),await Hl(.8),!P.classList.contains("busy"))return;yn.uPip.value=1,p.laser(1.9),await v.cut(P,1.9),yn.uPip.value=0,Vt(!1)}P.classList.remove("busy"),P.classList.add("done"),nt(".slab",P).classList.add("fall"),K?.play().catch(()=>{}),await Hl(.62),p.clank(),Ns(35)}U.forEach((P,K)=>{nt(".cut",P).addEventListener("click",()=>sn(nt(".plate",P))),nt(".all",P).addEventListener("click",()=>{pt(""),nt(`#rest [data-project="${K}"]`)&&ve(!0),setTimeout(()=>nt(`[data-project="${K}"]`).focus({preventScroll:!0}),80)}),nt(".wheel",P).addEventListener("click",()=>b.wheelOut===K?wt():yt(K))});function yt(P){b.wheelOut=P,p.crown(),p.stop(),Mi.classList.add("stopped"),nt(".wheel",U[P]).textContent="The watch stopped. Put the wheel back"}function wt(){b.wheelOut<0||(nt(".wheel",U[b.wheelOut]).textContent="Remove this wheel",b.wheelOut=-1,p.crown(),p.restart(),Mi.classList.remove("stopped"))}function ve(P){nt("#rest").hidden=!P,nt("#more").hidden=P,nt("#more").setAttribute("aria-expanded",String(P))}nt("#more").addEventListener("click",()=>{ve(!0),p.click(1),nt("#rest button").focus({preventScroll:!0})});let It=-1;function We(P){P!==It&&(It=P,P>=0&&p.click(.5))}vs("[data-project]").forEach(P=>{let K=+P.dataset.project;P.addEventListener("click",()=>k(K));for(let ee of["pointerenter","focus"])P.addEventListener(ee,()=>We(K));for(let ee of["pointerleave","blur"])P.addEventListener(ee,()=>We(-1))}),nt("#copy").addEventListener("click",async P=>{let K=P.currentTarget;try{await navigator.clipboard.writeText(xs.email),K.textContent="Copied"}catch{K.textContent=xs.email}setTimeout(()=>K.textContent="Copy the address",2200)});let je=()=>{nt("#sound").setAttribute("aria-pressed",String(!p.muted))};function I(){p.section(b.sheet==="secret"?"secret":z().section),p.play(),p.song("/watch/assets/song.mp3")}function w(){p.running?p.mute(!p.muted):(p.mute(!1),I()),je()}nt("#sound").addEventListener("click",w),nt("#leave").addEventListener("click",()=>D(0)),nt(".mark").addEventListener("click",P=>{P.preventDefault(),D(0)});function j(){b.phase==="level"&&(b.phase="wrist",Mi.dataset.phase="wrist",b.raiseTo=1,p.unlock(),p.whoosh(.8),nt("#act").textContent="Enter the site",Z.on=!0)}let te=To(ha.front),ce=Object.fromEntries(Gl.map(P=>[P,0])),xe={t:9};async function pe(){if(!(b.phase!=="wrist"||b.raise<.7)){b.phase="upgrade",Mi.dataset.phase="upgrade",b.crownTo=1,p.crown(),await Promise.all([u,Hl(.28)]),Object.assign(te,ut(To(ha.front),{}));for(let P of Gl)ce[P]=0;i.at=performance.now(),I();for(let P=1;P<=4;P++)se(P),p.generation(P),b.flash=P===4?.7:.3,Ns(12),P<4&&await Hl(1);re(0)}}function se(P){b.gen=P,o.generation(P),A.intensity=P<3?1.6:0}function re(P){b.phase="watch",Mi.dataset.phase="watch",b.crownTo=0,se(4),xe.t=zt?9:0,h.pos=h.to=P,h.idle=9,b.stop=0,ne(),qe(P),P&&gt()}async function _e(){b.phase==="watch"||b.phase==="upgrade"||(p.unlock(),nt("#skip").disabled=!0,await u,!(b.phase==="watch"||b.phase==="upgrade")&&(I(),re(0)))}nt("#skip").addEventListener("click",_e),nt("#act").addEventListener("click",()=>b.phase==="level"?j():pe());let Se={x:[],left:0,width:1},F="";function ne(){let P=nt("#rail").getBoundingClientRect();Se.left=P.left,Se.width=P.width,vs("#rail a").forEach(ee=>Se.x[+ee.dataset.stop]=ee.getBoundingClientRect().left-P.left),Se.x[0]=Se.x[1]-40;let K=R[1];Mi.style.setProperty("--ox",`${innerWidth*.28-K.offsetLeft}px`),b.open>=0&&ud(nt(".plate",U[b.open]))}function le(P){P-=Se.left;let K=1;for(;K<Ct-1&&Se.x[K+1]<P;)K++;let ee=Se.x[K],De=K<Ct-1?Se.x[K+1]:Se.width;return bn(K+bn((P-ee)/(De-ee),0,1),1,Ct-1)}{let P=nt("#rail"),K=!1;P.addEventListener("dragstart",ee=>ee.preventDefault()),P.addEventListener("pointerdown",ee=>{b.phase==="watch"&&(K=!0,P.setPointerCapture(ee.pointerId))}),P.addEventListener("pointermove",ee=>{K&&(pt(""),h.to=Un(le(ee.clientX),h.to,Ct),h.idle=-1e9)}),P.addEventListener("pointerup",ee=>{K&&(K=!1,h.idle=9,D(Math.round(le(ee.clientX)-.35)))}),P.addEventListener("pointercancel",()=>{K=!1,h.idle=1}),P.addEventListener("click",ee=>{let De=ee.target.closest("a");De&&(ee.preventDefault(),ee.detail===0&&D(+De.dataset.stop,{focus:!0}))})}let ge=new Float32Array(Ct).fill(9);function we(P){for(let K=0;K<Ct;K++){let ee=K-Yt(h.pos,Ct);ee>Ct/2&&(ee-=Ct),ee<-Ct/2&&(ee+=Ct);let De=bn(ee,-1,1),ht=R[K];if(Math.abs(De-ge[K])<4e-4&&ge[K]!==9)continue;ge[K]=De;let _t=b.sheet?0:bn(1-Math.abs(De)*(P?1.15:1.7),0,1);ht.style.opacity=_t,ht.style.visibility=_t>0?"visible":"hidden",_t>0&&(ht.style.transform=K===0?`translate3d(0, ${De*60}px, 0)`:P?`translate3d(${De*104}%, 0, 0)`:`translate3d(0, -50%, 0) rotate(${De*30}deg)`)}}let Te=new Ya,He=new Le,ue=nt("#stage"),Ge=new G,Ie={x:0,y:0,vx:0,vy:0};function Ee(P,K){if(b.phase!=="watch")return null;He.set(P/innerWidth*2-1,1-K/innerHeight*2),Te.setFromCamera(He,n);let ee=Te.intersectObjects(te.e>.5?o.gears.map(De=>De.hit):o.hits,!1).find(De=>De.object.userData.kind!=="job"||De.object.parent.scale.x>.5);return ee?ee.object.userData:null}let et=P=>(P.project(n),{x:(P.x+1)/2*innerWidth,y:(1-P.y)/2*innerHeight});function Lt(P,K){let ee=et(o.root.getWorldPosition(Ge)),De=et(o.root.localToWorld(Ge.set(0,1,0))),ht=et(o.root.localToWorld(Ge.set(1,0,0))),_t=ht.x-ee.x,Kt=De.x-ee.x,ji=ht.y-ee.y,Ki=De.y-ee.y,Yi=_t*Ki-Kt*ji||1,Ei=P-ee.x,Tn=K-ee.y,Ji=(Ki*Ei-Kt*Tn)/Yi,Ao=(_t*Tn-ji*Ei)/Yi;return{angle:Math.atan2(Ji,Ao),radius:Math.hypot(Ji,Ao)}}let oe={on:!1,used:!1,ms:0,at:0,gap:0,hand:0},Ye={gap:0},Tt={pusher_start:0,pusher_reset:0},it="";function Dt(P){P==="pusher_start"?(oe.on=!oe.on,oe.used||(oe.used=!0,oe.ms=0)):(oe.on||(oe.used=!1),oe.ms=0,Ae.counter=Yt(Ae.counter,10))}let Je=null;ue.addEventListener("pointerdown",P=>{ue.setPointerCapture(P.pointerId);let K=Ee(P.clientX,P.clientY),ee=b.phase==="watch"&&Math.cos(te.ry)>.5;Je={kind:b.phase!=="watch"?"look":K?.kind==="bezel"&&ee?"bezel":K?.kind==="dial"&&ee?"hand":K?.kind==="crown"?"crown":P.pointerType==="touch"?"swipe":"orbit",hit:K,x:P.clientX,y:P.clientY,moved:0,last:0,touch:P.pointerType==="touch"},K?.kind.startsWith("pusher")&&(it=K.kind,p.unlock(),p.pusher(!0),Ns(8),P.pointerType!=="touch"&&Dt(it)),Je.kind==="hand"&&(Je.hour=Lt(P.clientX,P.clientY).radius<.8),Je.kind==="bezel"&&(Je.from=Qe.a,Je.last=Lt(P.clientX,P.clientY).angle,Qe.held=!0),ue.classList.add("drag")}),addEventListener("pointermove",P=>{if(C.used=!0,C.x=P.clientX/innerWidth*2-1,C.y=P.clientY/innerHeight*2-1,!Je){if(P.target!==ue)pn(null);else{let De=Ee(P.clientX,P.clientY);pn(De),ue.classList.toggle("hot",b.phase==="wrist"||!!De&&De.kind!=="dial"),We(De?.kind==="gear"&&!b.sheet?De.index:-1)}return}let K=P.clientX-Je.x,ee=P.clientY-Je.y;if(Je.x=P.clientX,Je.y=P.clientY,Je.moved+=Math.abs(K)+Math.abs(ee),Je.kind==="look")b.phase==="level"&&x.turn(K*.0032,ee*.0026),b.phase==="wrist"&&Je.moved>26&&pe();else if(Je.kind==="bezel"){let De=Lt(P.clientX,P.clientY).angle,ht=Math.atan2(Math.sin(De-Je.last),Math.cos(De-Je.last));Je.last=De,Qe.a-=ht,Qe.v=0,V(performance.now()/1e3)}else if(Je.kind==="hand"&&Je.moved>5){de();let De=Je.hour?12:1,ht=Lt(P.clientX,P.clientY).angle/Fs*De;h.held===null&&(h.held=Ae.hour,h.pose=h.pos);let _t=h.held;h.held=Un(ht,h.held,De),Math.floor(_t*12)!==Math.floor(h.held*12)&&p.click(.35),pt(""),h.to=Nm(h.held,h.to),h.idle=9}else Je.kind==="crown"?Je.moved>10&&(Q(),q(ee/420)):Je.kind==="swipe"?(Math.abs(K)>0&&N(-K/(innerWidth*.62)),h.idle=-1e9):(Ie.vx=Ie.vy=0,Ie.y+=K*.006,Ie.x=bn(Ie.x+ee*.005,-1.2,1.2))});function un(){if(it&&(it="",p.pusher(!1)),!Je)return;let P=Je;if(Je=null,ue.classList.remove("drag"),Qe.held=!1,P.kind==="bezel"){if(P.moved<6)return O(1);let K=Math.round((Qe.a-P.from)/zl);K&&O(K);return}if(P.kind==="hand"&&h.held!==null){let K=Yt(h.held*60,720),ee=Math.abs(K-7)<(P.hour?5:1.6);h.off=Un(h.held-wo(h.pos),0,24),mi.off=0;let De=Lm(h.held);h.held=null,ee?Wt():De>=0&&k(De);return}if(!(P.kind==="swipe"&&(h.idle=1,P.moved>8))&&!(P.moved>8)){if(P.touch&&P.hit?.kind.startsWith("pusher"))return Dt(P.hit.kind);if(b.phase==="level")return j();if(b.phase==="wrist")return pe();P.hit?.kind==="gear"?k(P.hit.index):P.hit?.kind==="valve"?D(md):P.hit?.kind==="crown"?b.set?de():Q():P.hit?.kind==="job"&&be(P.hit.index)}}addEventListener("pointerup",un),addEventListener("pointercancel",()=>{it="",Je?.kind==="swipe"&&(h.idle=1),Je=null,h.held=null,Qe.held=!1,ue.classList.remove("drag")});{let P=null,K=nt("main");K.addEventListener("pointerdown",ee=>{ee.pointerType==="touch"&&b.phase==="watch"&&(P={x:ee.clientX,y:ee.clientY,on:!1})}),K.addEventListener("pointermove",ee=>{if(!P)return;let De=ee.clientX-P.x,ht=ee.clientY-P.y;!P.on&&Math.abs(De)>10&&Math.abs(De)>Math.abs(ht)*1.3&&(P.on=!0),P.on&&(N(-De/(innerWidth*.8)),P.x=ee.clientX,P.y=ee.clientY,h.idle=-1e9)});for(let ee of["pointerup","pointercancel"])K.addEventListener(ee,()=>{P?.on&&(h.idle=1),P=null})}function Wt(){b.sheet!=="secret"&&(de(),p.whoosh(1.2),zt||setTimeout(()=>p.crown(),1250),pt("secret"))}let vt={at:-1e9,start:0,from:0,dir:0,peak:0,low:0};function hn(P){let K=bn(P,-160,160)/230,ee=performance.now(),De=Math.abs(P),ht=Math.sign(P),_t=ee-vt.start;if(!ht)return;if(b.set)return q(P/1100);if(b.open>=0)return N(K);let Kt=Math.abs(h.to-vt.from)>=1;if((ee-vt.at>160||ht!==vt.dir||Kt&&De>24&&(_t>450&&De>vt.low*1.8||_t>750&&De>vt.peak*.9))&&(Object.assign(vt,{start:ee,from:Math.round(h.to),dir:ht,peak:0,low:1e9}),Kt=!1),vt.at=ee,vt.peak=Math.max(vt.peak,De),Kt){vt.low=Math.min(vt.low,De);return}N(bn(h.to+K,vt.from-1,vt.from+1)-h.to)}addEventListener("wheel",P=>{if(b.phase!=="watch")return;let K=P.target.closest?.(".card, .sheet"),ee=Math.abs(P.deltaY)>Math.abs(P.deltaX)?P.deltaY:P.deltaX,De=P.deltaMode===1?ee*30:ee;K&&K.scrollHeight>K.clientHeight+4&&!(De>0?K.scrollTop+K.clientHeight>=K.scrollHeight-2:K.scrollTop<=1)||hn(De)},{passive:!0});let dn={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right"},On="";addEventListener("keydown",P=>{if(P.metaKey||P.ctrlKey||P.altKey)return;let K=P.target.closest?.("a, button")&&["Enter","Space"].includes(P.code);if(b.phase==="level"){dn[P.code]?(_.add(dn[P.code]),P.preventDefault()):!K&&["Enter","Space","Escape","KeyP"].includes(P.code)&&(P.preventDefault(),j());return}if(b.phase==="wrist"){!K&&["Enter","Space"].includes(P.code)&&(P.preventDefault(),pe());return}if(b.phase!=="watch"||K)return;if(On=(On+P.key).slice(-3),On==="007")return Wt();let ee={ArrowRight:()=>H(1),ArrowDown:()=>H(1),ArrowLeft:()=>H(-1),ArrowUp:()=>H(-1),PageDown:()=>O(1),PageUp:()=>O(-1),Home:()=>D(0),End:()=>D(Ct-1),KeyM:w,KeyC:()=>b.set?de():Q(),Escape:()=>b.set?de():b.sheet?pt(""):D(0)}[P.code];ee&&(P.preventDefault(),ee())}),addEventListener("keyup",P=>_.delete(dn[P.code])),addEventListener("blur",()=>_.clear()),addEventListener("resize",()=>{ne(),ge.fill(9)}),addEventListener("hashchange",()=>{b.phase==="watch"&&St(location.hash.slice(1))});let Nt=(P,K,ee,De,ht,_t,Kt)=>{let ji=Math.sqrt(_t),Ki=Math.max(1,Math.ceil(ht/.009)),Yi=ht/Ki,Ei=P[ee],Tn=K[ee];for(let Ji=0;Ji<Ki;Ji++)Tn+=(_t*(De-Ei)-2*Kt*ji*Tn)*Yi,Ei+=Tn*Yi;P[ee]=Ei,K[ee]=Tn},kn=new Ce(16773598),mi={pos:0,off:0},qi={a:0},Si={x:0,y:0},wi=To({}),Eo=new Jn,Wl=new Xe,fn=new G,T=new G,B=new G,$=[44,.82],Y=[11,.95],J=[34,.3],ye={h:wo(0)},Ne={h:0},Me={y:0},Re={y:0},Ae={hour:wo(0),counter:0,year:2026,counterV:0,yearV:0},Ke={counter:0,year:0,hour:0};function ut(P,K){let ee=innerWidth/innerHeight;return E()?P.d*=K.near?1.3:Math.max(1,fr(.84/ee,Math.max(.86/ee,1.72),bn(P.side,0,1))):ee<1.5&&(P.d*=1.5/ee),P}function Be(){let P=!1;if(b.phase!=="watch")Object.assign(wi,Vl,ha.front);else if(b.sheet==="secret")Object.assign(wi,Vl,ha.secret);else if(b.open>=0)Object.assign(wi,l[b.open]),P=!0;else{let K=h.held===null?h.pos:h.pose,ee=Math.floor(K),De=Fm(K-ee),ht=c[Yt(ee,Ct)],_t=c[Yt(ee+1,Ct)];for(let Kt of Gl)wi[Kt]=fr(ht[Kt],_t[Kt],De);if(Math.abs(ht.ry-_t.ry)>Math.PI&&(wi.ry=fr(ht.ry,Un(_t.ry,ht.ry,Fs),De)),P=wi.d<8,h.held===null){let Kt=Math.floor(h.to);wi.e=fr(c[Yt(Kt,Ct)].e,c[Yt(Kt+1,Ct)].e,Fm(h.to-Kt))}}return ut(wi,{near:P})}let ot=performance.now(),rt=0,Et=1,At=13,rn=!0;function Fe(P){requestAnimationFrame(Fe);let K=(P-ot)/1e3;ot=P;let ee=bn(K,5e-4,.05);rt+=ee,window.__frames=(window.__frames||0)+1,rt>3&&e.pace(K);let De=1-Math.exp(-ee*4);C.sx+=(C.x-C.sx)*De,C.sy+=(C.y-C.sy)*De,b.flash*=Math.exp(-ee*7),b.crown+=(b.crownTo-b.crown)*(1-Math.exp(-ee*26)),a.uTime.value=rt,a.uFlash.value=b.flash;let ht=innerHeight*e.ratio;if(b.phase==="level"||b.phase==="wrist"){b.raise+=(b.raiseTo-b.raise)*(1-Math.exp(-ee*(zt?60:5.2))),b.raiseTo-b.raise<.002&&(b.raise=b.raiseTo);let ze=innerWidth/innerHeight,kt=Math.min(.74,.84*ze);x.camera.aspect=ze,x.camera.fov=ze<1?74:60,x.camera.updateProjectionMatrix(),x.update(ee,rt,_,b.raise,kt,b.crown);let Ht=rt%1.1<.72;if(b.phase==="level"){let Xn=zt?99:Math.floor((rt-.5)*24),jl=(Lo,Jl)=>Lo.slice(0,Math.max(0,Xn-Jl)),Bm=ze<1?[["MISSION 1",320,215,44,"#c9d2d8"],["FIND OUT",320,275,58,"#ffffff"],["WHO VIDHAN IS",320,335,58,"#ffffff"]]:[["MISSION 1",28,50,20,"#c9d2d8","left"],["FIND OUT WHO VIDHAN IS",28,82,27,"#ffffff","left"]],Kl=0,Yl=Bm.map(([Lo,...Jl])=>{let zm=[jl(Lo,Kl),...Jl];return Kl+=Lo.length+5,zm});Ht&&Xn>Kl&&Yl.push([bs?"TAP TO START":"PRESS ENTER TO START THE MISSION",320,ze<1?425:400,ze<1?62:30,"#ffd23e"]),bs||Yl.push(["WASD  WALK     DRAG  LOOK",320,440,20,"#c9d2d8"]),x.setHud(Yl,!0)}else x.setHud([[bs?"TAP TO ENTER":"CLICK TO ENTER",320,452,ze<1?62:34,"#ffd23e"]],Ht&&b.raise>.85);r.bloom.enabled=r.shafts.enabled=r.motion.enabled=!1,a.uPixel.value=Math.max(1,ht/(ze<1?420:270)),a.uRetro.value=1,a.uSplit.value=0,e.renderer.shadowMap.autoUpdate=!1,r.render(x.scene,x.camera,ee);return}let _t=b.gen>3,Kt=b.phase==="watch",ji=E();if(e.renderer.shadowMap.autoUpdate=b.gen>1,r.bloom.enabled=_t,a.uPixel.value=[1,ht/270,ht/480,1,1][b.gen],a.uRetro.value=[0,1,.6,0,0][b.gen],a.uSplit.value=_t?1:0,Kt){h.idle+=ee,h.idle>.13&&h.idle<8&&!b.set&&h.to!==Math.round(h.to)&&(tt(),h.idle=9),zt?h.pos=h.to:Nt(h,mi,"pos",h.to,ee,44,1),Math.abs(h.to-h.pos)<5e-4&&Math.abs(mi.pos)<.002&&(h.pos=h.to);let ze=Yt(Math.round(h.pos),Ct);ze!==b.stop&&(qe(ze),rn=!1);let kt=h.pos===h.to||Math.abs(h.to-h.pos)<.03&&h.idle>.2;kt&&!rn&&!b.set?(rn=!0,gt()):!kt&&h.to!==Math.round(h.pos)&&(rn=!1),we(ji)}let Ki=wo(h.pos),Yi=b.sheet==="secret"?Un(7/60,Ki+h.off,24)-Ki:b.open>=0?Im(b.open)-12:0;h.held!==null?Ae.hour=h.held:Kt?(zt?h.off=Yi:Nt(h,mi,"off",Yi,ee,40,1),Ae.hour=Ki+h.off):Ae.hour=10+9/60,zt||!Kt||h.held!==null?(ye.h=Ae.hour,Ne.h=0):(ye.h=Un(ye.h,Ae.hour,24),Nt(ye,Ne,"h",Ae.hour+pd(h.to)-pd(h.pos)+Yi-h.off,ee,...$)),zt?Me.y=0:Nt(Me,Re,"y",Kt?bn(mi.pos,-3,3)*.075:0,ee,...J);let Ei=Be();for(let ze of Gl)zt?te[ze]=Ei[ze]:Nt(te,ce,ze,ze==="ry"?Un(Ei.ry,te.ry,Fs):Ei[ze],ee,...ze==="e"?Y:[ze==="type"?14:70,1]);Je?.kind!=="orbit"?(Nt(Ie,Si,"x",0,ee,22,.7),Nt(Ie,Si,"y",Un(0,Ie.y,Fs),ee,22,.7)):Si.x=Si.y=0;let Tn=_t&&!zt?1:0;xe.t+=ee;let Ji=Math.exp(-xe.t*1.15),Ao=Math.max(0,te.e),Om=bn(te.u,0,1.05);o.root.rotation.set(te.rx+Ie.x+Tn*(C.sy*.09*(1-.7*te.year)+Math.sin(rt*.5)*.016),te.ry+Ie.y+Me.y+Tn*(C.sx*.13+Math.sin(rt*.37)*.024),te.rz),o.explode(Ao,Om,te.bx,te.by),X.a+=(X.to-X.a)*(1-Math.exp(-ee*14)),o.P.crown.rotation.x=X.a,o.P.crown.position.x+=b.crown*.12,fn.set(te.fx,te.fy,te.fz).applyEuler(Eo.set(te.rx,te.ry,te.rz)),n.aspect=innerWidth/innerHeight,n.position.set(fn.x,fn.y+te.up,fn.z*.6+te.d),n.updateProjectionMatrix(),n.projectionMatrix.elements[8]+=ji?0:te.side*.44,n.projectionMatrix.elements[9]+=ji?-te.side*.5-(1-te.side)*.1:0,n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),n.updateMatrixWorld();let gd=b.sheet==="secret";if(d.update(gd,ee,zt),d.shown){let ze=d.u,kt=n.aspect;o.root.updateMatrixWorld(),Ge.setFromMatrixPosition(o.root.matrixWorld).project(n),ze.aspect.value=kt,ze.at.value.set(Ge.x*kt,Ge.y);let Ht=Ge.x*kt,Xn=Ge.y;Ge.setFromMatrixPosition(o.root.matrixWorld).add(B.set(0,2.45,0)).project(n),B.set(0,0,0),ze.hole.value=Math.hypot(Ge.x*kt-Ht,Ge.y-Xn),ze.lean.value.set(-C.sx,C.sy).multiplyScalar(.1*Tn)}let xd=gd&&d.u.t.value>.3?10:Dm(Ae.hour);s.setHour(xd),s.setPresence(b.sheet==="secret"?0:1);let _s=Math.max(0,te.lamp)*(_t?1-Ji*.55:1),bd=C.sx*.3*Tn+Math.sin(rt*.16)*.12*Tn-Ji*3.4;t.environmentRotation.set(C.sy*.14*Tn,bd,0),o.crystal.uniforms.uRot.value.setFromMatrix4(Wl.makeRotationFromEuler(Eo.set(-t.environmentRotation.x,-bd,0))),t.environmentIntensity=_s,o.crystal.uniforms.uGain.value=_s;let Us=s.light;if(e.key.position.copy(Us.dir).multiplyScalar(10),e.key.color.copy(Us.color),e.key.intensity=Us.intensity*_s,d.shown){let ze=d.u.on.value;e.key.color.lerp(kn,ze),e.key.intensity=fr(e.key.intensity,3.6,ze)}e.rim.position.copy(Us.rimDir).multiplyScalar(10),e.rim.color.copy(Us.rimColor),e.rim.intensity=Us.rimIntensity*_s;let vd=C.sx*1.7*Tn+Math.sin(rt*.33)*.9*(zt?0:1),_d=-C.sy*1.3*Tn+Math.cos(rt*.26)*.5*(zt?0:1);e.spot.position.set(fn.x+3.2+vd,fn.y+4.6+_d,fn.z+9),e.spot.target.position.set(fn.x+vd*.75,fn.y+_d*.75,fn.z),e.spot.intensity=Math.max(0,te.spot)*(1-Ji)*fr(1.5,3.7,Us.night),yn.uLamp.value=_s*(z().section==="hero"?0:1),yn.uLume.value=Math.max(0,te.lume),yn.uWater.value=zt?0:te.water,yn.uTime.value=rt,o.disc.uniforms.lamp.value=.25+.75*_s,r.bloom.strength=.026+te.lume*.21,r.bloom.threshold=2.2-te.lume*1.75,Np(xd,r.grade),r.shafts.enabled=_t&&s.sun.visible>.01,r.shafts.pos.set(s.sun.ndc.x*.5+.5,s.sun.ndc.y*.5+.5),r.shafts.strength=s.sun.visible*_s,r.shafts.color.copy(s.sun.color),S.update(ji?0:bn(te.type,0,1),.2+rt*.16%3.2),M.update(rt,ht*1.9,.4+.6*_s),Qe.held?qi.a=0:(zt?Qe.a=Qt():Nt(Qe,qi,"a",Qt(),ee,90,.74),V(rt)),o.P.bezel.rotation.z=Qe.a,yn.uPick.value=Qe.a;let Ro=b.wheelOut<0;Et+=((Ro?1:0)-Et)*(1-Math.exp(-ee*(Ro?5:2.4)));let ql=(performance.now()-i.at)/1e3,Co=Math.floor(ql),yd=ql-Co,km=zt?1:1-Math.exp(-yd*42)*Math.cos(yd*78);Ro&&(Ae.second=i.sec+Co-1+km);{let ze=performance.now();oe.on&&Ro&&(oe.ms+=ze-oe.at),oe.at=ze}let Po=oe.used?"stopwatch":he>=0?`job${he}`:b.set?"stopped":"clock";Po==="stopped"&&oe.was!==Po&&(oe.still=Ae.second??0);let Xl=oe.used?Math.floor(oe.ms/125)/8:he>=0?o.jobs[he].hour*5:b.set?oe.still:Ae.second??0;(oe.was!==Po||oe.ms<oe.from)&&(oe.gap=zt?0:Un(oe.hand,Xl,60)-Xl,Ye.gap=0),oe.was=Po,oe.from=oe.ms,Nt(oe,Ye,"gap",0,ee,320,.62),oe.hand=Xl+oe.gap;for(let ze in Tt)Nt(o.pressed,Tt,ze,it===ze?1:0,ee,1600,.8);o.setTime(Yt(ye.h,12),oe.hand);let Md=z();Nt(Ae,Ke,"counter",oe.used?Math.floor(oe.ms/6e4):b.open+1,ee,zt?4e3:60,.7),Nt(Ae,Ke,"year",Md.year,ee,zt?4e3:40,.8),o.setCounters?.({project:Ae.counter,year:Ae.year,hour:Yt(Ae.hour,24)});let Io=b.phase==="watch"&&!b.sheet&&z().section==="record"&&Math.abs(h.pos-Math.round(h.pos))<.3;if(o.jobs.forEach((ze,kt)=>{let Ht=Io?kt===he?1.22:1:0;zt?ze.s=Ht:(!Io||rt>(ze.wait??0))&&Nt(ze,ze.speed,"s",Ht,ee,...Io?[170,.62]:[170,1]),Io||(ze.wait=rt+.25+kt*.09),ze.o.visible=ze.s>.01,ze.o.scale.setScalar(Math.max(.001,ze.s)),ze.face.material.emissiveIntensity=kt===he?.34:.12}),f.visible=te.year>.01,f.visible){let ze=f.material.uniforms,kt=Lt((C.x+1)/2*innerWidth,(C.y+1)/2*innerHeight),Ht=te.year>.9&&C.used&&kt.radius>2.15&&kt.radius<4&&!Je?Math.floor(Yt(kt.angle/Fs,1)*hr.days.length):-1;if(ze.on.value=zt?1:bn(te.year,0,1),ze.time.value=zt?0:rt,ze.pick.value=Ht<0?-1:Ht/hr.days.length,Ht!==y){y=Ht;let Xn=new Date(hr.from+"T00:00Z");Xn.setUTCDate(Xn.getUTCDate()+Ht),m.classList.toggle("one",Ht>=0),m.textContent=Ht<0?g:`${Xn.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}: ${hr.days[Ht]} contribution${hr.days[Ht]===1?"":"s"}`}}for(let ze=0;ze<o.gears.length;ze++){let kt=o.gears[ze],Ht=ze===b.wheelOut?.95:ze===It?.24:0;kt.lift+=(Ht-kt.lift)*(1-Math.exp(-ee*9)),kt.o.position.z=kt.base.z+kt.lift}o.disc.uniforms.turn.value=zt?.8:rt*.42+Ie.y*2.2,o.turnGears(zt?ee*.2:ee,Et,ql,b.open),o.root.updateMatrixWorld();let da=et(o.pip());da.x=bn(da.x,-40,innerWidth+40),da.y=bn(da.y,-40,innerHeight+40),v.update(ee,da),pr();{let ze=performance.now();Kt&&ze-Z.at<1e3&&(Z.ms+=ze-Z.at),Z.at=ze,Kt&&z().section==="contact"&&fe()}if(Kt){let ze=Math.round(Yt(Ae.hour,24)*60)%1440,kt=`${String(Math.floor(ze/60)).padStart(2,"0")}:${String(ze%60).padStart(2,"0")}`;kt!==F&&(F=kt,ri.textContent=kt);let Ht=Yt(h.pos,Ct),Xn=Math.floor(Ht),jl=fr(Se.x[Xn],Xn===Ct-1?Se.width+40:Se.x[Xn+1],Ht-Xn);ri.style.transform=`translate3d(${jl}px, 0, 0)`,ri.style.opacity=bn(Math.min(Ht,Ct-Ht)*2,0,1),Mi.style.setProperty("--shade",b.sheet?1:bn(Math.min(Ht,Ct-Ht)*1.5,0,1)),Md.section==="contact"&&Co!==Ae.n&&(Ae.n=Co,Xi.textContent=new Date().toLocaleTimeString("en-GB",{timeZone:xs.timeZone,hour:"2-digit",minute:"2-digit"}))}fn.copy(B).project(n),r.motion.enabled=_t&&!zt,r.motion.shift.set((fn.x-T.x)/2,(fn.y-T.y)/2),r.motion.zoom=At/te.d-1,r.motion.center.set(fn.x/2+.5,fn.y/2+.5),T.copy(fn),At=te.d,s.beforeRender(ee,rt),r.render(t,n,ee)}let cn=nt("#tip"),lt=null,Ti="";function pn(P){let K=lt;lt=P&&!b.sheet?P:null;let ee=lt?.kind==="job"?lt.index:-1;ee>=0?ke(ee):K?.kind==="job"&&ke(Oe)}function pr(){let P=b.phase!=="watch"||b.sheet?"":b.set&&!lt?.kind.startsWith("pusher")?"crown":bs?"":lt?.kind??"",K=P==="crown"?b.set?bs?"Swipe to turn. Tap to push in":"Scroll to turn. Click to push in":"Pull out to stop time":P==="pusher_start"?oe.on?"Stop":"Start the stopwatch":P==="pusher_reset"&&oe.used?"Back to zero":P==="job"?nt("h3",Ue[lt.index]).textContent:"";if(K!==Ti&&(Ti=K,K&&(cn.textContent=K),cn.classList.toggle("on",!!K)),!K)return;let ee=o.hits.find(_t=>_t.userData.kind===P&&(P!=="job"||_t.userData.index===lt.index)),De=et(ee.getWorldPosition(Ge)),ht=cn.offsetWidth;cn.style.transform=`translate(${bn(De.x-(P==="job"?ht/2:ht-44),12,innerWidth-ht-12)}px, ${bn(De.y+(P==="job"?34:46),70,innerHeight-130)}px)`}let ri=nt("#now"),Xi=nt("#ist");je();let xt=location.hash.slice(1),en=U.findIndex(P=>P.id===`project-${xt}`),Bn=en>=0?md:fd(xt),Ot=Bn>0||zt;R.forEach(P=>P.inert=!0),Ot?(await u,re(Math.max(0,Bn)),en>=0&&k(en)):(Mi.dataset.phase="level",u.catch(Um)),addEventListener("pointerdown",()=>{b.phase==="watch"&&!p.running&&!p.muted&&I()},{once:!0}),requestAnimationFrame(Fe),location.hostname==="localhost"&&(window.__watch={S:b,J:h,hands:ye,swing:Me,chrono:oe,camera:n,stem:X,mission:Z,crownIn:de,crownOut:Q,pickJob:ke,go:D,cover:pt,openProject:k,cut:()=>sn(nt(".plate",U[b.open])),takeOut:yt,cur:te,shown:Ae,audio:p,stage:e,level:x,get watch(){return o}})}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
