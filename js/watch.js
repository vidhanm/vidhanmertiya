var Df=0,Ju=1,Nf=2;var $u=0,ar=1,Ff=2,sa=3,zi=0,An=1,rn=2,_s=0,ra=1,or=2,Zu=3,Qu=4,cr=5;var lr=100,Uf=101,Of=102,kf=103,Bf=104,zf=200,ys=201,Hf=202,Gf=203,ro=204,eh=205,Vf=206,Wf=207,qf=208,Xf=209,jf=210,Kf=211,Yf=212,Xc=213,jc=214,Sc=0,wc=1,Ec=2,kr=3,Tc=4,Ac=5,Rc=6,Cc=7,ao=0,Jf=1,$f=2,Hi=0,th=1,nh=2,ih=3,oo=4,sh=5,rh=6,ah=7,Ou="attached",Zf="detached",oh=300,Ms=301,Us=302,co=303,lo=304,_n=1e3,hi=1001,Br=1002,Ft=1003,aa=1004;var uo=1005;var qt=1006,Kc=1007;var Xn=1008;var jn=1009,ch=1010,lh=1011,oa=1012,Yc=1013,Ai=1014,Bn=1015,zn=1016,Jc=1017,$c=1018,ur=1020,uh=35902,ho=35899,hh=1021,fo=1022,mi=1023,Ni=1026,Gi=1027,hr=1028,Zc=1029,Os=1030,Qc=1031;var el=1033,po=33776,mo=33777,go=33778,xo=33779,tl=35840,nl=35841,il=35842,sl=35843,rl=36196,al=37492,ol=37496,cl=37488,ll=37489,bo=37490,ul=37491,hl=37808,dl=37809,fl=37810,pl=37811,ml=37812,gl=37813,xl=37814,bl=37815,vl=37816,_l=37817,yl=37818,Ml=37819,Sl=37820,wl=37821,El=36492,Tl=36494,Al=36495,Rl=36283,Cl=36284,vo=36285,Pl=36286;var Ys=2300,Js=2301,yc=2302,ku=2303,Bu=2400,zu=2401,Hu=2402,Qf=2500;var dh=0,_o=1,ca=2,ep=3200;var la=0,tp=1,ni="",Ht="srgb",Fn="srgb-linear",Na="linear",At="srgb";var Mc=7680;var np=519,ip=512,sp=513,rp=514,fh=515,ap=516,op=517,ph=518,mh=519,gh=35044,Il=35048;var xh="300 es",di=2e3,zr=2001;function p0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var m0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(m0.Float16Array=Float16Array);function g0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cp(){let i=Hr("canvas");return i.style.display="block",i}var Hd={},Gr=null;function Fa(...i){let e="THREE."+i.shift();Gr?Gr("log",e,...i):console.log(e,...i)}function lp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=lp(i);let e="THREE."+i.shift();if(Gr)Gr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=lp(i);let e="THREE."+i.shift();if(Gr)Gr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fi(...i){let e=i.join(" ");e in Hd||(Hd[e]=!0,Ge(...i))}function up(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var hp={[Sc]:Sc,[Ec]:Rc,[Tc]:Tc,[kr]:Ac,[wc]:wc,[Rc]:Ec,[Cc]:Cc,[Ac]:kr},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gd=1234567,La=Math.PI/180,$s=180/Math.PI;function Vi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function bh(i,e){return(i%e+e)%e}function x0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function b0(i,e,t){return i!==e?(t-i)/(e-i):0}function Da(i,e,t){return(1-t)*i+t*e}function v0(i,e,t,n){return Da(i,e,1-Math.exp(-t*n))}function _0(i,e=1){return e-Math.abs(bh(i,e*2)-e)}function y0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function M0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function S0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function w0(i,e){return i+Math.random()*(e-i)}function E0(i){return i*(.5-Math.random())}function T0(i){i!==void 0&&(Gd=i);let e=Gd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function A0(i){return i*La}function R0(i){return i*$s}function C0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function P0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function yo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function I0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*u,o*l);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ll(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _h(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var gi={DEG2RAD:La,RAD2DEG:$s,generateUUID:Vi,clamp:gt,euclideanModulo:bh,mapLinear:x0,inverseLerp:b0,lerp:Da,damp:v0,pingpong:_0,smoothstep:y0,smootherstep:M0,randInt:S0,randFloat:w0,randFloatSpread:E0,seededRandom:T0,degToRad:A0,radToDeg:R0,isPowerOfTwo:C0,ceilPowerOfTwo:P0,floorPowerOfTwo:yo,setQuaternionFromProperEuler:I0,normalize:_h,denormalize:vh},Ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],S=r[a+3];if(h!==S||c!==d||l!==p||u!==g){let x=c*d+l*p+u*g+h*S;x<0&&(d=-d,p=-p,g=-g,S=-S,x=-x);let m=1-o;if(x<.9995){let b=Math.acos(x),w=Math.sin(b);m=Math.sin(m*b)/w,o=Math.sin(o*b)/w,c=c*m+d*o,l=l*m+p*o,u=u*m+g*o,h=h*m+S*o}else{c=c*m+d*o,l=l*m+p*o,u=u*m+g*o,h=h*m+S*o;let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-o*p,e[t+2]=l*g+u*p+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hu.copy(this).projectOnVector(e),this.sub(hu)}reflect(e){return this.sub(hu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hu=new G,Vd=new Un,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],S=s[0],x=s[3],m=s[6],b=s[1],w=s[4],M=s[7],A=s[2],v=s[5],f=s[8];return r[0]=a*S+o*b+c*A,r[3]=a*x+o*w+c*v,r[6]=a*m+o*M+c*f,r[1]=l*S+u*b+h*A,r[4]=l*x+u*w+h*v,r[7]=l*m+u*M+h*f,r[2]=d*S+p*b+g*A,r[5]=d*x+p*w+g*v,r[8]=d*m+p*M+g*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,p=l*r-a*c,g=t*h+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=h*S,e[1]=(s*l-u*n)*S,e[2]=(o*n-s*a)*S,e[3]=d*S,e[4]=(u*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=p*S,e[7]=(n*c-l*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(du.makeScale(e,t)),this}rotate(e){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(du.makeRotation(-e)),this}translate(e,t){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(du.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},du=new tt,Wd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L0(){let i={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?Na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fn]:{primaries:e,whitePoint:n,transfer:Na,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var ft=L0();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,Pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sr===void 0&&(Sr=Hr("canvas")),Sr.width=e.width,Sr.height=e.height;let s=Sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},D0=0,Vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fu(s[a].image)):r.push(fu(s[a]))}else r=fu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var N0=0,pu=new G,pn=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hi,s=hi,r=qt,a=Xn,o=mi,c=jn,l=i.DEFAULT_ANISOTROPY,u=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Vi(),this.name="",this.source=new Vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pu).x}get height(){return this.source.getSize(pu).y}get depth(){return this.source.getSize(pu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _n:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case Br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _n:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case Br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=oh;pn.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],S=c[2],x=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-S)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+S)<.1&&Math.abs(g+x)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,M=(p+1)/2,A=(m+1)/2,v=(u+d)/4,f=(h+S)/4,y=(g+x)/4;return w>M&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=v/n,r=f/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=f/r,s=y/r),this.set(n,s,r,t),this}let b=Math.sqrt((x-g)*(x-g)+(h-S)*(h-S)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(x-g)/b,this.y=(h-S)/b,this.z=(d-u)/b,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ic=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ua=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ka=class extends yn{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Oa(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Ze=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,h,d,p,g,S,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,d,p,g,S,x)}set(e,t,n,s,r,a,o,c,l,u,h,d,p,g,S,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=p,m[7]=g,m[11]=S,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),a=1/wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*h,g=o*u,S=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-S*l,t[9]=-o*c,t[2]=S-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,g=l*u,S=l*h;t[0]=d+S*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=S+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,g=l*u,S=l*h;t[0]=d-S*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=S-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,p=a*h,g=o*u,S=o*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+S,t[1]=c*h,t[5]=S*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,S=o*l;t[0]=c*u,t[4]=S-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-S*h}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,S=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+S,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=S*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(F0,e,U0)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),As.crossVectors(n,$n),As.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),As.crossVectors(n,$n)),As.normalize(),qo.crossVectors($n,As),s[0]=As.x,s[4]=qo.x,s[8]=$n.x,s[1]=As.y,s[5]=qo.y,s[9]=$n.y,s[2]=As.z,s[6]=qo.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],S=n[6],x=n[10],m=n[14],b=n[3],w=n[7],M=n[11],A=n[15],v=s[0],f=s[4],y=s[8],C=s[12],P=s[1],O=s[5],R=s[9],_=s[13],N=s[2],k=s[6],z=s[10],B=s[14],W=s[3],L=s[7],F=s[11],j=s[15];return r[0]=a*v+o*P+c*N+l*W,r[4]=a*f+o*O+c*k+l*L,r[8]=a*y+o*R+c*z+l*F,r[12]=a*C+o*_+c*B+l*j,r[1]=u*v+h*P+d*N+p*W,r[5]=u*f+h*O+d*k+p*L,r[9]=u*y+h*R+d*z+p*F,r[13]=u*C+h*_+d*B+p*j,r[2]=g*v+S*P+x*N+m*W,r[6]=g*f+S*O+x*k+m*L,r[10]=g*y+S*R+x*z+m*F,r[14]=g*C+S*_+x*B+m*j,r[3]=b*v+w*P+M*N+A*W,r[7]=b*f+w*O+M*k+A*L,r[11]=b*y+w*R+M*z+A*F,r[15]=b*C+w*_+M*B+A*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],S=e[7],x=e[11],m=e[15],b=c*p-l*d,w=o*p-l*h,M=o*d-c*h,A=a*p-l*u,v=a*d-c*u,f=a*h-o*u;return t*(S*b-x*w+m*M)-n*(g*b-x*A+m*v)+s*(g*w-S*A+m*f)-r*(g*M-S*v+x*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],S=e[13],x=e[14],m=e[15],b=t*o-n*a,w=t*c-s*a,M=t*l-r*a,A=n*c-s*o,v=n*l-r*o,f=s*l-r*c,y=u*S-h*g,C=u*x-d*g,P=u*m-p*g,O=h*x-d*S,R=h*m-p*S,_=d*m-p*x,N=b*_-w*R+M*O+A*P-v*C+f*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/N;return e[0]=(o*_-c*R+l*O)*k,e[1]=(s*R-n*_-r*O)*k,e[2]=(S*f-x*v+m*A)*k,e[3]=(d*v-h*f-p*A)*k,e[4]=(c*P-a*_-l*C)*k,e[5]=(t*_-s*P+r*C)*k,e[6]=(x*M-g*f-m*w)*k,e[7]=(u*f-d*M+p*w)*k,e[8]=(a*R-o*P+l*y)*k,e[9]=(n*P-t*R-r*y)*k,e[10]=(g*v-S*M+m*b)*k,e[11]=(h*M-u*v-p*b)*k,e[12]=(o*C-a*O-c*y)*k,e[13]=(t*O-n*C+s*y)*k,e[14]=(S*w-g*A-x*b)*k,e[15]=(u*A-h*w+d*b)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,p=r*u,g=r*h,S=a*u,x=a*h,m=o*h,b=c*l,w=c*u,M=c*h,A=n.x,v=n.y,f=n.z;return s[0]=(1-(S+m))*A,s[1]=(p+M)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(p-M)*v,s[5]=(1-(d+m))*v,s[6]=(x+b)*v,s[7]=0,s[8]=(g+w)*f,s[9]=(x-b)*f,s[10]=(1-(d+S))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),c=wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mi.copy(this);let l=1/a,u=1/o,h=1/c;return Mi.elements[0]*=l,Mi.elements[1]*=l,Mi.elements[2]*=l,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=h,Mi.elements[9]*=h,Mi.elements[10]*=h,t.setFromRotationMatrix(Mi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=di,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,S;if(c)g=r/(a-r),S=a*r/(a-r);else if(o===di)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===zr)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=di,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,S;if(c)g=1/(a-r),S=a/(a-r);else if(o===di)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===zr)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wr=new G,Mi=new Ze,F0=new G(0,0,0),U0=new G(1,1,1),As=new G,qo=new G,$n=new G,Xd=new Ze,jd=new Un,ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jd.setFromEuler(this),this.setFromQuaternion(jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},O0=0,Kd=new G,Er=new Un,rs=new Ze,Xo=new G,Ma=new G,k0=new G,B0=new Un,Yd=new G(1,0,0),Jd=new G(0,1,0),$d=new G(0,0,1),Zd={type:"added"},z0={type:"removed"},Tr={type:"childadded",child:null},mu={type:"childremoved",child:null},gu=!0,xu=!0,sn=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new ei,n=new Un,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new tt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=gu,this.matrixWorldAutoUpdate=xu,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Yd,e)}rotateY(e){return this.rotateOnAxis(Jd,e)}rotateZ(e){return this.rotateOnAxis($d,e)}translateOnAxis(e,t){return Kd.copy(e).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yd,e)}translateY(e){return this.translateOnAxis(Jd,e)}translateZ(e){return this.translateOnAxis($d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xo.copy(e):Xo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Ma,Xo,this.up):rs.lookAt(Xo,Ma,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(rs),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zd),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(z0),mu.child=e,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zd),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,e,k0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,B0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xu=e}};sn.DEFAULT_UP=new G(0,1,0);var En=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},H0={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let S of e.hand.values()){let x=t.getJointPose(S,n),m=this._getHandJoint(l,S);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function bu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=bh(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=bu(a,r,e+1/3),this.g=bu(a,r,e),this.b=bu(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=dp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return ft.workingToColorSpace(In.copy(this),e),Math.round(gt(In.r*255,0,255))*65536+Math.round(gt(In.g*255,0,255))*256+Math.round(gt(In.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Ht){ft.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Ws),Si.s===0&&(Si.h=Ws.h),Ws.s===0&&(Ws.h=Si.h);let n=Da(Si.h,Ws.h,t),s=Da(Si.s,Ws.s,t),r=Da(Si.l,Ws.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Ce;Ce.NAMES=dp;var Ba=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ui=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new G,as=new G,vu=new G,os=new G,Ar=new G,Rr=new G,Qd=new G,_u=new G,yu=new G,Mu=new G,Su=new ut,wu=new ut,Eu=new ut,za=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wi.subVectors(s,t),as.subVectors(n,t),vu.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(as),c=wi.dot(vu),l=as.dot(as),u=as.dot(vu),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,os)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,os.x),c.addScaledVector(a,os.y),c.addScaledVector(o,os.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Su.setScalar(0),wu.setScalar(0),Eu.setScalar(0),Su.fromBufferAttribute(e,t),wu.fromBufferAttribute(e,n),Eu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Su,r.x),a.addScaledVector(wu,r.y),a.addScaledVector(Eu,r.z),a}static isFrontFacing(e,t,n,s){return wi.subVectors(n,t),as.subVectors(e,t),wi.cross(as).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),as.subVectors(this.a,this.b),wi.cross(as).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ar.subVectors(s,n),Rr.subVectors(r,n),_u.subVectors(e,n);let c=Ar.dot(_u),l=Rr.dot(_u);if(c<=0&&l<=0)return t.copy(n);yu.subVectors(e,s);let u=Ar.dot(yu),h=Rr.dot(yu);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(Ar,a);Mu.subVectors(e,r);let p=Ar.dot(Mu),g=Rr.dot(Mu);if(g>=0&&p<=g)return t.copy(r);let S=p*l-c*g;if(S<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Rr,o);let x=u*g-p*h;if(x<=0&&h-u>=0&&p-g>=0)return Qd.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Qd,o);let m=1/(x+S+d);return a=S*m,o=d*m,t.copy(n).addScaledVector(Ar,a).addScaledVector(Rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ti=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)),jo.applyMatrix4(e.matrixWorld),this.union(jo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Sa),Ko.subVectors(this.max,Sa),Cr.subVectors(e.a,Sa),Pr.subVectors(e.b,Sa),Ir.subVectors(e.c,Sa),!Tu(G0,Cr,Pr,Ir,Ko)))return!1;Rs.subVectors(Pr,Cr),Cs.subVectors(Ir,Pr),qs.subVectors(Cr,Ir);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-qs.z,qs.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,qs.z,0,-qs.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-qs.y,qs.x,0];return Tu(t,Cr,Pr,Ir,Ko)?(Yo.crossVectors(Rs,Cs),t=[Yo.x,Yo.y,Yo.z],Tu(t,Cr,Pr,Ir,Ko)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new G,new G,new G,new G,new G,new G,new G,new G],Ei=new G,jo=new ti,Cr=new G,Pr=new G,Ir=new G,Rs=new G,Cs=new G,qs=new G,Sa=new G,Ko=new G,Yo=new G,Xs=new G,G0=[1,0,0,0,1,0,0,0,1];function Tu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xs.fromArray(i,r);let o=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),c=e.dot(Xs),l=t.dot(Xs),u=n.dot(Xs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var un=new G,Jo=new Ie,V0=0,Tt=class extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?Ll(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jo.fromBufferAttribute(this,t),Jo.applyMatrix3(e),this.setXY(t,Jo.x,Jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_h(e,this.array)}};var Xr=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var jr=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},W0=new ti,wa=new G,Au=new G,Vn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):W0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(Au)),this.expandByPoint(wa.copy(e.center).sub(Au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},q0=0,ui=new Ze,Ru=new sn,Lr=new G,Zn=new ti,Ea=new ti,Ii=new G,$o=new G,Zo=new G,Lt=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(p0(e)?jr:Xr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return Ru.lookAt(e),Ru.updateMatrix(),this.applyMatrix4(Ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?($o.addVectors(this.boundingBox.min,Zn.min),Zo.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint($o),this.boundingBox.expandByPoint(Zo)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ea.setFromBufferAttribute(o),this.morphTargetsRelative?($o.addVectors(Zn.min,Ea.min),Zo.addVectors(Zn.max,Ea.max),Zn.expandByPoint($o),Zn.expandByPoint(Zo)):(Zn.expandByPoint(Ea.min),Zn.expandByPoint(Ea.max))}Zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ii.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ii));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ii.fromBufferAttribute(o,l),c&&(Lr.fromBufferAttribute(e,l),Ii.add(Lr)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new G,c[C]=new G;let u=new G,h=new G,d=new G,p=new Ie,g=new Ie,S=new Ie,x=new G,m=new G;function b(C,P,O){l[C]=l[P]=l[O]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,O),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,P),S.fromBufferAttribute(r,O),h.sub(u),d.sub(u),g.sub(p),S.sub(p);let R=1/(g.x*S.y-S.x*g.y);isFinite(R)&&(x.copy(h).multiplyScalar(S.y).addScaledVector(d,-g.y).multiplyScalar(R),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-S.x).multiplyScalar(R),o[C].add(x),o[P].add(x),o[O].add(x),c[C].add(m),c[P].add(m),c[O].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,P=w.length;C<P;++C){let O=w[C],R=O.start,_=O.count;for(let N=R,k=Math.min(e.count,R+_);N<k;N+=3)b(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new G,A=new G,v=new G,f=new G;function y(C){v.fromBufferAttribute(s,C),f.copy(v);let P=o[C];M.copy(P),M.sub(v.multiplyScalar(v.dot(P))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),A.crossVectors(f,P);let R=A.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,R)}for(let C=0,P=n.count;C<P;++C)l[C]&&y(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,u=new G,h=new G;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),S=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,x),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,x),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ii.fromBufferAttribute(e,t),Ii.normalize(),e.setXYZ(t,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),p=0,g=0;for(let S=0,x=c.length;S<x;S++){o.isInterleavedBufferAttribute?p=c[S]*o.data.stride+o.offset:p=c[S]*u;for(let m=0;m<u;m++)d[g++]=l[p++]}return new Tt(d,u,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ef(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ef(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ef(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Nn=new G,Yr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ll(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_h(e,this.data.array)}},Cu=new G,X0=new G,j0=new tt,Qn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Cu.subVectors(n,t).cross(X0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Cu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||j0.getNormalMatrix(e),s=this.coplanarPoint(Cu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},K0=0,Ln=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=ra,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ro,this.blendDst=eh,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mc,this.stencilZFail=Mc,this.stencilZPass=Mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ls=new G,Pu=new G,Qo=new G,ec=new G,Ls=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pu.copy(e).add(t).multiplyScalar(.5),Qo.copy(t).sub(e).normalize(),ec.copy(this.origin).sub(Pu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Qo),o=ec.dot(this.direction),c=-ec.dot(Qo),l=ec.lengthSq(),u=Math.abs(1-a*a),h,d,p,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let S=1/u;h*=S,d*=S,p=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Pu).addScaledVector(Qo,d),p}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,p=e.z-a.z,g=t.x-a.x,S=t.y-a.y,x=t.z-a.z,m=n.x-a.x,b=n.y-a.y,w=n.z-a.z,M=Math.abs(c),A=Math.abs(l),v=Math.abs(u),f,y,C,P,O,R,_,N,k,z,B,W;if(M>=A&&M>=v?(C=c,R=h,k=g,W=m,c>=0?(f=l,y=u,P=d,O=p,_=S,N=x,z=b,B=w):(f=u,y=l,P=p,O=d,_=x,N=S,z=w,B=b)):A>=v?(C=l,R=d,k=S,W=b,l>=0?(f=u,y=c,P=p,O=h,_=x,N=g,z=w,B=m):(f=c,y=u,P=h,O=p,_=g,N=x,z=m,B=w)):(C=u,R=p,k=x,W=w,u>=0?(f=c,y=l,P=h,O=d,_=g,N=S,z=m,B=b):(f=l,y=c,P=d,O=h,_=S,N=g,z=b,B=m)),C===0)return null;let L=f/C,F=y/C,j=1/C,Z=P-L*R,de=O-F*R,q=_-L*k,se=N-F*k,ne=z-L*W,pe=B-F*W,re=ne*se-pe*q,ue=Z*pe-de*ne,De=q*de-se*Z;if(s){if(re<0||ue<0||De<0)return null}else if((re<0||ue<0||De<0)&&(re>0||ue>0||De>0))return null;let ce=re+ue+De;if(ce===0)return null;let Ve=j*(re*R+ue*k+De*W);return(ce>0?Ve<0:Ve>0)?null:this.at(Ve/ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tf=new Ze,js=new Ls,tc=new Vn,nf=new G,nc=new G,ic=new G,sc=new G,sf=new G,rf=new G,af=new G,rc=new Ie,ac=new Ie,oc=new Ie,Iu=new ut,cc=new ut,of=new G,lc=new G,st=class extends sn{constructor(e=new Lt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){cc.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=c[l];h!==0&&(Iu.fromBufferAttribute(a[l],t),o?cc.addScaledVector(Iu,h):cc.addScaledVector(Iu.sub(n),h))}n.add(cc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(tc.containsPoint(js.origin)===!1&&(js.intersectSphere(tc,nf)===null||js.origin.distanceToSquared(nf)>(e.far-e.near)**2))&&(tf.copy(r).invert(),js.copy(e.ray).applyMatrix4(tf),!(n.boundingBox!==null&&js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=d.length;g<S;g++){let x=d[g],m=a[x.materialIndex],b=Math.max(x.start,p.start),w=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let M=b,A=w;M<A;M+=3){let v=o.getX(M),f=o.getX(M+1),y=o.getX(M+2);s=uc(this,m,e,n,l,u,h,v,f,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let x=g,m=S;x<m;x+=3){let b=o.getX(x),w=o.getX(x+1),M=o.getX(x+2);s=uc(this,a,e,n,l,u,h,b,w,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,S=d.length;g<S;g++){let x=d[g],m=a[x.materialIndex],b=Math.max(x.start,p.start),w=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let M=b,A=w;M<A;M+=3){let v=M,f=M+1,y=M+2;s=uc(this,m,e,n,l,u,h,v,f,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let x=g,m=S;x<m;x+=3){let b=x,w=x+1,M=x+2;s=uc(this,a,e,n,l,u,h,b,w,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Y0(i,e,t,n,s,r,a,o){let c;if(e.side===An?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===zi,o),c===null)return null;lc.copy(o),lc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(lc);return l<t.near||l>t.far?null:{distance:l,point:lc.clone(),object:i}}function uc(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,nc),i.getVertexAttribute("position",c,ic),i.getVertexAttribute("position",l,sc);let u=Y0(i,e,t,n,nc,ic,sc,of);if(u){let h=new G;za.getBarycoord(of,nc,ic,sc,h),s&&(i.getVertexAttribute("uv",o,rc),i.getVertexAttribute("uv",c,ac),i.getVertexAttribute("uv",l,oc),u.uv=new Ie().addScaledVector(rc,h.x).addScaledVector(ac,h.y).addScaledVector(oc,h.z)),r&&(i.getVertexAttribute("uv1",o,rc),i.getVertexAttribute("uv1",c,ac),i.getVertexAttribute("uv1",l,oc),u.uv1=new Ie().addScaledVector(rc,h.x).addScaledVector(ac,h.y).addScaledVector(oc,h.z)),a&&(i.getVertexAttribute("normal",o,sf),i.getVertexAttribute("normal",c,rf),i.getVertexAttribute("normal",l,af),u.normal=new G().addScaledVector(sf,h.x).addScaledVector(rf,h.y).addScaledVector(af,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new G,materialIndex:0};za.getNormal(nc,ic,sc,d.normal),u.face=d,u.barycoord=h}return u}var Ta=new ut,cf=new ut,lf=new ut,uf=new ut,Aa=new ut,hc=new G,Lu=new Vn,hf=new Ze,Du=new Ls,Ha=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ou,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,hc),this.boundingBox.expandByPoint(hc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,hc),this.boundingSphere.expandByPoint(hc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lu.copy(this.boundingSphere),Lu.applyMatrix4(s),e.ray.intersectsSphere(Lu)!==!1&&(hf.copy(s).invert(),Du.copy(e.ray).applyMatrix4(hf),!(this.boundingBox!==null&&Du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Du)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Aa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Aa),n.x=Aa.x,n.y=Aa.y,n.z=Aa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;cf.fromBufferAttribute(s.attributes.skinIndex,e),lf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ta.copy(t),t.set(0,0,0,0)):(Ta.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ta.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=lf.getComponent(r);if(a!==0){let o=cf.getComponent(r);uf.copy(Ta).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(uf,a)}}return t.isVector4&&(t.w=Ta.w),t.applyMatrix4(this.bindMatrixInverse)}},Jr=class extends sn{constructor(){super(),this.isBone=!0,this.type="Bone"}},$r=class extends pn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ft,u=Ft,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},df=new Ze,J0=new Ze,Ga=class i{constructor(e=[],t=[]){this.uuid=Vi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:J0;df.multiplyMatrices(o,t[r]),df.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $r(t,e,e,mi,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new Jr),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ti=class extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Dr=new Ze,ff=new Ze,dc=[],pf=new ti,$0=new Ze,Ra=new st,Ca=new Vn,Zs=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Dr),pf.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Dr),Ca.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(n),e.ray.intersectsSphere(Ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),ff.multiplyMatrices(n,Dr),Ra.matrixWorld=ff,Ra.raycast(e,dc);for(let a=0,o=dc.length;a<o;a++){let c=dc[a];c.instanceId=r,c.object=this,t.push(c)}dc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(s*this.count),s,this.count,hr,Bn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ks=new Vn,Z0=new Ie(.5,.5),fc=new G,Ds=class{constructor(e=new Qn,t=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],S=r[9],x=r[10],m=r[11],b=r[12],w=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-a,p-u,m-g,A-b).normalize(),s[1].setComponents(l+a,p+u,m+g,A+b).normalize(),s[2].setComponents(l+o,p+h,m+S,A+w).normalize(),s[3].setComponents(l-o,p-h,m-S,A-w).normalize(),n)s[4].setComponents(c,d,x,M).normalize(),s[5].setComponents(l-c,p-d,m-x,A-M).normalize();else if(s[4].setComponents(l-c,p-d,m-x,A-M).normalize(),t===di)s[5].setComponents(l+c,p+d,m+x,A+M).normalize();else if(t===zr)s[5].setComponents(c,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){Ks.center.set(0,0,0);let t=Z0.distanceTo(e.center);return Ks.radius=.7071067811865476+t,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fc.x=s.normal.x>0?e.max.x:e.min.x,fc.y=s.normal.y>0?e.max.y:e.min.y,fc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mf=new Ze,Lc=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ds),n[s].setFromProjectionMatrix(mf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ds),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Zr=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Dc=new G,Nc=new G,gf=new Ze,Pa=new Ls,pc=new Vn,Nu=new G,xf=new G,Qs=class extends sn{constructor(e=new Lt,t=new Zr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Dc.fromBufferAttribute(t,s-1),Nc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Dc.distanceTo(Nc);e.setAttribute("lineDistance",new xt(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(s),pc.radius+=r,e.ray.intersectsSphere(pc)===!1)return;gf.copy(s).invert(),Pa.copy(e.ray).applyMatrix4(gf);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let S=p,x=g-1;S<x;S+=l){let m=u.getX(S),b=u.getX(S+1),w=mc(this,e,Pa,c,m,b,S);w&&t.push(w)}if(this.isLineLoop){let S=u.getX(g-1),x=u.getX(p),m=mc(this,e,Pa,c,S,x,g-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let S=p,x=g-1;S<x;S+=l){let m=mc(this,e,Pa,c,S,S+1,S);m&&t.push(m)}if(this.isLineLoop){let S=mc(this,e,Pa,c,g-1,p,g-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Dc.fromBufferAttribute(o,s),Nc.fromBufferAttribute(o,r),t.distanceSqToSegment(Dc,Nc,Nu,xf)>n)return;Nu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Nu);if(!(l<e.near||l>e.far))return{distance:l,point:xf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var bf=new G,vf=new G,Va=class extends Qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)bf.fromBufferAttribute(t,s),vf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bf.distanceTo(vf);e.setAttribute("lineDistance",new xt(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wa=class extends Qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Qr=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_f=new Ze,Gu=new Ls,gc=new Vn,xc=new G,er=class extends sn{constructor(e=new Lt,t=new Qr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(s),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;_f.copy(s).invert(),Gu.copy(e.ray).applyMatrix4(_f);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,S=p;g<S;g++){let x=l.getX(g);xc.fromBufferAttribute(h,x),yf(xc,x,c,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,S=p;g<S;g++)xc.fromBufferAttribute(h,g),yf(xc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yf(i,e,t,n,s,r,a){let o=Gu.distanceSqToPoint(i);if(o<t){let c=new G;Gu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var qa=class extends pn{constructor(e=[],t=Ms,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oi=class extends pn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class extends pn{constructor(e,t,n=Ai,s,r,a,o=Ft,c=Ft,l,u=Ni,h=1){if(u!==Ni&&u!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xa=class extends ds{constructor(e,t=Ai,n=Ms,s,r,a=Ft,o=Ft,c,l=Ni){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ja=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wn=class i extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(h,2));function g(S,x,m,b,w,M,A,v,f,y,C){let P=M/f,O=A/y,R=M/2,_=A/2,N=v/2,k=f+1,z=y+1,B=0,W=0,L=new G;for(let F=0;F<z;F++){let j=F*O-_;for(let Z=0;Z<k;Z++){let de=Z*P-R;L[S]=de*b,L[x]=j*w,L[m]=N,l.push(L.x,L.y,L.z),L[S]=0,L[x]=0,L[m]=v>0?1:-1,u.push(L.x,L.y,L.z),h.push(Z/f),h.push(1-F/y),B+=1}}for(let F=0;F<y;F++)for(let j=0;j<f;j++){let Z=d+j+k*F,de=d+j+k*(F+1),q=d+(j+1)+k*(F+1),se=d+(j+1)+k*F;c.push(Z,de,se),c.push(de,q,se),W+=6}o.addGroup(p,W,C),p+=W,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var fs=class i extends Lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new G,u=new Ie;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=n+h/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pi=class i extends Lt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],g=0,S=[],x=n/2,m=0;b(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(p,2));function b(){let M=new G,A=new G,v=0,f=(t-e)/n;for(let y=0;y<=r;y++){let C=[],P=y/r,O=P*(t-e)+e;for(let R=0;R<=s;R++){let _=R/s,N=_*c+o,k=Math.sin(N),z=Math.cos(N);A.x=O*k,A.y=-P*n+x,A.z=O*z,h.push(A.x,A.y,A.z),M.set(k,f,z).normalize(),d.push(M.x,M.y,M.z),p.push(_,1-P),C.push(g++)}S.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){let P=S[C][y],O=S[C+1][y],R=S[C+1][y+1],_=S[C][y+1];(e>0||C!==0)&&(u.push(P,O,_),v+=3),(t>0||C!==r-1)&&(u.push(O,R,_),v+=3)}l.addGroup(m,v,0),m+=v}function w(M){let A=g,v=new Ie,f=new G,y=0,C=M===!0?e:t,P=M===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,x*P,0),d.push(0,P,0),p.push(.5,.5),g++;let O=g;for(let R=0;R<=s;R++){let N=R/s*c+o,k=Math.cos(N),z=Math.sin(N);f.x=C*z,f.y=x*P,f.z=C*k,h.push(f.x,f.y,f.z),d.push(0,P,0),v.x=k*.5+.5,v.y=z*.5*P+.5,p.push(v.x,v.y),g++}for(let R=0;R<s;R++){let _=A+R,N=O+R;M===!0?u.push(N,N+1,_):u.push(N+1,N,_),y+=3}l.addGroup(m,y,M===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fc=class i extends Lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let w=new G,M=new G,A=new G;for(let v=0;v<t.length;v+=3)p(t[v+0],w),p(t[v+1],M),p(t[v+2],A),c(w,M,A,b)}function c(b,w,M,A){let v=A+1,f=[];for(let y=0;y<=v;y++){f[y]=[];let C=b.clone().lerp(M,y/v),P=w.clone().lerp(M,y/v),O=v-y;for(let R=0;R<=O;R++)R===0&&y===v?f[y][R]=C:f[y][R]=C.clone().lerp(P,R/O)}for(let y=0;y<v;y++)for(let C=0;C<2*(v-y)-1;C++){let P=Math.floor(C/2);C%2===0?(d(f[y][P+1]),d(f[y+1][P]),d(f[y][P])):(d(f[y][P+1]),d(f[y+1][P+1]),d(f[y+1][P]))}}function l(b){let w=new G;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(b),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function u(){let b=new G;for(let w=0;w<r.length;w+=3){b.x=r[w+0],b.y=r[w+1],b.z=r[w+2];let M=x(b)/2/Math.PI+.5,A=m(b)/Math.PI+.5;a.push(M,1-A)}g(),h()}function h(){for(let b=0;b<a.length;b+=6){let w=a[b+0],M=a[b+2],A=a[b+4],v=Math.max(w,M,A),f=Math.min(w,M,A);v>.9&&f<.1&&(w<.2&&(a[b+0]+=1),M<.2&&(a[b+2]+=1),A<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function p(b,w){let M=b*3;w.x=e[M+0],w.y=e[M+1],w.z=e[M+2]}function g(){let b=new G,w=new G,M=new G,A=new G,v=new Ie,f=new Ie,y=new Ie;for(let C=0,P=0;C<r.length;C+=9,P+=6){b.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),v.set(a[P+0],a[P+1]),f.set(a[P+2],a[P+3]),y.set(a[P+4],a[P+5]),A.copy(b).add(w).add(M).divideScalar(3);let O=x(A);S(v,P+0,b,O),S(f,P+2,w,O),S(y,P+4,M,O)}}function S(b,w,M,A){A<0&&b.x===1&&(a[w]=b.x-1),M.x===0&&M.z===0&&(a[w]=A/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ka=class i extends Fc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},On=class i extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,p=[],g=[],S=[],x=[];for(let m=0;m<u;m++){let b=m*d-a;for(let w=0;w<l;w++){let M=w*h-r;g.push(M,-b,0),S.push(0,0,1),x.push(w/o),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<o;b++){let w=b+l*m,M=b+l*(m+1),A=b+1+l*(m+1),v=b+1+l*m;p.push(w,M,v),p.push(M,A,v)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(S,3)),this.setAttribute("uv",new xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},tr=class i extends Lt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],h=e,d=(t-e)/s,p=new G,g=new Ie;for(let S=0;S<=s;S++){for(let x=0;x<=n;x++){let m=r+x/n*a;p.x=h*Math.cos(m),p.y=h*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let S=0;S<s;S++){let x=S*(n+1);for(let m=0;m<n;m++){let b=m+x,w=b,M=b+n+1,A=b+n+2,v=b+1;o.push(w,M,v),o.push(M,A,v)}}this.setIndex(o),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ya=class i extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new G,d=new G,p=[],g=[],S=[],x=[];for(let m=0;m<=n;m++){let b=[],w=m/n,M=a+w*o,A=e*Math.cos(M),v=Math.sqrt(e*e-A*A),f=0;m===0&&a===0?f=.5/t:m===n&&c===Math.PI&&(f=-.5/t);for(let y=0;y<=t;y++){let C=y/t,P=s+C*r;h.x=-v*Math.cos(P),h.y=A,h.z=v*Math.sin(P),g.push(h.x,h.y,h.z),d.copy(h).normalize(),S.push(d.x,d.y,d.z),x.push(C+f,1-w),b.push(l++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let w=u[m][b+1],M=u[m][b],A=u[m+1][b],v=u[m+1][b+1];(m!==0||a>0)&&p.push(w,M,v),(m!==n-1||c<Math.PI)&&p.push(M,A,v)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(S,3)),this.setAttribute("uv",new xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Mf(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Mf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=dr(i[t]);for(let s in n)e[s]=n[s]}return e}function Mf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Q0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var fp={clone:dr,merge:Dn},eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eg,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=Q0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Uc=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kn=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends kn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return fi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){fi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ja=class extends Ln{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ce(16777215),this.specular=new Ce(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=ao,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var $a=class extends Ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=ao,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oc=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kc=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ng(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Sf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function ig(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bc=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zu:r=e,o=2*t-n;break;case Hu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case zu:a=e,c=2*n-t;break;case Hu:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),S=g*g,x=S*g,m=-d*x+2*d*S-d*g,b=(1+d)*x+(-1.5-2*d)*S+(-.5+d)*g+1,w=(-1-p)*x+(1.5+p)*S+.5*g,M=p*x-p*S;for(let A=0;A!==o;++A)r[A]=m*a[u+A]+b*a[l+A]+w*a[c+A]+M*a[h+A];return r}},zc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},Hc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gc=class extends ki{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(s-t),S=1-g;for(let x=0;x!==o;++x)r[x]=a[l+x]*S+a[c+x]*g;return r}let d=o*2,p=e-1;for(let g=0;g!==o;++g){let S=a[l+g],x=a[c+g],m=p*d+g*2,b=h[m],w=h[m+1],M=e*d+g*2,A=u[M],v=u[M+1],f=rg(n,t,b,A,s);r[g]=pp(f,S,w,v,x)}return r}};function pp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function sg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function rg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=pp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=sg(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ia(e.settings)&&(n.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ys:t=this.InterpolantFactoryMethodDiscrete;break;case Js:t=this.InterpolantFactoryMethodLinear;break;case yc:t=this.InterpolantFactoryMethodSmooth;break;case ku:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return Js;case this.InterpolantFactoryMethodSmooth:return yc;case this.InterpolantFactoryMethodBezier:return ku}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ia(this.settings)&&(wf(this.settings.inTangents,e),wf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ia(this.settings)&&(Ef(this.settings.inTangents,e),Ef(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){et("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){et("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&g0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){et("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,d=h-n,p=h+n;for(let g=0;g!==n;++g){let S=t[h+g];if(S!==t[d+g]||S!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ef(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Js;var ps=class extends qn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Ys;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="color";var ms=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};ms.prototype.ValueTypeName="number";var Vc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Un.slerpFlat(r,0,a,l-o,a,l,c);return r}},gs=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}};gs.prototype.ValueTypeName="quaternion";gs.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends qn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Ys;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};Ns.prototype.ValueTypeName="vector";var Qa=class{constructor(e="",t=-1,n=[],s=Qf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Vi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(og(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(qn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=ng(c);c=Sf(c,1,u),l=Sf(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ms(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ag(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ms;case"vector":case"vector2":case"vector3":case"vector4":return Ns;case"color":return Za;case"quaternion":return gs;case"bool":case"boolean":return ps;case"string":return xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function og(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ag(i.type);if(i.times===void 0){let n=[],s=[];ig(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ia(i.settings)&&(t.settings={inTangents:Is(i.settings.inTangents,Float32Array),outTangents:Is(i.settings.outTangents,Float32Array)}),t}var Di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Tf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Tf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Tf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mp=new Wc,Bi=class{constructor(e){this.manager=e!==void 0?e:mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var us={},Vu=class extends Error{constructor(e,t){super(e),this.response=t}},ea=class extends Bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Di.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(us[e]!==void 0){us[e].push({onLoad:t,onProgress:n,onError:s});return}us[e]=[],us[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=us[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,S=0,x=new ReadableStream({start(m){b();function b(){h.read().then(({done:w,value:M})=>{if(w)m.close();else{S+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:S,total:p});for(let v=0,f=u.length;v<f;v++){let y=u[v];y.onProgress&&y.onProgress(A)}m.enqueue(M),b()}},w=>{m.error(w)})}}});return new Response(x)}else throw new Vu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Di.add(`file:${e}`,l);let u=us[e];delete us[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=us[e];if(u===void 0)throw this.manager.itemError(e),l;delete us[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Nr=new WeakMap,ta=class extends Bi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Di.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Nr.get(a);h===void 0&&(h=[],Nr.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Hr("img");function c(){u(),t&&t(this);let h=Nr.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}Nr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Di.remove(`image:${e}`);let d=Nr.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(h)}Nr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Di.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var nr=class extends Bi{constructor(e){super(e)}load(e,t,n,s){let r=new pn,a=new ta(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ir=class extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},eo=class extends ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Fu=new Ze,Af=new G,Rf=new G,na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Af.setFromMatrixPosition(e.matrixWorld),t.position.copy(Af),Rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Fu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===zr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Fu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bc=new G,vc=new Un,Li=new G,sr=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bc,vc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,vc,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bc,vc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,vc,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ps=new G,Cf=new Ie,Pf=new Ie,tn=class extends sr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,Cf,Pf),t.subVectors(Pf,Cf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(La*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wu=class extends na{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=$s*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},rr=class extends ir{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Wu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},qu=class extends na{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},to=class extends ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bs=class extends sr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xu=class extends na{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Xu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},no=class extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Uu=new WeakMap,io=class extends Bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Di.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Uu.has(a)===!0?(s&&s(Uu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Di.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Uu.set(c,l),Di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Di.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fr=-90,Ur=1,ia=class extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Fr,Ur,e,t);s.layers=this.layers,this.add(s);let r=new tn(Fr,Ur,e,t);r.layers=this.layers,this.add(r);let a=new tn(Fr,Ur,e,t);a.layers=this.layers,this.add(a);let o=new tn(Fr,Ur,e,t);o.layers=this.layers,this.add(o);let c=new tn(Fr,Ur,e,t);c.layers=this.layers,this.add(c);let l=new tn(Fr,Ur,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qc=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Mh="\\[\\]\\.:\\/",cg=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",lg="[^"+Mh.replace("\\.","")+"]",ug=/((?:WC+[\/:])*)/.source.replace("WC",Sh),hg=/(WCOD+)?/.source.replace("WCOD",lg),dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),pg=new RegExp("^"+ug+hg+dg+fg+"$"),mg=["material","materials","bones","map"],_c=["__proto__","constructor","prototype"],ju=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cg,"")}static parseTrackName(e){let t=pg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(_c.includes(n)||_c.includes(t.objectIndex)||_c.includes(s)||_c.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;et("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=ju;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _1=new Float32Array(1);var If=new Ze,so=class{constructor(e,t,n=0,s=1/0){this.ray=new Ls(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return If.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(If),this}intersectObject(e,t=!0,n=[]){return Ku(e,this,n,t),n.sort(Lf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ku(e[s],this,n,t);return n.sort(Lf),n}};function Lf(i,e){return i.distance-e.distance}function Ku(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ku(r[a],e,t,!0)}}var Yu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function wh(i,e,t,n){let s=gg(n);switch(t){case hh:return i*e;case hr:return i*e/s.components*s.byteLength;case Zc:return i*e/s.components*s.byteLength;case Os:return i*e*2/s.components*s.byteLength;case Qc:return i*e*2/s.components*s.byteLength;case fo:return i*e*3/s.components*s.byteLength;case mi:return i*e*4/s.components*s.byteLength;case el:return i*e*4/s.components*s.byteLength;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(e,8)/4;case tl:case il:return Math.max(i,8)*Math.max(e,8)/2;case rl:case al:case cl:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:case bo:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case El:case Tl:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vo:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gg(i){switch(i){case jn:case ch:return{byteLength:1,components:1};case oa:case lh:case zn:return{byteLength:2,components:1};case Jc:case $c:return{byteLength:2,components:4};case Ai:case Yc:case Bn:return{byteLength:4,components:1};case uh:case ho:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Op(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bg(i){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,d=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,h),c.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,u){let h=l.array,d=l.updateRanges;if(i.bindBuffer(u,c),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let p=0;for(let g=1;g<d.length;g++){let S=d[p],x=d[g];x.start<=S.start+S.count+1?S.count=Math.max(S.count,x.start+x.count-S.start):(++p,d[p]=x)}d.length=p+1;for(let g=0,S=d.length;g<S;g++){let x=d[g];i.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_g=`#ifdef USE_ALPHAHASH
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
#endif`,yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eg=`#ifdef USE_AOMAP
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
#endif`,Tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ag=`#ifdef USE_BATCHING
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
#endif`,Rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lg=`#ifdef USE_IRIDESCENCE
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
#endif`,Dg=`#ifdef USE_BUMPMAP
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gg=`#define PI 3.141592653589793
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
} // validated`,Vg=`vec3 transformedNormal = objectNormal;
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
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rx=`#ifdef USE_GRADIENTMAP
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
}`,ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ux=`#ifdef USE_ANISOTROPY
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
#endif`,hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mx=`PhysicalMaterial material;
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
#endif`,gx=`uniform sampler2D dfgLUT;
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
}`,xx=`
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_x=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rx=`#if defined( USE_POINTS_UV )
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
#endif`,Cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ix=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`#ifdef USE_MORPHTARGETS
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
#endif`,Fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hx=`#ifdef USE_NORMALMAP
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
#endif`,Gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ib=`float getShadowMask() {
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
}`,sb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rb=`#ifdef USE_SKINNING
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
#endif`,ab=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ob=`#ifdef USE_SKINNING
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
#endif`,cb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ub=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,db=`#ifdef USE_TRANSMISSION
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
#endif`,fb=`#ifdef USE_TRANSMISSION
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
#endif`,pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vb=`uniform sampler2D t2D;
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
}`,_b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yb=`uniform float backgroundBlurriness;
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
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wb=`#include <common>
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
}`,Eb=`#if DEPTH_PACKING == 3200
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
}`,Tb=`#define DISTANCE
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
}`,Ab=`#define DISTANCE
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
}`,Rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pb=`uniform float scale;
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
}`,Ib=`uniform vec3 diffuse;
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
}`,Lb=`#include <common>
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
}`,Db=`uniform vec3 diffuse;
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
}`,Nb=`#define LAMBERT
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
}`,Fb=`#define LAMBERT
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
}`,Ub=`#define MATCAP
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
}`,Ob=`#define MATCAP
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
}`,kb=`#define NORMAL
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
}`,Bb=`#define NORMAL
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
}`,zb=`#define PHONG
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
}`,Hb=`#define PHONG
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
}`,Gb=`#define STANDARD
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
}`,Vb=`#define STANDARD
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
}`,Wb=`#define TOON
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
}`,qb=`#define TOON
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
}`,Xb=`uniform float size;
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
}`,jb=`uniform vec3 diffuse;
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
}`,Kb=`#include <common>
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
}`,Yb=`uniform vec3 color;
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
}`,Jb=`uniform float rotation;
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
}`,$b=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:vg,alphahash_pars_fragment:_g,alphamap_fragment:yg,alphamap_pars_fragment:Mg,alphatest_fragment:Sg,alphatest_pars_fragment:wg,aomap_fragment:Eg,aomap_pars_fragment:Tg,batching_pars_vertex:Ag,batching_vertex:Rg,begin_vertex:Cg,beginnormal_vertex:Pg,bsdfs:Ig,iridescence_fragment:Lg,bumpmap_pars_fragment:Dg,clipping_planes_fragment:Ng,clipping_planes_pars_fragment:Fg,clipping_planes_pars_vertex:Ug,clipping_planes_vertex:Og,color_fragment:kg,color_pars_fragment:Bg,color_pars_vertex:zg,color_vertex:Hg,common:Gg,defaultnormal_vertex:Vg,displacementmap_pars_vertex:Wg,displacementmap_vertex:qg,emissivemap_fragment:Xg,emissivemap_pars_fragment:jg,colorspace_fragment:Kg,colorspace_pars_fragment:Yg,envmap_fragment:Jg,envmap_common_pars_fragment:$g,envmap_pars_fragment:Zg,envmap_pars_vertex:Qg,envmap_physical_pars_fragment:ux,envmap_vertex:ex,fog_vertex:tx,fog_pars_vertex:nx,fog_fragment:ix,fog_pars_fragment:sx,gradientmap_pars_fragment:rx,lightmap_pars_fragment:ax,lights_lambert_fragment:ox,lights_lambert_pars_fragment:cx,lights_pars_begin:lx,lights_toon_fragment:hx,lights_toon_pars_fragment:dx,lights_phong_fragment:fx,lights_phong_pars_fragment:px,lights_physical_fragment:mx,lights_physical_pars_fragment:gx,lights_fragment_begin:xx,lights_fragment_maps:bx,lights_fragment_end:vx,lightprobes_pars_fragment:_x,logdepthbuf_fragment:yx,logdepthbuf_pars_fragment:Mx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:wx,map_fragment:Ex,map_pars_fragment:Tx,map_particle_fragment:Ax,map_particle_pars_fragment:Rx,metalnessmap_fragment:Cx,metalnessmap_pars_fragment:Px,morphinstance_vertex:Ix,morphcolor_vertex:Lx,morphnormal_vertex:Dx,morphtarget_pars_vertex:Nx,morphtarget_vertex:Fx,normal_fragment_begin:Ux,normal_fragment_maps:Ox,normal_pars_fragment:kx,normal_pars_vertex:Bx,normal_vertex:zx,normalmap_pars_fragment:Hx,clearcoat_normal_fragment_begin:Gx,clearcoat_normal_fragment_maps:Vx,clearcoat_pars_fragment:Wx,iridescence_pars_fragment:qx,opaque_fragment:Xx,packing:jx,premultiplied_alpha_fragment:Kx,project_vertex:Yx,dithering_fragment:Jx,dithering_pars_fragment:$x,roughnessmap_fragment:Zx,roughnessmap_pars_fragment:Qx,shadowmap_pars_fragment:eb,shadowmap_pars_vertex:tb,shadowmap_vertex:nb,shadowmask_pars_fragment:ib,skinbase_vertex:sb,skinning_pars_vertex:rb,skinning_vertex:ab,skinnormal_vertex:ob,specularmap_fragment:cb,specularmap_pars_fragment:lb,tonemapping_fragment:ub,tonemapping_pars_fragment:hb,transmission_fragment:db,transmission_pars_fragment:fb,uv_pars_fragment:pb,uv_pars_vertex:mb,uv_vertex:gb,worldpos_vertex:xb,background_vert:bb,background_frag:vb,backgroundCube_vert:_b,backgroundCube_frag:yb,cube_vert:Mb,cube_frag:Sb,depth_vert:wb,depth_frag:Eb,distance_vert:Tb,distance_frag:Ab,equirect_vert:Rb,equirect_frag:Cb,linedashed_vert:Pb,linedashed_frag:Ib,meshbasic_vert:Lb,meshbasic_frag:Db,meshlambert_vert:Nb,meshlambert_frag:Fb,meshmatcap_vert:Ub,meshmatcap_frag:Ob,meshnormal_vert:kb,meshnormal_frag:Bb,meshphong_vert:zb,meshphong_frag:Hb,meshphysical_vert:Gb,meshphysical_frag:Vb,meshtoon_vert:Wb,meshtoon_frag:qb,points_vert:Xb,points_frag:jb,shadow_vert:Kb,shadow_frag:Yb,sprite_vert:Jb,sprite_frag:$b},wo=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:_s});r.uniforms.tEquirect.value=t;let a=new st(s,r),o=t.minFilter;return t.minFilter===Xn&&(t.minFilter=qt),new ia(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Fl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ia(1,10,null),this._boxMesh=new st(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ms||e.mapping===Us?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ul(i,e,t){return new wo(i,{minFilter:Xn,generateMipmaps:e,type:zn,colorSpace:Fn,depthBuffer:t})}function da(i,e,t){return new jt({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:An,blending:_s,depthTest:!1,depthWrite:!1})}function gp(i){return da(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xp(i){return da(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zb=256,bp=256,Qb=512,Ah=class{constructor(e){this._cubeMapGenerator=new Fl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yo(6/r),16),Zb),o=Math.min(2*a,bp),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ul(a,!1,!1),n.texture.minFilter=qt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ev());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ms||e.mapping===Us?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yo(s),bp),Qb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ul(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ev(){return da("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},qi={basic:{uniforms:Dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Dn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Dn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Dn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Dn([Pe.points,Pe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Dn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Dn([Pe.common,Pe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Dn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Dn([Pe.sprite,Pe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Dn([Pe.common,Pe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Dn([Pe.lights,Pe.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};qi.physical={uniforms:Dn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Dl={r:0,b:0,g:0},tv=new Ze,kp=new tt;kp.set(-1,0,0,0,1,0,0,0,1);function nv(i,e,t,n,s,r){let a=new Ce(0),o=s===!0?0:1,c,l,u=null,h=0,d=null,p=new WeakMap,g=null;function S(A){let v=A.isScene===!0?A.background:null;if(v&&v.isTexture){let f=v.mapping;(f===Ms||f===Us||f===co||f===lo)&&A.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=x(A):v=e.get(v)}return v}function x(A){let v=A.background,f=p.get(A);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(A,f));let y=A.backgroundBlurriness;if(f.texture!==v||f.version!==v.pmremVersion||f.blurriness!==y){let C=v.image;if(!(C&&(v.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new Ah(i)),f.renderTarget=g.fromTexture(v,y,f.renderTarget),f.texture!==v&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),v.addEventListener("dispose",f.onTextureDispose),f.texture=v),f.version=v.pmremVersion,f.blurriness=y}return f.renderTarget.texture}function m(A){let v=!1,f=S(A);f===null?w(a,o):f&&f.isColor&&(w(f,1),v=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(A,v){let f=S(v);f&&f.isCubeTexture?(l===void 0&&(l=new st(new Wn(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:dr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tv.makeRotationFromEuler(v.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(kp),l.material.toneMapped=ft.getTransfer(f.colorSpace)!==At,(u!==f||h!==f.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=f,h=f.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new st(new On(2,2),new jt({name:"BackgroundMaterial",uniforms:dr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ft.getTransfer(f.colorSpace)!==At,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||h!==f.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=f,h=f.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function w(A,v){A.getRGB(Dl,yh(i)),t.buffers.color.setClear(Dl.r,Dl.g,Dl.b,v,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,v=1){a.set(A),o=v,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:m,addToRenderList:b,dispose:M}}function iv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(O,R,_,N,k){let z=!1,B=h(O,N,_,R);r!==B&&(r=B,l(r.object)),z=p(O,N,_,k),z&&g(O,N,_,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(O,R,_,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function u(O){return i.deleteVertexArray(O)}function h(O,R,_,N){let k=N.wireframe===!0,z=n[R.id];z===void 0&&(z={},n[R.id]=z);let B=O.isInstancedMesh===!0?O.id:0,W=z[B];W===void 0&&(W={},z[B]=W);let L=W[_.id];L===void 0&&(L={},W[_.id]=L);let F=L[k];return F===void 0&&(F=d(c()),L[k]=F),F}function d(O){let R=[],_=[],N=[];for(let k=0;k<t;k++)R[k]=0,_[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:_,attributeDivisors:N,object:O,attributes:{},index:null}}function p(O,R,_,N){let k=r.attributes,z=R.attributes,B=0,W=_.getAttributes();for(let L in W)if(W[L].location>=0){let j=k[L],Z=z[L];if(Z===void 0&&(L==="instanceMatrix"&&O.instanceMatrix&&(Z=O.instanceMatrix),L==="instanceColor"&&O.instanceColor&&(Z=O.instanceColor)),j===void 0||j.attribute!==Z||Z&&j.data!==Z.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function g(O,R,_,N){let k={},z=R.attributes,B=0,W=_.getAttributes();for(let L in W)if(W[L].location>=0){let j=z[L];j===void 0&&(L==="instanceMatrix"&&O.instanceMatrix&&(j=O.instanceMatrix),L==="instanceColor"&&O.instanceColor&&(j=O.instanceColor));let Z={};Z.attribute=j,j&&j.data&&(Z.data=j.data),k[L]=Z,B++}r.attributes=k,r.attributesNum=B,r.index=N}function S(){let O=r.newAttributes;for(let R=0,_=O.length;R<_;R++)O[R]=0}function x(O){m(O,0)}function m(O,R){let _=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;_[O]=1,N[O]===0&&(i.enableVertexAttribArray(O),N[O]=1),k[O]!==R&&(i.vertexAttribDivisor(O,R),k[O]=R)}function b(){let O=r.newAttributes,R=r.enabledAttributes;for(let _=0,N=R.length;_<N;_++)R[_]!==O[_]&&(i.disableVertexAttribArray(_),R[_]=0)}function w(O,R,_,N,k,z,B){B===!0?i.vertexAttribIPointer(O,R,_,k,z):i.vertexAttribPointer(O,R,_,N,k,z)}function M(O,R,_,N){S();let k=N.attributes,z=_.getAttributes(),B=R.defaultAttributeValues;for(let W in z){let L=z[W];if(L.location>=0){let F=k[W];if(F===void 0&&(W==="instanceMatrix"&&O.instanceMatrix&&(F=O.instanceMatrix),W==="instanceColor"&&O.instanceColor&&(F=O.instanceColor)),F!==void 0){let j=F.normalized,Z=F.itemSize,de=e.get(F);if(de===void 0)continue;let q=de.buffer,se=de.type,ne=de.bytesPerElement,pe=se===i.INT||se===i.UNSIGNED_INT||F.gpuType===Yc;if(F.isInterleavedBufferAttribute){let re=F.data,ue=re.isInterleavedBuffer===!0?re.stride:re.itemSize,De=F.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let ce=0;ce<L.locationSize;ce++)m(L.location+ce,re.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ce=0;ce<L.locationSize;ce++)x(L.location+ce);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ce=0;ce<L.locationSize;ce++)w(L.location+ce,Z/L.locationSize,se,j,ue*ne,(De+Z/L.locationSize*ce)*ne,pe)}else{if(F.isInstancedBufferAttribute){for(let re=0;re<L.locationSize;re++)m(L.location+re,F.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let re=0;re<L.locationSize;re++)x(L.location+re);i.bindBuffer(i.ARRAY_BUFFER,q);for(let re=0;re<L.locationSize;re++)w(L.location+re,Z/L.locationSize,se,j,Z*ne,Z/L.locationSize*re*ne,pe)}}else if(B!==void 0){let j=B[W];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(L.location,j);break;case 3:i.vertexAttrib3fv(L.location,j);break;case 4:i.vertexAttrib4fv(L.location,j);break;default:i.vertexAttrib1fv(L.location,j)}}}}b()}function A(){C();for(let O in n){let R=n[O];for(let _ in R){let N=R[_];for(let k in N){let z=N[k];for(let B in z)u(z[B].object),delete z[B];delete N[k]}}delete n[O]}}function v(O){if(n[O.id]===void 0)return;let R=n[O.id];for(let _ in R){let N=R[_];for(let k in N){let z=N[k];for(let B in z)u(z[B].object),delete z[B];delete N[k]}}delete n[O.id]}function f(O){for(let R in n){let _=n[R];for(let N in _){let k=_[N];if(k[O.id]===void 0)continue;let z=k[O.id];for(let B in z)u(z[B].object),delete z[B];delete k[O.id]}}}function y(O){for(let R in n){let _=n[R],N=O.isInstancedMesh===!0?O.id:0,k=_[N];if(k!==void 0){for(let z in k){let B=k[z];for(let W in B)u(B[W].object),delete B[W];delete k[z]}delete _[N],Object.keys(_).length===0&&delete n[R]}}}function C(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfObject:y,releaseStatesOfProgram:f,initAttributes:S,enableAttribute:x,disableUnusedAttributes:b}}function sv(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let p=0;p<u;p++)d+=l[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==mi&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let y=f===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==jn&&f!==Bn&&!y&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ge("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:v}}function av(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Qn,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,S=h.clipIntersection,x=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!x)r?u(null):l();else{let b=r?0:n,w=b*4,M=m.clippingState||null;c.value=M,M=u(g,d,w,p);for(let A=0;A!==w;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,g){let S=h!==null?h.length:0,x=null;if(S!==0){if(x=c.value,g!==!0||x===null){let m=p+S*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<m)&&(x=new Float32Array(m));for(let w=0,M=p;w!==S;++w,M+=4)a.copy(h[w]).applyMatrix4(b,o),a.normal.toArray(x,M),x[M+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,x}}var vp=256,ov=3,cv=20,Bp=256,zp=16,lv=3,uv=new G,hv=new Ce,ha=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=uv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(hv));let x=new ia(n,s,u);return x.position.copy(o),x.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=g,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vp,yo(e))}_fromTexture(e,t){e.mapping===Ms||e.mapping===Us?this._setSize(e.image.length===0?vp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ul(e,!1,!1),n=Math.log2(e)-ov;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ul(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dv(),this._integrationMaterial=fv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-lv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Bp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function dv(){return da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bp}u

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
	`)}function fv(){return da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zp}},`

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
	`)}function pv(){return da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cv}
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
	`)}function mv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===co||p===lo)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let S=new wo(g.height);return S.fromEquirectangularTexture(i,d),e.set(d,S),d.addEventListener("dispose",l),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===co||p===lo,S=p===Ms||p===Us;if(g||S){let x=t.get(d),m=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new ha(i)),x=g?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let b=d.image;return g&&b&&b.height>0||S&&b&&c(b)?(n===null&&(n=new ha(i)),x=g?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",u),x.texture):null}}}return d}function o(d,p){return p===co?d.mapping=Ms:p===lo&&(d.mapping=Us),d}function c(d){let p=0,g=6;for(let S=0;S<g;S++)d[S]!==void 0&&p++;return p===g}function l(d){let p=d.target;p.removeEventListener("dispose",l);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function gv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function xv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let S=r.get(g);S&&(e.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function u(g){let S=g.attributes;for(let x in S)e.update(S[x],i.ARRAY_BUFFER)}function h(g){let S=g.index,x=g.attributes.position,m=0;if(x===void 0)return;let b=S!==null?S.count:x.count-1,w=x.count>=65535?jr:Xr,M=new w(Math.ceil(b/3)*6,1),A=M.array;if(S!==null){let f=S.array;m=S.version;for(let y=0,C=0;y<b;y+=3){let P=f[y+0],O=f[y+1],R=f[y+2];A[C++]=P,A[C++]=O,A[C++]=O,A[C++]=R,A[C++]=R,A[C++]=P}}else{m=x.version;for(let f=0,y=0;f<b;f+=3){let C=f+0,P=f+1,O=f+2;A[y++]=C,A[y++]=P,A[y++]=P,A[y++]=O,A[y++]=O,A[y++]=C}}M.version=m;let v=r.get(g);v&&e.remove(v),r.set(g,M)}function d(g){let S=r.get(g);if(S){let x=g.index;x!==null&&S.version<x.version&&h(g)}else h(g);return r.get(g)}function p(){for(let g in s){let S=s[g].deref();S!==void 0&&c(S)}}return{get:l,update:u,getWireframeAttribute:d,dispose:p}}function bv(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*a,p),t.update(d,n,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let S=0;for(let x=0;x<p;x++)S+=d[x];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function vv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _v(i,e,t){let n=new WeakMap,s=new ut;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let C=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),S===!0&&(w=3);let M=o.attributes.position.count*w,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let v=new Float32Array(M*A*4*h),f=new Ua(v,M,A,h);f.type=Bn,f.needsUpdate=!0;let y=w*4;for(let P=0;P<h;P++){let O=x[P],R=m[P],_=b[P],N=M*A*4*P;for(let k=0;k<O.count;k++){let z=k*y;p===!0&&(s.fromBufferAttribute(O,k),v[N+z+0]=s.x,v[N+z+1]=s.y,v[N+z+2]=s.z,v[N+z+3]=0),g===!0&&(s.fromBufferAttribute(R,k),v[N+z+4]=s.x,v[N+z+5]=s.y,v[N+z+6]=s.z,v[N+z+7]=0),S===!0&&(s.fromBufferAttribute(_,k),v[N+z+8]=s.x,v[N+z+9]=s.y,v[N+z+10]=s.z,v[N+z+11]=_.itemSize===4?s.w:1)}}d={count:h,texture:f,size:new Ie(M,A)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function yv(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Mv={[th]:"LINEAR_TONE_MAPPING",[nh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[oo]:"ACES_FILMIC_TONE_MAPPING",[rh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[sh]:"CUSTOM_TONE_MAPPING"};function Sv(i,e,t,n,s,r){let a=new yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Lt;u.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xt([0,2,0,0,2,0],2));let h=new Uc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new st(u,h),p=new bs(-1,1,1,-1,0,1),g=null,S=null,x=!1,m,b=null,w=[],M=!1,A=performance.now();this.setSize=function(v,f){a.setSize(v,f),o!==null&&o.setSize(v,f),c!==null&&c.setSize(v,f);for(let y=0;y<w.length;y++){let C=w[y];C.setSize&&C.setSize(v,f)}},this.setEffects=function(v){w=v,M=w.length>0&&w[0].isRenderPass===!0;let f=a.width,y=a.height;w.length>0&&o===null&&(o=new yn(f,y,{type:zn,depthBuffer:!1,stencilBuffer:!1}),c=new yn(f,y,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&w.some(P=>P.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new ds(f,y),r===!0&&(l.format=Gi,l.type=ur)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let P=0;P<w.length;P++){let O=w[P];O.setSize&&O.setSize(f,y),C&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(l)}},this.begin=function(v,f){if(x||v.toneMapping===Hi&&w.length===0)return!1;if(b=f,f!==null){let y=f.width,C=f.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return M===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Hi,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=m,x=!0;let f=performance.now(),y=(f-A)/1e3;A=f;let C=a,P=o;for(let O=0;O<w.length;O++){let R=w[O];R.enabled!==!1&&(R.render(v,P,C,y),R.needsSwap!==!1&&(C=P,P=P===o?c:o))}if(g!==v.outputColorSpace||S!==v.toneMapping){g=v.outputColorSpace,S=v.toneMapping,h.defines={},ft.getTransfer(g)===At&&(h.defines.SRGB_TRANSFER="");let O=Mv[S];O&&(h.defines[O]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,v.setRenderTarget(b),v.render(d,p),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Hp=new pn,Gp=new ds(1,1),Vp=new Xa(1),Wp=new Ua,qp=new Oa,Xp=new qa,_p=[],yp=[],Mp=new Float32Array(16),Sp=new Float32Array(9),wp=new Float32Array(4);function fa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_p[s];if(r===void 0&&(r=new Float32Array(s),_p[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kl(i,e){let t=yp[e];t===void 0&&(t=new Int32Array(e),yp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function Rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;wp.set(n),i.uniformMatrix2fv(this.addr,!1,wp),gn(t,n)}}function Cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Sp.set(n),i.uniformMatrix3fv(this.addr,!1,Sp),gn(t,n)}}function Pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Mp.set(n),i.uniformMatrix4fv(this.addr,!1,Mp),gn(t,n)}}function Iv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function Bl(i){return i.version===0&&(i.compareFunction=mh,i.needsUpdate=!0),i}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bl(Gp):r=Hp,t.setTexture2D(e||r,s)}function zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qp,s)}function Hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bl(Vp):r=Xp,t.setTextureCube(e||r,s)}function Gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wp,s)}function Vv(i){switch(i){case 5126:return wv;case 35664:return Ev;case 35665:return Tv;case 35666:return Av;case 35674:return Rv;case 35675:return Cv;case 35676:return Pv;case 5124:case 35670:return Iv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Nv;case 5125:return Fv;case 36294:return Uv;case 36295:return Ov;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Wv(i,e){i.uniform1fv(this.addr,e)}function qv(i,e){let t=fa(e,this.size,2);i.uniform2fv(this.addr,t)}function Xv(i,e){let t=fa(e,this.size,3);i.uniform3fv(this.addr,t)}function jv(i,e){let t=fa(e,this.size,4);i.uniform4fv(this.addr,t)}function Kv(i,e){let t=fa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yv(i,e){let t=fa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jv(i,e){let t=fa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $v(i,e){i.uniform1iv(this.addr,e)}function Zv(i,e){i.uniform2iv(this.addr,e)}function Qv(i,e){i.uniform3iv(this.addr,e)}function e_(i,e){i.uniform4iv(this.addr,e)}function t_(i,e){i.uniform1uiv(this.addr,e)}function n_(i,e){i.uniform2uiv(this.addr,e)}function i_(i,e){i.uniform3uiv(this.addr,e)}function s_(i,e){i.uniform4uiv(this.addr,e)}function r_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Bl(Gp):a=Hp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function a_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||qp,r[a])}function o_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Bl(Vp):a=Xp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function c_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wp,r[a])}function l_(i){switch(i){case 5126:return Wv;case 35664:return qv;case 35665:return Xv;case 35666:return jv;case 35674:return Kv;case 35675:return Yv;case 35676:return Jv;case 5124:case 35670:return $v;case 35667:case 35671:return Zv;case 35668:case 35672:return Qv;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return c_}}var Rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vv(t.type)}},Ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l_(t.type)}},Ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Ep(i,e){i.seq.push(e),i.map[e.id]=e}function u_(i,e,t){let n=i.name,s=n.length;for(Eh.lastIndex=0;;){let r=Eh.exec(n),a=Eh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ep(t,l===void 0?new Rh(o,i,e):new Ch(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Ph(o),Ep(t,h)),t=h}}}var ua=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);u_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Tp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var h_=37297,d_=0;function f_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ap=new tt;function p_(i){ft._getMatrix(Ap,ft.workingColorSpace,i);let e=`mat3( ${Ap.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Na:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+f_(i.getShaderSource(e),o)}else return r}function m_(i,e){let t=p_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var g_={[th]:"Linear",[nh]:"Reinhard",[ih]:"Cineon",[oo]:"ACESFilmic",[rh]:"AgX",[ah]:"Neutral",[sh]:"Custom"};function x_(i,e){let t=g_[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nl=new G;function b_(){ft.getLuminanceCoefficients(Nl);let i=Nl.x.toFixed(4),e=Nl.y.toFixed(4),t=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function __(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function y_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function So(i){return i!==""}function Cp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(i){return i.replace(M_,S_)}function S_(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ih(t)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(i){return i.replace(w_,E_)}function E_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var T_={[ar]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};function A_(i){return T_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var R_={[Us]:"ENVMAP_MODE_REFRACTION"};function C_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":R_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var P_={[ao]:"ENVMAP_BLENDING_MULTIPLY",[Jf]:"ENVMAP_BLENDING_MIX",[$f]:"ENVMAP_BLENDING_ADD"};function I_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":P_[i.combine]||"ENVMAP_BLENDING_NONE"}function L_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=A_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=C_(t),h=I_(t),d=v_(t),p=__(r),g=s.createProgram(),S,x,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(So).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(So).join(`
`),x.length>0&&(x+=`
`)):(S=[Lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),x=[Lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?ct.tonemapping_pars_fragment:"",t.toneMapping!==Hi?x_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,m_("linearToOutputTexel",t.outputColorSpace),b_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),a=Ih(a),a=Cp(a,t),a=Pp(a,t),o=Ih(o),o=Cp(o,t),o=Pp(o,t),a=Ip(a),o=Ip(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=m+S+a,w=m+x+o,M=Tp(s,s.VERTEX_SHADER,b),A=Tp(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function v(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(M)||"",_=s.getShaderInfoLog(A)||"",N=O.trim(),k=R.trim(),z=_.trim(),B=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,A);else{let L=Rp(s,M,"vertex"),F=Rp(s,A,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+L+`
`+F)}else N!==""?Ge("WebGLProgram: Program Info Log:",N):(k===""||z==="")&&(W=!1);W&&(P.diagnostics={runnable:B,programLog:N,vertexShader:{log:k,prefix:S},fragmentShader:{log:z,prefix:x}})}s.deleteShader(M),s.deleteShader(A),f=new ua(s,g),y=y_(s,g)}let f;this.getUniforms=function(){return f===void 0&&v(this),f};let y;this.getAttributes=function(){return y===void 0&&v(this),y};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,h_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var D_=0,Lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dh(e),t.set(e,n)),n}},Dh=class{constructor(e){this.id=D_++,this.code=e,this.usedTimes=0}};function N_(i){return i===Os||i===bo||i===vo}function F_(i,e,t,n,s,r){let a=new Wr,o=new Lh,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return c.add(f),f===0?"uv":`uv${f}`}function g(f,y,C,P,O,R){let _=P.fog,N=O.geometry,k=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?P.environment:null,z=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,B=e.get(f.envMap||k,z),W=d[f.type],L=n.precision;f.precision!==null&&(L=n.getMaxPrecision(f.precision),L!==f.precision&&Ge("WebGLProgram.getParameters:",f.precision,"not supported, using",L,"instead."));let F=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=F!==void 0?F.length:0,Z=0;N.morphAttributes.position!==void 0&&(Z=1),N.morphAttributes.normal!==void 0&&(Z=2),N.morphAttributes.color!==void 0&&(Z=3);let de,q,se,ne;if(W){let we=qi[W];de=we.vertexShader,q=we.fragmentShader}else{de=f.vertexShader,q=f.fragmentShader;let we=o.getVertexShaderStage(f),nt=o.getFragmentShaderStage(f);o.update(f,we,nt),se=we.id,ne=nt.id}let pe=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),ue=O.isInstancedMesh===!0,De=O.isBatchedMesh===!0,ce=!!f.map,Ve=!!f.matcap,Ke=!!B,Oe=Ke&&B.isPMREMTexture===!0,ot=!!f.aoMap,Ae=!!f.lightMap,lt=!!f.bumpMap&&f.wireframe===!1,rt=!!f.normalMap,yt=!!f.displacementMap,Ct=!!f.emissiveMap,Zt=!!f.metalnessMap,cn=!!f.roughnessMap,hn=f.anisotropy>0,V=f.clearcoat>0,Mt=f.diffuseRoughness>0,We=f.dispersion>0,St=f.retroreflectivity>0,be=f.iridescence>0,Gt=f.sheen>0,qe=f.transmission>0,Ye=hn&&!!f.anisotropyMap,D=V&&!!f.clearcoatMap,E=V&&!!f.clearcoatNormalMap,X=V&&!!f.clearcoatRoughnessMap,he=Mt&&!!f.diffuseRoughnessMap,ae=be&&!!f.iridescenceMap,ye=be&&!!f.iridescenceThicknessMap,Me=Gt&&!!f.sheenColorMap,ie=Gt&&!!f.sheenRoughnessMap,Q=!!f.specularMap,oe=!!f.specularColorMap,Le=!!f.specularIntensityMap,U=qe&&!!f.transmissionMap,te=qe&&!!f.thicknessMap,le=!!f.gradientMap,ge=!!f.alphaMap,xe=f.alphaTest>0,Te=!!f.alphaHash,Xe=!!f.extensions,fe=Hi;f.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Ue=Oe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ne={shaderID:W,shaderType:f.type,shaderName:f.name,vertexShader:de,fragmentShader:q,defines:f.defines,customVertexShaderID:se,customFragmentShaderID:ne,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:L,batching:De,batchingColor:De&&O._colorsTexture!==null,instancing:ue,instancingColor:ue&&O.instanceColor!==null,instancingMorph:ue&&O.morphTexture!==null,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:ce,matcap:Ve,envMap:Ke,envMapMode:Ke&&B.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?Ue.length-1:null,envMapSize:Oe?Ue[0].width:null,aoMap:ot,lightMap:Ae,bumpMap:lt,normalMap:rt,displacementMap:yt,emissiveMap:Ct,normalMapObjectSpace:rt&&f.normalMapType===tp,normalMapTangentSpace:rt&&f.normalMapType===la,packedNormalMap:rt&&f.normalMapType===la&&N_(f.normalMap.format),metalnessMap:Zt,roughnessMap:cn,anisotropy:hn,anisotropyMap:Ye,clearcoat:V,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:Mt,diffuseRoughnessMap:he,dispersion:We,retroreflection:St,iridescence:be,iridescenceMap:ae,iridescenceThicknessMap:ye,sheen:Gt,sheenColorMap:Me,sheenRoughnessMap:ie,specularMap:Q,specularColorMap:oe,specularIntensityMap:Le,transmission:qe,transmissionMap:U,thicknessMap:te,gradientMap:le,opaque:f.transparent===!1&&f.blending===ra&&f.alphaToCoverage===!1,alphaMap:ge,alphaTest:xe,alphaHash:Te,combine:f.combine,mapUv:ce&&p(f.map.channel),aoMapUv:ot&&p(f.aoMap.channel),lightMapUv:Ae&&p(f.lightMap.channel),bumpMapUv:lt&&p(f.bumpMap.channel),normalMapUv:rt&&p(f.normalMap.channel),displacementMapUv:yt&&p(f.displacementMap.channel),emissiveMapUv:Ct&&p(f.emissiveMap.channel),metalnessMapUv:Zt&&p(f.metalnessMap.channel),roughnessMapUv:cn&&p(f.roughnessMap.channel),anisotropyMapUv:Ye&&p(f.anisotropyMap.channel),clearcoatMapUv:D&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(f.sheenRoughnessMap.channel),specularMapUv:Q&&p(f.specularMap.channel),specularColorMapUv:oe&&p(f.specularColorMap.channel),specularIntensityMapUv:Le&&p(f.specularIntensityMap.channel),transmissionMapUv:U&&p(f.transmissionMap.channel),thicknessMapUv:te&&p(f.thicknessMap.channel),alphaMapUv:ge&&p(f.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(rt||hn),vertexNormals:!!N.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(ce||ge),fog:!!_,useFog:f.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||N.attributes.normal===void 0&&rt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:re,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Z,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:ce&&f.map.isVideoTexture===!0&&ft.getTransfer(f.map.colorSpace)===At,decodeVideoTextureEmissive:Ct&&f.emissiveMap.isVideoTexture===!0&&ft.getTransfer(f.emissiveMap.colorSpace)===At,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===rn,flipSided:f.side===An,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Xe&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&f.extensions.multiDraw===!0||De)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function S(f){let y=[];if(f.shaderID?y.push(f.shaderID):(y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID)),f.defines!==void 0)for(let C in f.defines)y.push(C),y.push(f.defines[C]);return f.isRawShaderMaterial===!1&&(x(y,f),m(y,f)),y.push(f.customProgramCacheKey),y.join()}function x(f,y){f.push(y.precision),f.push(y.outputColorSpace),f.push(y.envMapMode),f.push(y.envMapPMREM),f.push(y.envMapMaxLod),f.push(y.envMapSize),f.push(y.mapUv),f.push(y.alphaMapUv),f.push(y.lightMapUv),f.push(y.aoMapUv),f.push(y.bumpMapUv),f.push(y.normalMapUv),f.push(y.displacementMapUv),f.push(y.emissiveMapUv),f.push(y.metalnessMapUv),f.push(y.roughnessMapUv),f.push(y.anisotropyMapUv),f.push(y.clearcoatMapUv),f.push(y.clearcoatNormalMapUv),f.push(y.clearcoatRoughnessMapUv),f.push(y.diffuseRoughnessMapUv),f.push(y.iridescenceMapUv),f.push(y.iridescenceThicknessMapUv),f.push(y.sheenColorMapUv),f.push(y.sheenRoughnessMapUv),f.push(y.specularMapUv),f.push(y.specularColorMapUv),f.push(y.specularIntensityMapUv),f.push(y.transmissionMapUv),f.push(y.thicknessMapUv),f.push(y.combine),f.push(y.fogExp2),f.push(y.sizeAttenuation),f.push(y.morphTargetsCount),f.push(y.numSunLights),f.push(y.numDirLights),f.push(y.numPointLights),f.push(y.numSpotLights),f.push(y.numSpotLightMaps),f.push(y.numHemiLights),f.push(y.numRectAreaLights),f.push(y.numSunLightShadows),f.push(y.numDirLightShadows),f.push(y.numPointLightShadows),f.push(y.numSpotLightShadows),f.push(y.numSpotLightShadowsWithMaps),f.push(y.numLightProbeGrids),f.push(y.shadowMapType),f.push(y.toneMapping),f.push(y.numClippingPlanes),f.push(y.numClipIntersection),f.push(y.depthPacking)}function m(f,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function b(f){let y=d[f.type],C;if(y){let P=qi[y];C=fp.clone(P.uniforms)}else C=f.uniforms;return C}function w(f,y){let C=u.get(y);return C!==void 0?++C.usedTimes:(C=new L_(i,y,f,s),l.push(C),u.set(y,C)),C}function M(f){if(--f.usedTimes===0){let y=l.indexOf(f);l[y]=l[l.length-1],l.pop(),u.delete(f.cacheKey),f.destroy()}}function A(f){o.remove(f)}function v(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:b,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:v}}function U_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function O_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Dp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Np(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,S,x,m){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:x,group:m},i[e]=b):(b.id=d.id,b.object=d,b.geometry=p,b.material=g,b.materialVariant=a(d),b.groupOrder=S,b.renderOrder=d.renderOrder,b.z=x,b.group=m),e++,b}function c(d,p,g,S,x,m,b){b.reversedDepth===!0&&(x=-x);let w=o(d,p,g,S,x,m);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function l(d,p,g,S,x,m){let b=o(d,p,g,S,x,m);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function u(d,p){t.length>1&&t.sort(d||O_),n.length>1&&n.sort(p||Dp),s.length>1&&s.sort(p||Dp)}function h(){for(let d=e,p=i.length;d<p;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function k_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Np,i.set(n,[a])):s>=r.length?(a=new Np,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function B_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ce};break;case"SpotLight":t={position:new G,direction:new G,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function z_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var H_=0;function G_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V_(i){let e=new B_,t=z_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Ze,a=new Ze;function o(l){let u=0,h=0,d=0,p=0,g=0,S=0,x=0,m=0,b=0,w=0,M=0,A=0,v=0,f=0,y=0,C=0;l.sort(G_);for(let O=0,R=l.length;O<R;O++){let _=l[O],N=_.color,k=_.intensity,z=_.distance,B=null;if(_.shadow&&_.shadow.map&&(_.shadow.map.texture.format===Os?B=_.shadow.map.texture:B=_.shadow.map.depthTexture||_.shadow.map.texture),_.isAmbientLight)u+=N.r*k,h+=N.g*k,d+=N.b*k;else if(_.isSunLight){let W=e.get(_);if(W.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let L=_.shadow,F=t.get(_);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[g]=F,n.sunShadowMap[g]=B;let j=L.getViewportCount();for(let Z=0;Z<j;Z++)n.sunShadowMatrix[S+Z]=L.getMatrix(Z),n.sunShadowCascade[S+Z]=L._cascadeData[Z];S+=j,g++}n.sun[p]=W,p++}else if(_.isDirectionalLight){let W=e.get(_);if(W.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let L=_.shadow,F=t.get(_);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,n.directionalShadow[x]=F,n.directionalShadowMap[x]=B,n.directionalShadowMatrix[x]=_.shadow.matrix,A++}n.directional[x]=W,x++}else if(_.isSpotLight){let W=e.get(_);W.position.setFromMatrixPosition(_.matrixWorld),W.color.copy(N).multiplyScalar(k),W.distance=z,W.coneCos=Math.cos(_.angle),W.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),W.decay=_.decay,n.spot[b]=W;let L=_.shadow;if(_.map&&(n.spotLightMap[y]=_.map,y++,L.updateMatrices(_),_.castShadow&&C++),n.spotLightMatrix[b]=L.matrix,_.castShadow){let F=t.get(_);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,n.spotShadow[b]=F,n.spotShadowMap[b]=B,f++}b++}else if(_.isRectAreaLight){let W=e.get(_);W.color.copy(N).multiplyScalar(k),W.halfWidth.set(_.width*.5,0,0),W.halfHeight.set(0,_.height*.5,0),n.rectArea[w]=W,w++}else if(_.isPointLight){let W=e.get(_);if(W.color.copy(_.color).multiplyScalar(_.intensity),W.distance=_.distance,W.decay=_.decay,_.castShadow){let L=_.shadow,F=t.get(_);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,F.shadowCameraNear=L.camera.near,F.shadowCameraFar=L.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=_.shadow.matrix,v++}n.point[m]=W,m++}else if(_.isHemisphereLight){let W=e.get(_);W.skyColor.copy(_.color).multiplyScalar(k),W.groundColor.copy(_.groundColor).multiplyScalar(k),n.hemi[M]=W,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.sunLength!==p||P.directionalLength!==x||P.pointLength!==m||P.spotLength!==b||P.rectAreaLength!==w||P.hemiLength!==M||P.numSunShadows!==g||P.numDirectionalShadows!==A||P.numPointShadows!==v||P.numSpotShadows!==f||P.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=x,n.spot.length=b,n.rectArea.length=w,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,P.sunLength=p,P.directionalLength=x,P.pointLength=m,P.spotLength=b,P.rectAreaLength=w,P.hemiLength=M,P.numSunShadows=g,P.numDirectionalShadows=A,P.numPointShadows=v,P.numSpotShadows=f,P.numSpotMaps=y,n.version=H_++)}function c(l,u){let h=0,d=0,p=0,g=0,S=0,x=0,m=u.matrixWorldInverse;for(let b=0,w=l.length;b<w;b++){let M=l[b];if(M.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),h++}else if(M.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(M.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let A=n.rectArea[S];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),S++}else if(M.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let A=n.hemi[x];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Fp(i){let e=new V_(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function W_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Fp(i),e.set(s,[o])):r>=a.length?(o=new Fp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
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
}`,j_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],K_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Up=new Ze,Mo=new G,Th=new G;function Y_(i,e,t){let n=new Ds,s=new Ie,r=new Ie,a=new ut,o=new Oc,c=new kc,l={},u=t.maxTextureSize,h={[zi]:An,[An]:zi,[rn]:rn},d=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:q_,fragmentShader:X_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new st(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let m=this.type;this.render=function(v,f,y){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||v.length===0)return;this.type===Ff&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let C=i.getRenderTarget(),P=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),R=i.state;R.setBlending(_s),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let _=m!==this.type;_&&f.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(k=>k.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,k=v.length;N<k;N++){let z=v[N],B=z.shadow;if(B===void 0){Ge("WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let W=B.getFrameExtents();s.multiply(W),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,B.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=L,B.map===null||_===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===sa){if(z.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new yn(s.x,s.y,{format:Os,type:zn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),B.map.texture.name=z.name+".shadowMap",B.map.depthTexture=new ds(s.x,s.y,Bn),B.map.depthTexture.name=z.name+".shadowMapDepth",B.map.depthTexture.format=Ni,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ft,B.map.depthTexture.magFilter=Ft}else z.isPointLight?(B.map=new wo(s.x),B.map.depthTexture=new Xa(s.x,Ai)):(B.map=new yn(s.x,s.y),B.map.depthTexture=new ds(s.x,s.y,Ai)),B.map.depthTexture.name=z.name+".shadowMap",B.map.depthTexture.format=Ni,this.type===ar?(B.map.depthTexture.compareFunction=L?ph:fh,B.map.depthTexture.minFilter=qt,B.map.depthTexture.magFilter=qt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ft,B.map.depthTexture.magFilter=Ft);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let F=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();z.isPointLight!==!0&&B.updateMatrices(z,y);let j=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let Z=0;Z<F;Z++){let de=B.getCamera(Z);if(z.isPointLight){let q=B.camera,se=B.matrix,ne=z.distance||q.far;ne!==q.far&&(q.far=ne,q.updateProjectionMatrix()),Mo.setFromMatrixPosition(z.matrixWorld),q.position.copy(Mo),Th.copy(q.position),Th.add(j_[Z]),q.up.copy(K_[Z]),q.lookAt(Th),q.updateMatrixWorld(),se.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Up.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Up,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(B.map),i.clear());let q=B.getViewport(Z);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),R.viewport(a)}n=B.getFrustum(Z),M(f,y,de,z,j,this.type)}B.isPointLightShadow!==!0&&this.type===sa&&b(B,y),B.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(C,P,O)};function b(v,f){let y=e.update(S);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null?v.mapPass=new yn(s.x,s.y,{format:Os,type:zn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(f,null,y,d,S,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(f,null,y,p,S,null)}function w(v,f,y,C){let P=null,O=y.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(O!==void 0)P=O;else if(P=y.isPointLight===!0?c:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let R=P.uuid,_=f.uuid,N=l[R];N===void 0&&(N={},l[R]=N);let k=N[_];k===void 0&&(k=P.clone(),N[_]=k,f.addEventListener("dispose",A)),P=k}if(P.visible=f.visible,P.wireframe=f.wireframe,C===sa?P.side=f.shadowSide!==null?f.shadowSide:f.side:P.side=f.shadowSide!==null?f.shadowSide:h[f.side],P.alphaMap=f.alphaMap,P.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,P.map=f.map,P.clipShadows=f.clipShadows,P.clippingPlanes=f.clippingPlanes,P.clipIntersection=f.clipIntersection,P.displacementMap=f.displacementMap,P.displacementScale=f.displacementScale,P.displacementBias=f.displacementBias,P.wireframeLinewidth=f.wireframeLinewidth,P.linewidth=f.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let R=i.properties.get(P);R.light=y}return P}function M(v,f,y,C,P,O){if(v.visible===!1)return;if(v.layers.test(P)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&O===sa)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,v.matrixWorld);let N=e.update(v),k=v.material;if(Array.isArray(k)){let z=N.groups;for(let B=0,W=z.length;B<W;B++){let L=z[B],F=k[L.materialIndex];if(F&&F.visible){let j=w(v,F,C,O);v.onBeforeShadow(i,v,f,y,N,j,L),i.renderBufferDirect(y,null,N,j,v,L),v.onAfterShadow(i,v,f,y,N,j,L)}}}else if(k.visible){let z=w(v,k,C,O);v.onBeforeShadow(i,v,f,y,N,z,null),i.renderBufferDirect(y,null,N,z,v,null),v.onAfterShadow(i,v,f,y,N,z,null)}}let _=v.children;for(let N=0,k=_.length;N<k;N++)M(_[N],f,y,C,P,O)}function A(v){v.target.removeEventListener("dispose",A);for(let y in l){let C=l[y],P=v.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}}function J_(i,e){function t(){let U=!1,te=new ut,le=null,ge=new ut(0,0,0,0);return{setMask:function(xe){le!==xe&&!U&&(i.colorMask(xe,xe,xe,xe),le=xe)},setLocked:function(xe){U=xe},setClear:function(xe,Te,Xe,fe,Ue){Ue===!0&&(xe*=fe,Te*=fe,Xe*=fe),te.set(xe,Te,Xe,fe),ge.equals(te)===!1&&(i.clearColor(xe,Te,Xe,fe),ge.copy(te))},reset:function(){U=!1,le=null,ge.set(-1,0,0,0)}}}function n(){let U=!1,te=!1,le=null,ge=null,xe=null;return{setReversed:function(Te){if(te!==Te){let Xe=e.get("EXT_clip_control");Te?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),te=Te;let fe=xe;xe=null,this.setClear(fe)}},getReversed:function(){return te},setTest:function(Te){Te?re(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Te){le!==Te&&!U&&(i.depthMask(Te),le=Te)},setFunc:function(Te){if(te&&(Te=hp[Te]),ge!==Te){switch(Te){case Sc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Ec:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case Tc:i.depthFunc(i.EQUAL);break;case Ac:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Te}},setLocked:function(Te){U=Te},setClear:function(Te){xe!==Te&&(xe=Te,te&&(Te=1-Te),i.clearDepth(Te))},reset:function(){U=!1,le=null,ge=null,xe=null,te=!1}}}function s(){let U=!1,te=null,le=null,ge=null,xe=null,Te=null,Xe=null,fe=null,Ue=null;return{setTest:function(Ne){U||(Ne?re(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Ne){te!==Ne&&!U&&(i.stencilMask(Ne),te=Ne)},setFunc:function(Ne,we,nt){(le!==Ne||ge!==we||xe!==nt)&&(i.stencilFunc(Ne,we,nt),le=Ne,ge=we,xe=nt)},setOp:function(Ne,we,nt){(Te!==Ne||Xe!==we||fe!==nt)&&(i.stencilOp(Ne,we,nt),Te=Ne,Xe=we,fe=nt)},setLocked:function(Ne){U=Ne},setClear:function(Ne){Ue!==Ne&&(i.clearStencil(Ne),Ue=Ne)},reset:function(){U=!1,te=null,le=null,ge=null,xe=null,Te=null,Xe=null,fe=null,Ue=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},h={},d={},p=new WeakMap,g=[],S=null,x=!1,m=null,b=null,w=null,M=null,A=null,v=null,f=null,y=new Ce(0,0,0),C=0,P=!1,O=null,R=null,_=null,N=null,k=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,W=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(L)[1]),B=W>=1):L.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),B=W>=2);let F=null,j={},Z=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),q=new ut().fromArray(Z),se=new ut().fromArray(de);function ne(U,te,le,ge){let xe=new Uint8Array(4),Te=i.createTexture();i.bindTexture(U,Te),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<le;Xe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(te+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return Te}let pe={};pe[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(kr),rt(!1),yt(Ju),re(i.CULL_FACE),Ae(_s);function re(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function ue(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function De(U,te){return U===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===te&&d[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),d[i.DRAW_FRAMEBUFFER]=te,d[i.READ_FRAMEBUFFER]=te,!0):d[U]===te?!1:(i.bindFramebuffer(U,te),d[U]=te,!0)}function ce(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),d[U]||null}function Ve(U,te){let le=g,ge=!1;if(U){le=p.get(te),le===void 0&&(le=[],p.set(te,le));let xe=U.textures;if(le.length!==xe.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Xe=xe.length;Te<Xe;Te++)le[Te]=i.COLOR_ATTACHMENT0+Te;le.length=xe.length,ge=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,ge=!0);ge&&i.drawBuffers(le)}function Ke(U){return S!==U?(i.useProgram(U),S=U,!0):!1}let Oe={[lr]:i.FUNC_ADD,[Uf]:i.FUNC_SUBTRACT,[Of]:i.FUNC_REVERSE_SUBTRACT};Oe[kf]=i.MIN,Oe[Bf]=i.MAX;let ot={[zf]:i.ZERO,[ys]:i.ONE,[Hf]:i.SRC_COLOR,[ro]:i.SRC_ALPHA,[jf]:i.SRC_ALPHA_SATURATE,[qf]:i.DST_COLOR,[Vf]:i.DST_ALPHA,[Gf]:i.ONE_MINUS_SRC_COLOR,[eh]:i.ONE_MINUS_SRC_ALPHA,[Xf]:i.ONE_MINUS_DST_COLOR,[Wf]:i.ONE_MINUS_DST_ALPHA,[Kf]:i.CONSTANT_COLOR,[Yf]:i.ONE_MINUS_CONSTANT_COLOR,[Xc]:i.CONSTANT_ALPHA,[jc]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(U,te,le,ge,xe,Te,Xe,fe,Ue,Ne){if(U===_s){x===!0&&(ue(i.BLEND),x=!1);return}if(x===!1&&(re(i.BLEND),x=!0),U!==cr){if(U!==m||Ne!==P){if((b!==lr||A!==lr)&&(i.blendEquation(i.FUNC_ADD),b=lr,A=lr),Ne)switch(U){case ra:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFunc(i.ONE,i.ONE);break;case Zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",U);break}else switch(U){case ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zu:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qu:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",U);break}w=null,M=null,v=null,f=null,y.set(0,0,0),C=0,m=U,P=Ne}return}xe=xe||te,Te=Te||le,Xe=Xe||ge,(te!==b||xe!==A)&&(i.blendEquationSeparate(Oe[te],Oe[xe]),b=te,A=xe),(le!==w||ge!==M||Te!==v||Xe!==f)&&(i.blendFuncSeparate(ot[le],ot[ge],ot[Te],ot[Xe]),w=le,M=ge,v=Te,f=Xe),(fe.equals(y)===!1||Ue!==C)&&(i.blendColor(fe.r,fe.g,fe.b,Ue),y.copy(fe),C=Ue),m=U,P=!1}function lt(U,te){U.side===rn?ue(i.CULL_FACE):re(i.CULL_FACE);let le=U.side===An;te&&(le=!le),rt(le),U.blending===ra&&U.transparent===!1?Ae(_s):Ae(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ge=U.stencilWrite;o.setTest(ge),ge&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Zt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(U){O!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),O=U)}function yt(U){U!==Df?(re(i.CULL_FACE),U!==R&&(U===Ju?i.cullFace(i.BACK):U===Nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),R=U}function Ct(U){U!==_&&(B&&i.lineWidth(U),_=U)}function Zt(U,te,le){U?(re(i.POLYGON_OFFSET_FILL),(N!==te||k!==le)&&(N=te,k=le,a.getReversed()&&(te=-te,le=-le),i.polygonOffset(te,le))):ue(i.POLYGON_OFFSET_FILL)}function cn(U){U?re(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function hn(U){U===void 0&&(U=i.TEXTURE0+z-1),F!==U&&(i.activeTexture(U),F=U)}function V(U,te,le){le===void 0&&(F===null?le=i.TEXTURE0+z-1:le=F);let ge=j[le];ge===void 0&&(ge={type:void 0,texture:void 0},j[le]=ge),(ge.type!==U||ge.texture!==te)&&(F!==le&&(i.activeTexture(le),F=le),i.bindTexture(U,te||pe[U]),ge.type=U,ge.texture=te)}function Mt(){let U=j[F];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function St(){try{i.compressedTexImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function be(){try{i.texSubImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function Gt(){try{i.texSubImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function qe(){try{i.compressedTexSubImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function D(){try{i.texStorage2D(...arguments)}catch(U){et("WebGLState:",U)}}function E(){try{i.texStorage3D(...arguments)}catch(U){et("WebGLState:",U)}}function X(){try{i.texImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function he(){try{i.texImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function ae(U){return h[U]!==void 0?h[U]:i.getParameter(U)}function ye(U,te){h[U]!==te&&(i.pixelStorei(U,te),h[U]=te)}function Me(U){q.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),q.copy(U))}function ie(U){se.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),se.copy(U))}function Q(U,te){let le=l.get(te);le===void 0&&(le=new WeakMap,l.set(te,le));let ge=le.get(U);ge===void 0&&(ge=i.getUniformBlockIndex(te,U.name),i.uniformBlockBinding(te,ge,ge),le.set(U,ge))}function oe(U,te,le){let xe=l.get(te).get(U);c[xe]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,le),c[xe]=le)}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},F=null,j={},d={},c={},p=new WeakMap,g=[],S=null,x=!1,m=null,b=null,w=null,M=null,A=null,v=null,f=null,y=new Ce(0,0,0),C=0,P=!1,O=null,R=null,_=null,N=null,k=null,q.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:ue,bindFramebuffer:De,getBoundFramebuffer:ce,drawBuffers:Ve,useProgram:Ke,setBlending:Ae,setMaterial:lt,setFlipSided:rt,setCullFace:yt,setLineWidth:Ct,setPolygonOffset:Zt,setScissorTest:cn,activeTexture:hn,bindTexture:V,unbindTexture:Mt,compressedTexImage2D:We,compressedTexImage3D:St,texImage2D:X,texImage3D:he,pixelStorei:ye,getParameter:ae,updateUBOMapping:Q,uniformBlockBinding:oe,texStorage2D:D,texStorage3D:E,texSubImage2D:be,texSubImage3D:Gt,compressedTexSubImage2D:qe,compressedTexSubImage3D:Ye,scissor:Me,viewport:ie,reset:Le}}function $_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,u=new WeakMap,h=new Set,d,p=new WeakMap,g=new Set,S=new FinalizationRegistry(D=>g.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return x?new OffscreenCanvas(D,E):Hr("canvas")}function b(D,E,X){let he=1,ae=Ye(D);if((ae.width>X||ae.height>X)&&(he=X/Math.max(ae.width,ae.height)),he<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ye=Math.floor(he*ae.width),Me=Math.floor(he*ae.height);d===void 0&&(d=m(ye,Me));let ie=E?m(ye,Me):d;return ie.width=ye,ie.height=Me,ie.getContext("2d").drawImage(D,0,0,ye,Me),Ge("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ye+"x"+Me+")."),ie}else return"data"in D&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),D;return D}function w(D){return D.type===Bn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){i.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(D,E,X,he,ae,ye=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Me;he&&(Me=e.get("EXT_texture_norm16"),Me||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=E;if(E===i.RED&&(X===i.FLOAT&&(ie=i.R32F),X===i.HALF_FLOAT&&(ie=i.R16F),X===i.UNSIGNED_BYTE&&(ie=i.R8),X===i.UNSIGNED_SHORT&&Me&&(ie=Me.R16_EXT),X===i.SHORT&&Me&&(ie=Me.R16_SNORM_EXT)),E===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.R8UI),X===i.UNSIGNED_SHORT&&(ie=i.R16UI),X===i.UNSIGNED_INT&&(ie=i.R32UI),X===i.BYTE&&(ie=i.R8I),X===i.SHORT&&(ie=i.R16I),X===i.INT&&(ie=i.R32I)),E===i.RG&&(X===i.FLOAT&&(ie=i.RG32F),X===i.HALF_FLOAT&&(ie=i.RG16F),X===i.UNSIGNED_BYTE&&(ie=i.RG8),X===i.UNSIGNED_SHORT&&Me&&(ie=Me.RG16_EXT),X===i.SHORT&&Me&&(ie=Me.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RG8UI),X===i.UNSIGNED_SHORT&&(ie=i.RG16UI),X===i.UNSIGNED_INT&&(ie=i.RG32UI),X===i.BYTE&&(ie=i.RG8I),X===i.SHORT&&(ie=i.RG16I),X===i.INT&&(ie=i.RG32I)),E===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),X===i.UNSIGNED_INT&&(ie=i.RGB32UI),X===i.BYTE&&(ie=i.RGB8I),X===i.SHORT&&(ie=i.RGB16I),X===i.INT&&(ie=i.RGB32I)),E===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),X===i.UNSIGNED_INT&&(ie=i.RGBA32UI),X===i.BYTE&&(ie=i.RGBA8I),X===i.SHORT&&(ie=i.RGBA16I),X===i.INT&&(ie=i.RGBA32I)),E===i.RGB&&(X===i.UNSIGNED_SHORT&&Me&&(ie=Me.RGB16_EXT),X===i.SHORT&&Me&&(ie=Me.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),E===i.RGBA){let Q=ye?Na:ft.getTransfer(ae);X===i.FLOAT&&(ie=i.RGBA32F),X===i.HALF_FLOAT&&(ie=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ie=Q===At?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Me&&(ie=Me.RGBA16_EXT),X===i.SHORT&&Me&&(ie=Me.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function f(D,E){let X;return D?E===null||E===Ai||E===ur?X=i.DEPTH24_STENCIL8:E===Bn?X=i.DEPTH32F_STENCIL8:E===oa&&(X=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ai||E===ur?X=i.DEPTH_COMPONENT24:E===Bn?X=i.DEPTH_COMPONENT32F:E===oa&&(X=i.DEPTH_COMPONENT16),X}function y(D,E){return w(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ft&&D.minFilter!==qt?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function C(D){let E=new WeakRef(D);n.get(D).__ref=E,g.add(E),S.register(D,E,E)}function P(D){let E=n.get(D).__ref;E!==void 0&&(g.delete(E),S.unregister(E))}function O(D){_(D.target)}function R(D){N(D.target)}function _(D){D.removeEventListener("dispose",O),P(D),z(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&h.delete(D)}function N(D){D.removeEventListener("dispose",R),P(D),W(D)}function k(){for(let D of g){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):_(E))}g.clear(),h.clear()}function z(D){let E=n.get(D);if(E.__webglInit===void 0)return;let X=D.source,he=p.get(X);if(he){let ae=he[E.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&B(D),Object.keys(he).length===0&&p.delete(X)}n.remove(D)}function B(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let X=D.source,he=p.get(X);delete he[E.__cacheKey],a.memory.textures--}function W(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let X=D.depthTexture;if(X&&X.renderTarget===D&&_(X),D.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(E.__webglFramebuffer[ae]))for(let ye=0;ye<E.__webglFramebuffer[ae].length;ye++)i.deleteFramebuffer(E.__webglFramebuffer[ae][ye]);else i.deleteFramebuffer(E.__webglFramebuffer[ae]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ae])}else{if(Array.isArray(E.__webglFramebuffer))for(let ae=0;ae<E.__webglFramebuffer.length;ae++)i.deleteFramebuffer(E.__webglFramebuffer[ae]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ae=0;ae<E.__webglColorRenderbuffer.length;ae++)E.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ae]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let he=D.textures;for(let ae=0,ye=he.length;ae<ye;ae++){let Me=n.get(he[ae]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(he[ae])}n.remove(D)}let L=0;function F(){L=0}function j(){return L}function Z(D){L=D}function de(){let D=L;return D>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function q(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function se(D,E){let X=n.get(D);if(D.isVideoTexture&&Gt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let he=D.image;if(he===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(X,D,E);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+E)}function ne(D,E){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){Ae(X,D,E);return}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+E)}function pe(D,E){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){Ae(X,D,E);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+E)}function re(D,E){let X=n.get(D);if(D.version>0&&X.__version!==D.version){lt(X,D,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+E)}let ue={[_n]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Br]:i.MIRRORED_REPEAT},De={[Ft]:i.NEAREST,[aa]:i.NEAREST_MIPMAP_NEAREST,[uo]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[Kc]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},ce={[ip]:i.NEVER,[mh]:i.ALWAYS,[sp]:i.LESS,[fh]:i.LEQUAL,[rp]:i.EQUAL,[ph]:i.GEQUAL,[ap]:i.GREATER,[op]:i.NOTEQUAL};function Ve(D,E){let X=E.magFilter,he=E.minFilter;if(E.type===Bn&&E.format!==Ni&&E.format!==Gi&&e.has("OES_texture_float_linear")===!1&&((X!==Ft||he!==Ft&&he!==aa)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Ft,he=he!==Ft&&he!==qt&&E.mipmaps.length>0?aa:Ft),i.texParameteri(D,i.TEXTURE_WRAP_S,ue[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ue[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ue[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,De[X]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,De[he]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ce[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ft||E.minFilter!==uo&&E.minFilter!==Xn||E.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ke(D,E){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",O),C(E));let he=E.source,ae=p.get(he);ae===void 0&&(ae={},p.set(he,ae));let ye=q(E);if(ye!==D.__cacheKey){ae[ye]===void 0&&(ae[ye]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ae[ye].usedTimes++;let Me=ae[D.__cacheKey];Me!==void 0&&(ae[D.__cacheKey].usedTimes--,Me.usedTimes===0&&B(E)),D.__cacheKey=ye,D.__webglTexture=ae[ye].texture}return X}function Oe(D,E,X){return Math.floor(Math.floor(D/X)/E)}function ot(D,E,X,he){let ye=D.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,X,he,E.data);else{ye.sort((Le,U)=>Le.start-U.start);let Me=0;for(let Le=1;Le<ye.length;Le++){let U=ye[Me],te=ye[Le],le=U.start+U.count,ge=Oe(te.start,E.width,4),xe=Oe(U.start,E.width,4);te.start<=le+1&&ge===xe&&Oe(te.start+te.count-1,E.width,4)===ge?U.count=Math.max(U.count,te.start+te.count-U.start):(++Me,ye[Me]=te)}ye.length=Me+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Le=0,U=ye.length;Le<U;Le++){let te=ye[Le],le=Math.floor(te.start/4),ge=Math.ceil(te.count/4),xe=le%E.width,Te=Math.floor(le/E.width),Xe=ge,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,xe,Te,Xe,fe,X,he,E.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function Ae(D,E,X){let he=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(he=i.TEXTURE_3D);let ae=Ke(D,E),ye=E.source;t.bindTexture(he,D.__webglTexture,i.TEXTURE0+X);let Me=n.get(ye);if(ye.version!==Me.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let fe=ft.getPrimaries(ft.workingColorSpace),Ue=E.colorSpace===ni?null:ft.getPrimaries(E.colorSpace),Ne=E.colorSpace===ni||fe===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=b(E.image,!1,s.maxTextureSize);Q=qe(E,Q);let oe=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),U=v(E.internalFormat,oe,Le,E.normalized,E.colorSpace,E.isVideoTexture);Ve(he,E);let te,le=E.mipmaps,ge=E.isVideoTexture!==!0,xe=Me.__version===void 0||ae===!0,Te=ye.dataReady,Xe=y(E,Q);if(E.isDepthTexture)U=f(E.format===Gi,E.type),xe&&(ge?t.texStorage2D(i.TEXTURE_2D,1,U,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,oe,Le,null));else if(E.isDataTexture)if(le.length>0){ge&&xe&&t.texStorage2D(i.TEXTURE_2D,Xe,U,le[0].width,le[0].height);for(let fe=0,Ue=le.length;fe<Ue;fe++)te=le[fe],ge?Te&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,te.width,te.height,oe,Le,te.data):t.texImage2D(i.TEXTURE_2D,fe,U,te.width,te.height,0,oe,Le,te.data);E.generateMipmaps=!1}else ge?(xe&&t.texStorage2D(i.TEXTURE_2D,Xe,U,Q.width,Q.height),Te&&ot(E,Q,oe,Le)):t.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,oe,Le,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ge&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,U,le[0].width,le[0].height,Q.depth);for(let fe=0,Ue=le.length;fe<Ue;fe++)if(te=le[fe],E.format!==mi)if(oe!==null)if(ge){if(Te)if(E.layerUpdates.size>0){let Ne=wh(te.width,te.height,E.format,E.type);for(let we of E.layerUpdates){let nt=te.data.subarray(we*Ne/te.data.BYTES_PER_ELEMENT,(we+1)*Ne/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,we,te.width,te.height,1,oe,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,te.width,te.height,Q.depth,oe,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,U,te.width,te.height,Q.depth,0,te.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,te.width,te.height,Q.depth,oe,Le,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,U,te.width,te.height,Q.depth,0,oe,Le,te.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ge&&xe&&t.texStorage2D(i.TEXTURE_2D,Xe,U,le[0].width,le[0].height);for(let fe=0,Ue=le.length;fe<Ue;fe++)te=le[fe],E.format!==mi?oe!==null?ge?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,te.width,te.height,oe,te.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,U,te.width,te.height,0,te.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Te&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,te.width,te.height,oe,Le,te.data):t.texImage2D(i.TEXTURE_2D,fe,U,te.width,te.height,0,oe,Le,te.data)}else if(E.isDataArrayTexture)if(ge){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,U,Q.width,Q.height,Q.depth),Te)if(E.layerUpdates.size>0){let fe=wh(Q.width,Q.height,E.format,E.type);for(let Ue of E.layerUpdates){let Ne=Q.data.subarray(Ue*fe/Q.data.BYTES_PER_ELEMENT,(Ue+1)*fe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,Q.width,Q.height,1,oe,Le,Ne)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,oe,Le,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,Q.width,Q.height,Q.depth,0,oe,Le,Q.data);else if(E.isData3DTexture)ge?(xe&&t.texStorage3D(i.TEXTURE_3D,Xe,U,Q.width,Q.height,Q.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,oe,Le,Q.data)):t.texImage3D(i.TEXTURE_3D,0,U,Q.width,Q.height,Q.depth,0,oe,Le,Q.data);else if(E.isFramebufferTexture){if(xe)if(ge)t.texStorage2D(i.TEXTURE_2D,Xe,U,Q.width,Q.height);else{let fe=Q.width,Ue=Q.height;for(let Ne=0;Ne<Xe;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,U,fe,Ue,0,oe,Le,null),fe>>=1,Ue>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let fe=i.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==fe){fe.appendChild(Q),h.add(E),fe.onpaint=nt=>{let Dt=nt.changedElements;for(let Rn of h)Dt.includes(Rn.image)&&(Rn.needsUpdate=!0)},fe.requestPaint();return}let Ue;try{Ue=fe.getElementImageDefaultSize(Q)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;fe.requestPaint();return}let Ne=Math.ceil(Ue.width),we=Math.ceil(Ue.height);if(Ne===0||we===0)return;(xe||D.__width!==Ne||D.__height!==we)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ne,we,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ne,D.__height=we),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ne,height:we}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(ge&&xe){let fe=Ye(le[0]);t.texStorage2D(i.TEXTURE_2D,Xe,U,fe.width,fe.height)}for(let fe=0,Ue=le.length;fe<Ue;fe++)te=le[fe],ge?Te&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,oe,Le,te):t.texImage2D(i.TEXTURE_2D,fe,U,oe,Le,te);E.generateMipmaps=!1}else if(ge){if(xe){let fe=Ye(Q);t.texStorage2D(i.TEXTURE_2D,Xe,U,fe.width,fe.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,Le,Q)}else t.texImage2D(i.TEXTURE_2D,0,U,oe,Le,Q);w(E)&&E.mipmapsAutoUpdate===!0&&M(he),Me.__version=ye.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function lt(D,E,X){if(E.image.length!==6)return;let he=Ke(D,E),ae=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+X);let ye=n.get(ae);if(ae.version!==ye.__version||he===!0){t.activeTexture(i.TEXTURE0+X);let Me=ft.getPrimaries(ft.workingColorSpace),ie=E.colorSpace===ni?null:ft.getPrimaries(E.colorSpace),Q=E.colorSpace===ni||Me===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let oe=E.isCompressedTexture||E.image[0].isCompressedTexture,Le=E.image[0]&&E.image[0].isDataTexture,U=[];for(let we=0;we<6;we++)!oe&&!Le?U[we]=b(E.image[we],!0,s.maxCubemapSize):U[we]=Le?E.image[we].image:E.image[we],U[we]=qe(E,U[we]);let te=U[0],le=r.convert(E.format,E.colorSpace),ge=r.convert(E.type),xe=v(E.internalFormat,le,ge,E.normalized,E.colorSpace),Te=E.isVideoTexture!==!0,Xe=ye.__version===void 0||he===!0,fe=ae.dataReady,Ue=y(E,te);Ve(i.TEXTURE_CUBE_MAP,E);let Ne;if(E.isDepthTexture){if(xe=f(E.format===Gi,E.type),Xe)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,te.width,te.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,te.width,te.height,0,le,ge,null)}else if(oe){Te&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,xe,te.width,te.height);for(let we=0;we<6;we++){Ne=U[we].mipmaps;for(let nt=0;nt<Ne.length;nt++){let Dt=Ne[nt];E.format!==mi?le!==null?Te?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,0,0,Dt.width,Dt.height,le,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,xe,Dt.width,Dt.height,0,Dt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,0,0,Dt.width,Dt.height,le,ge,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,xe,Dt.width,Dt.height,0,le,ge,Dt.data)}}}else{if(Ne=E.mipmaps,Te&&Xe){Ne.length>0&&Ue++;let we=Ye(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,xe,we.width,we.height)}for(let we=0;we<6;we++)if(Le){Te?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,U[we].width,U[we].height,le,ge,U[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,U[we].width,U[we].height,0,le,ge,U[we].data);for(let nt=0;nt<Ne.length;nt++){let Rn=Ne[nt].image[we].image;Te?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,0,0,Rn.width,Rn.height,le,ge,Rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,xe,Rn.width,Rn.height,0,le,ge,Rn.data)}}else{Te?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,le,ge,U[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,le,ge,U[we]);for(let nt=0;nt<Ne.length;nt++){let Dt=Ne[nt];Te?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,0,0,le,ge,Dt.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,xe,le,ge,Dt.image[we])}}}w(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ye.__version=ae.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function rt(D,E,X,he,ae,ye){let Me=r.convert(X.format,X.colorSpace),ie=r.convert(X.type),Q=v(X.internalFormat,Me,ie,X.normalized,X.colorSpace),oe=n.get(E),Le=n.get(X);if(Le.__renderTarget=E,!oe.__hasExternalTextures){let U=Math.max(1,E.width>>ye),te=Math.max(1,E.height>>ye);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ye,Q,U,te,E.depth,0,Me,ie,null):t.texImage2D(ae,ye,Q,U,te,0,Me,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),be(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ae,Le.__webglTexture,0,St(E)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,ae,Le.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(D,E,X){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let he=E.depthTexture,ae=he&&he.isDepthTexture?he.type:null,ye=f(E.stencilBuffer,ae),Me=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(E),ye,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(E),ye,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ye,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,D)}else{let he=E.textures;for(let ae=0;ae<he.length;ae++){let ye=he[ae],Me=r.convert(ye.format,ye.colorSpace),ie=r.convert(ye.type),Q=v(ye.internalFormat,Me,ie,ye.normalized,ye.colorSpace);be(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(E),Q,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(E),Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(D,E,X){let he=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(E.depthTexture);ae.__renderTarget=E;let ye=he?E.depthTexture.image[0]:E.depthTexture.image;(!ae.__webglTexture||ye.width!==E.width||ye.height!==E.height)&&(ye.width=E.width,ye.height=E.height,E.depthTexture.needsUpdate=!0),he?re(E.depthTexture,0):se(E.depthTexture,0);let Me=ae.__webglTexture,ie=St(E),Q=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,oe=E.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ni)be(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Q,Me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,oe,Q,Me,0);else if(E.depthTexture.format===Gi)be(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Q,Me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,oe,Q,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(D){let E=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let he=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),he){let ae=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,he.removeEventListener("dispose",ae)};he.addEventListener("dispose",ae),E.__depthDisposeCallback=ae}E.__boundDepthTexture=he}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let he=0;he<6;he++)Ct(E.__webglFramebuffer[he],D,he);else D.texture.mipmaps.length>0?Ct(E.__webglFramebuffer[0],D,0):Ct(E.__webglFramebuffer,D,0);else if(X){E.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[he]),E.__webglDepthbuffer[he]===void 0)E.__webglDepthbuffer[he]=i.createRenderbuffer(),yt(E.__webglDepthbuffer[he],D,!1);else{let ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=E.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ye)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),yt(E.__webglDepthbuffer,D,!1);else{let ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function cn(D,E,X){let he=n.get(D);E!==void 0&&rt(he.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Zt(D)}function hn(D){let E=D.texture,X=n.get(D),he=n.get(E);D.addEventListener("dispose",R),C(D);let ae=D.textures,ye=D.isWebGLCubeRenderTarget===!0,Me=ae.length>1;if(Me||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=E.version,a.memory.textures++),ye){X.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0){X.__webglFramebuffer[ie]=[];for(let Q=0;Q<E.mipmaps.length;Q++)X.__webglFramebuffer[ie][Q]=i.createFramebuffer()}else X.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let ie=0;ie<E.mipmaps.length;ie++)X.__webglFramebuffer[ie]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ie=0,Q=ae.length;ie<Q;ie++){let oe=n.get(ae[ie]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&be(D)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ie=0;ie<ae.length;ie++){let Q=ae[ie];X.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ie]);let oe=r.convert(Q.format,Q.colorSpace),Le=r.convert(Q.type),U=v(Q.internalFormat,oe,Le,Q.normalized,Q.colorSpace,D.isXRRenderTarget===!0),te=St(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,U,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,X.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(X.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,E);for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)rt(X.__webglFramebuffer[ie][Q],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Q);else rt(X.__webglFramebuffer[ie],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);w(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ie=0,Q=ae.length;ie<Q;ie++){let oe=ae[ie],Le=n.get(oe),U=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(U=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Le.__webglTexture),Ve(U,oe),rt(X.__webglFramebuffer,D,oe,i.COLOR_ATTACHMENT0+ie,U,0),w(oe)&&M(U)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ie=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,he.__webglTexture),Ve(ie,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)rt(X.__webglFramebuffer[Q],D,E,i.COLOR_ATTACHMENT0,ie,Q);else rt(X.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,ie,0);w(E)?M(ie):E.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Zt(D)}function V(D){let E=D.textures;for(let X=0,he=E.length;X<he;X++){let ae=E[X];if(w(ae)&&ae.mipmapsAutoUpdate===!0){let ye=A(D),Me=n.get(ae).__webglTexture;t.bindTexture(ye,Me),M(ye),t.unbindTexture()}}}let Mt=[];function We(D){if(D.samples>0){if(be(D)===!1){let E=D.textures,X=D.width,he=D.height,ae=i.COLOR_BUFFER_BIT,ye=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(D),ie=E.length>1;if(ie)for(let oe=0;oe<E.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let oe=0;oe<E.length;oe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[oe]);let Le=n.get(E[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,X,he,0,0,X,he,ae,i.NEAREST),c===!0&&(Mt.length=0,Mt.push(i.COLOR_ATTACHMENT0+oe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Mt.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let oe=0;oe<E.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Me.__webglColorRenderbuffer[oe]);let Le=n.get(E[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function St(D){return Math.min(s.maxSamples,D.samples)}function be(D){let E=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Gt(D){let E=a.render.frame;u.get(D)!==E&&(u.set(D,E),D.update())}function qe(D,E){let X=D.colorSpace,he=D.format,ae=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==Fn&&X!==ni&&(ft.getTransfer(X)===At?(he!==mi||ae!==jn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",X)),E}function Ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=de,this.resetTextureUnits=F,this.getTextureUnits=j,this.setTextureUnits=Z,this.setTexture2D=se,this.setTexture2DArray=ne,this.setTexture3D=pe,this.setTextureCube=re,this.rebindTextures=cn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=be,this.dispose=k}function Z_(i,e){function t(n,s=ni){let r,a=ft.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===Jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ho)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ch)return i.BYTE;if(n===lh)return i.SHORT;if(n===oa)return i.UNSIGNED_SHORT;if(n===Yc)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===hh)return i.ALPHA;if(n===fo)return i.RGB;if(n===mi)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===hr)return i.RED;if(n===Zc)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===Qc)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===po||n===mo||n===go||n===xo)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===al||n===ol||n===cl||n===ll||n===bo||n===ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===al)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cl)return r.COMPRESSED_R11_EAC;if(n===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bo)return r.COMPRESSED_RG11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hl||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===bl||n===vl||n===_l||n===yl||n===Ml||n===Sl||n===wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===Tl||n===Al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===El)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Cl||n===vo||n===Pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ja(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:Q_,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends Fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null,S=typeof XRWebGLBinding<"u",x=new Nh,m={},b=t.getContextAttributes(),w=null,M=null,A=[],v=[],f=new Ie,y=null,C=null,P=new tn;P.viewport=new ut;let O=new tn;O.viewport=new ut;let R=[P,O],_=new qc,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let se=A[q];return se===void 0&&(se=new qr,A[q]=se),se.getTargetRaySpace()},this.getControllerGrip=function(q){let se=A[q];return se===void 0&&(se=new qr,A[q]=se),se.getGripSpace()},this.getHand=function(q){let se=A[q];return se===void 0&&(se=new qr,A[q]=se),se.getHandSpace()};function z(q){let se=v.indexOf(q.inputSource);if(se===-1)return;let ne=A[se];ne!==void 0&&(ne.update(q.inputSource,q.frame,l||a),ne.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let q=0;q<A.length;q++){let se=v[q];se!==null&&(v[q]=null,A[q].disconnect(se))}N=null,k=null,x.reset();for(let q in m)delete m[q];if(e.setRenderTarget(w),p=null,d=null,h=null,s=null,M=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(f.width,f.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(f),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,pe=null,re=null;b.depth&&(re=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=b.stencil?Gi:Ni,pe=b.stencil?ur:Ai);let ue={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new yn(d.textureWidth,d.textureHeight,{format:mi,type:jn,depthTexture:new ds(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ne={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new yn(p.framebufferWidth,p.framebufferHeight,{format:mi,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(q){for(let se=0;se<q.removed.length;se++){let ne=q.removed[se],pe=v.indexOf(ne);pe>=0&&(v[pe]=null,A[pe].disconnect(ne))}for(let se=0;se<q.added.length;se++){let ne=q.added[se],pe=v.indexOf(ne);if(pe===-1){for(let ue=0;ue<A.length;ue++)if(ue>=v.length){v.push(ne),pe=ue;break}else if(v[ue]===null){v[ue]=ne,pe=ue;break}if(pe===-1)break}let re=A[pe];re&&re.connect(ne)}}function L(q,se){se===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(se.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let se=q.near,ne=q.far;x.texture!==null&&(x.depthNear>0&&(se=x.depthNear),x.depthFar>0&&(ne=x.depthFar)),_.near=O.near=P.near=se,_.far=O.far=P.far=ne,(N!==_.near||k!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),N=_.near,k=_.far),_.layers.mask=q.layers.mask|6,P.layers.mask=_.layers.mask&-5,O.layers.mask=_.layers.mask&-3;let pe=q.parent,re=_.cameras;L(_,pe);for(let ue=0;ue<re.length;ue++)L(re[ue],pe);_.projectionMatrix.copy(P.projectionMatrix),_.projectionMatrixInverse.copy(P.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),F(q,_,pe)};function F(q,se,ne){ne===null?q.matrix.copy(se.matrixWorld):(q.matrix.copy(ne.matrixWorld),q.matrix.invert(),q.matrix.multiply(se.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(se.projectionMatrix),q.projectionMatrixInverse.copy(se.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=$s*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)},this.getCameraTexture=function(q){return m[q]};let j=null;function Z(q,se){if(u=se.getViewerPose(l||a),g=se,u!==null){let ne=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let pe=!1;ne.length!==_.cameras.length&&(_.cameras.length=0,pe=!0);for(let ce=0;ce<ne.length;ce++){let Ve=ne[ce],Ke=null;if(p!==null)Ke=p.getViewport(Ve);else{let ot=h.getViewSubImage(d,Ve);Ke=ot.viewport,ce===0&&(e.setRenderTargetTextures(M,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(M))}let Oe=R[ce];Oe===void 0&&(Oe=new tn,Oe.layers.enable(ce),Oe.viewport=new ut,R[ce]=Oe),Oe.matrix.fromArray(Ve.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ve.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),ce===0&&(_.matrix.copy(Oe.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),pe===!0&&_.cameras.push(Oe)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){h=n.getBinding();let ce=h.getDepthInformation(ne[0]);ce&&ce.isValid&&ce.texture&&x.init(ce,s.renderState)}if(re&&re.includes("camera-access")&&S){e.state.unbindTexture(),h=n.getBinding();for(let ce=0;ce<ne.length;ce++){let Ve=ne[ce].camera;if(Ve){let Ke=m[Ve];Ke||(Ke=new ja,m[Ve]=Ke);let Oe=h.getCameraImage(Ve);Ke.sourceTexture=Oe}}}}for(let ne=0;ne<A.length;ne++){let pe=v[ne],re=A[ne];pe!==null&&re!==void 0&&re.update(pe,se,l||a)}j&&j(q,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let de=new Op;de.setAnimationLoop(Z),this.setAnimationLoop=function(q){j=q},this.dispose=function(){}}},ty=new Ze,jp=new tt;jp.set(-1,0,0,0,1,0,0,0,1);function ny(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,yh(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,b,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),h(x,m)):m.isMeshPhongMaterial?(r(x,m),u(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&p(x,m,M)):m.isMeshMatcapMaterial?(r(x,m),g(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),S(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?c(x,m,b,w):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===An&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===An&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let b=e.get(m),w=b.envMap,M=b.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(jp),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,b,w){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*b,x.scale.value=w*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function h(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,b){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function S(x,m){let b=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iy(i,e,t,n){let s={},r={};function a(b,w){let M=w.program;n.uniformBlockBinding(b,M,s[b.id])}function o(b,w){let M=s[b.id];M===void 0&&(g(b),M=c(b),s[b.id]=M,b.addEventListener("dispose",x));let A=w.program;n.updateUBOMapping(b,A);let v=e.render.frame;r[b.id]!==v&&(l(b),r[b.id]=v)}function c(b){let w=i.createBuffer(),M=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(b){let w=s[b.id],M=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let v=0,f=M.length;v<f;v++){let y=M[v];if(Array.isArray(y))for(let C=0,P=y.length;C<P;C++)u(y[C],v,C,A);else u(y,v,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,w,M,A){if(d(b,w,M,A)===!0){let v=b.__offset,f=b.value;if(Array.isArray(f)){let y=0;for(let C=0;C<f.length;C++){let P=f[C],O=S(P,!0);h(P,b.__data,y),y+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,b.__data)}}function h(b,w,M){typeof b=="number"||typeof b=="boolean"?w[M]=b:b.isMatrix3?(w[M]=b.elements[0],w[M+1]=b.elements[1],w[M+2]=b.elements[2],w[M+3]=0,w[M+4]=b.elements[3],w[M+5]=b.elements[4],w[M+6]=b.elements[5],w[M+7]=0,w[M+8]=b.elements[6],w[M+9]=b.elements[7],w[M+10]=b.elements[8],w[M+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-M),M):b.toArray(w,M)}function d(b,w,M,A){let v=b.value,f=w+"_"+M;if(Array.isArray(v)){A[f]===void 0&&(A[f]=[]);let y=A[f],C=!1;for(let P=0;P<v.length;P++)p(v[P],y,P)===!0&&(C=!0);return C}return p(v,A,f)}function p(b,w,M){if(w[M]===void 0)return typeof b=="number"||typeof b=="boolean"?w[M]=b:ArrayBuffer.isView(b)?w[M]=b.slice():w[M]=b.clone(),!0;{let A=w[M];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return w[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function g(b){let w=b.uniforms,M=0,A=16;for(let f=0,y=w.length;f<y;f++){let C=Array.isArray(w[f])?w[f]:[w[f]];for(let P=0,O=C.length;P<O;P++){let R=C[P],_=Array.isArray(R.value)?R.value:[R.value],N=Array.isArray(w[f])||Array.isArray(R.value),k=M;for(let B=0,W=_.length;B<W;B++){let L=_[B],F=S(L,N),j=M%A,Z=j%F.boundary,de=j+Z;M+=Z,de!==0&&A-de<F.storage&&(M+=A-de),B===0&&(k=M),M+=F.storage}let z=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new z((M-k)/Float32Array.BYTES_PER_ELEMENT),R.__offset=k}}let v=M%A;return v>0&&(M+=A-v),b.__size=M,b.__cache={},this}function S(b,w){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(b){let w=b.target;w.removeEventListener("dispose",x),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function ry(){return Wi===null&&(Wi=new $r(sy,16,16,Os,zn),Wi.name="DFG_LUT",Wi.minFilter=qt,Wi.magFilter=qt,Wi.wrapS=hi,Wi.wrapT=hi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Ol=class{constructor(e={}){let{canvas:t=cp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=jn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let S=p,x=new Set([el,Qc,Zc]),m=new Set([jn,Ai,oa,ur,Jc,$c]),b=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,v=null,f=[],y=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,R=null,_=null,N=null,k=null;this._outputColorSpace=Ht;let z=0,B=0,W=null,L=-1,F=null,j=new ut,Z=new ut,de=null,q=new Ce(0),se=0,ne=t.width,pe=t.height,re=1,ue=null,De=null,ce=new ut(0,0,ne,pe),Ve=new ut(0,0,ne,pe),Ke=!1,Oe=new Ds,ot=new Lc,Ae=!1,lt=!1,rt=new Ze,yt=new G,Ct=new ut,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function hn(){return W===null?re:1}let V=n;function Mt(T,H){return t.getContext(T,H)}let We,St,be,Gt,qe,Ye,D,E,X,he,ae,ye,Me,ie,Q,oe,Le,U,te,le,ge,xe,Te;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",we,!1),V===null){let H="webgl2";if(V=Mt(H,T),V===null)throw Mt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(T){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",we,!1),et("WebGLRenderer: "+T.message),T}function Xe(){We=new gv(V),We.init(),ge=new Z_(V,We),St=new rv(V,We,e,ge),be=new J_(V,We),St.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),_=V.createFramebuffer(),N=V.createFramebuffer(),k=V.createFramebuffer(),Gt=new vv(V),qe=new U_,Ye=new $_(V,We,be,qe,St,ge,Gt),D=new mv(P),E=new bg(V),xe=new iv(V,E),X=new xv(V,E,Gt,xe),he=new yv(V,X,E,xe,Gt),U=new _v(V,St,Ye),Q=new av(qe),ae=new F_(P,D,We,St,xe,Q),ye=new ny(P,qe),Me=new k_,ie=new W_(We),Le=new nv(P,D,be,he,g,c),oe=new Y_(P,he,St),Te=new iy(V,Gt,St,be),te=new sv(V,We,Gt),le=new bv(V,We,Gt),Gt.programs=ae.programs,P.capabilities=St,P.extensions=We,P.properties=qe,P.renderLists=Me,P.shadowMap=oe,P.state=be,P.info=Gt}S!==jn&&(C=new Sv(S,t.width,t.height,o,s,r));let fe=new Fh(P,V);this.xr=fe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=We.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=We.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(T){T===void 0||T===re||(re=T,this.setSize(ne,pe,!1))},this.getSize=function(T){return T.set(ne,pe)},this.setSize=function(T,H,$=!0){if(fe.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=T,pe=H,t.width=Math.floor(T*re),t.height=Math.floor(H*re),$===!0&&(t.style.width=T+"px",t.style.height=H+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(ne*re,pe*re).floor()},this.setDrawingBufferSize=function(T,H,$){ne=T,pe=H,re=$,t.width=Math.floor(T*$),t.height=Math.floor(H*$),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(S===jn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(j)},this.getViewport=function(T){return T.copy(ce)},this.setViewport=function(T,H,$,K){T.isVector4?ce.set(T.x,T.y,T.z,T.w):ce.set(T,H,$,K),be.viewport(j.copy(ce).multiplyScalar(hn()).round())},this.getScissor=function(T){return T.copy(Ve)},this.setScissor=function(T,H,$,K){T.isVector4?Ve.set(T.x,T.y,T.z,T.w):Ve.set(T,H,$,K),be.scissor(Z.copy(Ve).multiplyScalar(hn()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(T){be.setScissorTest(Ke=T)},this.setOpaqueSort=function(T){ue=T},this.setTransparentSort=function(T){De=T},this.getClearColor=function(T){return T.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,$=!0){let K=0;if(T){let J=!1;if(W!==null){let ve=W.texture.format;J=x.has(ve)}if(J){let ve=W.texture.type,Fe=m.has(ve),Ee=Le.getClearColor(),_e=Le.getClearAlpha(),He=Ee.r,$e=Ee.g,mt=Ee.b;Fe?(b[0]=He,b[1]=$e,b[2]=mt,b[3]=_e,V.clearBufferuiv(V.COLOR,0,b)):(w[0]=He,w[1]=$e,w[2]=mt,w[3]=_e,V.clearBufferiv(V.COLOR,0,w))}else K|=V.COLOR_BUFFER_BIT}H&&(K|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(K|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&V.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),R=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",we,!1),C!==null&&C.dispose(),Le.dispose(),Me.dispose(),ie.dispose(),Ye.dispose(),qe.dispose(),D.dispose(),he.dispose(),X.dispose(),xe.dispose(),Te.dispose(),ae.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",me),fe.removeEventListener("sessionend",ze),bt.stop()};function Ue(T){T.preventDefault(),Fa("WebGLRenderer: Context Lost."),O=!0}function Ne(){Fa("WebGLRenderer: Context Restored."),O=!1;let T=Gt.autoReset,H=oe.enabled,$=oe.autoUpdate,K=oe.needsUpdate,J=oe.type;Xe(),Gt.autoReset=T,oe.enabled=H,oe.autoUpdate=$,oe.needsUpdate=K,oe.type=J}function we(T){et("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){let H=T.target;H.removeEventListener("dispose",nt),Dt(H)}function Dt(T){Rn(T),qe.remove(T)}function Rn(T){let H=qe.get(T).programs;H!==void 0&&(H.forEach(function($){ae.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&ae.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,$,K,J,ve){H===null&&(H=Zt);let Fe=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ee=en(T,H,$,K,J);be.setMaterial(K,Fe);let _e=$.index,He=1;if(K.wireframe===!0){if(_e=X.getWireframeAttribute($),_e===void 0)return;He=2}let $e=$.drawRange,mt=$.attributes.position,ke=$e.start*He,ht=($e.start+$e.count)*He;ve!==null&&(ke=Math.max(ke,ve.start*He),ht=Math.min(ht,(ve.start+ve.count)*He)),_e!==null?(ke=Math.max(ke,0),ht=Math.min(ht,_e.count)):mt!=null&&(ke=Math.max(ke,0),ht=Math.min(ht,mt.count));let Pt=ht-ke;if(Pt<0||Pt===1/0)return;xe.setup(J,K,Ee,$,_e);let It,wt=te;if(_e!==null&&(It=E.get(_e),wt=le,wt.setIndex(It)),J.isMesh)K.wireframe===!0?(be.setLineWidth(K.wireframeLinewidth*hn()),wt.setMode(V.LINES)):wt.setMode(V.TRIANGLES);else if(J.isLine){let bn=K.linewidth;bn===void 0&&(bn=1),be.setLineWidth(bn*hn()),J.isLineSegments?wt.setMode(V.LINES):J.isLineLoop?wt.setMode(V.LINE_LOOP):wt.setMode(V.LINE_STRIP)}else J.isPoints?wt.setMode(V.POINTS):J.isSprite&&wt.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(We.get("WEBGL_multi_draw"))wt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let bn=J._multiDrawStarts,Se=J._multiDrawCounts,vn=J._multiDrawCount,vt=_e?E.get(_e).bytesPerElement:1,es=qe.get(K).currentProgram.getUniforms();for(let dn=0;dn<vn;dn++)es.setValue(V,"_gl_DrawID",dn),wt.render(bn[dn]/vt,Se[dn])}else if(J.isInstancedMesh)wt.renderInstances(ke,Pt,J.count);else if($.isInstancedBufferGeometry){let bn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Se=Math.min($.instanceCount,bn);wt.renderInstances(ke,Pt,Se)}else wt.render(ke,Pt)};function $i(T,H,$,K){R!==null&&T.isNodeMaterial&&R.setObject(K,T),Ae===!0&&Q.setState(T,$,!1),T.transparent===!0&&T.side===rn&&T.forceSinglePass===!1?(T.side=An,T.needsUpdate=!0,Qt(T,H,K),T.side=zi,T.needsUpdate=!0,Qt(T,H,K),T.side=rn):Qt(T,H,K)}this.compile=function(T,H,$=null){$===null&&($=T),R!==null&&R.renderStart(T,H,$),v=ie.get($),v.init(H),y.push(v),$.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),T!==$&&T.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),v.setupLights(),R!==null&&R.updateLights(v.state.lightsArray),lt=this.localClippingEnabled,Ae=Q.init(this.clippingPlanes,lt),Ae===!0&&Q.setGlobalState(this.clippingPlanes,H),R!==null&&oe.render(v.state.shadowsArray,$,H);let K=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ve=J.material;if(ve)if(Array.isArray(ve))for(let Fe=0;Fe<ve.length;Fe++){let Ee=ve[Fe];$i(Ee,$,H,J),K.add(Ee)}else $i(ve,$,H,J),K.add(ve)}),v=y.pop(),R!==null&&R.renderEnd(),K},this.compileAsync=function(T,H,$=null){let K=this.compile(T,H,$);return new Promise(J=>{function ve(){if(K.forEach(function(Fe){let _e=qe.get(Fe).currentProgram;(_e===void 0||_e.isReady())&&K.delete(Fe)}),K.size===0){J(T);return}setTimeout(ve,10)}We.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Es=null;function yi(T){Es&&Es(T)}function me(){bt.stop()}function ze(){bt.start()}let bt=new Op;bt.setAnimationLoop(yi),typeof self<"u"&&bt.setContext(self),this.setAnimationLoop=function(T){Es=T,fe.setAnimationLoop(T),T===null?bt.stop():bt.start()},fe.addEventListener("sessionstart",me),fe.addEventListener("sessionend",ze),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;R!==null&&R.renderStart(T,H);let $=fe.enabled===!0&&fe.isPresenting===!0,K=C!==null&&(W===null||$)&&C.begin(P,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(H),H=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,H,W),v=ie.get(T,y.length),v.init(H),v.state.textureUnits=Ye.getTextureUnits(),y.push(v),rt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ot.setFromArrayCamera(H):Oe.setFromProjectionMatrix(rt,di,H.reversedDepth),lt=this.localClippingEnabled,Ae=Q.init(this.clippingPlanes,lt),A=Me.get(T,f.length),A.init(),f.push(A),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Fe=P.xr.getDepthSensingMesh();Fe!==null&&it(Fe,H,-1/0,P.sortObjects)}it(T,H,0,P.sortObjects),A.finish(),R!==null&&R.updateLights(v.state.lightsArray),P.sortObjects===!0&&A.sort(ue,De),cn=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,cn&&Le.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&Q.beginShadows();let J=v.state.shadowsArray;if(oe.render(J,T,H),Ae===!0&&Q.endShadows(),(K&&C.hasRenderPass())===!1){let Fe=A.opaque,Ee=A.transmissive;if(v.setupLights(),H.isArrayCamera){let _e=H.cameras;if(Ee.length>0)for(let He=0,$e=_e.length;He<$e;He++){let mt=_e[He];je(Fe,Ee,T,mt)}cn&&Le.render(T);for(let He=0,$e=_e.length;He<$e;He++){let mt=_e[He];Et(A,T,mt,mt.viewport)}}else Ee.length>0&&je(Fe,Ee,T,H),cn&&Le.render(T),Et(A,T,H)}W!==null&&B===0&&(Ye.updateMultisampleRenderTarget(W),Ye.updateRenderTargetMipmap(W)),K&&C.end(P),T.isScene===!0&&T.onAfterRender(P,T,H),xe.resetDefaultState(),L=-1,F=null,y.pop(),y.length>0?(v=y[y.length-1],Ye.setTextureUnits(v.state.textureUnits),Ae===!0&&Q.setGlobalState(P.clippingPlanes,v.state.camera)):v=null,f.pop(),f.length>0?A=f[f.length-1]:A=null,R!==null&&R.renderEnd()};function it(T,H,$,K){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)v.pushLight(T),T.castShadow&&v.pushShadow(T);else if(T.isSprite){let Fe=H.isArrayCamera?ot:Oe;if(!T.frustumCulled||T.intersectsFrustum(Fe)){K&&Ct.setFromMatrixPosition(T.matrixWorld).applyMatrix4(rt);let Ee=he.update(T),_e=T.material;_e.visible&&A.push(T,Ee,_e,$,Ct.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){let Fe=H.isArrayCamera?ot:Oe;if(!T.frustumCulled||T.intersectsFrustum(Fe)){let Ee=he.update(T),_e=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ct.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ct.copy(Ee.boundingSphere.center)),Ct.applyMatrix4(T.matrixWorld).applyMatrix4(rt)),Array.isArray(_e)){let He=Ee.groups;for(let $e=0,mt=He.length;$e<mt;$e++){let ke=He[$e],ht=_e[ke.materialIndex];ht&&ht.visible&&A.push(T,Ee,ht,$,Ct.z,ke,H)}}else _e.visible&&A.push(T,Ee,_e,$,Ct.z,null,H)}}}let ve=T.children;for(let Fe=0,Ee=ve.length;Fe<Ee;Fe++)it(ve[Fe],H,$,K)}function Et(T,H,$,K){let{opaque:J,transmissive:ve,transparent:Fe}=T;v.setupLightsView($),Ae===!0&&Q.setGlobalState(P.clippingPlanes,$),K&&be.viewport(j.copy(K)),J.length>0&&Sn(J,H,$),ve.length>0&&Sn(ve,H,$),Fe.length>0&&Sn(Fe,H,$),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function je(T,H,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[K.id]===void 0){let ke=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[K.id]=new yn(1,1,{generateMipmaps:!0,type:ke?zn:jn,minFilter:Xn,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let ve=v.state.transmissionRenderTarget[K.id],Fe=K.viewport||j;ve.setSize(Fe.z*P.transmissionResolutionScale,Fe.w*P.transmissionResolutionScale);let Ee=P.getRenderTarget(),_e=P.getActiveCubeFace(),He=P.getActiveMipmapLevel();P.setRenderTarget(ve),P.getClearColor(q),se=P.getClearAlpha(),se<1&&P.setClearColor(16777215,.5),P.clear(),cn&&Le.render($);let $e=P.toneMapping;P.toneMapping=Hi;let mt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),v.setupLightsView(K),Ae===!0&&Q.setGlobalState(P.clippingPlanes,K),Sn(T,$,K),Ye.updateMultisampleRenderTarget(ve),Ye.updateRenderTargetMipmap(ve),We.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ht=0,Pt=H.length;ht<Pt;ht++){let It=H[ht],{object:wt,geometry:bn,material:Se,group:vn}=It;if(Se.side===rn&&wt.layers.test(K.layers)){let vt=Se.side;Se.side=An,Se.needsUpdate=!0,Kt(wt,$,K,bn,Se,vn),Se.side=vt,Se.needsUpdate=!0,ke=!0}}ke===!0&&(Ye.updateMultisampleRenderTarget(ve),Ye.updateRenderTargetMipmap(ve))}P.setRenderTarget(Ee,_e,He),P.setClearColor(q,se),mt!==void 0&&(K.viewport=mt),P.toneMapping=$e}function Sn(T,H,$){let K=H.isScene===!0?H.overrideMaterial:null;for(let J=0,ve=T.length;J<ve;J++){let Fe=T[J],{object:Ee,geometry:_e,group:He}=Fe,$e=Fe.material;$e.allowOverride===!0&&K!==null&&($e=K),Ee.layers.test($.layers)&&Kt(Ee,H,$,_e,$e,He)}}function Kt(T,H,$,K,J,ve){R!==null&&J.isNodeMaterial&&R.setObject(T,J),T.onBeforeRender(P,H,$,K,J,ve),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(P,H,$,K,T,ve),J.transparent===!0&&J.side===rn&&J.forceSinglePass===!1?(J.side=An,J.needsUpdate=!0,P.renderBufferDirect($,H,K,J,T,ve),J.side=zi,J.needsUpdate=!0,P.renderBufferDirect($,H,K,J,T,ve),J.side=rn):P.renderBufferDirect($,H,K,J,T,ve),T.onAfterRender(P,H,$,K,J,ve)}function Vt(T){let H=0;for(let $ of T)$.texture!==null&&H++;return H}function Qt(T,H,$){H.isScene!==!0&&(H=Zt);let K=qe.get(T),J=v.state.lights,ve=v.state.shadowsArray,Fe=J.state.version,Ee=ae.getParameters(T,J.state,ve,H,$,v.state.lightProbeGridArray),_e=ae.getProgramCacheKey(Ee),He=K.programs;K.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;let $e=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;K.envMap=D.get(T.envMap||K.environment,$e),K.envMapRotation=K.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",nt),He=new Map,K.programs=He,K.programVariants=new Map);let mt=He.get(_e);if(mt!==void 0){if(K.currentProgram===mt&&K.lightsStateVersion===Fe)return wn(T,Ee),mt}else Ee.uniforms=ae.getUniforms(T),R!==null&&T.isNodeMaterial&&R.build(T,$,Ee),T.onBeforeCompile(Ee,P),mt=ae.acquireProgram(Ee,_e),He.set(_e,mt),K.uniforms=Ee.uniforms;let ke=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=Q.uniform),wn(T,Ee),K.needsLights=Zi(T),K.lightsStateVersion=Fe,K.needsLights&&(ke.ambientLightColor.value=J.state.ambient,ke.sunLights.value=J.state.sun,ke.sunLightShadows.value=J.state.sunShadow,ke.directionalLights.value=J.state.directional,ke.directionalLightShadows.value=J.state.directionalShadow,ke.spotLights.value=J.state.spot,ke.spotLightShadows.value=J.state.spotShadow,ke.rectAreaLights.value=J.state.rectArea,ke.ltc_1.value=J.state.rectAreaLTC1,ke.ltc_2.value=J.state.rectAreaLTC2,ke.pointLights.value=J.state.point,ke.pointLightShadows.value=J.state.pointShadow,ke.hemisphereLights.value=J.state.hemi,ke.sunShadowMatrix.value=J.state.sunShadowMatrix,ke.sunShadowCascade.value=J.state.sunShadowCascade,ke.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ke.spotLightMatrix.value=J.state.spotLightMatrix,ke.spotLightMap.value=J.state.spotLightMap,ke.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=Vt(v.state.lightProbeGridArray),K.currentProgram=mt,K.uniformsList=null,mt}function at(T,H,$,K,J){let ve=qe.get(T),Fe=ve.currentProgram.id+","+K+","+J,Ee=ve.programVariants.get(Fe);return Ee===void 0?(Ee=Qt(T,H,$),ve.programVariants.set(Fe,Ee)):(ve.currentProgram=Ee,ve.uniformsList=null,ve.outputColorSpace=K,ve.toneMapping=J),Ee}function ci(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=ua.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function wn(T,H){let $=qe.get(T);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function en(T,H,$,K,J){H.isScene!==!0&&(H=Zt),Ye.resetTextureUnits();let ve=H.fog,Fe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,Ee=W===null?P.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ft.workingColorSpace,_e=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,He=D.get(K.envMap||Fe,_e),$e=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,mt=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ke=!!$.morphAttributes.position,ht=!!$.morphAttributes.normal,Pt=!!$.morphAttributes.color,It=Hi;K.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(It=P.toneMapping);let wt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,bn=wt!==void 0?wt.length:0,Se=qe.get(K),vn=v.state.lights;if(Ae===!0&&(lt===!0||T!==F)){let Nt=T===F&&K.id===L;Q.setState(K,T,Nt)}let vt=!1,es=!1;K.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==vn.state.version||J.isBatchedMesh&&Se.batching===!1||!J.isBatchedMesh&&Se.batching===!0||J.isBatchedMesh&&Se.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Se.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Se.instancing===!1||!J.isInstancedMesh&&Se.instancing===!0||J.isSkinnedMesh&&Se.skinning===!1||!J.isSkinnedMesh&&Se.skinning===!0||J.isInstancedMesh&&Se.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Se.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Se.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Se.instancingMorph===!1&&J.morphTexture!==null||Se.envMap!==He||K.fog===!0&&Se.fog!==ve||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Q.numPlanes||Se.numIntersection!==Q.numIntersection)||Se.vertexAlphas!==$e||Se.vertexTangents!==mt||Se.morphTargets!==ke||Se.morphNormals!==ht||Se.morphColors!==Pt||Se.morphTargetsCount!==bn||Se.numLightProbeGrids!==Vt(v.state.lightProbeGridArray)?vt=!0:(Se.outputColorSpace!==Ee||Se.toneMapping!==It)&&(es=!0):(vt=!0,Se.__version=K.version);let dn=Se.currentProgram;(vt===!0||es===!0)&&(dn=es===!0?at(K,H,J,Ee,It):Qt(K,H,J),R&&K.isNodeMaterial&&R.onUpdateProgram(K,dn,Se));let Wt=!1,li=!1,Ci=!1,dt=dn.getUniforms(),ln=Se.uniforms;if(be.useProgram(dn.program)&&(Wt=!0,li=!0,Ci=!0),K.id!==L&&(L=K.id,li=!0),Wt||F!==T){be.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),dt.setValue(V,"projectionMatrix",T.projectionMatrix),dt.setValue(V,"viewMatrix",T.matrixWorldInverse);let Yt=dt.map.cameraPosition;Yt!==void 0&&Yt.setValue(V,yt.setFromMatrixPosition(T.matrixWorld)),St.logarithmicDepthBuffer&&dt.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&dt.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),F!==T&&(F=T,li=!0,Ci=!0)}if(Se.needsLights&&(vn.state.sunShadowMap.length>0&&dt.setValue(V,"sunShadowMap",vn.state.sunShadowMap,Ye),vn.state.directionalShadowMap.length>0&&dt.setValue(V,"directionalShadowMap",vn.state.directionalShadowMap,Ye),vn.state.spotShadowMap.length>0&&dt.setValue(V,"spotShadowMap",vn.state.spotShadowMap,Ye),vn.state.pointShadowMap.length>0&&dt.setValue(V,"pointShadowMap",vn.state.pointShadowMap,Ye)),J.isSkinnedMesh){dt.setOptional(V,J,"bindMatrix"),dt.setOptional(V,J,"bindMatrixInverse");let Nt=J.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),dt.setValue(V,"boneTexture",Nt.boneTexture,Ye))}J.isBatchedMesh&&(dt.setOptional(V,J,"batchingTexture"),dt.setValue(V,"batchingTexture",J._matricesTexture,Ye),dt.setOptional(V,J,"batchingIdTexture"),dt.setValue(V,"batchingIdTexture",J._indirectTexture,Ye),dt.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&dt.setValue(V,"batchingColorTexture",J._colorsTexture,Ye));let Yn=$.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&U.update(J,$,dn),(li||Se.receiveShadow!==J.receiveShadow)&&(Se.receiveShadow=J.receiveShadow,dt.setValue(V,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(ln.envMapIntensity.value=H.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=ry()),li){if(dt.setValue(V,"toneMappingExposure",P.toneMappingExposure),Se.needsLights&&Gs(ln,Ci),ve&&K.fog===!0&&ye.refreshFogUniforms(ln,ve),ye.refreshMaterialUniforms(ln,K,re,pe,v.state.transmissionRenderTarget[T.id]),Se.needsLights&&Se.numLightProbeGrids>0){let Nt=M,Yt=0;for(let fn of v.state.lightProbeGridArray)fn.texture!==null&&(Nt.textures[Yt]=fn.texture,Nt.min[Yt]=fn.boundingBox.min,Nt.max[Yt]=fn.boundingBox.max,Nt.resolution[Yt]=fn.resolution,Nt.intensity[Yt]=fn.intensity,Yt++);for(let fn in Nt)Nt[fn].length=Yt;ln.probesSH.value=Nt.textures,ln.probesMin.value=Nt.min,ln.probesMax.value=Nt.max,ln.probesResolution.value=Nt.resolution,ln.probesIntensity.value=Nt.intensity}ua.upload(V,ci(Se),ln,Ye)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ua.upload(V,ci(Se),ln,Ye),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&dt.setValue(V,"center",J.center),dt.setValue(V,"modelViewMatrix",J.modelViewMatrix),dt.setValue(V,"normalMatrix",J.normalMatrix),dt.setValue(V,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){let Nt=K.uniformsGroups;for(let Yt=0,fn=Nt.length;Yt<fn;Yt++){let _a=Nt[Yt];Te.update(_a,dn),Te.bind(_a,dn)}}return dn}function Gs(T,H){T.ambientLightColor.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Zi(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,H,$){let K=qe.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),qe.get(T.texture).__webglTexture=H,qe.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:$,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let $=qe.get(T);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,$=0){W=T,z=H,B=$;let K=null,J=!1,ve=!1;if(T){let Ee=qe.get(T);if(Ee.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(V.FRAMEBUFFER,Ee.__webglFramebuffer),j.copy(T.viewport),Z.copy(T.scissor),de=T.scissorTest,be.viewport(j),be.scissor(Z),be.setScissorTest(de),L=-1;return}else if(Ee.__webglFramebuffer===void 0)Ye.setupRenderTarget(T);else if(Ee.__hasExternalTextures)Ye.rebindTextures(T,qe.get(T.texture).__webglTexture,qe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $e=T.depthTexture;if(Ee.__boundDepthTexture!==$e){if($e!==null&&qe.has($e)&&(T.width!==$e.image.width||T.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(T)}}let _e=T.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ve=!0);let He=qe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[H])?K=He[H][$]:K=He[H],J=!0):T.samples>0&&Ye.useMultisampledRTT(T)===!1?K=qe.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?K=He[$]:K=He,j.copy(T.viewport),Z.copy(T.scissor),de=T.scissorTest}else j.copy(ce).multiplyScalar(re).round(),Z.copy(Ve).multiplyScalar(re).round(),de=Ke;if($!==0&&(K=_),be.bindFramebuffer(V.FRAMEBUFFER,K)&&be.drawBuffers(T,K),be.viewport(j),be.scissor(Z),be.setScissorTest(de),J){let Ee=qe.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,$)}else if(ve){let Ee=H;for(let _e=0;_e<T.textures.length;_e++){let He=qe.get(T.textures[_e]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+_e,He.__webglTexture,$,Ee)}}else if(T!==null&&$!==0){let Ee=qe.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ee.__webglTexture,$)}L=-1};function Qi(T){let H=qe.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=St.textureFormatReadable(T.format),H.__typeReadable=St.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,$,K,J,ve,Fe,Ee=0){if(!(T&&T.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(_e=_e[Fe]),Array.isArray(_e)&&(_e=_e[0]),_e){let He=be.getBoundFramebuffer(V.READ_FRAMEBUFFER);be.bindFramebuffer(V.READ_FRAMEBUFFER,_e);try{let $e=T.textures[Ee],mt=$e.format,ke=$e.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ee);let ht=Qi($e);if(ht.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-K&&$>=0&&$<=T.height-J&&V.readPixels(H,$,K,J,ge.convert(mt),ge.convert(ke),ve)}finally{be.bindFramebuffer(V.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(T,H,$,K,J,ve,Fe,Ee=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(_e=_e[Fe]),Array.isArray(_e)&&(_e=_e[0]),_e)if(H>=0&&H<=T.width-K&&$>=0&&$<=T.height-J){let He=be.getBoundFramebuffer(V.READ_FRAMEBUFFER);be.bindFramebuffer(V.READ_FRAMEBUFFER,_e);let $e=T.textures[Ee],mt=$e.format,ke=$e.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ee);let ht=Qi($e);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Pt),V.bufferData(V.PIXEL_PACK_BUFFER,ve.byteLength,V.STREAM_READ),V.readPixels(H,$,K,J,ge.convert(mt),ge.convert(ke),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(V.READ_FRAMEBUFFER,He);let It=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await up(V,It,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Pt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ve),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Pt),V.deleteSync(It),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,$=0){let K=Math.pow(2,-$),J=Math.floor(T.image.width*K),ve=Math.floor(T.image.height*K),Fe=H!==null?H.x:0,Ee=H!==null?H.y:0;Ye.setTexture2D(T,0),be.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,Fe,Ee,J,ve),be.unbindTexture()},this.copyTextureToTexture=function(T,H,$=null,K=null,J=0,ve=0){let Fe,Ee,_e,He,$e,mt,ke,ht,Pt,It=T.isCompressedTexture?T.mipmaps[ve]:T.image;if($!==null)Fe=$.max.x-$.min.x,Ee=$.max.y-$.min.y,_e=$.isBox3?$.max.z-$.min.z:1,He=$.min.x,$e=$.min.y,mt=$.isBox3?$.min.z:0;else{let dt=Math.pow(2,-J);Fe=Math.floor(T.width*dt),Ee=Math.floor(T.height*dt),T.isDataArrayTexture?_e=It.depth:T.isData3DTexture?_e=Math.floor(It.depth*dt):_e=1,He=0,$e=0,mt=0}K!==null?(ke=K.x,ht=K.y,Pt=K.z):(ke=0,ht=0,Pt=0);let wt=ge.convert(H.format),bn=ge.convert(H.type),Se;H.isData3DTexture?(Ye.setTexture3D(H,0),Se=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ye.setTexture2DArray(H,0),Se=V.TEXTURE_2D_ARRAY):(Ye.setTexture2D(H,0),Se=V.TEXTURE_2D),be.activeTexture(V.TEXTURE0),be.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),be.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),be.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);let vn=be.getParameter(V.UNPACK_ROW_LENGTH),vt=be.getParameter(V.UNPACK_IMAGE_HEIGHT),es=be.getParameter(V.UNPACK_SKIP_PIXELS),dn=be.getParameter(V.UNPACK_SKIP_ROWS),Wt=be.getParameter(V.UNPACK_SKIP_IMAGES);be.pixelStorei(V.UNPACK_ROW_LENGTH,It.width),be.pixelStorei(V.UNPACK_IMAGE_HEIGHT,It.height),be.pixelStorei(V.UNPACK_SKIP_PIXELS,He),be.pixelStorei(V.UNPACK_SKIP_ROWS,$e),be.pixelStorei(V.UNPACK_SKIP_IMAGES,mt);let li=T.isDataArrayTexture||T.isData3DTexture,Ci=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let dt=qe.get(T),ln=qe.get(H),Yn=qe.get(dt.__renderTarget),Nt=qe.get(ln.__renderTarget);be.bindFramebuffer(V.READ_FRAMEBUFFER,Yn.__webglFramebuffer),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Yt=0;Yt<_e;Yt++)li&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qe.get(T).__webglTexture,J,mt+Yt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qe.get(H).__webglTexture,ve,Pt+Yt)),V.blitFramebuffer(He,$e,He+Fe,$e+Ee,ke,ht,ke+Fe,ht+Ee,V.DEPTH_BUFFER_BIT,V.NEAREST);be.bindFramebuffer(V.READ_FRAMEBUFFER,null),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||qe.has(T)){let dt=qe.get(T),ln=qe.get(H);be.bindFramebuffer(V.READ_FRAMEBUFFER,N),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,k);for(let Yn=0;Yn<_e;Yn++)li?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,dt.__webglTexture,J,mt+Yn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,dt.__webglTexture,J),Ci?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ln.__webglTexture,ve,Pt+Yn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ln.__webglTexture,ve),J!==0?V.blitFramebuffer(He,$e,He+Fe,$e+Ee,ke,ht,ke+Fe,ht+Ee,V.COLOR_BUFFER_BIT,V.NEAREST):Ci?V.copyTexSubImage3D(Se,ve,ke,ht,Pt+Yn,He,$e,Fe,Ee):V.copyTexSubImage2D(Se,ve,ke,ht,He,$e,Fe,Ee);be.bindFramebuffer(V.READ_FRAMEBUFFER,null),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ci?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(Se,ve,ke,ht,Pt,Fe,Ee,_e,wt,bn,It.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(Se,ve,ke,ht,Pt,It.width,It.height,_e,wt,It.data):V.texSubImage3D(Se,ve,ke,ht,Pt,Fe,Ee,_e,wt,bn,It):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ve,ke,ht,Fe,Ee,wt,bn,It.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ve,ke,ht,It.width,It.height,wt,It.data):V.texSubImage2D(V.TEXTURE_2D,ve,ke,ht,Fe,Ee,wt,bn,It);be.pixelStorei(V.UNPACK_ROW_LENGTH,vn),be.pixelStorei(V.UNPACK_IMAGE_HEIGHT,vt),be.pixelStorei(V.UNPACK_SKIP_PIXELS,es),be.pixelStorei(V.UNPACK_SKIP_ROWS,dn),be.pixelStorei(V.UNPACK_SKIP_IMAGES,Wt),ve===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&V.generateMipmap(Se),be.unbindTexture()},this.initRenderTarget=function(T){qe.get(T).__webglFramebuffer===void 0&&Ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ye.setTextureCube(T,0):T.isData3DTexture?Ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ye.setTexture2DArray(T,0):Ye.setTexture2D(T,0),be.unbindTexture()},this.resetState=function(){z=0,B=0,W=null,be.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var Oh=Math.PI/180,ay=.0693,oy=Math.tan(13*Oh),cy=[4,0,8,2,6,1,7,3,5],ly=[{h:0,sun:[-50,.1],moon:[13.4,-.15],moonE:.45,gain:9,sat:.8,tint:10469631,cover:.1,thick:.4,haze:.8,chop:.62,stars:1,sea:133650,key:12177663,keyI:.5,fill:6262752,fillI:.55,zenith:1716060,glow:8365280,glowI:.3,rim:11126527,rimI:1.1},{h:3.5,sun:[-26,-.2],moon:[5,.05],moonE:.27,gain:9,sat:.9,tint:10469631,cover:.22,thick:.6,haze:1.6,chop:.55,stars:.9,sea:133650,key:11848959,keyI:.42,fill:5799888,fillI:.5,zenith:1451596,glow:7311568,glowI:.28,rim:10468607,rimI:.8},{h:5.1,sun:[-4.6,-.2],moon:[-6,.12],moonE:0,gain:110,sat:.7,tint:9416959,cover:.42,thick:.6,haze:2.4,chop:.5,stars:.35,sea:266008,key:13226751,keyI:.52,fill:7309007,fillI:.55,zenith:2504812,glow:13668256,glowI:.45,rim:14723256,rimI:.9},{h:6,sun:[1.7,-.182],moon:[-14,.12],moonE:0,gain:3.6,sat:.72,tint:16768998,cover:.44,thick:.7,haze:3.4,chop:.45,stars:.02,sea:463900,key:16767436,keyI:.66,fill:9347288,fillI:.6,zenith:3885688,glow:16754820,glowI:.75,rim:16757900,rimI:1.7},{h:7.2,sun:[8,-.21],moon:[-20,.1],moonE:0,gain:1.7,sat:.7,tint:16772829,cover:.42,thick:.75,haze:2.4,chop:.55,stars:0,sea:530463,key:16770770,keyI:.8,fill:10138844,fillI:.6,zenith:4216956,glow:16765092,glowI:.72,rim:16765606,rimI:1.5},{h:9,sun:[27,-.12],moon:[-30,0],moonE:0,gain:2,sat:.58,tint:14086399,cover:.46,thick:.9,haze:1.5,chop:.8,stars:0,sea:399906,key:16774374,keyI:.95,fill:11128044,fillI:.68,zenith:4220030,glow:14216436,glowI:.62,rim:15135487,rimI:.9},{h:12,sun:[56,.05],moon:[-40,0],moonE:0,gain:1.7,sat:.36,tint:12904170,cover:.62,thick:1.5,haze:1.6,chop:1.05,stars:0,sea:268574,key:16055295,keyI:1,fill:10274514,fillI:.7,zenith:3561055,glow:13624550,glowI:.6,rim:14217460,rimI:.75},{h:15,sun:[31,-.1],moon:[-30,0],moonE:0,gain:1.9,sat:.55,tint:15920344,cover:.52,thick:1.1,haze:1.9,chop:.95,stars:0,sea:465181,key:16773336,keyI:.95,fill:10468556,fillI:.62,zenith:4348010,glow:16047284,glowI:.68,rim:16770748,rimI:1.1},{h:17,sun:[8.2,-.2],moon:[-16,-.1],moonE:0,gain:1.5,sat:.8,tint:16769728,cover:.44,thick:.9,haze:2.4,chop:.8,stars:0,sea:661274,key:16768168,keyI:.84,fill:9348292,fillI:.55,zenith:4214894,glow:16758888,glowI:.95,rim:16760432,rimI:2},{h:17.6,sun:[4.2,-.19],moon:[-12,-.1],moonE:0,gain:1.8,sat:.85,tint:16768180,cover:.45,thick:.9,haze:2.7,chop:.75,stars:0,sea:660760,key:16764820,keyI:.78,fill:8425656,fillI:.5,zenith:3818600,glow:16751176,glowI:1.05,rim:16754256,rimI:2.3},{h:18.4,sun:[-.6,-.178],moon:[-6,-.1],moonE:0,gain:6,sat:.9,tint:16768208,cover:.48,thick:.8,haze:2.6,chop:.7,stars:0,sea:528922,key:16762032,keyI:.62,fill:7636160,fillI:.5,zenith:3160170,glow:16742992,glowI:.85,rim:16749672,rimI:1.6},{h:19.5,sun:[-4.4,-.17],moon:[-3,-.12],moonE:0,gain:230,sat:.85,tint:8365823,cover:.26,thick:.65,haze:2,chop:.65,stars:.22,sea:266268,key:12374015,keyI:.54,fill:6063832,fillI:.58,zenith:2111596,glow:12618384,glowI:.45,rim:10138864,rimI:.9},{h:20.6,sun:[-8,-.1],moon:[3.5,-.19],moonE:.36,gain:60,sat:.9,tint:11060479,cover:.42,thick:.7,haze:1.8,chop:.7,stars:.75,sea:199702,key:11585791,keyI:.48,fill:5538008,fillI:.55,zenith:1716320,glow:8034e3,glowI:.34,rim:10797311,rimI:1},{h:22,sun:[-24,0],moon:[8.2,-.185],moonE:.54,gain:9,sat:.72,tint:11061503,cover:.52,thick:.9,haze:1.8,chop:.8,stars:.8,sea:133907,key:12375295,keyI:.52,fill:6065372,fillI:.55,zenith:1584728,glow:8825056,glowI:.36,rim:11849983,rimI:1.3}],kh={},zl=0,Uh=ly.map(i=>Object.entries(i).flatMap(([e,t])=>{let n=/^(tint|sea|key|fill|zenith|glow|rim)$/.test(e)?new Ce(t).toArray():e==="gain"?[Math.log(t)]:[t].flat();return kh[e]||(kh[e]=[zl,n.length],zl+=n.length),n}));function uy(i,e){let t=Uh.length,n=d=>Uh[(d%t+t)%t][0]+24*Math.floor(d/t),s=d=>Uh[(d%t+t)%t],r=t-1;for(;r>0&&n(r)>i;)r--;let a=n(r+1)-n(r),o=(i-n(r))/a,c=n(r)-n(r-1),l=n(r+2)-n(r+1),u=o*o,h=u*o;for(let d=1;d<zl;d++){let p=s(r)[d],g=s(r+1)[d],S=(g-p)/a,x=(p-s(r-1)[d])/c,m=(s(r+2)[d]-g)/l,b=x*S<=0?0:2*x*S/(x+S),w=S*m<=0?0:2*S*m/(S+m);e[d]=p*(2*h-3*u+1)+a*b*(h-2*u+o)+g*(3*u-2*h)+a*w*(h-u)}}var hy="varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",Eo=`
  const float SKY_A = .76, SKY_K = .35;
  vec2 skyUv(vec3 d){ return vec2(.5 + atan(d.x, -d.z) / (2. * SKY_A), 1. - exp(-asin(clamp(d.y, 0., 1.)) / SKY_K)); }
  vec3 skyDir(vec2 uv){ float a = (uv.x - .5) * 2. * SKY_A, e = -SKY_K * log(max(1. - uv.y, 1e-4)); return vec3(sin(a) * cos(e), sin(e), -cos(a) * cos(e)); }
  float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }`,pa=`
  const float RG = 6360., RT = 6460.;
  const vec3 BR = vec3(5.802, 13.558, 33.1) * 1e-3, BO = vec3(.650, 1.881, .085) * 1e-3; const float BM = 4.0e-3, BA = 4.4e-4;
  void medium(float alt, float haze, out vec3 sR, out float sM, out vec3 ext){
    float m = haze * exp(-alt / 1.2); sR = BR * exp(-alt / 8.); sM = BM * m; ext = sR + sM + BA * m + BO * max(0., 1. - abs(alt - 25.) / 15.); }
  float shell(float r, float mu, float R){ return -r * mu + sqrt(max(0., r * r * (mu * mu - 1.) + R * R)); }
  bool ground(float r, float mu){ return mu < 0. && r * r * (mu * mu - 1.) + RG * RG > 0.; }
  const float HT = 1132.2;
  vec2 airUv(float r, float mu){ float rho = sqrt(max(0., r * r - RG * RG)), d = shell(r, mu, RT), a = RT - r; return vec2((d - a) / max(rho + HT - a, 1e-3), rho / HT); }
  // Light that reaches a point. The disc is soft at the horizon, so nothing switches off at once.
  vec3 sunAt(sampler2D t, float r, float mu){ float dip = -sqrt(max(0., 1. - RG * RG / (r * r))); return textureLod(t, airUv(r, max(mu, dip)), 0.).rgb * smoothstep(dip - .012, dip + .008, mu); }`,dy=`varying vec2 vUv; ${pa}
  void main(){
    vec2 q = (vUv * vec2(256., 64.) - .5) / vec2(255., 63.); float rho = HT * q.y, r = sqrt(rho * rho + RG * RG), a = RT - r, d = a + q.x * (rho + HT - a);
    float mu = d < 1e-3 ? 1. : clamp((HT * HT - rho * rho - d * d) / (2. * r * d), -1., 1.); vec3 od = vec3(0.), sR, ext; float sM;
    for (int i = 0; i < 40; i++) { float t = (float(i) + .5) / 40. * d, h = sqrt(r * r + t * t + 2. * r * mu * t) - RG; medium(h, 1.6, sR, sM, ext); od += ext * d / 40.; }
    gl_FragColor = vec4(exp(-od), 1.); }`,fy=`varying vec2 vUv; uniform sampler2D tAir; ${pa}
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
    gl_FragColor = vec4(L / 64. / (1. - F / 64.), 1.); }`,py=`varying vec2 vUv; uniform sampler2D tAir, tBounce; uniform vec3 uSun, uMoon; uniform float uMoonE, uHaze; ${pa} ${Eo}
  vec3 light(vec3 p, vec3 d, vec3 l, vec3 sR, float sM){
    float r = length(p), mu = dot(p, l) / r, c = dot(d, l), g = .78;
    float pR = .0596831 * (1. + c * c), pM = .1193662 * (1. - g * g) * (1. + c * c) / ((2. + g * g) * pow(1. + g * g - 2. * g * c, 1.5));
    return sunAt(tAir, r, mu) * (sR * pR + sM * pM) + texture2D(tBounce, vec2(mu * .5 + .5, (r - RG) / (RT - RG))).rgb * (sR + sM); }
  void main(){
    vec3 d = skyDir((vUv * vec2(128., 64.) - .5) / vec2(127., 63.4)), o = vec3(0., RG + .05, 0.), L = vec3(0.), T = vec3(1.); float len = shell(o.y, d.y, RT), was = 0.;
    for (int i = 0; i < 36; i++) {
      float t = pow((float(i) + 1.) / 36., 2.) * len, dt = t - was; vec3 p = o + d * (was + dt * .5), sR, ext; float sM; was = t; medium(length(p) - RG, uHaze, sR, sM, ext);
      vec3 s = light(p, d, uSun, sR, sM) + uMoonE * vec3(.62, .80, 1.12) * light(p, d, uMoon, sR, sM), a = exp(-ext * dt); L += T * s * (1. - a) / ext; T *= a; }
    gl_FragColor = vec4(L, 1.); }`,my=`varying vec2 vUv; uniform float uSlice;
  vec3 h33(vec3 p){ uvec3 q = uvec3(ivec3(p)) * uvec3(1597334673u, 3812015801u, 2798796415u); q = (q.x ^ q.y ^ q.z) * uvec3(1597334673u, 3812015801u, 2798796415u); return vec3(q) / 4294967295.; }
  float worley(vec3 p, float f){ p *= f; vec3 i = floor(p), w = fract(p); float m = 1e4; for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) for (int z = -1; z < 2; z++) { vec3 o = vec3(x, y, z), r = o - w + h33(mod(i + o, f)); m = min(m, dot(r, r)); } return 1. - sqrt(m); }
  float perlin(vec3 p, float f){ p *= f; vec3 i = floor(p), w = fract(p), u = w * w * w * (w * (w * 6. - 15.) + 10.); float g[8];
    for (int k = 0; k < 8; k++) { vec3 o = vec3(k & 1, (k >> 1) & 1, k >> 2); g[k] = dot(h33(mod(i + o, f)) * 2. - 1., w - o); }
    return mix(mix(mix(g[0], g[1], u.x), mix(g[2], g[3], u.x), u.y), mix(mix(g[4], g[5], u.x), mix(g[6], g[7], u.x), u.y), u.z); }
  float pfbm(vec3 p, float f){ float s = 0., a = 1.; for (int i = 0; i < 5; i++) { s += a * perlin(p, f); f *= 2.; a *= .52; } return s; }
  float wfbm(vec3 p, float f){ return worley(p, f) * .625 + worley(p, f * 2.) * .25 + worley(p, f * 4.) * .125; }
  void main(){ vec3 p = vec3(vUv, uSlice); float a = clamp(pfbm(p, 4.) * .85 + .5, 0., 1.), w = wfbm(p, 4.);
    gl_FragColor = vec4(clamp((a - (w - 1.)) / (2. - w), 0., 1.), wfbm(p, 8.), clamp(pfbm(p + .37, 3.) * .9 + .5, 0., 1.), wfbm(p, 16.)); }`,gy=`varying vec2 vUv; uniform highp sampler3D tNoise; uniform sampler2D tAir, tView;
  uniform vec3 uLamp, uLampE, uTint; uniform vec2 uWind, uWeave, uSkySize; uniform float uCover, uGap, uThick, uGain, uSat, uSeed, uStars; ${pa} ${Eo}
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
    gl_FragColor = vec4(o, T * (1. - ci * .7)); }`,xy=`varying vec2 vUv; uniform sampler2D tMarch; uniform vec2 uWeave; uniform float uSpread;
  void main(){ if (uSpread > .5) { gl_FragColor = textureLod(tMarch, vUv, 0.); return; } ivec2 p = ivec2(gl_FragCoord.xy), b = p / int(WEAVE); if (ivec2(uWeave) != p - b * int(WEAVE)) discard; gl_FragColor = texelFetch(tMarch, b, 0); }`,by="uniform sampler2D tSky, tAir; uniform mat4 uUnproject, uCamera; uniform mat3 uSea; uniform vec3 uSun, uMoon, uSunE, uMoonL; uniform float uPresence, uStars, uTurn, uTime, uPixel;",vy=`
  vec4 soft(sampler2D s, vec2 uv, vec2 n){ vec2 p = uv * n - .5, f = fract(p); p -= f; vec2 f2 = f * f, f3 = f2 * f, w0 = (1. - f) * (1. - f) * (1. - f) / 6., w1 = (4. - 6. * f2 + 3. * f3) / 6., w3 = f3 / 6., w2 = 1. - w0 - w1 - w3;
    vec2 a = w0 + w1, b = w2 + w3, x = (p - .5 + w1 / a) / n, y = (p + 1.5 + w3 / b) / n;
    return (textureLod(s, x, 0.) * a.x + textureLod(s, vec2(y.x, x.y), 0.) * b.x) * a.y + (textureLod(s, vec2(x.x, y.y), 0.) * a.x + textureLod(s, y, 0.) * b.x) * b.y; }`,_y={vertexShader:`uniform mat4 uUnproject, uCamera; uniform mat3 uSea; uniform float uSkyline; varying vec3 vRay; varying vec3 vDisc; uniform sampler2D tAir; uniform vec3 uSun, uSunE; ${pa}
    void main(){ vec2 at = vec2(position.x, mix(uSkyline - .004, 1., position.y * .5 + .5)); vec4 v = uUnproject * vec4(at, 1., 1.); vRay = (mat3(uCamera) * v.xyz) * uSea; vDisc = sqrt(sunAt(tAir, RG + .05, uSun.y)) * uSunE; gl_Position = vec4(at, .999999, 1.); }`,fragmentShader:`${by} uniform highp sampler3D tNoise; varying vec3 vRay, vDisc; ${Eo} ${vy}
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
      gl_FragColor = vec4(c * uPresence, 0.); }`},yy=`varying vec2 vUv; uniform vec4 uWave[WAVES];
  void main(){ vec2 s = vec2(0.); float h = 0.; for (int i = 0; i < WAVES; i++) { vec4 w = uWave[i]; float p = dot(vUv, w.xy) * 6.2831853 + w.z; s += w.xy * (w.w * cos(p)); h += w.w * sin(p); } gl_FragColor = vec4(s * 6.2831853, h, dot(s, s) * 39.478); }`,My={vertexShader:`uniform mat4 uUnproject, uCamera; uniform mat3 uSea; uniform vec3 uOrigin, uSun, uSunE, uLamp, uMoonL; uniform sampler2D tSwell, tAir, tSky; uniform float uChop, uSkyline; uniform highp sampler3D tNoise; uniform float uTime; varying vec3 vP, vLampL, vAmb, vNear; varying float vGust; ${pa} ${Eo}
    void main(){
      vec4 v = uUnproject * vec4(position.x, mix(-1.25, uSkyline, position.y), 1., 1.); vec3 d = normalize((mat3(uCamera) * v.xyz) * uSea), c = (uCamera[3].xyz - uOrigin) * uSea;
      float t = min(-c.y / min(d.y, -1e-5), 6000.); vec3 p = c + d * t; p.y = 0.; vP = p; vGust = mix(.35, 1.7, smoothstep(.34, .66, textureLod(tNoise, vec3(p.xz * vec2(.018, .034) + uTime * .0015, .62), 0.).b * .65 + textureLod(tNoise, vec3(p.xz * vec2(.05, .11) - uTime * .002, .13), 0.).b * .35));
      vAmb = textureLod(tSky, vec2(.45, .6), 6.).rgb; vNear = textureLod(tSky, skyUv(vec3(d.x, .012, d.z)), 2.5).rgb;
      p.y = textureLod(tSwell, p.xz / 23., clamp(log2(t * .06), 0., 7.)).b * 23. * uChop * (1. - smoothstep(30., 90., t));
      vLampL = (sqrt(sunAt(tAir, RG + .05, uSun.y)) * uSunE * .15 + uMoonL * .10) * textureLod(tSky, skyUv(uLamp), 3.).a;
      gl_Position = projectionMatrix * viewMatrix * vec4(uOrigin + uSea * p, 1.); gl_Position.z = min(gl_Position.z, gl_Position.w * .99999); }`,fragmentShader:`uniform sampler2D tSky, tSwell, tRipple, tMirror; uniform mat4 uCamera, uMirrorVP; uniform mat3 uSea; uniform vec3 uOrigin, uLamp, uBody; uniform vec4 uCrop, uContact; uniform float uChop, uPresence, uTime, uFog; varying vec3 vP, vLampL, vAmb, vNear; varying float vGust; ${Eo}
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
      gl_FragColor = vec4(col, (1. - F) * .55 * exp(-sub * 6.) * exp(-max(e, 0.) * 9.)); }`},Sy=`varying vec3 vD; uniform int uSet;
  float box(vec3 d, vec3 p, float w, float h, float soft){ vec3 n = normalize(p), x = normalize(cross(vec3(0., 1., 0.), -n)), y = cross(-n, x); float k = dot(d, n); if (k <= 0.) return 0.; vec3 q = d * (length(p) / k) - p; vec2 u = vec2(dot(q, x) / w, dot(q, y) / h) + .5, e = smoothstep(vec2(0.), vec2(soft), u) * smoothstep(vec2(0.), vec2(soft), 1. - u); return e.x * e.y * (.55 + .45 * u.y); }
  float h1(vec3 p){ p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h1(i), h1(i + vec3(1,0,0)), f.x), mix(h1(i + vec3(0,1,0)), h1(i + vec3(1,1,0)), f.x), f.y), mix(mix(h1(i + vec3(0,0,1)), h1(i + vec3(1,0,1)), f.x), mix(h1(i + vec3(0,1,1)), h1(i + vec3(1,1,1)), f.x), f.y), f.z); }
  void main(){ vec3 d = normalize(vD), c;
    if (uSet == 0) c = vec3(box(d, vec3(-7., 11., 9.), 13., 8., .10) * 9., box(d, vec3(13., 3., 5.), 2.2, 15., .14) * 11. + box(d, vec3(4., 5., 16.), 5., 1.1, .4) * 5., box(d, vec3(-14., -1., 3.), 3.2, 13., .14) * 5.);
    else if (uSet == 1) c = vec3(box(d, vec3(0., 15., 1.), 12., 7., .14) * 6., box(d, vec3(2., -13., 7.), 15., 5., .4) * 4.2 + box(d, vec3(0., -6.5, 16.), 15., 5., .5) * 2.4, box(d, vec3(0., 6., -14.), 18., 5., .35) * 5.5 + box(d, vec3(9., -6., -9.), 3., 9., .35) * 4. + (box(d, vec3(12., 1., -7.), 5., 13., .4) + box(d, vec3(-12., 2., -7.), 5., 13., .4)) * 7. + box(d, vec3(0., -7., -11.), 26., 8., .5) * 3.6); // the last three draw the sides of the case
    else { float cloud = vn(d * vec3(2.2, 4.5, 2.2)) * .6 + vn(d * vec3(5., 11., 5.)) * .4, up = smoothstep(-.02, .02, d.y);
      c = vec3(up * mix(.55, 1.35, cloud) * smoothstep(-.1, .9, d.y) + .06, up * exp(-max(d.y, 0.) * 7.) * mix(.6, 1.2, cloud) + (1. - up) * .10 * exp(d.y * 5.), exp(-acos(clamp(dot(d, normalize(vec3(-.42, .10, -.9))), -1., 1.)) * 3.2) * (.12 + .88 * up)); }
    gl_FragColor = vec4(c, 1.); }`,wy=`varying vec2 vUv; uniform samplerCube tLayer0, tLayer1, tLayer2; uniform int uFace; uniform vec3 uLod, uLayer[9];
  void main(){ vec2 s = vUv * 2. - 1.; vec3 d = uFace == 0 ? vec3(1., -s.y, -s.x) : uFace == 1 ? vec3(-1., -s.y, s.x) : uFace == 2 ? vec3(s.x, 1., s.y) : uFace == 3 ? vec3(s.x, -1., -s.y) : uFace == 4 ? vec3(s.x, -s.y, 1.) : vec3(-s.x, -s.y, -1.);
    vec3 a = textureLod(tLayer0, d, uLod.x).rgb, b = textureLod(tLayer1, d, uLod.y).rgb, c = textureLod(tLayer2, d, uLod.z).rgb;
    gl_FragColor = vec4(uLayer[0] * a.r + uLayer[1] * a.g + uLayer[2] * a.b + uLayer[3] * b.r + uLayer[4] * b.g + uLayer[5] * b.b + uLayer[6] * c.r + uLayer[7] * c.g + uLayer[8] * c.b, 1.); }`;async function Kp({renderer:i,scene:e,camera:t,mobile:n,breathe:s,warm:r}){let a=me=>({value:me}),o=()=>new G,c=()=>new Ce,l=zn,u=qt,h=Xn,d=(me,ze,bt)=>new yn(me,ze,{type:l,depthBuffer:!1,magFilter:u,minFilter:u,...bt}),p=d(256,64),g=d(32,32),S=d(128,64,{generateMipmaps:!0,minFilter:h}),x=3,m=d(n?768:1536,n?288:576,{generateMipmaps:!0,minFilter:h}),b=d(m.width/x,m.height/x),w=n?64:128,M=new ka(w,w,w,{depthBuffer:!1,magFilter:u,minFilter:h,wrapS:_n,wrapT:_n});M.texture.wrapR=_n;let A=()=>d(n?128:256,n?128:256,{generateMipmaps:!0,minFilter:h,wrapS:_n,wrapT:_n,anisotropy:n?2:4}),v=A(),f=A(),y=d(n?512:896,n?224:384,{depthBuffer:!0,samples:n?0:2,generateMipmaps:!0,minFilter:h}),C={tAir:a(p.texture),tBounce:a(g.texture),tView:a(S.texture),tSky:a(m.texture),tMarch:a(b.texture),uSkySize:a(new Ie(m.width,m.height)),uWeave:a(new Ie),uSpread:a(0),tNoise:a(M.texture),tSwell:a(v.texture),tRipple:a(f.texture),tMirror:a(y.texture),uSun:a(o()),uMoon:a(o()),uLamp:a(o()),uLampE:a(o()),uSunE:a(o()),uMoonL:a(o()),uTint:a(c()),uBody:a(c()),uWind:a(new Ie),uMoonE:a(0),uHaze:a(1),uCover:a(0),uGap:a(0),uThick:a(0),uGain:a(1),uSat:a(1),uSeed:a(0),uStars:a(0),uTurn:a(0),uTime:a(0),uPixel:a(.001),uPresence:a(1),uChop:a(1),uFog:a(0),uSlice:a(0),uUnproject:a(t.projectionMatrixInverse),uCamera:a(t.matrixWorld),uSea:a(new tt),uOrigin:a(o()),uSkyline:a(-.3),uMirrorVP:a(new Ze),uCrop:a(new ut(0,0,1,1)),uContact:a(new ut(0,0,1,.2)),uWave:a(null),uSet:a(0),uFace:a(0),uLod:a(o()),uLayer:a(Array.from({length:9},o))},P=new Lt;P.setAttribute("position",new Tt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let O=(me,ze)=>new jt({uniforms:C,vertexShader:hy,fragmentShader:me,depthTest:!1,depthWrite:!1,blending:_s,...ze}),R=new st(P),_=new sr;R.frustumCulled=!1;let N=(me,ze,bt=0,it=0)=>{R.material=me,i.setRenderTarget(ze,bt,it),i.render(R,_)},k=async()=>{i.setRenderTarget(null),i.autoClear=!0,await s(),i.autoClear=!1};i.autoClear=!1;let z=[O(my),O(dy),O(fy)];for(let me=0;me<w;me++)me&&me%32===0&&await k(),C.uSlice.value=(me+.5)/w,M.texture.generateMipmaps=me===w-1,N(z[0],M,me);await k(),N(z[1],p),N(z[2],g),z.forEach(me=>me.dispose()),await k();let B=new ha(i),W=new Ui,L=n?256:512,F=new st(new Wn(2,2,2),new jt({uniforms:C,side:An,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Sy}));W.add(F),i.autoClear=!0;let j=[];for(let[me,ze]of[L,L,256].entries())C.uSet.value=me,i.autoClear=!0,j.push(B.fromScene(W,0,.1,10,{size:ze})),await k();i.autoClear=!0;let Z=B.fromScene(W,0,.1,10,{size:L});B.dispose(),F.material.dispose(),F.geometry.dispose(),i.autoClear=!1,j.forEach((me,ze)=>{C["tLayer"+ze]=a(me.texture)});let de={view:O(py),mix:O(wy),waves:O(yy,{defines:{WAVES:n?32:64}}),clouds:O(gy,{defines:{STEPS:n?16:26,VOXELS:w,WEAVE:"3."}}),weave:O(xy,{defines:{WEAVE:"3."},blending:cr,blendSrc:Xc,blendDst:jc})};t.layers.enable(1);let q=new st(P,new jt({uniforms:C,..._y,depthWrite:!1}));q.renderOrder=10;let se=n?40:80,ne=n?28:40,pe=new On(2.1,1,se,ne);pe.translate(0,.5,0);let re=new st(pe,new jt({uniforms:C,...My,transparent:!0,side:rn,blending:cr,blendSrc:ys,blendDst:ro,blendSrcAlpha:ys,blendDstAlpha:ys}));re.renderOrder=-8;for(let me of[q,re])me.frustumCulled=!1,me.layers.set(1),e.add(me);let ue=7,De=()=>(ue=ue*16807%2147483647)/2147483647;function ce(me,ze,bt,it,Et){let je=[];for(;je.length<de.waves.defines.WAVES;){let Kt=(je.length+De())/de.waves.defines.WAVES,Vt=me*(ze/me)**Kt,Qt=1.95+(De()+De()+De()-1.5)*Et,at=Math.round(Vt*Math.cos(Qt)),ci=Math.round(Vt*Math.sin(Qt));if(!at&&!ci)continue;let wn=Math.hypot(at,ci);je.push({v:new ut(at,ci,0,bt/(wn*Math.PI*2*Math.sqrt(de.waves.defines.WAVES/2))),w:Math.sqrt(3.2*wn*Math.PI*2/it),p:De()*6.283})}return{list:je,v:je.map(Kt=>Kt.v)}}let Ve=ce(1.6,n?14:22,.05,23,1.5),Ke=ce(3,n?26:46,.052,5.3,2.4),Oe=(me,ze,bt)=>{for(let it of me.list)it.v.z=it.p-it.w*bt%6.2831853;C.uWave.value=me.v,N(de.waves,ze)},ot=new Float32Array(zl),Ae=(me,ze=0)=>ot[kh[me][0]+ze],lt=(me,ze)=>ze.setRGB(Ae(me),Ae(me,1),Ae(me,2)),rt=-1,yt=12,Ct=0,Zt=0,cn=!0,hn=1,V={dir:o().set(-3.4,5.2,8).normalize(),color:c(),intensity:1,rimDir:o().set(-.75,.35,-.55).normalize(),rimColor:c(),rimIntensity:1,night:0},Mt={ndc:o(),visible:0,color:c()},We=o(),St=c(),be=c(),Gt=c(),qe=c(),Ye=c(),D=new Ce(1,1,1),E=(me,ze,bt)=>{let it=bt*Math.min(1,Ct/1.6),Et=Math.cos(ze*Oh);return me.set(Et*it/Math.hypot(1,it),Math.sin(ze*Oh),-Et/Math.hypot(1,it))},X=0,he=!1;function ae(me,ze){let bt=Math.log2(L)-3;for(let it=0;it<=bt;it++){Z.viewport.set(0,0,L>>it,L>>it),C.uLod.value.set(it,it,it/bt*5);for(let Et=me;Et<ze;Et++)C.uFace.value=Et,N(de.mix,Z,Et,it)}}function ye(me){uy(rt,ot);let ze=Ae("sun"),bt=gi.smoothstep(-ze,4,14),it=Math.exp(Ae("gain"));E(C.uSun.value,ze,Ae("sun",1)),E(C.uMoon.value,Ae("moon"),Ae("moon",1));let Et=ze>-4.5;C.uLamp.value.copy(Et?C.uSun.value:C.uMoon.value);let je=Et?gi.smoothstep(ze,-4.4,-1):Ae("moonE")/it;C.uLampE.value.set(1,Et?1:1.25,Et?1:1.6).multiplyScalar(je),C.uGap.value=Et?je:Math.min(1,Ae("moonE")/.3),C.uSunE.value.setScalar(it),C.uMoonE.value=Ae("moonE")/it,C.uMoonL.value.set(.72,.88,1.1).multiplyScalar(Ae("moonE")*gi.smoothstep(Ae("moon"),-1,2)),C.uGain.value=it,C.uSat.value=Ae("sat"),lt("tint",C.uTint.value),C.uCover.value=Ae("cover"),C.uThick.value=Ae("thick"),C.uHaze.value=Ae("haze"),C.uChop.value=Ae("chop"),C.uStars.value=Ae("stars"),lt("sea",C.uBody.value),C.uTurn.value=rt/24*Math.PI*2,C.uFog.value=.0011*Ae("haze"),N(de.view,S),lt("key",St),lt("fill",be),lt("zenith",Gt),lt("glow",qe),lt("rim",Ye);let Sn=C.uLayer.value,Kt=(ci,wn,en)=>Sn[ci].set(wn.r,wn.g,wn.b).multiplyScalar(en),Vt=Ae("keyI"),Qt=Ae("fillI"),at=Ae("glowI");Kt(0,St,Vt),Kt(1,ie(St,.5),Vt*.92),Kt(2,be,Qt),Kt(3,ie(St,.35),Vt*.8),Kt(4,be,Qt*.8),Kt(5,qe,at),Kt(6,Gt,1.1),Kt(7,qe,at*1.5),Kt(8,Ye,Ae("rimI")*1.5),ae(me?0:X,me?6:X+3),X=3-X,he=!me,V.color.copy(St),V.intensity=.35+3*Vt,V.rimColor.copy(Ye),V.rimIntensity=Ae("rimI"),V.night=bt,V.dir.set(-3.4+1.6*Math.sin(rt/12*Math.PI),5.2-.9*Math.cos(rt/12*Math.PI),8).normalize(),Mt.color.copy(Ye)}let Me=c(),ie=(me,ze)=>Me.copy(me).lerp(D,ze),Q=new tn,oe=new Ze,Le=new Ze().makeScale(1,-1,1),U=new Ze,te=new Qn,le=new ut,ge=new ut,xe=o();Q.matrixAutoUpdate=Q.matrixWorldAutoUpdate=!1;let Te=new Ce(0),Xe=c();function fe(){let me=xe,ze=C.uOrigin.value,bt=2*me.dot(ze),it=C.uCrop.value;oe.set(1-2*me.x*me.x,-2*me.x*me.y,-2*me.x*me.z,bt*me.x,-2*me.x*me.y,1-2*me.y*me.y,-2*me.y*me.z,bt*me.y,-2*me.x*me.z,-2*me.y*me.z,1-2*me.z*me.z,bt*me.z,0,0,0,1),C.uMirrorVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let Et=We.set(-3.3,Ue,1).project(t).x,je=We.set(3.3,Ue,1).project(t).x,Sn=We.set(0,Ue,-.9).project(t).y+.03,Kt=Math.min(-1.5,Sn-.5);it.set((Et+je)/2,(Kt+Sn)/2,(je-Et)/2,(Sn-Kt)/2),U.set(1/it.z,0,0,-it.x/it.z,0,-1/it.w,0,it.y/it.w,0,0,1,0,0,0,0,1),Q.projectionMatrix.multiplyMatrices(U,t.projectionMatrix).multiply(Le),Q.matrixWorld.multiplyMatrices(oe,t.matrixWorld).multiply(Le),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),te.setFromNormalAndCoplanarPoint(me,ze).applyMatrix4(Q.matrixWorldInverse),le.set(te.normal.x,te.normal.y,te.normal.z,te.constant-.012),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),ge.set(Math.sign(le.x),Math.sign(le.y),1,1).applyMatrix4(Q.projectionMatrixInverse),le.multiplyScalar(2/le.dot(ge));let Vt=Q.projectionMatrix.elements;Vt[2]=le.x,Vt[6]=le.y,Vt[10]=le.z+1,Vt[14]=le.w,Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert();let Qt=i.shadowMap.autoUpdate,at=i.getClearAlpha();i.getClearColor(Xe),i.shadowMap.autoUpdate=!1,i.setClearColor(Te,0),i.setRenderTarget(y),i.clear(),i.render(e,Q),i.setClearColor(Xe,at),i.shadowMap.autoUpdate=Qt}let Ue=-2.45,Ne=null,we=o();function nt(){xe.set(0,1,-ay).normalize();let me=C.uOrigin.value.set(0,Ue,0);if(C.uSea.value.set(1,0,0,0,xe.y,-xe.z,0,xe.z,xe.y),We.set(0,xe.z,-xe.y).multiplyScalar(1e4).add(t.position).project(t),C.uSkyline.value=We.y,C.uPixel.value=2*oy/i.getDrawingBufferSize(Dt).y,Ne??=e.getObjectByName("watch"),!Ne)return;we.set(0,-1,0).transformDirection(Ne.matrixWorld);let ze=Ne.localToWorld(We.set(0,0,-.45)),bt=(Ue-ze.y)/Math.min(we.y,-.2);C.uContact.value.set(ze.x+we.x*bt,ze.z+we.z*bt,1,.18)}let Dt=new Ie,Rn=-9,$i=1,Es=0;function yi(me,ze){let bt=i.getRenderTarget(),it=i.autoClear;i.autoClear=!1;let Et=t.aspect,je=Math.abs(yt-rt),Sn=!(je<=.004)||Et!==Ct,Kt=je<.02&&Et===Ct&&ze-Rn>2;Ct=Et;let Vt=cn||je>.1;if(Sn&&(rt=yt,Rn=ze),nt(),C.uTime.value=ze,C.uPresence.value=hn,Sn?(ye(Vt),Kt||(Zt=0,cn=Vt)):he&&(ae(X,X+3),X=3-X,he=!1),hn>.001){C.uWind.value.set(ze*.006+rt/24*112,ze*.002);let wn=Zt>3,en=Math.max(0,Zt-4),Gs=cy[Math.floor(en/4)%9],Zi=b.height/4,Qi=en%4*Zi;C.uWeave.value.set(Gs%3,Math.floor(Gs/3)),C.uSpread.value=wn?0:1,C.uSeed.value=wn?(Math.floor(en/36)*.61803+Gs/9)%1:Zt*.61803%1,b.scissorTest=m.scissorTest=wn,b.scissor.set(0,Qi,b.width,Zi),m.scissor.set(0,Qi*x,m.width,Zi*x),de.weave.blendAlpha=wn?Math.max(1/(3+Math.floor(en/36)),.12):cn?1:.6,cn=!1,Zt++,N(de.clouds,b),N(de.weave,m)}Oe(Ve,v,ze),Oe(Ke,f,ze),re.visible&&$i>0&&Es++%$i===0&&fe(),i.setRenderTarget(bt),i.autoClear=it;let Qt=Ae("sun")>-2?C.uSun.value:C.uMoon.value,at=Qt.y;We.set(Qt.x,xe.y*Qt.y-xe.z*Qt.z,xe.z*Qt.y+xe.y*Qt.z),Mt.ndc.copy(We.multiplyScalar(1e3).add(t.position)).project(t);let ci=Math.max(Math.abs(Mt.ndc.x),Math.abs(Mt.ndc.y));Mt.visible=hn*gi.smoothstep(at,-.012,.012)*(1-gi.smoothstep(ci,1,1.6))*(Ae("sun")>-2?1:Math.min(1,Ae("moonE")*3))}return i.setRenderTarget(null),i.autoClear=!0,await r(Object.values(de).map(me=>new st(P,me)),_,b,void 0,new Ui),{setHour(me){yt=(me%24+24)%24},setPresence(me){hn=me,q.visible=re.visible=me>.001},set mirrorEvery(me){$i=me},light:V,environment:Z.texture,cube:Z.texture,sun:Mt,get waterY(){return Ue},set waterY(me){Ue=me},beforeRender:yi}}var Zp="watch-tier",To="watch-live";var zh=matchMedia("(pointer: coarse)").matches,Yp=zh?2:3,Qp=i=>{try{return JSON.parse(localStorage.getItem(i))}catch{return null}},Ao=(i,e)=>{try{e?localStorage.setItem(i,JSON.stringify(e)):localStorage.removeItem(i)}catch{}},Hl=new URLSearchParams(location.search).get("tier"),Bh=Qp(Zp),Jp=Qp(To),fr=Hl!==null?Math.max(0,Math.min(3,+Hl||0)):Bh&&Date.now()-Bh.at<6048e5?Math.min(Yp,Bh.tier):Yp,em=()=>{fr=Math.max(0,fr-1),Ao(Zp,{tier:fr,at:Date.now()})},tm=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname),Ey=performance.now();function Hn(i,e=""){tm&&fetch("/note",{method:"POST",body:`${Math.round(performance.now()-Ey)} ms  tier ${fr}  ${i} ${typeof e=="string"?e:JSON.stringify(e)}`,keepalive:!0}).catch(()=>{})}tm&&(addEventListener("error",i=>Hn("ERROR",`${i.message} ${i.filename}:${i.lineno}`)),addEventListener("unhandledrejection",i=>Hn("REJECTED",String(i.reason?.stack||i.reason))));Hl===null&&zh&&Jp&&Date.now()-Jp<6e5&&(Hn("the last visit died"),em());Ao(To,null);var Gl=0,Ro=()=>{clearInterval(Gl),Gl=0,Ao(To,null)},Hh=()=>{Gl||!zh||!fr||(Ao(To,Date.now()),Gl=setInterval(()=>Ao(To,Date.now()),5e3))};Hh();addEventListener("pagehide",Ro);addEventListener("pageshow",Hh);document.addEventListener("visibilitychange",()=>document.hidden?Ro():Hh());var xi=fr,bi=fr<3,$p=!1;function Co(i){$p||($p=!0,Hn("FAILED",i),Ro(),Hl===null&&(em(),location.reload()))}var Ty=1/60,Ay="varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",nm="float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }",Ry=`
  uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThreshold; varying vec2 vUv;
  vec4 at(float x, float y, float w){
    vec3 c = min(max(texture2D(tSrc, vUv + uTexel * vec2(x, y)).rgb, 0.), 900.);
    float l = dot(c, vec3(.2126, .7152, .0722)); w /= 1. + .01 * l;
    return vec4(c * smoothstep(uThreshold * .5, uThreshold * 1.25 + 1e-4, l) * w, w);
  }
  void main(){
    vec4 s = at(0., 0., 4.) + at(-1., -1., 1.) + at(1., -1., 1.) + at(-1., 1., 1.) + at(1., 1., 1.);
    gl_FragColor = vec4(s.rgb / s.a, 1.);
  }`,Cy=`
  uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
  vec3 at(float x, float y){ return texture2D(tSrc, vUv + uTexel * vec2(x, y)).rgb; }
  void main(){
    vec3 a = at(-2., 2.), b = at(0., 2.), c = at(2., 2.), d = at(-2., 0.), e = at(0., 0.), f = at(2., 0.), g = at(-2., -2.), h = at(0., -2.), i = at(2., -2.);
    vec3 inner = at(-1., 1.) + at(1., 1.) + at(-1., -1.) + at(1., -1.);
    gl_FragColor = vec4(inner * .125 + e * .125 + (b + d + f + h) * .0625 + (a + c + g + i) * .03125, 1.);
  }`,Py=`
  uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uScale; varying vec2 vUv;
  vec3 at(float x, float y){ return texture2D(tSrc, vUv + uTexel * vec2(x, y)).rgb; }
  void main(){
    vec3 o = at(0., 0.) * 4. + (at(-1., 0.) + at(1., 0.) + at(0., -1.) + at(0., 1.)) * 2. + at(-1., -1.) + at(1., -1.) + at(-1., 1.) + at(1., 1.);
    gl_FragColor = vec4(o * uScale / 16., 1.);
  }`,Iy=`
  uniform sampler2D tSrc; uniform vec2 uTexel, uSun; uniform float uAspect; varying vec2 vUv;
  float cover(float x, float y){ return texture2D(tSrc, vUv + uTexel * vec2(x, y)).a; }
  void main(){
    vec2 d = vUv - uSun; d.x *= uAspect; float r2 = dot(d, d);
    float vis = 1. - clamp((cover(-1., -1.) + cover(1., -1.) + cover(-1., 1.) + cover(1., 1.)) * .25, 0., 1.);
    gl_FragColor = vec4(vis * (exp(-r2 * 220.) + .12 * exp(-r2 * 14.)), 0., 0., 1.);
  }`,Ly=`
  uniform sampler2D tSrc; uniform vec2 uSun; uniform float uStride, uDecay; varying vec2 vUv;
  ${nm}
  void main(){
    vec2 ray = (uSun - vUv) * uStride * (.95 / 64.); float j = uStride > 1. ? .5 : ign(gl_FragCoord.xy);
    float sum = 0., total = 0., w = 1.;
    for (int i = 0; i < 8; i++) { sum += texture2D(tSrc, vUv + ray * (float(i) + j - .5)).r * w; total += w; w *= uDecay; }
    gl_FragColor = vec4(sum / total, 0., 0., 1.);
  }`,Dy=`
  uniform sampler2D tDiffuse, tBloom, tShafts; uniform vec2 uRes, uVel, uCenter;
  uniform float uPixel, uRetro, uTime, uFlash, uFade, uSplit, uRatio, uZoom, uBloom;
  uniform vec3 uShaftColor, uLift, uGamma, uGain; uniform float uSaturation, uContrast, uVignette, uGrain; varying vec2 vUv;
  float bayer(vec2 p){ ivec2 q = ivec2(mod(p, 4.)); int m[16] = int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5); return (float(m[q.x + q.y * 4]) + .5) / 16. - .5; }
  float hash(vec2 p){ vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  ${nm}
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
  }`;function im({renderer:i,mobile:e}){let t=e?5:6,n=e?6:4,s={enabled:!0,strength:.055,radius:.5,threshold:2.2},r={enabled:!1,pos:new Ie(.5,.7),strength:.6,color:new Ce(16767400),decay:.965},a={enabled:!e,shift:new Ie,zoom:0,center:new Ie(.5,.5)},o={lift:new Ce(0,0,0),gamma:new Ce(1,1,1),gain:new Ce(1,1,1),saturation:1,contrast:1,vignette:.75,grain:.022},c=z=>new yn(4,4,{type:zn,depthBuffer:!1,...z}),l=c({depthBuffer:!0,samples:xi<2?2:4}),u=Array.from({length:t},()=>c(i.extensions.has("EXT_color_buffer_float")?{format:fo,type:ho}:{})),h=c({format:hr}),d=c({format:hr}),p=new Lt;p.setAttribute("position",new Tt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let g=new st(p);g.frustumCulled=!1;let S=new bs(-1,1,1,-1,0,1),x=(z,B,W)=>new jt({vertexShader:Ay,fragmentShader:z,uniforms:B,depthTest:!1,depthWrite:!1,...W}),m=()=>({tSrc:{value:null},uTexel:{value:new Ie}}),b=x(Ry,{...m(),uThreshold:{value:1}}),w=x(Cy,m()),M=x(Py,{...m(),uScale:{value:1}},{blending:cr,blendSrc:ys,blendDst:ys}),A=x(Iy,{tSrc:{value:l.texture},uTexel:{value:new Ie},uSun:{value:r.pos},uAspect:{value:1}}),v=x(Ly,{tSrc:{value:null},uSun:{value:r.pos},uStride:{value:1},uDecay:{value:1}}),f=Object.fromEntries(Object.entries({uPixel:1,uRetro:0,uTime:0,uFlash:0,uFade:1,uSplit:1}).map(([z,B])=>[z,{value:B}])),y={...f,tDiffuse:{value:l.texture},tBloom:{value:u[0].texture},tShafts:{value:null},uRes:{value:new Ie(4,4)},uRatio:{value:1},uBloom:{value:0},uShaftColor:{value:new Ce(0,0,0)},uVel:{value:new Ie},uZoom:{value:0},uCenter:{value:a.center},uLift:{value:o.lift},uGamma:{value:o.gamma},uGain:{value:o.gain},uSaturation:{value:1},uContrast:{value:1},uVignette:{value:.75},uGrain:{value:0}},C=x(Dy,y);function P(z,B){g.material=z,i.setRenderTarget(B),i.render(g,S)}function O(z,B,W){let L=z.uniforms;L.tSrc.value=B.texture,L.uTexel?.value.set(1/B.width,1/B.height),P(z,W)}function R(z,B,W){let L=Math.max(1,Math.floor(z*W)),F=Math.max(1,Math.floor(B*W));l.setSize(L,F),y.uRes.value.set(L,F),y.uRatio.value=W,u.forEach((de,q)=>de.setSize(Math.max(1,L>>q+1),Math.max(1,F>>q+1)));let j=Math.max(1,Math.round(L/n)),Z=Math.max(1,Math.round(F/n));h.setSize(j,Z),d.setSize(j,Z),A.uniforms.uTexel.value.set(1/L,1/F),A.uniforms.uAspect.value=L/F}function _(){b.uniforms.uThreshold.value=Math.max(0,s.threshold),O(b,l,u[0]);for(let W=1;W<t;W++)O(w,u[W-1],u[W]);let z=2*s.radius,B=1;M.uniforms.uScale.value=z,i.autoClear=!1;for(let W=t-2;W>=0;W--)O(M,u[W+1],u[W]),B=B*z+1;i.autoClear=!0,y.uBloom.value=s.strength*9/B}function N(z){P(A,h);let B=r.decay;v.uniforms.uStride.value=1,v.uniforms.uDecay.value=B,O(v,h,d),v.uniforms.uStride.value=8,v.uniforms.uDecay.value=B**8,O(v,d,h),y.tShafts.value=h.texture,y.uShaftColor.value.copy(r.color).multiplyScalar(r.strength*z)}function k(z,B,W){let L=Math.max(Math.abs(r.pos.x-.5),Math.abs(r.pos.y-.5)),F=r.enabled&&r.strength>0?1-gi.smoothstep(L,.45,.85):0,j=i.getClearAlpha();i.setClearAlpha(0),i.setRenderTarget(l),i.render(z,B),i.setClearAlpha(j),s.enabled&&s.strength>0?_():y.uBloom.value=0,F>0?N(F):y.uShaftColor.value.setRGB(0,0,0);let Z=!e&&a.enabled&&f.uPixel.value<=1.01&&W<.1?Ty/Math.max(W,1/240):0;y.uVel.value.copy(a.shift).multiplyScalar(Z),y.uZoom.value=a.zoom*Z,y.uSaturation.value=o.saturation,y.uContrast.value=o.contrast,y.uVignette.value=o.vignette,y.uGrain.value=o.grain,P(C,null)}return R(4,4,1),P(b,u[0]),P(w,u[1]),P(M,u[0]),P(A,h),P(v,d),P(C,null),i.setRenderTarget(null),{target:l,setSize:R,render:k,uniforms:f,bloom:s,shafts:r,motion:a,grade:o}}var Po=[[0,0,.008,.024,.96,.98,1.05,.89,.97,1.09,.76,1.22,.95,.034],[6,.026,.008,.022,1.02,.97,1,1.08,.97,.95,.9,1.08,.82,.028],[9,.008,.012,.018,1,1,1.02,.98,1,1.03,.8,1.18,.7,.022],[12,0,.018,.024,.95,1.01,1.02,.92,1.03,1.02,.84,1.25,.82,.024],[15,.012,.008,.008,1.01,1,.98,1.04,1,.95,.96,1.15,.75,.022],[17.5,.008,.006,.018,1.05,.98,.92,1.11,.99,.83,1.05,1.22,.86,.026],[19.5,.006,.008,.034,1.02,.96,1.02,1.07,.96,1.03,.94,1.16,.88,.03],[22,0,.004,.028,.95,.95,1.04,.9,.94,1.09,.85,1.2,.95,.032]],Io,Gh,sm=0,ii=i=>Io[i]+(Gh[i]-Io[i])*sm;function rm(i,e){let t=(i%24+24)%24,n=Po.length-1;for(;Po[n][0]>t;)n--;Io=Po[n],Gh=Po[(n+1)%Po.length];let s=(t-Io[0])/((Gh[0]||24)-Io[0]);return sm=s*s*(3-2*s),e.lift.setRGB(ii(1),ii(2),ii(3)),e.gamma.setRGB(ii(4),ii(5),ii(6)),e.gain.setRGB(ii(7),ii(8),ii(9)),e.saturation=ii(10),e.contrast=ii(11),e.vignette=ii(12),e.grain=ii(13),e}function am(i,{mobile:e}){let t=new Ol({canvas:i,antialias:!1,powerPreference:"high-performance"});if(!t.getContext().getExtension("EXT_color_buffer_float")&&!t.getContext().getExtension("EXT_color_buffer_half_float"))throw new Error("no float targets");i.addEventListener("webglcontextlost",v=>{v.preventDefault(),document.hidden?document.addEventListener("visibilitychange",()=>location.reload(),{once:!0}):Co("context lost")}),e&&(t.debug.onShaderError=(v,f,y,C)=>Co("shader "+(v.getShaderInfoLog(C)||v.getShaderInfoLog(y)||v.getProgramInfoLog(f)||"").slice(0,300))),t.toneMapping=oo,t.toneMappingExposure=.95,t.shadowMap.enabled=!0,t.shadowMap.type=e?ar:$u;let n=new Ui,s=new tn(26,1,.1,400),r=im({renderer:t,mobile:e});async function a(){return A.world=await Kp({renderer:t,scene:n,camera:s,mobile:e,breathe:o,warm:c}),n.environment=A.world.environment,A.world}let o=()=>new Promise(v=>document.hidden?setTimeout(v,30):requestAnimationFrame(()=>setTimeout(v,0)));async function c(v,f,y=null,C=()=>{},P=n){let O=new Set,R=[];for(let N of v)N.traverse(k=>{if(!k.material)return;let z=k.material.uuid+!!k.isInstancedMesh+k.receiveShadow;O.has(z)||(O.add(z),R.push(k))});let _=e?2:8;for(let N=0;N<R.length;N+=_){let k=t.getRenderTarget();t.setRenderTarget(y);let z=R.slice(N,N+_).map(B=>t.compileAsync(B,f,P));t.setRenderTarget(k),await Promise.all(z),C(Math.min(1,(N+_)/R.length)),await o()}}let l=new Fs,u=new Fs;l.castShadow=!0,l.shadow.mapSize.setScalar(xi<2?512:e?1024:2048),Object.assign(l.shadow.camera,{left:-3.2,right:3.2,top:3.2,bottom:-3.2,near:1,far:20}),l.shadow.bias=-4e-4,l.shadow.normalBias=.012,l.shadow.radius=5;let h=new rr(16764822,0,0,.27,1,0);n.add(l,u,h,h.target);let d=Math.min(window.devicePixelRatio||1,xi<2?1:e?1.6:2),p=e?Math.min(d,1.3):d;function g(){let v=window.innerWidth,f=window.innerHeight;t.setPixelRatio(p),t.setSize(v,f,!1),r.setSize(v,f,p)}g(),window.addEventListener("resize",g);let S=e?.8:.85,x=1/60,m=1/60,b=1.5,w=0;function M(v){if(v>.1||(x=Math.max(1/144,Math.min(x*1.0005,v>.004?Math.min(x,v*1.02):x)),m+=(v-m)*.05,b-=v,b>0))return;let f=Math.max(x,e?1/60:1/120);m>f*1.3&&p>S?(p=Math.max(S,p*.86),b=1.2,w=0,g()):e&&m>f*1.4&&A.thrift<3?(A.thrift++,b=2,w=0,Hn("thrift",String(A.thrift))):m<f*1.06&&p<d&&(w+=v,w>8&&(p=Math.min(d,p*1.1),w=-20,b=1.2,g()))}let A={renderer:t,scene:n,camera:s,world:null,openWorld:a,warm:c,breathe:o,post:r,key:l,rim:u,spot:h,resize:g,pace:M,thrift:xi<2?2:0,get fps(){return Math.round(1/m)},get ratio(){return p}};return A}var Ny=new Float64Array(1),Sw=new Int32Array(Ny.buffer);function Vh(i,e){if(e===dh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ca||e===_o){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ca)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function om(i){let e=new Map,t=new Map,n=i.clone();return cm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function cm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)cm(i.children[n],e.children[n],t)}var Vl=class extends Bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Jh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Wl(t,pt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wl(t,pt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ud(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=vs.extractUrlBase(e);a=vs.resolveURL(l,this.path)}else a=vs.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ea(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===fm){try{a[pt.KHR_BINARY_GLTF]=new hd(e)}catch(h){s&&s(h);return}r=JSON.parse(a[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new bd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case pt.KHR_MATERIALS_UNLIT:a[h]=new Kh;break;case pt.KHR_DRACO_MESH_COMPRESSION:a[h]=new dd(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:a[h]=new fd;break;case pt.KHR_MESH_QUANTIZATION:a[h]=new pd;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Fy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function nn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},jh=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ce(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Fn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Fs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new to(u),l.distance=h;break;case"spot":l=new rr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ji(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Kh=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Xt}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Fn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ht))}return Promise.all(s)}},Yh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Jh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ie(r,r)}return Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Zh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Qh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Fn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ht)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},td=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},nd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],Fn),Promise.all(s)}},id=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},sd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],Fn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ht)),Promise.all(s)}},rd=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},ad=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},od=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},cd=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},ld=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Wl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,d,s.mode,s.filter),p})})}else return null}},ud=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==vi.TRIANGLES&&l.mode!==vi.TRIANGLE_STRIP&&l.mode!==vi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,p=[];for(let g of h){let S=new Ze,x=new G,m=new Un,b=new G(1,1,1),w=new Zs(g.geometry,g.material,d);for(let A=0;A<d;A++)c.TRANSLATION&&x.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,A),c.SCALE&&b.fromBufferAttribute(c.SCALE,A),w.setMatrixAt(A,S.compose(x,m,b));let M=null;for(let A in c)if(A==="_COLOR_0"){let v=c[A];w.instanceColor=new Ti(v.array,v.itemSize,v.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(M===null){let f=w.geometry;M=new Lt,M.name=f.name;for(let y in f.attributes)M.setAttribute(y,f.attributes[y]);for(let y in f.morphAttributes)M.morphAttributes[y]=f.morphAttributes[y];f.index!==null&&M.setIndex(f.index),M.morphTargetsRelative=f.morphTargetsRelative;for(let y of f.groups)M.addGroup(y.start,y.count,y.materialIndex);f.boundingBox!==null&&(M.boundingBox=f.boundingBox.clone()),f.boundingSphere!==null&&(M.boundingSphere=f.boundingSphere.clone()),M.drawRange.start=f.drawRange.start,M.drawRange.count=f.drawRange.count,M.userData=Object.assign({},f.userData),w.geometry=M}let v=c[A];M.setAttribute(A,new Ti(v.array,v.itemSize,v.normalized))}sn.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),p.push(w)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},fm="glTF",Lo=12,lm={JSON:1313821514,BIN:5130562},hd=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Lo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Lo,r=new DataView(e,Lo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===lm.JSON){let l=new Uint8Array(e,Lo+a,o);this.content=n.decode(l)}else if(c===lm.BIN){let l=Lo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},dd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=gd[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=gd[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],p=ma[d.componentType];l[h]=p.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(p){for(let g in p.attributes){let S=p.attributes[g],x=c[g];x!==void 0&&(S.normalized=x)}h(p)},o,l,Fn,d)})})}},fd=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},pd=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},ql=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(n-t)/u,d=h*h,p=d*h,g=e*l,S=g-l,x=-2*p+3*d,m=p-d,b=1-x,w=m-d+h;for(let M=0;M!==o;M++){let A=a[S+M+o],v=a[S+M+c]*u,f=a[g+M+o],y=a[g+M]*u;r[M]=b*A+w*v+x*f+m*y}return r}},Uy=new Un,md=class extends ql{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Uy.fromArray(r).normalize().toArray(r),r}},vi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ma={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},um={9728:Ft,9729:qt,9984:aa,9985:Kc,9986:uo,9987:Xn},hm={33071:hi,33648:Br,10497:_n},Wh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Oy={CUBICSPLINE:void 0,LINEAR:Js,STEP:Ys},qh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ky(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new kn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zi})),i.DefaultMaterial}function pr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function By(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function zy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Hy(i){let e,t=i.extensions&&i.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xh(t.attributes):e=i.indices+":"+Xh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Xh(i.targets[n]);return e}function Xh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function xd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Gy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Vy=new Ze,bd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Fy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new nr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new io(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ea(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return pr(r,o,s),ji(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(vs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Wh[s.type],o=ma[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Tt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Wh[s.type],l=ma[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,S,x;if(p&&p!==h){let m=Math.floor(d/p),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,w=t.cache.get(b);w||(S=new l(o,m*p,s.count*p/u),w=new Kr(S,p/u),t.cache.add(b,w)),x=new Yr(w,c,d%p/u,g)}else o===null?S=new l(s.count*c):S=new l(o,d,s.count*c),x=new Tt(S,c,g);if(s.sparse!==void 0){let m=Wh.SCALAR,b=ma[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,A=new b(a[1],w,s.sparse.count*m),v=new l(a[2],M,s.sparse.count*c);o!==null&&(x=new Tt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let f=0,y=A.length;f<y;f++){let C=A[f];if(x.setX(C,v[f*c]),c>=2&&x.setY(C,v[f*c+1]),c>=3&&x.setZ(C,v[f*c+2]),c>=4&&x.setW(C,v[f*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=g}return x})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=um[d.magFilter]||qt,u.minFilter=um[d.minFilter]||Xn,u.wrapS=hm[d.wrapS]||_n,u.wrapT=hm[d.wrapT]||_n,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ft&&u.minFilter!==qt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(p,g){t.parse(d,p,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let p=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(d){return new Promise(function(p,g){let S=p;t.isImageBitmapLoader===!0&&(S=function(x){let m=new pn(x);m.needsUpdate=!0,p(m)}),t.load(vs.resolveURL(d,r.path),S,void 0,g)})})}let h=u.then(function(d){return l===!0&&o.revokeObjectURL(c),ji(d,a),d.userData.mimeType=a.mimeType||Gy(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Qr,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Zr,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return kn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[pt.KHR_MATERIALS_UNLIT]){let h=s[pt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Fn),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Ht)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=rn);let u=r.alphaMode||qh.OPAQUE;if(u===qh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===qh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Xt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ie(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Xt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Xt){let h=r.emissiveFactor;o.emissive=new Ce().setRGB(h[0],h[1],h[2],Fn)}return r.emissiveTexture!==void 0&&a!==Xt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ht)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),ji(h,r),t.associations.set(h,{materials:e}),r.extensions&&pr(s,h,r),h})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return dm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=Hy(l),h=s[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=dm(new Lt,l,t),l.mode===vi.TRIANGLE_STRIP?d=d.then(p=>Vh(p,_o)):l.mode===vi.TRIANGLE_FAN&&(d=d.then(p=>Vh(p,ca))),s[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?ky(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,g=u.length;p<g;p++){let S=u[p],x=a[p],m,b=l[p];if(x.mode===vi.TRIANGLES||x.mode===vi.TRIANGLE_STRIP||x.mode===vi.TRIANGLE_FAN||x.mode===void 0){let w=r.isSkinnedMesh===!0,M=S.hasAttribute("skinIndex")&&S.hasAttribute("skinWeight");w&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=w&&M?new Ha(S,b):new st(S,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(x.mode===vi.LINES)m=new Va(S,b);else if(x.mode===vi.LINE_STRIP)m=new Qs(S,b);else if(x.mode===vi.LINE_LOOP)m=new Wa(S,b);else if(x.mode===vi.POINTS)m=new er(S,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(m.geometry.morphAttributes).length>0&&zy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ji(m,r),x.extensions&&pr(s,m,x),t.assignFinalMaterial(m),h.push(m)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&pr(s,h[0],r),h[0];let d=new En;r.extensions&&pr(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(gi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new bs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let d=new Ze;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ga(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let p=s.channels[h],g=s.samplers[p.sampler],S=p.target,x=S.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;S.node!==void 0&&(a.push(this.getDependency("node",x)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",b)),l.push(g),u.push(S))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],p=h[1],g=h[2],S=h[3],x=h[4],m=[];for(let w=0,M=d.length;w<M;w++){let A=d[w],v=p[w],f=g[w],y=S[w],C=x[w];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let P=n._createAnimationTracks(A,v,f,y,C);if(P)for(let O=0;O<P.length;O++)m.push(P[O])}let b=new Qa(r,void 0,m);return ji(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Vy)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,g=h[0];u.pivot=new G().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Jr:l.length>1?u=new En:l.length===1?u=l[0]:u=new sn,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),ji(u,r),r.extensions&&pr(n,u,r),r.matrix!==void 0){let h=new Ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new En;n.name&&(r.name=s.createUniqueName(n.name)),ji(r,n),n.extensions&&pr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?r.add(om(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,p]of s.associations)(d instanceof Ln||d instanceof pn)&&h.set(d,p);return u.traverse(d=>{let p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}ks[r.path]===ks.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(ks[r.path]){case ks.weights:u=ms;break;case ks.rotation:u=gs;break;case ks.translation:case ks.scale:u=Ns;break;default:n.itemSize===1?u=ms:u=Ns;break}let h=s.interpolation!==void 0?Oy[s.interpolation]:Js,d=this._getArrayFromAccessor(n);for(let p=0,g=c.length;p<g;p++){let S=new u(c[p]+"."+ks[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(S),a.push(S)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof gs?md:ql;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Wy(i,e,t){let n=e.attributes,s=new ti;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new G(c[0],c[1],c[2]),new G(l[0],l[1],l[2])),o.normalized){let u=xd(ma[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new G,c=new G;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let S=xd(ma[d.componentType]);c.multiplyScalar(S)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Vn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function dm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=gd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ft.workingColorSpace!==Fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),ji(i,e),Wy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?By(i,e.targets,t):i})}var pm=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),w=0;w<m.length;++w){var M=m.charCodeAt(w);b[w]=M>96?M-97:M>64?M-39:M+4}for(var A=0,w=0;w<m.length;++w)b[A++]=b[w]<60?n[b[w]]:(b[w]-60)*64+b[++w];return b.buffer.slice(0,A)}function c(m,b,w,M,A,v,f){var y=m.exports.sbrk,C=M+3&-4,P=y(C*A),O=y(v.length),R=new Uint8Array(m.exports.memory.buffer);R.set(v,O);var _=b(P,M,A,O,v.length);if(_==0&&f&&f(P,C,A),w.set(R.subarray(P,P+M*A)),y(P-y(0)),_!=0)throw new Error("Malformed buffer data: "+_)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function p(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(w){var M=w.data;b.pending-=M.count,b.requests[M.id][M.action](M.value),delete b.requests[M.id]},b}function g(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+x.name+";"+c.toString()+x.toString(),w=new Blob([b],{type:"text/javascript"}),M=URL.createObjectURL(w),A=h.length;A<m;++A)h[A]=p(M);for(var A=m;A<h.length;++A)h[A].object.postMessage({});h.length=m,URL.revokeObjectURL(M)}function S(m,b,w,M,A){for(var v=h[0],f=1;f<h.length;++f)h[f].pending<v.pending&&(v=h[f]);return new Promise(function(y,C){var P=new Uint8Array(w),O=++d;v.pending+=m,v.requests[O]={resolve:y,reject:C},v.object.postMessage({id:O,count:m,size:b,source:P,mode:M,filter:A},[P.buffer])})}function x(m){var b=m.data;self.ready.then(function(w){if(!b.id)return self.close();try{var M=new Uint8Array(b.count*b.size);c(w,w.exports[b.mode],M,b.count,b.size,b.source,w.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:M},[M.buffer])}catch(A){self.postMessage({id:b.id,count:b.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,b,w,M,A){c(r,r.exports.meshopt_decodeVertexBuffer,m,b,w,M,r.exports[l[A]])},decodeIndexBuffer:function(m,b,w,M){c(r,r.exports.meshopt_decodeIndexBuffer,m,b,w,M)},decodeIndexSequence:function(m,b,w,M){c(r,r.exports.meshopt_decodeIndexSequence,m,b,w,M)},decodeGltfBuffer:function(m,b,w,M,A,v){c(r,r.exports[u[A]],m,b,w,M,r.exports[l[v]])},decodeGltfBufferAsync:function(m,b,w,M,A){return h.length>0?S(m,b,w,u[M],l[A]):a.then(function(){var v=new Uint8Array(m*b);return c(r,r.exports[u[M]],v,m,b,w,r.exports[l[A]]),v})}}})();var Mn={uTime:{value:0},uLume:{value:0},uBrush:{value:1},uLamp:{value:1},uPick:{value:0},uWater:{value:0},uPip:{value:0},uClosed:{value:1},uSeat:{value:0},uHands:{value:new ut},uCount:{value:new Ie},uDay:{value:0}},qy=`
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
`,xm=/float depth = textureLod\( shadowMap, shadowCoord\.xy, 0\.0 \)\.r;[\s\S]*?#endif/,yd=ct;if(!xm.test(yd.shadowmap_pars_fragment))throw new Error("three has a new shadow shader: update HARD in materials.js");yd.shadowmap_pars_fragment=qy+yd.shadowmap_pars_fragment.replace(xm,"shadow = softShadow( shadowMap, shadowCoord.xyz, shadowMapSize.x, shadowRadius );").replaceAll("return mix( 1.0, shadow, shadowIntensity );","return keyLit = mix( 1.0, shadow, shadowIntensity );");function bm(i,e){let t=i.shadow,n=t.camera;n.right!==e&&(n.left=n.bottom=-e,n.right=n.top=e,n.updateProjectionMatrix(),t.radius=.25*(n.far-n.near)/(2*e),t.bias=-.0015/(n.far-n.near),t.normalBias=.002)}var Xy=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float soft(float width){ return 1. - smoothstep(.3, 1., width); } // 1 while a detail is wider than a pixel`,jy=`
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
  #endif`;function an(i,{uniforms:e={},vertex:t="",vertexPars:n="",pars:s="",color:r="",rough:a="",normal:o="",emissive:c="",physical:l="",light:u=""},h){return i.isMeshPhysicalMaterial||(l=""),i.onBeforeCompile=d=>{Object.assign(d.uniforms,Mn,e),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ao;
varying vec3 vObj;
varying vec2 vAo;
`+n).replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position; vAo = ao.xy;
`+t),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vObj;
varying vec2 vAo;
uniform mat3 normalMatrix;
uniform vec4 uHands;
uniform vec2 uCount;
uniform float uDay,uTime,uLume,uBrush,uLamp,uPick,uWater,uPip,uClosed,uSeat;
${Xy}
#define toView(v) (normalMatrix * (v))
#define toPart(v) ((v) * normalMatrix)
${s}`).replace("#include <color_fragment>",`#include <color_fragment>
float cover = 1.;
${r}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
${a}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${o}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${c}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${l}`).replace("#include <aomap_fragment>",`${u}
${jy}`)},i.customProgramCacheKey=()=>h,i}var on=({rich:i,...e})=>{if(xi>2||i&&xi>1)return new Tn(e);let{anisotropy:t,clearcoat:n,clearcoatRoughness:s,specularIntensity:r,...a}=e;return new kn(a)},vd=i=>({rough:`
    ${i==="circular"?"vec2 bq = vec2(length(vObj.xy) * 150., abs(atan(vObj.y, vObj.x)) * 5.);":"vec2 bq = vec2((vObj.x + vObj.z * .73) * 130., vObj.y * 2.2);"}
    float bf = 1. - smoothstep(.35, 1.1, fwidth(bq.x));
    float bn = (vnoise(bq) * .6 + vnoise(bq * vec2(2.7, 1.6)) * .4 - .5) * bf * uBrush;
    roughnessFactor = clamp(roughnessFactor + bn * .24, .05, 1.);`,normal:`
    vec3 bdir = ${i==="circular"?"vec3(normalize(vObj.xy + 1e-5), 0.)":"vec3(1., 0., .3)"};
    normal = normalize(normal + toView(bdir) * bn * .085);`}),jl=(i,e)=>({rough:`
    vec2 wq = vec2(dot(vObj, vec3(.83, .42, .90)), dot(vObj, vec3(-.39, .87, 1.10))); float wf = soft(length(fwidth(wq)) * 300.);
    float wm = vnoise(wq * 2.7 + 7.), wn = vnoise(wq * 8.1 + wm * 2.);
    float hair = 0.;
    if (wf > 0.) {
      vec2 w1 = vec2(dot(wq, vec2(.91, .41)), dot(wq, vec2(-.41, .91))), w2 = vec2(dot(wq, vec2(.33, -.94)), dot(wq, vec2(.94, .33)));
      hair = smoothstep(.90, .99, vnoise(w1 * vec2(2.3, 390.))) * smoothstep(.35, .7, wn) + smoothstep(.92, .99, vnoise(w2 * vec2(3.1, 330.))) * smoothstep(.5, .8, wm);
    }
    hair *= wf * uBrush;
    roughnessFactor += hair * ${i} + smoothstep(.42, .85, wm * .6 + wn * .4) * ${e};`,normal:"normal = normalize(normal + toView(vec3(wm - .5, wn - .5, .5 - wm)) * .010 + toView(vec3(.4, .9, .2)) * hair * .03);"}),mm=`
  float under(vec2 p, float a, float from, float to, float w, float h){
    vec2 d = vec2(-sin(a), cos(a)); float x = length(p - d * clamp(dot(p, d), from, to));
    return (1. - smoothstep(w * .4, w + h * 1.7, x)) * w / (w + h * .8); }
  float handCover(vec2 p, float drop){
    float r = length(p);
    return (1. - .70 * under(p, uHands.x, 0., .72, .075, .050 + drop)) * (1. - .70 * under(p, uHands.y, 0., 1.18, .060, .082 + drop))
      * (1. - .60 * under(p, uHands.z, -.36, 1.38, .012, .115 + drop))
      * (1. - .55 * (1. - smoothstep(.09, .17, r))); }`,gm=`uniform sampler2D uPrint;
  // Pad printing leaves a film of paint with a thickness: it has an edge, and it throws a hair of shadow.
  float printEdge(vec4 ink, vec2 p, vec3 L, out vec2 tilt){
    tilt = -vec2(dFdx(ink.a), dFdy(ink.a)) * soft(fwidth(p.x) * 240.);
    return texture2D(uPrint, (p + L.xy / max(L.z, .3) * .0032) / 3. + .5).a * (1. - ink.a) * soft(fwidth(p.x) * 220.); }`,Xl=`
  #if NUM_DIR_LIGHTS > 0
    vec3 keyDir = toPart(directionalLights[0].direction);
  #else
    vec3 keyDir = vec3(0., 0., 1.);
  #endif
  vec3 eyeDir = toPart(normalize(vViewPosition));`,_d=`
  float opening(vec2 p){
    float c = cos(uDay), s = sin(uDay); p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
    float d = min(.274 - length(p), length(vec2(abs(p.x) - .170, p.y + .020)) - .096);
    return mix(.16, 1., smoothstep(-.012, .050, abs(p.x) < .074 ? min(d, p.y + .078) : d)); }`;function vm({dialTex:i,bezelTex:e,backTex:t,wallTex:n}){let s={};s.steel_polished=an(on({color:14277600,metalness:1,roughness:.055}),jl(".30",".075"),"polished"),s.steel_linear=an(on({color:12172224,metalness:1,roughness:.3,anisotropy:.75}),vd("linear"),"linear"),s.steel_circular=an(on({color:12172224,metalness:1,roughness:.3,anisotropy:.7}),vd("circular"),"circular"),s.white_gold=an(on({color:15263980,metalness:1,roughness:.09}),jl(".16",".05"),"gold"),s.hand=an(on({color:14474722,metalness:1,roughness:.09}),{rough:`vec3 on = toPart(normalize(vNormal)); float face = smoothstep(.93, .985, on.z), hs = vObj.x * 420.;
      float hn = vnoise(vec2(hs, vObj.y * 9.)) * soft(fwidth(hs) * .8); roughnessFactor = mix(.09, .34 + .16 * hn, face);`,normal:"normal = normalize(normal + toView(vec3(1., 0., 0.)) * (hn - .5) * .10 * face);"},"hand"),s.dial=an(on({rich:1,color:998524,metalness:.92,roughness:.3,clearcoat:.42,clearcoatRoughness:.05,anisotropy:.62}),{uniforms:{uPrint:{value:i}},pars:`${gm}
${mm}
      const float CUT = .0038; // depth of the laser cut
      vec2 waveField(vec2 p){
        float wob = .62 * sin(p.x * 5.4 + .5 * sin(p.y * 1.7) + uTime * 1.4 * uWater) + .16 * sin(p.x * 11.3 - uTime * uWater);
        return vec2(p.y * 7.6 + wob, .62 * 5.4 * cos(p.x * 5.4 + uTime * 1.4 * uWater));
      }
      float slot(float x, float a){ x = fract(x); return smoothstep(.30 - a, .30 + a, x) * (1. - smoothstep(.72 - a, .72 + a, x)); }`,color:`${Xl}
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
      normal = normalize(normal + toView(vec3(wg * wk + tang * rays * .13 * (1. - ink.a) * (1. - groove), 0.)) + vec3(inkTilt * .8, 0.));`,emissive:"totalEmissiveRadiance += mix(vec3(.75, .06, .03), vec3(.07, .50, .86), smoothstep(.2, .7, ink.b / max(ink.r, .01))) * ink.a * uLume * .42;",physical:"material.clearcoat *= 1. - ink.a * .7; material.anisotropy *= 1. - max(ink.a, groove); material.alphaT = mix(pow2(material.roughness), 1., pow2(material.anisotropy));"},"dial"),s.dial.shadowSide=rn,s.subdial=an(on({rich:1,color:731736,metalness:1,roughness:.24,clearcoat:.25,clearcoatRoughness:.06,anisotropy:.72}),{uniforms:{uPrint:{value:i}},pars:`${gm}
${mm}`,color:`${Xl}
      bool six = abs(vObj.x) < .40 && vObj.y < -.30; vec2 sc = six ? vec2(0., -.745) : vec2(sign(vObj.x) * .745, 0.), sq = vObj.xy - sc; float sr = length(sq);
      float az = sr / .0062, azf = soft(fwidth(az) * .8), azs = fract(az) - .5;
      vec4 ink = texture2D(uPrint, vObj.xy / 3. + .5); vec2 inkTilt; float inkShade = printEdge(ink, vObj.xy, keyDir, inkTilt);
      diffuseColor.rgb *= mix(1., .45, smoothstep(.24, .39, sr)) * (1. - .45 * azf * smoothstep(.30, .5, abs(azs))) * (1. - .6 * inkShade);
      // The counters have a silver ring with dark numerals, like a chronograph.
      float band = six ? 0. : smoothstep(.205, .205 + fwidth(sr) + .001, sr), groove2 = six ? 0. : 1. - smoothstep(.002, .005 + fwidth(sr), abs(sr - .205));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.70, .72, .75) * (1. - .16 * azf * smoothstep(.30, .5, abs(azs))) * (1. - .5 * inkShade), band) * (1. - .6 * groove2);
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(ink.rgb / max(ink.a, .001) * .90, vec3(.006, .012, .035), band), ink.a);
      cover = handCover(vObj.xy, .04) * (1. - .4 * inkShade);
      if (!six) cover *= (1. - .75 * under(sq, vObj.x > 0. ? uCount.x : uCount.y, -.08, .29, .020, .016)) * (1. - .7 * (1. - smoothstep(.030, .075, sr)));`,rough:"roughnessFactor = mix(roughnessFactor, .42, ink.a); metalnessFactor *= 1. - ink.a;",normal:"normal = normalize(normal + toView(vec3(sq / max(sr, .001) * azs * .75 * azf * (1. - ink.a), 0.)) + vec3(inkTilt * .8, 0.));",emissive:"totalEmissiveRadiance += vec3(.07, .50, .86) * ink.a * uLume * .46;",physical:"material.clearcoat *= 1. - ink.a * .7; material.anisotropy *= (1. - ink.a) * mix(1., .55, azf); material.alphaT = mix(pow2(material.roughness), 1., pow2(material.anisotropy));"},"subdial"),s.subdial.shadowSide=rn;let r=[[-.215,-.075,.013],[-.15,-.05,.008],[-.105,-.235,.012],[-.235,-.16,.009],[.11,-.055,.01],[.18,-.09,.014],[.235,-.175,.008],[.13,-.24,.01],[.055,-.262,.008],[-.045,-.06,.007],[.262,-.06,.007],[-.165,-.215,.007]];s.sky=an(on({color:16777215,metalness:1,roughness:.2,clearcoat:1,clearcoatRoughness:.03}),{uniforms:{uStars:{value:r.map(o=>new G(...o))}},pars:`${_d}
uniform vec3 uStars[${r.length}];`,color:`${Xl}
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
      normal = normalize(normal + toView(vec3(dt * cos(da * 36. + sin(dl * 95.) * .9) * .10 + dd * cos(dl * 95.) * .03, 0.)) * dayside * turnF);`,emissive:"totalEmissiveRadiance += vec3(.14, .85, .64) * star * uLume * .8;"},"sky"),s.gold=an(on({color:16760929,metalness:1,roughness:.17}),{pars:_d,color:"cover = opening(vObj.xy);",rough:`vec2 gq = vObj.xy - vec2(0., .164); float gr = length(gq), ga = atan(gq.y, gq.x), gface = 1. - smoothstep(.043, .046, gr), gf = soft(fwidth(gr) * 160.);
      float g1 = ga * 18. + gr * 150., g2 = ga * 18. - gr * 150.; roughnessFactor += (.10 * abs(sin(g1 * .5)) * gface + .08) * gf;`,normal:`vec2 gd = gq / max(gr, .001), gt = vec2(-gd.y, gd.x);
      normal = normalize(normal + toView(vec3((gd + gt) * cos(g1) + (gt - gd) * cos(g2), 0.)) * .13 * gface * gf * smoothstep(.003, .012, gr));`},"sungold"),s.moon=an(on({color:15659252,metalness:1,roughness:.12}),{pars:_d,color:"cover = opening(vObj.xy);",rough:`vec2 mq = (vObj.xy + vec2(0., .164)) / .072; float mf = soft(fwidth(mq.x) * 5.);
      float sea = smoothstep(.46, .66, vnoise(mq * 1.9 + 4.3) * .65 + vnoise(mq * 4.7 + 1.7) * .35);
      vec2 mt = vec2(0.); for (int i = 0; i < 7; i++) { float fi = float(i); vec2 c = vec2(h21(vec2(fi, 2.)), h21(vec2(fi, 5.))) * 1.5 - .75; float s = .07 + .13 * h21(vec2(fi, 9.)); vec2 o = mq - c; float l = length(o) / s; mt += o / max(length(o), .01) * (smoothstep(.55, .85, l) - smoothstep(.85, 1.25, l) * 1.) * step(l, 1.25); }
      roughnessFactor += .20 * sea; diffuseColor.rgb *= 1. - .34 * sea;`,normal:"normal = normalize(normal + toView(vec3(mt, 0.)) * .10 * mf);",emissive:"totalEmissiveRadiance += vec3(.12, .80, .60) * uLume * .42 * (1. - .5 * sea);"},"moon"),s.wall=an(on({color:12172224,metalness:1,roughness:.26,anisotropy:.7}),{uniforms:{uPrint:{value:n}},pars:"uniform sampler2D uPrint;",color:`float wa = atan(vObj.x, vObj.y) * 1.2732395; vec2 wu = vec2(wa, (vObj.z - .078) / .147); vec2 wx = vec2(dFdx(vObj.x) * vObj.y - dFdx(vObj.y) * vObj.x, dFdy(vObj.x) * vObj.y - dFdy(vObj.y) * vObj.x) / dot(vObj.xy, vObj.xy) * 1.2732395;
      float cutIn = step(0., wu.y) * step(wu.y, 1.) * textureGrad(uPrint, wu, vec2(wx.x, dFdx(wu.y)), vec2(wx.y, dFdy(wu.y))).r; diffuseColor.rgb *= mix(1., .16, cutIn);`,rough:"roughnessFactor = mix(roughnessFactor, .55, cutIn);",normal:"normal = normalize(normal + vec3(dFdx(cutIn), dFdy(cutIn), 0.) * .5);"},"wall"),s.bezel_insert=an(on({rich:1,color:199198,metalness:0,roughness:.3,specularIntensity:.3,clearcoat:1,clearcoatRoughness:.03}),{uniforms:{uPrint:{value:e}},pars:"uniform sampler2D uPrint;",color:`
      float bk = texture2D(uPrint, vObj.xy / 3.9 + .5).r;
      // The floor of each letter lies deeper, so one wall is in the shade and the other wall takes the light.
      ${Xl} vec2 dip = vObj.xy - (eyeDir.xy / max(eyeDir.z, .35)) * .010; float deep = bk * texture2D(uPrint, dip / 3.9 + .5).r;
      float lit = texture2D(uPrint, (dip + keyDir.xy / max(keyDir.z, .35) * .012) / 3.9 + .5).r, grain = vnoise(vObj.xy * 210.) * soft(fwidth(vObj.x) * 210.);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16, .17, .20), bk); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .73, .71) * (.92 + .16 * grain) * mix(.42, 1., lit), deep);`,rough:"roughnessFactor = mix(roughnessFactor, .42, bk);",normal:"normal = normalize(normal + vec3(dFdx(bk), dFdy(bk), 0.) * .35);",emissive:`
      float top = smoothstep(.965, .985, dot(normalize(vObj.xy), vec2(sin(uPick), cos(uPick))));
      totalEmissiveRadiance += bk * (vec3(.05, .46, .74) * uLume * .72 + vec3(1., .93, .78) * top * .55 * uLamp);`,physical:"material.clearcoat *= 1. - bk * .6;"},"bezel");let a=(o="",c=".07, .50, .86")=>({rough:`vec3 on = toPart(normalize(vNormal)); float thin = 1. - smoothstep(.55, .99, on.z), lf = soft(fwidth(vObj.x) * 260.), lg = (vnoise(vObj.xy * 260.) * .6 + vnoise(vObj.xy * 90. + 5.) * .4 - .5) * lf;
      diffuseColor.rgb *= (1. + lg * .22) * (1. - .6 * uLume); roughnessFactor += lg * .3;`,normal:"normal = normalize(normal + toView(vec3(vnoise(vObj.xy * 230. + 3.) - .5, vnoise(vObj.xy * 230. + 19.) - .5, 0.)) * .22 * lf);",emissive:`totalEmissiveRadiance += vec3(${c}) * uLume * .98 * (1. - .42 * thin + lg * .35)${o};`,light:`
      #if NUM_DIR_LIGHTS > 0
        float wn = dot(normal, directionalLights[0].direction);
        reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * RECIPROCAL_PI * (saturate((wn + .7) / 1.7) - saturate(wn)) * .55 * vec3(.92, 1., .78);
      #endif
      reflectedLight.indirectDiffuse *= 1. + thin * vec3(.55, .75, .35);`});if(s.lume=an(on({color:13028536,metalness:0,roughness:.55,clearcoat:.5,clearcoatRoughness:.3}),a(),"lume"),s.lume_hand=an(on({color:13028536,metalness:0,roughness:.55,clearcoat:.5,clearcoatRoughness:.3}),a("",".08, .84, .46"),"lumehand"),s.pip=an(on({color:11845030,metalness:0,roughness:.4,clearcoat:1}),a(" + vec3(9., .25, .08) * uPip",".08, .84, .46"),"pip"),s.red=an(on({color:12849672,metalness:0,roughness:.32,clearcoat:1,clearcoatRoughness:.08}),{},"bare"),s.blued=an(on({color:1192096,metalness:1,roughness:.16}),{},"bare"),s.gasket=an(on({color:328965,roughness:.8}),{},"bare"),s.back_ring=an(on({color:12172224,metalness:1,roughness:.3,anisotropy:.6}),{...vd("circular"),uniforms:{uPrint:{value:t}},pars:"uniform sampler2D uPrint;",color:"float bk = texture2D(uPrint, vec2(-vObj.x, vObj.y) / 3.5 + .5).r * step(vObj.z, -.5); diffuseColor.rgb *= mix(1., .10, bk);"},"backring"),xi>2)for(let o of[s.dial,s.subdial,s.sky])o.defines.DIAL="";return s}function _m(i){return new jt({transparent:!0,depthWrite:!1,blending:or,uniforms:{uEnv:{value:i},uRot:{value:new tt},uGain:{value:1}},vertexShader:"varying vec3 vN, vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform samplerCube uEnv; uniform mat3 uRot; uniform float uGain; varying vec3 vN, vW;
      void main(){
        vec3 v = normalize(vW - cameraPosition), n = normalize(vN); if (dot(n, v) > 0.) n = -n;
        vec3 r = uRot * reflect(v, n); r.x *= -1.;
        float f = .0035 + .85 * pow(1. - abs(dot(n, v)), 5.);
        vec3 c = textureLod(uEnv, r, 0.).rgb;
        // The anti-reflective coating leaves a violet cast.
        gl_FragColor = vec4(c * f * mix(vec3(.55, .70, 1.30), vec3(1.), smoothstep(.01, .2, f)) * uGain, 1.);
      }`})}var ga=(i,e=i)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},_i=Math.PI*2;function Ss(i,{srgb:e=!0,aniso:t=16}={}){let n=new Oi(i);return n.colorSpace=e?Ht:ni,n.anisotropy=t,n.generateMipmaps=!0,n.minFilter=Xn,n}function mr(i,e,t,n,s,{spacing:r=.1,weight:a=600,family:o="Jost",flip:c=!1}={}){i.font=`${a} ${s}px ${o}`,i.textAlign="center",i.textBaseline="middle";let l=[...e].map(d=>i.measureText(d).width+s*r),u=l.reduce((d,p)=>d+p,0)-s*r,h=-u/2;return[...e].forEach((d,p)=>{let g=l[p]-s*r,S=(h+g/2)/t;h+=l[p],i.save(),i.rotate(c?n-S:n+S),i.translate(0,-t),c&&i.rotate(Math.PI),i.fillText(d,0,s*.04),i.restore()}),u/2/t}function ym(i,e,t,n,s,r,a){i.font=a,i.textAlign="left",i.textBaseline="middle";let o=[...e].reduce((l,u)=>l+i.measureText(u).width+s*r,-s*r),c=t-o/2;for(let l of e)i.fillText(l,c,n),c+=i.measureText(l).width+s*r}var Ky=1.5;function Mm(i){let e=ga(i),t=e.getContext("2d"),n=i/(2*Ky);t.translate(i/2,i/2);let s="#f1efe6",r="#e2331f";t.fillStyle=s;for(let l=0;l<300;l++){let u=l%25===0,h=l%5===0;t.save(),t.rotate(l/300*_i);let d=(u?.016:h?.0085:.004)*n,p=(u?.075:h?.06:.032)*n;t.globalAlpha=h?1:.6,t.fillRect(-d/2,-1.485*n,d,p),t.restore()}t.globalAlpha=1,t.fillStyle=r,t.font=`italic 500 ${.112*n}px "Bodoni Moda"`,t.textAlign="center",t.fillText("Jack of all trades",0,-.715*n),t.fillStyle=s,ym(t,"PROFESSIONAL",0,-.607*n,.05*n,.22,`500 ${.05*n}px Jost`);for(let[l,u]of[["INDIA",.118],["MADE",-.118]])mr(t,l,1.385*n,Math.PI+u,.046*n,{flip:!0,spacing:.14,weight:500});let a=(l,u,h)=>{t.save(),t.translate(l*n,u*n),h(),t.restore()},o=(l,u,h)=>{for(let d=0;d<l;d++){let[p,g]=h(d);p&&(t.save(),t.rotate(d/l*_i),t.fillRect(-g/2*n,-u*n,g*n,p*n),t.restore())}},c=(l,u,h,d,p=500)=>{t.font=`${p} ${d*n}px Jost`,t.textAlign="center",t.textBaseline="middle",t.fillText(l,Math.sin(h)*u*n,(d*.045-Math.cos(h)*u)*n)};return a(.745,0,()=>{o(50,.374,l=>l%5?[.018,.0045]:[.036,.0095]);for(let l=1;l<=10;l++)c(String(l),.272,l/10*_i,.088)}),a(-.745,0,()=>{o(72,.374,l=>l%12===0?[.036,.0095]:l%3===0?[.022,.0045]:[.014,.0035]);for(let l=0;l<6;l++)c(String(21+l),.268,l/6*_i,.088)}),a(0,.745,()=>{[6,9,12,3,6].forEach((l,u)=>c(String(l),.334,(u-2)/8*_i,.06)),o(24,.345,l=>(l<6||l>18)&&l%3?[.02,.0045]:[0,0])}),Ss(e)}var Yy=1.95;function Sm(i){let e=ga(i),t=e.getContext("2d"),n=i/(2*Yy);t.translate(i/2,i/2),t.fillStyle="#fff",t.rotate(_i/12);let s=1.748;t.beginPath(),t.moveTo(-.15*n,-(s+.108)*n),t.lineTo(.15*n,-(s+.108)*n),t.lineTo(0,-(s-.118)*n),t.closePath(),t.fill();for(let r=1;r<60;r++){let a=r/60*_i;if(r%10===0){mr(t,String(r),s*n,a,.212*n,{spacing:.04,weight:500});continue}[1,9].includes(r%10)||(t.save(),t.rotate(a),r%5===0?t.fillRect(-.02*n,-(s+.075)*n,.04*n,.15*n):r<15?t.fillRect(-.0095*n,-(s+.045)*n,.019*n,.09*n):(t.beginPath(),t.arc(0,-s*n,.0145*n,0,_i),t.fill()),t.restore())}return Ss(e,{srgb:!1})}function wm(i){let e=ga(i),t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,i/2);t.fillStyle="#060d2c",t.fillRect(0,0,i,i),n.addColorStop(0,"#4f86ad"),n.addColorStop(.8,"#a9c6d4"),n.addColorStop(1,"#d9a878"),t.fillStyle=n,t.fillRect(0,0,i,i/2),t.fillStyle="#ffd98c";for(let[s,r]of[[.18,.62],[.27,.7],[.34,.86],[.68,.6],[.78,.68],[.83,.78],[.6,.9]])t.fillRect(s*i,r*i,i/40,i/40);return e}var Jy=1.75;function Em(i){let e=ga(i),t=e.getContext("2d"),n=i/(2*Jy);t.translate(i/2,i/2),t.fillStyle="#fff",mr(t,"VIDHAN MERTIYA",1.415*n,0,.15*n,{spacing:.22,weight:500}),mr(t,"ETHICS FIRST",1.415*n,Math.PI,.15*n,{spacing:.22,weight:500,flip:!0});for(let s of[-1,1])t.save(),t.rotate(s*_i/4),t.beginPath(),t.arc(0,-1.415*n,.026*n,0,_i),t.fill(),t.restore();return Ss(e,{srgb:!1})}function Tm(i,e,t=512){let n=ga(t),s=n.getContext("2d"),r=e.root,a=t/(2*r);s.translate(t/2,t/2),s.fillStyle="#fff";let o=.04*a,c=(e.root-.0275)*a,l=Math.max(1,Math.floor(_i*c/(o*.78*(i.length+4))));for(let u=0;u<l;u++)mr(s,i.toUpperCase(),c,u/l*_i,o,{spacing:.14,weight:600});return Ss(n,{srgb:!1,aniso:8})}function Am(){let i=ga(1024,128),e=i.getContext("2d");e.fillStyle="#fff",e.translate(512,64),e.scale(.62,.62),e.translate(-512,-64),ym(e,"VIDHAN MERTIYA",440,66,82,.16,"500 82px Jost"),e.lineWidth=8,e.strokeStyle="#fff";for(let n of[[934,96,934,36,968,88,1002,36,1002,96],[950,32,968,60,986,32]]){e.beginPath();for(let s=0;s<n.length;s+=2)e.lineTo(n[s],n[s+1]);e.stroke()}let t=Ss(i,{srgb:!1});return t.wrapS=_n,t}var ws={first:"Vidhan",last:"Mertiya",line:"Engineer at Identity Labs. Projects, work and a watch that holds them.",email:"vidhanmertiya.vm@gmail.com",timeZone:"Asia/Kolkata",links:[["GitHub","https://github.com/vidhanm"],["LinkedIn","https://linkedin.com/in/vidhanmertiya"],["X","https://x.com/vidhanmertiya"]]},gr=[{slug:"jobspy",name:"JobSpy",short:"search engine for jobs",about:"A search engine for jobs. Go scrapers collect from more than 3,200 companies, and the search forgives typos in 50 ms.",tech:["Go","Python","PostgreSQL","Next.js","Docker"],clip:"jobspy",facts:[["3,200+","companies scraped"],["50 ms","typo-tolerant search"],["95%","query accuracy"]],links:[]},{slug:"rl-voice-agent",name:"RL Voice Agent",short:"learns to talk by self-play",about:"A reinforcement learning agent that finds the best conversation strategy by self-play. It speaks Hindi and Hinglish.",tech:["PyTorch","FastAPI","Reinforcement learning","NLU"],facts:[["DDQ","Dyna-style agent"],["13","enhancements"],["Live","evaluation dashboard"]],links:[["Repo","https://github.com/vidhanm/RL-DDQ"]]},{slug:"coincraft",name:"CoinCraft",short:"money lessons for children",about:"Teaches children about money. AI writes the lessons, and coins and achievements keep them going.",tech:["Vue","Flask","SQLite","TypeScript"],shot:"coincraft",links:[["Visit","https://coincraft-two.vercel.app/"]]},{slug:"browser-haptics",name:"Browser Haptics",short:"video you can feel",about:"Apple made a film trailer vibrate in sync with an F1 car. This video player tries the same thing in a browser.",tech:["Web Vibration API","Interaction"],shot:"browser-haptics",links:[["Visit","https://browser-haptics.pages.dev/"],["Repo","https://github.com/vidhanm/browser-haptics"],["Read the story","/blog/browser-haptics/"]]},{slug:"100-days-of-cuda",name:"100 Days of CUDA",short:"a learning log",about:"A learning log of CUDA practice and experiments.",tech:["CUDA","GPU"],shot:"100daysofcuda",links:[["Visit","https://100daysofcuda.vercel.app/"]]},{slug:"iitm-quizzes",name:"IITM Quizzes",short:"practice for IIT Madras",about:"Quizzes for IIT Madras students. An LLM explains each answer.",tech:["React","Flask","Go","SQLite"],facts:[["LLM","explains each answer"],["CI","deploys from GitHub Actions"],["Docker","ships it"]],links:[["Repo","https://github.com/vidhanm/IITM-quizzes"]]},{slug:"ml-flashcards",name:"ML Flashcards",short:"interview practice",about:"Flashcards that prepare you for a machine learning interview.",tech:["Machine learning","Web app"],shot:"ml-flashcards",links:[["Visit","https://ml-flashcards.vercel.app/"]]},{slug:"card-pick",name:"Card Pick",short:"finds your credit card",about:"Recommends a credit card. The same answers always give the same card, from a database of 145.",tech:["Recommendation engine","Search"],shot:"card-pick",links:[["Visit","https://card--pick.vercel.app/cards"]]},{slug:"household-services",name:"Household Services",short:"home services on demand",about:"Household services on demand. It verifies documents, and gives professionals and admins their own dashboards.",tech:["Vue","Flask","Redis","Celery"],facts:[["25%","faster API with Redis"],["JWT","role-based access"],["Celery","monitors the services"]],links:[["Repo","https://github.com/vidhanm/Household-Services-Application"]]},{slug:"talkbook",name:"TalkBook",short:"a landing page",about:"A landing page for a conversational product.",tech:["Landing page","Messaging"],facts:[["Commercial","landing page"]],links:[]}];var Rm=[{where:"Identity Labs",logo:"identity-labs",now:!0,roles:[["Engineer","June 2026 to present"]]},{where:"Riverline",logo:"riverline",roles:[["Software Engineering Intern","Jan 2026"]]},{where:"Ground Zero",logo:"ground-zero",roles:[["Social Media Intern","Jul 2024"]]},{where:"Quest Alliance",logo:"quest-alliance",roles:[["Data Intern","Dec 2023 to Feb 2024"],["Intern","Sep to Nov 2021"]]}];var Do=["training","record","missions","intel","offduty","contact"];function Cm(i){let e=s=>{let r=document.createElement("canvas");r.width=2048,r.height=420;let a=r.getContext("2d");a.font="300 400px Jost",a.letterSpacing="36px",a.textAlign="center",a.textBaseline="alphabetic";let o=Math.min(1,2e3/a.measureText(s).width);a.setTransform(o,0,0,1,1024+18*o,0),a.fillStyle="#fff",a.fillText(s,0,350);let c=new st(new On(1,420/2048),new jt({transparent:!0,depthWrite:!1,uniforms:{t:{value:Ss(r,{srgb:!1})},on:{value:0},sweep:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D t; uniform float on, sweep; varying vec2 u; void main(){ float a = texture2D(t, u).r; float s = exp(-pow((u.x + (u.y - .5) * .25 - sweep) * 5., 2.));
        float r = smoothstep(0., .35, on * 1.35 - abs(u.x - .5) * 2. * .35 - (1. - on) * .2); vec3 c = mix(vec3(.62,.66,.70), vec3(1.15,1.14,1.08), u.y) + vec3(1.5,1.35,1.1) * s * .8; gl_FragColor = vec4(c, a * r * on); }`}));return c.renderOrder=-5,i.add(c),c},t=e("VIDHAN"),n=e("MERTIYA");return{update(s,r){let o=52*Math.tan(i.fov*Math.PI/360),c=o*i.aspect,l=c*.365,u=c*.3;t.position.set(-u,o*.015,-26),n.position.set(u,o*.015,-26);for(let h of[t,n])h.scale.setScalar(l),h.material.uniforms.on.value=s,h.material.uniforms.sweep.value=r-(h===n?1:0),h.visible=s>.004}}}var $y={vertexShader:"attribute vec4 data; varying float vA; uniform float px; void main(){ vA = data.x; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = data.y * px / -p.z; }",fragmentShader:"varying float vA; uniform vec3 col; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(col * vA, smoothstep(.5, 0., d) * min(vA, 1.)); }"};function Zy(i,e){let t=new Lt;t.setAttribute("position",new Tt(new Float32Array(i*3),3).setUsage(Il)),t.setAttribute("data",new Tt(new Float32Array(i*4),4).setUsage(Il));let n=new er(t,new jt({...$y,transparent:!0,depthWrite:!1,blending:or,uniforms:{px:{value:1},col:{value:new Ce(...e)}}}));return n.frustumCulled=!1,n}function Pm(i){let e=Zy(i,[.55,.68,.85]),t=Array.from({length:i},()=>({x:(Math.random()-.5)*16,y:(Math.random()-.5)*9,z:Math.random()*11-4,k:Math.random()*9,w:.012+Math.random()**4*.1}));return{mesh:e,update(n,s,r){let a=e.geometry.attributes.position,o=e.geometry.attributes.data;e.material.uniforms.px.value=s,t.forEach((c,l)=>{a.setXYZ(l,c.x+Math.sin(n*.13+c.k)*.6,(c.y+n*.05+4.5)%9-4.5,c.z+Math.cos(n*.1+c.k*2)*.4),o.setXYZW(l,r*(.12+.25*(.5+.5*Math.sin(n*.7+c.k*5))),c.w,0,0)}),a.needsUpdate=o.needsUpdate=!0}}}function Im(i){return i.colorSpace=ni,i.generateMipmaps=!1,i.minFilter=qt,new jt({uniforms:{t:{value:i},turn:{value:0},lamp:{value:1}},side:rn,vertexShader:"varying vec3 p; varying vec3 n; varying vec3 v; void main(){ p = position; vec4 w = modelViewMatrix * vec4(position, 1.); v = -w.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * w; }",fragmentShader:`uniform sampler2D t; uniform float turn, lamp; varying vec3 p, n, v;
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
      }`})}function Lm(i){let e=i.length,t=Math.max(...i),n=new no,s=new Wn(1,1,1).translate(0,.5,0);n.index=s.index,n.setAttribute("position",s.attributes.position);let r=new Float32Array(e*2);i.forEach((o,c)=>r.set([c/e,Math.sqrt(o/t)],c*2)),n.setAttribute("day",new Ti(r,2)),n.instanceCount=e;let a=new st(n,new jt({transparent:!0,uniforms:{on:{value:0},pick:{value:-1},time:{value:0}},vertexShader:`attribute vec2 day; uniform float on, pick, time; varying float vH, vC, vP; void main(){
      float a = day.x * 6.2831853, grow = smoothstep(day.x * .7, day.x * .7 + .3, on); vP = 1. - smoothstep(.0, .0016, abs(day.x - pick)); vC = day.y; vH = position.y;
      float len = (.035 + 1.25 * day.y * (1. + .05 * sin(time * 1.7 + day.x * 60.)) + .10 * vP) * grow; vec3 p = vec3(position.x * mix(.021, .034, vP), 2.42 + position.y * len, position.z * .05 + .02);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x * cos(a) + p.y * sin(a), p.y * cos(a) - p.x * sin(a), p.z, 1.); }`,fragmentShader:`uniform float on; varying float vH, vC, vP; void main(){ vec3 c = mix(vec3(.05,.16,.14), mix(vec3(.10,.85,.60), vec3(1.5,2.6,1.9), vC * vC), step(.001, vC)) * (.45 + .75 * vH);
      gl_FragColor = vec4(mix(c, vec3(3.2, .55, .30), vP), min(1., on * 3.)); }`}));return a.frustumCulled=!1,a.visible=!1,a}function Dm(){let i={at:{value:new Ie},hole:{value:1},aspect:{value:1},on:{value:0},t:{value:0},time:{value:0},lean:{value:new Ie}},e=a=>`varying vec2 q; uniform float aspect; void main(){ q = vec2(position.x * aspect, position.y); gl_Position = vec4(position.xy, ${a}, 1.); }`,t=`varying vec2 q; uniform vec2 at, lean; uniform float hole, aspect, on, t, time;
    float open(){ float k = clamp((t - 1.25) / .85, 0., 1.); return 1. - pow(1. - k, 4.); }
    vec2 mouth(){ float k = clamp(t / 1.15, 0., 1.); return vec2(mix(-aspect - .2, at.x, k), at.y); }
    float size(){ return mix(.085, hole, open()); }`,n=(a,o,c,l)=>{let u=new st(new On(2,2),new jt({transparent:!0,depthWrite:!1,depthTest:l,uniforms:i,vertexShader:e(a),fragmentShader:t+c}));return u.frustumCulled=!1,u.renderOrder=o,u.layers.set(1),u.visible=!1,u},s=n(".99999",-30,`void main(){ vec2 p = q - mouth(); float r = length(p) / hole; vec3 c = mix(vec3(.93, .92, .88), vec3(.30, .33, .37), smoothstep(.15, 1.05, r + .10 * p.y / hole));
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
      gl_FragColor = vec4(c, max(1. - inside, plug) * on); }`,!1);return{meshes:[s,r],u:i,get shown(){return i.on.value>.003},update(a,o,c){let l=i;a&&l.on.value<.003&&(l.t.value=c?9:0),l.on.value=a?1:l.on.value*Math.exp(-o*9),!a&&l.on.value<.003&&(l.on.value=0),l.t.value+=o,c||(l.time.value+=o);for(let u of this.meshes)u.visible=l.on.value>0}}}var Md={value:0},Um=1.55;function Qy(i){let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i/(2*Um),s=`${ws.first} ${ws.last}`.toUpperCase(),r=Math.PI/180;t.fillStyle="#000",t.fillRect(0,0,i,i),t.translate(i/2,i/2),t.globalCompositeOperation="lighter";let a=(o,c,l,u,h,d,p=.16)=>{t.fillStyle=o,mr(t,c,l*n,(90-u)*r,h*n,{spacing:p,weight:600,flip:d})};return a("#f00",ws.first.toUpperCase(),1.335,218.5,.082,!0),a("#f00",ws.last.toUpperCase(),1.335,245.5,.082,!0),a("#f00","TEN PROJECTS",1.345,65.8,.062,!1),a("#f00","INDIA MADE",1.345,36,.062,!1),a("#0f0",s,1.312,270,.165,!0,.26),a("#0f0","TEN PROJECTS",1.312,214,.085,!0,.2),a("#0f0","INDIA MADE",1.312,326,.085,!0,.2),Ss(e,{srgb:!1})}var xa="vec3 on = toPart(normalize(vNormal)); float face = smoothstep(.93, .985, abs(on.z)), bevel = (1. - face) * smoothstep(.12, .35, abs(on.z)), side = 1. - face - bevel;",Nm="uniform sampler2D uPrint;",Fm=(i,e)=>`
  vec2 pu = vObj.xy / ${(2*Um).toFixed(2)} + .5; float cutIn = texture2D(uPrint, pu).${i} * step(.9, toPart(normalize(vNormal)).z);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${e}), cutIn);`;function Om({mobile:i}){let e={value:Qy(i?1024:2048)},t={},n=new Map,s=(c,l)=>{let u=JSON.stringify({...c,uniforms:0});return n.has(u)||n.set(u,l),n.get(u)},r=(c,l,u)=>{let h=an(on({metalness:1,...l}),u,"mv-"+s(u,c));h.defines.MOVE="",t[c]=h};r("bridge",{color:12896206,roughness:.2},{uniforms:{uPrint:e},pars:Nm,color:Fm("r","1., .60, .16"),rough:`${xa}
      const vec2 SD = vec2(.819, .574); vec2 sp = vec2(dot(vObj.xy, SD), dot(vObj.xy, vec2(-SD.y, SD.x))); float st = sp.x / .155, sn = fract(st) - .5, sw = soft(fwidth(st) * 2.5);
      float sq = (sp.y + sn * sn * .13) * 210., sg = (vnoise(vec2(sq, floor(st) * 7. + sn * 2.)) * .65 + vnoise(vec2(sq * 2.3, floor(st) * 3.)) * .35 - .5) * soft(fwidth(sq) * .8);
      roughnessFactor = mix(mix(.05, .32, side), .21 + .20 * sg, face); roughnessFactor = mix(roughnessFactor, .30, cutIn);`,normal:"normal = normalize(normal + face * (1. - cutIn) * toView(vec3(SD * sn * .25 * sw + vec2(-SD.y, SD.x) * sg * .13, 0.)) + vec3(dFdx(cutIn), dFdy(cutIn), 0.) * .5);"}),r("plate",{color:10659245,roughness:.34},{pars:`float perl(vec2 p, out vec2 g){ vec2 q = p * 8.4, id = floor(q); float best = -1e9, r = 0.; g = vec2(0.);
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 c = id + vec2(float(x), float(y)); vec2 o = q - c - vec2(.5 + .5 * mod(c.y, 2.), .5); float l = length(o), rank = c.x + c.y * 97.;
        if (l < .74 && rank > best) { best = rank; r = l; g = o / max(l, .01); } }
      return r; }`,rough:`${xa} vec2 pg; float pr = perl(vObj.xy, pg), ring = vnoise(vec2(pr * 46., 3.)); roughnessFactor = mix(mix(.07, .30, side), .24 + .22 * ring, face);`,normal:"float pf = 1. - smoothstep(.3, 1., fwidth(pr) * 46.); normal = normalize(normal + face * toView(vec3(pg * (sin(pr * 70.) * .07 * pf + pr * .11 * soft(fwidth(pr) * 4.)), 0.)));"});let a={rough:`${xa} float wr = length(vObj.xy), wn = vnoise(vec2(wr * 260., 1.)) * (1. - smoothstep(.4, 1.2, fwidth(wr) * 260.)); roughnessFactor = mix(mix(.07, .26, side), .15 + .20 * wn, face);`,normal:"normal = normalize(normal + face * toView(vec3(normalize(vObj.xy + 1e-5) * (wn - .5) * .10, 0.)));"};r("brass",{color:16235874,roughness:.2},a),r("violet",{color:12590968,roughness:.2},a),r("rhodium",{color:14080221,roughness:.2},a),r("balance",{color:16759178,roughness:.16},a);let o={rough:`${xa} float wr = length(vObj.xy), wa = atan(vObj.y, vObj.x), sl = (wa + wr * 5.) * 95., sf = soft(fwidth(wr) * 140.) * step(.02, wr), wn = (vnoise(vec2(sl, wr * 9.)) - .5) * sf;
      roughnessFactor = mix(mix(.06, .28, side), .20 + .16 * wn, face);`,normal:"vec2 wd = normalize(vObj.xy + 1e-5); normal = normalize(normal + face * toView(vec3(vec2(-wd.y, wd.x) * (wn * .30 + .10 * sin(wa * 2. + wr * 9.)) + wd * wn * .10, 0.)));"};return r("snail",{color:13225171,roughness:.2},o),r("gold_snail",{color:16760412,roughness:.2},o),r("steel_polished",{color:14277600,roughness:.06},jl(".16",".05")),r("steel_brushed_part",{color:13027534,roughness:.25},{rough:`${xa} float bq = dot(vObj.xy, vec2(.5, .866)) * 240., bn = (vnoise(vec2(bq, dot(vObj.xy, vec2(-.866, .5)) * 4.)) - .5) * soft(fwidth(bq) * .8); roughnessFactor = mix(mix(.05, .22, side), .24 + .22 * bn, face);`,normal:"normal = normalize(normal + face * toView(vec3(.5, .866, 0.)) * bn * .14);"}),r("gold_part",{color:16760152,roughness:.1},{}),r("blued",{color:4884202,roughness:.17},{}),r("spring",{color:9413572,roughness:.18},{}),r("hairspring",{color:4881663,roughness:.16},{uniforms:{uSwing:Md},vertexPars:`uniform float uSwing;
`,vertex:"float hr = length(position.xy), hs = clamp((hr - .040) / .175, 0., 1.), ha = -uSwing * hs, hk = 1. - .055 * uSwing * sin(3.14159 * hs); transformed.xy = mat2(cos(ha), sin(ha), -sin(ha), cos(ha)) * position.xy * hk;"}),r("rotor",{color:16103258,roughness:.2},{uniforms:{uPrint:e},pars:Nm,color:Fm("g",".012, .030, .11"),rough:`${xa} float wr = length(vObj.xy), ra = (atan(vObj.y, vObj.x) + .16 * sin(wr * 7.)) * 13., rs = fract(ra) - .5, rn = (vnoise(vec2(wr * 230., floor(ra) * 5. + rs * 3.)) - .5) * soft(fwidth(wr) * 190.);
      roughnessFactor = mix(mix(mix(.06, .26, side), .20 + .18 * rn, face), .34, cutIn);`,normal:"vec2 wd = normalize(vObj.xy + 1e-5); normal = normalize(normal + face * (1. - cutIn) * toView(vec3(vec2(-wd.y, wd.x) * rs * .42 + wd * rn * .12, 0.)) + vec3(dFdx(cutIn), dFdy(cutIn), 0.) * .5);"}),r("rotor_web",{color:12896206,roughness:.2},o),r("ruby",{color:7995926,metalness:0,roughness:.03,clearcoat:1,clearcoatRoughness:.02},{light:`
      #if NUM_DIR_LIGHTS > 0
        vec3 rn = toPart(normal), rl = toPart(directionalLights[0].direction); float glow = pow(saturate(.55 - .9 * dot(rn.xy, rl.xy)), 2.) + .25 * (1. - saturate(rn.z));
        totalEmissiveRadiance += vec3(1., .035, .11) * directionalLights[0].color * glow * .24;
      #endif`}),t}var Bs={projects:[{unit:"barrel",x:-.46,y:.72,z:-.245,r:.62,root:.543,face:.0585},{unit:"balance",x:.6186633362380345,y:-.8015819935263288,z:-.16,r:.435,root:.4165,face:.0176},{unit:"crown",x:.11182808916312842,y:.8732208747006922,z:-.06,r:.228,root:.176,face:.0176},{unit:"escape",x:.08805242610448222,y:-.701322021218117,z:-.245,r:.245,root:.115,face:.0115},{unit:"column",x:1.1,y:-.36,z:-.06,r:.225,root:.184,face:-.0024},{unit:"third",x:-.6182004406426997,y:-.3299514445070527,z:-.245,r:.38,root:.34,face:.0126},{unit:"chrono",x:0,y:0,z:-.06,r:.36000000000000004,root:.331,face:.0096},{unit:"fourth",x:-.24874804003872086,y:-.5297136123165683,z:-.16,r:.34400000000000003,root:.304,face:.0116},{unit:"ratchet",x:-.46,y:.72,z:-.06,r:.404,root:.352,face:.0166},{unit:"second",x:-.7997722564713923,y:.11945456980146918,z:-.16,r:.43920000000000003,root:.392,face:.0146}],at:{barrel:[-.46,.72],second:[-.799772,.119455],third:[-.6182,-.329951],fourth:[-.248748,-.529714],escape:[.088052,-.701322],fork:[.343532,-.749595],balance:[.618663,-.801582],ratchet:[-.46,.72],crown:[.111828,.873221],t1:[.450117,.750094],t2:[.682048,.518163],t3:[.90831,.248515],chrono:[0,0],driver:[-.248748,-.529714],coupling:[-.024555,-.44983],column:[1.1,-.36],auto0:[0,0],auto1:[.29523,.305719],auto2:[.541494,.620924],auto3:[.391652,.991797]},teeth:{barrel:80,second:64,second_p:12,third:60,third_p:10,fourth:60,fourth_p:10,escape:15,escape_p:10,ratchet:48,crown:26,t1:19,t2:22,t3:22,driver:45,coupling:39,chrono:120,auto0:36,auto1:32,auto2:32,auto3:32},line:-.18675022996339324,units:["mainplate","barrel","second","third","fourth","escape","fork","balance","bridge","train_bridge","escape_cock","fork_cock","balance_cock","regulator","ratchet","crown","t1","t2","t3","click","click_spring","chrono","driver","coupling","chrono_bridge","column","coupling_lever","lever_post","brake","levers","keyless","rotor","winding"],screws:[{unit:"mainplate",x:-.7149999999999997,y:1.2384163274117472,z:-.314,s:.8,blued:!1,a:2.2437359270908086},{unit:"mainplate",x:-1.4082750868074574,y:-.24831689406371057,z:-.314,s:.8,blued:!1,a:2.6712376101473403},{unit:"mainplate",x:-1.1268553776576125,y:-.8803959097156911,z:-.314,s:.8,blued:!1,a:.8511170667940178},{unit:"mainplate",x:.32168000771172683,y:-1.3933491926428863,z:-.314,s:.8,blued:!1,a:2.590051285908533},{unit:"mainplate",x:1.3063700044289193,y:-.5816333995983942,z:-.314,s:.8,blued:!1,a:3.080370296788934},{unit:"mainplate",x:1.3875228885746749,y:.34594831070752485,z:-.314,s:.8,blued:!1,a:1.4025727210894807},{unit:"bridge",x:-1.17,y:.8,z:-.115,s:1,blued:!0,a:.3390000000000022},{unit:"bridge",x:.22,y:1.31,z:-.115,s:1,blued:!0,a:.4390367320510329},{unit:"bridge",x:.82,y:1.02,z:-.115,s:1,blued:!0,a:1.6000367320510342},{unit:"bridge",x:1.22,y:.47,z:-.115,s:1,blued:!0,a:1.556629385640825},{unit:"bridge",x:1.37,y:-.28,z:-.115,s:1,blued:!0,a:.6098146928204145},{unit:"train_bridge",x:-1.3136254929915332,y:.2080578385035072,z:-.115,s:1,blued:!0,a:2.144753869320116},{unit:"train_bridge",x:-1.2053893567587446,y:-.5620822881151301,z:-.115,s:1,blued:!0,a:.6695075655321858},{unit:"train_bridge",x:-.8188297621831253,y:-1.0480543022969404,z:-.115,s:1,blued:!0,a:1.2386959021059063},{unit:"train_bridge",x:-.25377596385080436,y:-1.305564153985393,z:-.115,s:1,blued:!0,a:2.5052292761900254},{unit:"train_bridge",x:-.739254745464993,y:.1702347909667058,z:-.08900000000000001,s:.26,blued:!0,a:2.776231845015572},{unit:"train_bridge",x:-.874007973513479,y:.14647416112419703,z:-.08900000000000001,s:.26,blued:!0,a:1.5287902890097769},{unit:"train_bridge",x:-.7860540504357048,y:.04165475731350474,z:-.08900000000000001,s:.26,blued:!0,a:1.0073585451788443},{unit:"train_bridge",x:-.5576829296363005,y:-.2791712233418161,z:-.08900000000000001,s:.26,blued:!0,a:2.2548919953302278},{unit:"train_bridge",x:-.6924361576847865,y:-.30293185318432486,z:-.08900000000000001,s:.26,blued:!0,a:1.0074504393244315},{unit:"train_bridge",x:-.6044822346070122,y:-.40775125699501713,z:-.08900000000000001,s:.26,blued:!0,a:.48601869549349885},{unit:"escape_cock",x:.03,y:-1.27,z:-.115,s:.94,blued:!0,a:1.8299632679489655},{unit:"fork_cock",x:.375,y:-.41,z:-.207,s:.52,blued:!0,a:1.3280926535897937},{unit:"balance_cock",x:1.205,y:-.705,z:-.08,s:.9,blued:!0,a:.971000000000001},{unit:"balance_cock",x:1.13,y:-.895,z:-.08,s:.9,blued:!0,a:1.456092653589792},{unit:"regulator",x:1.085,y:-.7,z:-.044000000000000004,s:.4,blued:!0,a:.15050000000000008},{unit:"ratchet",x:-.46,y:.72,z:-.048,s:1.25,blued:!0,a:1.4924073464102054,spin:8},{unit:"crown",x:.0823832254344575,y:.8562208747006922,z:-.052,s:.44,blued:!0,a:.6806712940798434,spin:2},{unit:"crown",x:.14127295289179934,y:.8902208747006922,z:-.052,s:.44,blued:!0,a:1.487966304518439,spin:2},{unit:"t1",x:.4501174326460554,y:.7500936231034515,z:-.048,s:.66,blued:!1,a:2.187118513995136},{unit:"t2",x:.6820484568752431,y:.518162598874264,z:-.048,s:.66,blued:!1,a:1.3057806219242245},{unit:"t3",x:.9083096954849049,y:.2485149548963837,z:-.048,s:.66,blued:!1,a:3.1059914692100783},{unit:"click",x:-.965,y:1.015,z:-.049999999999999996,s:.52,blued:!0,a:1.0804073464102064},{unit:"click_spring",x:-.5,y:1.285,z:-.054,s:.44,blued:!0,a:1.188722039230619},{unit:"chrono_bridge",x:-.4,y:.26,z:-.024,s:.66,blued:!0,a:3.1075926535897933},{unit:"chrono_bridge",x:.4,y:.26,z:-.024,s:.66,blued:!0,a:2.664407346410207},{unit:"column",x:1.1,y:-.36,z:-.055999999999999994,s:.92,blued:!0,a:.8924073464102085,spin:4},{unit:"coupling_lever",x:.42,y:-.33,z:-.031,s:.56,blued:!0,a:2.5445926535897927},{unit:"brake",x:.63,y:-.165,z:-.043,s:.54,blued:!0,a:2.7675},{unit:"levers",x:1.33,y:-.14,z:-.053,s:.5,blued:!0,a:1.8718146928204131},{unit:"levers",x:.84,y:-.128,z:-.057999999999999996,s:.36,blued:!0,a:1.5696073464102067},{unit:"keyless",x:1.06,y:.33,z:-.168,s:.48,blued:!0,a:1.9762220392306205},{unit:"keyless",x:1.3,y:.2,z:-.168,s:.52,blued:!0,a:2.2852220392306215},{unit:"rotor",x:.058,y:0,z:-.43,s:.44,blued:!0,a:.4234},{unit:"rotor",x:-.02899999999999999,y:.05022947341949745,z:-.43,s:.44,blued:!0,a:.3458471549564217},{unit:"rotor",x:-.029000000000000026,y:-.05022947341949743,z:-.43,s:.44,blued:!0,a:2.3723454986333716}],jewels:[{unit:"mainplate",x:-.7997722564713923,y:.11945456980146918,z:-.282,s:1,gold:!0},{unit:"mainplate",x:-.6182004406426997,y:-.3299514445070527,z:-.32,s:1,gold:!0},{unit:"mainplate",x:-.24874804003872086,y:-.5297136123165683,z:-.282,s:1,gold:!0},{unit:"mainplate",x:.08805242610448222,y:-.701322021218117,z:-.32,s:.9,gold:!0},{unit:"mainplate",x:.3435317532058222,y:-.7495953412183671,z:-.32,s:.8,gold:!0},{unit:"mainplate",x:.6186633362380345,y:-.8015819935263288,z:-.32,s:1.15,gold:!0},{unit:"mainplate",x:.2952298074450739,y:.30571941514392675,z:-.282,s:.8,gold:!0},{unit:"mainplate",x:.5414943975753372,y:.6209237165866156,z:-.282,s:.8,gold:!0},{unit:"mainplate",x:.3916517602089724,y:.9917972584133306,z:-.282,s:.8,gold:!0},{unit:"bridge",x:0,y:0,z:-.09100000000000001,s:1,gold:!0},{unit:"train_bridge",x:-.7997722564713923,y:.11945456980146918,z:-.09100000000000001,s:1,gold:!0},{unit:"train_bridge",x:-.6182004406426997,y:-.3299514445070527,z:-.09100000000000001,s:1,gold:!0},{unit:"train_bridge",x:-.24874804003872086,y:-.5297136123165683,z:-.09100000000000001,s:1,gold:!0},{unit:"escape_cock",x:.08805242610448222,y:-.701322021218117,z:-.09100000000000001,s:.86,gold:!0},{unit:"fork_cock",x:.3435317532058222,y:-.7495953412183671,z:-.199,s:.48,gold:!0},{unit:"regulator",x:.6186633362380345,y:-.8015819935263288,z:-.04,s:1.05,gold:!0},{unit:"chrono_bridge",x:0,y:0,z:-.009000000000000001,s:.72,gold:!0},{unit:"coupling_lever",x:-.024554686634980866,y:-.4498303206368574,z:-.031,s:.42,gold:!0}]};var br=Math.PI*2,wd=(i,e,t)=>Math.max(e,Math.min(t,i)),ai=i=>(i=wd(i,0,1),i*i*(3-2*i)),{at:ba,teeth:Ut}=Bs,t1={crystal:[5.6,0],bezel:[4.8,.08],hands:[4.32,.16],dial:[3.9,.24],chrono_bridge:[2.85,.36],regulator:[2.65,.4],coupling_lever:[2.52,.42],brake:[2.48,.44],levers:[2.44,.44],click:[2.48,.44],click_spring:[2.44,.44],ratchet:[2.24,.5],crown:[2.24,.5],t1:[2.2,.51],t2:[2.2,.51],t3:[2.2,.51],chrono:[2.26,.5],column:[2.24,.5],driver:[2.18,.52],coupling:[2.24,.5],balance_cock:[1.62,.6],lever_post:[1.6,.6],bridge:[1.5,.62],train_bridge:[1.5,.62],escape_cock:[1.5,.62],balance:[.8,.78],second:[.8,.78],fourth:[.8,.78],fork_cock:[.55,.82],third:[.42,.88],escape:[.42,.88],fork:[.4,.88],barrel:[.36,.9],winding:[.42,.89],keyless:[.2,.92],mainplate:[-.35,1],rotor:[-1,.8],case:[-1.6,.4],caseback:[-2.5,0]},km=.34;function No(i,e){let[t,n]=t1[i];return t*(ai((e-km*n)/(1-km))+Math.max(0,e-1))}var Bm=.26,Kl=["train_bridge","driver","coupling","coupling_lever"],Yl=["chrono_bridge","coupling_lever","brake","levers","click","click_spring","ratchet","crown","t1","t2","t3","chrono","column","coupling","lever_post","bridge"],zm={barrel:{off:Yl,lift:["second",...Kl]},balance:{off:[],lift:["balance_cock","regulator"]},crown:{off:[],lift:[]},escape:{off:["escape_cock","coupling","coupling_lever","driver"],lift:["fourth","balance","balance_cock","regulator","train_bridge"]},column:{off:[],lift:["coupling_lever","brake"]},third:{off:Kl,lift:["second","fourth",...Yl]},chrono:{off:[],lift:["chrono_bridge","coupling_lever","brake"]},fourth:{off:Kl,lift:Yl},ratchet:{off:[],lift:[]},second:{off:Kl,lift:Yl}},n1={barrel:6,balance:5.4,crown:4.7,escape:4.4,column:4.7,third:5.6,chrono:5.2,fourth:5.4,ratchet:5.4,second:5.8},si=(i,e)=>Math.atan2(ba[e][1]-ba[i][1],ba[e][0]-ba[i][0]),ri=(i,e,t,n)=>n+Math.PI-br*(.5-(n-i)*e/br)/t,Sd=4,i1=1.9,Hm=.0873,s1=.07/.21,Gm=Bs.line-Math.PI/6-.116,Ki=9,xr=2.5,Vm=br/Ut.chrono;function Wm({root:i,mats:e,mobile:t}){let n=_=>i.getObjectByName(_),s=n("movement"),r={};for(let _ of Bs.units)r[_]={node:n("u_"+_),z:0,y:0,x:0,away:0};let a=Bs.projects.map((_,N)=>{let k=n(`gear_${N}`),z=.055,B=_.root,W=new st(new tr(B-z,B,96),new kn({color:1182725,roughness:.7,transparent:!0,alphaMap:Tm(gr[N].name,_,t?512:1024),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));W.position.z=_.face,W.receiveShadow=!0,k.add(W);let L=new st(new pi(_.r+.02,_.r+.02,.12,24),new Xt({visible:!1}));return L.rotation.x=Math.PI/2,L.userData={kind:"gear",index:N},k.add(L),{o:k,hit:L,unit:_.unit,base:k.position.clone(),view:n1[_.unit],lift:0}}),o=[],c=new Ze,l=new Un,u=new G,h=new G,d=new G(0,0,1);function p(_,N,k,z){let B=n(_),W=B.isMesh?[B]:B.children.filter(L=>L.isMesh);for(let L of W){let F=new Zs(L.geometry,k(L.userData.src),N.length);F.frustumCulled=!1,F.castShadow=F.receiveShadow=!0,s.add(F),o.push({m:F,list:N,rise:z})}}p("proto_screw",Bs.screws.filter(_=>_.blued),()=>e.blued,Bm),p("proto_screw",Bs.screws.filter(_=>!_.blued),()=>e.steel_polished,Bm),p("proto_jewel",Bs.jewels,_=>e[_],0);let g=["proto_screw","proto_jewel"].map(n);for(let _ of g)_.removeFromParent();let S=_=>a.reduce((N,k)=>zm[k.unit].lift.includes(_)?Math.max(N,k.lift):N,0),x={e:0,u:0,t:0,open:-1};function m(_){let{e:N,u:k}=x,z=a[x.open]?.unit,B=1-wd(k,0,1);for(let[L,F]of Object.entries(r)){let j=z&&zm[z].off.includes(L)?1:0;F.away+=(j-F.away)*(1-Math.exp(-_*7)),Math.abs(j-F.away)<.001&&(F.away=j);let Z=S(L),de=Z>.3?ai((Z-.3)/.62):0,q=F.away*k;F.z=No(L,N)*B+Math.max(1.7*ai(q*1.6),Z*1.35),F.y=9*Math.max(ai((q-.25)/.75),de),F.x=L==="keyless"?.34*B*ai((N-.7)/.3):0,F.node.position.set(F.x,F.y,F.z),F.node.visible=F.y<8.8}Mn.uSeat.value=1-B*ai(N*1.6);let W=B*ai((N-.45)/.55);for(let{m:L,list:F,rise:j}of o)F.forEach((Z,de)=>{let q=r[Z.unit],se=Z.spin===void 0?null:a[Z.spin],{x:ne,y:pe,a:re=0}=Z;if(se){let ue=se.base,De=se.o.rotation.z,ce=Z.x-ue.x,Ve=Z.y-ue.y;ne=ue.x+ce*Math.cos(De)-Ve*Math.sin(De),pe=ue.y+ce*Math.sin(De)+Ve*Math.cos(De),re+=De}if(Z.unit==="rotor"){let ue=b.rotation.z;ne=Z.x*Math.cos(ue)-Z.y*Math.sin(ue),pe=Z.x*Math.sin(ue)+Z.y*Math.cos(ue),re+=ue}u.set(ne+q.x,pe+q.y,Z.z+q.z+(se?se.lift:0)+j*W*(.6+.4*Z.s)),l.setFromAxisAngle(d,re+j*W*9),c.compose(u,l,h.setScalar(q.node.visible?Z.s:0)),L.setMatrixAt(de,c)}),L.instanceMatrix.needsUpdate=!0}let b=n("rotor"),w=n("fork"),M=n("click"),A=n("brake"),v=n("coupling_lever"),f=Object.fromEntries(["t1","t2","t3","driver","coupling","auto0","auto1","auto2","auto3"].map(_=>[_,n(_)])),y=[ba.coupling[0]-v.position.x,ba.coupling[1]-v.position.y],C=Object.fromEntries(a.map(_=>[_.unit,_.o.rotation])),P=_=>{let N=_*(br/30)+Gm;return ri(N,Ut.escape_p,Ut.fourth,si("escape","fourth"))},O=_=>ri(ri(_,Ut.driver,Ut.coupling,si("driver","coupling")),Ut.coupling,Ut.chrono,si("coupling","chrono"));function R(_,N,k){let z=x.t+_*N;N>.98&&_<.06&&(z+=(((k-z+.5)%1+1)%1-.5)*Math.min(1,_*1.5)),x.t=z;let B=z*Sd,W=Math.round(B),L=i1*N*Math.sin(Math.PI*B),F=wd(L*s1/Hm,-1,1),j=W-1+(W%2?1-F:1+F)/2;C.balance.z=L,Md.value=L,w.rotation.z=-F*Hm,C.escape.z=j*(br/30)+Gm;let Z=C.fourth.z=ri(C.escape.z,Ut.escape_p,Ut.fourth,si("escape","fourth")),de=C.third.z=ri(Z,Ut.fourth_p,Ut.third,si("fourth","third")),q=C.second.z=ri(de,Ut.third_p,Ut.second,si("third","second"));C.barrel.z=ri(q,Ut.second_p,Ut.barrel,si("second","barrel"));let se=Math.floor(z/(Ki+xr)),ne=z-se*(Ki+xr),pe=ai((ne-Ki)/.14)*(1-ai((ne-Ki-xr+.14)/.14));C.column.z=(se*2+ai((ne-Ki)/.14)+ai((ne-Ki-xr+.14)/.14))*(br/12),v.rotation.z=.045*pe,A.rotation.z=-.055*(1-pe);let re=v.rotation.z;f.coupling.position.x=v.position.x+y[0]*Math.cos(re)-y[1]*Math.sin(re),f.coupling.position.y=v.position.y+y[0]*Math.sin(re)+y[1]*Math.cos(re),f.driver.rotation.z=Z,f.coupling.rotation.z=ri(Z,Ut.driver,Ut.coupling,si("driver","coupling"));let ue=Ae=>Math.round(Ae*(O(P(Sd*xr))-O(P(0)))/Vm)*Vm,De=O(P((se*(Ki+xr)+Ki)*Sd))-ue(se);C.chrono.z=ne<Ki?O(Z)-ue(se):De+(O(Z)-ue(se+1)-De)*ai((ne-Ki-xr+.14)/.14),b.rotation.z=.42*Math.sin(z*.42)+.16*Math.sin(z*.97+1);let ce=z*.1,Ve=((ce-2.6)*Ut.ratchet/br%1+1)%1;f.auto0.rotation.z=b.rotation.z;for(let[Ae,lt]of[["auto0","auto1"],["auto1","auto2"],["auto2","auto3"]])f[lt].rotation.z=ri(f[Ae].rotation.z,Ut[Ae],Ut[lt],si(Ae,lt));C.ratchet.z=ce,M.rotation.z=-.07*Ve*ai((1-Ve)*8);let Ke=C.crown.z=ri(ce,Ut.ratchet,Ut.crown,si("ratchet","crown")),Oe=f.t1.rotation.z=ri(Ke,Ut.crown,Ut.t1,si("crown","t1")),ot=f.t2.rotation.z=ri(Oe,Ut.t1,Ut.t2,si("t1","t2"));f.t3.rotation.z=ri(ot,Ut.t2,Ut.t3,si("t2","t3"))}return{gears:a,explode(_,N){x.e=_,x.u=N},turn(_,N,k,z){if(!s.visible){x.t+=_*N;return}R(_,N,k),x.open=z,m(_)}}}var oi=Math.PI*2,qm=/^(case|bracelet)/,Xm=[/hand_(hour|minute|second|cap)/,/bezel|pip/,/markers|hand_/,/dial|rehaut|day/],jm={dial:1.5,subdial:1.5,sky:.34,bezel_insert:1.95};function r1(i){let e=i.geometry.clone();for(let s of["position","normal"]){let r=e.attributes[s],a=new Float32Array(r.count*3);for(let o=0;o<r.count;o++)a[o*3]=r.getX(o),a[o*3+1]=r.getY(o),a[o*3+2]=r.getZ(o);e.setAttribute(s,new Tt(a,3))}let t=e.attributes.color,n=new Uint8Array(e.attributes.position.count*4).fill(255);if(e.deleteAttribute("color"),t)for(let s=0;s<t.count;s++)n[s*4]=Math.round(t.getX(s)*255),n[s*4+1]=Math.round(t.getY(s)*255);return e.setAttribute("ao",new Tt(n,4,!0)),i.updateMatrix(),e.applyMatrix4(i.matrix),i.parent.isGroup&&(i.parent.updateMatrix(),e.applyMatrix4(i.parent.matrix)),i.position.set(0,0,0),i.quaternion.identity(),i.scale.setScalar(1),i.updateMatrix(),i.geometry=e,e}var a1=(i,e)=>Math.abs(i)<.4&&e<-.3?[i,e+.745]:[i-Math.sign(i)*.745,e],o1={linear:()=>[1,0],circular:(i,e)=>[i,e],sunray:(i,e)=>[-e,i],azurage:a1};function Ed(i,e){let t=i.attributes.position,n=i.attributes.normal,s=new Float32Array(t.count*4),r=new G,a=new G;for(let o=0;o<t.count;o++)r.fromBufferAttribute(n,o),a.set(...o1[e](t.getX(o),t.getY(o)),0),a.addScaledVector(r,-a.dot(r)),a.lengthSq()<1e-4&&a.set(0,0,1).addScaledVector(r,-r.z),a.normalize(),s.set([a.x,a.y,a.z,1],o*4);i.setAttribute("tangent",new Tt(s,4))}async function Km(i,{mobile:e}){await Promise.all(["500 40px Jost","600 40px Jost",'italic 500 40px "Bodoni Moda"'].map(_=>document.fonts.load(_)));let n=await new Vl().setMeshoptDecoder(pm).loadAsync(e?"/watch/assets/watch-phone.glb?v=e47de3ff9a":"/watch/assets/watch.glb?v=2a62f96e45"),s=Im(await new nr().loadAsync("/watch/assets/figure.png")),r=Mm(e?1536:3072),a=Sm(e?1536:4096),o={...vm({dialTex:r,bezelTex:a,backTex:Em(e?1024:2048),wallTex:Am()}),dialPrint:r,bezelPrint:a},c=_m(i.cube),l=Om({mobile:e}),u=n.scene.getObjectByName("watch"),h=[];u.traverse(_=>{_.isMesh&&h.push(_)});for(let _ of h){let N=_.material.name,k=r1(_),z=_.name+" "+(_.parent?.name||""),B=qm.test(_.name)||qm.test(_.parent?.name||""),W=_;for(;W.parent&&W.name!=="movement";)W=W.parent;if(W.name==="movement"?_.material=l[N]:N==="steel_brushed"?(_.material=z.includes("back_ring")?o.back_ring:/rehaut/.test(z)?o.wall:B?o.steel_linear:o.steel_circular,Ed(k,B?"linear":"circular")):N==="crystal"?_.material=c:N==="back_disc"?_.material=s:N==="lume"&&/hand_minute/.test(z)?_.material=o.lume_hand:N==="lume"&&z.includes("pip")?_.material=o.pip:N==="white_gold"&&/hand_(project|year)/.test(z)&&!/_dial/.test(z)?_.material=o.blued:N==="white_gold"&&/hand_(hour|minute|second)/.test(z)?_.material=o.hand:_.material=o[N]||o.steel_polished,N==="dial"&&Ed(k,"sunray"),N==="subdial"&&Ed(k,"azurage"),jm[N]){let F=k.attributes.position,j=new Float32Array(F.count*2),Z=jm[N];for(let de=0;de<F.count;de++)j[de*2]=F.getX(de)/(2*Z)+.5,j[de*2+1]=F.getY(de)/(2*Z)+.5;k.setAttribute("uv",new Tt(j,2))}_.userData.src=N,_.userData.real=_.material;let L=Xm.findIndex(F=>F.test(z));_.renderOrder=L<0?0:(L-Xm.length)/10,_.castShadow=N!=="crystal",_.receiveShadow=N!=="crystal"}for(let _ of h)_.parent.isGroup&&(_.parent.position.set(0,0,0),_.parent.quaternion.identity(),_.parent.scale.setScalar(1));let d=h.filter(_=>/dial$/.test(_.userData.src)),p=_=>u.getObjectByName(_),g=Object.fromEntries(["case","bezel","crystal","crown","valve","pusher_start","pusher_reset","dial","hands","hand_hour","hand_minute","hand_second","hand_project","hand_year","day","day_dial","movement","mainplate","caseback","back_disc","bracelet_top","bracelet_bottom"].map(_=>[_,p(_)])),S={};for(let[_,N]of Object.entries(g))S[_]=N.position.clone();let x=Wm({root:u,mats:l,mobile:e}),{gears:m}=x,b=[],w=(_,N,k,z,B)=>{let W=new st(_,new Xt({visible:!1}));return W.userData={kind:k},z&&W.position.set(...z),B&&W.rotation.set(...B),N.add(W),b.push(W),W};w(new pi(.42,.42,.7,12),g.crown,"crown",[2.25,0,0],[0,0,Math.PI/2]),w(new pi(.32,.32,.6,12),g.valve,"valve",[2.3,0,0],[0,0,Math.PI/2]);let M=[["pusher_start",1],["pusher_reset",-1]],A={pusher_start:0,pusher_reset:0};for(let[_,N]of M)w(new Ya(.27,12,8),g[_],_,[2.27*.875,N*2.27*.485,0]);let v=await Promise.all(Rm.map(async(_,N)=>{let k=[1,2,4,5][N],z=k/12*oi,B=new En,W=await new ta().loadAsync(`/watch/assets/logos/${_.logo}.png`),L=document.createElement("canvas");L.width=L.height=256;let F=L.getContext("2d");F.drawImage(W,72,5,1,1,0,0,256,256),F.drawImage(W,34,34,188,188);let j=new Oi(L);j.colorSpace=Ht,j.anisotropy=8;let Z=new st(new pi(.15,.158,.016,64).rotateX(Math.PI/2),new kn({color:15263980,metalness:1,roughness:.12})),de=new st(new fs(.139,64),new kn({map:j,roughness:.5,emissive:16777215,emissiveMap:j,emissiveIntensity:.12}));de.position.z=.0085,B.add(Z,de),B.position.set(1.245*Math.sin(z),1.245*Math.cos(z),.049),B.scale.setScalar(.001),B.visible=!1,g.dial.add(B);let q=w(new fs(.2,24),B,"job",[0,0,.02]);return q.userData.index=N,{o:B,face:de,hour:k,s:0,speed:{s:0}}}));w(new tr(1.56,2.12,48),g.bezel,"bezel",[0,0,.5]),w(new fs(1.5,48),g.dial,"dial",[0,0,.02]);let f={steel_polished:12172486,steel_brushed:9277592,dial:16777215,subdial:16777215,sky:16777215,bezel_insert:16777215,lume:15001812,white_gold:14211808,red:12849672,gold:15773770,moon:15132910},y=(_,N,k)=>{let z=document.createElement("canvas");z.width=z.height=N;let B=z.getContext("2d");B.fillStyle=k,B.fillRect(0,0,N,N),B.drawImage(_,0,0,N,N);let W=new Oi(z);return W.colorSpace=Ht,W.anisotropy=4,W},C={};function P(_,N){let k=_+N;if(C[k])return C[k];let z={color:f[_]??7830146};return(_==="dial"||_==="subdial")&&(z.map=y(o.dialPrint.image,[0,96,256,1024][N],_==="dial"?"#0c2c66":"#07183a")),_==="sky"&&(z.map=y(wm(256),[0,32,64,256][N],"#000")),_==="bezel_insert"&&(z.map=y(o.bezelPrint.image,[0,128,384,1024][N],"#0a1024")),C[k]=N===1?new $a({...z,flatShading:!0}):N===2?new Ja({...z,shininess:60,specular:8947848}):new kn({...z,metalness:/steel|gold|moon/.test(_)?1:0,roughness:.42})}let O=new G,R=!0;return{root:u,P:g,rest:S,gears:m,hits:b,pressed:A,jobs:v,mats:o,crystal:c,shared:Mn,disc:s,generation(_){for(let N of h){let{src:k,real:z}=N.userData;k==="crystal"?N.visible=R=_>2:N.material=_>3||k==="back_disc"?z:P(k,_)}},explode(_,N=0,k=0,z=0){let B=(L,F=No(L,_))=>{g[L].position.z=S[L].z+F},W=No("case",_)*(1-N)-.55*_*N;Mn.uClosed.value=Math.max(0,1-_*5);for(let L of d)L.castShadow=_<.02;g.movement.visible=_>.002,!e&&i.key&&bm(i.key,2.45+_*(3.4*(1-N)+.35*N));for(let L of["crystal","bezel","hands","dial"])B(L);B("caseback",No("caseback",_)*(1-N)-1.9*_*N);for(let L of["case","crown","valve","pusher_start","pusher_reset","bracelet_top","bracelet_bottom"])B(L,W);x.explode(_,N);for(let L of["crystal","hands","dial"])g[L].position.y=S[L].y+N*9,g[L].visible=N<.93&&(L!=="crystal"||R);g.bezel.position.set(k*N,z*N,g.bezel.position.z*(1-N)+.75*N),g.crown.position.x=S.crown.x+_*.5;{let L=g.crown.rotation.x;g.crown.position.y=S.crown.y-.03*Math.sin(L),g.crown.position.z-=.03*(1-Math.cos(L))}for(let[L,F]of M){let j=A[L]*.05;g[L].position.x=S[L].x+_*.3-.875*j,g[L].position.y=S[L].y-F*.485*j}g.valve.position.x=S.valve.x-_*.43,g.valve.position.y=S.valve.y+_*.25,g.bracelet_top.position.y=S.bracelet_top.y+_*.5,g.bracelet_bottom.position.y=S.bracelet_bottom.y-_*.5},turnGears:x.turn,setTime(_,N){g.hand_hour.rotation.z=-(_/12)*oi,g.hand_minute.rotation.z=-_*oi,g.hand_second.rotation.z=-(N/60)*oi,Mn.uHands.value.set(g.hand_hour.rotation.z%oi,g.hand_minute.rotation.z%oi,g.hand_second.rotation.z%oi,0)},setCounters({project:_,year:N,hour:k}){g.hand_project.rotation.z=-(_/10)*oi,g.hand_year.rotation.z=-((N-2021)/6)*oi,g.day.rotation.z=(.5-k/24)*oi,Mn.uCount.value.set(g.hand_project.rotation.z%oi,g.hand_year.rotation.z%oi),Mn.uDay.value=g.day.rotation.z%oi},pip(){let _=Math.PI/3;return O.set(1.752*Math.cos(_),1.752*Math.sin(_),.51).applyMatrix4(g.bezel.matrixWorld)}}}var Fo=Math.PI*2,c1=[{p:[0,2.85,1.4],c:[1,.86,.62],k:.55},{p:[0,2.85,-3.6],c:[1,.84,.58],k:.5},{p:[0,1.35,-5],c:[.25,.62,.95],k:1.6},{p:[-3.1,1.2,-2.2],c:[.12,.85,.42],k:1.5},{p:[3.7,2.3,-.6],c:[1.1,.12,.08],k:1.4}],l1=[.055,.065,.085];function u1(i,e){let t=[...l1];for(let s of c1){let r=[s.p[0]-i[0],s.p[1]-i[1],s.p[2]-i[2]],a=r[0]**2+r[1]**2+r[2]**2,o=Math.sqrt(a)||1,c=Math.max(.06,(r[0]*e[0]+r[1]*e[1]+r[2]*e[2])/o)/(1+s.k*a)*2.3;for(let l=0;l<3;l++)t[l]+=s.c[l]*c}let n=Math.min(1,.55+.45*Math.min(1,i[1]/.7));return t.map(s=>s*n)}var Jl=(i,e=64,t=64)=>{let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let s=new Oi(n);return s.colorSpace=Ht,s.wrapS=s.wrapT=_n,s.generateMipmaps=!1,s.minFilter=s.magFilter=qt,s},Yi=(i,e,t,n,s,r=900)=>{i.fillStyle=n,i.fillRect(0,0,e,t);for(let a=0;a<r;a++)i.fillStyle=Math.random()>.5?`rgba(255,255,255,${Math.random()*s})`:`rgba(0,0,0,${Math.random()*s})`,i.fillRect(Math.random()*e|0,Math.random()*t|0,1+(Math.random()*2|0),1)},h1={wall:(i,e,t)=>{Yi(i,e,t,"#8d8f8a",.16),i.fillStyle="rgba(0,0,0,.45)",i.fillRect(0,0,e,1),i.fillRect(0,0,1,t),i.fillStyle="rgba(255,255,255,.2)",i.fillRect(1,1,e,1),i.fillStyle="#4a4c4a";for(let[n,s]of[[5,5],[58,5],[5,58],[58,58]])i.fillRect(n,s,2,2)},stripe:(i,e,t)=>{Yi(i,e,t,"#c9a227",.12),i.fillStyle="#16171a";for(let n=-2;n<5;n++)i.beginPath(),i.moveTo(n*22,t),i.lineTo(n*22+11,t),i.lineTo(n*22+43,0),i.lineTo(n*22+32,0),i.fill()},floor:(i,e,t)=>{Yi(i,e,t,"#5a5d63",.2),i.fillStyle="rgba(0,0,0,.5)";for(let n=0;n<64;n+=32)i.fillRect(n,0,1,t),i.fillRect(0,n,e,1);i.fillStyle="rgba(255,255,255,.08)",i.fillRect(1,1,31,31),i.fillRect(33,33,31,31)},ceil:(i,e,t)=>{Yi(i,e,t,"#4b4e55",.12),i.fillStyle="rgba(0,0,0,.5)",i.fillRect(0,0,e,3),i.fillRect(0,0,3,t)},crate:(i,e,t)=>{Yi(i,e,t,"#6f7a4c",.18),i.strokeStyle="#3b4128",i.lineWidth=5,i.strokeRect(2,2,60,60),i.fillStyle="#e4e0cb",i.font="bold 22px Jost",i.textAlign="center",i.fillText("VM",32,34),i.font="bold 9px Jost",i.fillText("HANDLE",32,45),i.fillText("WITH CARE",32,54)},metal:(i,e,t)=>{Yi(i,e,t,"#6d7078",.12);for(let n=0;n<t;n+=8)i.fillStyle="rgba(0,0,0,.28)",i.fillRect(0,n,e,1),i.fillStyle="rgba(255,255,255,.12)",i.fillRect(0,n+1,e,1)},door:(i,e,t)=>{Yi(i,e,t,"#50647a",.12),i.strokeStyle="#26313d",i.lineWidth=3,i.strokeRect(4,4,56,56),i.fillStyle="#1a222b",i.fillRect(14,10,36,14),i.fillStyle="#d7e4ee",i.font="bold 10px Jost",i.textAlign="center",i.fillText("BLOG",32,44),i.fillStyle="#d33",i.fillRect(50,34,4,8)},wood:(i,e,t)=>{Yi(i,e,t,"#6a4527",.14),i.fillStyle="rgba(0,0,0,.2)";for(let n=0;n<t;n+=7)i.fillRect(0,n,e,1)},plastic:(i,e,t)=>Yi(i,e,t,"#b9b29c",.08),rack:(i,e,t)=>{Yi(i,e,t,"#22252b",.1);for(let n=4;n<62;n+=10){i.fillStyle="#383c45",i.fillRect(4,n,56,7),i.fillStyle="#0b0c0e";for(let s=24;s<58;s+=4)i.fillRect(s,n+2,2,3)}},poster1:(i,e,t)=>{i.fillStyle="#d8402a",i.fillRect(0,0,e,t),i.fillStyle="#f3e3c0",i.beginPath(),i.arc(32,26,15,0,Fo),i.fill(),i.fillStyle="#17120f",i.beginPath(),i.moveTo(20,64),i.lineTo(29,26),i.lineTo(35,26),i.lineTo(44,64),i.fill(),i.beginPath(),i.arc(32,22,5,0,Fo),i.fill(),i.fillStyle="#f3e3c0",i.font="bold 9px Jost",i.textAlign="center",i.fillText("PRODUCT",32,53),i.fillText("MARKET FIT",32,61)},poster2:(i,e,t)=>{i.fillStyle="#eceae4",i.fillRect(0,0,e,t),i.fillStyle="#111",i.beginPath(),i.arc(32,27,12,0,Fo),i.fill(),i.fillStyle="#eceae4",i.font="bold 15px Jost",i.textAlign="center",i.fillText("1",32,32),i.fillStyle="#111",i.font="bold 9px Jost",i.fillText("MORE",32,51),i.fillText("THING",32,60)}};function d1(i){let e=[[2.2,10,8,9.5,14.5,9,13.6,4.6,10.6,6.2],[2.2,11,7,13.5,13.5,15,15.6,11.4,12.4,11.2],[1.6,11.5,4.5,15.5,8.5,19.5,12.2,17.6,9.6,15.6],[.7,12,1.2,16,2.2,20.5,5.8,19.6,4.4,17.2]],t=(n,s,r,a,o)=>(1-n)**3*s+3*(1-n)**2*n*r+3*(1-n)*n*n*a+n**3*o;i.fillStyle="#e8ead8",i.beginPath(),i.ellipse(0,6.4,3.9,4.6,0,0,7),i.fill(),i.beginPath(),i.ellipse(0,11,3,2.6,0,0,7),i.fill();for(let n of[-1,1])for(let[s,r,a,o,c,l,u,h,d,p]of e)for(let g=0;g<=60;g++){let S=g/60,x=S<.7?S/.7:1,m=S<.7?0:(S-.7)/.3,b=t(x,s,a,c,u),w=t(x,r,o,l,h);i.beginPath(),i.arc(n*(b+(d-u)*m),w+(p-h)*m,1.25-.75*S,0,7),i.fill()}i.fillStyle="#0d2f86";for(let n of[-1,1])i.beginPath(),i.ellipse(n*1.55,9,1.05,.7,n*.5,0,7),i.fill()}function Ym(){let i=new Ui;i.background=new Ce(329482),i.fog=new Ba(329482,4,15);let e=new tn(60,1,.02,40);i.add(e);let t={},n=[];function s(L,F,j,Z,de,q=1,se=1,ne=[1,1,1]){let pe=t[L]||={p:[],c:[],t:[],i:[]},re=Math.hypot(...j),ue=Math.hypot(...Z),De=Math.max(1,Math.round(re/.5)),ce=Math.max(1,Math.round(ue/.5)),Ve=pe.p.length/3;for(let Ke=0;Ke<=ce;Ke++)for(let Oe=0;Oe<=De;Oe++){let ot=Oe/De,Ae=Ke/ce,lt=[0,1,2].map(yt=>F[yt]+j[yt]*ot+Z[yt]*Ae),rt=se==="lit"?ne:u1(lt,de).map((yt,Ct)=>yt*se*ne[Ct]);pe.p.push(...lt),pe.c.push(...rt),pe.t.push(q?ot*re/q:ot,q?Ae*ue/q:Ae)}for(let Ke=0;Ke<ce;Ke++)for(let Oe=0;Oe<De;Oe++){let ot=Ve+Ke*(De+1)+Oe;pe.i.push(ot,ot+1,ot+De+2,ot,ot+De+2,ot+De+1)}}function r(L,F,j,Z,de,q,se,{solid:ne=!0,scale:pe=1,faces:re={},light:ue=1,tint:De}={}){let ce=F-de/2,Ve=Z-se/2,Ke=ot=>re[ot]||L,Oe=ot=>re[ot]?0:pe;s(Ke("front"),[ce,j,Ve+se],[de,0,0],[0,q,0],[0,0,1],Oe("front"),ue,De),s(Ke("back"),[ce+de,j,Ve],[-de,0,0],[0,q,0],[0,0,-1],Oe("back"),ue,De),s(Ke("left"),[ce,j,Ve],[0,0,se],[0,q,0],[-1,0,0],Oe("left"),ue,De),s(Ke("right"),[ce+de,j,Ve+se],[0,0,-se],[0,q,0],[1,0,0],Oe("right"),ue,De),s(Ke("top"),[ce,j+q,Ve+se],[de,0,0],[0,0,-se],[0,1,0],Oe("top"),ue,De),s(Ke("bottom"),[ce,j,Ve],[de,0,0],[0,0,se],[0,-1,0],Oe("bottom"),ue,De),ne&&n.push([ce-.32,ce+de+.32,Ve-.32,Ve+se+.32])}let a=4,o=-6,c=4.5,l=3;s("floor",[-a,0,c],[2*a,0,0],[0,0,o-c],[0,1,0]),s("ceil",[-a,l,o],[2*a,0,0],[0,0,c-o],[0,-1,0],1.3),s("wall",[-a,0,o],[2*a,0,0],[0,l,0],[0,0,1],1.5),s("wall",[a,0,c],[-2*a,0,0],[0,l,0],[0,0,-1],1.5),s("wall",[-a,0,c],[0,0,o-c],[0,l,0],[1,0,0],1.5),s("wall",[a,0,o],[0,0,c-o],[0,l,0],[-1,0,0],1.5);for(let L of[-3.2,.6])for(let F of[-1,1])r("metal",F*3.8,0,L,.42,l,.42,{scale:.8});r("metal",0,2.72,-3.2,8,.28,.42,{solid:!1}),r("metal",0,2.72,.6,8,.28,.42,{solid:!1});for(let L of[1.9,-1.3,-4.4])r("plastic",0,2.9,L,1.9,.07,.3,{solid:!1,light:"lit",tint:[1.9,1.75,1.4]});r("wood",0,.74,-5.1,3.9,.07,1,{scale:1});for(let L of[-1.8,1.8])r("metal",L,0,-5.1,.12,.74,.9,{solid:!1});for(let[L,F,j]of[[2.95,-1.3,0],[3,-2.35,0]])r("crate",L,0,F,.95,.95,.95,{scale:.95});r("crate",2.95,.95,-1.75,.8,.8,.8,{solid:!1,scale:.8}),r("crate",-3.1,0,2.6,1.1,1.1,1.1,{scale:1.1});for(let L=0;L<3;L++)r("metal",-3.45,0,-1.3-L*.92,.8,2.1,.86,{faces:{right:"rack"},scale:.8});s("door",[a-.02,0,-.2],[0,0,1.3],[0,2.3,0],[-1,0,0],0,1.5),s("stripe",[a-.03,2.32,-.3],[0,0,1.5],[0,.18,0],[-1,0,0],.4,1.4),s("poster1",[-a+.03,.95,1.5],[0,0,-1],[0,1.4,0],[1,0,0],0,2),s("poster2",[a-.03,.95,1.9],[0,0,1],[0,1.4,0],[-1,0,0],0,1.8),s("stripe",[-a,.005,-4.1],[8,0,0],[0,0,-.16],[0,1,0],.4,1.1);for(let[L,F]of Object.entries(t)){let j=new Lt;j.setAttribute("position",new xt(F.p,3)),j.setAttribute("color",new xt(F.c,3)),j.setAttribute("uv",new xt(F.t,2)),j.setIndex(F.i),i.add(new st(j,new Xt({map:Jl(h1[L]),vertexColors:!0,side:rn})))}let u=[],h=(L,F,j,Z,de,q,se)=>{let ne=Jl(()=>{},j,Z),pe=ne.image.getContext("2d"),re=new st(new On(L,F),new Xt({map:ne,fog:!1,color:new Ce(1.7,1.7,1.7)}));re.position.set(...de),re.rotation.y=q,i.add(re),u.push(ue=>{se(pe,j,Z,ue),ne.needsUpdate=!0})};[-1.25,0,1.25].forEach((L,F)=>{let j=-L*.22,Z=new En;Z.position.set(L,.81,-5.15),Z.rotation.y=j,i.add(Z);let de=new st(new Wn(.92,.76,.62),new Xt({color:5131074}));de.position.set(0,.42,-.06),Z.add(de);let q=new st(new Wn(.98,.82,.08),new Xt({color:8222823}));q.position.set(0,.42,.25),Z.add(q);let se=new G(0,.43,.296).applyAxisAngle(new G(0,1,0),j).add(Z.position);h(.8,.62,80,62,[se.x,se.y,se.z],j,(ne,pe,re,ue)=>{ne.fillStyle=["#04140a","#050f1c","#160a04"][F],ne.fillRect(0,0,pe,re);let De=["#46ff8e","#7cc8ff","#ffb04a"][F];if(ne.fillStyle=De,ne.font="bold 9px Jost",ne.textAlign="left",F===1)ne.font="bold 15px Jost",ne.textAlign="center",ne.fillText("VIDHAN",40,25),ne.font="bold 9px Jost",ne.fillText("MERTIYA",40,36),ue%2&&ne.fillRect(28,45,24,3);else if(F===0)for(let ce=0;ce<6;ce++)ne.fillText(gr[(ce+(ue>>1))%gr.length].name.toUpperCase().slice(0,14),4,10+ce*9.4);else{ne.beginPath();for(let ce=0;ce<pe;ce++){let Ve=31+Math.sin((ce+ue*5)*.23)*13*Math.sin((ce+ue)*.06);ce?ne.lineTo(ce,Ve):ne.moveTo(ce,Ve)}ne.strokeStyle=De,ne.stroke(),ne.fillText("EVALS",4,57)}ne.fillStyle="rgba(0,0,0,.28)";for(let ce=0;ce<re;ce+=2)ne.fillRect(0,ce,pe,1)})}),h(3.6,1.25,180,62,[0,2.12,-5.96],0,(L,F,j,Z)=>{L.fillStyle="#06121c",L.fillRect(0,0,F,j),L.fillStyle="#2f86a8";let de=[[8,8,40,20],[20,24,18,10],[34,34,18,24],[78,9,24,14],[80,24,28,26],[100,8,58,18],[112,24,12,13],[130,22,22,14],[142,42,20,11]];for(let[q,se,ne,pe]of de)for(let re=0;re<ne;re+=3)for(let ue=0;ue<pe;ue+=3){let De=(re/ne-.5)*2,ce=(ue/pe-.5)*2;De*De+ce*ce<.92+.3*Math.sin(re*7.1+ue*3.3)&&L.fillRect(q+re,se+ue,2,2)}L.fillStyle=Z%2?"#ff4a2e":"#7a1c10",L.fillRect(116,28,5,5),L.fillStyle="#ffd9b0",L.font="bold 8px Jost",L.fillText("INDIA",124,40)});let d=new On(.035,.035),p=[];for(let L=0;L<40;L++){let F=new st(d,new Xt({color:[3800968,16756782,3800968,16726824][L%4]}));F.position.set(-3.04,.3+Math.random()*1.6,-.95-Math.random()*2.5),F.rotation.y=Math.PI/2,F.userData.r=Math.random()*7,i.add(F),p.push(F)}let g=new st(new Ka(.11,0),new Xt({color:16722456}));g.position.set(3.85,2.68,.45),i.add(g);let S=new G(-.35,.75,.65).normalize(),x=(L,F)=>{let j=L.index?L.toNonIndexed():L;j.computeVertexNormals();let Z=j.attributes.normal,de=new Float32Array(Z.count*3),q=new Ce(F),se=new G;for(let ne=0;ne<Z.count;ne++){let pe=.26+.95*Math.max(0,se.fromBufferAttribute(Z,ne).dot(S));de.set([q.r*pe,q.g*pe,q.b*pe],ne*3)}return j.setAttribute("color",new Tt(de,3)),new st(j,new Xt({vertexColors:!0,fog:!1}))},m=(L,F,j)=>{let Z=[],de=[];L.forEach(([ne,pe,re,ue=0])=>{for(let De=0;De<F;De++){let ce=(De+.5)/F*Fo;Z.push(ne,Math.cos(ce)*pe,ue+Math.sin(ce)*re)}});for(let ne=0;ne<L.length-1;ne++)for(let pe=0;pe<F;pe++){let re=ne*F+pe,ue=ne*F+(pe+1)%F;de.push(re,ue,ue+F,re,ue+F,re+F)}for(let[ne,pe]of[[0,1],[L.length-1,-1]])for(let re=1;re<F-1;re++){let ue=ne*F;pe>0?de.push(ue,ue+re+1,ue+re):de.push(ue,ue+re,ue+re+1)}let q=new Lt;q.setAttribute("position",new xt(Z,3)),q.setIndex(de);let se=x(q,j);return se.material.side=rn,se},b=new En;e.add(b);let w=12089938;b.add(m([[-14,2.6,2.2,-1.9],[-6,1.95,1.7,-1.5],[-2,1.5,1.25,-1.25],[-1.75,1.52,1.28,-1.25]],7,1776934),m([[-1.8,1.38,1.14,-1.22],[-1.32,1.36,1.12,-1.22]],8,15329774)),b.add(m([[-1.5,1.02,.82,-1.1],[0,.98,.78,-1.08],[1.3,1.08,.78,-1.05],[2.3,1.38,.74,-1],[3.3,1.46,.66,-.98],[3.9,1.34,.6,-1.08]],8,w)),[[.98,0],[.33,.12],[-.33,.1],[-.96,-.08]].forEach(([L,F])=>{let j=m([[3.7,.33,.36,-1],[4.7+F,.31,.33,-1.12],[5.2+F,.28,.3,-1.6],[5.1+F,.24,.26,-2.2]],5,w);j.position.y=L,b.add(j)});let M=m([[1.7,.42,.42,-.95],[2.8,.36,.38,-.8],[3.9,.28,.3,-.85]],5,w);M.position.y=-1.32,M.rotation.z=-.12,b.add(M);let A=new En;b.add(A);let v=(L,F,j,Z,de,q=12)=>{let se=new pi(F,L,j,q);return se.rotateX(Math.PI/2),se.translate(0,0,Z),x(se,de)};A.add(v(.94,.94,.42,-.12,10132902),v(1,.97,.14,.14,12172486),v(.955,.93,.03,.22,659492));for(let L of[-1,1])for(let F=0;F<4;F++){let j=new Wn(.98-F*.03,.3,.16),Z=.28+F*.42;j.rotateX(-L*Z),j.translate(0,L*(.98+F*.21),-.12-F*F*.09-F*.06),A.add(x(j,F%2?9277592:11054004))}{let L=new pi(.15,.15,.2,7);L.rotateZ(Math.PI/2);let F=x(L,13225172);F.position.set(1.06,0,-.04),A.add(F),A.userData.crown=F}let f=new st(new fs(.77,12),new Xt({fog:!1,map:Jl((L,F)=>{L.fillStyle="#0d2f86",L.fillRect(0,0,F,F),L.translate(F/2,F/2),L.scale(F/64,F/64),L.fillStyle="#e8ead8";for(let j=0;j<12;j++)L.save(),L.rotate(j/12*Fo),L.fillRect(-2,-28,4,j%3?4:8),L.restore();L.translate(0,2.3),L.scale(.84,.84),d1(L)},192,192)}));f.position.z=.245,A.add(f);for(let[L,F,j,Z]of[[.42,.09,.97,15658720],[.64,.07,-.95,15658720]]){let de=new st(new On(F,L).translate(0,L/2-.05,0),new Xt({color:Z,fog:!1}));de.rotation.z=j,de.position.z=.26,A.add(de)}let y=Jl(()=>{},640,480),C=y.image.getContext("2d");y.magFilter=Ft;let P=new st(new On(1,1),new Xt({map:y,transparent:!0,depthTest:!1,fog:!1}));P.renderOrder=50,P.position.z=-.1,e.add(P);let O="";function R(L,F){let j=JSON.stringify([L,F]);if(j!==O){if(O=j,C.clearRect(0,0,640,480),!F){y.needsUpdate=!0;return}for(let[Z,de,q,se,ne,pe="center"]of L)C.font=`700 ${se}px Jost`,C.textAlign=pe,C.fillStyle="rgba(0,0,0,.75)",C.fillText(Z,de+3,q+3),C.fillStyle=ne,C.fillText(Z,de,q);y.needsUpdate=!0}}let _=new G(.55,1.62,3.3),N={yaw:.1,pitch:-.05},k=new Ie,z=0,B=-1,W=.205;return{scene:i,camera:e,arm:b,setHud:R,turn(L,F){N.yaw+=L,N.pitch=Math.max(-.7,Math.min(.6,N.pitch+F))},update(L,F,j,Z,de,q){let se=(j.has("up")?1:0)-(j.has("down")?1:0),ne=(j.has("right")?1:0)-(j.has("left")?1:0),pe=Z<.02?1:0,re=1-Math.exp(-L*9);k.x+=((-Math.sin(N.yaw)*se+Math.cos(N.yaw)*ne)*2.7*pe-k.x)*re,k.y+=((-Math.cos(N.yaw)*se-Math.sin(N.yaw)*ne)*2.7*pe-k.y)*re;let ue=(Ae,lt)=>Math.abs(Ae)>3.6||lt<-5.4||lt>4.1||n.some(([rt,yt,Ct,Zt])=>Ae>rt&&Ae<yt&&lt>Ct&&lt<Zt);ue(_.x+k.x*L,_.z)||(_.x+=k.x*L),ue(_.x,_.z+k.y*L)||(_.z+=k.y*L);let De=k.length();z+=De*L*3.3,e.position.set(_.x,_.y+Math.sin(z*2)*.035*Math.min(1,De)+Math.sin(F*1.1)*.008,_.z),e.rotation.set(N.pitch-Z*.16,N.yaw+Math.sin(F*.35)*.012,Math.cos(z)*.006*Math.min(1,De),"YXZ");let ce=Math.tan(e.fov*Math.PI/360),Ve=W/(ce*de),Ke=Z;b.visible=Ke>.001,b.scale.setScalar(W),b.position.set(-.55*(1-Ke),-1.05*(1-Ke)**1.3,-Ve-.12*(1-Ke)),b.rotation.set(-.9*(1-Ke),.55*(1-Ke),.75*(1-Ke)),A.userData.crown.position.x=1.06+q*.12;let Oe=.1*ce*2;P.scale.set(Oe*Math.min(e.aspect,4/3),Oe*Math.min(1,e.aspect/(4/3)),1),P.position.y=e.aspect<1?-Oe*.22:0;let ot=Math.floor(F*2);ot!==B&&(B=ot,u.forEach(Ae=>Ae(ot)));for(let Ae of p)Ae.visible=Math.sin(F*5+Ae.userData.r*9)>-.2;g.scale.setScalar(.8+.35*Math.sin(F*6)),g.rotation.y=F*3}}}var Uo=i=>440*2**((i-69)/12),f1=[[38,[53,57,60,64]],[34,[53,57,58,62]],[31,[53,58,62,64]],[33,[55,58,61,64]]],p1=[[0,0,.42,1],[6,12,.1,.6],[8,0,.22,.85],[11,7,.12,.7],[14,10,.14,.75]],m1=[[[0,74,1],[3,77,.8],[6,76,.9],[10,73,.8]],[[0,74,.9],[8,69,.6]],[[0,70,1],[3,74,.7],[6,77,.9],[10,76,.7]],[[0,74,.8],[6,72,.6],[8,70,.7]],[[0,79,1],[3,77,.8],[6,74,.9],[10,70,.7]],[[2,69,.6],[6,70,.7],[10,74,.8]],[[0,73,1],[3,76,.8],[6,79,.9],[10,82,1]],[[0,81,1],[1,81,.5],[2,81,.6],[3,81,.7],[4,79,.9],[8,76,.8],[12,73,.8]]],Jm={hero:{pad:.8,bass:.8,lead:.5,perc:.35,cut:16e3},missions:{pad:.5,bass:1,lead:.3,perc:1,cut:16e3},training:{pad:.9,bass:.45,lead:.7,perc:.15,cut:5200},intel:{pad:.9,bass:.7,lead:.5,perc:.2,cut:2600},record:{pad:.7,bass:.7,lead:1,perc:.5,cut:16e3},offduty:{pad:1,bass:.6,lead:.4,perc:0,cut:780},contact:{pad:.8,bass:.5,lead:.8,perc:.25,cut:9e3},secret:{pad:1,bass:0,lead:0,perc:0,cut:1200}};function g1(i){let e=(v,f={},y)=>{let C=i["create"+v]();for(let[P,O]of Object.entries(f))C[P]instanceof AudioParam?C[P].value=O:C[P]=O;return y&&C.connect(y),C},t=e("DynamicsCompressor",{threshold:-9,knee:6,ratio:12,attack:.003,release:.18},i.destination),n=e("Gain",{gain:.9},t),s=e("Gain",{gain:1},n),r=e("Delay",{delayTime:0},s),a=e("BiquadFilter",{type:"lowpass",frequency:16e3,Q:.6},r),o=e("Gain",{gain:.8},n),c=Math.floor(i.sampleRate*2.6),l=i.createBuffer(2,c,i.sampleRate);for(let v=0;v<2;v++){let f=l.getChannelData(v),y=0;for(let C=0;C<c;C++){let P=(1-C/c)**3.2;y+=(Math.random()*2-1-y)*(.25+.6*P),f[C]=y*P}}let u=e("Convolver",{buffer:l}),h=e("Gain",{gain:.55});u.connect(h),h.connect(a);let d=e("Convolver",{buffer:l}),p=e("Gain",{gain:.5});d.connect(p),p.connect(n);let g={};for(let v of["pad","bass","lead","perc"])g[v]=e("Gain",{gain:0},a);g.tick=e("Gain",{gain:1},n);let S=(v,f,y=u)=>{let C=e("Gain",{gain:f},y);v.connect(C)};S(g.pad,.5),S(g.lead,.7),S(g.perc,.35),S(g.tick,.12,d);let x=i.createBuffer(1,i.sampleRate,i.sampleRate);{let v=x.getChannelData(0);for(let f=0;f<v.length;f++)v[f]=Math.random()*2-1}let m=(v,f,y,C,P)=>{let O=e("Gain",{gain:0},P);return O.gain.setValueAtTime(1e-4,v),O.gain.exponentialRampToValueAtTime(Math.max(f,2e-4),v+y),O.gain.exponentialRampToValueAtTime(1e-4,v+y+C),O},b=(v,f,y,C,P,O=0)=>{let R=e("Oscillator",{type:v,detune:O},P);return R.frequency.setValueAtTime(f,y),R.start(y),R.stop(y+C),R},w=(v,f,y,C=1)=>{let P=e("BufferSource",{buffer:x,loop:!0},y);return P.playbackRate.value=C,P.start(v,Math.random()*.5),P.stop(v+f),P},M={pad(v,f,y){let C=e("BiquadFilter",{type:"lowpass",Q:1.2},g.pad);C.frequency.setValueAtTime(320,v),C.frequency.linearRampToValueAtTime(1150,v+y*.55),C.frequency.linearRampToValueAtTime(360,v+y);let P=e("Gain",{gain:0},C);P.gain.setValueAtTime(0,v),P.gain.linearRampToValueAtTime(.036,v+.9),P.gain.setValueAtTime(.036,v+y-.3),P.gain.linearRampToValueAtTime(0,v+y+.9);for(let O of f)for(let R of[-7,6])b("sawtooth",Uo(O),v,y+1,P,R)},bass(v,f,y,C){let P=m(v,.34*C,.006,y+.12,g.bass),O=e("BiquadFilter",{type:"lowpass",Q:5},P);O.frequency.setValueAtTime(900*C+200,v),O.frequency.exponentialRampToValueAtTime(140,v+.22),b("sawtooth",Uo(f),v,y+.3,O),b("sine",Uo(f),v,y+.3,P)},lead(v,f,y){for(let[P,O,R]of[[0,0,1],[1,.011,.6]])for(let[_,N,k]of[[1,.11,1.5],[2.005,.055,.8],[3.02,.035,.45],[5.43,.02,.16]])b("sine",Uo(f)*_,v+O,k+.1,m(v+O,N*y*R,.0015,k,g.lead),P?7:-4);let C=e("BiquadFilter",{type:"bandpass",frequency:3800,Q:1.4},m(v,.07*y,.001,.03,g.lead));w(v,.05,C)},kick(v,f){b("sine",118,v,.4,m(v,.55*f,.002,.3,g.perc)).frequency.exponentialRampToValueAtTime(42,v+.11)},rim(v,f){let y=e("BiquadFilter",{type:"bandpass",frequency:1750,Q:7},m(v,.75*f,.001,.07,g.perc));w(v,.1,y)},shaker(v,f){let y=e("BiquadFilter",{type:"highpass",frequency:7200},m(v,.055*f,.004,.045,g.perc));w(v,.07,y)},anvil(v,f){for(let[y,C]of[[1,1.2],[1.51,.9],[2.32,.7],[3.87,.4]])b("triangle",523*y,v,C+.1,m(v,.07*f,.001,C,g.perc))},tick(v,f){let y=e("BiquadFilter",{type:"bandpass",frequency:f?3100:4300,Q:4.5},m(v,.55,8e-4,.022,g.tick));w(v,.04,y),b("sine",f?1450:1900,v,.03,m(v,.05,8e-4,.02,g.tick))}};return{ctx:i,master:n,music:s,tape:r,lp:a,sfx:o,sfxVerb:d,layer:g,env:m,osc:b,noise:w,node:e,step:(v,f)=>{let y=v%16,C=Math.floor(v/16)%8,P=C>>1,[O,R]=f1[P];y===0&&C%2===0&&M.pad(f,R,16*.125*2);for(let[_,N,k,z]of p1)_===y&&M.bass(f,O+(N===10&&P===3?4:N),k,z);for(let[_,N,k]of m1[C])_===y&&M.lead(f,N,k);(y===0||y===10)&&M.kick(f,y?.7:1),(y===4||y===12)&&M.rim(f,y===12?.9:.6),M.shaker(f,y%4===2?1:.45),y===12&&C%4===3&&M.anvil(f,1),y%8===0&&M.tick(f,y===8)},v:M}}function $m(i=()=>0){let e=null,t=0,n=0,s=0,r="hero",a=localStorage.getItem("watch-muted")==="1",o=!1,c=!1,l=!0,u=null,h=()=>e.ctx.currentTime,d=(b,w,M=.35)=>{b.cancelScheduledValues(h()),b.setTargetAtTime(w,h(),M)},p=()=>{e&&d(e.master.gain,a||o||document.hidden?0:.9,.08)},g=b=>{let w=Jm[r];for(let M of["pad","bass","lead","perc"])d(e.layer[M].gain,l?w[M]:0,b);d(e.lp.frequency,w.cut,b),!l&&d(e.lp.frequency,16e3,b)};function S(){if(!c){if(s<h()-.1){let b=Math.ceil((h()-s)/.125);n+=b,s+=b*.125}for(;s<h()+.18;)e.step(n,s),n++,s+=.125}}function x(){let b=i();n=0,s=h()+(b<.08?.05:1-b)}document.addEventListener("visibilitychange",p);let m={get muted(){return a},get running(){return!!e},get stopped(){return c},get track(){return u},song(b){m.unlock(),!(!e||u)&&(u=new Audio(b),u.loop=!0,u.onplaying=()=>{l=!1,g(.3)},u.onerror=()=>{l=!0,g(.3)},e.ctx.createMediaElementSource(u).connect(e.node("Gain",{gain:.55},e.tape)),u.play().catch(()=>{}))},unlock(){if(!e){let b=window.AudioContext||window.webkitAudioContext;if(!b)return;e=g1(new b),e.master.gain.value=a?0:.9}e.ctx.state!=="running"&&e.ctx.resume()},play(){m.unlock(),!(!e||t)&&(g(.5),x(),t=setInterval(S,40),S())},section(b){r=Jm[b]?b:"hero",e&&g(.6)},mute(b){a=b,localStorage.setItem("watch-muted",b?"1":"0"),p()},duck(b){o=b,p()},stop(){if(!e||c)return;c=!0,setTimeout(()=>{c&&u?.pause()},1600);let b=new Float32Array(64),w=1.5;for(let M=0;M<64;M++)b[M]=.72*(M/63)**2;e.tape.delayTime.cancelScheduledValues(h()),e.tape.delayTime.setValueCurveAtTime(b,h(),w),e.music.gain.setTargetAtTime(0,h()+w*.55,.22)},restart(){if(!e||!c)return;c=!1,u?.play().catch(()=>{});let b=h();e.tape.delayTime.cancelScheduledValues(b),e.tape.delayTime.setValueAtTime(0,b+.02),e.music.gain.cancelScheduledValues(b),e.music.gain.setTargetAtTime(1,b+.03,.05),x()},click(b=1){if(!e)return;let w=h();e.noise(w,.03,e.node("BiquadFilter",{type:"bandpass",frequency:5200+Math.random()*900,Q:5},e.env(w,.38*b,6e-4,.013,e.sfx))),e.osc("sine",2400,w,.02,e.env(w,.035*b,6e-4,.012,e.sfx))},pusher(b){if(!e)return;let w=h();for(let[M,A,v]of b?[[0,1900,.5],[.028,3400,1]]:[[0,2700,.35]])e.noise(w+M,.05,e.node("BiquadFilter",{type:"bandpass",frequency:A,Q:4},e.env(w+M,.8*v,6e-4,.018,e.sfx))),e.osc("sine",A*.42,w+M,.04,e.env(w+M,.08*v,6e-4,.022,e.sfx))},crown(){if(!e)return;let b=h();for(let[w,M]of[[0,2600],[.055,1500]])e.noise(b+w,.06,e.node("BiquadFilter",{type:"bandpass",frequency:M,Q:3},e.env(b+w,.9,.001,.04,e.sfx)))},whoosh(b=.7){if(!e)return;let w=h(),M=e.node("BiquadFilter",{type:"bandpass",Q:1.1},e.env(w,.35,b*.5,b*.6,e.sfx));M.frequency.setValueAtTime(240,w),M.frequency.exponentialRampToValueAtTime(2600,w+b*.6),M.frequency.exponentialRampToValueAtTime(300,w+b*1.1),e.noise(w,b*1.2,M)},laser(b){if(!e)return;let w=h(),M=e.node("Gain",{gain:0},e.sfx);M.gain.setValueAtTime(0,w),M.gain.linearRampToValueAtTime(.1,w+.05),M.gain.setValueAtTime(.1,w+b-.06),M.gain.linearRampToValueAtTime(0,w+b);let A=e.node("BiquadFilter",{type:"bandpass",frequency:2100,Q:1.8},M);for(let f of[-9,0,11])e.osc("sawtooth",466,w,b,A,f);let v=e.node("BiquadFilter",{type:"highpass",frequency:5200},M);e.noise(w,b,v)},clank(){if(!e)return;let b=h();for(let[w,M]of[[0,1],[.13,.5],[.21,.28]])for(let[A,v]of[[311,.9],[523,.7],[847,.5],[1423,.35],[2291,.2]]){let f=e.env(b+w,.11*M,.001,v,e.sfx);f.connect(e.sfxVerb),e.osc("triangle",A*(1+w*.03),b+w,v+.1,f)}},generation(b){if(!e)return;let w=h();[62,69,74,77,81].slice(0,b+1).forEach((M,A)=>e.osc(b<2?"square":b<3?"triangle":"sine",Uo(M),w+A*.02,.5,e.env(w+A*.02,b<2?.035:.08,.003,.35,e.sfx)))}};return m}var Zm=Math.PI*2;function Td(i,e,t){let n=i.width,s=i.height,r=i.getContext("2d");r.globalCompositeOperation="source-over",r.clearRect(0,0,n,s);let a=r.createLinearGradient(0,0,n,s);[[0,"#a5a9b0"],[.3,"#6d7178"],[.52,"#c3c6cc"],[.75,"#73777e"],[1,"#494c52"]].forEach(([u,h])=>a.addColorStop(u,h)),r.fillStyle=a,r.fillRect(0,0,n,s);for(let u=0;u<s*1.4;u++)r.globalAlpha=Math.random()*.1,r.fillStyle=Math.random()>.5?"#fff":"#000",r.fillRect(Math.random()*n-n*.3,Math.random()*s,n*(.3+Math.random()),1);r.globalAlpha=1,r.strokeStyle="rgba(255,255,255,.35)",r.lineWidth=2,r.strokeRect(1,1,n-2,s-2);for(let[u,h]of[[.035,.055],[.965,.055],[.035,.945],[.965,.945]]){let d=s*.022,p=u*n,g=h*s,S=r.createRadialGradient(p-d*.4,g-d*.4,0,p,g,d);S.addColorStop(0,"#e9ebee"),S.addColorStop(1,"#4b4e54"),r.fillStyle=S,r.beginPath(),r.arc(p,g,d,0,Zm),r.fill(),r.strokeStyle="#2b2d31",r.lineWidth=d*.28;let x=u*9+h*5;r.beginPath(),r.moveTo(p-Math.cos(x)*d*.75,g-Math.sin(x)*d*.75),r.lineTo(p+Math.cos(x)*d*.75,g+Math.sin(x)*d*.75),r.stroke()}let o=s*.17;r.textAlign="center",r.textBaseline="middle",r.font=`600 ${o}px Jost`,r.letterSpacing=`${o*.1}px`;let c=n*.76/r.measureText(e.toUpperCase()).width;c<1&&(o*=c,r.font=`600 ${o}px Jost`,r.letterSpacing=`${o*.1}px`);let l=o*.025;for(let[u,h,d]of[[-l,-l,"rgba(0,0,0,.55)"],[l,l,"rgba(255,255,255,.55)"],[0,0,"rgba(52,55,61,.92)"]])r.fillStyle=d,r.fillText(e.toUpperCase(),n/2+u+o*.05,s/2+h);r.letterSpacing="0px",t&&(r.globalCompositeOperation=t==="keep"?"destination-in":"destination-out",Qm(r,n,s),r.fillStyle="#000",r.fill(),r.globalCompositeOperation="source-over")}var Zl=.075;function Qm(i,e,t,n=1){let s=e*Zl*.75,r=t*Zl*1.15,a=e-2*s,o=t-2*r,c=t*.07;if(i.beginPath(),n>=1){i.roundRect(s,r,a,o,c);return}for(let l=0,u=Math.ceil(n*160);l<=u;l++){let h=$l(Math.min(l/160,n),e,t);l?i.lineTo(h.x,h.y):i.moveTo(h.x,h.y)}}function $l(i,e,t){let n=e*Zl*.75,s=t*Zl*1.15,r=e-2*n,a=t-2*s,o=2*(r+a),c=(i+0)%1*o;return c<r?{x:n+c,y:s}:(c-=r,c<a?{x:n+r,y:s+c}:(c-=a,c<r?{x:n+r-c,y:s+a}:(c-=r,{x:n,y:s+a-c})))}function e0(i){let e=i.getContext("2d"),t=null,n=[],s=1,r=()=>{s=Math.min(devicePixelRatio||1,2),i.width=innerWidth*s,i.height=innerHeight*s};return r(),addEventListener("resize",r),{get busy(){return!!t},cancel(){t=null,n=[],e.clearRect(0,0,i.width,i.height)},cut(a,o){return new Promise(c=>{t={frame:a,seconds:o,t:0,done:c}})},update(a,o){if(!t&&!n.length)return!1;if(e.setTransform(s,0,0,s,0,0),e.clearRect(0,0,innerWidth,innerHeight),e.globalCompositeOperation="lighter",t){t.t=Math.min(1,t.t+a/t.seconds);let c=t.frame.getBoundingClientRect(),l=$l(t.t,c.width,c.height),u=c.left+l.x,h=c.top+l.y;e.lineCap="round",e.lineJoin="round";let d=t.t;for(let g=0;g<46;g++){let S=d-(g+1)*.007,x=d-g*.007;if(x<=0)break;let m=$l(Math.max(S,0),c.width,c.height),b=$l(x,c.width,c.height),w=1-g/46;e.strokeStyle=`rgba(255,${Math.floor(60+190*w*w)},${Math.floor(150*w**4)},${w})`,e.lineWidth=1.5+3*w,e.beginPath(),e.moveTo(c.left+m.x,c.top+m.y),e.lineTo(c.left+b.x,c.top+b.y),e.stroke()}e.globalCompositeOperation="source-over",e.save(),e.translate(c.left,c.top),Qm(e,c.width,c.height,Math.max(0,d-.3)),e.strokeStyle="rgba(10,6,4,.85)",e.lineWidth=2,d>.3&&e.stroke(),e.restore(),e.globalCompositeOperation="lighter";let p=.8+Math.random()*.4;for(let[g,S]of[[14,`rgba(255,20,10,${.1*p})`],[6,`rgba(255,30,18,${.35*p})`],[1.8,"rgba(255,220,210,1)"]])e.strokeStyle=S,e.lineWidth=g,e.beginPath(),e.moveTo(o.x,o.y),e.lineTo(u,h),e.stroke();for(let[g,S,x]of[[u,h,46*p],[o.x,o.y,26*p]]){let m=e.createRadialGradient(g,S,0,g,S,x);m.addColorStop(0,"rgba(255,240,225,1)"),m.addColorStop(.2,"rgba(255,90,40,.65)"),m.addColorStop(1,"rgba(255,20,0,0)"),e.fillStyle=m,e.fillRect(g-x,S-x,x*2,x*2)}for(let g=0;g<5;g++){let S=Math.random()*Zm,x=90+Math.random()*380;n.push({x:u,y:h,vx:Math.cos(S)*x,vy:Math.sin(S)*x-140,l:.35+Math.random()*.6,t:0})}if(t.t>=1){let g=t.done;t=null,g()}}n=n.filter(c=>(c.t+=a)<c.l);for(let c of n){c.vy+=1300*a;let l=c.x,u=c.y;c.x+=c.vx*a,c.y+=c.vy*a;let h=1-c.t/c.l;e.strokeStyle=`rgba(255,${Math.floor(120+120*h)},${Math.floor(120*h*h)},${h})`,e.lineWidth=.6+1.5*h,e.beginPath(),e.moveTo(l,u),e.lineTo(c.x+c.vx*.012,c.y+c.vy*.012),e.stroke()}return!t&&!n.length&&e.clearRect(0,0,innerWidth,innerHeight),!0}}}var t0=(i,e)=>Object.assign(document.createElement("canvas"),{width:i,height:e});function Ad(i){let e=Math.round(i.clientWidth*Math.min(devicePixelRatio,2)),t=Math.round(e*.625);if(!e||i.dataset.w===String(e)||i.classList.contains("done"))return;i.dataset.w=e;let n=i.querySelector(".frame"),s=i.querySelector(".slab"),r=t0(e,t),a=t0(e,t);Td(r,i.dataset.name),Td(a,i.dataset.name,"keep");for(let[o,c]of[[n,"destination-out"],[s,"destination-in"]]){o.width=e,o.height=t;let l=o.getContext("2d");l.drawImage(r,0,0),l.globalCompositeOperation=c,l.drawImage(a,0,0)}}var vr={from:"2025-12-28",to:"2026-12-28",total:6159,active:257,streak:34,best:{date:"2026-12-25",count:204},repos:34,days:[0,0,0,0,0,0,0,0,2,2,0,2,6,0,2,13,3,1,0,7,0,0,11,0,0,0,6,0,0,0,2,0,0,0,1,3,1,0,0,1,4,0,0,0,0,0,0,2,0,1,5,0,0,2,0,0,4,0,0,0,0,0,0,12,0,2,0,0,2,0,0,0,0,1,9,7,0,0,0,13,13,0,0,0,6,24,17,19,12,3,0,0,1,5,0,0,0,0,0,0,0,0,0,0,0,0,4,0,0,0,0,0,3,19,2,0,0,0,0,0,0,0,0,8,9,6,0,4,14,10,2,2,0,0,0,5,21,10,8,3,13,15,17,2,1,17,30,1,28,19,16,12,7,2,26,64,20,44,40,58,12,30,28,5,11,11,3,1,0,18,13,12,7,4,6,6,14,44,47,20,34,3,3,17,43,49,57,63,47,9,33,44,31,34,20,21,4,28,58,10,38,43,1,0,18,26,11,5,20,0,0,14,51,52,29,31,5,0,12,1,29,22,37,16,4,39,20,53,66,44,18,2,20,47,18,12,61,31,59,44,73,36,24,3,24,0,11,5,10,32,10,26,23,7,11,1,3,3,3,0,18,51,27,49,26,14,0,38,37,39,17,17,4,10,11,6,11,1,10,0,0,5,4,1,4,13,21,11,10,5,2,0,0,2,1,1,0,27,21,47,39,0,33,17,79,12,17,61,9,5,61,1,5,0,87,0,0,4,0,0,0,86,1,6,27,0,12,55,88,81,82,78,32,120,101,40,24,4,38,37,6,1,0,0,18,31,81,77,5,21,85,129,64,10,23,15,44,0,24,31,117,142,204,56,14,65]};var _r=(i,e,t,n=2026)=>({section:i,hour:e,slug:i,title:t,year:n}),Kn=[_r("hero",4+50/60,"Vidhan Mertiya"),_r("training",6,"Education",2022),_r("record",9,"Work"),_r("missions",12,"Projects"),_r("intel",22.5,"GitHub"),_r("offduty",23,"Off duty"),_r("contact",24,"Contact")],n0=i=>13+i,i0=i=>{let e=Math.round($t(i,24)-13);return $t(i,24)>=12.5&&e<gr.length&&$t(i,24)<22.25?e:-1},Rt=Kn.length,$t=(i,e)=>(i%e+e)%e;var Ql=i=>Kn.findIndex(e=>e.section===i),Pd=i=>{let e=Kn.findIndex(t=>t.slug===i);return e>0?e:Ql(i)},Gn=(i,e,t)=>i+t*Math.round((e-i)/t);function Oo(i){let e=Math.floor(i),t=Kn[$t(e,Rt)].hour,n=Kn[$t(e+1,Rt)].hour;return t+(Gn(n,t,24)-t)*(i-e)}var Cd=Kn.map((i,e)=>{let t=Kn[(e+1)%Rt].hour;return Gn(t,i.hour,24)-i.hour}),b1=Cd.reduce((i,e)=>i+e,0);function Id(i){let e=Math.floor(i),t=$t(e,Rt);return Math.floor(e/Rt)*b1+Cd.slice(0,t).reduce((n,s)=>n+s,0)+Cd[t]*(i-e)}var Rd=[[0,0],[Kn[0].hour,1.5],[5.3,3.5],[5.42,5.3],[6,6]],s0=i=>{let e=$t(i,24);if(e>=6)return e;let t=Rd.findIndex(o=>o[0]>e),[n,s]=Rd[t-1],[r,a]=Rd[t];return s+(a-s)*(e-n)/(r-n)};function r0(i,e){let t=$t(i,24);t<6&&(t=t<3?24:6);let n=1;for(;n<Rt-1&&Kn[n+1].hour<=t;)n++;return Gn(n,e,Rt)}var Je=(i,e=document)=>e.querySelector(i),Ji=(i,e=document)=>[...e.querySelectorAll(i)],Ri=document.body,Hs=Math.PI*2,eu=Hs/6,Ld=Ql("missions"),yr=matchMedia("(pointer: coarse)").matches,Bt=matchMedia("(prefers-reduced-motion: reduce)").matches,zs=i=>{navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(i)},tu=i=>new Promise(e=>setTimeout(e,i*1e3)),xn=(i,e,t)=>Math.max(e,Math.min(t,i)),Mr=(i,e,t)=>i+(e-i)*t,a0=i=>i*i*(3-2*i);function o0(i){console.error(i),Hn("PLAIN",String(i?.stack||i)),Ro(),Ri.classList.add("plain"),Ri.dataset.phase="watch",Ji("[inert]").forEach(e=>e.inert=!1)}v1().catch(o0);var iu={rx:0,ry:0,rz:0,d:13,e:0,u:0,bx:0,by:3,side:0,up:0,lamp:1,spot:1,lume:0,water:0,type:0,year:0,fx:0,fy:0,fz:0},va={front:{d:12},hero:{rx:-.34,ry:.3,rz:-.07,d:13.2,type:1,lamp:1.4,spot:1.15},training:{rx:-.12,ry:-.4,rz:.05,d:13.6,side:.95},record:{rx:-.62,ry:.4,rz:.1,d:8.8,side:1.26,fx:-.42,fy:.05,fz:.1},project:{rx:-.52,ry:.16,rz:.1,d:6.6,e:1,u:1,side:1.05,up:.42,lamp:1.2},missions:{rx:-.98,ry:.12,rz:.34,d:19.4,e:1,side:1,up:.05,fz:1.75,lamp:1.8},intel:{rx:-.38,ry:-.2,rz:0,d:18.5,side:.98,lamp:.55,spot:.5,lume:.35,year:1},offduty:{rx:-.22,ry:-.42,rz:.1,d:10.6,side:1.1,lamp:.27,spot:.08,lume:1,water:1},contact:{rx:-.14,ry:Math.PI+.26,d:11.4,side:1},secret:{rx:-.16,ry:.2,d:15.2,side:1,lamp:1.5,spot:0,lume:.12,water:1}},nu=Object.keys(iu),ko=i=>({...iu,...i});async function v1(){let i={at:performance.now(),sec:new Date().getSeconds()};if(!xi)throw new Error("This device gets the normal page.");let e=am(Je("#stage"),{mobile:bi}),{scene:t,camera:n,post:s}=e,r=s.uniforms;await document.fonts.load("700 20px Jost");let a=null,o=null,c=null,l=null,u=location.hash.slice(1),h=Ji(".project").findIndex(I=>I.id===`project-${u}`),d=h>=0?Ld:Pd(u),p=bi||d>0||Bt,g=I=>{R.loaded=I,Je("#load b").textContent=`${Math.round(I*100)}%`},S=0,x=(async()=>{await e.breathe(),await e.breathe(),o=await e.openWorld(),Hn("world ready"),g(.2);let I=await Km({cube:o.cube,renderer:e.renderer,key:e.key},{mobile:bi});Hn("model ready"),g(.35),bi&&(S=setTimeout(()=>Co("programs too slow"),3e4)),I.root.add(b),c=Kn.map(Qe=>ko(va[Qe.section])),l=I.gears.map(({base:Qe,view:_t})=>ko({...va.project,d:_t,fx:Qe.x,fy:Qe.y,fz:Qe.z,bx:Qe.x-.35,by:Qe.y+3.05}));let Y=I.P.movement;Y.removeFromParent(),t.add(I.root),bi&&(I.root.visible=!1);let ee=n,Re=s.target;if(await e.warm([t],ee,Re,Qe=>g(.35+Qe*(p?.65:.5)*.99)),Hn("watch programs ready"),!p)for(let Qe of[1,2,3])I.generation(Qe),await e.warm([I.root],ee,Re);I.generation(4),Hn("all generations ready"),g(1),clearTimeout(S),I.root.visible=!0,a=I,I.root.add(Y),e.warm([Y],ee,Re).then(()=>Hn("movement programs ready"))})(),m=Dm();t.add(...m.meshes);let b=Lm(vr.days),w=Je("#day"),M=w.textContent,A=-2,v=p?null:Ym(),f=$m(()=>(performance.now()-i.at)/1e3%1),y=e0(Je("#beam"));t.add(n);let C=Cm(n),P=Pm(bi?60:160);t.add(P.mesh);let O=new eo(16777215,3359829,0);t.add(O);let R={phase:p?"boot":"level",stop:0,sheet:"",open:-1,wheelOut:-1,gen:4,loaded:0,raise:0,raiseTo:0,crown:0,crownTo:0,flash:0},_={pos:0,v:0,to:0,idle:0,dir:0,off:0,held:null,pose:0},N=new Set,k={x:0,y:0,sx:0,sy:0,used:!1},z=[];for(let I of Ji(".card"))z[+I.dataset.stop]=I;let B=Ji(".project"),W=()=>Kn[R.stop],L=()=>innerWidth/innerHeight<1||innerWidth<=860&&innerHeight>480;function F(I,{focus:Y=!1}={}){ue(),R.wantFocus=Y,Mt(""),_.to=Gn(I,_.to,Rt),_.idle=9}function j(I){ue(),W().section!=="missions"&&F(Ld),Mt(B[I].id)}function Z(I,Y=!0){if(R.open>=0)return j($t(R.open+I,B.length));ue(),R.wantFocus=Y,Mt(""),_.to=Math.round(_.to)+I,_.idle=9}function de(I){let Y=Do.indexOf(W().section);F(Ql(Do[$t(Y<0?I>0?0:5:Y+I,6)]),{focus:!0})}let q=0,se=0;function ne(I){if(R.set)return De(I*.45);let Y=performance.now();if(R.open>=0){q=Y-se>400?0:q,se=Y,q+=Math.abs(I),q>.6&&(Mt(""),q=0);return}if(Y-se<500){se=Math.max(se,Y-350);return}Mt(""),_.dir=Math.sign(I)||_.dir,_.to+=I,_.idle=0}let pe={a:0,to:0,notch:0};function re(){R.set||R.phase!=="watch"||(Mt(""),R.set=!0,R.crownTo=1.5,_.to=_.pos,f.crown(),f.stop(),zs(12))}function ue(){R.set&&(R.set=!1,R.crownTo=0,_.to=Math.round(_.to),_.idle=9,f.crown(),f.restart(),zs(12))}function De(I){_.to+=I,_.idle=9,pe.to-=I*7;let Y=Math.round(_.to*14);Y!==pe.notch&&(pe.notch=Y,f.click(.5),zs(4))}let ce={on:!1,ms:0,at:0,seen:new Set,done:0,text:""},Ve=Je("#spent"),Ke=Object.fromEntries(Kn.map(I=>[I.section,I.title]));function Oe(I){I==="hero"||ce.seen.has(I)||(ce.seen.add(I),Je(`#rail li[data-section="${I}"]`).dataset.seen="",ce.seen.size===Do.length&&(ce.done=ce.ms))}function ot(){let I=Math.floor((ce.on&&ce.done||ce.ms)/1e3),Y=Math.floor(I/60),ee=Y?`${Y} min ${I%60} s`:`${I} s`,Re=Do.filter(_t=>!ce.seen.has(_t)).map(_t=>Ke[_t]),Qe=ce.on?ce.done?`Mission complete in ${ee}.`:`${ee} on the mission. Still to find: ${Re.join(", ")}.`:`You spent ${ee} with me.`;Qe!==ce.text&&(ce.text=Qe,Ve.textContent=Qe,Ve.classList.toggle("done",ce.on&&!!ce.done))}let Ae=Ji("[data-job]"),lt=-1,rt=-1;function yt(I){I!==lt&&(lt=I,Ae.forEach((Y,ee)=>Y.classList.toggle("on",ee===I)),Ae[0].parentNode.classList.toggle("one",I>=0),I>=0&&f.click(.6))}let Ct=I=>{rt=rt===I?-1:I,yt(rt)};Ae.forEach((I,Y)=>{I.addEventListener("pointerenter",ee=>{ee.pointerType!=="touch"&&yt(Y)}),I.addEventListener("pointerleave",()=>yt(rt)),I.addEventListener("focusin",ee=>{ee.target.matches(":focus-visible")&&yt(Y)}),I.addEventListener("focusout",()=>yt(rt)),I.addEventListener("click",()=>Ct(Y))});let Zt=()=>{_.to=_.dir>0?Math.ceil(_.to-.18):Math.floor(_.to+.18)};function cn(I){let Y=Kn[I],ee=W();yr&&(k.used=!1),R.stop=I,z.forEach((Re,Qe)=>Re.inert=Qe!==I||!!R.sheet),Ji("#rail a").forEach(Re=>Re.setAttribute("aria-current",String(+Re.dataset.stop===I))),Ji("#rail li").forEach(Re=>Re.toggleAttribute("data-on",Re.dataset.section===Y.section)),Y.section!=="record"&&(rt=-1,yt(-1)),ee.section==="missions"&&Y.section!=="missions"&&X(!1),Y.section!==ee.section&&f.section(Y.section),f.click(1),zs(8),be(!1)}function hn(I){let Y=B.findIndex(Re=>Re.id===`project-${I}`),ee=Pd(I);Y>=0?j(Y):ee>0&&F(ee)}function V(){let I=W();Oe(I.section),history.replaceState(null,"",I.section==="hero"?location.pathname:`#${I.slug}`),Je("#say").textContent=I.section==="hero"?I.title:`${String(I.hour%24).padStart(2,"0")}:00, ${I.title}`,R.wantFocus&&(R.wantFocus=!1,Je("h2",z[R.stop])?.focus({preventScroll:!0}))}function Mt(I){if(R.sheet!==I){if(R.open>=0&&(E(),y.cancel(),Mn.uPip.value=0,be(!1),Je(".plate",B[R.open]).classList.remove("busy"),Je("video",B[R.open])?.pause()),R.sheet=I,Ri.classList.toggle("secret",I==="secret"),R.open=B.findIndex(Y=>Y.id===I),Dt.fill(9),ae(-1),R.open>=0){let Y=B[R.open],ee=Je("video",Y);history.replaceState(null,"",`#${Y.id.slice(8)}`),Ad(Je(".plate",Y)),Je(".plate",Y).classList.contains("done")&&ee?.play().catch(()=>{}),f.click(1)}for(let Y of Ji(".sheet"))Y.classList.toggle("on",Y.id===I),Y.inert=Y.id!==I;z.forEach((Y,ee)=>Y.inert=ee!==R.stop||!!I),I||V(),f.section(I==="secret"?I:W().section),I&&Je(`#${I} h2`).focus({preventScroll:!0})}}let We={a:eu/2,v:0,to:eu/2,held:!1,aim:!1,notch:0,last:0},St=-2.21;function be(I){We.aim=I}function Gt(){return Gn(We.aim?St:eu/2,We.a,Hs)}function qe(I){let Y=Math.round(We.a/(Hs/60));Y!==We.notch&&(We.notch=Y,I-We.last>.022&&(We.last=I,f.click(We.held?1:.4),We.held&&zs(6)))}async function Ye(I){if(I.classList.contains("done")||I.classList.contains("busy"))return;I.classList.add("busy"),f.unlock();let Y=Je("video",I);if(Y&&(Y.preload="auto"),!Bt){if(be(!0),await tu(.8),!I.classList.contains("busy"))return;Mn.uPip.value=1,f.laser(1.9),await y.cut(I,1.9),Mn.uPip.value=0,be(!1)}I.classList.remove("busy"),I.classList.add("done"),Je(".slab",I).classList.add("fall"),Y?.play().catch(()=>{}),await tu(.62),f.clank(),zs(35)}B.forEach((I,Y)=>{Je(".cut",I).addEventListener("click",()=>Ye(Je(".plate",I))),Je(".all",I).addEventListener("click",()=>{Mt(""),Je(`#rest [data-project="${Y}"]`)&&X(!0),setTimeout(()=>Je(`[data-project="${Y}"]`).focus({preventScroll:!0}),80)}),Je(".wheel",I).addEventListener("click",()=>R.wheelOut===Y?E():D(Y))});function D(I){R.wheelOut=I,f.crown(),f.stop(),Ri.classList.add("stopped"),Je(".wheel",B[I]).textContent="The watch stopped. Put the wheel back"}function E(){R.wheelOut<0||(Je(".wheel",B[R.wheelOut]).textContent="Remove this wheel",R.wheelOut=-1,f.crown(),f.restart(),Ri.classList.remove("stopped"))}function X(I){Je("#rest").hidden=!I,Je("#more").hidden=I,Je("#more").setAttribute("aria-expanded",String(I))}Je("#more").addEventListener("click",()=>{X(!0),f.click(1),Je("#rest button").focus({preventScroll:!0})});let he=-1;function ae(I){I!==he&&(he=I,I>=0&&f.click(.5))}Ji("[data-project]").forEach(I=>{let Y=+I.dataset.project;I.addEventListener("click",()=>j(Y));for(let ee of["pointerenter","focus"])I.addEventListener(ee,()=>ae(Y));for(let ee of["pointerleave","blur"])I.addEventListener(ee,()=>ae(-1))}),Je("#copy").addEventListener("click",async I=>{let Y=I.currentTarget;try{await navigator.clipboard.writeText(ws.email),Y.textContent="Copied"}catch{Y.textContent=ws.email}setTimeout(()=>Y.textContent="Copy the address",2200)});let ye=()=>{Je("#sound").setAttribute("aria-pressed",String(!f.muted))};function Me(){f.section(R.sheet==="secret"?"secret":W().section),f.play(),f.song("/watch/assets/song.mp3")}function ie(){f.running?f.mute(!f.muted):(f.mute(!1),Me()),ye()}Je("#sound").addEventListener("click",ie),Je("#leave").addEventListener("click",()=>F(0)),Je(".mark").addEventListener("click",I=>{I.preventDefault(),F(0)});function Q(){R.phase==="level"&&(R.phase="wrist",Ri.dataset.phase="wrist",R.raiseTo=1,f.unlock(),f.whoosh(.8),Je("#act").textContent="Enter the site",ce.on=!0)}let oe=ko(va.front),Le=Object.fromEntries(nu.map(I=>[I,0])),U={t:9};async function te(){if(!(R.phase!=="wrist"||R.raise<.7||R.loaded<1)){R.phase="upgrade",Ri.dataset.phase="upgrade",R.crownTo=1,f.crown(),await Promise.all([x,tu(.28)]),Object.assign(oe,vt(ko(va.front),{}));for(let I of nu)Le[I]=0;i.at=performance.now(),Me();for(let I=1;I<=4;I++)le(I),f.generation(I),R.flash=I===4?.7:.3,zs(12),I<4&&await tu(1);Xe(0)}}function le(I){R.gen=I,a.generation(I),O.intensity=I<3?1.6:0}let ge=yr||localStorage.getItem("watch-moved")==="1";function xe(){setTimeout(()=>{!ge&&R.phase==="watch"&&!R.sheet&&Je("#keys").classList.add("on")},900)}function Te(I){if(ge||R.phase!=="watch"||I.repeat||I.ctrlKey||I.metaKey||I.altKey)return;let Y=Je("#keys").classList;I.type==="wheel"||I.code.startsWith("Arrow")?(ge=!0,localStorage.setItem("watch-moved","1"),Y.remove("on")):["Enter","Space","Escape"].includes(I.code)&&Y.remove("on")}for(let I of["wheel","keydown"])addEventListener(I,Te,{passive:!0});Je("#keys").addEventListener("click",()=>Je("#keys").classList.remove("on"));function Xe(I){I||xe(),R.phase="watch",Ri.dataset.phase="watch",R.crownTo=0,le(4),U.t=Bt?9:0,_.pos=_.to=I,_.idle=9,R.stop=0,we(),cn(I),I&&V()}async function fe(){R.phase==="watch"||R.phase==="upgrade"||(f.unlock(),Je("#skip").disabled=!0,R.loaded<1&&(Je("#skip").textContent="Loading"),await x,!(R.phase==="watch"||R.phase==="upgrade")&&(Me(),Xe(0)))}Je("#skip").addEventListener("click",fe),Je("#act").addEventListener("click",()=>R.phase==="level"?Q():te());let Ue={x:[],left:0,width:1},Ne="";function we(){let I=Je("#rail").getBoundingClientRect();Ue.left=I.left,Ue.width=I.width,Ji("#rail a").forEach(ee=>Ue.x[+ee.dataset.stop]=ee.getBoundingClientRect().left-I.left),Ue.x[0]=Ue.x[1]-40;let Y=z[1];Ri.style.setProperty("--ox",`${innerWidth*.28-Y.offsetLeft}px`),R.open>=0&&Ad(Je(".plate",B[R.open]))}function nt(I){I-=Ue.left;let Y=1;for(;Y<Rt-1&&Ue.x[Y+1]<I;)Y++;let ee=Ue.x[Y],Re=Y<Rt-1?Ue.x[Y+1]:Ue.width;return xn(Y+xn((I-ee)/(Re-ee),0,1),1,Rt-1)}{let I=Je("#rail"),Y=!1;I.addEventListener("dragstart",ee=>ee.preventDefault()),I.addEventListener("pointerdown",ee=>{R.phase==="watch"&&(Y=!0,I.setPointerCapture(ee.pointerId))}),I.addEventListener("pointermove",ee=>{Y&&(Mt(""),_.to=Gn(nt(ee.clientX),_.to,Rt),_.idle=-1e9)}),I.addEventListener("pointerup",ee=>{Y&&(Y=!1,_.idle=9,F(Math.round(nt(ee.clientX)-.35)))}),I.addEventListener("pointercancel",()=>{Y=!1,_.idle=1}),I.addEventListener("click",ee=>{let Re=ee.target.closest("a");Re&&(ee.preventDefault(),ee.detail===0&&F(+Re.dataset.stop,{focus:!0}))})}let Dt=new Float32Array(Rt).fill(9);function Rn(I){for(let Y=0;Y<Rt;Y++){let ee=Y-$t(_.pos,Rt);ee>Rt/2&&(ee-=Rt),ee<-Rt/2&&(ee+=Rt);let Re=xn(ee,-1,1),Qe=z[Y];if(Math.abs(Re-Dt[Y])<4e-4&&Dt[Y]!==9)continue;Dt[Y]=Re;let _t=R.sheet?0:xn(1-Math.abs(Re)*(I?1.15:1.7),0,1);Qe.style.opacity=_t,Qe.style.visibility=_t>0?"visible":"hidden",_t>0&&(Qe.style.transform=Y===0?`translate3d(0, ${Re*60}px, 0)`:I?`translate3d(${Re*104}%, 0, 0)`:`translate3d(0, -50%, 0) rotate(${Re*30}deg)`)}}let $i=new so,Es=new Ie,yi=Je("#stage"),me=new G,ze={x:0,y:0,vx:0,vy:0};function bt(I,Y){if(R.phase!=="watch")return null;Es.set(I/innerWidth*2-1,1-Y/innerHeight*2),$i.setFromCamera(Es,n);let ee=$i.intersectObjects(oe.e>.5?a.gears.map(Re=>Re.hit):a.hits,!1).find(Re=>Re.object.userData.kind!=="job"||Re.object.parent.scale.x>.5);return ee?ee.object.userData:null}let it=I=>(I.project(n),{x:(I.x+1)/2*innerWidth,y:(1-I.y)/2*innerHeight});function Et(I,Y){let ee=it(a.root.getWorldPosition(me)),Re=it(a.root.localToWorld(me.set(0,1,0))),Qe=it(a.root.localToWorld(me.set(1,0,0))),_t=Qe.x-ee.x,Jt=Re.x-ee.x,ts=Qe.y-ee.y,ns=Re.y-ee.y,is=_t*ns-Jt*ts||1,Pi=I-ee.x,Cn=Y-ee.y,ss=(ns*Pi-Jt*Cn)/is,Bo=(_t*Cn-ts*Pi)/is;return{angle:Math.atan2(ss,Bo),radius:Math.hypot(ss,Bo)}}let je={on:!1,used:!1,ms:0,at:0,gap:0,hand:0},Sn={gap:0},Kt={pusher_start:0,pusher_reset:0},Vt="";function Qt(I){I==="pusher_start"?(je.on=!je.on,je.used||(je.used=!0,je.ms=0)):(je.on||(je.used=!1),je.ms=0,Se.counter=$t(Se.counter,10))}let at=null;yi.addEventListener("pointerdown",I=>{yi.setPointerCapture(I.pointerId);let Y=bt(I.clientX,I.clientY),ee=R.phase==="watch"&&Math.cos(oe.ry)>.5;at={kind:R.phase!=="watch"?"look":Y?.kind==="bezel"&&ee?"bezel":Y?.kind==="dial"&&ee?"hand":Y?.kind==="crown"?"crown":I.pointerType==="touch"?"swipe":"orbit",hit:Y,x:I.clientX,y:I.clientY,moved:0,last:0,touch:I.pointerType==="touch"},Y?.kind.startsWith("pusher")&&(Vt=Y.kind,f.unlock(),f.pusher(!0),zs(8),I.pointerType!=="touch"&&Qt(Vt)),at.kind==="hand"&&(at.hour=Et(I.clientX,I.clientY).radius<.8),at.kind==="bezel"&&(at.from=We.a,at.last=Et(I.clientX,I.clientY).angle,We.held=!0),yi.classList.add("drag")}),addEventListener("pointermove",I=>{if(k.used=!0,k.x=I.clientX/innerWidth*2-1,k.y=I.clientY/innerHeight*2-1,!at){if(I.target!==yi)Dd(null);else{let Re=bt(I.clientX,I.clientY);Dd(Re),yi.classList.toggle("hot",R.phase==="wrist"||!!Re&&Re.kind!=="dial"),ae(Re?.kind==="gear"&&!R.sheet?Re.index:-1)}return}let Y=I.clientX-at.x,ee=I.clientY-at.y;if(at.x=I.clientX,at.y=I.clientY,at.moved+=Math.abs(Y)+Math.abs(ee),at.kind==="look")R.phase==="level"&&v.turn(Y*.0032,ee*.0026),R.phase==="wrist"&&at.moved>26&&te();else if(at.kind==="bezel"){let Re=Et(I.clientX,I.clientY).angle,Qe=Math.atan2(Math.sin(Re-at.last),Math.cos(Re-at.last));at.last=Re,We.a-=Qe,We.v=0,qe(performance.now()/1e3)}else if(at.kind==="hand"&&at.moved>5){ue();let Re=at.hour?12:1,Qe=Et(I.clientX,I.clientY).angle/Hs*Re;_.held===null&&(_.held=Se.hour,_.pose=_.pos);let _t=_.held;_.held=Gn(Qe,_.held,Re),Math.floor(_t*12)!==Math.floor(_.held*12)&&f.click(.35),Mt(""),_.to=r0(_.held,_.to),_.idle=9}else at.kind==="crown"?at.moved>10&&(re(),De(ee/420)):at.kind==="swipe"?(Math.abs(Y)>0&&ne(-Y/(innerWidth*.62)),_.idle=-1e9):(ze.vx=ze.vy=0,ze.y+=Y*.006,ze.x=xn(ze.x+ee*.005,-1.2,1.2))});function ci(){if(Vt&&(Vt="",f.pusher(!1)),!at)return;let I=at;if(at=null,yi.classList.remove("drag"),We.held=!1,I.kind==="bezel"){if(I.moved<6)return de(1);let Y=Math.round((We.a-I.from)/eu);Y&&de(Y);return}if(I.kind==="hand"&&_.held!==null){let Y=$t(_.held*60,720),ee=Math.abs(Y-7)<(I.hour?5:1.6);_.off=Gn(_.held-Oo(_.pos),0,24),$.off=0;let Re=i0(_.held);_.held=null,ee?wn():Re>=0&&j(Re);return}if(!(I.kind==="swipe"&&(_.idle=1,I.moved>8))&&!(I.moved>8)){if(I.touch&&I.hit?.kind.startsWith("pusher"))return Qt(I.hit.kind);if(R.phase==="level")return Q();if(R.phase==="wrist")return te();I.hit?.kind==="gear"?j(I.hit.index):I.hit?.kind==="valve"?F(Ld):I.hit?.kind==="crown"?R.set?ue():re():I.hit?.kind==="job"&&Ct(I.hit.index)}}addEventListener("pointerup",ci),addEventListener("pointercancel",()=>{Vt="",at?.kind==="swipe"&&(_.idle=1),at=null,_.held=null,We.held=!1,yi.classList.remove("drag")});{let I=null,Y=Je("main");Y.addEventListener("pointerdown",ee=>{ee.pointerType==="touch"&&R.phase==="watch"&&(I={x:ee.clientX,y:ee.clientY,on:!1})}),Y.addEventListener("pointermove",ee=>{if(!I)return;let Re=ee.clientX-I.x,Qe=ee.clientY-I.y;!I.on&&Math.abs(Re)>10&&Math.abs(Re)>Math.abs(Qe)*1.3&&(I.on=!0),I.on&&(ne(-Re/(innerWidth*.8)),I.x=ee.clientX,I.y=ee.clientY,_.idle=-1e9)});for(let ee of["pointerup","pointercancel"])Y.addEventListener(ee,()=>{I?.on&&(_.idle=1),I=null})}function wn(){R.sheet!=="secret"&&(ue(),f.whoosh(1.2),Bt||setTimeout(()=>f.crown(),1250),Mt("secret"))}let en={at:-1e9,start:0,from:0,dir:0,peak:0,low:0};function Gs(I){let Y=xn(I,-160,160)/230,ee=performance.now(),Re=Math.abs(I),Qe=Math.sign(I),_t=ee-en.start;if(!Qe)return;if(R.set)return De(I/1100);if(R.open>=0)return ne(Y);let Jt=Math.abs(_.to-en.from)>=1;if((ee-en.at>160||Qe!==en.dir||Jt&&Re>24&&(_t>450&&Re>en.low*1.8||_t>750&&Re>en.peak*.9))&&(Object.assign(en,{start:ee,from:Math.round(_.to),dir:Qe,peak:0,low:1e9}),Jt=!1),en.at=ee,en.peak=Math.max(en.peak,Re),Jt){en.low=Math.min(en.low,Re);return}ne(xn(_.to+Y,en.from-1,en.from+1)-_.to)}addEventListener("wheel",I=>{if(R.phase!=="watch")return;let Y=I.target.closest?.(".card, .sheet"),ee=Math.abs(I.deltaY)>Math.abs(I.deltaX)?I.deltaY:I.deltaX,Re=I.deltaMode===1?ee*30:ee;Y&&Y.scrollHeight>Y.clientHeight+4&&!(Re>0?Y.scrollTop+Y.clientHeight>=Y.scrollHeight-2:Y.scrollTop<=1)||Gs(Re)},{passive:!0});let Zi={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right"},Qi="";addEventListener("keydown",I=>{if(I.metaKey||I.ctrlKey||I.altKey)return;let Y=I.target.closest?.("a, button")&&["Enter","Space"].includes(I.code);if(R.phase==="level"){Zi[I.code]?(N.add(Zi[I.code]),I.preventDefault()):!Y&&["Enter","Space","Escape","KeyP"].includes(I.code)&&(I.preventDefault(),Q());return}if(R.phase==="wrist"){!Y&&["Enter","Space"].includes(I.code)&&(I.preventDefault(),te());return}if(R.phase!=="watch"||Y)return;if(Qi=(Qi+I.key).slice(-3),Qi==="007")return wn();let ee={ArrowRight:()=>Z(1),ArrowDown:()=>Z(1),ArrowLeft:()=>Z(-1),ArrowUp:()=>Z(-1),PageDown:()=>de(1),PageUp:()=>de(-1),Home:()=>F(0),End:()=>F(Rt-1),KeyM:ie,KeyC:()=>R.set?ue():re(),Escape:()=>R.set?ue():R.sheet?Mt(""):F(0)}[I.code];ee&&(I.preventDefault(),ee())}),addEventListener("keyup",I=>N.delete(Zi[I.code])),addEventListener("blur",()=>N.clear()),addEventListener("resize",()=>{we(),Dt.fill(9)}),addEventListener("hashchange",()=>{R.phase==="watch"&&hn(location.hash.slice(1))});let T=(I,Y,ee,Re,Qe,_t,Jt)=>{let ts=Math.sqrt(_t),ns=Math.max(1,Math.ceil(Qe/.009)),is=Qe/ns,Pi=I[ee],Cn=Y[ee];for(let ss=0;ss<ns;ss++)Cn+=(_t*(Re-Pi)-2*Jt*ts*Cn)*is,Pi+=Cn*is;I[ee]=Pi,Y[ee]=Cn},H=new Ce(16773598),$={pos:0,off:0},K={a:0},J={x:0,y:0},ve=ko({}),Fe=new ei,Ee=new Ze,_e=new G,He=new G,$e=new G,mt=[44,.82],ke=[11,.95],ht=[34,.3],Pt={h:Oo(0)},It={h:0},wt={y:0},bn={y:0},Se={hour:Oo(0),counter:0,year:2026,counterV:0,yearV:0},vn={counter:0,year:0,hour:0};function vt(I,Y){let ee=innerWidth/innerHeight;return L()?I.d*=Y.near?1.3:Math.max(1,Mr(.84/ee,Math.max(.86/ee,1.72),xn(I.side,0,1))):ee<1.5&&(I.d*=1.5/ee),I}function es(){let I=!1;if(R.phase!=="watch")Object.assign(ve,iu,va.front);else if(R.sheet==="secret")Object.assign(ve,iu,va.secret);else if(R.open>=0)Object.assign(ve,l[R.open]),I=!0;else{let Y=_.held===null?_.pos:_.pose,ee=Math.floor(Y),Re=a0(Y-ee),Qe=c[$t(ee,Rt)],_t=c[$t(ee+1,Rt)];for(let Jt of nu)ve[Jt]=Mr(Qe[Jt],_t[Jt],Re);if(Math.abs(Qe.ry-_t.ry)>Math.PI&&(ve.ry=Mr(Qe.ry,Gn(_t.ry,Qe.ry,Hs),Re)),I=ve.d<8,_.held===null){let Jt=Math.floor(_.to);ve.e=Mr(c[$t(Jt,Rt)].e,c[$t(Jt+1,Rt)].e,a0(_.to-Jt))}}return vt(ve,{near:I})}let dn=performance.now(),Wt=0,li=1,Ci=13,dt=!0,ln=0;function Yn(I){let Y=e.renderer.shadowMap;Y.autoUpdate=I&&!bi,I&&bi&&++ln%(dt?4:2)===0&&(Y.needsUpdate=!0)}function Nt(I){requestAnimationFrame(Nt);let Y=(I-dn)/1e3;dn=I;let ee=xn(Y,5e-4,.05);Wt+=ee,window.__frames=(window.__frames||0)+1,Wt>3&&e.pace(Y);let Re=1-Math.exp(-ee*4);k.sx+=(k.x-k.sx)*Re,k.sy+=(k.y-k.sy)*Re,R.flash*=Math.exp(-ee*7),R.crown+=(R.crownTo-R.crown)*(1-Math.exp(-ee*26)),r.uTime.value=Wt,r.uFlash.value=R.flash;let Qe=innerHeight*e.ratio;if(R.phase==="level"||R.phase==="wrist"){R.raise+=(R.raiseTo-R.raise)*(1-Math.exp(-ee*(Bt?60:5.2))),R.raiseTo-R.raise<.002&&(R.raise=R.raiseTo);let Be=innerWidth/innerHeight,Ot=Math.min(.74,.84*Be);v.camera.aspect=Be,v.camera.fov=Be<1?74:60,v.camera.updateProjectionMatrix(),v.update(ee,Wt,N,R.raise,Ot,R.crown);let zt=Wt%1.1<.72;if(R.phase==="level"){let Jn=Bt?99:Math.floor((Wt-.5)*24),ou=(Wo,uu)=>Wo.slice(0,Math.max(0,Jn-uu)),d0=Be<1?[["MISSION 1",320,215,44,"#c9d2d8"],["FIND OUT",320,275,58,"#ffffff"],["WHO VIDHAN IS",320,335,58,"#ffffff"]]:[["MISSION 1",28,50,20,"#c9d2d8","left"],["FIND OUT WHO VIDHAN IS",28,82,27,"#ffffff","left"]],cu=0,lu=d0.map(([Wo,...uu])=>{let f0=[ou(Wo,cu),...uu];return cu+=Wo.length+5,f0});zt&&Jn>cu&&lu.push([yr?"TAP TO START":"PRESS ENTER TO START THE MISSION",320,Be<1?425:400,Be<1?62:30,"#ffd23e"]),yr||lu.push(["WASD  WALK     DRAG  LOOK",320,440,20,"#c9d2d8"]),v.setHud(lu,!0)}else v.setHud([[R.loaded<1?`LOADING ${Math.round(R.loaded*100)}%`:yr?"TAP TO ENTER":"CLICK TO ENTER",320,452,Be<1?62:34,"#ffd23e"]],(zt||R.loaded<1)&&R.raise>.85);s.bloom.enabled=s.shafts.enabled=s.motion.enabled=!1,r.uPixel.value=Math.max(1,Qe/(Be<1?420:270)),r.uRetro.value=1,r.uSplit.value=0,e.renderer.shadowMap.autoUpdate=e.renderer.shadowMap.needsUpdate=!1,s.render(v.scene,v.camera,ee);return}let _t=R.gen>3,Jt=R.phase==="watch",ts=L();if(Yn(R.gen>1),s.bloom.enabled=_t&&e.thrift<3,o.mirrorEvery=bi?[2,3,4,0][e.thrift]:1,r.uPixel.value=[1,Qe/270,Qe/480,1,1][R.gen],r.uRetro.value=[0,1,.6,0,0][R.gen],r.uSplit.value=_t?1:0,Jt){_.idle+=ee,_.idle>.13&&_.idle<8&&!R.set&&_.to!==Math.round(_.to)&&(Zt(),_.idle=9),Bt?_.pos=_.to:T(_,$,"pos",_.to,ee,44,1),Math.abs(_.to-_.pos)<5e-4&&Math.abs($.pos)<.002&&(_.pos=_.to);let Be=$t(Math.round(_.pos),Rt);Be!==R.stop&&(cn(Be),dt=!1);let Ot=_.pos===_.to||Math.abs(_.to-_.pos)<.03&&_.idle>.2;Ot&&!dt&&!R.set?(dt=!0,V()):!Ot&&_.to!==Math.round(_.pos)&&(dt=!1),Rn(ts)}let ns=Oo(_.pos),is=R.sheet==="secret"?Gn(7/60,ns+_.off,24)-ns:R.open>=0?n0(R.open)-12:0;_.held!==null?Se.hour=_.held:Jt?(Bt?_.off=is:T(_,$,"off",is,ee,40,1),Se.hour=ns+_.off):Se.hour=10+9/60,Bt||!Jt||_.held!==null?(Pt.h=Se.hour,It.h=0):(Pt.h=Gn(Pt.h,Se.hour,24),T(Pt,It,"h",Se.hour+Id(_.to)-Id(_.pos)+is-_.off,ee,...mt)),Bt?wt.y=0:T(wt,bn,"y",Jt?xn($.pos,-3,3)*.075:0,ee,...ht);let Pi=es();for(let Be of nu)Bt?oe[Be]=Pi[Be]:T(oe,Le,Be,Be==="ry"?Gn(Pi.ry,oe.ry,Hs):Pi[Be],ee,...Be==="e"?ke:[Be==="type"?14:70,1]);at?.kind!=="orbit"?(T(ze,J,"x",0,ee,22,.7),T(ze,J,"y",Gn(0,ze.y,Hs),ee,22,.7)):J.x=J.y=0;let Cn=_t&&!Bt?1:0;U.t+=ee;let ss=Math.exp(-U.t*1.15),Bo=Math.max(0,oe.e),u0=xn(oe.u,0,1.05);a.root.rotation.set(oe.rx+ze.x+Cn*(k.sy*.09*(1-.7*oe.year)+Math.sin(Wt*.5)*.016),oe.ry+ze.y+wt.y+Cn*(k.sx*.13+Math.sin(Wt*.37)*.024),oe.rz),a.explode(Bo,u0,oe.bx,oe.by),pe.a+=(pe.to-pe.a)*(1-Math.exp(-ee*14)),a.P.crown.rotation.x=pe.a,a.P.crown.position.x+=R.crown*.12,_e.set(oe.fx,oe.fy,oe.fz).applyEuler(Fe.set(oe.rx,oe.ry,oe.rz)),n.aspect=innerWidth/innerHeight,n.position.set(_e.x,_e.y+oe.up,_e.z*.6+oe.d),n.updateProjectionMatrix(),n.projectionMatrix.elements[8]+=ts?0:oe.side*.44,n.projectionMatrix.elements[9]+=ts?-oe.side*.5-(1-oe.side)*.1:0,n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),n.updateMatrixWorld();let Nd=R.sheet==="secret";if(m.update(Nd,ee,Bt),m.shown){let Be=m.u,Ot=n.aspect;a.root.updateMatrixWorld(),me.setFromMatrixPosition(a.root.matrixWorld).project(n),Be.aspect.value=Ot,Be.at.value.set(me.x*Ot,me.y);let zt=me.x*Ot,Jn=me.y;me.setFromMatrixPosition(a.root.matrixWorld).add($e.set(0,2.45,0)).project(n),$e.set(0,0,0),Be.hole.value=Math.hypot(me.x*Ot-zt,me.y-Jn),Be.lean.value.set(-k.sx,k.sy).multiplyScalar(.1*Cn)}let Fd=Nd&&m.u.t.value>.3?10:s0(Se.hour);o.setHour(Fd),o.setPresence(R.sheet==="secret"?0:1);let Ts=Math.max(0,oe.lamp)*(_t?1-ss*.55:1),Ud=k.sx*.3*Cn+Math.sin(Wt*.16)*.12*Cn-ss*3.4;t.environmentRotation.set(k.sy*.14*Cn,Ud,0),a.crystal.uniforms.uRot.value.setFromMatrix4(Ee.makeRotationFromEuler(Fe.set(-t.environmentRotation.x,-Ud,0))),t.environmentIntensity=Ts,a.crystal.uniforms.uGain.value=Ts;let Vs=o.light;if(e.key.position.copy(Vs.dir).multiplyScalar(10),e.key.color.copy(Vs.color),e.key.intensity=Vs.intensity*Ts,m.shown){let Be=m.u.on.value;e.key.color.lerp(H,Be),e.key.intensity=Mr(e.key.intensity,3.6,Be)}e.rim.position.copy(Vs.rimDir).multiplyScalar(10),e.rim.color.copy(Vs.rimColor),e.rim.intensity=Vs.rimIntensity*Ts;let Od=k.sx*1.7*Cn+Math.sin(Wt*.33)*.9*(Bt?0:1),kd=-k.sy*1.3*Cn+Math.cos(Wt*.26)*.5*(Bt?0:1);e.spot.position.set(_e.x+3.2+Od,_e.y+4.6+kd,_e.z+9),e.spot.target.position.set(_e.x+Od*.75,_e.y+kd*.75,_e.z),e.spot.intensity=Math.max(0,oe.spot)*(1-ss)*Mr(1.5,3.7,Vs.night),Mn.uLamp.value=Ts*(W().section==="hero"?0:1),Mn.uLume.value=Math.max(0,oe.lume),Mn.uWater.value=Bt?0:oe.water,Mn.uTime.value=Wt,a.disc.uniforms.lamp.value=.25+.75*Ts,s.bloom.strength=.026+oe.lume*.21,s.bloom.threshold=2.2-oe.lume*1.75,rm(Fd,s.grade),s.shafts.enabled=_t&&e.thrift<2&&o.sun.visible>.01,s.shafts.pos.set(o.sun.ndc.x*.5+.5,o.sun.ndc.y*.5+.5),s.shafts.strength=o.sun.visible*Ts,s.shafts.color.copy(o.sun.color),C.update(ts?0:xn(oe.type,0,1),.2+Wt*.16%3.2),P.update(Wt,Qe*1.9,.4+.6*Ts),We.held?K.a=0:(Bt?We.a=Gt():T(We,K,"a",Gt(),ee,90,.74),qe(Wt)),a.P.bezel.rotation.z=We.a,Mn.uPick.value=We.a;let zo=R.wheelOut<0;li+=((zo?1:0)-li)*(1-Math.exp(-ee*(zo?5:2.4)));let ru=(performance.now()-i.at)/1e3,Ho=Math.floor(ru),Bd=ru-Ho,h0=Bt?1:1-Math.exp(-Bd*42)*Math.cos(Bd*78);zo&&(Se.second=i.sec+Ho-1+h0);{let Be=performance.now();je.on&&zo&&(je.ms+=Be-je.at),je.at=Be}let Go=je.used?"stopwatch":lt>=0?`job${lt}`:R.set?"stopped":"clock";Go==="stopped"&&je.was!==Go&&(je.still=Se.second??0);let au=je.used?Math.floor(je.ms/125)/8:lt>=0?a.jobs[lt].hour*5:R.set?je.still:Se.second??0;(je.was!==Go||je.ms<je.from)&&(je.gap=Bt?0:Gn(je.hand,au,60)-au,Sn.gap=0),je.was=Go,je.from=je.ms,T(je,Sn,"gap",0,ee,320,.62),je.hand=au+je.gap;for(let Be in Kt)T(a.pressed,Kt,Be,Vt===Be?1:0,ee,1600,.8);a.setTime($t(Pt.h,12),je.hand);let zd=W();T(Se,vn,"counter",je.used?Math.floor(je.ms/6e4):R.open+1,ee,Bt?4e3:60,.7),T(Se,vn,"year",zd.year,ee,Bt?4e3:40,.8),a.setCounters?.({project:Se.counter,year:Se.year,hour:$t(Se.hour,24)});let Vo=R.phase==="watch"&&!R.sheet&&W().section==="record"&&Math.abs(_.pos-Math.round(_.pos))<.3;if(a.jobs.forEach((Be,Ot)=>{let zt=Vo?Ot===lt?1.22:1:0;Bt?Be.s=zt:(!Vo||Wt>(Be.wait??0))&&T(Be,Be.speed,"s",zt,ee,...Vo?[170,.62]:[170,1]),Vo||(Be.wait=Wt+.25+Ot*.09),Be.o.visible=Be.s>.01,Be.o.scale.setScalar(Math.max(.001,Be.s)),Be.face.material.emissiveIntensity=Ot===lt?.34:.12}),b.visible=oe.year>.01,b.visible){let Be=b.material.uniforms,Ot=Et((k.x+1)/2*innerWidth,(k.y+1)/2*innerHeight),zt=oe.year>.9&&k.used&&Ot.radius>2.15&&Ot.radius<4&&!at?Math.floor($t(Ot.angle/Hs,1)*vr.days.length):-1;if(Be.on.value=Bt?1:xn(oe.year,0,1),Be.time.value=Bt?0:Wt,Be.pick.value=zt<0?-1:zt/vr.days.length,zt!==A){A=zt;let Jn=new Date(vr.from+"T00:00Z");Jn.setUTCDate(Jn.getUTCDate()+zt),w.classList.toggle("one",zt>=0),w.textContent=zt<0?M:`${Jn.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}: ${vr.days[zt]} contribution${vr.days[zt]===1?"":"s"}`}}for(let Be=0;Be<a.gears.length;Be++){let Ot=a.gears[Be],zt=Be===R.wheelOut?.95:Be===he?.24:0;Ot.lift+=(zt-Ot.lift)*(1-Math.exp(-ee*9)),Ot.o.position.z=Ot.base.z+Ot.lift}a.disc.uniforms.turn.value=Bt?.8:Wt*.42+ze.y*2.2,a.turnGears(Bt?ee*.2:ee,li,ru,R.open),a.root.updateMatrixWorld();let ya=it(a.pip());ya.x=xn(ya.x,-40,innerWidth+40),ya.y=xn(ya.y,-40,innerHeight+40),y.update(ee,ya),c0();{let Be=performance.now();Jt&&Be-ce.at<1e3&&(ce.ms+=Be-ce.at),ce.at=Be,Jt&&W().section==="contact"&&ot()}if(Jt){let Be=Math.round($t(Se.hour,24)*60)%1440,Ot=`${String(Math.floor(Be/60)).padStart(2,"0")}:${String(Be%60).padStart(2,"0")}`;Ot!==Ne&&(Ne=Ot,su.textContent=Ot);let zt=$t(_.pos,Rt),Jn=Math.floor(zt),ou=Mr(Ue.x[Jn],Jn===Rt-1?Ue.width+40:Ue.x[Jn+1],zt-Jn);su.style.transform=`translate3d(${ou}px, 0, 0)`,su.style.opacity=xn(Math.min(zt,Rt-zt)*2,0,1),Ri.style.setProperty("--shade",R.sheet?1:xn(Math.min(zt,Rt-zt)*1.5,0,1)),zd.section==="contact"&&Ho!==Se.n&&(Se.n=Ho,l0.textContent=new Date().toLocaleTimeString("en-GB",{timeZone:ws.timeZone,hour:"2-digit",minute:"2-digit"}))}_e.copy($e).project(n),s.motion.enabled=_t&&!Bt&&!bi,s.motion.shift.set((_e.x-He.x)/2,(_e.y-He.y)/2),s.motion.zoom=Ci/oe.d-1,s.motion.center.set(_e.x/2+.5,_e.y/2+.5),He.copy(_e),Ci=oe.d,o.beforeRender(ee,Wt),s.render(t,n,ee)}let Yt=Je("#tip"),fn=null,_a="";function Dd(I){let Y=fn;fn=I&&!R.sheet?I:null;let ee=fn?.kind==="job"?fn.index:-1;ee>=0?yt(ee):Y?.kind==="job"&&yt(rt)}function c0(){let I=R.phase!=="watch"||R.sheet?"":R.set&&!fn?.kind.startsWith("pusher")?"crown":yr?"":fn?.kind??"",Y=I==="crown"?R.set?yr?"Swipe to turn. Tap to push in":"Scroll to turn. Click to push in":"Pull out to stop time":I==="pusher_start"?je.on?"Stop":"Start the stopwatch":I==="pusher_reset"&&je.used?"Back to zero":I==="job"?Je("h3",Ae[fn.index]).textContent:"";if(Y!==_a&&(_a=Y,Y&&(Yt.textContent=Y),Yt.classList.toggle("on",!!Y)),!Y)return;let ee=a.hits.find(_t=>_t.userData.kind===I&&(I!=="job"||_t.userData.index===fn.index)),Re=it(ee.getWorldPosition(me)),Qe=Yt.offsetWidth;Yt.style.transform=`translate(${xn(Re.x-(I==="job"?Qe/2:Qe-44),12,innerWidth-Qe-12)}px, ${xn(Re.y+(I==="job"?34:46),70,innerHeight-130)}px)`}let su=Je("#now"),l0=Je("#ist");ye(),z.forEach(I=>I.inert=!0),p?(await x,Xe(Math.max(0,d)),h>=0&&j(h)):(Ri.dataset.phase="level",x.catch(o0)),addEventListener("pointerdown",()=>{R.phase==="watch"&&!f.running&&!f.muted&&Me()},{once:!0}),requestAnimationFrame(Nt),Hn("first picture",{gpu:(()=>{let I=e.renderer.getContext(),Y=I.getExtension("WEBGL_debug_renderer_info");return I.getParameter(Y?Y.UNMASKED_RENDERER_WEBGL:I.RENDERER)})(),screen:[innerWidth,innerHeight,devicePixelRatio],agent:navigator.userAgent}),bi&&setInterval(()=>{document.hidden||Hn("running",{phase:R.phase,at:W().slug||"start",fps:e.fps,ratio:+e.ratio.toFixed(2),thrift:e.thrift,triangles:e.renderer.info.render.triangles})},5e3),location.hostname==="localhost"&&(window.__watch={S:R,J:_,hands:Pt,swing:wt,chrono:je,camera:n,stem:pe,mission:ce,crownIn:ue,crownOut:re,pickJob:yt,go:F,cover:Mt,openProject:j,cut:()=>Ye(Je(".plate",B[R.open])),takeOut:D,cur:oe,shown:Se,audio:f,stage:e,level:v,get watch(){return a}})}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
