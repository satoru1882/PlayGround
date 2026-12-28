(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const _a="180",jc=0,Va=1,Kc=2,rc=1,oc=2,Nn=3,Yn=0,qe=1,we=2,Wn=0,Vi=1,bn=2,Wa=3,Xa=4,Zc=5,ci=100,Jc=101,Qc=102,tu=103,eu=104,nu=200,iu=201,su=202,ru=203,Mo=204,So=205,ou=206,au=207,lu=208,cu=209,uu=210,hu=211,du=212,fu=213,pu=214,Eo=0,bo=1,To=2,Yi=3,wo=4,Ao=5,Ro=6,Co=7,ac=0,mu=1,gu=2,Xn=0,_u=1,vu=2,xu=3,lc=4,yu=5,Mu=6,Su=7,cc=300,ji=301,Ki=302,Po=303,Io=304,br=306,mr=1e3,di=1001,Lo=1002,Qe=1003,Eu=1004,Ps=1005,yn=1006,Dr=1007,fi=1008,wn=1009,uc=1010,hc=1011,_s=1012,va=1013,mi=1014,Mn=1015,Ss=1016,xa=1017,ya=1018,vs=1020,dc=35902,fc=35899,pc=1021,mc=1022,pn=1023,xs=1026,ys=1027,Ma=1028,Sa=1029,gc=1030,Ea=1031,ba=1033,lr=33776,cr=33777,ur=33778,hr=33779,Do=35840,Uo=35841,No=35842,Oo=35843,Fo=36196,Bo=37492,zo=37496,ko=37808,Ho=37809,Go=37810,Vo=37811,Wo=37812,Xo=37813,qo=37814,$o=37815,Yo=37816,jo=37817,Ko=37818,Zo=37819,Jo=37820,Qo=37821,ta=36492,ea=36494,na=36495,ia=36283,sa=36284,ra=36285,oa=36286,bu=3200,Tu=3201,_c=0,wu=1,Vn="",Oe="srgb",Zi="srgb-linear",gr="linear",ae="srgb",Mi=7680,qa=519,Au=512,Ru=513,Cu=514,vc=515,Pu=516,Iu=517,Lu=518,Du=519,aa=35044,$a="300 es",Sn=2e3,_r=2001;class ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ur=Math.PI/180,la=180/Math.PI;function qn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Uu(i,t){return(i%t+t)%t}function Nr(i,t,e){return(1-e)*i+e*t}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ht{constructor(t=0,e=0){Ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Es{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==d||l!==f||u!==g){let m=1-a;const p=c*d+l*f+u*g+h*_,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),A=Math.atan2(T,p*y);m=Math.sin(m*A)/T,a=Math.sin(a*A)/T}const x=a*y;if(c=c*m+d*x,l=l*m+f*x,u=u*m+g*x,h=h*m+_*x,m===1-a){const T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*f-l*d,t[e+1]=c*g+u*d+l*h-a*f,t[e+2]=l*g+u*f+a*d-c*h,t[e+3]=u*g-a*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ya.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ya.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Or.copy(this).projectOnVector(t),this.sub(Or)}reflect(t){return this.sub(Or.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Or=new L,Ya=new Es;class $t{constructor(t,e,n,s,r,o,a,c,l){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],y=s[1],M=s[4],x=s[7],T=s[2],A=s[5],R=s[8];return r[0]=o*_+a*y+c*T,r[3]=o*m+a*M+c*A,r[6]=o*p+a*x+c*R,r[1]=l*_+u*y+h*T,r[4]=l*m+u*M+h*A,r[7]=l*p+u*x+h*R,r[2]=d*_+f*y+g*T,r[5]=d*m+f*M+g*A,r[8]=d*p+f*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*l-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fr.makeScale(t,e)),this}rotate(t){return this.premultiply(Fr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fr=new $t;function xc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nu(){const i=vr("canvas");return i.style.display="block",i}const ja={};function Ms(i){i in ja||(ja[i]=!0,console.warn(i))}function Ou(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ka=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Za=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fu(){const i={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ms("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ms("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zi]:{primaries:t,whitePoint:n,transfer:gr,toXYZ:Ka,fromXYZ:Za,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Ka,fromXYZ:Za,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}const te=Fu();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Si;class Bu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Si===void 0&&(Si=vr("canvas")),Si.width=t.width,Si.height=t.height;const s=Si.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Si}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=On(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let zu=0;class Ta{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Br(s[o].image)):r.push(Br(s[o]))}else r=Br(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Br(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ku=0;const zr=new L;class Be extends ts{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=di,s=di,r=yn,o=fi,a=pn,c=wn,l=Be.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=qn(),this.name="",this.source=new Ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zr).x}get height(){return this.source.getSize(zr).y}get depth(){return this.source.getSize(zr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mr:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mr:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=cc;Be.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,x=(f+1)/2,T=(p+1)/2,A=(u+d)/4,R=(h+_)/4,P=(g+m)/4;return M>x&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=R/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=P/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=R/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hu extends ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Be(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ta(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends Hu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class yc extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gu extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Is.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Is.copy(n.boundingBox)),Is.applyMatrix4(t.matrixWorld),this.union(Is)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ss),Ls.subVectors(this.max,ss),Ei.subVectors(t.a,ss),bi.subVectors(t.b,ss),Ti.subVectors(t.c,ss),Fn.subVectors(bi,Ei),Bn.subVectors(Ti,bi),ti.subVectors(Ei,Ti);let e=[0,-Fn.z,Fn.y,0,-Bn.z,Bn.y,0,-ti.z,ti.y,Fn.z,0,-Fn.x,Bn.z,0,-Bn.x,ti.z,0,-ti.x,-Fn.y,Fn.x,0,-Bn.y,Bn.x,0,-ti.y,ti.x,0];return!kr(e,Ei,bi,Ti,Ls)||(e=[1,0,0,0,1,0,0,0,1],!kr(e,Ei,bi,Ti,Ls))?!1:(Ds.crossVectors(Fn,Bn),e=[Ds.x,Ds.y,Ds.z],kr(e,Ei,bi,Ti,Ls))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Pn=[new L,new L,new L,new L,new L,new L,new L,new L],hn=new L,Is=new vi,Ei=new L,bi=new L,Ti=new L,Fn=new L,Bn=new L,ti=new L,ss=new L,Ls=new L,Ds=new L,ei=new L;function kr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ei.fromArray(i,r);const a=s.x*Math.abs(ei.x)+s.y*Math.abs(ei.y)+s.z*Math.abs(ei.z),c=t.dot(ei),l=e.dot(ei),u=n.dot(ei);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Vu=new vi,rs=new L,Hr=new L;class xi{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Vu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rs.subVectors(t,this.center);const e=rs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(rs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rs.copy(t.center).add(Hr)),this.expandByPoint(rs.copy(t.center).sub(Hr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const In=new L,Gr=new L,Us=new L,zn=new L,Vr=new L,Ns=new L,Wr=new L;class Tr{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gr.copy(t).add(e).multiplyScalar(.5),Us.copy(e).sub(t).normalize(),zn.copy(this.origin).sub(Gr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Us),a=zn.dot(this.direction),c=-zn.dot(Us),l=zn.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Gr).addScaledVector(Us,d),f}intersectSphere(t,e){In.subVectors(t.center,this.origin);const n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){Vr.subVectors(e,t),Ns.subVectors(n,t),Wr.crossVectors(Vr,Ns);let o=this.direction.dot(Wr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zn.subVectors(this.origin,t);const c=a*this.direction.dot(Ns.crossVectors(zn,Ns));if(c<0)return null;const l=a*this.direction.dot(Vr.cross(zn));if(l<0||c+l>o)return null;const u=-a*zn.dot(Wr);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,s,r,o,a,c,l,u,h,d,f,g,_,m){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,d,f,g,_,m)}set(t,e,n,s,r,o,a,c,l,u,h,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/wi.setFromMatrixColumn(t,0).length(),r=1/wi.setFromMatrixColumn(t,1).length(),o=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*u,f=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,g=l*u,_=l*h;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,g=l*u,_=l*h;e[0]=d-_*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*u,f=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*h,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+_,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wu,t,Xu)}lookAt(t,e,n){const s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),kn.crossVectors(n,Ze),kn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),kn.crossVectors(n,Ze)),kn.normalize(),Os.crossVectors(Ze,kn),s[0]=kn.x,s[4]=Os.x,s[8]=Ze.x,s[1]=kn.y,s[5]=Os.y,s[9]=Ze.y,s[2]=kn.z,s[6]=Os.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],M=n[7],x=n[11],T=n[15],A=s[0],R=s[4],P=s[8],E=s[12],b=s[1],I=s[5],H=s[9],O=s[13],G=s[2],F=s[6],N=s[10],k=s[14],D=s[3],q=s[7],et=s[11],at=s[15];return r[0]=o*A+a*b+c*G+l*D,r[4]=o*R+a*I+c*F+l*q,r[8]=o*P+a*H+c*N+l*et,r[12]=o*E+a*O+c*k+l*at,r[1]=u*A+h*b+d*G+f*D,r[5]=u*R+h*I+d*F+f*q,r[9]=u*P+h*H+d*N+f*et,r[13]=u*E+h*O+d*k+f*at,r[2]=g*A+_*b+m*G+p*D,r[6]=g*R+_*I+m*F+p*q,r[10]=g*P+_*H+m*N+p*et,r[14]=g*E+_*O+m*k+p*at,r[3]=y*A+M*b+x*G+T*D,r[7]=y*R+M*I+x*F+T*q,r[11]=y*P+M*H+x*N+T*et,r[15]=y*E+M*O+x*k+T*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+m*(+e*l*h-e*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*d+s*o*h-n*o*d+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=h*m*l-_*d*l+_*c*f-a*m*f-h*c*p+a*d*p,M=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,x=u*_*l-g*h*l+g*a*f-o*_*f-u*a*p+o*h*p,T=g*h*c-u*_*c-g*a*d+o*_*d+u*a*m-o*h*m,A=e*y+n*M+s*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=y*R,t[1]=(_*d*r-h*m*r-_*s*f+n*m*f+h*s*p-n*d*p)*R,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*R,t[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*R,t[4]=M*R,t[5]=(u*m*r-g*d*r+g*s*f-e*m*f-u*s*p+e*d*p)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*R,t[7]=(o*d*r-u*c*r+u*s*l-e*d*l-o*s*f+e*c*f)*R,t[8]=x*R,t[9]=(g*h*r-u*_*r-g*n*f+e*_*f+u*n*p-e*h*p)*R,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*R,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*f-e*a*f)*R,t[12]=T*R,t[13]=(u*_*s-g*h*s+g*n*d-e*_*d-u*n*m+e*h*m)*R,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*R,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*d+e*a*d)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,_=o*u,m=o*h,p=a*h,y=c*l,M=c*u,x=c*h,T=n.x,A=n.y,R=n.z;return s[0]=(1-(_+p))*T,s[1]=(f+x)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(d+p))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(g+M)*R,s[9]=(m-y)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=wi.set(s[0],s[1],s[2]).length();const o=wi.set(s[4],s[5],s[6]).length(),a=wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],dn.copy(this);const l=1/r,u=1/o,h=1/a;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=u,dn.elements[5]*=u,dn.elements[6]*=u,dn.elements[8]*=h,dn.elements[9]*=h,dn.elements[10]*=h,e.setFromRotationMatrix(dn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Sn,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Sn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===_r)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Sn,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Sn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===_r)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const wi=new L,dn=new re,Wu=new L(0,0,0),Xu=new L(1,1,1),kn=new L,Os=new L,Ze=new L,Ja=new re,Qa=new Es;class An{constructor(t=0,e=0,n=0,s=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ja.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ja,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qa.setFromEuler(this),this.setFromQuaternion(Qa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class wa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qu=0;const tl=new L,Ai=new Es,Ln=new re,Fs=new L,os=new L,$u=new L,Yu=new Es,el=new L(1,0,0),nl=new L(0,1,0),il=new L(0,0,1),sl={type:"added"},ju={type:"removed"},Ri={type:"childadded",child:null},Xr={type:"childremoved",child:null};class me extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new L,e=new An,n=new Es,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new $t}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(el,t)}rotateY(t){return this.rotateOnAxis(nl,t)}rotateZ(t){return this.rotateOnAxis(il,t)}translateOnAxis(t,e){return tl.copy(t).applyQuaternion(this.quaternion),this.position.add(tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(el,t)}translateY(t){return this.translateOnAxis(nl,t)}translateZ(t){return this.translateOnAxis(il,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fs.copy(t):Fs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(os,Fs,this.up):Ln.lookAt(Fs,os,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Ai.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sl),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ju),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sl),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,t,$u),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,Yu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}me.DEFAULT_UP=new L(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new L,Dn=new L,qr=new L,Un=new L,Ci=new L,Pi=new L,rl=new L,$r=new L,Yr=new L,jr=new L,Kr=new ye,Zr=new ye,Jr=new ye;class an{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),Dn.subVectors(n,e),qr.subVectors(t,e);const o=fn.dot(fn),a=fn.dot(Dn),c=fn.dot(qr),l=Dn.dot(Dn),u=Dn.dot(qr),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Un.x),c.addScaledVector(o,Un.y),c.addScaledVector(a,Un.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Kr.setScalar(0),Zr.setScalar(0),Jr.setScalar(0),Kr.fromBufferAttribute(t,e),Zr.fromBufferAttribute(t,n),Jr.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kr,r.x),o.addScaledVector(Zr,r.y),o.addScaledVector(Jr,r.z),o}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),Dn.subVectors(t,e),fn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),fn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return an.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return an.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return an.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return an.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return an.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ci.subVectors(s,n),Pi.subVectors(r,n),$r.subVectors(t,n);const c=Ci.dot($r),l=Pi.dot($r);if(c<=0&&l<=0)return e.copy(n);Yr.subVectors(t,s);const u=Ci.dot(Yr),h=Pi.dot(Yr);if(u>=0&&h<=u)return e.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ci,o);jr.subVectors(t,r);const f=Ci.dot(jr),g=Pi.dot(jr);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Pi,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return rl.subVectors(r,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(rl,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Ci,o).addScaledVector(Pi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Mc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Qr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ct{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Uu(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qr(o,r,t+1/3),this.g=Qr(o,r,t),this.b=Qr(o,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const n=Mc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return te.workingToColorSpace(Ue.copy(this),t),Math.round(Kt(Ue.r*255,0,255))*65536+Math.round(Kt(Ue.g*255,0,255))*256+Math.round(Kt(Ue.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Ue.copy(this),e);const n=Ue.r,s=Ue.g,r=Ue.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Oe){te.workingToColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,s=Ue.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(Bs);const n=Nr(Hn.h,Bs.h,e),s=Nr(Hn.s,Bs.s,e),r=Nr(Hn.l,Bs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new ct;ct.NAMES=Mc;let Ku=0;class jn extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Vi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=So,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mo&&(n.blendSrc=this.blendSrc),this.blendDst!==So&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Rn extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new L,zs=new Ht;let Zu=0;class $e{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=aa,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zs.fromBufferAttribute(this,e),zs.applyMatrix3(t),this.setXY(e,zs.x,zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==aa&&(t.usage=this.usage),t}}class Sc extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ec extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ju=0;const sn=new re,to=new me,Ii=new L,Je=new vi,as=new vi,Pe=new L;class be extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xc(t)?Ec:Sc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return to.lookAt(t),to.updateMatrix(),this.applyMatrix4(to.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];as.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(Je.min,as.min),Je.expandByPoint(Pe),Pe.addVectors(Je.max,as.max),Je.expandByPoint(Pe)):(Je.expandByPoint(as.min),Je.expandByPoint(as.max))}Je.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Pe.fromBufferAttribute(a,l),c&&(Ii.fromBufferAttribute(t,l),Pe.add(Ii)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new L,c[P]=new L;const l=new L,u=new L,h=new L,d=new Ht,f=new Ht,g=new Ht,_=new L,m=new L;function p(P,E,b){l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,b),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(I),a[P].add(_),a[E].add(_),a[b].add(_),c[P].add(m),c[E].add(m),c[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,E=y.length;P<E;++P){const b=y[P],I=b.start,H=b.count;for(let O=I,G=I+H;O<G;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const M=new L,x=new L,T=new L,A=new L;function R(P){T.fromBufferAttribute(s,P),A.copy(T);const E=a[P];M.copy(E),M.sub(T.multiplyScalar(T.dot(E))).normalize(),x.crossVectors(A,E);const I=x.dot(c[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,I)}for(let P=0,E=y.length;P<E;++P){const b=y[P],I=b.start,H=b.count;for(let O=I,G=I+H;O<G;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new $e(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ol=new re,ni=new Tr,ks=new xi,al=new L,Hs=new L,Gs=new L,Vs=new L,eo=new L,Ws=new L,ll=new L,Xs=new L;class Nt extends me{constructor(t=new be,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ws.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(eo.fromBufferAttribute(h,t),o?Ws.addScaledVector(eo,u):Ws.addScaledVector(eo.sub(e),u))}e.add(Ws)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(r),ni.copy(t.ray).recast(t.near),!(ks.containsPoint(ni.origin)===!1&&(ni.intersectSphere(ks,al)===null||ni.origin.distanceToSquared(al)>(t.far-t.near)**2))&&(ol.copy(r).invert(),ni.copy(t.ray).applyMatrix4(ol),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ni)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,T=M;x<T;x+=3){const A=a.getX(x),R=a.getX(x+1),P=a.getX(x+2);s=qs(this,p,t,n,l,u,h,A,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);s=qs(this,o,t,n,l,u,h,y,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,T=M;x<T;x+=3){const A=x,R=x+1,P=x+2;s=qs(this,p,t,n,l,u,h,A,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=m,M=m+1,x=m+2;s=qs(this,o,t,n,l,u,h,y,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Qu(i,t,e,n,s,r,o,a){let c;if(t.side===qe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Yn,a),c===null)return null;Xs.copy(a),Xs.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Xs);return l<e.near||l>e.far?null:{distance:l,point:Xs.clone(),object:i}}function qs(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Hs),i.getVertexPosition(c,Gs),i.getVertexPosition(l,Vs);const u=Qu(i,t,e,n,Hs,Gs,Vs,ll);if(u){const h=new L;an.getBarycoord(ll,Hs,Gs,Vs,h),s&&(u.uv=an.getInterpolatedAttribute(s,a,c,l,h,new Ht)),r&&(u.uv1=an.getInterpolatedAttribute(r,a,c,l,h,new Ht)),o&&(u.normal=an.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new L,materialIndex:0};an.getNormal(Hs,Gs,Vs,d.normal),u.face=d,u.barycoord=h}return u}class Kn extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(h,2));function g(_,m,p,y,M,x,T,A,R,P,E){const b=x/R,I=T/P,H=x/2,O=T/2,G=A/2,F=R+1,N=P+1;let k=0,D=0;const q=new L;for(let et=0;et<N;et++){const at=et*I-O;for(let pt=0;pt<F;pt++){const Dt=pt*b-H;q[_]=Dt*y,q[m]=at*M,q[p]=G,l.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[p]=A>0?1:-1,u.push(q.x,q.y,q.z),h.push(pt/R),h.push(1-et/P),k+=1}}for(let et=0;et<P;et++)for(let at=0;at<R;at++){const pt=d+at+F*et,Dt=d+at+F*(et+1),Rt=d+(at+1)+F*(et+1),Ot=d+(at+1)+F*et;c.push(pt,Dt,Ot),c.push(Dt,Rt,Ot),D+=6}a.addGroup(f,D,E),f+=D,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ji(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function He(i){const t={};for(let e=0;e<i.length;e++){const n=Ji(i[e]);for(const s in n)t[s]=n[s]}return t}function th(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const eh={clone:Ji,merge:He};var nh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ln extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nh,this.fragmentShader=ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=th(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Tc extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new L,cl=new Ht,ul=new Ht;class on extends Tc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=la*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return la*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,cl,ul),e.subVectors(ul,cl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Li=-90,Di=1;class sh extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(Li,Di,t,e);s.layers=this.layers,this.add(s);const r=new on(Li,Di,t,e);r.layers=this.layers,this.add(r);const o=new on(Li,Di,t,e);o.layers=this.layers,this.add(o);const a=new on(Li,Di,t,e);a.layers=this.layers,this.add(a);const c=new on(Li,Di,t,e);c.layers=this.layers,this.add(c);const l=new on(Li,Di,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class wc extends Be{constructor(t=[],e=ji,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rh extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Wn});r.uniforms.tEquirect.value=e;const o=new Nt(s,r),a=e.minFilter;return e.minFilter===fi&&(e.minFilter=yn),new sh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class se extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const oh={type:"move"};class no{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(oh)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Aa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ct(t),this.density=e}clone(){return new Aa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ah extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class lh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=aa,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ke=new L;class xr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ra extends jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ui;const ls=new L,Ni=new L,Oi=new L,Fi=new Ht,cs=new Ht,Ac=new re,$s=new L,us=new L,Ys=new L,hl=new Ht,io=new Ht,dl=new Ht;class Rc extends me{constructor(t=new Ra){if(super(),this.isSprite=!0,this.type="Sprite",Ui===void 0){Ui=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lh(e,5);Ui.setIndex([0,1,2,0,2,3]),Ui.setAttribute("position",new xr(n,3,0,!1)),Ui.setAttribute("uv",new xr(n,2,3,!1))}this.geometry=Ui,this.material=t,this.center=new Ht(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ni.setFromMatrixScale(this.matrixWorld),Ac.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Oi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ni.multiplyScalar(-Oi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;js($s.set(-.5,-.5,0),Oi,o,Ni,s,r),js(us.set(.5,-.5,0),Oi,o,Ni,s,r),js(Ys.set(.5,.5,0),Oi,o,Ni,s,r),hl.set(0,0),io.set(1,0),dl.set(1,1);let a=t.ray.intersectTriangle($s,us,Ys,!1,ls);if(a===null&&(js(us.set(-.5,.5,0),Oi,o,Ni,s,r),io.set(0,1),a=t.ray.intersectTriangle($s,Ys,us,!1,ls),a===null))return;const c=t.ray.origin.distanceTo(ls);c<t.near||c>t.far||e.push({distance:c,point:ls.clone(),uv:an.getInterpolation(ls,$s,us,Ys,hl,io,dl,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function js(i,t,e,n,s,r){Fi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(cs.x=r*Fi.x-s*Fi.y,cs.y=s*Fi.x+r*Fi.y):cs.copy(Fi),i.copy(t),i.x+=cs.x,i.y+=cs.y,i.applyMatrix4(Ac)}class ch extends Be{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Qe,u=Qe,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fl extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bi=new re,pl=new re,Ks=[],ml=new vi,uh=new re,hs=new Nt,ds=new xi;class _n extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,uh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),ml.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(ml)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),ds.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(n),t.ray.intersectsSphere(ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bi),pl.multiplyMatrices(n,Bi),hs.matrixWorld=pl,hs.raycast(t,Ks);for(let o=0,a=Ks.length;o<a;o++){const c=Ks[o];c.instanceId=r,c.object=this,e.push(c)}Ks.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ch(new Float32Array(s*this.count),s,this.count,Ma,Mn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const so=new L,hh=new L,dh=new $t;class ai{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=so.subVectors(n,e).cross(hh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(so),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||dh.getNormalMatrix(t),s=this.coplanarPoint(so).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ii=new xi,fh=new Ht(.5,.5),Zs=new L;class Ca{constructor(t=new ai,e=new ai,n=new ai,s=new ai,r=new ai,o=new ai){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Sn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],y=r[12],M=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-o,f-u,p-g,T-y).normalize(),s[1].setComponents(l+o,f+u,p+g,T+y).normalize(),s[2].setComponents(l+a,f+h,p+_,T+M).normalize(),s[3].setComponents(l-a,f-h,p-_,T-M).normalize(),n)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,f-d,p-m,T-x).normalize();else if(s[4].setComponents(l-c,f-d,p-m,T-x).normalize(),e===Sn)s[5].setComponents(l+c,f+d,p+m,T+x).normalize();else if(e===_r)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(t){ii.center.set(0,0,0);const e=fh.distanceTo(t.center);return ii.radius=.7071067811865476+e,ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Zs.x=s.normal.x>0?t.max.x:t.min.x,Zs.y=s.normal.y>0?t.max.y:t.min.y,Zs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ca extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const yr=new L,Mr=new L,gl=new re,fs=new Tr,Js=new xi,ro=new L,_l=new L;class ph extends me{constructor(t=new be,e=new ca){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)yr.fromBufferAttribute(e,s-1),Mr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=yr.distanceTo(Mr);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(s),Js.radius+=r,t.ray.intersectsSphere(Js)===!1)return;gl.copy(s).invert(),fs.copy(t.ray).applyMatrix4(gl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=u.getX(_),y=u.getX(_+1),M=Qs(this,t,fs,c,p,y,_);M&&e.push(M)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(f),p=Qs(this,t,fs,c,_,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=Qs(this,t,fs,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Qs(this,t,fs,c,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Qs(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(yr.fromBufferAttribute(a,s),Mr.fromBufferAttribute(a,r),e.distanceSqToSegment(yr,Mr,ro,_l)>n)return;ro.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ro);if(!(l<t.near||l>t.far))return{distance:l,point:_l.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class ua extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const vl=new re,ha=new Tr,tr=new xi,er=new L;class xl extends me{constructor(t=new be,e=new ua){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(s),tr.radius+=r,t.ray.intersectsSphere(tr)===!1)return;vl.copy(s).invert(),ha.copy(t.ray).applyMatrix4(vl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);er.fromBufferAttribute(h,m),yl(er,m,c,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,_=f;g<_;g++)er.fromBufferAttribute(h,g),yl(er,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function yl(i,t,e,n,s,r,o){const a=ha.distanceSqToPoint(i);if(a<e){const c=new L;ha.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Pa extends Be{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cc extends Be{constructor(t,e,n=mi,s,r,o,a=Qe,c=Qe,l,u=xs,h=1){if(u!==xs&&u!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ta(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Pc extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ia extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,u=new Ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ia(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class tn extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function y(){const x=new L,T=new L;let A=0;const R=(e-t)/n;for(let P=0;P<=r;P++){const E=[],b=P/r,I=b*(e-t)+t;for(let H=0;H<=s;H++){const O=H/s,G=O*c+a,F=Math.sin(G),N=Math.cos(G);T.x=I*F,T.y=-b*n+m,T.z=I*N,h.push(T.x,T.y,T.z),x.set(F,R,N).normalize(),d.push(x.x,x.y,x.z),f.push(O,1-b),E.push(g++)}_.push(E)}for(let P=0;P<s;P++)for(let E=0;E<r;E++){const b=_[E][P],I=_[E+1][P],H=_[E+1][P+1],O=_[E][P+1];(t>0||E!==0)&&(u.push(b,I,O),A+=3),(e>0||E!==r-1)&&(u.push(I,H,O),A+=3)}l.addGroup(p,A,0),p+=A}function M(x){const T=g,A=new Ht,R=new L;let P=0;const E=x===!0?t:e,b=x===!0?1:-1;for(let H=1;H<=s;H++)h.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;const I=g;for(let H=0;H<=s;H++){const G=H/s*c+a,F=Math.cos(G),N=Math.sin(G);R.x=E*N,R.y=m*b,R.z=E*F,h.push(R.x,R.y,R.z),d.push(0,b,0),A.x=F*.5+.5,A.y=N*.5*b+.5,f.push(A.x,A.y),g++}for(let H=0;H<s;H++){const O=T+H,G=I+H;x===!0?u.push(G,G+1,O):u.push(G+1,G,O),P+=3}l.addGroup(p,P,x===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qi extends tn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Qi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bs extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new L,x=new L,T=new L;for(let A=0;A<e.length;A+=3)f(e[A+0],M),f(e[A+1],x),f(e[A+2],T),c(M,x,T,y)}function c(y,M,x,T){const A=T+1,R=[];for(let P=0;P<=A;P++){R[P]=[];const E=y.clone().lerp(x,P/A),b=M.clone().lerp(x,P/A),I=A-P;for(let H=0;H<=I;H++)H===0&&P===A?R[P][H]=E:R[P][H]=E.clone().lerp(b,H/I)}for(let P=0;P<A;P++)for(let E=0;E<2*(A-P)-1;E++){const b=Math.floor(E/2);E%2===0?(d(R[P][b+1]),d(R[P+1][b]),d(R[P][b])):(d(R[P][b+1]),d(R[P+1][b+1]),d(R[P+1][b]))}}function l(y){const M=new L;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(y),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function u(){const y=new L;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const x=m(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;o.push(x,1-T)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){const M=o[y+0],x=o[y+2],T=o[y+4],A=Math.max(M,x,T),R=Math.min(M,x,T);A>.9&&R<.1&&(M<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){const x=y*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){const y=new L,M=new L,x=new L,T=new L,A=new Ht,R=new Ht,P=new Ht;for(let E=0,b=0;E<r.length;E+=9,b+=6){y.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),A.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),T.copy(y).add(M).add(x).divideScalar(3);const I=m(T);_(A,b+0,y,I),_(R,b+2,M,I),_(P,b+4,x,I)}}function _(y,M,x,T){T<0&&y.x===1&&(o[M]=y.x-1),x.x===0&&x.z===0&&(o[M]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.vertices,t.indices,t.radius,t.details)}}class wr extends bs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wr(t.radius,t.detail)}}class mh{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ht:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],o=[],a=new L,c=new re;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Kt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Kt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function La(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const nr=new L,oo=new La,ao=new La,lo=new La;class gh extends mh{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(nr.subVectors(s[0],s[1]).add(s[0]),l=nr);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(nr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=nr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),oo.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,_,m),ao.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,_,m),lo.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(oo.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),ao.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),lo.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(oo.calc(c),ao.calc(c),lo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Sr extends bs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sr(t.radius,t.detail)}}class Xi extends bs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xi(t.radius,t.detail)}}class Ts extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const y=p*d-o;for(let M=0;M<l;M++){const x=M*h-r;g.push(x,-y,0),_.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const M=y+l*p,x=y+l*(p+1),T=y+1+l*(p+1),A=y+1+l*p;f.push(M,x,A),f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ts(t.width,t.height,t.widthSegments,t.heightSegments)}}class _i extends be{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=t;const d=(e-t)/s,f=new L,g=new Ht;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const y=p+m,M=y,x=y+n+1,T=y+n+2,A=y+1;a.push(M,x,A),a.push(x,T,A)}}this.setIndex(a),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Zn extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new L,d=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const A=T/e;h.x=-t*Math.cos(s+A*r)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(s+A*r)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(A+x,1-M),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const M=u[p][y+1],x=u[p][y],T=u[p+1][y],A=u[p+1][y+1];(p!==0||o>0)&&f.push(M,x,A),(p!==n-1||c<Math.PI)&&f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $n extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new L,h=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class xe extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _h extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vh extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Da extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class xh extends Da{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const co=new re,Ml=new L,Sl=new L;class yh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ca,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ml.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ml),Sl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sl),e.updateMatrixWorld(),co.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(co,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(co)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ic extends Tc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Mh extends yh{constructor(){super(new Ic(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class El extends Da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new Mh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Sh extends Da{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Eh extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const bl=new re;class bh{constructor(t,e,n=0,s=1/0){this.ray=new Tr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new wa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bl),this}intersectObject(t,e=!0,n=[]){return da(t,this,n,e),n.sort(Tl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)da(t[s],this,n,e);return n.sort(Tl),n}}function Tl(i,t){return i.distance-t.distance}function da(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)da(r[o],t,e,!0)}}function wl(i,t,e,n){const s=Th(n);switch(e){case pc:return i*t;case Ma:return i*t/s.components*s.byteLength;case Sa:return i*t/s.components*s.byteLength;case gc:return i*t*2/s.components*s.byteLength;case Ea:return i*t*2/s.components*s.byteLength;case mc:return i*t*3/s.components*s.byteLength;case pn:return i*t*4/s.components*s.byteLength;case ba:return i*t*4/s.components*s.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ur:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uo:case Oo:return Math.max(i,16)*Math.max(t,8)/4;case Do:case No:return Math.max(i,8)*Math.max(t,8)/2;case Fo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ta:case ea:case na:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ia:case sa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ra:case oa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Th(i){switch(i){case wn:case uc:return{byteLength:1,components:1};case _s:case hc:case Ss:return{byteLength:2,components:1};case xa:case ya:return{byteLength:2,components:4};case mi:case va:case Mn:return{byteLength:4,components:1};case dc:case fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_a}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_a);function Lc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wh(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ah=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rh=`#ifdef USE_ALPHAHASH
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
#endif`,Ch=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ph=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ih=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Uh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nh=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Oh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kh=`#ifdef USE_IRIDESCENCE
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
#endif`,Hh=`#ifdef USE_BUMPMAP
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
#endif`,Gh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$h=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Kh=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Zh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jh=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,id="gl_FragColor = linearToOutputTexel( gl_FragColor );",sd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ud=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,md=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,xd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,yd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Td=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ad=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Id=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ld=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ud=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Od=`#if defined( USE_POINTS_UV )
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
#endif`,Fd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gd=`#ifdef USE_MORPHTARGETS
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
#endif`,Vd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jd=`#ifdef USE_NORMALMAP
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
#endif`,Kd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ef=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,nf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,of=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,af=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,uf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,hf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,df=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,ff=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pf=`#ifdef USE_SKINNING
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
#endif`,mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,_f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mf=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sf=`#ifdef USE_TRANSMISSION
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
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Af=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rf=`uniform sampler2D t2D;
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
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,If=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Df=`#include <common>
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
}`,Uf=`#if DEPTH_PACKING == 3200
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
}`,Nf=`#define DISTANCE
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
}`,Of=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zf=`uniform float scale;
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
}`,kf=`uniform vec3 diffuse;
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
}`,Hf=`#include <common>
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Vf=`#define LAMBERT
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
}`,Wf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xf=`#define MATCAP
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
}`,qf=`#define MATCAP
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
}`,$f=`#define NORMAL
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
}`,Yf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jf=`#define PHONG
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
}`,Kf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zf=`#define STANDARD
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
}`,Jf=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Qf=`#define TOON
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
}`,tp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ep=`uniform float size;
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,sp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,rp=`uniform float rotation;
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
}`,op=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Ah,alphahash_pars_fragment:Rh,alphamap_fragment:Ch,alphamap_pars_fragment:Ph,alphatest_fragment:Ih,alphatest_pars_fragment:Lh,aomap_fragment:Dh,aomap_pars_fragment:Uh,batching_pars_vertex:Nh,batching_vertex:Oh,begin_vertex:Fh,beginnormal_vertex:Bh,bsdfs:zh,iridescence_fragment:kh,bumpmap_pars_fragment:Hh,clipping_planes_fragment:Gh,clipping_planes_pars_fragment:Vh,clipping_planes_pars_vertex:Wh,clipping_planes_vertex:Xh,color_fragment:qh,color_pars_fragment:$h,color_pars_vertex:Yh,color_vertex:jh,common:Kh,cube_uv_reflection_fragment:Zh,defaultnormal_vertex:Jh,displacementmap_pars_vertex:Qh,displacementmap_vertex:td,emissivemap_fragment:ed,emissivemap_pars_fragment:nd,colorspace_fragment:id,colorspace_pars_fragment:sd,envmap_fragment:rd,envmap_common_pars_fragment:od,envmap_pars_fragment:ad,envmap_pars_vertex:ld,envmap_physical_pars_fragment:xd,envmap_vertex:cd,fog_vertex:ud,fog_pars_vertex:hd,fog_fragment:dd,fog_pars_fragment:fd,gradientmap_pars_fragment:pd,lightmap_pars_fragment:md,lights_lambert_fragment:gd,lights_lambert_pars_fragment:_d,lights_pars_begin:vd,lights_toon_fragment:yd,lights_toon_pars_fragment:Md,lights_phong_fragment:Sd,lights_phong_pars_fragment:Ed,lights_physical_fragment:bd,lights_physical_pars_fragment:Td,lights_fragment_begin:wd,lights_fragment_maps:Ad,lights_fragment_end:Rd,logdepthbuf_fragment:Cd,logdepthbuf_pars_fragment:Pd,logdepthbuf_pars_vertex:Id,logdepthbuf_vertex:Ld,map_fragment:Dd,map_pars_fragment:Ud,map_particle_fragment:Nd,map_particle_pars_fragment:Od,metalnessmap_fragment:Fd,metalnessmap_pars_fragment:Bd,morphinstance_vertex:zd,morphcolor_vertex:kd,morphnormal_vertex:Hd,morphtarget_pars_vertex:Gd,morphtarget_vertex:Vd,normal_fragment_begin:Wd,normal_fragment_maps:Xd,normal_pars_fragment:qd,normal_pars_vertex:$d,normal_vertex:Yd,normalmap_pars_fragment:jd,clearcoat_normal_fragment_begin:Kd,clearcoat_normal_fragment_maps:Zd,clearcoat_pars_fragment:Jd,iridescence_pars_fragment:Qd,opaque_fragment:tf,packing:ef,premultiplied_alpha_fragment:nf,project_vertex:sf,dithering_fragment:rf,dithering_pars_fragment:of,roughnessmap_fragment:af,roughnessmap_pars_fragment:lf,shadowmap_pars_fragment:cf,shadowmap_pars_vertex:uf,shadowmap_vertex:hf,shadowmask_pars_fragment:df,skinbase_vertex:ff,skinning_pars_vertex:pf,skinning_vertex:mf,skinnormal_vertex:gf,specularmap_fragment:_f,specularmap_pars_fragment:vf,tonemapping_fragment:xf,tonemapping_pars_fragment:yf,transmission_fragment:Mf,transmission_pars_fragment:Sf,uv_pars_fragment:Ef,uv_pars_vertex:bf,uv_vertex:Tf,worldpos_vertex:wf,background_vert:Af,background_frag:Rf,backgroundCube_vert:Cf,backgroundCube_frag:Pf,cube_vert:If,cube_frag:Lf,depth_vert:Df,depth_frag:Uf,distanceRGBA_vert:Nf,distanceRGBA_frag:Of,equirect_vert:Ff,equirect_frag:Bf,linedashed_vert:zf,linedashed_frag:kf,meshbasic_vert:Hf,meshbasic_frag:Gf,meshlambert_vert:Vf,meshlambert_frag:Wf,meshmatcap_vert:Xf,meshmatcap_frag:qf,meshnormal_vert:$f,meshnormal_frag:Yf,meshphong_vert:jf,meshphong_frag:Kf,meshphysical_vert:Zf,meshphysical_frag:Jf,meshtoon_vert:Qf,meshtoon_frag:tp,points_vert:ep,points_frag:np,shadow_vert:ip,shadow_frag:sp,sprite_vert:rp,sprite_frag:op},ht={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},vn={basic:{uniforms:He([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:He([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new ct(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:He([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:He([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:He([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new ct(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:He([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:He([ht.points,ht.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:He([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:He([ht.common,ht.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:He([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:He([ht.sprite,ht.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:He([ht.common,ht.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:He([ht.lights,ht.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};vn.physical={uniforms:He([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const ir={r:0,b:0,g:0},si=new An,ap=new re;function lp(i,t,e,n,s,r,o){const a=new ct(0);let c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1;const T=g(M);T===null?p(a,c):T&&T.isColor&&(p(T,1),x=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===br)?(u===void 0&&(u=new Nt(new Kn(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Ji(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),si.copy(x.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ap.makeRotationFromEuler(si)),u.material.toneMapped=te.getTransfer(T.colorSpace)!==ae,(h!==T||d!==T.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Nt(new Ts(2,2),new ln({name:"BackgroundMaterial",uniforms:Ji(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=te.getTransfer(T.colorSpace)!==ae,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,x){M.getRGB(ir,bc(i)),n.buffers.color.setClear(ir.r,ir.g,ir.b,x,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:m,dispose:y}}function cp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(b,I,H,O,G){let F=!1;const N=h(O,H,I);r!==N&&(r=N,l(r.object)),F=f(b,O,H,G),F&&g(b,O,H,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(b,I,H,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,I,H){const O=H.wireframe===!0;let G=n[b.id];G===void 0&&(G={},n[b.id]=G);let F=G[I.id];F===void 0&&(F={},G[I.id]=F);let N=F[O];return N===void 0&&(N=d(c()),F[O]=N),N}function d(b){const I=[],H=[],O=[];for(let G=0;G<e;G++)I[G]=0,H[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:O,object:b,attributes:{},index:null}}function f(b,I,H,O){const G=r.attributes,F=I.attributes;let N=0;const k=H.getAttributes();for(const D in k)if(k[D].location>=0){const et=G[D];let at=F[D];if(at===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(at=b.instanceColor)),et===void 0||et.attribute!==at||at&&et.data!==at.data)return!0;N++}return r.attributesNum!==N||r.index!==O}function g(b,I,H,O){const G={},F=I.attributes;let N=0;const k=H.getAttributes();for(const D in k)if(k[D].location>=0){let et=F[D];et===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(et=b.instanceColor));const at={};at.attribute=et,et&&et.data&&(at.data=et.data),G[D]=at,N++}r.attributes=G,r.attributesNum=N,r.index=O}function _(){const b=r.newAttributes;for(let I=0,H=b.length;I<H;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){const H=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;H[b]=1,O[b]===0&&(i.enableVertexAttribArray(b),O[b]=1),G[b]!==I&&(i.vertexAttribDivisor(b,I),G[b]=I)}function y(){const b=r.newAttributes,I=r.enabledAttributes;for(let H=0,O=I.length;H<O;H++)I[H]!==b[H]&&(i.disableVertexAttribArray(H),I[H]=0)}function M(b,I,H,O,G,F,N){N===!0?i.vertexAttribIPointer(b,I,H,G,F):i.vertexAttribPointer(b,I,H,O,G,F)}function x(b,I,H,O){_();const G=O.attributes,F=H.getAttributes(),N=I.defaultAttributeValues;for(const k in F){const D=F[k];if(D.location>=0){let q=G[k];if(q===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){const et=q.normalized,at=q.itemSize,pt=t.get(q);if(pt===void 0)continue;const Dt=pt.buffer,Rt=pt.type,Ot=pt.bytesPerElement,j=Rt===i.INT||Rt===i.UNSIGNED_INT||q.gpuType===va;if(q.isInterleavedBufferAttribute){const Z=q.data,J=Z.stride,_t=q.offset;if(Z.isInstancedInterleavedBuffer){for(let gt=0;gt<D.locationSize;gt++)p(D.location+gt,Z.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let gt=0;gt<D.locationSize;gt++)m(D.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let gt=0;gt<D.locationSize;gt++)M(D.location+gt,at/D.locationSize,Rt,et,J*Ot,(_t+at/D.locationSize*gt)*Ot,j)}else{if(q.isInstancedBufferAttribute){for(let Z=0;Z<D.locationSize;Z++)p(D.location+Z,q.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Z=0;Z<D.locationSize;Z++)m(D.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let Z=0;Z<D.locationSize;Z++)M(D.location+Z,at/D.locationSize,Rt,et,at*Ot,at/D.locationSize*Z*Ot,j)}}else if(N!==void 0){const et=N[k];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(D.location,et);break;case 3:i.vertexAttrib3fv(D.location,et);break;case 4:i.vertexAttrib4fv(D.location,et);break;default:i.vertexAttrib1fv(D.location,et)}}}}y()}function T(){P();for(const b in n){const I=n[b];for(const H in I){const O=I[H];for(const G in O)u(O[G].object),delete O[G];delete I[H]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;const I=n[b.id];for(const H in I){const O=I[H];for(const G in O)u(O[G].object),delete O[G];delete I[H]}delete n[b.id]}function R(b){for(const I in n){const H=n[I];if(H[b.id]===void 0)continue;const O=H[b.id];for(const G in O)u(O[G].object),delete O[G];delete H[b.id]}}function P(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function up(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function hp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==pn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const P=R===Ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==wn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Mn&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function dp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ai,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const y=r?0:n,M=y*4;let x=p.clippingState||null;c.value=x,x=u(g,d,M,f);for(let T=0;T!==M;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==_;++M,x+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function fp(i){let t=new WeakMap;function e(o,a){return a===Po?o.mapping=ji:a===Io&&(o.mapping=Ki),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Po||a===Io)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new rh(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Hi=4,Al=[.125,.215,.35,.446,.526,.582],ui=20,uo=new Ic,Rl=new ct;let ho=null,fo=0,po=0,mo=!1;const li=(1+Math.sqrt(5))/2,zi=1/li,Cl=[new L(-li,zi,0),new L(li,zi,0),new L(-zi,0,li),new L(zi,0,li),new L(0,li,-zi),new L(0,li,zi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],pp=new L;class Pl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=pp}=r;ho=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ho,fo,po),this._renderer.xr.enabled=mo,t.scissorTest=!1,sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ho=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Ss,format:pn,colorSpace:Zi,depthBuffer:!1},s=Il(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Il(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mp(r)),this._blurMaterial=gp(r,t,e)}return s}_compileMaterial(t){const e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,uo)}_sceneToCubeUV(t,e,n,s,r){const c=new on(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Rl),h.toneMapping=Xn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const _=new Rn({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),m=new Nt(new Kn,_);let p=!1;const y=t.background;y?y.isColor&&(_.color.copy(y),t.background=null,p=!0):(_.color.copy(Rl),p=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));const T=this._cubeSize;sr(s,x*T,M>2?T:0,T,T),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ji||t.mapping===Ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ll());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;sr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,uo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cl[(s-r-1)%Cl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Nt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ui-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):ui;m>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ui}`);const p=[];let y=0;for(let R=0;R<ui;++R){const P=R/_,E=Math.exp(-P*P/2);p.push(E),R===0?y+=E:R<m&&(y+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const x=this._sizeLods[s],T=3*x*(s>M-Hi?s-M+Hi:0),A=4*(this._cubeSize-x);sr(e,T,A,3*x,2*x),c.setRenderTarget(e),c.render(h,uo)}}function mp(i){const t=[],e=[],n=[];let s=i;const r=i-Hi+1+Al.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Hi?c=Al[o-i+Hi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),M=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,P=A>2?0:-1,E=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];y.set(E,_*g*A),M.set(d,m*g*A);const b=[A,A,A,A,A,A];x.set(b,p*g*A)}const T=new be;T.setAttribute("position",new $e(y,_)),T.setAttribute("uv",new $e(M,m)),T.setAttribute("faceIndex",new $e(x,p)),t.push(T),s>Hi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Il(i,t,e){const n=new gi(i,t,e);return n.texture.mapping=br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function gp(i,t,e){const n=new Float32Array(ui),s=new L(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Ll(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Dl(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Ua(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _p(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Po||c===Io,u=c===ji||c===Ki;if(l||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Pl(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Pl(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function vp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ms("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function xp(i,t,e,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let M=0,x=y.length;M<x;M+=3){const T=y[M+0],A=y[M+1],R=y[M+2];d.push(T,A,A,R,R,T)}}else if(g!==void 0){const y=g.array;_=g.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const T=M+0,A=M+1,R=M+2;d.push(T,A,A,R,R,T)}}else return;const m=new(xc(d)?Ec:Sc)(d,1);m.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function yp(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*_[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Mp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sp(i,t,e){const n=new WeakMap,s=new ye;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let b=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let T=a.attributes.position.count*x,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const R=new Float32Array(T*A*4*h),P=new yc(R,T,A,h);P.type=Mn,P.needsUpdate=!0;const E=x*4;for(let I=0;I<h;I++){const H=p[I],O=y[I],G=M[I],F=T*A*4*I;for(let N=0;N<H.count;N++){const k=N*E;g===!0&&(s.fromBufferAttribute(H,N),R[F+k+0]=s.x,R[F+k+1]=s.y,R[F+k+2]=s.z,R[F+k+3]=0),_===!0&&(s.fromBufferAttribute(O,N),R[F+k+4]=s.x,R[F+k+5]=s.y,R[F+k+6]=s.z,R[F+k+7]=0),m===!0&&(s.fromBufferAttribute(G,N),R[F+k+8]=s.x,R[F+k+9]=s.y,R[F+k+10]=s.z,R[F+k+11]=G.itemSize===4?s.w:1)}}d={count:h,texture:P,size:new Ht(T,A)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ep(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Dc=new Be,Ul=new Cc(1,1),Uc=new yc,Nc=new Gu,Oc=new wc,Nl=[],Ol=[],Fl=new Float32Array(16),Bl=new Float32Array(9),zl=new Float32Array(4);function es(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Nl[s];if(r===void 0&&(r=new Float32Array(s),Nl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ar(i,t){let e=Ol[t];e===void 0&&(e=new Int32Array(t),Ol[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Tp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Ap(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function Rp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;zl.set(n),i.uniformMatrix2fv(this.addr,!1,zl),Re(e,n)}}function Cp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Bl.set(n),i.uniformMatrix3fv(this.addr,!1,Bl),Re(e,n)}}function Pp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Fl.set(n),i.uniformMatrix4fv(this.addr,!1,Fl),Re(e,n)}}function Ip(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Lp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function Dp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function Up(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Np(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function Fp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function Bp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function zp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ul.compareFunction=vc,r=Ul):r=Dc,e.setTexture2D(t||r,s)}function kp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nc,s)}function Hp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Oc,s)}function Gp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Uc,s)}function Vp(i){switch(i){case 5126:return bp;case 35664:return Tp;case 35665:return wp;case 35666:return Ap;case 35674:return Rp;case 35675:return Cp;case 35676:return Pp;case 5124:case 35670:return Ip;case 35667:case 35671:return Lp;case 35668:case 35672:return Dp;case 35669:case 35673:return Up;case 5125:return Np;case 36294:return Op;case 36295:return Fp;case 36296:return Bp;case 35678:case 36198:case 36298:case 36306:case 35682:return zp;case 35679:case 36299:case 36307:return kp;case 35680:case 36300:case 36308:case 36293:return Hp;case 36289:case 36303:case 36311:case 36292:return Gp}}function Wp(i,t){i.uniform1fv(this.addr,t)}function Xp(i,t){const e=es(t,this.size,2);i.uniform2fv(this.addr,e)}function qp(i,t){const e=es(t,this.size,3);i.uniform3fv(this.addr,e)}function $p(i,t){const e=es(t,this.size,4);i.uniform4fv(this.addr,e)}function Yp(i,t){const e=es(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jp(i,t){const e=es(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Kp(i,t){const e=es(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zp(i,t){i.uniform1iv(this.addr,t)}function Jp(i,t){i.uniform2iv(this.addr,t)}function Qp(i,t){i.uniform3iv(this.addr,t)}function tm(i,t){i.uniform4iv(this.addr,t)}function em(i,t){i.uniform1uiv(this.addr,t)}function nm(i,t){i.uniform2uiv(this.addr,t)}function im(i,t){i.uniform3uiv(this.addr,t)}function sm(i,t){i.uniform4uiv(this.addr,t)}function rm(i,t,e){const n=this.cache,s=t.length,r=Ar(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Dc,r[o])}function om(i,t,e){const n=this.cache,s=t.length,r=Ar(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nc,r[o])}function am(i,t,e){const n=this.cache,s=t.length,r=Ar(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Oc,r[o])}function lm(i,t,e){const n=this.cache,s=t.length,r=Ar(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Uc,r[o])}function cm(i){switch(i){case 5126:return Wp;case 35664:return Xp;case 35665:return qp;case 35666:return $p;case 35674:return Yp;case 35675:return jp;case 35676:return Kp;case 5124:case 35670:return Zp;case 35667:case 35671:return Jp;case 35668:case 35672:return Qp;case 35669:case 35673:return tm;case 5125:return em;case 36294:return nm;case 36295:return im;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return am;case 36289:case 36303:case 36311:case 36292:return lm}}class um{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vp(e.type)}}class hm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cm(e.type)}}class dm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const go=/(\w+)(\])?(\[|\.)?/g;function kl(i,t){i.seq.push(t),i.map[t.id]=t}function fm(i,t,e){const n=i.name,s=n.length;for(go.lastIndex=0;;){const r=go.exec(n),o=go.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){kl(e,l===void 0?new um(a,i,t):new hm(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new dm(a),kl(e,h)),e=h}}}class dr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);fm(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Hl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const pm=37297;let mm=0;function gm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Gl=new $t;function _m(i){te._getMatrix(Gl,te.workingColorSpace,i);const t=`mat3( ${Gl.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case gr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+gm(i.getShaderSource(t),a)}else return r}function vm(i,t){const e=_m(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function xm(i,t){let e;switch(t){case _u:e="Linear";break;case vu:e="Reinhard";break;case xu:e="Cineon";break;case lc:e="ACESFilmic";break;case Mu:e="AgX";break;case Su:e="Neutral";break;case yu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const rr=new L;function ym(){te.getLuminanceCoefficients(rr);const i=rr.x.toFixed(4),t=rr.y.toFixed(4),e=rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function Sm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Em(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ms(i){return i!==""}function Wl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const bm=/^[ \t]*#include +<([\w\d./]+)>/gm;function fa(i){return i.replace(bm,wm)}const Tm=new Map;function wm(i,t){let e=jt[t];if(e===void 0){const n=Tm.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fa(e)}const Am=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ql(i){return i.replace(Am,Rm)}function Rm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $l(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Cm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===oc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function Pm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ji:case Ki:t="ENVMAP_TYPE_CUBE";break;case br:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Im(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ki&&(t="ENVMAP_MODE_REFRACTION"),t}function Lm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ac:t="ENVMAP_BLENDING_MULTIPLY";break;case mu:t="ENVMAP_BLENDING_MIX";break;case gu:t="ENVMAP_BLENDING_ADD";break}return t}function Dm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Um(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Cm(e),l=Pm(e),u=Im(e),h=Lm(e),d=Dm(e),f=Mm(e),g=Sm(r),_=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ms).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ms).join(`
`),p.length>0&&(p+=`
`)):(m=[$l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),p=[$l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,vm("linearToOutputTexel",e.outputColorSpace),ym(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ms).join(`
`)),o=fa(o),o=Wl(o,e),o=Xl(o,e),a=fa(a),a=Wl(a,e),a=Xl(a,e),o=ql(o),a=ql(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===$a?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$a?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+o,x=y+p+a,T=Hl(s,s.VERTEX_SHADER,M),A=Hl(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(I){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(T)||"",G=s.getShaderInfoLog(A)||"",F=H.trim(),N=O.trim(),k=G.trim();let D=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,A);else{const et=Vl(s,T,"vertex"),at=Vl(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+et+`
`+at)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||k==="")&&(q=!1);q&&(I.diagnostics={runnable:D,programLog:F,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(T),s.deleteShader(A),P=new dr(s,_),E=Em(s,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,pm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}let Nm=0;class Om{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Fm(t),e.set(t,n)),n}}class Fm{constructor(t){this.id=Nm++,this.code=t,this.usedTimes=0}}function Bm(i,t,e,n,s,r,o){const a=new wa,c=new Om,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,b,I,H,O){const G=H.fog,F=O.geometry,N=E.isMeshStandardMaterial?H.environment:null,k=(E.isMeshStandardMaterial?e:t).get(E.envMap||N),D=k&&k.mapping===br?k.image.height:null,q=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const et=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,at=et!==void 0?et.length:0;let pt=0;F.morphAttributes.position!==void 0&&(pt=1),F.morphAttributes.normal!==void 0&&(pt=2),F.morphAttributes.color!==void 0&&(pt=3);let Dt,Rt,Ot,j;if(q){const ne=vn[q];Dt=ne.vertexShader,Rt=ne.fragmentShader}else Dt=E.vertexShader,Rt=E.fragmentShader,c.update(E),Ot=c.getVertexShaderID(E),j=c.getFragmentShaderID(E);const Z=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),_t=O.isInstancedMesh===!0,gt=O.isBatchedMesh===!0,Gt=!!E.map,Le=!!E.matcap,C=!!k,de=!!E.aoMap,Xt=!!E.lightMap,Bt=!!E.bumpMap,St=!!E.normalMap,fe=!!E.displacementMap,Et=!!E.emissiveMap,Yt=!!E.metalnessMap,Ce=!!E.roughnessMap,Me=E.anisotropy>0,w=E.clearcoat>0,v=E.dispersion>0,V=E.iridescence>0,K=E.sheen>0,tt=E.transmission>0,Y=Me&&!!E.anisotropyMap,At=w&&!!E.clearcoatMap,lt=w&&!!E.clearcoatNormalMap,bt=w&&!!E.clearcoatRoughnessMap,Tt=V&&!!E.iridescenceMap,rt=V&&!!E.iridescenceThicknessMap,mt=K&&!!E.sheenColorMap,Ft=K&&!!E.sheenRoughnessMap,wt=!!E.specularMap,dt=!!E.specularColorMap,qt=!!E.specularIntensityMap,U=tt&&!!E.transmissionMap,ot=tt&&!!E.thicknessMap,ut=!!E.gradientMap,xt=!!E.alphaMap,nt=E.alphaTest>0,Q=!!E.alphaHash,Mt=!!E.extensions;let Vt=Xn;E.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Vt=i.toneMapping);const ue={shaderID:q,shaderType:E.type,shaderName:E.name,vertexShader:Dt,fragmentShader:Rt,defines:E.defines,customVertexShaderID:Ot,customFragmentShaderID:j,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:gt,batchingColor:gt&&O._colorsTexture!==null,instancing:_t,instancingColor:_t&&O.instanceColor!==null,instancingMorph:_t&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Zi,alphaToCoverage:!!E.alphaToCoverage,map:Gt,matcap:Le,envMap:C,envMapMode:C&&k.mapping,envMapCubeUVHeight:D,aoMap:de,lightMap:Xt,bumpMap:Bt,normalMap:St,displacementMap:d&&fe,emissiveMap:Et,normalMapObjectSpace:St&&E.normalMapType===wu,normalMapTangentSpace:St&&E.normalMapType===_c,metalnessMap:Yt,roughnessMap:Ce,anisotropy:Me,anisotropyMap:Y,clearcoat:w,clearcoatMap:At,clearcoatNormalMap:lt,clearcoatRoughnessMap:bt,dispersion:v,iridescence:V,iridescenceMap:Tt,iridescenceThicknessMap:rt,sheen:K,sheenColorMap:mt,sheenRoughnessMap:Ft,specularMap:wt,specularColorMap:dt,specularIntensityMap:qt,transmission:tt,transmissionMap:U,thicknessMap:ot,gradientMap:ut,opaque:E.transparent===!1&&E.blending===Vi&&E.alphaToCoverage===!1,alphaMap:xt,alphaTest:nt,alphaHash:Q,combine:E.combine,mapUv:Gt&&_(E.map.channel),aoMapUv:de&&_(E.aoMap.channel),lightMapUv:Xt&&_(E.lightMap.channel),bumpMapUv:Bt&&_(E.bumpMap.channel),normalMapUv:St&&_(E.normalMap.channel),displacementMapUv:fe&&_(E.displacementMap.channel),emissiveMapUv:Et&&_(E.emissiveMap.channel),metalnessMapUv:Yt&&_(E.metalnessMap.channel),roughnessMapUv:Ce&&_(E.roughnessMap.channel),anisotropyMapUv:Y&&_(E.anisotropyMap.channel),clearcoatMapUv:At&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:lt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(E.sheenRoughnessMap.channel),specularMapUv:wt&&_(E.specularMap.channel),specularColorMapUv:dt&&_(E.specularColorMap.channel),specularIntensityMapUv:qt&&_(E.specularIntensityMap.channel),transmissionMapUv:U&&_(E.transmissionMap.channel),thicknessMapUv:ot&&_(E.thicknessMap.channel),alphaMapUv:xt&&_(E.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(St||Me),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(Gt||xt),fog:!!G,useFog:E.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:J,skinning:O.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:pt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Gt&&E.map.isVideoTexture===!0&&te.getTransfer(E.map.colorSpace)===ae,decodeVideoTextureEmissive:Et&&E.emissiveMap.isVideoTexture===!0&&te.getTransfer(E.emissiveMap.colorSpace)===ae,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===we,flipSided:E.side===qe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Mt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&E.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function p(E){const b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)b.push(I),b.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(y(b,E),M(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function y(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function M(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){const b=g[E.type];let I;if(b){const H=vn[b];I=eh.clone(H.uniforms)}else I=E.uniforms;return I}function T(E,b){let I;for(let H=0,O=u.length;H<O;H++){const G=u[H];if(G.cacheKey===b){I=G,++I.usedTimes;break}}return I===void 0&&(I=new Um(i,b,E,r),u.push(I)),I}function A(E){if(--E.usedTimes===0){const b=u.indexOf(E);u[b]=u[u.length-1],u.pop(),E.destroy()}}function R(E){c.remove(E)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:R,programs:u,dispose:P}}function zm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function km(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||km),n.length>1&&n.sort(d||Yl),s.length>1&&s.sort(d||Yl)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Hm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new jl,i.set(n,[o])):s>=r.length?(o=new jl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ct};break;case"SpotLight":e={position:new L,direction:new L,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":e={color:new ct,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Vm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Wm=0;function Xm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qm(i){const t=new Gm,e=Vm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new re,o=new re;function a(l){let u=0,h=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,M=0,x=0,T=0,A=0,R=0;l.sort(Xm);for(let E=0,b=l.length;E<b;E++){const I=l[E],H=I.color,O=I.intensity,G=I.distance,F=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=H.r*O,h+=H.g*O,d+=H.b*O;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],O);R++}else if(I.isDirectionalLight){const N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const k=I.shadow,D=e.get(I);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=I.shadow.matrix,y++}n.directional[f]=N,f++}else if(I.isSpotLight){const N=t.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(H).multiplyScalar(O),N.distance=G,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[_]=N;const k=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,k.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[_]=k.matrix,I.castShadow){const D=e.get(I);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=F,x++}_++}else if(I.isRectAreaLight){const N=t.get(I);N.color.copy(H).multiplyScalar(O),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=N,m++}else if(I.isPointLight){const N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){const k=I.shadow,D=e.get(I);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,D.shadowCameraNear=k.camera.near,D.shadowCameraFar=k.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=N,g++}else if(I.isHemisphereLight){const N=t.get(I);N.skyColor.copy(I.color).multiplyScalar(O),N.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==M||P.numSpotShadows!==x||P.numSpotMaps!==T||P.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=M,P.numSpotShadows=x,P.numSpotMaps=T,P.numLightProbes=R,n.version=Wm++)}function c(l,u){let h=0,d=0,f=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const M=l[p];if(M.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(M.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Kl(i){const t=new qm(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function $m(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Kl(i),t.set(s,[a])):r>=o.length?(a=new Kl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ym=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Km(i,t,e){let n=new Ca;const s=new Ht,r=new Ht,o=new ye,a=new _h({depthPacking:Tu}),c=new vh,l={},u=e.maxTextureSize,h={[Yn]:qe,[qe]:Yn,[we]:we},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Ym,fragmentShader:jm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new be;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rc;let p=this.type;this.render=function(A,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const E=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Wn),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const O=p!==Nn&&this.type===Nn,G=p===Nn&&this.type!==Nn;for(let F=0,N=A.length;F<N;F++){const k=A[F],D=k.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const q=D.getFrameExtents();if(s.multiply(q),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,D.mapSize.y=r.y)),D.map===null||O===!0||G===!0){const at=this.type!==Nn?{minFilter:Qe,magFilter:Qe}:{};D.map!==null&&D.map.dispose(),D.map=new gi(s.x,s.y,at),D.map.texture.name=k.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();const et=D.getViewportCount();for(let at=0;at<et;at++){const pt=D.getViewport(at);o.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),H.viewport(o),D.updateMatrices(k,at),n=D.getFrustum(),x(R,P,D.camera,k,this.type)}D.isPointLightShadow!==!0&&this.type===Nn&&y(D,P),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,b,I)};function y(A,R){const P=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new gi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,P,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,P,f,_,null)}function M(A,R,P,E){let b=null;const I=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)b=I;else if(b=P.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const H=b.uuid,O=R.uuid;let G=l[H];G===void 0&&(G={},l[H]=G);let F=G[O];F===void 0&&(F=b.clone(),G[O]=F,R.addEventListener("dispose",T)),b=F}if(b.visible=R.visible,b.wireframe=R.wireframe,E===Nn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:h[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const H=i.properties.get(b);H.light=P}return b}function x(A,R,P,E,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Nn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const O=t.update(A),G=A.material;if(Array.isArray(G)){const F=O.groups;for(let N=0,k=F.length;N<k;N++){const D=F[N],q=G[D.materialIndex];if(q&&q.visible){const et=M(A,q,E,b);A.onBeforeShadow(i,A,R,P,O,et,D),i.renderBufferDirect(P,null,O,et,A,D),A.onAfterShadow(i,A,R,P,O,et,D)}}}else if(G.visible){const F=M(A,G,E,b);A.onBeforeShadow(i,A,R,P,O,F,null),i.renderBufferDirect(P,null,O,F,A,null),A.onAfterShadow(i,A,R,P,O,F,null)}}const H=A.children;for(let O=0,G=H.length;O<G;O++)x(H[O],R,P,E,b)}function T(A){A.target.removeEventListener("dispose",T);for(const P in l){const E=l[P],b=A.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}const Zm={[Eo]:bo,[To]:Ro,[wo]:Co,[Yi]:Ao,[bo]:Eo,[Ro]:To,[Co]:wo,[Ao]:Yi};function Jm(i,t){function e(){let U=!1;const ot=new ye;let ut=null;const xt=new ye(0,0,0,0);return{setMask:function(nt){ut!==nt&&!U&&(i.colorMask(nt,nt,nt,nt),ut=nt)},setLocked:function(nt){U=nt},setClear:function(nt,Q,Mt,Vt,ue){ue===!0&&(nt*=Vt,Q*=Vt,Mt*=Vt),ot.set(nt,Q,Mt,Vt),xt.equals(ot)===!1&&(i.clearColor(nt,Q,Mt,Vt),xt.copy(ot))},reset:function(){U=!1,ut=null,xt.set(-1,0,0,0)}}}function n(){let U=!1,ot=!1,ut=null,xt=null,nt=null;return{setReversed:function(Q){if(ot!==Q){const Mt=t.get("EXT_clip_control");Q?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),ot=Q;const Vt=nt;nt=null,this.setClear(Vt)}},getReversed:function(){return ot},setTest:function(Q){Q?Z(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(Q){ut!==Q&&!U&&(i.depthMask(Q),ut=Q)},setFunc:function(Q){if(ot&&(Q=Zm[Q]),xt!==Q){switch(Q){case Eo:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Q}},setLocked:function(Q){U=Q},setClear:function(Q){nt!==Q&&(ot&&(Q=1-Q),i.clearDepth(Q),nt=Q)},reset:function(){U=!1,ut=null,xt=null,nt=null,ot=!1}}}function s(){let U=!1,ot=null,ut=null,xt=null,nt=null,Q=null,Mt=null,Vt=null,ue=null;return{setTest:function(ne){U||(ne?Z(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(ne){ot!==ne&&!U&&(i.stencilMask(ne),ot=ne)},setFunc:function(ne,Cn,gn){(ut!==ne||xt!==Cn||nt!==gn)&&(i.stencilFunc(ne,Cn,gn),ut=ne,xt=Cn,nt=gn)},setOp:function(ne,Cn,gn){(Q!==ne||Mt!==Cn||Vt!==gn)&&(i.stencilOp(ne,Cn,gn),Q=ne,Mt=Cn,Vt=gn)},setLocked:function(ne){U=ne},setClear:function(ne){ue!==ne&&(i.clearStencil(ne),ue=ne)},reset:function(){U=!1,ot=null,ut=null,xt=null,nt=null,Q=null,Mt=null,Vt=null,ue=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,M=null,x=null,T=null,A=null,R=new ct(0,0,0),P=0,E=!1,b=null,I=null,H=null,O=null,G=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,k=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(D)[1]),N=k>=1):D.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),N=k>=2);let q=null,et={};const at=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),Dt=new ye().fromArray(at),Rt=new ye().fromArray(pt);function Ot(U,ot,ut,xt){const nt=new Uint8Array(4),Q=i.createTexture();i.bindTexture(U,Q),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<ut;Mt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(ot+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return Q}const j={};j[i.TEXTURE_2D]=Ot(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(Yi),Bt(!1),St(Va),Z(i.CULL_FACE),de(Wn);function Z(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function J(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function _t(U,ot){return h[U]!==ot?(i.bindFramebuffer(U,ot),h[U]=ot,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ot),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function gt(U,ot){let ut=f,xt=!1;if(U){ut=d.get(ot),ut===void 0&&(ut=[],d.set(ot,ut));const nt=U.textures;if(ut.length!==nt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Mt=nt.length;Q<Mt;Q++)ut[Q]=i.COLOR_ATTACHMENT0+Q;ut.length=nt.length,xt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ut)}function Gt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const Le={[ci]:i.FUNC_ADD,[Jc]:i.FUNC_SUBTRACT,[Qc]:i.FUNC_REVERSE_SUBTRACT};Le[tu]=i.MIN,Le[eu]=i.MAX;const C={[nu]:i.ZERO,[iu]:i.ONE,[su]:i.SRC_COLOR,[Mo]:i.SRC_ALPHA,[uu]:i.SRC_ALPHA_SATURATE,[lu]:i.DST_COLOR,[ou]:i.DST_ALPHA,[ru]:i.ONE_MINUS_SRC_COLOR,[So]:i.ONE_MINUS_SRC_ALPHA,[cu]:i.ONE_MINUS_DST_COLOR,[au]:i.ONE_MINUS_DST_ALPHA,[hu]:i.CONSTANT_COLOR,[du]:i.ONE_MINUS_CONSTANT_COLOR,[fu]:i.CONSTANT_ALPHA,[pu]:i.ONE_MINUS_CONSTANT_ALPHA};function de(U,ot,ut,xt,nt,Q,Mt,Vt,ue,ne){if(U===Wn){_===!0&&(J(i.BLEND),_=!1);return}if(_===!1&&(Z(i.BLEND),_=!0),U!==Zc){if(U!==m||ne!==E){if((p!==ci||x!==ci)&&(i.blendEquation(i.FUNC_ADD),p=ci,x=ci),ne)switch(U){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.ONE,i.ONE);break;case Wa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xa:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,M=null,T=null,A=null,R.set(0,0,0),P=0,m=U,E=ne}return}nt=nt||ot,Q=Q||ut,Mt=Mt||xt,(ot!==p||nt!==x)&&(i.blendEquationSeparate(Le[ot],Le[nt]),p=ot,x=nt),(ut!==y||xt!==M||Q!==T||Mt!==A)&&(i.blendFuncSeparate(C[ut],C[xt],C[Q],C[Mt]),y=ut,M=xt,T=Q,A=Mt),(Vt.equals(R)===!1||ue!==P)&&(i.blendColor(Vt.r,Vt.g,Vt.b,ue),R.copy(Vt),P=ue),m=U,E=!1}function Xt(U,ot){U.side===we?J(i.CULL_FACE):Z(i.CULL_FACE);let ut=U.side===qe;ot&&(ut=!ut),Bt(ut),U.blending===Vi&&U.transparent===!1?de(Wn):de(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const xt=U.stencilWrite;a.setTest(xt),xt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Et(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(U){b!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),b=U)}function St(U){U!==jc?(Z(i.CULL_FACE),U!==I&&(U===Va?i.cullFace(i.BACK):U===Kc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),I=U}function fe(U){U!==H&&(N&&i.lineWidth(U),H=U)}function Et(U,ot,ut){U?(Z(i.POLYGON_OFFSET_FILL),(O!==ot||G!==ut)&&(i.polygonOffset(ot,ut),O=ot,G=ut)):J(i.POLYGON_OFFSET_FILL)}function Yt(U){U?Z(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Ce(U){U===void 0&&(U=i.TEXTURE0+F-1),q!==U&&(i.activeTexture(U),q=U)}function Me(U,ot,ut){ut===void 0&&(q===null?ut=i.TEXTURE0+F-1:ut=q);let xt=et[ut];xt===void 0&&(xt={type:void 0,texture:void 0},et[ut]=xt),(xt.type!==U||xt.texture!==ot)&&(q!==ut&&(i.activeTexture(ut),q=ut),i.bindTexture(U,ot||j[U]),xt.type=U,xt.texture=ot)}function w(){const U=et[q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(U){Dt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Dt.copy(U))}function Ft(U){Rt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Rt.copy(U))}function wt(U,ot){let ut=l.get(ot);ut===void 0&&(ut=new WeakMap,l.set(ot,ut));let xt=ut.get(U);xt===void 0&&(xt=i.getUniformBlockIndex(ot,U.name),ut.set(U,xt))}function dt(U,ot){const xt=l.get(ot).get(U);c.get(ot)!==xt&&(i.uniformBlockBinding(ot,xt,U.__bindingPointIndex),c.set(ot,xt))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},q=null,et={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,M=null,x=null,T=null,A=null,R=new ct(0,0,0),P=0,E=!1,b=null,I=null,H=null,O=null,G=null,Dt.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:J,bindFramebuffer:_t,drawBuffers:gt,useProgram:Gt,setBlending:de,setMaterial:Xt,setFlipSided:Bt,setCullFace:St,setLineWidth:fe,setPolygonOffset:Et,setScissorTest:Yt,activeTexture:Ce,bindTexture:Me,unbindTexture:w,compressedTexImage2D:v,compressedTexImage3D:V,texImage2D:Tt,texImage3D:rt,updateUBOMapping:wt,uniformBlockBinding:dt,texStorage2D:lt,texStorage3D:bt,texSubImage2D:K,texSubImage3D:tt,compressedTexSubImage2D:Y,compressedTexSubImage3D:At,scissor:mt,viewport:Ft,reset:qt}}function Qm(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return f?new OffscreenCanvas(w,v):vr("canvas")}function _(w,v,V){let K=1;const tt=Me(w);if((tt.width>V||tt.height>V)&&(K=V/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Y=Math.floor(K*tt.width),At=Math.floor(K*tt.height);h===void 0&&(h=g(Y,At));const lt=v?g(Y,At):h;return lt.width=Y,lt.height=At,lt.getContext("2d").drawImage(w,0,0,Y,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+At+")."),lt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,v,V,K,tt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=v;if(v===i.RED&&(V===i.FLOAT&&(Y=i.R32F),V===i.HALF_FLOAT&&(Y=i.R16F),V===i.UNSIGNED_BYTE&&(Y=i.R8)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.R8UI),V===i.UNSIGNED_SHORT&&(Y=i.R16UI),V===i.UNSIGNED_INT&&(Y=i.R32UI),V===i.BYTE&&(Y=i.R8I),V===i.SHORT&&(Y=i.R16I),V===i.INT&&(Y=i.R32I)),v===i.RG&&(V===i.FLOAT&&(Y=i.RG32F),V===i.HALF_FLOAT&&(Y=i.RG16F),V===i.UNSIGNED_BYTE&&(Y=i.RG8)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.RG8UI),V===i.UNSIGNED_SHORT&&(Y=i.RG16UI),V===i.UNSIGNED_INT&&(Y=i.RG32UI),V===i.BYTE&&(Y=i.RG8I),V===i.SHORT&&(Y=i.RG16I),V===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),V===i.UNSIGNED_INT&&(Y=i.RGB32UI),V===i.BYTE&&(Y=i.RGB8I),V===i.SHORT&&(Y=i.RGB16I),V===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),V===i.UNSIGNED_INT&&(Y=i.RGBA32UI),V===i.BYTE&&(Y=i.RGBA8I),V===i.SHORT&&(Y=i.RGBA16I),V===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),v===i.RGBA){const At=tt?gr:te.getTransfer(K);V===i.FLOAT&&(Y=i.RGBA32F),V===i.HALF_FLOAT&&(Y=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Y=At===ae?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(w,v){let V;return w?v===null||v===mi||v===vs?V=i.DEPTH24_STENCIL8:v===Mn?V=i.DEPTH32F_STENCIL8:v===_s&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===mi||v===vs?V=i.DEPTH_COMPONENT24:v===Mn?V=i.DEPTH_COMPONENT32F:v===_s&&(V=i.DEPTH_COMPONENT16),V}function T(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Qe&&w.minFilter!==yn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function A(w){const v=w.target;v.removeEventListener("dispose",A),P(v),v.isVideoTexture&&u.delete(v)}function R(w){const v=w.target;v.removeEventListener("dispose",R),b(v)}function P(w){const v=n.get(w);if(v.__webglInit===void 0)return;const V=w.source,K=d.get(V);if(K){const tt=K[v.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&E(w),Object.keys(K).length===0&&d.delete(V)}n.remove(w)}function E(w){const v=n.get(w);i.deleteTexture(v.__webglTexture);const V=w.source,K=d.get(V);delete K[v.__cacheKey],o.memory.textures--}function b(w){const v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let tt=0;tt<v.__webglFramebuffer[K].length;tt++)i.deleteFramebuffer(v.__webglFramebuffer[K][tt]);else i.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)i.deleteFramebuffer(v.__webglFramebuffer[K]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const V=w.textures;for(let K=0,tt=V.length;K<tt;K++){const Y=n.get(V[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(V[K])}n.remove(w)}let I=0;function H(){I=0}function O(){const w=I;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function G(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function F(w,v){const V=n.get(w);if(w.isVideoTexture&&Yt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&V.__version!==w.version){const K=w.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,w,v);return}}else w.isExternalTexture&&(V.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function N(w,v){const V=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){j(V,w,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function k(w,v){const V=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){j(V,w,v);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function D(w,v){const V=n.get(w);if(w.version>0&&V.__version!==w.version){Z(V,w,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}const q={[mr]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},et={[Qe]:i.NEAREST,[Eu]:i.NEAREST_MIPMAP_NEAREST,[Ps]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Dr]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},at={[Au]:i.NEVER,[Du]:i.ALWAYS,[Ru]:i.LESS,[vc]:i.LEQUAL,[Cu]:i.EQUAL,[Lu]:i.GEQUAL,[Pu]:i.GREATER,[Iu]:i.NOTEQUAL};function pt(w,v){if(v.type===Mn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===yn||v.magFilter===Dr||v.magFilter===Ps||v.magFilter===fi||v.minFilter===yn||v.minFilter===Dr||v.minFilter===Ps||v.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,q[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,q[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,q[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,et[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,et[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,at[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Qe||v.minFilter!==Ps&&v.minFilter!==fi||v.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Dt(w,v){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",A));const K=v.source;let tt=d.get(K);tt===void 0&&(tt={},d.set(K,tt));const Y=G(v);if(Y!==w.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),tt[Y].usedTimes++;const At=tt[w.__cacheKey];At!==void 0&&(tt[w.__cacheKey].usedTimes--,At.usedTimes===0&&E(v)),w.__cacheKey=Y,w.__webglTexture=tt[Y].texture}return V}function Rt(w,v,V){return Math.floor(Math.floor(w/V)/v)}function Ot(w,v,V,K){const Y=w.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,V,K,v.data);else{Y.sort((rt,mt)=>rt.start-mt.start);let At=0;for(let rt=1;rt<Y.length;rt++){const mt=Y[At],Ft=Y[rt],wt=mt.start+mt.count,dt=Rt(Ft.start,v.width,4),qt=Rt(mt.start,v.width,4);Ft.start<=wt+1&&dt===qt&&Rt(Ft.start+Ft.count-1,v.width,4)===dt?mt.count=Math.max(mt.count,Ft.start+Ft.count-mt.start):(++At,Y[At]=Ft)}Y.length=At+1;const lt=i.getParameter(i.UNPACK_ROW_LENGTH),bt=i.getParameter(i.UNPACK_SKIP_PIXELS),Tt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let rt=0,mt=Y.length;rt<mt;rt++){const Ft=Y[rt],wt=Math.floor(Ft.start/4),dt=Math.ceil(Ft.count/4),qt=wt%v.width,U=Math.floor(wt/v.width),ot=dt,ut=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,qt,U,ot,ut,V,K,v.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function j(w,v,V){let K=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(K=i.TEXTURE_3D);const tt=Dt(w,v),Y=v.source;e.bindTexture(K,w.__webglTexture,i.TEXTURE0+V);const At=n.get(Y);if(Y.version!==At.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);const lt=te.getPrimaries(te.workingColorSpace),bt=v.colorSpace===Vn?null:te.getPrimaries(v.colorSpace),Tt=v.colorSpace===Vn||lt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let rt=_(v.image,!1,s.maxTextureSize);rt=Ce(v,rt);const mt=r.convert(v.format,v.colorSpace),Ft=r.convert(v.type);let wt=M(v.internalFormat,mt,Ft,v.colorSpace,v.isVideoTexture);pt(K,v);let dt;const qt=v.mipmaps,U=v.isVideoTexture!==!0,ot=At.__version===void 0||tt===!0,ut=Y.dataReady,xt=T(v,rt);if(v.isDepthTexture)wt=x(v.format===ys,v.type),ot&&(U?e.texStorage2D(i.TEXTURE_2D,1,wt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,wt,rt.width,rt.height,0,mt,Ft,null));else if(v.isDataTexture)if(qt.length>0){U&&ot&&e.texStorage2D(i.TEXTURE_2D,xt,wt,qt[0].width,qt[0].height);for(let nt=0,Q=qt.length;nt<Q;nt++)dt=qt[nt],U?ut&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt.width,dt.height,mt,Ft,dt.data):e.texImage2D(i.TEXTURE_2D,nt,wt,dt.width,dt.height,0,mt,Ft,dt.data);v.generateMipmaps=!1}else U?(ot&&e.texStorage2D(i.TEXTURE_2D,xt,wt,rt.width,rt.height),ut&&Ot(v,rt,mt,Ft)):e.texImage2D(i.TEXTURE_2D,0,wt,rt.width,rt.height,0,mt,Ft,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,wt,qt[0].width,qt[0].height,rt.depth);for(let nt=0,Q=qt.length;nt<Q;nt++)if(dt=qt[nt],v.format!==pn)if(mt!==null)if(U){if(ut)if(v.layerUpdates.size>0){const Mt=wl(dt.width,dt.height,v.format,v.type);for(const Vt of v.layerUpdates){const ue=dt.data.subarray(Vt*Mt/dt.data.BYTES_PER_ELEMENT,(Vt+1)*Mt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Vt,dt.width,dt.height,1,mt,ue)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,rt.depth,mt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,wt,dt.width,dt.height,rt.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,rt.depth,mt,Ft,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,wt,dt.width,dt.height,rt.depth,0,mt,Ft,dt.data)}else{U&&ot&&e.texStorage2D(i.TEXTURE_2D,xt,wt,qt[0].width,qt[0].height);for(let nt=0,Q=qt.length;nt<Q;nt++)dt=qt[nt],v.format!==pn?mt!==null?U?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,dt.width,dt.height,mt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,wt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ut&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt.width,dt.height,mt,Ft,dt.data):e.texImage2D(i.TEXTURE_2D,nt,wt,dt.width,dt.height,0,mt,Ft,dt.data)}else if(v.isDataArrayTexture)if(U){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,wt,rt.width,rt.height,rt.depth),ut)if(v.layerUpdates.size>0){const nt=wl(rt.width,rt.height,v.format,v.type);for(const Q of v.layerUpdates){const Mt=rt.data.subarray(Q*nt/rt.data.BYTES_PER_ELEMENT,(Q+1)*nt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,mt,Ft,Mt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,mt,Ft,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,rt.width,rt.height,rt.depth,0,mt,Ft,rt.data);else if(v.isData3DTexture)U?(ot&&e.texStorage3D(i.TEXTURE_3D,xt,wt,rt.width,rt.height,rt.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,mt,Ft,rt.data)):e.texImage3D(i.TEXTURE_3D,0,wt,rt.width,rt.height,rt.depth,0,mt,Ft,rt.data);else if(v.isFramebufferTexture){if(ot)if(U)e.texStorage2D(i.TEXTURE_2D,xt,wt,rt.width,rt.height);else{let nt=rt.width,Q=rt.height;for(let Mt=0;Mt<xt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,wt,nt,Q,0,mt,Ft,null),nt>>=1,Q>>=1}}else if(qt.length>0){if(U&&ot){const nt=Me(qt[0]);e.texStorage2D(i.TEXTURE_2D,xt,wt,nt.width,nt.height)}for(let nt=0,Q=qt.length;nt<Q;nt++)dt=qt[nt],U?ut&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,mt,Ft,dt):e.texImage2D(i.TEXTURE_2D,nt,wt,mt,Ft,dt);v.generateMipmaps=!1}else if(U){if(ot){const nt=Me(rt);e.texStorage2D(i.TEXTURE_2D,xt,wt,nt.width,nt.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Ft,rt)}else e.texImage2D(i.TEXTURE_2D,0,wt,mt,Ft,rt);m(v)&&p(K),At.__version=Y.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Z(w,v,V){if(v.image.length!==6)return;const K=Dt(w,v),tt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+V);const Y=n.get(tt);if(tt.version!==Y.__version||K===!0){e.activeTexture(i.TEXTURE0+V);const At=te.getPrimaries(te.workingColorSpace),lt=v.colorSpace===Vn?null:te.getPrimaries(v.colorSpace),bt=v.colorSpace===Vn||At===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Tt=v.isCompressedTexture||v.image[0].isCompressedTexture,rt=v.image[0]&&v.image[0].isDataTexture,mt=[];for(let Q=0;Q<6;Q++)!Tt&&!rt?mt[Q]=_(v.image[Q],!0,s.maxCubemapSize):mt[Q]=rt?v.image[Q].image:v.image[Q],mt[Q]=Ce(v,mt[Q]);const Ft=mt[0],wt=r.convert(v.format,v.colorSpace),dt=r.convert(v.type),qt=M(v.internalFormat,wt,dt,v.colorSpace),U=v.isVideoTexture!==!0,ot=Y.__version===void 0||K===!0,ut=tt.dataReady;let xt=T(v,Ft);pt(i.TEXTURE_CUBE_MAP,v);let nt;if(Tt){U&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,qt,Ft.width,Ft.height);for(let Q=0;Q<6;Q++){nt=mt[Q].mipmaps;for(let Mt=0;Mt<nt.length;Mt++){const Vt=nt[Mt];v.format!==pn?wt!==null?U?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,0,0,Vt.width,Vt.height,wt,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,qt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,0,0,Vt.width,Vt.height,wt,dt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,qt,Vt.width,Vt.height,0,wt,dt,Vt.data)}}}else{if(nt=v.mipmaps,U&&ot){nt.length>0&&xt++;const Q=Me(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,qt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){U?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,mt[Q].width,mt[Q].height,wt,dt,mt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,mt[Q].width,mt[Q].height,0,wt,dt,mt[Q].data);for(let Mt=0;Mt<nt.length;Mt++){const ue=nt[Mt].image[Q].image;U?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,0,0,ue.width,ue.height,wt,dt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,qt,ue.width,ue.height,0,wt,dt,ue.data)}}else{U?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,wt,dt,mt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,wt,dt,mt[Q]);for(let Mt=0;Mt<nt.length;Mt++){const Vt=nt[Mt];U?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,0,0,wt,dt,Vt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,qt,wt,dt,Vt.image[Q])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),Y.__version=tt.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function J(w,v,V,K,tt,Y){const At=r.convert(V.format,V.colorSpace),lt=r.convert(V.type),bt=M(V.internalFormat,At,lt,V.colorSpace),Tt=n.get(v),rt=n.get(V);if(rt.__renderTarget=v,!Tt.__hasExternalTextures){const mt=Math.max(1,v.width>>Y),Ft=Math.max(1,v.height>>Y);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,bt,mt,Ft,v.depth,0,At,lt,null):e.texImage2D(tt,Y,bt,mt,Ft,0,At,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),Et(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,tt,rt.__webglTexture,0,fe(v)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,tt,rt.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(w,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){const K=v.depthTexture,tt=K&&K.isDepthTexture?K.type:null,Y=x(v.stencilBuffer,tt),At=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=fe(v);Et(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,Y,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Y,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Y,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,w)}else{const K=v.textures;for(let tt=0;tt<K.length;tt++){const Y=K[tt],At=r.convert(Y.format,Y.colorSpace),lt=r.convert(Y.type),bt=M(Y.internalFormat,At,lt,Y.colorSpace),Tt=fe(v);V&&Et(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,bt,v.width,v.height):Et(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,bt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,bt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(v.depthTexture);K.__renderTarget=v,(!K.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),F(v.depthTexture,0);const tt=K.__webglTexture,Y=fe(v);if(v.depthTexture.format===xs)Et(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(v.depthTexture.format===ys)Et(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Gt(w){const v=n.get(w),V=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const K=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),K){const tt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),v.__depthDisposeCallback=tt}v.__boundDepthTexture=K}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const K=w.texture.mipmaps;K&&K.length>0?gt(v.__webglFramebuffer[0],w):gt(v.__webglFramebuffer,w)}else if(V){v.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[K]),v.__webglDepthbuffer[K]===void 0)v.__webglDepthbuffer[K]=i.createRenderbuffer(),_t(v.__webglDepthbuffer[K],w,!1);else{const tt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}else{const K=w.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),_t(v.__webglDepthbuffer,w,!1);else{const tt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(w,v,V){const K=n.get(w);v!==void 0&&J(K.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Gt(w)}function C(w){const v=w.texture,V=n.get(w),K=n.get(v);w.addEventListener("dispose",R);const tt=w.textures,Y=w.isWebGLCubeRenderTarget===!0,At=tt.length>1;if(At||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=v.version,o.memory.textures++),Y){V.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[lt]=[];for(let bt=0;bt<v.mipmaps.length;bt++)V.__webglFramebuffer[lt][bt]=i.createFramebuffer()}else V.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let lt=0;lt<v.mipmaps.length;lt++)V.__webglFramebuffer[lt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(At)for(let lt=0,bt=tt.length;lt<bt;lt++){const Tt=n.get(tt[lt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&Et(w)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){const bt=tt[lt];V.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[lt]);const Tt=r.convert(bt.format,bt.colorSpace),rt=r.convert(bt.type),mt=M(bt.internalFormat,Tt,rt,bt.colorSpace,w.isXRRenderTarget===!0),Ft=fe(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,mt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,V.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(V.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),pt(i.TEXTURE_CUBE_MAP,v);for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0)for(let bt=0;bt<v.mipmaps.length;bt++)J(V.__webglFramebuffer[lt][bt],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt);else J(V.__webglFramebuffer[lt],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let lt=0,bt=tt.length;lt<bt;lt++){const Tt=tt[lt],rt=n.get(Tt);let mt=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(mt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,rt.__webglTexture),pt(mt,Tt),J(V.__webglFramebuffer,w,Tt,i.COLOR_ATTACHMENT0+lt,mt,0),m(Tt)&&p(mt)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(lt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,K.__webglTexture),pt(lt,v),v.mipmaps&&v.mipmaps.length>0)for(let bt=0;bt<v.mipmaps.length;bt++)J(V.__webglFramebuffer[bt],w,v,i.COLOR_ATTACHMENT0,lt,bt);else J(V.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,lt,0);m(v)&&p(lt),e.unbindTexture()}w.depthBuffer&&Gt(w)}function de(w){const v=w.textures;for(let V=0,K=v.length;V<K;V++){const tt=v[V];if(m(tt)){const Y=y(w),At=n.get(tt).__webglTexture;e.bindTexture(Y,At),p(Y),e.unbindTexture()}}}const Xt=[],Bt=[];function St(w){if(w.samples>0){if(Et(w)===!1){const v=w.textures,V=w.width,K=w.height;let tt=i.COLOR_BUFFER_BIT;const Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(w),lt=v.length>1;if(lt)for(let Tt=0;Tt<v.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const bt=w.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<v.length;Tt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);const rt=n.get(v[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,tt,i.NEAREST),c===!0&&(Xt.length=0,Bt.length=0,Xt.push(i.COLOR_ATTACHMENT0+Tt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Xt.push(Y),Bt.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Bt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Tt=0;Tt<v.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);const rt=n.get(v[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function fe(w){return Math.min(s.maxSamples,w.samples)}function Et(w){const v=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Yt(w){const v=o.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function Ce(w,v){const V=w.colorSpace,K=w.format,tt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==Zi&&V!==Vn&&(te.getTransfer(V)===ae?(K!==pn||tt!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),v}function Me(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=F,this.setTexture2DArray=N,this.setTexture3D=k,this.setTextureCube=D,this.rebindTextures=Le,this.setupRenderTarget=C,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Et}function t0(i,t){function e(n,s=Vn){let r;const o=te.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uc)return i.BYTE;if(n===hc)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===va)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===Ss)return i.HALF_FLOAT;if(n===pc)return i.ALPHA;if(n===mc)return i.RGB;if(n===pn)return i.RGBA;if(n===xs)return i.DEPTH_COMPONENT;if(n===ys)return i.DEPTH_STENCIL;if(n===Ma)return i.RED;if(n===Sa)return i.RED_INTEGER;if(n===gc)return i.RG;if(n===Ea)return i.RG_INTEGER;if(n===ba)return i.RGBA_INTEGER;if(n===lr||n===cr||n===ur||n===hr)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Do||n===Uo||n===No||n===Oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fo||n===Bo||n===zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fo||n===Bo)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ko||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===$o||n===Yo||n===jo||n===Ko||n===Zo||n===Jo||n===Qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ko)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ho)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Go)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$o)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ko)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ta||n===ea||n===na)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ta)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ia||n===sa||n===ra||n===oa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const e0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n0=`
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

}`;class i0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Pc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ln({vertexShader:e0,fragmentShader:n0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new Ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s0 extends ts{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new i0,p={},y=e.getContextAttributes();let M=null,x=null;const T=[],A=[],R=new Ht;let P=null;const E=new on;E.viewport=new ye;const b=new on;b.viewport=new ye;const I=[E,b],H=new Eh;let O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Z=T[j];return Z===void 0&&(Z=new no,T[j]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(j){let Z=T[j];return Z===void 0&&(Z=new no,T[j]=Z),Z.getGripSpace()},this.getHand=function(j){let Z=T[j];return Z===void 0&&(Z=new no,T[j]=Z),Z.getHandSpace()};function F(j){const Z=A.indexOf(j.inputSource);if(Z===-1)return;const J=T[Z];J!==void 0&&(J.update(j.inputSource,j.frame,l||o),J.dispatchEvent({type:j.type,data:j.inputSource}))}function N(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",k);for(let j=0;j<T.length;j++){const Z=A[j];Z!==null&&(A[j]=null,T[j].disconnect(Z))}O=null,G=null,m.reset();for(const j in p)delete p[j];t.setRenderTarget(M),f=null,d=null,h=null,s=null,x=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",N),s.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,_t=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=y.stencil?ys:xs,_t=y.stencil?vs:mi);const Gt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new gi(d.textureWidth,d.textureHeight,{format:pn,type:wn,depthTexture:new Cc(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new gi(f.framebufferWidth,f.framebufferHeight,{format:pn,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(j){for(let Z=0;Z<j.removed.length;Z++){const J=j.removed[Z],_t=A.indexOf(J);_t>=0&&(A[_t]=null,T[_t].disconnect(J))}for(let Z=0;Z<j.added.length;Z++){const J=j.added[Z];let _t=A.indexOf(J);if(_t===-1){for(let Gt=0;Gt<T.length;Gt++)if(Gt>=A.length){A.push(J),_t=Gt;break}else if(A[Gt]===null){A[Gt]=J,_t=Gt;break}if(_t===-1)break}const gt=T[_t];gt&&gt.connect(J)}}const D=new L,q=new L;function et(j,Z,J){D.setFromMatrixPosition(Z.matrixWorld),q.setFromMatrixPosition(J.matrixWorld);const _t=D.distanceTo(q),gt=Z.projectionMatrix.elements,Gt=J.projectionMatrix.elements,Le=gt[14]/(gt[10]-1),C=gt[14]/(gt[10]+1),de=(gt[9]+1)/gt[5],Xt=(gt[9]-1)/gt[5],Bt=(gt[8]-1)/gt[0],St=(Gt[8]+1)/Gt[0],fe=Le*Bt,Et=Le*St,Yt=_t/(-Bt+St),Ce=Yt*-Bt;if(Z.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ce),j.translateZ(Yt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),gt[10]===-1)j.projectionMatrix.copy(Z.projectionMatrix),j.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Me=Le+Yt,w=C+Yt,v=fe-Ce,V=Et+(_t-Ce),K=de*C/w*Me,tt=Xt*C/w*Me;j.projectionMatrix.makePerspective(v,V,K,tt,Me,w),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function at(j,Z){Z===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Z.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Z=j.near,J=j.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(J=m.depthFar)),H.near=b.near=E.near=Z,H.far=b.far=E.far=J,(O!==H.near||G!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),O=H.near,G=H.far),H.layers.mask=j.layers.mask|6,E.layers.mask=H.layers.mask&3,b.layers.mask=H.layers.mask&5;const _t=j.parent,gt=H.cameras;at(H,_t);for(let Gt=0;Gt<gt.length;Gt++)at(gt[Gt],_t);gt.length===2?et(H,E,b):H.projectionMatrix.copy(E.projectionMatrix),pt(j,H,_t)};function pt(j,Z,J){J===null?j.matrix.copy(Z.matrixWorld):(j.matrix.copy(J.matrixWorld),j.matrix.invert(),j.matrix.multiply(Z.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Z.projectionMatrix),j.projectionMatrixInverse.copy(Z.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=la*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(j){return p[j]};let Dt=null;function Rt(j,Z){if(u=Z.getViewerPose(l||o),g=Z,u!==null){const J=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let _t=!1;J.length!==H.cameras.length&&(H.cameras.length=0,_t=!0);for(let C=0;C<J.length;C++){const de=J[C];let Xt=null;if(f!==null)Xt=f.getViewport(de);else{const St=h.getViewSubImage(d,de);Xt=St.viewport,C===0&&(t.setRenderTargetTextures(x,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(x))}let Bt=I[C];Bt===void 0&&(Bt=new on,Bt.layers.enable(C),Bt.viewport=new ye,I[C]=Bt),Bt.matrix.fromArray(de.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(de.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),C===0&&(H.matrix.copy(Bt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),_t===!0&&H.cameras.push(Bt)}const gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const C=h.getDepthInformation(J[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(gt&&gt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let C=0;C<J.length;C++){const de=J[C].camera;if(de){let Xt=p[de];Xt||(Xt=new Pc,p[de]=Xt);const Bt=h.getCameraImage(de);Xt.sourceTexture=Bt}}}}for(let J=0;J<T.length;J++){const _t=A[J],gt=T[J];_t!==null&&gt!==void 0&&gt.update(_t,Z,l||o)}Dt&&Dt(j,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Ot=new Lc;Ot.setAnimationLoop(Rt),this.setAnimationLoop=function(j){Dt=j},this.dispose=function(){}}}const ri=new An,r0=new re;function o0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,x=y.envMapRotation;M&&(m.envMap.value=M,ri.copy(x),ri.x*=-1,ri.y*=-1,ri.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),m.envMapRotation.value.setFromMatrix4(r0.makeRotationFromEuler(ri)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a0(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const x=M.program;n.uniformBlockBinding(y,x)}function l(y,M){let x=s[y.id];x===void 0&&(g(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(y,T);const A=t.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function u(y){const M=h();y.__bindingPointIndex=M;const x=i.createBuffer(),T=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=s[y.id],x=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,R=x.length;A<R;A++){const P=Array.isArray(x[A])?x[A]:[x[A]];for(let E=0,b=P.length;E<b;E++){const I=P[E];if(f(I,A,E,T)===!0){const H=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let G=0;for(let F=0;F<O.length;F++){const N=O[F],k=_(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,H+G,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,G),G+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,x,T){const A=y.value,R=M+"_"+x;if(T[R]===void 0)return typeof A=="number"||typeof A=="boolean"?T[R]=A:T[R]=A.clone(),!0;{const P=T[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return T[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(y){const M=y.uniforms;let x=0;const T=16;for(let R=0,P=M.length;R<P;R++){const E=Array.isArray(M[R])?M[R]:[M[R]];for(let b=0,I=E.length;b<I;b++){const H=E[b],O=Array.isArray(H.value)?H.value:[H.value];for(let G=0,F=O.length;G<F;G++){const N=O[G],k=_(N),D=x%T,q=D%k.boundary,et=D+q;x+=q,et!==0&&T-et<k.storage&&(x+=T-et),H.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=k.storage}}}const A=x%T;return A>0&&(x+=T-A),y.__size=x,y.__cache={},this}function _(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class l0{constructor(t={}){const{canvas:e=Nu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Oe;let A=0,R=0,P=null,E=-1,b=null;const I=new ye,H=new ye;let O=null;const G=new ct(0);let F=0,N=e.width,k=e.height,D=1,q=null,et=null;const at=new ye(0,0,N,k),pt=new ye(0,0,N,k);let Dt=!1;const Rt=new Ca;let Ot=!1,j=!1;const Z=new re,J=new L,_t=new ye,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function Le(){return P===null?D:1}let C=n;function de(S,B){return e.getContext(S,B)}try{const S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_a}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),C===null){const B="webgl2";if(C=de(B,S),C===null)throw de(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Xt,Bt,St,fe,Et,Yt,Ce,Me,w,v,V,K,tt,Y,At,lt,bt,Tt,rt,mt,Ft,wt,dt,qt;function U(){Xt=new vp(C),Xt.init(),wt=new t0(C,Xt),Bt=new hp(C,Xt,t,wt),St=new Jm(C,Xt),Bt.reversedDepthBuffer&&d&&St.buffers.depth.setReversed(!0),fe=new Mp(C),Et=new zm,Yt=new Qm(C,Xt,St,Et,Bt,wt,fe),Ce=new fp(x),Me=new _p(x),w=new wh(C),dt=new cp(C,w),v=new xp(C,w,fe,dt),V=new Ep(C,v,w,fe),rt=new Sp(C,Bt,Yt),lt=new dp(Et),K=new Bm(x,Ce,Me,Xt,Bt,dt,lt),tt=new o0(x,Et),Y=new Hm,At=new $m(Xt),Tt=new lp(x,Ce,Me,St,V,f,c),bt=new Km(x,V,Bt),qt=new a0(C,fe,Bt,St),mt=new up(C,Xt,fe),Ft=new yp(C,Xt,fe),fe.programs=K.programs,x.capabilities=Bt,x.extensions=Xt,x.properties=Et,x.renderLists=Y,x.shadowMap=bt,x.state=St,x.info=fe}U();const ot=new s0(x,C);this.xr=ot,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const S=Xt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Xt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(S){S!==void 0&&(D=S,this.setSize(N,k,!1))},this.getSize=function(S){return S.set(N,k)},this.setSize=function(S,B,W=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=S,k=B,e.width=Math.floor(S*D),e.height=Math.floor(B*D),W===!0&&(e.style.width=S+"px",e.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(N*D,k*D).floor()},this.setDrawingBufferSize=function(S,B,W){N=S,k=B,D=W,e.width=Math.floor(S*W),e.height=Math.floor(B*W),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(at)},this.setViewport=function(S,B,W,$){S.isVector4?at.set(S.x,S.y,S.z,S.w):at.set(S,B,W,$),St.viewport(I.copy(at).multiplyScalar(D).round())},this.getScissor=function(S){return S.copy(pt)},this.setScissor=function(S,B,W,$){S.isVector4?pt.set(S.x,S.y,S.z,S.w):pt.set(S,B,W,$),St.scissor(H.copy(pt).multiplyScalar(D).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(S){St.setScissorTest(Dt=S)},this.setOpaqueSort=function(S){q=S},this.setTransparentSort=function(S){et=S},this.getClearColor=function(S){return S.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,W=!0){let $=0;if(S){let z=!1;if(P!==null){const it=P.texture.format;z=it===ba||it===Ea||it===Sa}if(z){const it=P.texture.type,ft=it===wn||it===mi||it===_s||it===vs||it===xa||it===ya,yt=Tt.getClearColor(),vt=Tt.getClearAlpha(),Ut=yt.r,zt=yt.g,Pt=yt.b;ft?(g[0]=Ut,g[1]=zt,g[2]=Pt,g[3]=vt,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Ut,_[1]=zt,_[2]=Pt,_[3]=vt,C.clearBufferiv(C.COLOR,0,_))}else $|=C.COLOR_BUFFER_BIT}B&&($|=C.DEPTH_BUFFER_BIT),W&&($|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Tt.dispose(),Y.dispose(),At.dispose(),Et.dispose(),Ce.dispose(),Me.dispose(),V.dispose(),dt.dispose(),qt.dispose(),K.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",gn),ot.removeEventListener("sessionend",Fa),Jn.stop()};function ut(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const S=fe.autoReset,B=bt.enabled,W=bt.autoUpdate,$=bt.needsUpdate,z=bt.type;U(),fe.autoReset=S,bt.enabled=B,bt.autoUpdate=W,bt.needsUpdate=$,bt.type=z}function nt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Q(S){const B=S.target;B.removeEventListener("dispose",Q),Mt(B)}function Mt(S){Vt(S),Et.remove(S)}function Vt(S){const B=Et.get(S).programs;B!==void 0&&(B.forEach(function(W){K.releaseProgram(W)}),S.isShaderMaterial&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,W,$,z,it){B===null&&(B=gt);const ft=z.isMesh&&z.matrixWorld.determinant()<0,yt=Vc(S,B,W,$,z);St.setMaterial($,ft);let vt=W.index,Ut=1;if($.wireframe===!0){if(vt=v.getWireframeAttribute(W),vt===void 0)return;Ut=2}const zt=W.drawRange,Pt=W.attributes.position;let Zt=zt.start*Ut,oe=(zt.start+zt.count)*Ut;it!==null&&(Zt=Math.max(Zt,it.start*Ut),oe=Math.min(oe,(it.start+it.count)*Ut)),vt!==null?(Zt=Math.max(Zt,0),oe=Math.min(oe,vt.count)):Pt!=null&&(Zt=Math.max(Zt,0),oe=Math.min(oe,Pt.count));const ve=oe-Zt;if(ve<0||ve===1/0)return;dt.setup(z,$,yt,W,vt);let he,ce=mt;if(vt!==null&&(he=w.get(vt),ce=Ft,ce.setIndex(he)),z.isMesh)$.wireframe===!0?(St.setLineWidth($.wireframeLinewidth*Le()),ce.setMode(C.LINES)):ce.setMode(C.TRIANGLES);else if(z.isLine){let Lt=$.linewidth;Lt===void 0&&(Lt=1),St.setLineWidth(Lt*Le()),z.isLineSegments?ce.setMode(C.LINES):z.isLineLoop?ce.setMode(C.LINE_LOOP):ce.setMode(C.LINE_STRIP)}else z.isPoints?ce.setMode(C.POINTS):z.isSprite&&ce.setMode(C.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ms("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))ce.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Lt=z._multiDrawStarts,ge=z._multiDrawCounts,Qt=z._multiDrawCount,je=vt?w.get(vt).bytesPerElement:1,yi=Et.get($).currentProgram.getUniforms();for(let Ke=0;Ke<Qt;Ke++)yi.setValue(C,"_gl_DrawID",Ke),ce.render(Lt[Ke]/je,ge[Ke])}else if(z.isInstancedMesh)ce.renderInstances(Zt,ve,z.count);else if(W.isInstancedBufferGeometry){const Lt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ge=Math.min(W.instanceCount,Lt);ce.renderInstances(Zt,ve,ge)}else ce.render(Zt,ve)};function ue(S,B,W){S.transparent===!0&&S.side===we&&S.forceSinglePass===!1?(S.side=qe,S.needsUpdate=!0,Cs(S,B,W),S.side=Yn,S.needsUpdate=!0,Cs(S,B,W),S.side=we):Cs(S,B,W)}this.compile=function(S,B,W=null){W===null&&(W=S),p=At.get(W),p.init(B),M.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),S!==W&&S.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const $=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const it=z.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){const yt=it[ft];ue(yt,W,z),$.add(yt)}else ue(it,W,z),$.add(it)}),p=M.pop(),$},this.compileAsync=function(S,B,W=null){const $=this.compile(S,B,W);return new Promise(z=>{function it(){if($.forEach(function(ft){Et.get(ft).currentProgram.isReady()&&$.delete(ft)}),$.size===0){z(S);return}setTimeout(it,10)}Xt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let ne=null;function Cn(S){ne&&ne(S)}function gn(){Jn.stop()}function Fa(){Jn.start()}const Jn=new Lc;Jn.setAnimationLoop(Cn),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(S){ne=S,ot.setAnimationLoop(S),S===null?Jn.stop():Jn.start()},ot.addEventListener("sessionstart",gn),ot.addEventListener("sessionend",Fa),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(B),B=ot.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,B,P),p=At.get(S,M.length),p.init(B),M.push(p),Z.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Rt.setFromProjectionMatrix(Z,Sn,B.reversedDepth),j=this.localClippingEnabled,Ot=lt.init(this.clippingPlanes,j),m=Y.get(S,y.length),m.init(),y.push(m),ot.enabled===!0&&ot.isPresenting===!0){const it=x.xr.getDepthSensingMesh();it!==null&&Ir(it,B,-1/0,x.sortObjects)}Ir(S,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(q,et),Gt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Gt&&Tt.addToRenderList(m,S),this.info.render.frame++,Ot===!0&&lt.beginShadows();const W=p.state.shadowsArray;bt.render(W,S,B),Ot===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){const it=B.cameras;if(z.length>0)for(let ft=0,yt=it.length;ft<yt;ft++){const vt=it[ft];za($,z,S,vt)}Gt&&Tt.render(S);for(let ft=0,yt=it.length;ft<yt;ft++){const vt=it[ft];Ba(m,S,vt,vt.viewport)}}else z.length>0&&za($,z,S,B),Gt&&Tt.render(S),Ba(m,S,B);P!==null&&R===0&&(Yt.updateMultisampleRenderTarget(P),Yt.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,B),dt.resetDefaultState(),E=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],Ot===!0&&lt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ir(S,B,W,$){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Rt.intersectsSprite(S)){$&&_t.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Z);const ft=V.update(S),yt=S.material;yt.visible&&m.push(S,ft,yt,W,_t.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Rt.intersectsObject(S))){const ft=V.update(S),yt=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),_t.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),_t.copy(ft.boundingSphere.center)),_t.applyMatrix4(S.matrixWorld).applyMatrix4(Z)),Array.isArray(yt)){const vt=ft.groups;for(let Ut=0,zt=vt.length;Ut<zt;Ut++){const Pt=vt[Ut],Zt=yt[Pt.materialIndex];Zt&&Zt.visible&&m.push(S,ft,Zt,W,_t.z,Pt)}}else yt.visible&&m.push(S,ft,yt,W,_t.z,null)}}const it=S.children;for(let ft=0,yt=it.length;ft<yt;ft++)Ir(it[ft],B,W,$)}function Ba(S,B,W,$){const z=S.opaque,it=S.transmissive,ft=S.transparent;p.setupLightsView(W),Ot===!0&&lt.setGlobalState(x.clippingPlanes,W),$&&St.viewport(I.copy($)),z.length>0&&Rs(z,B,W),it.length>0&&Rs(it,B,W),ft.length>0&&Rs(ft,B,W),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function za(S,B,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new gi(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?Ss:wn,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const it=p.state.transmissionRenderTarget[$.id],ft=$.viewport||I;it.setSize(ft.z*x.transmissionResolutionScale,ft.w*x.transmissionResolutionScale);const yt=x.getRenderTarget(),vt=x.getActiveCubeFace(),Ut=x.getActiveMipmapLevel();x.setRenderTarget(it),x.getClearColor(G),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Gt&&Tt.render(W);const zt=x.toneMapping;x.toneMapping=Xn;const Pt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Ot===!0&&lt.setGlobalState(x.clippingPlanes,$),Rs(S,W,$),Yt.updateMultisampleRenderTarget(it),Yt.updateRenderTargetMipmap(it),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let oe=0,ve=B.length;oe<ve;oe++){const he=B[oe],ce=he.object,Lt=he.geometry,ge=he.material,Qt=he.group;if(ge.side===we&&ce.layers.test($.layers)){const je=ge.side;ge.side=qe,ge.needsUpdate=!0,ka(ce,W,$,Lt,ge,Qt),ge.side=je,ge.needsUpdate=!0,Zt=!0}}Zt===!0&&(Yt.updateMultisampleRenderTarget(it),Yt.updateRenderTargetMipmap(it))}x.setRenderTarget(yt,vt,Ut),x.setClearColor(G,F),Pt!==void 0&&($.viewport=Pt),x.toneMapping=zt}function Rs(S,B,W){const $=B.isScene===!0?B.overrideMaterial:null;for(let z=0,it=S.length;z<it;z++){const ft=S[z],yt=ft.object,vt=ft.geometry,Ut=ft.group;let zt=ft.material;zt.allowOverride===!0&&$!==null&&(zt=$),yt.layers.test(W.layers)&&ka(yt,B,W,vt,zt,Ut)}}function ka(S,B,W,$,z,it){S.onBeforeRender(x,B,W,$,z,it),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(x,B,W,$,S,it),z.transparent===!0&&z.side===we&&z.forceSinglePass===!1?(z.side=qe,z.needsUpdate=!0,x.renderBufferDirect(W,B,$,z,S,it),z.side=Yn,z.needsUpdate=!0,x.renderBufferDirect(W,B,$,z,S,it),z.side=we):x.renderBufferDirect(W,B,$,z,S,it),S.onAfterRender(x,B,W,$,z,it)}function Cs(S,B,W){B.isScene!==!0&&(B=gt);const $=Et.get(S),z=p.state.lights,it=p.state.shadowsArray,ft=z.state.version,yt=K.getParameters(S,z.state,it,B,W),vt=K.getProgramCacheKey(yt);let Ut=$.programs;$.environment=S.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(S.isMeshStandardMaterial?Me:Ce).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,Ut===void 0&&(S.addEventListener("dispose",Q),Ut=new Map,$.programs=Ut);let zt=Ut.get(vt);if(zt!==void 0){if($.currentProgram===zt&&$.lightsStateVersion===ft)return Ga(S,yt),zt}else yt.uniforms=K.getUniforms(S),S.onBeforeCompile(yt,x),zt=K.acquireProgram(yt,vt),Ut.set(vt,zt),$.uniforms=yt.uniforms;const Pt=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pt.clippingPlanes=lt.uniform),Ga(S,yt),$.needsLights=Xc(S),$.lightsStateVersion=ft,$.needsLights&&(Pt.ambientLightColor.value=z.state.ambient,Pt.lightProbe.value=z.state.probe,Pt.directionalLights.value=z.state.directional,Pt.directionalLightShadows.value=z.state.directionalShadow,Pt.spotLights.value=z.state.spot,Pt.spotLightShadows.value=z.state.spotShadow,Pt.rectAreaLights.value=z.state.rectArea,Pt.ltc_1.value=z.state.rectAreaLTC1,Pt.ltc_2.value=z.state.rectAreaLTC2,Pt.pointLights.value=z.state.point,Pt.pointLightShadows.value=z.state.pointShadow,Pt.hemisphereLights.value=z.state.hemi,Pt.directionalShadowMap.value=z.state.directionalShadowMap,Pt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pt.spotShadowMap.value=z.state.spotShadowMap,Pt.spotLightMatrix.value=z.state.spotLightMatrix,Pt.spotLightMap.value=z.state.spotLightMap,Pt.pointShadowMap.value=z.state.pointShadowMap,Pt.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=zt,$.uniformsList=null,zt}function Ha(S){if(S.uniformsList===null){const B=S.currentProgram.getUniforms();S.uniformsList=dr.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function Ga(S,B){const W=Et.get(S);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Vc(S,B,W,$,z){B.isScene!==!0&&(B=gt),Yt.resetTextureUnits();const it=B.fog,ft=$.isMeshStandardMaterial?B.environment:null,yt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Zi,vt=($.isMeshStandardMaterial?Me:Ce).get($.envMap||ft),Ut=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,zt=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Pt=!!W.morphAttributes.position,Zt=!!W.morphAttributes.normal,oe=!!W.morphAttributes.color;let ve=Xn;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ve=x.toneMapping);const he=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ce=he!==void 0?he.length:0,Lt=Et.get($),ge=p.state.lights;if(Ot===!0&&(j===!0||S!==b)){const ze=S===b&&$.id===E;lt.setState($,S,ze)}let Qt=!1;$.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==ge.state.version||Lt.outputColorSpace!==yt||z.isBatchedMesh&&Lt.batching===!1||!z.isBatchedMesh&&Lt.batching===!0||z.isBatchedMesh&&Lt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Lt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Lt.instancing===!1||!z.isInstancedMesh&&Lt.instancing===!0||z.isSkinnedMesh&&Lt.skinning===!1||!z.isSkinnedMesh&&Lt.skinning===!0||z.isInstancedMesh&&Lt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Lt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Lt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Lt.instancingMorph===!1&&z.morphTexture!==null||Lt.envMap!==vt||$.fog===!0&&Lt.fog!==it||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==lt.numPlanes||Lt.numIntersection!==lt.numIntersection)||Lt.vertexAlphas!==Ut||Lt.vertexTangents!==zt||Lt.morphTargets!==Pt||Lt.morphNormals!==Zt||Lt.morphColors!==oe||Lt.toneMapping!==ve||Lt.morphTargetsCount!==ce)&&(Qt=!0):(Qt=!0,Lt.__version=$.version);let je=Lt.currentProgram;Qt===!0&&(je=Cs($,B,z));let yi=!1,Ke=!1,is=!1;const _e=je.getUniforms(),en=Lt.uniforms;if(St.useProgram(je.program)&&(yi=!0,Ke=!0,is=!0),$.id!==E&&(E=$.id,Ke=!0),yi||b!==S){St.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),_e.setValue(C,"projectionMatrix",S.projectionMatrix),_e.setValue(C,"viewMatrix",S.matrixWorldInverse);const Ye=_e.map.cameraPosition;Ye!==void 0&&Ye.setValue(C,J.setFromMatrixPosition(S.matrixWorld)),Bt.logarithmicDepthBuffer&&_e.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&_e.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Ke=!0,is=!0)}if(z.isSkinnedMesh){_e.setOptional(C,z,"bindMatrix"),_e.setOptional(C,z,"bindMatrixInverse");const ze=z.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),_e.setValue(C,"boneTexture",ze.boneTexture,Yt))}z.isBatchedMesh&&(_e.setOptional(C,z,"batchingTexture"),_e.setValue(C,"batchingTexture",z._matricesTexture,Yt),_e.setOptional(C,z,"batchingIdTexture"),_e.setValue(C,"batchingIdTexture",z._indirectTexture,Yt),_e.setOptional(C,z,"batchingColorTexture"),z._colorsTexture!==null&&_e.setValue(C,"batchingColorTexture",z._colorsTexture,Yt));const nn=W.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&rt.update(z,W,je),(Ke||Lt.receiveShadow!==z.receiveShadow)&&(Lt.receiveShadow=z.receiveShadow,_e.setValue(C,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(en.envMap.value=vt,en.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(en.envMapIntensity.value=B.environmentIntensity),Ke&&(_e.setValue(C,"toneMappingExposure",x.toneMappingExposure),Lt.needsLights&&Wc(en,is),it&&$.fog===!0&&tt.refreshFogUniforms(en,it),tt.refreshMaterialUniforms(en,$,D,k,p.state.transmissionRenderTarget[S.id]),dr.upload(C,Ha(Lt),en,Yt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(dr.upload(C,Ha(Lt),en,Yt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&_e.setValue(C,"center",z.center),_e.setValue(C,"modelViewMatrix",z.modelViewMatrix),_e.setValue(C,"normalMatrix",z.normalMatrix),_e.setValue(C,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const ze=$.uniformsGroups;for(let Ye=0,Lr=ze.length;Ye<Lr;Ye++){const Qn=ze[Ye];qt.update(Qn,je),qt.bind(Qn,je)}}return je}function Wc(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function Xc(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,B,W){const $=Et.get(S);$.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Et.get(S.texture).__webglTexture=B,Et.get(S.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:W,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){const W=Et.get(S);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};const qc=C.createFramebuffer();this.setRenderTarget=function(S,B=0,W=0){P=S,A=B,R=W;let $=!0,z=null,it=!1,ft=!1;if(S){const vt=Et.get(S);if(vt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(C.FRAMEBUFFER,null),$=!1;else if(vt.__webglFramebuffer===void 0)Yt.setupRenderTarget(S);else if(vt.__hasExternalTextures)Yt.rebindTextures(S,Et.get(S.texture).__webglTexture,Et.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Pt=S.depthTexture;if(vt.__boundDepthTexture!==Pt){if(Pt!==null&&Et.has(Pt)&&(S.width!==Pt.image.width||S.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(S)}}const Ut=S.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ft=!0);const zt=Et.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(zt[B])?z=zt[B][W]:z=zt[B],it=!0):S.samples>0&&Yt.useMultisampledRTT(S)===!1?z=Et.get(S).__webglMultisampledFramebuffer:Array.isArray(zt)?z=zt[W]:z=zt,I.copy(S.viewport),H.copy(S.scissor),O=S.scissorTest}else I.copy(at).multiplyScalar(D).floor(),H.copy(pt).multiplyScalar(D).floor(),O=Dt;if(W!==0&&(z=qc),St.bindFramebuffer(C.FRAMEBUFFER,z)&&$&&St.drawBuffers(S,z),St.viewport(I),St.scissor(H),St.setScissorTest(O),it){const vt=Et.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+B,vt.__webglTexture,W)}else if(ft){const vt=B;for(let Ut=0;Ut<S.textures.length;Ut++){const zt=Et.get(S.textures[Ut]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ut,zt.__webglTexture,W,vt)}}else if(S!==null&&W!==0){const vt=Et.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,vt.__webglTexture,W)}E=-1},this.readRenderTargetPixels=function(S,B,W,$,z,it,ft,yt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){St.bindFramebuffer(C.FRAMEBUFFER,vt);try{const Ut=S.textures[yt],zt=Ut.format,Pt=Ut.type;if(!Bt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-$&&W>=0&&W<=S.height-z&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+yt),C.readPixels(B,W,$,z,wt.convert(zt),wt.convert(Pt),it))}finally{const Ut=P!==null?Et.get(P).__webglFramebuffer:null;St.bindFramebuffer(C.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(S,B,W,$,z,it,ft,yt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt)if(B>=0&&B<=S.width-$&&W>=0&&W<=S.height-z){St.bindFramebuffer(C.FRAMEBUFFER,vt);const Ut=S.textures[yt],zt=Ut.format,Pt=Ut.type;if(!Bt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Zt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Zt),C.bufferData(C.PIXEL_PACK_BUFFER,it.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+yt),C.readPixels(B,W,$,z,wt.convert(zt),wt.convert(Pt),0);const oe=P!==null?Et.get(P).__webglFramebuffer:null;St.bindFramebuffer(C.FRAMEBUFFER,oe);const ve=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Ou(C,ve,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Zt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,it),C.deleteBuffer(Zt),C.deleteSync(ve),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,W=0){const $=Math.pow(2,-W),z=Math.floor(S.image.width*$),it=Math.floor(S.image.height*$),ft=B!==null?B.x:0,yt=B!==null?B.y:0;Yt.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,ft,yt,z,it),St.unbindTexture()};const $c=C.createFramebuffer(),Yc=C.createFramebuffer();this.copyTextureToTexture=function(S,B,W=null,$=null,z=0,it=null){it===null&&(z!==0?(Ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=z,z=0):it=0);let ft,yt,vt,Ut,zt,Pt,Zt,oe,ve;const he=S.isCompressedTexture?S.mipmaps[it]:S.image;if(W!==null)ft=W.max.x-W.min.x,yt=W.max.y-W.min.y,vt=W.isBox3?W.max.z-W.min.z:1,Ut=W.min.x,zt=W.min.y,Pt=W.isBox3?W.min.z:0;else{const nn=Math.pow(2,-z);ft=Math.floor(he.width*nn),yt=Math.floor(he.height*nn),S.isDataArrayTexture?vt=he.depth:S.isData3DTexture?vt=Math.floor(he.depth*nn):vt=1,Ut=0,zt=0,Pt=0}$!==null?(Zt=$.x,oe=$.y,ve=$.z):(Zt=0,oe=0,ve=0);const ce=wt.convert(B.format),Lt=wt.convert(B.type);let ge;B.isData3DTexture?(Yt.setTexture3D(B,0),ge=C.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Yt.setTexture2DArray(B,0),ge=C.TEXTURE_2D_ARRAY):(Yt.setTexture2D(B,0),ge=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,B.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,B.unpackAlignment);const Qt=C.getParameter(C.UNPACK_ROW_LENGTH),je=C.getParameter(C.UNPACK_IMAGE_HEIGHT),yi=C.getParameter(C.UNPACK_SKIP_PIXELS),Ke=C.getParameter(C.UNPACK_SKIP_ROWS),is=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,he.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,he.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ut),C.pixelStorei(C.UNPACK_SKIP_ROWS,zt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Pt);const _e=S.isDataArrayTexture||S.isData3DTexture,en=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){const nn=Et.get(S),ze=Et.get(B),Ye=Et.get(nn.__renderTarget),Lr=Et.get(ze.__renderTarget);St.bindFramebuffer(C.READ_FRAMEBUFFER,Ye.__webglFramebuffer),St.bindFramebuffer(C.DRAW_FRAMEBUFFER,Lr.__webglFramebuffer);for(let Qn=0;Qn<vt;Qn++)_e&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Et.get(S).__webglTexture,z,Pt+Qn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Et.get(B).__webglTexture,it,ve+Qn)),C.blitFramebuffer(Ut,zt,ft,yt,Zt,oe,ft,yt,C.DEPTH_BUFFER_BIT,C.NEAREST);St.bindFramebuffer(C.READ_FRAMEBUFFER,null),St.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||Et.has(S)){const nn=Et.get(S),ze=Et.get(B);St.bindFramebuffer(C.READ_FRAMEBUFFER,$c),St.bindFramebuffer(C.DRAW_FRAMEBUFFER,Yc);for(let Ye=0;Ye<vt;Ye++)_e?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,nn.__webglTexture,z,Pt+Ye):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,nn.__webglTexture,z),en?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ze.__webglTexture,it,ve+Ye):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ze.__webglTexture,it),z!==0?C.blitFramebuffer(Ut,zt,ft,yt,Zt,oe,ft,yt,C.COLOR_BUFFER_BIT,C.NEAREST):en?C.copyTexSubImage3D(ge,it,Zt,oe,ve+Ye,Ut,zt,ft,yt):C.copyTexSubImage2D(ge,it,Zt,oe,Ut,zt,ft,yt);St.bindFramebuffer(C.READ_FRAMEBUFFER,null),St.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else en?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(ge,it,Zt,oe,ve,ft,yt,vt,ce,Lt,he.data):B.isCompressedArrayTexture?C.compressedTexSubImage3D(ge,it,Zt,oe,ve,ft,yt,vt,ce,he.data):C.texSubImage3D(ge,it,Zt,oe,ve,ft,yt,vt,ce,Lt,he):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,it,Zt,oe,ft,yt,ce,Lt,he.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,it,Zt,oe,he.width,he.height,ce,he.data):C.texSubImage2D(C.TEXTURE_2D,it,Zt,oe,ft,yt,ce,Lt,he);C.pixelStorei(C.UNPACK_ROW_LENGTH,Qt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,je),C.pixelStorei(C.UNPACK_SKIP_PIXELS,yi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ke),C.pixelStorei(C.UNPACK_SKIP_IMAGES,is),it===0&&B.generateMipmaps&&C.generateMipmap(ge),St.unbindTexture()},this.initRenderTarget=function(S){Et.get(S).__webglFramebuffer===void 0&&Yt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Yt.setTextureCube(S,0):S.isData3DTexture?Yt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Yt.setTexture2DArray(S,0):Yt.setTexture2D(S,0),St.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,St.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}function pa(i,t,e){return Math.max(t,Math.min(e,i))}function qi(i,t,e){return i+(t-i)*e}function Gi(i,t,e){const n=pa((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Rr(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function gs(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function c0(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),c=gs(e,n),l=gs(e+1,n),u=gs(e,n+1),h=gs(e+1,n+1);return qi(qi(c,l,o),qi(u,h,o),a)}function pi(i,t,e=4){let n=.5,s=1,r=0,o=0;for(let a=0;a<e;a++)r+=n*c0(i*s+a*17.3,t*s-a*9.1),o+=n,n*=.5,s*=2.03;return r/o}function Ve(i,t){const e=Math.hypot(i,t),n=Gi(16,44,e),s=(pi(i*.032+3.1,t*.032-1.7)-.5)*8.5+(pi(i*.085-9.2,t*.085+4.4,3)-.5)*1.8,r=Math.pow(Gi(48,120,e),1.5)*(16+pi(i*.018+9.2,t*.018-4.1)*11),o=(pi(i*.32+11,t*.32+7,2)-.5)*.2;return n*(s+r)+o}const u0=[{id:"iron-a",type:"iron_ore",x:7.2,z:-5.8,purity:"Pure"},{id:"copper-a",type:"copper_ore",x:11.6,z:5.4,purity:"Normal"},{id:"limestone-a",type:"limestone",x:-8.6,z:4.8,purity:"Pure"},{id:"iron-b",type:"iron_ore",x:-11.6,z:-8.6,purity:"Normal"},{id:"coal-a",type:"coal",x:2.4,z:-14.6,purity:"Normal"},{id:"copper-b",type:"copper_ore",x:17.4,z:-7.4,purity:"Impure"}],h0={iron_ore:{rock:4610155,rock2:6715787,gem:12178152,emissive:1989772,ring:8379647,glow:7261183},copper_ore:{rock:7033926,rock2:9860445,gem:16751182,emissive:7219976,ring:16753229,glow:16751182},limestone:{rock:8485742,rock2:12300957,gem:15853775,emissive:4209453,ring:16770726,glow:16773840},coal:{rock:2633012,rock2:4409939,gem:16742959,emissive:8005126,ring:16747066,glow:16742959}};function d0(i,t){const e=h0[i.type],n=Rr(1337+t*71),s=new se,r=Ve(i.x,i.z);s.position.set(i.x,r,i.z);const o=new xe({color:e.rock,roughness:.9,metalness:.08,flatShading:!0}),a=new xe({color:e.rock2,roughness:.82,metalness:.15,flatShading:!0}),c=new xe({color:e.gem,emissive:new ct(e.emissive),emissiveIntensity:1.1,roughness:.22,metalness:.35,flatShading:!0}),l=new wr(1,0),u=new Xi(1,0),h=new Xi(.5,0),d=new Nt(new tn(2.15,2.45,.3,9),o);d.position.y=.02,d.rotation.y=n()*3,d.receiveShadow=!0,d.castShadow=!0,s.add(d);const f=[[-.9,.55,.3,1.15],[.9,.5,-.2,1],[.1,.75,-.85,1.05],[-.55,.42,-.95,.8],[.95,.38,.85,.8],[-1.15,.32,.95,.65]];for(const[T,A,R,P]of f){const E=new Nt(n()>.5?l:u,n()>.45?o:a);E.position.set(T+(n()-.5)*.25,A*.72,R+(n()-.5)*.25),E.scale.set(P*(.95+n()*.3),A*(1.1+n()*.4),P*(.95+n()*.25)),E.rotation.set(n()*2,n()*3,n()*1.4),E.castShadow=!0,E.receiveShadow=!0,s.add(E)}for(let T=0;T<8;T++){const A=T/8*Math.PI*2+n()*.5,R=.35+n()*1.15,P=new Nt(h,c),E=.55+n()*.95;P.scale.set(.35+n()*.35,E,.35+n()*.3),P.position.set(Math.cos(A)*R,.55+E*.28,Math.sin(A)*R),P.rotation.set((n()-.5)*.9,n()*3,(n()-.5)*.9),P.castShadow=!0,s.add(P)}const g=new Rn({color:e.ring,transparent:!0,opacity:.72,blending:bn,depthWrite:!1,side:we}),_=new Nt(new _i(2.55,2.68,64),g);_.rotation.x=-Math.PI/2,_.position.y=.16,s.add(_);const m=g.clone();m.opacity=.35;const p=new Nt(new _i(2.86,2.9,48,1,0,Math.PI*.6),m);p.rotation.x=-Math.PI/2,p.position.y=.17,s.add(p);const y=new Rn({color:e.glow,transparent:!0,opacity:.85,blending:bn,depthWrite:!1}),M=new Nt(new tn(.035,.05,1.5,6),y);M.position.set(1.65,2.15,-1.1),s.add(M);const x=new Nt(new Xi(.16,0),y);return x.position.set(1.65,2.98,-1.1),s.add(x),{id:i.id,type:i.type,purity:i.purity,x:i.x,z:i.z,y:r,group:s,ring:_,ringMat:g,ring2:p,ringMat2:m,beaconTip:x,beaconMat:y,occupiedBy:null,radius:2.1}}function f0(){const i=new Zn(460,32,20),t=new ln({side:qe,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{uTop:{value:new ct(1398964)},uMid:{value:new ct(5811942)},uHorizon:{value:new ct(16310196)},uSun:{value:new L(-.52,.3,-.7).normalize()}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      varying vec3 vDir;
      uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uSun;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(-0.02, 0.2, h));
        col = mix(col, uTop, smoothstep(0.12, 0.7, h));
        float sd = max(dot(d, uSun), 0.0);
        col += vec3(1.0, 0.62, 0.32) * pow(sd, 6.0) * 0.32;
        col += vec3(1.0, 0.86, 0.65) * pow(sd, 140.0) * 0.8;
        col += vec3(1.0, 0.96, 0.86) * smoothstep(0.9992, 0.99965, sd) * 5.0;
        // below horizon fades into haze
        col = mix(col, vec3(0.72, 0.79, 0.78), smoothstep(0.0, -0.25, h));
        gl_FragColor = vec4(col, 1.0);
      }`}),e=new Nt(i,t);return e.renderOrder=-20,e.frustumCulled=!1,e}function p0(){const i=new se,t=new Zn(20,40,28),e=new ln({fog:!1,toneMapped:!1,transparent:!0,depthWrite:!1,uniforms:{uA:{value:new ct(10340068)},uB:{value:new ct(4550555)},uC:{value:new ct(15192758)}},vertexShader:`
      varying vec3 vN; varying vec3 vL; varying vec3 vV;
      void main() {
        vL = normalize(position);
        vN = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec3 vN; varying vec3 vL; varying vec3 vV;
      uniform vec3 uA; uniform vec3 uB; uniform vec3 uC;
      void main() {
        float bands = sin(vL.y * 13.0 + sin(vL.x * 4.0 + vL.z * 3.0) * 1.4) * 0.5 + 0.5;
        float swirl = sin(vL.y * 27.0 + vL.x * 7.0) * 0.5 + 0.5;
        vec3 base = mix(uB, uA, bands);
        base = mix(base, uC, smoothstep(0.72, 0.95, swirl) * 0.35);
        float diff = clamp(dot(normalize(vN), normalize(vec3(-0.55, 0.55, 0.65))), 0.0, 1.0);
        float rim = pow(1.0 - clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0), 2.4);
        vec3 col = base * (0.14 + 1.05 * diff) + vec3(0.55, 0.78, 1.0) * rim * 0.7;
        gl_FragColor = vec4(col, 0.96);
      }`}),n=new Nt(t,e);i.add(n);const s=new _i(26,39,80,1),r=new ln({transparent:!0,side:we,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{uCol:{value:new ct(14141928)}},vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vP; uniform vec3 uCol;
      void main(){ float r = length(vP); float t = (r - 26.0) / 13.0;
        float band = 0.45 + 0.4 * sin(t * 34.0) + 0.15 * sin(t * 70.0);
        float edge = smoothstep(0.0, 0.12, t) * smoothstep(1.0, 0.82, t);
        gl_FragColor = vec4(uCol, band * edge * 0.55); }`}),o=new Nt(s,r);return o.rotation.set(-Math.PI/2+.42,.24,.32),i.add(o),i.userData.sphere=n,i.userData.ring=o,i}function m0(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d"),e=[[70,76,56,30],[118,62,62,38],[166,74,56,32],[100,86,74,22],[142,88,52,20],[52,88,34,16],[200,86,34,16]];for(const[s,r,o,a]of e){const c=t.createRadialGradient(s,r,0,s,r,o);c.addColorStop(0,"rgba(255,255,255,0.9)"),c.addColorStop(.55,"rgba(255,250,240,0.45)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.save(),t.translate(s,r),t.scale(1,a/o),t.translate(-s,-r),t.fillStyle=c,t.fillRect(s-o,r-o,o*2,o*2),t.restore()}const n=new Pa(i);return n.colorSpace=Oe,n}function g0(){const i=[],t=[],e=[];for(let r=0;r<4;r++){const o=r/4*Math.PI*2+.4,a=Math.cos(o),c=Math.sin(o),l=-c,u=a,h=.055,d=.42+r%2*.2,f=.12,g=i.length/3;i.push(-l*h,0,-u*h,l*h,0,u*h,l*h*.6+a*f,d*.6,u*h*.6+c*f),i.push(-l*h,0,-u*h,l*h*.6+a*f,d*.6,u*h*.6+c*f,-l*h*.6+a*f,d*.6,-u*h*.6+c*f),i.push(-l*h*.6+a*f,d*.6,-u*h*.6+c*f,l*h*.6+a*f,d*.6,u*h*.6+c*f,a*f*1.5,d,c*f*1.5);for(let _=0;_<3;_++)t.push(g+_*3,g+_*3+1,g+_*3+2),e.push(0,1,0,0,1,0,0,1,0)}const s=new be;return s.setAttribute("position",new ee(i,3)),s.setAttribute("normal",new ee(e,3)),s.setIndex(t),s}function _0(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#d9e0cf",t.fillRect(0,0,256,256);const e=Rr(991);for(let s=0;s<2600;s++){const r=e()*256,o=e()*256,a=4+e()*10,c=150+Math.floor(e()*105);t.strokeStyle=`rgba(${c-15},${c},${c-28},${.25+e()*.35})`,t.lineWidth=.6+e(),t.beginPath(),t.moveTo(r,o),t.lineTo(r+(e()-.5)*6,o-a),t.stroke()}const n=new Pa(i);return n.wrapS=n.wrapT=mr,n.repeat.set(46,46),n.colorSpace=Oe,n.anisotropy=4,n}function v0(){const e=new Ts(260,260,140,140);e.rotateX(-Math.PI/2);const n=e.attributes.position,s=new Float32Array(n.count*3),r=new ct(4160315),o=new ct(7841350),a=new ct(11710542),c=new ct(9338984),l=new ct(3108170),u=new ct;for(let f=0;f<n.count;f++){const g=n.getX(f),_=n.getZ(f),m=Ve(g,_);n.setY(f,m);const p=pi(g*.055+5.1,_*.055-2.4,3),y=pi(g*.14-8.2,_*.14+6.3,3);u.copy(r).lerp(o,Gi(.3,.72,p)),u.lerp(l,Gi(.55,.8,pi(g*.11+21,_*.11-14,2))*.55),u.lerp(a,Gi(.57,.78,y)*.6),u.lerp(c,Gi(4,14,m)*.92);const M=.9+(gs(Math.floor(g*3.1),Math.floor(_*3.1))-.5)*.16;s[f*3]=u.r*M,s[f*3+1]=u.g*M,s[f*3+2]=u.b*M}e.setAttribute("color",new $e(s,3)),e.computeVertexNormals();const h=new xe({vertexColors:!0,map:_0(),roughness:.96,metalness:0}),d=new Nt(e,h);return d.receiveShadow=!0,d.name="terrain",d}function x0(i){const t=[],e=new Zn(.28,8,6);e.scale(1.4,.8,1);const n=new Ia(.42,6);n.rotateX(-Math.PI/2);const s=new xe({color:16761418,emissive:16747034,emissiveIntensity:.6,roughness:.5}),r=new Rn({color:16770239,transparent:!0,opacity:.62,side:we,depthWrite:!1}),o=Rr(4242);for(let a=0;a<14;a++){const c=new se;c.add(new Nt(e,s));const l=new Nt(n,r);l.position.x=-.3,l.rotation.z=.25,c.add(l);const u=new Nt(n,r);u.position.x=.3,u.rotation.z=-.25,c.add(u),c.scale.setScalar(.7+o()*.6);const h=12+o()*22,d=o()*Math.PI*2;c.userData={radius:h,ang:d,speed:(.08+o()*.12)*(o()>.5?1:-1),phase:o()*6,height:2+o()*4.5,cx:(o()-.5)*14,cz:(o()-.5)*14,wl:l,wr:u},i.add(c),t.push(c)}return t}function y0(i){const t=Rr(20261228),e=f0();i.add(e);const n=p0();n.position.set(38,38,-310),i.add(n);const s=new be,r=[];for(let O=0;O<160;O++){const G=t()*Math.PI*2,F=.15+t()*.8,N=420;r.push(Math.cos(G)*Math.cos(F)*N,Math.sin(F)*N,Math.sin(G)*Math.cos(F)*N)}s.setAttribute("position",new ee(r,3));const o=new xl(s,new ua({color:16777215,size:1.1,sizeAttenuation:!1,transparent:!0,opacity:.5,depthWrite:!1,fog:!1}));o.renderOrder=-19,i.add(o);const a=new xh(13625343,5464370,1.15);i.add(a);const c=new Sh(16773341,.22);i.add(c);const l=new El(16773330,2.7);l.position.set(-32,50,30),l.target.position.set(0,0,0),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),l.shadow.camera.left=-36,l.shadow.camera.right=36,l.shadow.camera.top=36,l.shadow.camera.bottom=-36,l.shadow.camera.near=1,l.shadow.camera.far=130,l.shadow.bias=-35e-5,l.shadow.normalBias=.04,i.add(l),i.add(l.target);const u=new El(8042751,.45);u.position.set(25,18,-24),i.add(u),i.fog=new Aa(12178392,.0052),i.background=new ct(9421538);const h=m0(),d=[],f=[[-110,72,-230,92,34],[70,86,-270,120,42],[180,66,-190,74,26],[-40,95,-310,140,50],[-200,80,-130,80,28],[130,78,-120,62,22],[10,110,-350,100,36],[-150,100,-300,110,40]];for(const[O,G,F,N,k]of f){const D=new Ra({map:h,transparent:!0,opacity:.82,depthWrite:!1,fog:!1,color:16775406}),q=new Rc(D);q.position.set(O,G,F),q.scale.set(N,k,1),q.renderOrder=-15,d.push(q),i.add(q)}const g=v0();i.add(g);const _=u0.map((O,G)=>d0(O,G));for(const O of _)i.add(O.group);const m=_.map(O=>({x:O.x,z:O.z,r:3.1})),p=(O,G,F=0)=>{if(Math.hypot(O,G)<6.4+F)return!1;for(const N of m)if(Math.hypot(O-N.x,G-N.z)<N.r+F)return!1;return!0};{const G=g0(),F=new xe({color:16777215,roughness:.95,side:we}),N=new _n(G,F,1700),k=new me,D=[new ct(7907394),new ct(10468949),new ct(5277757),new ct(12369762),new ct(6986570)];let q=0,et=0;for(;q<1700&&et++<12e3;){const at=3.6+Math.pow(t(),.72)*40,pt=t()*Math.PI*2,Dt=Math.cos(pt)*at,Rt=Math.sin(pt)*at;if(!p(Dt,Rt,at<12?.6:-.4)||Math.abs(Dt)<2.6&&Rt>0&&Rt<14)continue;const Ot=.7+t()*1.25;k.position.set(Dt,Ve(Dt,Rt)-.02,Rt),k.rotation.set(0,t()*6.28,0),k.scale.set(Ot,Ot*(.8+t()*.7),Ot),k.updateMatrix(),N.setMatrixAt(q,k.matrix),N.setColorAt(q,D[Math.floor(t()*D.length)]),q++}N.count=q,N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0),N.receiveShadow=!0,N.frustumCulled=!1,i.add(N)}{const O=new Xi(.2,0),G=new xe({color:12058608,emissive:3729616,emissiveIntensity:1.5,roughness:.3}),F=new _n(O,G,70),N=new Sr(.62,0),k=new xe({color:16777215,roughness:.9,flatShading:!0}),D=new _n(N,k,80),q=new me,et=[new ct(3112290),new ct(4165208),new ct(7315014),new ct(4485022),new ct(8870312)];let at=0,pt=0,Dt=0;for(;(at<70||pt<80)&&Dt++<8e3;){const Rt=7+Math.pow(t(),.8)*34,Ot=t()*Math.PI*2,j=Math.cos(Ot)*Rt,Z=Math.sin(Ot)*Rt;if(!p(j,Z,.9))continue;const J=Ve(j,Z);if(pt<80&&t()<.55){const _t=.55+t()*.9;q.position.set(j,J+.24*_t,Z),q.rotation.set(t(),t()*6,t()*.4),q.scale.set(_t*1.25,_t*.7,_t*1.25),q.updateMatrix(),D.setMatrixAt(pt,q.matrix),D.setColorAt(pt,et[Math.floor(t()*et.length)]),pt++}else if(at<70){const _t=.6+t()*.9;q.position.set(j,J+.38*_t,Z),q.rotation.set(t()*.5,t()*6,t()*.4),q.scale.setScalar(_t),q.updateMatrix(),F.setMatrixAt(at,q.matrix),at++}}D.count=pt,F.count=at,D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0),F.instanceMatrix.needsUpdate=!0,D.castShadow=!1,D.receiveShadow=!0,D.frustumCulled=!1,F.frustumCulled=!1,i.add(D),i.add(F)}{const G=new wr(1,0),F=new xe({color:16777215,roughness:.95,flatShading:!0}),N=new _n(G,F,95),k=[new ct(7829099),new ct(9603965),new ct(6253165),new ct(10523001),new ct(7305832)],D=new me;let q=0,et=0;for(;q<95&&et++<5e3;){const at=8.5+Math.pow(t(),.8)*42,pt=t()*Math.PI*2,Dt=Math.cos(pt)*at,Rt=Math.sin(pt)*at;if(!p(Dt,Rt,1.2))continue;const Ot=.35+Math.pow(t(),1.6)*1.8;D.position.set(Dt,Ve(Dt,Rt)+Ot*.28,Rt),D.rotation.set(t()*3,t()*6,t()*3),D.scale.set(Ot*(.8+t()*.6),Ot*(.55+t()*.5),Ot*(.8+t()*.6)),D.updateMatrix(),N.setMatrixAt(q,D.matrix),N.setColorAt(q,k[Math.floor(t()*k.length)]),q++}N.count=q,N.castShadow=!0,N.receiveShadow=!0,N.frustumCulled=!1,N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0),i.add(N)}{const O=[],G=[[22.5,-8.5,1.15,0],[26,8,1,1],[-21.5,-11.5,1.2,0],[-25,10,1.05,1],[17.5,20,.95,0],[-18,22,1.1,0],[28,-22,1.25,1],[-30,-20,1.1,0],[12,-29,1.15,0],[-10,-30,1.25,1],[31,2,1.15,0],[-33,-2,1.3,1],[40,19,1.2,0],[-40,18,1.15,0],[38,-12,1.3,1],[-39,-15,1.2,1]];for(const[q,et,at,pt]of G)O.push({x:q,z:et,s:at,kind:pt,hue:t()});let F=0;for(;O.length<58&&F++<1e3;){const q=28+t()*40,et=t()*Math.PI*2,at=Math.cos(et)*q,pt=Math.sin(et)*q;p(at,pt,2)&&O.push({x:at,z:pt,s:.85+t()*.7,kind:t()<.48?0:1,hue:t()})}const N=O.filter(q=>q.kind===0),k=O.filter(q=>q.kind===1),D=new me;if(N.length){const q=new tn(.17,.28,3.2,6);q.translate(0,1.6,0);const et=new xe({color:5653039,roughness:.95}),at=new Sr(1.65,1),pt=new xe({color:16777215,roughness:.82,flatShading:!0}),Dt=new _n(q,et,N.length),Rt=new _n(at,pt,N.length),Ot=[new ct(3116149),new ct(3906391),new ct(8018096),new ct(4881842),new ct(11818650)],j=[.3,.28,.17,.15,.1],Z=J=>{let _t=0;for(let gt=0;gt<j.length;gt++)if(_t+=j[gt],J<_t)return Ot[gt];return Ot[0]};N.forEach((J,_t)=>{const gt=Ve(J.x,J.z);D.position.set(J.x,gt,J.z),D.rotation.set(0,J.hue*6.28,0),D.scale.set(J.s,J.s,J.s),D.updateMatrix(),Dt.setMatrixAt(_t,D.matrix),D.position.set(J.x,gt+3.3*J.s,J.z),D.rotation.set(J.hue*2,J.hue*6,.12),D.scale.set(J.s*1.16,J.s*1.28,J.s*1.08),D.updateMatrix(),Rt.setMatrixAt(_t,D.matrix),Rt.setColorAt(_t,Z(J.hue))}),Dt.castShadow=!0,Dt.receiveShadow=!0,Rt.castShadow=!0,Rt.receiveShadow=!0,Dt.frustumCulled=!1,Rt.frustumCulled=!1,Dt.instanceMatrix.needsUpdate=!0,Rt.instanceMatrix.needsUpdate=!0,Rt.instanceColor.needsUpdate=!0,i.add(Dt,Rt)}if(k.length){const q=new tn(.14,.24,4.8,6);q.translate(0,2.4,0);const et=new xe({color:4864558,roughness:.95}),at=new Qi(1.55,2.9,7),pt=new xe({color:16777215,roughness:.86,flatShading:!0}),Dt=new _n(q,et,k.length),Rt=[new _n(at,pt,k.length),new _n(at,pt,k.length),new _n(at,pt,k.length)],Ot=[new ct(2977362),new ct(3504992),new ct(5147220),new ct(2842736)],j=[3.5,4.9,6.1],Z=[1,.78,.54];k.forEach((J,_t)=>{const gt=Ve(J.x,J.z);D.position.set(J.x,gt,J.z),D.rotation.set(0,J.hue*6.28,0),D.scale.set(J.s,J.s,J.s),D.updateMatrix(),Dt.setMatrixAt(_t,D.matrix);for(let Gt=0;Gt<3;Gt++)D.position.set(J.x,gt+j[Gt]*J.s,J.z),D.rotation.set(0,J.hue*5+Gt,0),D.scale.set(J.s*Z[Gt]*1.12,J.s*Z[Gt],J.s*Z[Gt]*1.12),D.updateMatrix(),Rt[Gt].setMatrixAt(_t,D.matrix),Rt[Gt].setColorAt(_t,Ot[(_t+Gt)%Ot.length])});for(const J of[Dt,...Rt])J.castShadow=!0,J.receiveShadow=!0,J.frustumCulled=!1,J.instanceMatrix.needsUpdate=!0,J.instanceColor&&(J.instanceColor.needsUpdate=!0),i.add(J)}}{const O=new xe({color:9076592,roughness:.98,flatShading:!0}),G=new xe({color:7305074,roughness:.98,flatShading:!0}),F=new xe({color:10127469,roughness:.98,flatShading:!0}),N=new Qi(1,1,5,3),k=N.attributes.position;for(let q=0;q<k.count;q++){const et=k.getY(q);Math.abs(et)<.49&&(k.setX(q,k.getX(q)*(.86+t()*.3)),k.setZ(q,k.getZ(q)*(.86+t()*.3)))}N.computeVertexNormals(),[[-58,-74,7,30],[-38,-92,9,24],[-78,-50,6,25],[58,-84,8,34],[80,-50,6,27],[22,-104,10,26],[-12,-112,8,23],[102,8,8,31],[-103,6,10,36],[88,52,7,25],[-86,60,9,29],[18,104,9,26]].forEach(([q,et,at,pt],Dt)=>{const Rt=new Nt(N,[O,G,F][Dt%3]);Rt.scale.set(at,pt,at*(.8+t()*.3)),Rt.position.set(q,Ve(q,et)+pt*.5-2.5,et),Rt.rotation.y=t()*6,i.add(Rt)})}const y=90,M=new be,x=new Float32Array(y*3),T=new Float32Array(y*3),A=[],R=new ct(11075567),P=new ct(16769946);for(let O=0;O<y;O++){const G=3+t()*26,F=t()*Math.PI*2,N=Math.cos(F)*G,k=Math.sin(F)*G*.85,D=Ve(N,k)+1.2+t()*6;A.push([N,D,k,t()*6.28,.4+t()*.8]),x.set([N,D,k],O*3);const q=t()<.72?R:P;T.set([q.r,q.g,q.b],O*3)}M.setAttribute("position",new $e(x,3)),M.setAttribute("color",new $e(T,3));const E=new xl(M,new ua({size:.17,vertexColors:!0,transparent:!0,opacity:.9,blending:bn,depthWrite:!1,sizeAttenuation:!0}));i.add(E);const b=x0(i),I=d.map(O=>({obj:O,baseX:O.position.x}));function H(O,G,F){e.position.copy(F.position),o.position.copy(F.position),n.rotation.y+=O*.006,n.userData.ring.rotation.z+=O*.012;for(const k of I)k.obj.position.x=k.baseX+Math.sin(G*.012+k.baseX*.05)*18+G*.25;for(const k of _){const D=.55+Math.sin(G*2.2+k.x)*.22;k.ringMat.opacity=k.occupiedBy?.26:D,k.ringMat2.opacity=k.occupiedBy?.12:D*.55,k.ring.rotation.z=G*.25,k.ring2.rotation.z=-G*.35,k.beaconTip.position.y=2.98+Math.sin(G*2.6+k.z)*.07,k.beaconTip.rotation.y=G*1.4,k.beaconMat.opacity=k.occupiedBy?.3:.72+Math.sin(G*2.2+k.x)*.18}const N=M.attributes.position.array;for(let k=0;k<y;k++){const[D,q,et,at,pt]=A[k];N[k*3]=D+Math.sin(G*.22*pt+at)*.9,N[k*3+1]=q+Math.sin(G*.5*pt+at*2)*.55,N[k*3+2]=et+Math.cos(G*.18*pt+at)*.9}M.attributes.position.needsUpdate=!0;for(const k of b){const D=k.userData;D.ang+=O*D.speed;const q=D.cx+Math.cos(D.ang)*D.radius,et=D.cz+Math.sin(D.ang)*D.radius,at=Ve(q,et)+D.height+Math.sin(G*1.3+D.phase)*.6;k.position.set(q,at,et),k.rotation.y=-D.ang+(D.speed>0?0:Math.PI);const pt=Math.sin(G*9+D.phase)*.55;D.wl.rotation.z=.25+pt,D.wr.rotation.z=-.25-pt}}return{sky:e,planet:n,stars:o,sun:l,hemi:a,terrain:g,nodes:_,spires:[],critters:b,update:H}}const Wt={miner:{name:"MINER MK.1",short:"MINER",power:5,radius:1.6,grid:2,cost:{iron_plate:4,concrete:6},desc:"Extracts the resource below it. Must sit on a resource node.",inputs:[],output:{x:0,y:1.42,z:1.78}},smelter:{name:"SMELTER",short:"SMELTER",power:4,radius:1.8,grid:2,cost:{iron_plate:3,concrete:4},desc:"Auto-smelts ore into ingots, or limestone into concrete.",inputs:[{x:0,y:1.05,z:-1.66}],output:{x:0,y:1.05,z:1.66}},constructor:{name:"CONSTRUCTOR",short:"CONSTRUCTOR",power:4,radius:1.8,grid:2,cost:{iron_plate:4,iron_rod:4},desc:"Crafts basic parts. Pick a recipe in the build bar.",inputs:[{x:0,y:1.05,z:-1.7}],output:{x:0,y:1.05,z:1.7}},assembler:{name:"ASSEMBLER",short:"ASSEMBLER",power:10,radius:2.15,grid:2,cost:{iron_plate:6,iron_rod:6,wire:4},desc:"Combines two components into advanced parts.",inputs:[{x:-.85,y:1.1,z:-1.92},{x:.85,y:1.1,z:-1.92}],output:{x:0,y:1.1,z:1.92}},storage:{name:"STORAGE",short:"STORAGE",power:0,radius:1.65,grid:2,cost:{concrete:6,iron_rod:2},desc:"Buffers up to 120 items. Works as a pass-through container.",inputs:[{x:0,y:1.15,z:-1.4}],output:{x:0,y:1.15,z:1.4}},pole:{name:"POWER POLE",short:"POLE",power:0,radius:.7,grid:2,cost:{iron_rod:2,concrete:1},desc:"Extends the HUB power field by 13 m. Chain poles together.",inputs:[],output:null},hub:{name:"HUB",short:"HUB",power:0,radius:4.8,grid:0,cost:{},desc:"Orbital delivery point and 120 MW power source.",inputs:[{x:0,y:1.38,z:4.22}],output:null},conveyor:{name:"CONVEYOR BELT",short:"CONVEYOR",power:0,radius:0,grid:0,cost:{iron_plate:2},desc:"Tap a source machine, then a target machine to link them."}},M0=["miner","smelter","constructor","assembler","storage","pole","conveyor","demolish"],_o=new Map;function It(i,t={}){const e=i+"|"+JSON.stringify(t);return _o.has(e)||_o.set(e,new xe({color:i,roughness:.55,metalness:.25,...t})),_o.get(e)}function Fe(i,t=2.2,e=1118481){return It(e,{emissive:i,emissiveIntensity:t,roughness:.3,metalness:.2})}const kt={orange:15890970,orangeHi:16749368,orangeDark:11883534,dark:2304046,darker:1382685,steel:8885152,steelDark:5068899,light:13884128,concrete:10065550,concreteDark:7171175,rail:15901215};function X(i,t,e,n,s,r=0,o=0,a=0,c=0,l=0,u=0){const h=new Nt(new Kn(t,e,n),s);return h.position.set(r,o,a),h.rotation.set(l,c,u),h.castShadow=!0,h.receiveShadow=!0,i.add(h),h}function Jt(i,t,e,n,s,r,o=0,a=0,c=0,l=0,u=0,h=0){const d=new Nt(new tn(t,e,n,s),r);return d.position.set(o,a,c),d.rotation.set(l,u,h),d.castShadow=!0,d.receiveShadow=!0,i.add(d),d}function Tn(i,t,e,n=0,s=0,r=0,o=1,a=1,c=1,l=12){const u=new Nt(new Zn(t,l,Math.max(6,l-4)),e);return u.position.set(n,s,r),u.scale.set(o,a,c),u.castShadow=!0,u.receiveShadow=!0,i.add(u),u}function We(i,t,e,n,s=0,r=0,o=0,a=0,c=0,l=0,u=8,h=28){const d=new Nt(new $n(t,e,u,h),n);return d.position.set(s,r,o),d.rotation.set(a,c,l),d.castShadow=!0,d.receiveShadow=!0,i.add(d),d}function vo(i,t,e,n,s,r=6){const o=new L(...t),c=new L(...e).clone().sub(o),l=c.length(),u=new Nt(new tn(n,n,l,r),s);return u.position.copy(o).addScaledVector(c,.5),u.quaternion.setFromUnitVectors(new L(0,1,0),c.normalize()),u.castShadow=!0,u.receiveShadow=!0,i.add(u),u}function mn(i,t,e,n,s,r){const o=It(kt.darker,{roughness:.45,metalness:.7}),a=It(kt.steelDark,{roughness:.4,metalness:.75});X(i,.66,.54,.3,a,t,e,n-s*.04);const l=Fe(r?16747308:4184319,2,1184274);We(i,.19,.055,l,t,e,n+s*.12,0,0,0,7,16),Jt(i,.16,.16,.16,12,o,t,e,n+s*.045,Math.PI/2);const u=new Nt(new Qi(.075,.13,4),l);u.position.set(t,e,n+s*.2),u.rotation.x=s>0?Math.PI/2:-Math.PI/2,i.add(u);const h=It(kt.rail,{roughness:.6,metalness:.2});X(i,.12,.08,.12,h,t-.24,e+.23,n-s*.12),X(i,.12,.08,.12,h,t+.24,e+.23,n-s*.12)}function ns(i,t,e,n,s,r){const o=It(kt.rail,{roughness:.6,metalness:.2});X(i,t,.06,e,o,n,s,r)}function S0(){const i=new se,t=It(kt.orange,{roughness:.44,metalness:.35}),e=It(kt.dark,{roughness:.5,metalness:.65}),n=It(kt.steel,{roughness:.35,metalness:.78}),s=It(kt.light,{roughness:.45,metalness:.4});X(i,2.5,.36,2.9,e,0,.34,0),X(i,.42,.46,3.1,n,-1.02,.26,0),X(i,.42,.46,3.1,n,1.02,.26,0),X(i,2.9,.16,.4,t,0,.42,1.38),X(i,1.72,1.32,1.72,t,0,1.2,-.42),X(i,1.86,.2,1.86,e,0,1.9,-.42),X(i,1.5,.14,.1,s,0,1.52,.46),X(i,.08,.7,.9,It(kt.orangeDark),-.9,1.15,-.35),X(i,.08,.7,.9,It(kt.orangeDark),.9,1.15,-.35);for(let c=0;c<4;c++)X(i,.52,.05,.06,e,.25,1.05+c*.14,.46);X(i,.24,1.8,.24,e,-.62,1.55,.72),X(i,.24,1.8,.24,e,.62,1.55,.72),X(i,1.6,.24,.34,n,0,2.42,.72),X(i,1.2,.16,.28,t,0,2.6,.72);const r=new se;r.position.set(0,1.55,.92),i.add(r),Jt(r,.3,.42,.95,8,n,0,.35,0);const o=new Nt(new Qi(.4,.9,8),n);o.position.y=-.55,o.rotation.x=Math.PI,o.castShadow=!0,r.add(o),We(r,.46,.07,t,0,.42,0,Math.PI/2,0,0,6,18),Jt(i,.62,.68,.2,10,e,0,1.16,.92,Math.PI/2,0,0);const a=Fe(6479103,2.2,793122);return Jt(i,.08,.1,.22,8,e,.5,2.12,-.9),Tn(i,.095,a,.5,2.28,-.9,1,1,1,8),mn(i,0,1.42,1.6,1,!0),X(i,.72,.36,.7,e,0,1.25,1.42,0,.35),ns(i,.62,.2,0,1.46,1.33),i.userData.anim=(c,l,u)=>{l&&(r.rotation.y+=c*7,r.position.y=1.55+Math.sin(u*11)*.045),a.emissiveIntensity=1.5+Math.sin(u*(l?8:2))*.8},i}function E0(){const i=new se,t=It(kt.orange,{roughness:.44,metalness:.35}),e=It(kt.orangeDark,{roughness:.5,metalness:.35}),n=It(kt.dark,{roughness:.5,metalness:.65}),s=It(kt.steel,{roughness:.38,metalness:.78}),r=It(kt.concreteDark,{roughness:.9,metalness:.05});X(i,2.9,.42,2.9,r,0,.21,0),X(i,2.24,1.95,2.24,n,0,1.42,0),X(i,.16,1.5,1.8,t,-1.18,1.45,0),X(i,.16,1.5,1.8,t,1.18,1.45,0),X(i,2.5,.26,2.5,e,0,2.5,0),X(i,2.6,.1,2.6,s,0,2.32,0);for(const l of[-1.1,1.1])for(const u of[-1.1,1.1])X(i,.2,2,.2,s,l,1.42,u);X(i,1.42,.82,.14,It(kt.darker),0,1.72,1.15);const o=Fe(16738840,2.8,3805188);X(i,1.12,.56,.08,o,0,1.72,1.23),X(i,.08,.58,.1,n,-.3,1.72,1.26),X(i,.08,.58,.1,n,.3,1.72,1.26),ns(i,2.1,.14,0,2.66,1.14),Jt(i,.42,.52,1.5,10,n,-.58,3.24,-.48),We(i,.44,.08,t,-.58,3.98,-.48,Math.PI/2,0,0,6,16),Jt(i,.48,.48,.14,10,s,-.58,3.45,-.48),Jt(i,.18,.2,.9,8,s,.65,3.02,-.45),Jt(i,.26,.2,.18,8,t,.65,3.5,-.45);const a=[],c=new Zn(.36,7,5);for(let l=0;l<4;l++){const u=new Nt(c,new Rn({color:14673379,transparent:!0,opacity:0,depthWrite:!1}));u.position.set(-.58,4.1,-.48),i.add(u),a.push(u)}return mn(i,0,1.05,1.6,1,!0),mn(i,0,1.05,-1.6,-1,!1),Jt(i,.09,.09,1.6,6,s,1.3,1.8,0,Math.PI/2,0,0),Jt(i,.09,.09,.55,6,s,1.3,1.52,.55),i.userData.anim=(l,u,h)=>{o.emissiveIntensity=u?2.4+Math.sin(h*9)*.5:.35;for(let d=0;d<a.length;d++){let f=(h*.3+d/a.length)%1;const g=a[d];g.position.set(-.58+Math.sin(f*5+d)*.22+f*.5,4.15+f*2.2,-.48+Math.cos(f*4+d)*.15-f*.35),g.scale.setScalar(.35+f*1.3),g.material.opacity=u?(1-f)*.46:Math.max(0,g.material.opacity-l*.5)}},i}function b0(){const i=new se,t=It(kt.orange,{roughness:.44,metalness:.35}),e=It(kt.orangeDark,{roughness:.5,metalness:.35}),n=It(kt.dark,{roughness:.5,metalness:.65}),s=It(kt.steel,{roughness:.36,metalness:.8}),r=It(kt.rail,{roughness:.6,metalness:.2}),o=Fe(4775167,1.6,728615);X(i,2.8,.36,2.9,n,0,.18,0);for(const h of[-1.08,1.08])for(const d of[-1.15,1.15])X(i,.24,2.05,.24,s,h,1.38,d),X(i,.28,.42,.28,t,h,.62,d);X(i,.14,1.34,1.95,t,-1.2,1.28,0),X(i,.14,1.34,1.95,e,1.2,1.28,0),X(i,.05,.8,1.1,n,-1.28,1.32,-.25);for(let h=0;h<5;h++)X(i,.06,.07,.9,s,-1.32,1.02+h*.15,-.25);X(i,.06,.62,.86,It(kt.darker),1.29,1.48,-.15),X(i,.03,.4,.62,o,1.33,1.48,-.15),X(i,2.72,.34,2.86,n,0,2.54,0),X(i,2.86,.16,3,t,0,2.76,0),X(i,1.5,.18,.26,e,0,2.92,-.9),X(i,.36,.16,.5,Fe(6479103,2,990498),0,2.92,.94),ns(i,1.9,.1,0,2.86,1.43);const a=new se;a.position.set(0,1.62,.15),i.add(a),Jt(i,.16,.16,.9,8,s,0,2.08,.15),X(a,.72,.34,.72,t,0,0,0),X(a,.5,.12,.5,s,0,-.22,0),X(a,.86,.26,.86,n,0,-.36,0),X(i,1.05,.28,.95,s,0,.5,.15),X(i,.8,.2,.74,e,0,.7,.15);const c=new $n(.34,.11,5,8),l=new Nt(c,s);l.position.set(-.62,1.15,1.23),l.castShadow=!0,i.add(l);const u=new Nt(new $n(.25,.09,5,8),t);return u.position.set(.62,1.15,1.23),u.castShadow=!0,i.add(u),Jt(i,.11,.11,.12,8,n,-.62,1.15,1.24,Math.PI/2,0,0),Jt(i,.08,.08,.12,8,n,.62,1.15,1.24,Math.PI/2,0,0),X(i,2.2,.18,.16,r,0,.36,1.3),mn(i,0,1.05,1.62,1,!0),mn(i,0,1.05,-1.62,-1,!1),i.userData.anim=(h,d,f)=>{d?(a.position.y=1.62+Math.sin(f*6.5)*.2,l.rotation.z+=h*2.8,u.rotation.z-=h*4.2,o.emissiveIntensity=1.7+Math.sin(f*5)*.5):(a.position.y+=(1.62-a.position.y)*Math.min(1,h*4),o.emissiveIntensity=.45)},i}function T0(){const i=new se,t=It(kt.orange,{roughness:.44,metalness:.35}),e=It(kt.orangeDark,{roughness:.5,metalness:.35}),n=It(kt.dark,{roughness:.5,metalness:.65}),s=It(kt.steel,{roughness:.36,metalness:.8}),r=It(kt.light,{roughness:.45,metalness:.4}),o=Fe(4775167,1.8,728615);X(i,3.7,.38,3.5,n,0,.19,0),X(i,3.45,.12,3.25,s,0,.43,0);for(const d of[-1.58,1.58]){X(i,.48,1.5,2.5,t,d,1.24,.05),X(i,.52,.22,2.6,e,d,.62,.05),X(i,.2,.85,1.15,n,d*1.1,1.35,.05);for(let f=0;f<4;f++)X(i,.06,.08,.9,s,d*1.19,1+f*.18,.05);X(i,.52,.2,2.6,e,d,2,.05)}X(i,2.9,2,.42,n,0,1.45,-1.42),X(i,2.5,.5,.14,t,0,2.06,-1.65),X(i,1.8,.3,.12,e,0,.8,1.55);for(const d of[-1.2,1.2])for(const f of[-1.25,1.25])X(i,.2,2.22,.2,s,d,1.52,f);X(i,3.5,.34,3.1,s,0,2.72,0),X(i,3.25,.16,2.5,t,0,2.95,0),X(i,2.2,.18,1.5,n,0,3.06,0),X(i,.7,.2,.7,r,0,3.22,0),X(i,.48,.16,.48,o,0,3.35,0),X(i,.06,.08,2,o,-1.86,1.6,.05),X(i,.06,.08,2,o,1.86,1.6,.05),Jt(i,.95,1.05,.24,12,n,0,.72,.12),Jt(i,.78,.82,.1,12,s,0,.89,.12);const a=new se;a.position.set(0,1.2,.12),i.add(a),Jt(a,.42,.48,.38,8,t,0,0,0),We(a,.5,.09,s,0,0,0,Math.PI/2,0,0,6,12),We(a,.28,.07,o,0,.24,0,Math.PI/2,0,0,6,12),X(a,.22,.24,.22,r,0,.32,0);const c=d=>{const f=new se;f.position.set(d*1.05,1.72,-.55),i.add(f),Tn(f,.26,s,0,0,0,1,1,1,10),Jt(f,.2,.28,.36,8,t,0,-.5,0);const g=new se;g.position.y=-.18,f.add(g),X(g,.24,1.15,.3,r,0,-.48,.1,0,.45),X(g,.28,.3,.4,n,0,-.88,.44,0,.45);const _=new se;return _.position.set(0,-.96,.55),g.add(_),Tn(_,.2,t,0,0,0,1,1,1,8),X(_,.2,.86,.22,t,0,0,.4,0,Math.PI/2),X(_,.34,.2,.26,n,0,0,.88),X(_,.12,.26,.12,s,-.14,-.16,.96),X(_,.12,.26,.12,s,.14,-.16,.96),{base:f,upper:g,fore:_}},l=c(-1),u=c(1),h=Fe(6479103,2,728615);return Jt(i,.06,.08,.5,8,n,-1.35,3.25,-1.1),Tn(i,.12,h,-1.35,3.56,-1.1,1,1,1,8),mn(i,-.85,1.1,-1.86,-1,!1),mn(i,.85,1.1,-1.86,-1,!1),mn(i,0,1.1,1.86,1,!0),ns(i,1.5,.12,0,.45,1.68),i.userData.anim=(d,f,g)=>{f?(a.rotation.y+=d*2.2,a.position.y=1.2+Math.sin(g*5)*.06,l.base.rotation.x=-.12+Math.sin(g*3.4)*.34,l.base.rotation.z=.18+Math.sin(g*2.3)*.15,u.base.rotation.x=-.12+Math.sin(g*3.4+2.2)*.34,u.base.rotation.z=-.18-Math.sin(g*2.6+1.1)*.15,l.fore.rotation.x=.2+Math.sin(g*4.2)*.25,u.fore.rotation.x=.2+Math.sin(g*4.2+1.8)*.25,h.emissiveIntensity=2+Math.sin(g*7)*.9):(l.base.rotation.x+=(-.35-l.base.rotation.x)*Math.min(1,d*3),u.base.rotation.x+=(-.35-u.base.rotation.x)*Math.min(1,d*3),h.emissiveIntensity=.5)},i}function w0(){const i=new se,t=It(kt.orange,{roughness:.44,metalness:.35}),e=It(kt.dark,{roughness:.5,metalness:.65}),n=It(kt.steel,{roughness:.38,metalness:.78}),s=It(4608606,{roughness:.62,metalness:.35}),r=It(3357765,{roughness:.7,metalness:.3});X(i,2.55,.32,2.55,e,0,.16,0),X(i,2.15,1.65,2.15,s,0,1.15,0);for(let a=-2;a<=2;a++)X(i,.12,1.6,.08,r,a*.38,1.15,1.09),X(i,.08,1.6,.12,r,1.09,1.15,a*.38);for(const a of[-1,1])for(const c of[-1,1])X(i,.2,1.82,.2,t,a*1.05,1.2,c*1.05);X(i,2.35,.2,2.35,t,0,2.08,0),X(i,1.75,.26,1.75,n,0,2.3,0),X(i,1.2,.12,1.2,e,0,2.48,0),ns(i,1.5,.14,0,1.58,1.14),X(i,.8,.5,.08,It(kt.light),0,1.18,1.14),X(i,.55,.12,.09,t,0,1.28,1.17),X(i,.55,.09,.09,e,0,1.1,1.17);const o=Fe(6479103,1.6,728615);return X(i,.16,.1,.08,o,.86,2.3,.86),mn(i,0,1.15,1.34,1,!0),mn(i,0,1.15,-1.34,-1,!1),i.userData.anim=(a,c,l)=>{o.emissiveIntensity=1.2+Math.sin(l*2.4)*.6},i}function A0(){const i=new se,t=It(kt.dark,{roughness:.5,metalness:.65}),e=It(kt.steel,{roughness:.38,metalness:.78}),n=It(kt.orange,{roughness:.44,metalness:.35}),s=It(kt.concrete,{roughness:.9,metalness:.05});Jt(i,.5,.62,.34,8,s,0,.17,0),X(i,.86,.1,.86,t,0,.39,0),Jt(i,.085,.13,4.8,8,e,0,2.75,0),We(i,.14,.055,n,0,1.2,0,Math.PI/2,0,0,6,12),We(i,.12,.05,n,0,2.3,0,Math.PI/2,0,0,6,12),We(i,.105,.045,n,0,3.3,0,Math.PI/2,0,0,6,12),X(i,1.75,.14,.16,t,0,5.05,0),X(i,1.2,.12,.14,e,0,4.6,0);const r=Fe(6479103,2.2,793122);for(const o of[-.7,0,.7])Jt(i,.075,.09,.28,6,r,o,5.24,0),Tn(i,.095,r,o,5.43,0,1,1,1,8);return X(i,.38,.42,.26,t,0,2,.16),X(i,.22,.16,.06,r,0,2.06,.3),i.userData.anim=(o,a,c)=>{r.emissiveIntensity=1.8+Math.sin(c*3)*.6},i}function Fc(i){let t;switch(i){case"miner":t=S0();break;case"smelter":t=E0();break;case"constructor":t=b0();break;case"assembler":t=T0();break;case"storage":t=w0();break;case"pole":t=A0();break;default:t=new se}return t.userData.type=i,t}function R0(i){const t=Fc(i),e=new xe({color:7208864,emissive:2873706,emissiveIntensity:.8,transparent:!0,opacity:.56,depthWrite:!1,roughness:.4,metalness:.1});return t.traverse(n=>{n.isMesh&&(n.material=e,n.castShadow=!1,n.receiveShadow=!1,n.renderOrder=6)}),t.userData.anim=null,t.userData.ghostMat=e,t}function C0(i,t){const e=i.userData.ghostMat;e&&(e.color.setHex(t?7208864:16735050),e.emissive.setHex(t?2873706:16722714))}function P0(i,t){const e=document.createElement("canvas");e.width=512,e.height=128;const n=e.getContext("2d");n.fillStyle="rgba(8,12,16,0.82)";const s=14,r=8,o=10,a=496,c=108;n.beginPath(),n.moveTo(r+s,o),n.lineTo(r+a-26,o),n.lineTo(r+a,o+26),n.lineTo(r+a,o+c-s),n.lineTo(r+a-s,o+c),n.lineTo(r+s,o+c),n.lineTo(r,o+c-s),n.lineTo(r,o+s),n.closePath(),n.fill(),n.strokeStyle="rgba(255,140,50,0.9)",n.lineWidth=3,n.stroke(),n.fillStyle="#ff8c36",n.fillRect(24,32,8,64),n.fillStyle="#ffffff",n.font='900 62px "Arial Black", Impact, sans-serif',n.textBaseline="middle",n.fillText("HUB",48,54),n.fillStyle="#ff9a45",n.font="700 22px Arial, sans-serif",n.fillText(t,50,96);const l=new Pa(e);l.colorSpace=Oe,l.anisotropy=4;const u=new Ra({map:l,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}),h=new Rc(u);return h.scale.set(5.6,1.4,1),h.renderOrder=20,h}function I0(){const i=new se,t=It(kt.orange,{roughness:.42,metalness:.38}),e=It(kt.orangeHi,{roughness:.4,metalness:.35}),n=It(kt.orangeDark,{roughness:.5,metalness:.35}),s=It(kt.dark,{roughness:.48,metalness:.68}),r=It(kt.darker,{roughness:.55,metalness:.6}),o=It(kt.steel,{roughness:.36,metalness:.8}),a=It(kt.light,{roughness:.45,metalness:.4}),c=It(10723738,{roughness:.92,metalness:.02}),l=It(7697518,{roughness:.95,metalness:.02}),u=It(kt.rail,{roughness:.6,metalness:.2}),h=Fe(5037311,.9,533039);Jt(i,5,5.15,.24,10,l,0,.05,0),Jt(i,4.6,4.7,.36,10,c,0,.3,0),We(i,4.42,.07,t,0,.5,0,Math.PI/2,0,0,6,48),We(i,3.6,.035,u,0,.5,0,Math.PI/2,0,0,6,48);for(let F=0;F<12;F++){const N=F/12*Math.PI*2;X(i,.55,.06,.16,F%2?u:r,Math.sin(N)*4.05,.51,Math.cos(N)*4.05,N)}const d=Fe(16747050,2.2,2757380);for(let F=0;F<8;F++){const N=F/8*Math.PI*2+Math.PI/8;X(i,.34,.12,.14,d,Math.sin(N)*4.6,.54,Math.cos(N)*4.6,N)}Jt(i,2.5,2.7,.42,8,s,0,.66,0),Jt(i,2.15,2.35,.36,8,o,0,1.02,0),Jt(i,1.85,2.05,.5,8,r,0,1.4,0),Jt(i,1.22,1.75,3.5,8,t,0,3.3,0),Jt(i,1.5,1.73,.26,8,o,0,2.26,0),We(i,1.54,.055,e,0,2.42,0,Math.PI/2,0,0,6,32),Jt(i,1.33,1.47,.2,8,n,0,4.92,0),Tn(i,1.24,a,0,5.22,0,1,1.05,1,20),We(i,.98,.13,h,0,5.42,0,Math.PI/2,0,0,8,32),We(i,1.14,.05,t,0,5.05,0,Math.PI/2,0,0,6,32);const f=Fe(5430527,1.2,533039);for(const F of[-.62,0,.62])X(i,F===0?.52:.44,.62,.1,f,Math.sin(F)*1.56,3.7,Math.cos(F)*1.56,F),X(i,F===0?.64:.56,.74,.06,r,Math.sin(F)*(1.56-.045),3.7,Math.cos(F)*(1.56-.045),F);X(i,.84,1.25,.15,r,0,2,1.69),X(i,.62,1.02,.09,n,0,2,1.77),X(i,.1,.3,.08,u,.2,2,1.83);for(const F of[-1,1])for(const N of[-1,1])vo(i,[F*1.25,1.65,N*1.25],[F*2.85,.58,N*2.85],.14,s,8),vo(i,[F*1.55,.72,N*1.55],[F*2.6,.58,N*2.6],.1,o,8),Jt(i,.42,.5,.2,10,s,F*2.85,.58,N*2.85),Jt(i,.24,.3,.16,8,t,F*2.85,.72,N*2.85);X(i,1.15,1.05,1.65,t,2.65,1.08,.35,.55),X(i,1.17,.14,1.67,s,2.65,1.24,.35,.55),X(i,1.17,.14,1.67,u,2.65,1.08,.35,.55),X(i,.95,.85,1.25,o,-2.6,1.05,-.2,-.45),X(i,.97,.12,1.27,n,-2.6,1.25,-.2,-.45),vo(i,[-2.15,.55,-2.2],[-2.15,7.2,-2.2],.075,s,6),X(i,1.15,.08,.08,o,-2.15,6.2,-2.2),X(i,.75,.08,.08,o,-2.15,6.65,-2.2);const g=Fe(16734774,2.4,2754564);Tn(i,.16,g,-2.15,7.3,-2.2,1,1,1,10);const _=new Nt(new Zn(.72,12,8,0,Math.PI*2,0,Math.PI*.38),o);_.position.set(-1.85,5.55,-1.95),_.rotation.set(1.05,.5,-.4),_.castShadow=!0,i.add(_),Jt(i,.05,.07,1.9,6,s,.25,7.05,.1);const m=Fe(16742954,2.6,2756612);Tn(i,.14,m,.25,8.06,.1,1,1,1,10),We(i,.35,.035,t,.25,7.7,.1,Math.PI/2,0,0,5,16),X(i,1.75,.95,1.25,s,0,.92,3.72),X(i,1.9,.2,1.4,t,0,1.44,3.72),X(i,1,.55,.12,r,0,1.05,4.36),mn(i,0,1.38,4.15,1,!0),ns(i,1.25,.16,0,1.55,4.32);const p=new Rn({color:16751173,transparent:!0,opacity:.55,blending:bn,depthWrite:!1,side:we}),y=new Nt(new $n(2.25,.028,5,64),p);y.rotation.x=Math.PI/2,y.position.y=4.45,i.add(y);const M=new Nt(new $n(2.55,.02,5,64,Math.PI*.72),p.clone());M.rotation.x=Math.PI/2,M.position.y=4.7,i.add(M);const x=new Nt(new $n(1.95,.018,5,48,Math.PI*.5),p.clone());x.rotation.x=Math.PI/2,x.position.y=4.2,i.add(x);const T=new ln({transparent:!0,depthWrite:!1,blending:bn,side:we,fog:!1,toneMapped:!1,uniforms:{uTime:{value:0},uColor:{value:new ct(16756832)},uStrength:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uTime; uniform vec3 uColor; uniform float uStrength;
      void main(){
        float fade = pow(1.0 - vUv.y, 1.8) * smoothstep(0.0, 0.015, vUv.y);
        float bands = 0.62 + 0.38 * sin(vUv.y * 110.0 - uTime * 5.0);
        float edge = 0.55 + 0.45 * sin(vUv.x * 6.2831 * 2.0 + uTime * 0.7);
        gl_FragColor = vec4(uColor * (0.8 + edge * 0.5), fade * bands * 0.72 * uStrength);
      }`}),A=new tn(.11,.11,110,12,1,!0),R=new Nt(A,T);R.position.set(.25,5.2+55,.1),i.add(R);const P=T.clone();P.uniforms.uColor.value=new ct(16742954),P.uniforms.uStrength.value=.35;const E=new Nt(new tn(.55,.42,110,16,1,!0),P);E.position.copy(R.position),i.add(E);const b=new Rn({color:16748346,transparent:!0,opacity:.2,blending:bn,depthWrite:!1}),I=new Nt(new tn(1.1,.7,18,16,1,!0),b);I.position.set(.25,5.2+9,.1),i.add(I);const H=P0("HUB","ORBITAL ELEVATOR // DELIVERY POINT");H.position.set(0,9.4,0),i.add(H);let O=0;const G={pulse:0};return i.userData.anim=(F,N,k)=>{y.rotation.z=k*.35,M.rotation.z=-k*.5,x.rotation.z=k*.7,p.opacity=.42+Math.sin(k*2.4)*.15,T.uniforms.uTime.value=k,P.uniforms.uTime.value=k*.7,T.uniforms.uStrength.value=1+G.pulse*3+O*4,P.uniforms.uStrength.value=.35+G.pulse*1.5+O*2,g.emissiveIntensity=1.6+Math.sin(k*3.6)*1,m.emissiveIntensity=2+Math.sin(k*4.4+1)*.9,G.pulse=Math.max(0,G.pulse-F*2.2),O=Math.max(0,O-F*.25),H.position.y=9.4+Math.sin(k*1.2)*.12;const D=1+G.pulse*.04+O*.08;H.scale.set(5.6*D,1.4*D,1)},i.userData.pulse=()=>{G.pulse=1},i.userData.launch=()=>{O=1},i.userData.state=G,i.userData.beam=R,i}function L0(){const i=new se,t=It(kt.orange,{roughness:.5,metalness:.25}),e=It(kt.orangeDark,{roughness:.55,metalness:.3}),n=It(1843495,{roughness:.6,metalness:.45}),s=It(15002093,{roughness:.45,metalness:.25}),r=It(kt.steel,{roughness:.35,metalness:.8}),o=Fe(3134719,1.1,465959),a=Fe(16742938,2.2,1903106),c=new se;i.add(c),X(c,.66,.2,.42,n,0,.9,0),X(c,.16,.22,.46,e,-.35,.9,0),X(c,.16,.22,.46,e,.35,.9,0);const l=x=>{const T=new se;return T.position.set(x*.22,.9,0),c.add(T),X(T,.26,.48,.3,n,0,-.25,0),X(T,.28,.16,.34,t,0,-.1,.02),X(T,.22,.44,.26,t,0,-.66,.02),X(T,.24,.16,.28,s,0,-.45,.04),X(T,.27,.16,.44,n,0,-.9,.07),X(T,.27,.1,.16,s,0,-.83,.18),T},u=l(-1),h=l(1),d=new se;d.position.y=.98,c.add(d),X(d,.7,.62,.44,t,0,.32,0),X(d,.76,.14,.48,n,0,.03,0),X(d,.48,.28,.08,s,0,.4,.24),X(d,.34,.1,.09,e,0,.28,.26),We(d,.24,.075,n,0,.64,0,Math.PI/2,0,0,6,14),X(d,.56,.62,.26,n,0,.33,-.33),X(d,.48,.14,.3,r,0,.66,-.33),X(d,.12,.3,.05,a,-.16,.38,-.48),X(d,.12,.3,.05,a,.16,.38,-.48),X(d,.36,.08,.05,a,0,.15,-.48),Jt(d,.025,.025,.55,5,r,.25,.85,-.38),X(d,.26,.2,.42,s,-.49,.57,0),X(d,.26,.2,.42,s,.49,.57,0),X(d,.08,.22,.34,t,-.62,.55,0),X(d,.08,.22,.34,t,.62,.55,0);const f=x=>{const T=new se;return T.position.set(x*.5,.54,0),d.add(T),X(T,.2,.4,.24,t,0,-.18,0),X(T,.17,.12,.26,n,0,-.38,0),X(T,.18,.34,.22,n,0,-.56,.02),X(T,.22,.14,.28,s,0,-.78,.04),T},g=f(-1),_=f(1),m=new se;m.position.set(0,.86,0),d.add(m),Tn(m,.27,s,0,0,0,1,1.02,1.02,16),X(m,.36,.15,.12,o,0,.02,.2),X(m,.4,.07,.14,n,0,.11,.2),X(m,.12,.1,.1,t,0,-.12,.23),X(m,.06,.1,.2,t,.25,.08,0),X(m,.06,.1,.2,t,-.25,.08,0),Tn(d,.07,a,-.49,.68,.1,1,1,1,8);let p=0,y=0,M=0;return i.userData.update=(x,{moving:T,speedNorm:A,grounded:R,verticalVel:P,time:E})=>{y+=((T&&R?1:0)-y)*Math.min(1,x*10),M+=((R?0:1)-M)*Math.min(1,x*9),p+=x*(5.2+A*5.5)*(T?1:.25);const b=Math.sin(p)*.68*y,I=Math.cos(p)*.4*y;u.rotation.x=b+M*.35,h.rotation.x=-b-M*.15,g.rotation.x=-b*.75-M*.65,_.rotation.x=b*.75-M*.45,g.rotation.z=.08+M*.35,_.rotation.z=-.08-M*.35,c.position.y=Math.abs(Math.sin(p))*.045*y+Math.sin(E*1.8)*.012*(1-y),d.rotation.x=.07*y+(P<-1?.1:0)-(P>1?.06:0),d.rotation.y=I*.45,m.rotation.x=-.04*y,o.emissiveIntensity=.95+Math.sin(E*3.2)*.18,a.emissiveIntensity=1.8+Math.sin(E*5.1)*.5},i}function Zl(i,t,e,n,s=40){const r=[],o=[],a=[],c=[],l=new L(0,1,0),u=new L,h=new L,d=new L;for(let g=0;g<=s;g++){const _=g/s;i.getPointAt(_,h),i.getTangentAt(_,d),u.crossVectors(d,l),u.lengthSq()<1e-5?u.set(1,0,0):u.normalize();const m=h.x+u.x*e,p=h.y+n,y=h.z+u.z*e;if(r.push(m-u.x*t,p,y-u.z*t,m+u.x*t,p,y+u.z*t),o.push(0,1,0,0,1,0),a.push(0,_*8,1,_*8),g<s){const M=g*2;c.push(M,M+2,M+1,M+1,M+2,M+3)}}const f=new be;return f.setAttribute("position",new ee(r,3)),f.setAttribute("normal",new ee(o,3)),f.setAttribute("uv",new ee(a,2)),f.setIndex(c),f}const D0=new xe({color:1711650,roughness:.92,metalness:.1,side:we}),U0=new xe({color:15901215,roughness:.55,metalness:.3,side:we}),N0=new xe({color:4015696,roughness:.5,metalness:.65});function O0(i,t){const e=new se,n=Math.max(16,Math.min(64,Math.round(t*4))),s=new Nt(Zl(i,.44,0,0,n),D0);s.receiveShadow=!0,e.add(s);for(const a of[-1,1]){const c=new Nt(Zl(i,.065,a*.5,.07,n),U0);c.castShadow=!1,e.add(c)}const r=new L,o=Math.max(1,Math.floor(t/3.2));for(let a=1;a<=o;a++){const c=a/(o+1);i.getPointAt(c,r);const l=new Nt(new tn(.055,.08,1,5),N0),u=Math.max(.3,r.y+.3);l.scale.y=u,l.position.set(r.x,r.y-u*.5,r.z),e.add(l)}return e}function Jl(i){return new gh(i,!1,"centripetal",.5)}const ie={iron_ore:{name:"Iron Ore",short:"Fe",color:"#71869b",raw:!0,desc:"Raw ferrous ore. Smelt into iron ingots."},copper_ore:{name:"Copper Ore",short:"Cu",color:"#d9793f",raw:!0,desc:"Raw copper ore. Smelt into copper ingots."},limestone:{name:"Limestone",short:"Ls",color:"#d8cda9",raw:!0,desc:"Crush or smelt into concrete."},coal:{name:"Coal",short:"C",color:"#2b3036",raw:!0,desc:"Carbon-rich fuel. Reserved for future power."},iron_ingot:{name:"Iron Ingot",short:"Ing",color:"#cbd5df",raw:!1,desc:"Smelted iron. Used for plates, rods and more."},copper_ingot:{name:"Copper Ingot",short:"Cui",color:"#f59a52",raw:!1,desc:"Smelted copper. Used for wire."},concrete:{name:"Concrete",short:"Con",color:"#b3b0a4",raw:!1,desc:"Building material for foundations and machines."},iron_plate:{name:"Iron Plate",short:"Plt",color:"#aab6c3",raw:!1,desc:"Core building part. Used in almost everything."},iron_rod:{name:"Iron Rod",short:"Rod",color:"#dde3e9",raw:!1,desc:"Structural part for poles, frames and rotors."},screw:{name:"Screws",short:"Scr",color:"#98a3ae",raw:!1,desc:"Fasteners for reinforced plates and rotors."},wire:{name:"Copper Wire",short:"Wir",color:"#e3a25c",raw:!1,desc:"Drawn copper wire. Used in advanced components."},reinforced_plate:{name:"Reinforced Plate",short:"RPl",color:"#7e8fa1",raw:!1,desc:"Pressed plate with screw reinforcement."},rotor:{name:"Rotor",short:"Rot",color:"#b9c5d3",raw:!1,desc:"Spinning component for smart plating."},smart_plating:{name:"Smart Plating",short:"Smt",color:"#3f8cff",raw:!1,desc:"Adaptive orbital coating. Phase I delivery part."},modular_frame:{name:"Modular Frame",short:"Frm",color:"#d8a03d",raw:!1,desc:"Heavy structural frame."}},En=[{id:"iron_ingot",name:"Iron Ingot",in:{iron_ore:1},out:{iron_ingot:1},time:2.2},{id:"copper_ingot",name:"Copper Ingot",in:{copper_ore:1},out:{copper_ingot:1},time:2},{id:"concrete",name:"Concrete",in:{limestone:1},out:{concrete:1},time:2.4}],fr=[{id:"iron_plate",name:"Iron Plate",in:{iron_ingot:1},out:{iron_plate:1},time:1.6,blurb:"1 Ingot → 1 Plate"},{id:"iron_rod",name:"Iron Rod",in:{iron_ingot:1},out:{iron_rod:1},time:1.4,blurb:"1 Ingot → 1 Rod"},{id:"screw",name:"Screws",in:{iron_rod:1},out:{screw:4},time:1.2,blurb:"1 Rod → 4 Screws"},{id:"wire",name:"Copper Wire",in:{copper_ingot:1},out:{wire:2},time:1.2,blurb:"1 Ingot → 2 Wire"}],pr=[{id:"reinforced_plate",name:"Reinforced Plate",in:{iron_plate:2,screw:4},out:{reinforced_plate:1},time:5,blurb:"2 Plates + 4 Screws"},{id:"rotor",name:"Rotor",in:{iron_rod:2,screw:4},out:{rotor:1},time:4.4,blurb:"2 Rods + 4 Screws"},{id:"smart_plating",name:"Smart Plating",in:{reinforced_plate:1,rotor:1},out:{smart_plating:1},time:5.6,blurb:"1 Reinforced Plate + 1 Rotor"},{id:"modular_frame",name:"Modular Frame",in:{reinforced_plate:3,iron_rod:6},out:{modular_frame:1},time:8,blurb:"3 Reinforced Plates + 6 Rods"}],Cr={smelter:En,constructor:fr,assembler:pr};function Xe(i,t){return(Cr[i]||[]).find(e=>e.id===t)||null}function F0(i){if(!i)return null;if(i.type==="smelter"){if(i.crafting&&i.recipeId)return Xe("smelter",i.recipeId);for(const t of En)if(Object.keys(t.in).every(e=>(i.inputs[e]||0)>=t.in[e]))return t;return null}return i.type==="constructor"||i.type==="assembler"?Xe(i.type,i.recipeId)||Cr[i.type][0]:null}function Bc(i){if(!i)return null;if(i.type==="smelter"){const t=F0(i);if(t)return t;for(const e of En)if(Object.keys(e.in).some(n=>(i.inputs[n]||0)>0))return e;return En[0]}return i.type==="constructor"||i.type==="assembler"?Xe(i.type,i.recipeId)||Cr[i.type][0]:null}const Na=12,Er=24,ma=16,ga=120,Ge=[{tag:"SET UP EXTRACTION",title:"Place a Miner",desc:"Open BUILD, pick MINER and place it on a glowing resource node.",target:1,reward:{iron_plate:8,concrete:8},progress:i=>Math.min(1,i.buildings.filter(t=>t.type==="miner").length)},{tag:"FIRST SMELT",title:"Link Miner → Smelter",desc:"Place a Smelter, then use CONVEYOR to tap the Miner, then the Smelter.",target:1,reward:{iron_rod:6,concrete:6},progress:i=>i.belts.some(t=>Ql(i,t.sourceId)?.type==="miner"&&Ql(i,t.targetId)?.type==="smelter")?1:0},{tag:"GET THE LINE ROLLING",title:"Produce 10 Iron Ingots",desc:"Keep the Smelter powered and fed. It turns Iron Ore into Iron Ingots.",target:10,reward:{iron_plate:8,wire:4},progress:i=>Math.min(10,i.stats.produced.iron_ingot||0)},{tag:"PLATE PRESS",title:"Build a Constructor",desc:"Place a CONSTRUCTOR and set its recipe to IRON PLATE. Link the Smelter to it.",target:1,reward:{concrete:8,iron_rod:6},progress:i=>Math.min(1,i.buildings.filter(t=>t.type==="constructor").length)},{tag:"STOCKPILE",title:"Produce 8 Iron Plates",desc:"A Constructor turns Iron Ingots into Iron Plates. Feed it ingots by belt or by hand.",target:8,reward:{wire:4,reinforced_plate:4,rotor:4},progress:i=>Math.min(8,i.stats.produced.iron_plate||0)},{tag:"AUTOMATE THE HUB",title:"Build an Assembler",desc:"Place an ASSEMBLER. It combines two components into advanced parts.",target:1,reward:{iron_plate:8,concrete:8,wire:4},progress:i=>Math.min(1,i.buildings.filter(t=>t.type==="assembler").length)},{tag:"ORBITAL SHIPMENT",title:"Ship 2 Smart Plating",desc:"Set the Assembler to SMART PLATING. Feed it 1 Reinforced Plate + 1 Rotor per cycle, then link its output to the HUB.",target:2,reward:{},progress:i=>Math.min(2,i.hubDelivered.smart_plating||0)}];function Ql(i,t){return t==="hub"?{type:"hub"}:i.buildings.find(e=>e.id===t)}const or="satisfy-mobile-save-v1",B0=3.4,zc=.95,tc=17,ec=13,oi=22,z0=4.95;function Ne(i){let t=0;for(const e in i)t+=i[e]||0;return t}function kc(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function k0(i,t,e){return i+kc(t-i)*e}const H0=new Kn(.34,.3,.34);new Kn(.25,.24,.25);const xo=new Map;function G0(i){if(!xo.has(i)){const t=new ct(ie[i]?.color||"#cccccc"),e=i==="smart_plating"?new ct(1857023):t.clone().multiplyScalar(.18);xo.set(i,new xe({color:t,emissive:e,emissiveIntensity:i==="smart_plating"?.9:.35,roughness:.45,metalness:.35}))}return xo.get(i)}class Hc{constructor({scene:t,world:e,camera:n,domElement:s}){this.scene=t,this.world=e,this.camera=n,this.domElement=s,this.heightAt=Ve,this.ui=null,this.audio=null,this.mode="explore",this.started=!1,this.simTime=0,this.raycaster=new bh,this.raycaster.far=300,this.state=this.freshState(),this.player={x:.4,z:11.3,y:Ve(.4,11.3),vx:0,vz:0,vy:0,grounded:!0,facing:Math.PI,moving:!1,speed:0},this.cursor=new L(.4,0,11.3),this.ghostRot=0,this.ghost=null,this.ghostPlan=null,this.linkSource=null,this.inspected=null,this.hub={id:"hub",type:"hub",x:0,z:0,y:Ve(0,0),rot:0,inputs:{},output:{},powered:!0,power:0,status:"hub",inputsTotal:0,outputTotal:0},this.hub.group=I0(),this.hub.group.position.set(0,this.hub.y,0),this.hub.group.traverse(c=>{c.userData.owner=this.hub}),t.add(this.hub.group),this.hub.group.updateMatrixWorld(!0),this.playerModel=L0(),t.add(this.playerModel),this.playerModel.position.set(this.player.x,this.player.y,this.player.z),this.playerModel.rotation.y=this.player.facing,this.powerLines=new se,this.powerLines.name="power-lines",t.add(this.powerLines);const r=new _i(.92,1,64),o=new Rn({color:16751173,transparent:!0,opacity:.9,side:we,blending:bn,depthWrite:!1});this.selectRing=new Nt(r,o),this.selectRing.rotation.x=-Math.PI/2,this.selectRing.visible=!1,this.selectRing.renderOrder=3,t.add(this.selectRing);const a=new Rn({color:7208864,transparent:!0,opacity:.5,side:we,depthWrite:!1,blending:bn});this.ghostPad=new Nt(new _i(.86,1,48),a),this.ghostPad.rotation.x=-Math.PI/2,this.ghostPad.visible=!1,this.ghostPad.renderOrder=3,t.add(this.ghostPad),this.padPulse=0,this.dirty=!1,this.saveTimer=0,this.objTimer=0,this.hudTimer=0,this.victoryTimer=-1,this.victoryShown=!1,this.lastHubToast=-10,this.phaseFlash=0,this.loadSave(),this.recomputePower(),this.started&&this.enterExplore(!0)}freshState(){const t={};for(const e of Object.keys(ie))t[e]=0;return Object.assign(t,{iron_plate:16,iron_rod:12,concrete:24,wire:8}),{version:3,stage:0,freeplay:!1,nextId:1,inventory:t,buildings:[],belts:[],hubDelivered:{},stats:{produced:{},delivered:{},links:0,placed:0,demolished:0},player:{x:.4,z:11.3,facing:Math.PI},tool:"miner",recipeSel:{constructor:"iron_plate",assembler:"reinforced_plate"},ghostRot:0}}serialize(){const t=this.state;return{version:3,stage:t.stage,freeplay:t.freeplay,nextId:t.nextId,inventory:{...t.inventory},hubDelivered:{...t.hubDelivered},stats:{produced:{...t.stats.produced},delivered:{...t.stats.delivered},links:t.stats.links,placed:t.stats.placed,demolished:t.stats.demolished},player:{x:this.player.x,z:this.player.z,facing:this.player.facing},tool:t.tool,recipeSel:{...t.recipeSel},ghostRot:this.ghostRot,buildings:t.buildings.map(e=>({id:e.id,type:e.type,x:e.x,z:e.z,rot:e.rot,recipeId:e.recipeId||null,nodeId:e.nodeId||null,inputs:{...e.inputs},output:{...e.output},crafting:!!e.crafting,progress:e.progress||0})),belts:t.belts.map(e=>({id:e.id,sourceId:e.sourceId,targetId:e.targetId,inputIndex:e.inputIndex||0}))}}save(){if(this.started)try{localStorage.setItem(or,JSON.stringify(this.serialize())),this.dirty=!1}catch{}}markDirty(){this.dirty=!0,this.saveTimer=.8}hasSave(){try{return!!localStorage.getItem(or)}catch{return!1}}loadSave(){let t=null;try{const e=localStorage.getItem(or);e&&(t=JSON.parse(e))}catch{t=null}if(!t||t.version!==3)return this.applyPlayerFromState(),!1;try{const e=this.freshState(),n={...e.inventory};for(const r of Object.keys(n))n[r]=Number(t.inventory?.[r])||0;const s={...e,stage:pa(Number(t.stage)||0,0,Ge.length),freeplay:!!t.freeplay,nextId:Number(t.nextId)||1,inventory:n,hubDelivered:{...t.hubDelivered||{}},stats:{produced:{...t.stats?.produced||{}},delivered:{...t.stats?.delivered||{}},links:Number(t.stats?.links)||0,placed:Number(t.stats?.placed)||0,demolished:Number(t.stats?.demolished)||0},recipeSel:{...e.recipeSel,...t.recipeSel||{}},tool:t.tool||"miner",buildings:[],belts:[]};this.state=s,this.ghostRot=Number(t.ghostRot)||0;for(const r of this.world.nodes)r.occupiedBy=null;for(const r of t.buildings||[])!Wt[r.type]||r.type==="hub"||!this.spawnBuilding({id:r.id,type:r.type,x:r.x,z:r.z,rot:r.rot,recipeId:r.recipeId,nodeId:r.nodeId,inputs:r.inputs,output:r.output,crafting:r.crafting,progress:r.progress},{silent:!0})||(s.nextId=Math.max(s.nextId,(Number(r.id)||0)+1));for(const r of t.belts||[]){const o=this.machineById(r.sourceId),a=this.machineById(r.targetId);!o||!a||!Wt[o.type]?.output||!Wt[a.type]?.inputs?.length||(this.createBelt(o,a,{id:r.id,inputIndex:r.inputIndex||0}),s.nextId=Math.max(s.nextId,(Number(r.id)||0)+1))}return s.player=t.player||e.player,this.applyPlayerFromState(),!0}catch(e){return console.warn("Failed to load save, starting fresh.",e),this.state=this.freshState(),this.applyPlayerFromState(),!1}}applyPlayerFromState(){const t=this.state.player||{x:.4,z:11.3,facing:Math.PI};this.player.x=Number(t.x)||0,this.player.z=Number(t.z)||11.3,this.player.y=this.heightAt(this.player.x,this.player.z),this.player.facing=Number(t.facing)||Math.PI,this.player.vx=this.player.vz=this.player.vy=0,this.player.grounded=!0,this.cursor.set(this.player.x,0,this.player.z),this.playerModel.position.set(this.player.x,this.player.y,this.player.z),this.playerModel.rotation.y=this.player.facing}start(){this.started||(this.started=!0,this.mode="explore",this.ensureToolState(),this.recomputePower(),this.checkObjectives(!0),this.refreshUi(),this.save())}resetGame(){try{localStorage.removeItem(or)}catch{}window.location.reload()}count(t){return this.state.inventory[t]||0}canAfford(t){return Object.entries(t).every(([e,n])=>this.count(e)>=n)}pay(t){for(const[e,n]of Object.entries(t))this.state.inventory[e]=this.count(e)-n}refund(t,e=!0){for(const[n,s]of Object.entries(t)){const r=e?s:Math.max(1,Math.floor(s*.5));this.state.inventory[n]=this.count(n)+r}}addItems(t){for(const[e,n]of Object.entries(t))this.state.inventory[e]=this.count(e)+n}costText(t){return Object.entries(t).map(([e,n])=>`${n} ${ie[e]?.name||e}`).join(", ")}machineById(t){return t==="hub"?this.hub:this.state.buildings.find(e=>e.id===t)||null}specOf(t){return Wt[t?.type]||null}forwardOf(t){return{x:Math.sin(t.rot||0),z:Math.cos(t.rot||0)}}portWorld(t,e){const n=Math.cos(t.rot||0),s=Math.sin(t.rot||0);return new L(t.x+e.x*n+e.z*s,t.y+e.y,t.z-e.x*s+e.z*n)}nodeById(t){return this.world.nodes.find(e=>e.id===t)||null}nodeOccupied(t){return t?this.state.buildings.some(e=>e.type==="miner"&&e.nodeId===t.id):!0}starterNode(t,e,n=26){const s=this.world.nodes.filter(u=>!this.nodeOccupied(u)&&Math.hypot(u.x-t,u.z-e)<=n);if(!s.length)return null;const o=this.state.buildings.some(u=>u.type==="miner"&&this.nodeById(u.nodeId)?.type==="iron_ore")?s:s.filter(u=>u.type==="iron_ore"),a=o.length?o:s;let c=null,l=1/0;for(const u of a){const h=(u.x-t)**2+(u.z-e)**2;h<l&&(l=h,c=u)}return c}nearestNode(t,e,n=1/0,s=!1){let r=null,o=n*n;for(const a of this.world.nodes){if(s&&this.nodeOccupied(a))continue;const c=(a.x-t)**2+(a.z-e)**2;c<o&&(o=c,r=a)}return r}spawnBuilding(t,e={}){const n=Wt[t.type];if(!n||!n.grid)return null;const s={id:Number(t.id)||this.state.nextId++,type:t.type,x:Number(t.x)||0,z:Number(t.z)||0,rot:Number(t.rot)||0,y:this.heightAt(Number(t.x)||0,Number(t.z)||0),nodeId:t.nodeId||null,recipeId:t.type==="constructor"?t.recipeId||this.state.recipeSel.constructor||"iron_plate":t.type==="assembler"?t.recipeId||this.state.recipeSel.assembler||"reinforced_plate":t.type==="smelter"&&t.recipeId||null,inputs:{...t.inputs||{}},output:{...t.output||{}},crafting:!!t.crafting,progress:Number(t.progress)||0,power:n.power,powered:!1,overloaded:!1,working:!1,status:"idle",inputsTotal:0,outputTotal:0};if(s.type==="miner"&&s.nodeId){const r=this.nodeById(s.nodeId);r&&(r.occupiedBy=s.id)}return s.group=Fc(s.type),s.group.position.set(s.x,s.y,s.z),s.group.rotation.y=s.rot,s.group.traverse(r=>{r.userData.owner=s}),this.scene.add(s.group),s.group.updateMatrixWorld(!0),s.inputsTotal=Ne(s.inputs),s.outputTotal=Ne(s.output),this.state.buildings.push(s),s}computePlacement(t,e,n){const s=Wt[t.type];return n==="output"?this.portWorld(t,s.output):this.portWorld(t,s.inputs[e]||s.inputs[0])}computeBeltPath(t,e,n){const s=this.computePlacement(t,0,"output"),r=this.computePlacement(e,n||0,"input"),o=this.forwardOf(t),a=this.forwardOf(e),c=(x,T,A)=>new L(x,T,A),l=s.clone(),u=c(l.x+o.x*.95,l.y-.12,l.z+o.z*.95),h=c(l.x+o.x*2.1,0,l.z+o.z*2.1);h.y=Math.max(l.y-.35,this.heightAt(h.x,h.z)+.44);const d=c(r.x-a.x*2.2,0,r.z-a.z*2.2);d.y=Math.max(r.y-.35,this.heightAt(d.x,d.z)+.44);const f=c(r.x-a.x*.95,r.y-.12,r.z-a.z*.95),g=r.clone(),_=[l,u,h];h.distanceTo(d)>.7&&_.push(h.clone().lerp(d,.34),h.clone().lerp(d,.67)),_.push(d,f,g);const p=Jl(_),y=[],M=34;for(let x=0;x<=M;x++){const T=p.getPointAt(x/M);x>0&&x<M&&(T.y=Math.max(T.y,this.heightAt(T.x,T.z)+.36)),y.push(T)}return Jl(y)}createBelt(t,e,n={}){let s=n.inputIndex;if(s==null){const c=Wt[e.type].inputs.length;if(c>1){const l=new Set(this.state.belts.filter(h=>h.targetId===e.id).map(h=>h.inputIndex||0));let u=-1;for(let h=0;h<c;h++)if(!l.has(h)){u=h;break}if(u>=0)s=u;else{let h=1/0;s=0;for(let d=0;d<c;d++){const f=this.computePlacement(e,d,"input"),g=(f.x-t.x)**2+(f.z-t.z)**2;g<h&&(h=g,s=d)}}}else s=0}const r=this.computeBeltPath(t,e,s),o=Math.max(1.2,r.getLength()),a={id:n.id||this.state.nextId++,sourceId:t.id,targetId:e.id,inputIndex:s,items:[],curve:r,length:o,group:null};return a.group=O0(r,o),a.group.userData.beltId=a.id,a.group.traverse(c=>{c.userData.beltId=a.id}),this.scene.add(a.group),a.group.updateMatrixWorld(!0),this.state.belts.push(a),a}removeBelt(t,e=!1){this.scene.remove(t.group),t.group.traverse(s=>{s.isMesh&&s.geometry&&s.geometry.dispose()});const n=this.state.belts.indexOf(t);n>=0&&this.state.belts.splice(n,1),e&&(this.refund(Wt.conveyor.cost,!0),this.audio?.play("refund")),this.markDirty()}removeBuilding(t){if(t.type==="hub")return!1;for(const n of[...this.state.belts])(n.sourceId===t.id||n.targetId===t.id)&&this.removeBelt(n,!1);if(t.nodeId){const n=this.nodeById(t.nodeId);n&&n.occupiedBy===t.id&&(n.occupiedBy=null)}this.scene.remove(t.group),t.group.traverse(n=>{n.isMesh&&n.geometry&&n.geometry.dispose()});const e=this.state.buildings.indexOf(t);return e>=0&&this.state.buildings.splice(e,1),this.refund(Wt[t.type].cost,!0),this.state.stats.demolished++,this.linkSource===t&&(this.linkSource=null),this.inspected===t&&this.closeInspector(),this.recomputePower(),this.markDirty(),!0}recomputePower(){const t=this.hub,e=this.state.buildings.filter(h=>h.type==="pole");for(const h of e)h.powered=!1,h._powerParent=null;const n=[];let s=!0,r=0;for(;s&&r++<100;){s=!1;for(const h of e){if(h.powered)continue;if(Math.hypot(h.x-t.x,h.z-t.z)<=tc-.01){h.powered=!0,h._powerParent=t,n.push(h),s=!0;continue}let d=null,f=ec+.01;for(const g of n){const _=Math.hypot(h.x-g.x,h.z-g.z);_<=f&&(f=_,d=g)}d&&(h.powered=!0,h._powerParent=d,n.push(h),s=!0)}}const o=[{id:"hub",device:t,x:t.x,z:t.z,range:tc}].concat(n.map(h=>({id:h.id,device:h,x:h.x,z:h.z,range:ec})));let a=0;const c=this.state.buildings.filter(h=>h.type!=="pole"&&h.type!=="storage");for(const h of c)h._powerSource=null;for(const h of o)h.load=0;for(const h of c){let d=null,f=1/0;for(const g of o){const _=Math.hypot(h.x-g.x,h.z-g.z);_<=g.range&&_<f&&(f=_,d=g)}h._powerSource=d,d?(h.powered=!0,h.overloaded=!1,a+=h.power,d.load+=h.power):(h.powered=!1,h.overloaded=!1)}const l=120,u=a>l;if(u)for(const h of c)h.overloaded=!!h._powerSource,h.powered=!1;for(const h of this.state.buildings)h.type==="storage"&&(h.powered=!0,h.overloaded=!1);this.power={capacity:l,requested:a,draw:u?0:a,overloaded:u,sources:o,poweredPoles:n,consumers:c,connectedCount:c.filter(h=>h._powerSource).length},this.rebuildPowerLines()}rebuildPowerLines(){for(;this.powerLines.children.length;){const r=this.powerLines.children.pop();r.geometry&&r.geometry.dispose()}const t=new ca({color:7003391,transparent:!0,opacity:.65}),e=new ca({color:7003391,transparent:!0,opacity:.32}),n=(r,o,a,c)=>{const l=[];for(let d=0;d<=10;d++){const f=d/10;l.push(new L(qi(r.x,o.x,f),qi(r.y,o.y,f)-Math.sin(f*Math.PI)*c,qi(r.z,o.z,f)))}const u=new be().setFromPoints(l),h=new ph(u,a);h.frustumCulled=!1,this.powerLines.add(h)},s=r=>{const o=r.x-this.hub.x,a=r.z-this.hub.z,c=Math.hypot(o,a)||1;return new L(this.hub.x+o/c*1.8,this.hub.y+4.9,this.hub.z+a/c*1.8)};for(const r of this.power?.poweredPoles||[]){const o=r._powerParent;o&&(o.type==="hub"?n(new L(r.x,r.y+5.2,r.z),s(r),t,.7):n(new L(r.x,r.y+5.2,r.z),new L(o.x,o.y+5.2,o.z),t,.55))}for(const r of this.power?.consumers||[]){const o=r._powerSource;if(!o)continue;const a=o.id==="hub"?s(r):new L(o.x,o.y+5,o.z),c=r.type==="assembler"?3.35:r.type==="smelter"?3.9:(r.type==="miner",2.45);n(new L(r.x,r.y+c,r.z),a,e,.35)}}allowFeedTypes(t){if(!t)return[];if(t.type==="smelter")return["iron_ore","copper_ore","limestone"];if(t.type==="constructor"||t.type==="assembler"){const e=Bc(t);return e?Object.keys(e.in):[]}return[]}recipeAccepts(t,e){if(!t)return!1;if(t.type==="hub"||t.type==="storage")return!0;if(t.type==="smelter")return En.some(n=>e in n.in);if(t.type==="constructor"||t.type==="assembler"){const n=Xe(t.type,t.recipeId);return!!n&&e in n.in}return!1}canAcceptType(t,e){return t?t.type==="hub"||t.type==="storage"?!0:!(!this.recipeAccepts(t,e)||(t.inputs[e]||0)>=Na||Ne(t.inputs)>=Er):!1}acceptItem(t,e){return t?t.type==="hub"?(this.state.hubDelivered[e]=(this.state.hubDelivered[e]||0)+1,this.state.stats.delivered[e]=(this.state.stats.delivered[e]||0)+1,this.onHubDelivery(e),!0):t.type==="storage"?Ne(t.output)>=ga?!1:(t.output[e]=(t.output[e]||0)+1,t.outputTotal=Ne(t.output),!0):this.canAcceptType(t,e)?(t.inputs[e]=(t.inputs[e]||0)+1,t.inputsTotal=Ne(t.inputs),!0):!1:!1}outputTypesFor(t){if(t.type==="hub"||t.type==="pole")return[];if(t.type==="storage"){const n=Object.keys(t.output).filter(s=>t.output[s]>0);return n.length?n:Object.keys(ie)}if(t.type==="miner"){const n=this.nodeById(t.nodeId);return n?[n.type]:[]}if(t.type==="smelter")return En.map(n=>Object.keys(n.out)[0]);const e=Xe(t.type,t.recipeId);return e?Object.keys(e.out):[]}hasInputs(t,e){return Object.entries(t.in).every(([n,s])=>(e.inputs[n]||0)>=s)}outputRoom(t,e){let n=0;for(const s of Object.values(t.out))n+=s;return Ne(e.output)+n<=ma}updateMachine(t,e,n){if(t.type==="pole"){t.working=!1,t.status=t.powered?"online":"no_power";return}if(t.type==="storage"){t.working=!1,t.status="storage",t.powered=!0;return}if(!t.powered){t.working=!1,t.status=t.overloaded?"low_power":"no_power";return}const s=t.type;if(s==="miner"){const o=this.nodeById(t.nodeId);if(W0(t)>=ma){t.working=!1,t.status="output_full";return}t.working=!0,t.status="working",t.progress+=e,V0(t,o,this);return}if(!t.crafting){let o=null;if(s==="smelter"){for(const a of En)if(this.hasInputs(a,t)&&this.outputRoom(a,t)){o=a;break}}else{const a=Xe(s,t.recipeId);a&&this.hasInputs(a,t)&&this.outputRoom(a,t)&&(o=a)}if(o){for(const[a,c]of Object.entries(o.in))t.inputs[a]-=c;t.inputsTotal=Ne(t.inputs),t.crafting=!0,t.recipeId=o.id,t.progress=0}else{if(t.working=!1,Ne(t.inputs)===0)t.status="no_input";else if(s==="smelter")t.status="wrong_input";else{const a=Xe(s,t.recipeId);a&&!this.hasInputs(a,t)?t.status="wrong_input":a&&!this.outputRoom(a,t)?t.status="output_full":t.status="blocked"}return}}const r=Xe(s,t.recipeId)||(s==="smelter"?En[0]:null);if(!r){t.crafting=!1,t.working=!1,t.status="idle";return}if(t.working=!0,t.status="working",t.progress<r.time&&(t.progress=Math.min(r.time,t.progress+e)),t.progress>=r.time){if(!this.outputRoom(r,t)){t.working=!1,t.status="output_full";return}for(const[o,a]of Object.entries(r.out))t.output[o]=(t.output[o]||0)+a,this.state.stats.produced[o]=(this.state.stats.produced[o]||0)+a,this.onProduced(t,o,a);t.outputTotal=Ne(t.output),t.crafting=!1,t.progress=0,s==="smelter"&&(t.recipeId=null)}}pushOutputs(){for(const t of this.state.buildings){if(!t.powered&&t.type!=="storage"||t.type==="pole")continue;const e=this.state.belts.filter(n=>n.sourceId===t.id);if(e.length)for(const n of e){if(!X0(n))continue;const s=this.machineById(n.targetId);if(!s)continue;const r=Object.keys(t.output);let o=null;for(const a of r)if(!((t.output[a]||0)<=0)&&this.acceptCandidate(s,a)){o=a;break}o&&(t.output[o]--,t.type==="storage"&&(t.outputTotal=Ne(t.output)),this.addBeltItem(n,o))}}}acceptCandidate(t,e){return t?t.type==="hub"?!0:t.type==="storage"?Ne(t.output)<ga:this.canAcceptType(t,e):!1}addBeltItem(t,e){const n=new Nt(H0,G0(e));n.castShadow=!1,n.userData.beltId=t.id,t.group.add(n);const s={item:e,dist:0,mesh:n,spin:Math.random()*6};t.items.push(s),this.positionBeltItem(t,s,0)}positionBeltItem(t,e,n){const s=pa(e.dist/t.length,0,1),r=t.curve.getPointAt(s);e.mesh.position.set(r.x,r.y+.17,r.z),e.mesh.rotation.y+=n*.9+0,e.mesh.rotation.x=.15}updateBelts(t){for(const e of this.state.belts){const n=this.machineById(e.targetId);if(!n)continue;e.items.length>1&&e.items.sort((o,a)=>a.dist-o.dist);const s=[];let r=1/0;for(const o of e.items){let a=o.dist+B0*t;if(a>=e.length-.001){if(this.acceptItem(n,o.item)){e.group.remove(o.mesh);continue}a=e.length}const c=r-zc;a>c&&(a=c),a<0&&(a=0),o.dist=a,r=a,s.push(o),this.positionBeltItem(e,o,t)}e.items=s}}}function V0(i,t,e){if(!t){i.working=!1,i.status="wrong_input";return}if(i.progress>=1.9){if(Ne(i.output)>=ma){i.working=!1,i.status="output_full";return}i.output[t.type]=(i.output[t.type]||0)+1,i.outputTotal=Ne(i.output),e.state.stats.produced[t.type]=(e.state.stats.produced[t.type]||0)+1,e.onProduced(i,t.type,1),i.progress=0}}function W0(i){let t=0;for(const e in i.output)t+=i.output[e]||0;return t}function X0(i){if(!i.items.length)return!0;let t=1/0;for(const e of i.items)e.dist<t&&(t=e.dist);return t>=zc}Object.assign(Hc.prototype,{ensureToolState(){!Wt[this.state.tool]&&this.state.tool!=="demolish"&&(this.state.tool="miner");for(const i of["constructor","assembler"])Xe(i,this.state.recipeSel?.[i])||(this.state.recipeSel[i]=Cr[i][0].id)},enterBuild(i){if(!this.started)return;this.mode="build",this.cursor.set(this.player.x,0,this.player.z),this.ensureToolState();let t=i;t||(t=this.state.buildings.some(n=>n.type==="miner")?this.state.tool==="demolish"?"miner":this.state.tool:"miner"),this.selectTool(t,{fromEnter:!0}),this.ghost&&(this.ghost.visible=!0),this.ui?.buildUi&&this.ui.buildUi.classList.add("active"),this.ui?.onModeChange?.("build"),this.audio?.play("open"),this.inspected&&this.closeInspector()},enterExplore(i=!1){this.mode="explore",this.linkSource=null,this.clearGhost(),this.ghostPad.visible=!1,this.closeInspector(),this.ui?.buildUi&&this.ui.buildUi.classList.remove("active"),this.ui?.onModeChange?.("explore"),i||this.audio?.play("close"),this.markDirty(),this.refreshUi()},selectTool(i,t={}){if(this.mode==="build"&&!(!Wt[i]&&i!=="demolish")){if(this.ensureToolState(),this.state.tool=i,this.linkSource=null,this.inspected&&this.closeInspector(),i==="conveyor"||i==="demolish")this.clearGhost();else if((!this.ghost||this.ghost.userData.type!==i)&&(this.clearGhost(),this.ghost=R0(i),this.scene.add(this.ghost)),this.ghost.visible=!0,i==="miner"){const e=this.starterNode(this.player.x,this.player.z,26)||this.starterNode(this.cursor.x,this.cursor.z,26);e&&(this.cursor.set(e.x,0,e.z),this.ghostRot=Math.atan2(this.hub.x-e.x,this.hub.z-e.z))}this.updateGhost(),this.refreshUi(),this.markDirty()}},clearGhost(){this.ghost&&(this.scene.remove(this.ghost),this.ghost.traverse(i=>{i.isMesh&&i.geometry&&i.geometry.dispose()}),this.ghost=null),this.ghostPlan=null,this.ghostPad&&(this.ghostPad.visible=!1)},setBuildRecipe(i,t){i!=="constructor"&&i!=="assembler"||Xe(i,t)&&(this.state.recipeSel[i]=t,this.audio?.play("click"),this.refreshUi(),this.markDirty())},rotateGhost(){this.mode!=="build"||!this.ghost||(this.ghostRot=kc(this.ghostRot+Math.PI/2),this.state.ghostRot=this.ghostRot,this.updateGhost(),this.audio?.play("rotate"),this.ui?.pulseGhostButton?.("rotate"))},updateBuildCursor(i,t,e,n){if(!this.started||this.mode!=="build")return;const s=Math.hypot(t,e);if(s>.02){const r=Math.min(1,s)/s;t*=r,e*=r;const o=Math.sin(n),a=-Math.cos(n),c=Math.cos(n),l=Math.sin(n),u=c*t+o*e,h=l*t+a*e,d=9.2;this.cursor.x+=u*d*i,this.cursor.z+=h*d*i;const f=this.cursor.x-this.player.x,g=this.cursor.z-this.player.z,_=Math.hypot(f,g);_>oi-.2&&(this.cursor.x=this.player.x+f/_*(oi-.2),this.cursor.z=this.player.z+g/_*(oi-.2))}this.updateGhost()},updateGhost(){if(this.mode!=="build"||!this.ghost||this.inspected){this.ghost&&(this.ghost.visible=!1),this.ghostPad&&(this.ghostPad.visible=!1),this.ghostPlan=null,this.ui?.onGhostUpdate?.(null);return}const i=this.ghost.userData.type,t=Wt[i];let e,n,s=!0,r="",o=null;const a=this.cursor;i==="miner"?(o=this.nearestNode(a.x,a.z,4.4),o?(e=o.x,n=o.z):(e=Math.round(a.x/2)*2,n=Math.round(a.z/2)*2)):(e=Math.round(a.x/2)*2,n=Math.round(a.z/2)*2);const c=Math.hypot(e-this.player.x,n-this.player.z);if(i==="miner"&&!o)s=!1,r="Place on a glowing resource node";else if(i==="miner"&&this.nodeOccupied(o))s=!1,r="This node already has a Miner";else if(c>oi)s=!1,r="Out of build range — move closer";else if(Math.hypot(e,n)>48)s=!1,r="Outside the landing zone";else if(i!=="miner"){if(Math.hypot(e-this.hub.x,n-this.hub.z)<z0+t.radius&&(s=!1,r="Too close to the HUB"),s){for(const d of this.world.nodes)if(Math.hypot(e-d.x,n-d.z)<t.radius+2.15){s=!1,r="Clear the resource node first";break}}if(s)for(const d of this.state.buildings){const f=Wt[d.type];if(d.type==="miner"&&d.nodeId){const g=this.nodeById(d.nodeId);if(g&&Math.hypot(e-g.x,n-g.z)<t.radius+2.15){s=!1,r="Clear the resource node first";break}}else if(Math.hypot(e-d.x,n-d.z)<(t.radius+f.radius)*.88){s=!1,r="Space is occupied";break}}}if(s){for(const[d,f]of Object.entries(t.cost||{}))if(this.count(d)<f){s=!1,r=`Not enough ${ie[d]?.name||d}`;break}}const l=this.heightAt(e,n),u=this.ghostRot;this.ghost.visible=!0,this.ghost.position.set(e,l,n),this.ghost.rotation.y=u,C0(this.ghost,s);const h=i==="pole"?.55:i==="miner"?2.05:t.radius*.95;this.ghostPad.visible=!0,this.ghostPad.position.set(e,l+.07,n),this.ghostPad.scale.setScalar(h),this.ghostPad.material.color.setHex(s?7208864:16735050),this.ghostPad.material.opacity=.42+.16*Math.sin(this.simTime*4.2)+this.padPulse*.45,this.ghostPad.rotation.z=this.simTime*.35,this.ghostPlan={type:i,x:e,y:l,z:n,rot:u,node:o,valid:s,reason:r},this.ui?.onGhostUpdate?.(this.ghostPlan)},placeGhost(){if(this.mode!=="build"||!this.ghost)return this.ui?.toast("NO TOOL SELECTED","Pick a machine from the build bar first.","info",1800),!1;this.inspected&&this.closeInspector(),this.updateGhost();const i=this.ghostPlan;if(!i)return!1;if(!i.valid)return this.audio?.play("error"),this.ui?.toast("CANNOT PLACE",i.reason||"Invalid position","warn",1800),this.ui?.shakePlaceButton?.(),!1;const t=Wt[i.type],e=t.cost;this.pay(e);const n=this.spawnBuilding({type:i.type,x:i.x,z:i.z,rot:i.rot,nodeId:i.node?.id||null,recipeId:i.type==="constructor"?this.state.recipeSel.constructor:i.type==="assembler"?this.state.recipeSel.assembler:null});return n.y=i.y,n.group.position.y=i.y,this.state.stats.placed++,this.recomputePower(),this.padPulse=1,this.audio?.play("place"),this.ui?.pulseBuild?.(),this.ui?.toast(`${t.name} ONLINE`,`−${this.costText(e)}`,"success",1900),i.type!=="storage"&&!n.powered&&window.setTimeout(()=>{this.state.buildings.includes(n)&&!n.powered&&!this.power.overloaded&&this.ui?.toast("NO POWER","Place a POWER POLE within 13 m to connect this machine.","warn",3400)},900),i.type!=="miner"&&(this.state.ghostRot=this.ghostRot),this.updateGhost(),this.checkObjectives(),this.refreshUi(),this.markDirty(),!0},pickAt(i,t){const e=this.domElement.getBoundingClientRect();if(!e.width||!e.height)return{};const n=new Ht((i-e.left)/e.width*2-1,-((t-e.top)/e.height)*2+1);this.raycaster.setFromCamera(n,this.camera);const s=[this.hub.group,...this.state.buildings.map(a=>a.group),...this.state.belts.map(a=>a.group)],r=this.raycaster.intersectObjects(s,!0);for(const a of r){if(!a.object.visible)continue;let c=a.object;for(;c;){if(c.userData.owner)return{device:c.userData.owner,point:a.point};if(c.userData.beltId!=null){const l=this.state.belts.find(u=>u.id===c.userData.beltId);if(l)return{belt:l,point:a.point}}c=c.parent}}const o=this.raycaster.intersectObject(this.world.terrain,!1)[0];return o?{terrain:!0,point:o.point}:{}},handleTap(i,t){if(!this.started)return;const e=this.pickAt(i,t);if(this.mode!=="build"){e.device&&this.openInspector(e.device);return}if(this.state.tool==="demolish"){e.device?e.device.id==="hub"?this.ui?.toast("HUB LOCKED","Orbital infrastructure cannot be demolished.","warn",1800):this.demolishDevice(e.device):e.belt&&(this.removeBelt(e.belt,!0),this.ui?.toast("CONVEYOR RECYCLED","+2 Iron Plates refunded","info",1600),this.refreshUi());return}if(this.state.tool==="conveyor"){e.device?this.handleLinkTap(e.device):e.terrain&&this.linkSource&&(this.linkSource=null,this.audio?.play("close"),this.ui?.toast("LINK CANCELLED","Tap a source machine to start a new conveyor.","info",1500),this.refreshUi());return}if(e.device){this.openInspector(e.device);return}if(e.terrain){this.cursor.x=e.point.x,this.cursor.z=e.point.z;const n=this.cursor.x-this.player.x,s=this.cursor.z-this.player.z,r=Math.hypot(n,s);r>oi-.2&&(this.cursor.x=this.player.x+n/r*(oi-.2),this.cursor.z=this.player.z+s/r*(oi-.2)),this.updateGhost()}},openInspector(i){i&&(this.inspected=i,this.ui?.openInspector?.(i),this.audio?.play("click"),this.mode==="build"&&this.updateGhost())},closeInspector(){this.inspected&&(this.inspected=null,this.ui?.closeInspector?.(),this.mode==="build"&&this.ghost&&this.updateGhost())},beginLinkFrom(i){if(!i||!Wt[i.type]?.output){this.ui?.toast("NO OUTPUT PORT","This structure cannot start a conveyor.","warn",2e3);return}this.mode!=="build"?this.enterBuild("conveyor"):this.selectTool("conveyor"),this.linkSource=i,this.closeInspector();const t=this.outputTypesFor(i).slice(0,3).map(e=>ie[e]?.name||e).join(" / ");this.ui?.toast("SELECT DESTINATION",`Tap a machine that accepts ${t}.`,"info",2600),this.refreshUi()},linkMachines(i,t){if(!i||!t)return{ok:!1,msg:"Pick two machines"};if(i===t)return{ok:!1,msg:"Pick a different destination"};const e=Wt[i.type],n=Wt[t.type];if(!e?.output)return{ok:!1,msg:`${e?.short||"Source"} has no output port`};if(!n?.inputs?.length)return{ok:!1,msg:`${n?.short||"Target"} has no input port`};if(this.state.belts.some(a=>a.sourceId===i.id&&a.targetId===t.id))return{ok:!1,msg:"These machines are already linked"};const s=this.outputTypesFor(i);if(!s.filter(a=>this.recipeAccepts(t,a)).length)return{ok:!1,msg:`${n.short} does not accept ${ie[s[0]]?.name||"that item"}`};if(!this.canAfford(Wt.conveyor.cost))return{ok:!1,msg:"Need 2 Iron Plates to build a conveyor"};this.pay(Wt.conveyor.cost),this.state.stats.links++;const o=this.createBelt(i,t);return this.audio?.play("belt"),this.markDirty(),this.refreshUi(),{ok:!0,belt:o}},handleLinkTap(i){if(!i)return;if(!this.linkSource){if(i.type==="pole"){this.ui?.toast("NO ITEM PORTS","Power poles only carry electricity.","warn",1800);return}if(!Wt[i.type]?.output){this.ui?.toast("NO OUTPUT PORT",`${Wt[i.type]?.short||"This structure"} has no output.`,"warn",1800);return}this.linkSource=i,this.audio?.play("select");const n=this.outputTypesFor(i).slice(0,3).map(s=>ie[s]?.name||s).join(" / ");this.ui?.toast("SOURCE SELECTED",`Now tap a destination for ${n} — or the HUB to ship.`,"info",2400),this.refreshUi();return}if(this.linkSource===i){this.linkSource=null,this.audio?.play("close"),this.ui?.toast("LINK CANCELLED","Tap a source machine to start again.","info",1400),this.refreshUi();return}const t=this.linkSource,e=this.linkMachines(t,i);if(!e.ok){this.audio?.play("error"),this.ui?.toast("LINK FAILED",e.msg,"warn",2200),Wt[i.type]?.output&&!this.state.belts.some(n=>n.sourceId===t.id&&n.targetId===i.id)&&(!Wt[i.type]?.inputs?.length||i.type==="pole")&&(this.linkSource=null),this.refreshUi();return}this.audio?.play("link"),this.ui?.toast("CONVEYOR LINKED",`${Wt[t.type].short} → ${Wt[i.type].short} · −2 Iron Plates`,"success",2e3),this.linkSource=Wt[i.type]?.output?i:null,this.checkObjectives(),this.refreshUi(),this.markDirty()},setRecipe(i,t){if(!i||i.type!=="constructor"&&i.type!=="assembler")return!1;const e=Xe(i.type,t);if(!e)return!1;if(i.recipeId===t)return!0;if(i.crafting){const s=Xe(i.type,i.recipeId);if(s)for(const[r,o]of Object.entries(s.in))i.inputs[r]=(i.inputs[r]||0)+o;i.crafting=!1,i.progress=0}let n=0;for(const[s,r]of Object.entries(i.inputs))r>0&&(this.state.inventory[s]=this.count(s)+r,n+=r);return i.inputs={},i.inputsTotal=0,i.recipeId=t,i.status="no_input",this.audio?.play("recipe"),this.ui?.toast(`${Wt[i.type].short} RECIPE SET`,`${e.name} — ${e.blurb}${n?" · inputs returned":""}`,"info",2400),this.refreshUi(),this.markDirty(),!0},feedMachine(i,t,e=1){if(!i||!this.allowFeedTypes(i).includes(t))return 0;let n=0;for(let s=0;s<e&&!(this.count(t)<=0||(i.inputs[t]||0)>=Na||Ne(i.inputs)>=Er);s++)this.state.inventory[t]--,i.inputs[t]=(i.inputs[t]||0)+1,n++;return n>0?(i.inputsTotal=Ne(i.inputs),this.audio?.play("feed"),this.markDirty(),this.refreshUi()):this.audio?.play("error"),n},demolishDevice(i){if(!i||i.id==="hub")return;const t=Wt[i.type],e=t.name,n=this.costText(t.cost);this.removeBuilding(i),this.audio?.play("demolish"),this.ui?.toast(`${e} RECYCLED`,`Refunded ${n}`,"info",2e3),this.refreshUi()},onProduced(i,t,e){this.ui?.pulseResource?.(t)},onHubDelivery(i){if(this.hub.group.userData.pulse?.(),this.audio?.play("delivery"),i==="smart_plating"&&!this.state.freeplay){const t=this.state.hubDelivered.smart_plating||0,e=Ge[Ge.length-1].target;this.ui?.toast("HUB RECEIVED SMART PLATING",`${Math.min(t,e)} / ${e} delivered to orbit`,"hub",2600)}else this.simTime-this.lastHubToast>1.5&&(this.lastHubToast=this.simTime,this.ui?.toast("HUB RECEIVED",`+1 ${ie[i]?.name||i} shipped`,"info",1400));this.checkObjectives()},checkObjectives(i=!1){if(!this.started)return!1;let t=!1,e=0;for(;!this.state.freeplay&&this.state.stage<Ge.length&&e++<4;){const n=Ge[this.state.stage];if(n.progress(this.state)<n.target)break;const s=Object.entries(n.reward||{}).map(([r,o])=>`+${o} ${ie[r]?.name||r}`).join(", ");this.addItems(n.reward||{}),this.state.stage++,t=!0,this.ui?.flashObjective?.(),this.audio?.play("objective"),this.state.stage>=Ge.length?this.completePhase():this.ui?.toast("OBJECTIVE COMPLETE",`${n.tag} ✓${s?`  Reward: ${s}`:""}`,"success",4200)}return t&&(this.refreshUi(),this.markDirty()),t},completePhase(){this.state.freeplay=!0,this.padPulse=1,this.victoryTimer=2.7,this.victoryShown=!1,this.hub.group.userData.launch?.(),this.audio?.play("victory"),this.ui?.celebrate?.(),this.ui?.toast("ORBITAL SHIPMENT AWAY","Phase I complete. Smart Plating is climbing the elevator beam!","success",5200),this.save()},refreshUi(){this.ui?.refreshHud?.(),this.ui?.refreshInspector?.(),this.ui?.syncBuildUi?.()},jumpPlayer(){!this.started||this.mode!=="explore"||this.player.grounded&&(this.player.vy=6.4,this.player.grounded=!1,this.audio?.play("jump"))},updatePlayer(i,t,e,n,s){const r=this.player;if(this.mode!=="explore"){r.vx+=(0-r.vx)*Math.min(1,i*12),r.vz+=(0-r.vz)*Math.min(1,i*12),r.speed=Math.hypot(r.vx,r.vz),r.moving=r.speed>.4,this.playerModel.position.set(r.x,r.y,r.z),this.playerModel.userData.update(i,{moving:r.moving,speedNorm:r.speed/5.4,grounded:r.grounded,verticalVel:r.vy,time:s});return}let o=Math.hypot(t,e);o>1&&(t/=o,e/=o,o=1);const a=Math.sin(n),c=-Math.cos(n),l=Math.cos(n),u=Math.sin(n),h=l*t+a*e,d=u*t+c*e,f=5.5,g=1-Math.exp(-i*(o>.05?13:16));r.vx+=(h*f-r.vx)*g,r.vz+=(d*f-r.vz)*g;let _=r.x+r.vx*i,m=r.z+r.vz*i;const p=Math.hypot(_,m);p>72&&(_=_/p*72,m=m/p*72);const y=this.resolveCollisions(_,m);r.x=y.x,r.z=y.z;const M=this.heightAt(r.x,r.z);if(r.grounded?(r.y+=(M-r.y)*Math.min(1,i*16),Math.abs(M-r.y)>1.2&&(r.y=M)):(r.vy-=19*i,r.y+=r.vy*i,r.y<=M&&(r.y=M,r.vy=0,r.grounded=!0,this.audio?.play("land"))),r.speed=Math.hypot(r.vx,r.vz),r.moving=r.speed>.45,r.moving){const x=Math.atan2(r.vx,r.vz);r.facing=k0(r.facing,x,1-Math.exp(-i*12))}this.playerModel.position.set(r.x,r.y,r.z),this.playerModel.rotation.y=r.facing,this.playerModel.userData.update(i,{moving:r.moving,speedNorm:Math.min(1,r.speed/f),grounded:r.grounded,verticalVel:r.vy,time:s})},resolveCollisions(i,t){const e=[{x:this.hub.x,z:this.hub.z,r:5.15}];for(const r of this.world.nodes)e.push({x:r.x,z:r.z,r:2.05});for(const r of this.state.buildings){let a=Wt[r.type].radius*.82;if(r.type==="pole"&&(a=.3),r.type==="miner"&&r.nodeId){const c=this.nodeById(r.nodeId);if(c){e.push({x:c.x,z:c.z,r:2.05});continue}}e.push({x:r.x,z:r.z,r:a+.35})}let n=i,s=t;for(let r=0;r<3;r++)for(const o of e){const a=n-o.x,c=s-o.z,l=Math.hypot(a,c);if(l<o.r){const u=o.r-l;l>1e-4?(n+=a/l*u,s+=c/l*u):n+=o.r}}return{x:n,z:s}},updateSelectionRing(i){let t=null,e=1.8;this.mode==="build"&&this.linkSource?(t=this.linkSource,e=t.id==="hub"?5.2:Wt[t.type].radius):this.inspected&&(t=this.inspected,e=t.id==="hub"?5.3:Wt[t.type].radius+.25),t?(this.selectRing.visible=!0,this.selectRing.position.set(t.x,this.heightAt(t.x,t.z)+.1,t.z),this.selectRing.scale.setScalar(e*1.2),this.selectRing.material.opacity=.6+.25*Math.sin(i*5),this.selectRing.rotation.z=i*.25):this.selectRing.visible=!1},updateAmbient(i,t){this.hub.group.userData.anim?.(i,!0,t);for(const e of this.state.buildings)e.group.userData.anim?.(i,!1,t);this.playerModel.userData.update(i,{moving:!1,speedNorm:0,grounded:!0,verticalVel:0,time:t}),this.updateSelectionRing(t)},update(i){this.simTime+=i,this.victoryTimer>0&&(this.victoryTimer-=i,this.victoryTimer<=0&&!this.victoryShown&&(this.victoryShown=!0,this.ui?.showVictory?.(this.victoryStats()))),this.padPulse>0&&(this.padPulse=Math.max(0,this.padPulse-i*2.6)),this.hub.group.userData.anim?.(i,!0,this.simTime);for(const t of this.state.buildings)this.updateMachine(t,i,this.simTime),t.group.userData.anim?.(i,t.working,this.simTime);this.pushOutputs(),this.updateBelts(i),this.updateSelectionRing(this.simTime),this.mode==="build"&&this.ghost&&this.updateGhost(),this.objTimer-=i,this.objTimer<=0&&(this.objTimer=.25,this.checkObjectives()),this.hudTimer-=i,this.hudTimer<=0&&(this.hudTimer=.2,this.ui?.refreshHud?.(),this.inspected&&this.ui?.refreshInspector?.(),this.mode==="build"&&this.ui?.syncBuildUi?.()),this.dirty&&(this.saveTimer-=i,this.saveTimer<=0&&this.save()),this.ui?.updateWorldLabels&&this.ui.updateWorldLabels()},victoryStats(){const i=this.state,t=i.stats.produced;return{placed:i.buildings.length,links:i.belts.length,produced:Object.values(t).reduce((e,n)=>e+n,0),delivered:Object.values(i.hubDelivered).reduce((e,n)=>e+n,0),smart:i.hubDelivered.smart_plating||0}}});const st=(i,t=document)=>t.querySelector(i),nc=["iron_ingot","iron_plate","concrete","iron_rod","reinforced_plate","smart_plating"],q0={miner:'<path d="M4 21h16M7 21V9l5-4 5 4v12"/><path d="M9 9h6M12 5v6"/><path d="m12 11-2.2 2.2L12 17l2.2-3.8L12 11Z"/><path d="M5.5 13h1.2M17.3 13h1.2"/>',smelter:'<path d="M5 21V8l4-3h6l4 3v13"/><path d="M5 21h14M8 11h8v6H8z"/><path d="M12 16.8c-1.5-1.1-1.5-2.7 0-4 1.5 1.3 1.5 2.9 0 4Z"/><path d="M15.5 5V2.8M18 5.6V3.5"/>',constructor:'<path d="M4 21h16M5 4h14v3.5H5zM7.5 7.5v4M16.5 7.5v4M9.5 8.5v3.5h5V8.5"/><path d="M8 14h8l1.4 4.5H6.6L8 14Z"/><path d="M12 14v4.5"/>',assembler:'<circle cx="12" cy="4.6" r="2.1"/><path d="M12 6.8v6.2M12 13 7 16M12 13l5 3"/><circle cx="6.4" cy="17.2" r="1.7"/><circle cx="17.6" cy="17.2" r="1.7"/><path d="M3 21h18M8 21v-2.2M16 21v-2.2"/>',storage:'<path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9M8 5.2l8 4.6M16 5.2 8 9.8"/>',pole:'<path d="M12 21V7M6 9.5h12M8 13h8M4 21h16"/><path d="M6 9.5V6M12 9.5V4.5M18 9.5V6"/><circle cx="6" cy="5" r="1"/><circle cx="12" cy="3.6" r="1"/><circle cx="18" cy="5" r="1"/>',conveyor:'<rect x="2.5" y="9.5" width="19" height="7" rx="3.5"/><circle cx="6.5" cy="13" r="1.5"/><circle cx="17.5" cy="13" r="1.5"/><path d="M9 6.5h6M12 3.5v3M9.5 13h5M12.5 11l2 2-2 2"/>',demolish:'<path d="M4 7h16M9.5 7V4h5v3M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/><path d="m17 3 3 3M20 3l-3 3"/>'},$0={ore:'<path d="M12 3 20 8l-2 9-9 2-5-7 3-6 5-3Z" fill="var(--c)" stroke="rgba(255,255,255,.32)" stroke-width="1.2" stroke-linejoin="round"/><path d="m7 6 5 4 6-2M12 10l1 8" stroke="rgba(0,0,0,.3)" stroke-width="1.2" fill="none"/><path d="m10.5 5.5-1.8 4.3" stroke="rgba(255,255,255,.35)" stroke-width="1"/>',limestone:'<path d="M4 10 10 5l8 2 2 8-7 5-7-3-2-7Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2" stroke-linejoin="round"/><path d="m4 10 7 3 9-6M11 13l2 7M11 13l4-4" stroke="rgba(0,0,0,.24)" stroke-width="1.2" fill="none"/>',coal:'<path d="m5 16 1-7 5-4 6 2 3 7-4 6-7-1-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.32)" stroke-width="1.2" stroke-linejoin="round"/><path d="m7 11 4 3 6-2M11 14l1 5" stroke="rgba(255,255,255,.22)" stroke-width="1.2" fill="none"/>',ingot:'<path d="M5 14.5h13l2-5.5H7l-2 5.5Z" fill="var(--c)" stroke="rgba(255,255,255,.45)" stroke-width="1.2"/><path d="M5 14.5V18h13l2-3.5H5Z" fill="rgba(0,0,0,.28)"/><path d="M8 11.8h7" stroke="rgba(255,255,255,.45)" stroke-width="1.1"/>',plate:'<path d="m4 8.5 12-4.5 4 3L8 11.5l-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/><path d="m4 11.5 12-4.5 4 3-12 4.5-4-3Z" fill="rgba(0,0,0,.32)"/><path d="m4 14.5 12-4.5 4 3-12 4.5-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.34)" stroke-width="1.2"/>',rod:'<path d="M6.5 19 18 6.5" stroke="rgba(0,0,0,.4)" stroke-width="5.5" stroke-linecap="round"/><path d="M6 18.5 17.5 6" stroke="var(--c)" stroke-width="4.6" stroke-linecap="round"/><path d="M7 17.5 17.5 6.5" stroke="rgba(255,255,255,.45)" stroke-width="1.3" stroke-linecap="round"/><circle cx="18" cy="5.5" r="2.4" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1"/>',screw:'<circle cx="12" cy="12" r="8" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/><path d="M8 12a4 4 0 1 1 4 4M7.5 9.7h9M7.5 12h9M8.5 14.3h7" stroke="rgba(0,0,0,.45)" stroke-width="1.3" fill="none"/><circle cx="12" cy="12" r="1.2" fill="rgba(0,0,0,.45)"/>',wire:'<circle cx="8.5" cy="12" r="5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="3.2"/><circle cx="8.2" cy="12" r="5" fill="none" stroke="var(--c)" stroke-width="2.7"/><circle cx="14" cy="12" r="5" fill="none" stroke="var(--c)" stroke-width="2.4"/><circle cx="14" cy="12" r="5" fill="none" stroke="rgba(255,255,255,.38)" stroke-width="1.1"/><path d="m18 8.2 3-2.2M18 15.8l3 2.2" stroke="var(--c)" stroke-width="2.2" stroke-linecap="round"/>',block:'<path d="M4 8 12 4l8 4v8l-8 4-8-4V8Z" fill="var(--c)" stroke="rgba(255,255,255,.35)" stroke-width="1.2" stroke-linejoin="round"/><path d="m4 8 8 4 8-4M12 12v8" stroke="rgba(0,0,0,.3)" stroke-width="1.2" fill="none"/><path d="M8 6v4M16 6v4" stroke="rgba(255,255,255,.34)" stroke-width="1.2"/><circle cx="8" cy="8" r=".7" fill="rgba(0,0,0,.3)"/>',reinforced:'<path d="m3 8 11-4 7 4v7l-11 5-7-5V8Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2" stroke-linejoin="round"/><path d="m6 9 8-3 4 3v5l-8 3-4-3V9Z" fill="rgba(0,0,0,.16)" stroke="rgba(0,0,0,.4)" stroke-width="1.3"/><circle cx="8.2" cy="10" r="1" fill="#fff" opacity=".9"/><circle cx="14.8" cy="8.6" r="1" fill="#fff" opacity=".9"/><circle cx="14.8" cy="13.4" r="1" fill="#fff" opacity=".9"/><circle cx="8.2" cy="14" r="1" fill="#fff" opacity=".9"/>',rotor:'<path d="M12 2.5v4.5M12 17v4.5M2.5 12H7M17 12h4.5M5.2 5.2l3.2 3.2M15.6 15.6l3.2 3.2M18.8 5.2l-3.2 3.2M8.4 15.6l-3.2 3.2" stroke="var(--c)" stroke-width="3.2" stroke-linecap="round"/><circle cx="12" cy="12" r="4.4" fill="var(--c)" stroke="rgba(0,0,0,.4)" stroke-width="1.3"/><circle cx="12" cy="12" r="1.8" fill="rgba(0,0,0,.4)"/>',smart:'<path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z" fill="var(--c)" stroke="rgba(255,255,255,.55)" stroke-width="1.3"/><path d="M12 6 17 9v6l-5 3-5-3V9l5-3Z" fill="rgba(255,255,255,.2)" stroke="#b9e0ff" stroke-width="1.1"/><circle cx="12" cy="12" r="1.8" fill="#e5f5ff"/>',frame:'<rect x="4" y="4" width="16" height="16" rx="1.5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="4"/><rect x="4" y="4" width="16" height="16" rx="1.5" fill="none" stroke="var(--c)" stroke-width="3"/><path d="M4 9h16M4 15h16M9 4v16M15 4v16" stroke="var(--c)" stroke-width="1.2" opacity=".6"/><rect x="8.5" y="8.5" width="7" height="7" fill="rgba(0,0,0,.3)"/>'},Y0={iron_ore:"ore",copper_ore:"ore",limestone:"limestone",coal:"coal",iron_ingot:"ingot",copper_ingot:"ingot",concrete:"block",iron_plate:"plate",iron_rod:"rod",screw:"screw",wire:"wire",reinforced_plate:"reinforced",rotor:"rotor",smart_plating:"smart",modular_frame:"frame"};function ar(i){return`<svg viewBox="0 0 24 24" aria-hidden="true" style="--c:${ie[i]?.color||"#aaa"}">${$0[Y0[i]||"ore"]}</svg>`}function j0(i){return Object.entries(i).map(([t,e])=>`<span class="cost-chip" title="${e} ${ie[t].name}"><i class="cost-dot" style="--c:${ie[t].color}"></i>${e}</span>`).join("")}const K0={working:["PROCESSING","working"],no_power:["NO POWER","warn"],low_power:["GRID OVERLOAD","warn"],no_input:["WAITING FOR INPUT",""],wrong_input:["WRONG INGREDIENT","warn"],output_full:["OUTPUT FULL","warn"],blocked:["STALLED","warn"],idle:["IDLE",""],storage:["BUFFERING","powered"],online:["GRID ONLINE","powered"],hub:["ORBITAL LINK ONLINE","powered"],no_recipe:["NO RECIPE","warn"]},Z0={no_power:"NO POWER",low_power:"OVERLOAD",no_input:"NO INPUT",wrong_input:"WRONG ITEM",output_full:"OUTPUT FULL",blocked:"STALLED",working:"",idle:"",storage:"",online:""},J0={miner:3.5,smelter:4.95,constructor:3.7,assembler:4.2,storage:3.35,pole:6.45};function yo(i,t,e){return Math.max(t,Math.min(e,i))}function Q0(i){let t=0;for(const e in i)t+=i[e]||0;return t}const ic={iron_ore:"#7fdcff",copper_ore:"#ffa24d",limestone:"#ffe6a6",coal:"#ff8a3a"},tg=new Set(["no_power","low_power","wrong_input","output_full","blocked"]);class eg{constructor({game:t,audio:e}){this.game=t,this.audio=e,this.started=!1,this.joy={x:0,y:0,active:!1,pointerId:null,cx:0,cy:0,r:40},this.sheet=null,this.victoryOpen=!1,this.resetArmed=!1,this.resetTimer=null,this.buildUi=st("#build-ui"),this.toolDock=st("#tool-dock"),this.recipeRow=st("#recipe-row"),this.inspector=st("#inspector"),this.inspBody=st("#insp-body"),this.inspActions=st("#insp-actions"),this.strip=st("#resource-strip"),this.toasts=st("#toasts"),this.labelLayer=st("#world-labels"),this.selectedDevice=null,this.labelEls=new Map,this._ghostSig="",this._recipeKey="",this._bannerKey="",this._inspSig="",this._objKey="",this._powerKey="",this._worldText=new Map,this._stripPrev={},this._bumpTimers=new Map,this._v=new L,this._inspSig="",this._inspFlows=null}init(){this.game.ui=this,this.buildStrip(),this.buildToolDock(),this.bind(),this.refreshHud(!0),this.syncBuildUi(),this.updateWorldLabels();try{if(this.game.hasSave()){const t=st("#start-foot");t.textContent="SAVE DETECTED · CONTINUING YOUR FACTORY",t.classList.add("saved")}}catch{}window.addEventListener("resize",()=>this.onResize()),this.onResize()}onResize(){const t=st("#joystick");this.joy.r=Math.max(32,(t?.clientWidth||112)*.35)}bind(){st("#start-btn").addEventListener("click",()=>this.startGame()),st("#build-btn").addEventListener("click",()=>{this.audio.unlock(),this.audio.play("open"),this.game.enterBuild()}),st("#jump-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.jumpPlayer()}),st("#place-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.placeGhost()}),st("#rotate-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.rotateGhost()}),st("#build-exit-btn").addEventListener("click",()=>{this.audio.unlock(),this.game.enterExplore()}),st("#inventory-btn").addEventListener("click",()=>{this.audio.unlock(),this.audio.play("click"),this.openSheet("inventory")}),st("#menu-btn").addEventListener("click",()=>{this.audio.unlock(),this.audio.play("click"),this.openSheet("menu")});const t=st("#joystick"),e=st("#joy-knob"),n=r=>{if(r.pointerId!==this.joy.pointerId)return;let o=r.clientX-this.joy.cx,a=r.clientY-this.joy.cy;const c=Math.hypot(o,a);c>this.joy.r&&(o=o/c*this.joy.r,a=a/c*this.joy.r),e.style.transition="none",e.style.transform=`translate(${o}px, ${a}px)`,this.joy.x=o/this.joy.r,this.joy.y=-a/this.joy.r,r.preventDefault()},s=r=>{r.pointerId===this.joy.pointerId&&(this.joy.pointerId=null,this.joy.x=0,this.joy.y=0,this.joy.active=!1,t.classList.remove("active"),e.style.transition="transform .14s cubic-bezier(.2,.8,.2,1)",e.style.transform="translate(0px, 0px)")};t.addEventListener("pointerdown",r=>{if(!this.started||this.isBlocked()||this.joy.pointerId!==null)return;const o=t.getBoundingClientRect();this.joy.pointerId=r.pointerId,this.joy.cx=o.left+o.width/2,this.joy.cy=o.top+o.height/2,this.joy.r=Math.max(30,o.width*.35),this.joy.active=!0,t.classList.add("active");try{t.setPointerCapture(r.pointerId)}catch{}this.audio.unlock(),n(r),r.preventDefault()}),t.addEventListener("pointermove",n),t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("lostpointercapture",r=>{r.pointerId===this.joy.pointerId&&s(r)}),this.toolDock.addEventListener("click",r=>{const o=r.target.closest(".tool-card");o&&(this.audio.unlock(),this.audio.play("click"),this.game.selectTool(o.dataset.tool))}),this.recipeRow.addEventListener("click",r=>{const o=r.target.closest("[data-build-recipe]");o&&(this.audio.unlock(),this.game.setBuildRecipe(o.dataset.type,o.dataset.buildRecipe))}),this.inspector.addEventListener("click",r=>{const o=r.target.closest("[data-action]");if(!o)return;const a=this.selectedDevice,c=o.dataset.action;if(this.audio.unlock(),c==="close"){this.game.closeInspector();return}if(a){if(c==="link")this.audio.play("click"),this.game.beginLinkFrom(a);else if(c==="demolish")this.game.demolishDevice(a);else if(c==="recipe")this.game.setRecipe(a,o.dataset.recipe),this.refreshInspector(!0);else if(c==="feed"){const l=Number(o.dataset.amount)||1;this.game.feedMachine(a,o.dataset.item,l),this.refreshInspector(!0)}}}),document.querySelectorAll(".sheet-close").forEach(r=>r.addEventListener("click",()=>{this.audio.play("click"),this.closeSheet()}));for(const r of["inventory-modal","menu-modal"]){const o=st("#"+r);o.addEventListener("pointerdown",a=>{a.target===o&&this.closeSheet()})}st("#menu-resume").addEventListener("click",()=>{this.audio.play("click"),this.closeSheet()}),st("#menu-save").addEventListener("click",()=>{this.game.save(),this.audio.play("objective");const r=st("#menu-save-note");r.textContent="SAVED ✓",window.setTimeout(()=>{r.textContent="AUTOSAVE ON"},1500)}),st("#menu-sound").addEventListener("click",()=>{this.audio.unlock();const r=this.audio.toggleMute();st("#menu-sound-state").textContent=r?"OFF":"ON",r||this.audio.play("click")}),st("#menu-reset").addEventListener("click",()=>{if(!this.resetArmed){this.resetArmed=!0,st("#menu-reset").classList.add("armed"),st("#menu-reset-note").textContent="TAP AGAIN TO WIPE",this.audio.play("warn")||this.audio.play("error"),clearTimeout(this.resetTimer),this.resetTimer=window.setTimeout(()=>{this.resetArmed=!1,st("#menu-reset").classList.remove("armed"),st("#menu-reset-note").textContent="TAP TWICE"},4e3);return}clearTimeout(this.resetTimer),this.game.resetGame()}),st("#victory-continue").addEventListener("click",()=>{this.audio.play("click"),this.closeVictory()})}startGame(){if(this.started)return;this.audio.unlock(),this.audio.play("open"),this.started=!0,st("#app").classList.add("started");const e=st("#start-screen");e.classList.add("leaving"),window.setTimeout(()=>{e.style.display="none"},560),this.game.start(),this.audio.startAmbient?.(),this.onModeChange("explore"),this.refreshHud(!0),this.syncBuildUi(),this.updateWorldLabels();try{document.activeElement?.blur?.()}catch{}window.setTimeout(()=>{this.game.started&&(this.game.state.buildings.length===0?this.toast("WELCOME, PIONEER","Tap BUILD to place your first Miner on a glowing resource node.","info",4600):this.toast("WELCOME BACK, PIONEER","Your factory is running. Tap BUILD to expand it.","info",3600))},700)}onModeChange(t){const e=st("#app");e.classList.toggle("build-mode",t==="build"),e.classList.toggle("explore-mode",t!=="build"),st("#joy-label").textContent=t==="build"?"PAN":"MOVE",st("#hint-bar").textContent=t==="build"?"STICK PAN · DRAG ORBIT · R ROTATE · F PLACE · ESC EXIT":"WASD MOVE · DRAG LOOK · SPACE JUMP · B BUILD",this.joy.active&&(this.joy.x=0,this.joy.y=0,this.joy.active=!1,this.joy.pointerId=null,st("#joystick").classList.remove("active"),st("#joy-knob").style.transform="translate(0px,0px)"),this._ghostSig="",this._bannerKey="",this.syncBuildUi()}isBlocked(){return this.sheet!==null||this.victoryOpen}openSheet(t){this.closeVictory(!0),this.sheet=t;const e=st("#"+t+"-modal");e&&(st("#app").classList.add("sheet-open"),e.classList.add("open"),e.setAttribute("aria-hidden","false"),t==="inventory"&&this.renderInventory(),t==="menu"&&(st("#menu-sound-state").textContent=this.audio.muted?"OFF":"ON",this.resetArmed=!1,st("#menu-reset").classList.remove("armed"),st("#menu-reset-note").textContent="TAP TWICE",st("#menu-save-note").textContent="AUTOSAVE ON"),document.exitPointerLock?.())}closeSheet(){if(!this.sheet)return;const t=st("#"+this.sheet+"-modal");t&&(t.classList.remove("open"),t.setAttribute("aria-hidden","true")),this.sheet=null,st("#app").classList.remove("sheet-open"),clearTimeout(this.resetTimer),this.resetArmed=!1}handleEscape(){return this.victoryOpen?(this.closeVictory(),!0):this.sheet?(this.closeSheet(),!0):this.game.inspected?(this.game.closeInspector(),!0):!1}showVictory(t){this.closeSheet(),this.victoryOpen=!0,st("#victory-stats").innerHTML=`
      <div class="victory-stat"><b>${t.placed}</b><span>Machines</span></div>
      <div class="victory-stat"><b>${t.links}</b><span>Conveyors</span></div>
      <div class="victory-stat"><b>${t.produced}</b><span>Parts made</span></div>
      <div class="victory-stat"><b>${t.smart}</b><span>Smart Plating</span></div>`;const e=st("#victory-modal");e.classList.add("open"),e.setAttribute("aria-hidden","false"),st("#app").classList.add("modal-open"),this.audio.play("delivery"),window.setTimeout(()=>{try{st("#victory-continue").focus({preventScroll:!0})}catch{}},80)}closeVictory(t=!1){if(!this.victoryOpen)return;this.victoryOpen=!1;const e=st("#victory-modal");e.classList.remove("open"),e.setAttribute("aria-hidden","true"),st("#app").classList.remove("modal-open")}celebrate(){const t=st("#app");t.classList.remove("celebrate"),t.offsetWidth,t.classList.add("celebrate"),window.setTimeout(()=>t.classList.remove("celebrate"),2400),this.spawnSparks(34)}spawnSparks(t=24){const e=["#ffb05e","#ff7a1a","#65dcff","#7bf29a","#fff2d6","#ffc857"];for(let n=0;n<t;n++){const s=document.createElement("i");s.className="fx-spark";const r=50+(Math.random()-.5)*46;s.style.setProperty("--x",`${r}vw`),s.style.setProperty("--y",`${4+Math.random()*16}vh`),s.style.setProperty("--dx",`${(Math.random()-.5)*180}px`),s.style.setProperty("--dy",`${180+Math.random()*380}px`),s.style.setProperty("--d",`${1.5+Math.random()*1.4}s`),s.style.setProperty("--c",e[n%e.length]),s.style.animationDelay=`${Math.random()*.4}s`,app.appendChild(s),window.setTimeout(()=>s.remove(),3400)}}toast(t,e="",n="info",s=2600){if(!this.toasts)return;for(;this.toasts.children.length>=4;)this.toasts.firstElementChild.remove();const r=document.createElement("div");r.className=`toast ${n}`,r.innerHTML='<span class="toast-mark"></span><div class="toast-body"><div class="toast-title"></div><div class="toast-text"></div></div>',r.querySelector(".toast-title").textContent=t;const o=r.querySelector(".toast-text");e?o.textContent=e:o.remove(),this.toasts.appendChild(r),window.setTimeout(()=>{r.classList.add("out"),window.setTimeout(()=>r.remove(),320)},s)}renderInventory(){const t=this.game,e=t.state,n=st("#inv-grid");n.innerHTML=Object.keys(ie).map(u=>{const h=t.count(u);return`<div class="inv-item ${h===0?"zero":""}" title="${ie[u].desc}">
        ${ar(u)}
        <div><b>${ie[u].name}</b><small>${ie[u].desc}</small></div>
        <strong>${h}</strong>
      </div>`}).join("");const s=Object.values(e.stats.produced).reduce((u,h)=>u+h,0),r=Object.values(e.hubDelivered).reduce((u,h)=>u+h,0),o=t.power?.draw||0,a=t.power?.capacity||120;st("#inv-stats").innerHTML=`
      <div class="stat-box"><b>${e.buildings.length}</b><span>Machines built</span></div>
      <div class="stat-box"><b>${e.belts.length}</b><span>Conveyor links</span></div>
      <div class="stat-box"><b>${o}<small style="font-size:13px;color:var(--muted)"> / ${a} MW</small></b><span>Power grid draw</span></div>
      <div class="stat-box"><b>${s}</b><span>Parts produced</span></div>
      <div class="stat-box"><b>${r}</b><span>Items shipped to HUB</span></div>
      <div class="stat-box"><b>${e.stats.link||e.stats.links||0}</b><span>Conveyors installed</span></div>`;const c=st("#inv-hub"),l=Object.entries(e.hubDelivered).filter(([,u])=>u>0);c.innerHTML=l.length?l.map(([u,h])=>`<span class="res-chip" style="--c:${ie[u].color}">${ar(u)}${ie[u].name} <b>×${h}</b></span>`).join(""):"<span>No shipments yet. Link a machine to the HUB input dock to ship its output into orbit.</span>"}buildStrip(){this.strip.innerHTML=nc.map(t=>`
      <div class="res-chip" data-item="${t}" title="${ie[t].name}">
        ${ar(t)}<span class="res-name">${ie[t].name}</span><span class="res-count">0</span>
      </div>`).join("")}buildToolDock(){const t={name:"DEMOLISH",short:"DEMOLISH",desc:"Recycle a machine, belt or pole for a full material refund.",cost:{}};this.toolDock.innerHTML=M0.map(e=>{const n=Wt[e]||t;let s;return e==="demolish"?s='<span class="free">REFUND</span>':s=j0(n.cost),`<button class="tool-card" type="button" data-tool="${e}" aria-label="${n.name}" title="${n.desc}">
        <svg class="tool-ico" viewBox="0 0 24 24" aria-hidden="true">${q0[e]}</svg>
        <span class="tool-name">${e==="constructor"?"CONSTR":e==="conveyor"?"BELT":e==="demolish"?"DEMOLISH":n.short}</span>
        <span class="tool-cost">${s}</span>
      </button>`}).join("")}syncRecipeRow(t){const e=this.game.state;let n=t,s="";const r=(o,a,c)=>(n+=":"+c,'<span class="recipe-label">RECIPE</span>'+a.map(l=>`<button class="recipe-pill ${l.id===c?"active":""}" type="button" data-build-recipe="${l.id}" data-type="${o}">${l.name} <small>${l.blurb}</small></button>`).join(""));if(t==="constructor"?s=r("constructor",fr,e.recipeSel.constructor):t==="assembler"?s=r("assembler",pr,e.recipeSel.assembler):t==="smelter"&&(s='<span class="recipe-auto"><b>AUTO RECIPE</b> Iron Ore → Iron Ingot · Copper Ore → Copper Ingot · Limestone → Concrete</span>'),n!==this._recipeKey){this._recipeKey=n,this.recipeRow.innerHTML=s;const o=this.recipeRow.scrollLeft;this.recipeRow.classList.toggle("hidden",!s);const a=this.recipeRow.querySelector(".recipe-pill.active");if(a&&this.game.mode==="build"){const c=a.getBoundingClientRect(),l=this.recipeRow.getBoundingClientRect();(c.left<l.left+8||c.right>l.right-8)&&a.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})}this.recipeRow.scrollLeft=o}}syncBuildUi(){if(!this.game)return;const t=this.game,e=t.state,n=st("#app"),s=e.tool||"miner";n.dataset.tool=s;for(const f of this.toolDock.querySelectorAll(".tool-card")){const g=f.dataset.tool;f.classList.toggle("selected",t.mode==="build"&&g===s);const _=g==="demolish"||g==="conveyor"||t.canAfford(Wt[g].cost);f.classList.toggle("unaffordable",!_)}if(t.mode==="build"){if(this._shownTool!==s){this._shownTool=s;const f=this.toolDock.querySelector(".tool-card.selected");if(f){const g=this.toolDock.getBoundingClientRect(),_=f.getBoundingClientRect();if(_.left<g.left+8||_.right>g.right-8){const m=this.toolDock.scrollLeft+(_.left-g.left)-(g.width-_.width)/2;this.toolDock.scrollTo({left:Math.max(0,m),behavior:"smooth"})}}}}else this._shownTool=null;t.mode==="build"&&this.syncRecipeRow(s);const r=s!=="conveyor"&&s!=="demolish";st("#build-actions").classList.toggle("only-exit",!r);const a=Wt[s];let c="BUILD MODE",l=a?.name||"",u=a?.desc||"";if(s==="conveyor")if(c="CONVEYOR BELT · 2 IRON PLATES / LINK",t.linkSource){const f=t.linkSource;l=`LINK FROM ${Wt[f.type].short}`,u=`Tap the destination for ${t.outputTypesFor(f).slice(0,3).map(g=>ie[g].name).join(" / ")} — or tap HUB to ship. Tap ${Wt[f.type].short} again to cancel.`}else l="SELECT A SOURCE MACHINE",u="Tap the machine that produces the item you want to move. Then tap the destination.";else s==="demolish"&&(c="DEMOLISH TOOL",l="RECYCLE STRUCTURES",u="Tap a machine, conveyor or pole to remove it. Full material refund. The HUB is locked.");const h=`${s}|${c}|${l}|${u}`;h!==this._bannerKey&&(this._bannerKey=h,st("#build-tag").textContent=c,st("#build-title").textContent=l,st("#build-hint").textContent=u),t.mode==="build"&&r?this.syncGhostFeedback():st("#reticle-reason").classList.remove("show");const d=st("#build-btn");t.started&&d.classList.toggle("pulse",e.buildings.length===0)}syncGhostFeedback(){const e=this.game.ghostPlan,n=st("#build-reticle"),s=st("#reticle-reason"),r=st("#place-btn");if(!e){n.className="",s.classList.remove("show"),r.classList.remove("invalid");return}n.className=e.valid?"valid":"invalid",r.classList.toggle("invalid",!e.valid),!e.valid&&e.reason?(s.textContent!==e.reason&&(s.textContent=e.reason),s.classList.add("show")):s.classList.remove("show");const o=Wt[e.type],a=st("#build-hint"),c=e.valid?o.desc:e.reason;a.textContent!==c&&(a.textContent=c)}onGhostUpdate(t){if(!t){this._ghostSig!==""&&(this._ghostSig="",this.syncGhostFeedback());return}const e=`${t.type}|${t.valid}|${t.reason}`;e!==this._ghostSig&&(this._ghostSig=e,this.syncGhostFeedback())}pulseGhostButton(t){const n=st(t==="rotate"?"#rotate-btn":"#place-btn");n&&(n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump"))}shakePlaceButton(){const t=st("#place-btn");t&&(t.classList.remove("shake"),t.offsetWidth,t.classList.add("shake"))}pulseBuild(){const t=st("#build-btn");t&&(t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump"))}refreshHud(t=!1){const e=this.game;if(!e.state)return;if(this.refreshStrip(t),this.refreshObjective(),this.refreshPower(),e.state.tool)for(const r of this.toolDock.querySelectorAll(".tool-card")){const o=r.dataset.tool,a=o==="demolish"||o==="conveyor"||e.canAfford(Wt[o].cost);r.classList.toggle("unaffordable",!a),r.classList.toggle("selected",e.mode==="build"&&o===e.state.tool)}const n=st("#build-btn");n&&e.started&&n.classList.toggle("pulse",e.state.buildings.length===0);const s=st("#inventory-btn");s&&s.classList.toggle("bump",!1)}refreshStrip(t=!1){const e=this.game;for(const n of this.strip.querySelectorAll(".res-chip")){const s=n.dataset.item,r=e.count(s),o=n.querySelector(".res-count");o.textContent!==String(r)&&(o.textContent=r),n.classList.toggle("zero",r===0),!t&&this._stripPrev[s]!==void 0&&this._stripPrev[s]!==r&&this.bumpChip(s),this._stripPrev[s]=r}}bumpChip(t){const e=this.strip.querySelector(`.res-chip[data-item="${t}"]`);e&&(e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump"),clearTimeout(this._bumpTimers.get(t)),this._bumpTimers.set(t,window.setTimeout(()=>e.classList.remove("bump"),420)))}pulseResource(t){if(!nc.includes(t))return;const e=this.strip.querySelector(`.res-chip[data-item="${t}"]`);if(!e)return;const n=this.game.count(t),s=e.querySelector(".res-count");s.textContent!==String(n)&&(s.textContent=n),e.classList.toggle("zero",n===0),this._stripPrev[t]=n,this.bumpChip(t)}refreshObjective(){const t=this.game,e=t.state,n=st("#obj-step"),s=st("#obj-tag"),r=st("#obj-title"),o=st("#obj-desc"),a=st("#obj-bar-fill"),c=st("#obj-count");let l,u,h,d,f,g,_;if(e.freeplay||e.stage>=Ge.length)l="freeplay",u="FREE PLAY MODE",h="PHASE I DONE",d="FACTORY ONLINE",f="Orbital shipment launched. Keep expanding your factory — build, link and optimize at your own pace.",g="DONE",_=100;else{const m=Ge[e.stage],p=m.progress(e);l=`s${e.stage}:${Math.min(p,m.target)}:${m.target}`,u=`OBJECTIVE ${e.stage+1}/${Ge.length}`,h=e.stage===Ge.length-1?"FINAL STEP":`PHASE I · ${e.stage+1}/${Ge.length}`,d=m.title,f=m.desc,g=`${Math.min(p,m.target)} / ${m.target}`,_=Math.round(yo(p/m.target,0,1)*100)}l!==this._objKey&&(this._objKey=l,n.textContent=u,s.textContent=h,r.textContent=d,o.textContent=f,c.textContent=g,a.style.width=_+"%")}flashObjective(){const t=st("#objective-card");t&&(t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash"))}refreshPower(){const t=this.game,e=t.power;if(!e)return;const n=st("#power-chip"),s=st("#power-text"),r=Math.round(e.draw),o=Math.round(e.requested||e.draw),a=e.capacity;let c=`${r}:${o}:${a}:${e.overloaded}:${e.consumers.filter(u=>!u._powerSource).length}`;if(c===this._powerKey)return;this._powerKey=c;const l=e.consumers.filter(u=>!u._powerSource).length;s.textContent=e.overloaded?`OVERLOAD ${o} / ${a} MW`:`${r} / ${a} MW`,n.classList.toggle("low",e.overloaded||o>a),n.classList.toggle("unpowered",!e.overloaded&&l>0),n.title=`Power grid: ${r} MW used of ${a} MW · ${l?l+" machine(s) out of range — place Power Poles":"All machines connected"}`}openInspector(t){t&&(this.selectedDevice=t,this._inspSig="",this._inspFlows=null,st("#app").classList.add("inspector-open"),this.refreshInspector(!0))}closeInspector(){this.selectedDevice=null,this._inspSig="",this._inspFlows=null,st("#app").classList.remove("inspector-open"),this.inspBody&&(this.inspBody.innerHTML=""),this.inspActions&&(this.inspActions.innerHTML="")}_bufferRow(t,e,n=!1){const s=this.game;let r="";if(n){const o=s.count(t)<=0?" disabled":"";r=`<button class="feed-btn" type="button" data-action="feed" data-item="${t}" data-amount="1"${o}>+1</button><button class="feed-btn more" type="button" data-action="feed" data-item="${t}" data-amount="5"${o}>+5</button>`}return`<div class="buffer-row" data-buffer-item="${t}">${ar(t)}<span class="buffer-name">${ie[t].name}</span><span class="buffer-count">${e}</span>${r}</div>`}_inspSignature(t){const e=this.game,n=e.state;let s=`${t.id}|${t.type}`;return(t.type==="constructor"||t.type==="assembler")&&(s+=`|${t.recipeId||""}`),t.type==="storage"&&(s+=`|${Object.keys(t.output||{}).filter(r=>t.output[r]>0).sort().join(",")}`),t.type==="hub"&&(s+=`|${Object.keys(n.hubDelivered).filter(r=>n.hubDelivered[r]>0).sort().join(",")}|${n.freeplay?1:0}`),s}_buildInspectorBody(t){const e=this.game,n=e.state,s=t.type;if(s==="hub"){const c=n.hubDelivered.smart_plating||0,l=Object.entries(n.hubDelivered).filter(([,u])=>u>0).map(([u,h])=>this._bufferRow(u,h)).join("");return`
        <div class="insp-section-title">PHASE I SHIPMENT</div>
        <div class="ship-target"><span data-ship-count>${c}</span><small> Smart Plating shipped</small></div>
        <div class="insp-progress" data-ship-prog><i style="width:${Math.min(100,c/Ge[Ge.length-1].target*100)}%"></i></div>
        <div class="insp-note" data-ship-note></div>
        <div class="insp-section-title">HUB DELIVERIES</div>
        <div data-buffer-group="hub">${l||'<div class="buffer-empty">No shipments yet. Link a producing machine to the HUB input dock on its south side.</div>'}</div>
        <div class="insp-section-title">ORBITAL GRID</div>
        <div class="insp-note"><b>120 MW</b> capacity · <b>17 m</b> power reach. Power Poles extend the grid by 13 m each and chain together.</div>
        <div class="insp-section-title">CONVEYOR FLOWS</div>
        <div class="insp-flows" data-flows></div>`}if(s==="pole")return`
        <div class="insp-section-title">GRID RELAY</div>
        <div class="insp-note" data-pole-note></div>
        <div class="insp-section-title">GRID STATUS</div>
        <div class="insp-note" data-pole-grid></div>`;let r="",o=null;if(s==="constructor"||s==="assembler"?(o=Xe(s,t.recipeId)||(s==="constructor"?fr[0]:pr[0]),r+='<div class="insp-section-title">RECIPE</div><div class="recipe-chips">'+(s==="constructor"?fr:pr).map(l=>`<button class="recipe-chip ${l.id===t.recipeId?"active":""}" type="button" data-action="recipe" data-recipe="${l.id}">${l.name}<small>${l.blurb||""}</small></button>`).join("")+"</div>"):s==="smelter"&&(r+=`<div class="insp-section-title">AUTO RECIPE</div>
        <div class="insp-note" style="margin-top:0">Accepts any raw ore and smelts it automatically:<br><b>Iron Ore → Iron Ingot · Copper Ore → Copper Ingot · Limestone → Concrete</b></div>`),s==="miner"){const c=e.nodeById(t.nodeId);r+=`<div class="insp-section-title">EXTRACTION</div>
        <div class="insp-note" style="margin-top:0">${c?`Mining <b>${ie[c.type].name}</b> from a <b>${c.purity}</b> node. One ore every 1.9 s at 5 MW.`:"No resource node assigned. Recycle the Miner and place it on a glowing resource node."}</div>`}let a=[];if(s==="smelter"?a=["iron_ore","copper_ore","limestone"]:o&&(a=Object.keys(o.in)),a.length&&(r+='<div class="insp-section-title">INPUT BUFFER</div><div data-buffer-group="inputs">'+a.map(c=>this._bufferRow(c,t.inputs[c]||0,!0)).join("")+`</div><div class="insp-note">Tap +1 / +5 to load from your pack. Buffer limit ${Er} items.</div>`),s==="storage"){const c=Object.keys(t.output||{}).filter(l=>(t.output[l]||0)>0&&ie[l]);r+='<div class="insp-section-title">STORED ITEMS</div><div data-buffer-group="storage">'+(c.length?c.map(l=>this._bufferRow(l,t.output[l])).join(""):'<div class="buffer-empty">Empty. Link a conveyor into STORAGE to buffer items, or use it as a pass-through.</div>')+`</div><div class="insp-note">Pass-through buffer · capacity ${ga} items. Works without power.</div>`}else{let c=[];if(s==="miner"){const l=e.nodeById(t.nodeId);c=l?[l.type]:[]}else s==="smelter"?c=En.map(l=>Object.keys(l.out)[0]):o&&(c=Object.keys(o.out));r+='<div class="insp-section-title">OUTPUT BUFFER</div><div data-buffer-group="outputs">'+(c.length?c.map(l=>this._bufferRow(l,t.output[l]||0)).join(""):'<div class="buffer-empty">No output item.</div>')+"</div>"}return s!=="storage"&&(r+=`<div class="insp-section-title">PRODUCTION</div>
        <div class="insp-progress" data-prog><i></i></div>
        <div class="insp-note" data-note="prog"></div>`),r+='<div class="insp-section-title">CONVEYOR FLOWS</div><div class="insp-flows" data-flows></div>',r}_buildInspectorActions(t){if(t.id==="hub")return"";const e=Wt[t.type];let n="";return e?.output&&(n+='<button class="insp-btn primary" type="button" data-action="link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 14.5 14.5 9.5"/><path d="M7.5 10.5 5 13a3.5 3.5 0 0 0 5 5l2.5-2.5"/><path d="M16.5 13.5 19 11a3.5 3.5 0 0 0-5-5l-2.5 2.5"/></svg>LINK OUTPUT</button>'),n+='<button class="insp-btn danger" type="button" data-action="demolish"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9.5 7V4h5v3M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/></svg>RECYCLE</button>',n}refreshInspector(t=!1){const e=this.selectedDevice;if(!e)return;const n=this.game,s=n.state;if(e.id!=="hub"&&n.machineById(e.id)!==e){this.closeInspector();return}const r=this._inspSignature(e);if(t||r!==this._inspSig){this._inspSig=r;const _={hub:"ORBITAL INFRASTRUCTURE",pole:"POWER GRID",storage:"LOGISTICS"};st("#insp-kicker").textContent=_[e.type]||"PRODUCTION STRUCTURE",st("#insp-title").textContent=e.type==="hub"?"HUB ELEVATOR":Wt[e.type].name;const m=t?0:this.inspBody.scrollTop;this.inspBody.innerHTML=this._buildInspectorBody(e),this.inspActions.innerHTML=this._buildInspectorActions(e),this.inspBody.scrollTop=m,this._inspFlows=null}const o=K0[e.status]||["IDLE",""],a=st("#insp-status-dot");a.className=o[1]||"";const c=st("#insp-status");c.textContent!==o[0]&&(c.textContent=o[0]);const l=n.power||{draw:0,capacity:120,consumers:[]};let u;e.type==="hub"?u=`GRID ${Math.round(l.draw)} / ${l.capacity} MW`:e.type==="storage"?u="NO POWER NEEDED":e.type==="pole"?u=e.powered?"RELAY ONLINE":"OUT OF RANGE":u=e.powered?`${e.power} MW`:`OFFLINE · ${e.power} MW`;const h=st("#insp-power");h.textContent!==u&&(h.textContent=u);const d=Q0(e.inputs||{});if(this.inspBody.querySelectorAll('[data-buffer-group="inputs"] [data-buffer-item]').forEach(_=>{const m=_.dataset.bufferItem,p=e.inputs[m]||0,y=_.querySelector(".buffer-count");y.textContent!==String(p)&&(y.textContent=p);const M=p>=Na||d>=Er,x=n.count(m)>0;_.querySelectorAll(".feed-btn").forEach(T=>{T.disabled=M||!x})}),this.inspBody.querySelectorAll('[data-buffer-group="outputs"] [data-buffer-item]').forEach(_=>{const m=e.output[_.dataset.bufferItem]||0,p=_.querySelector(".buffer-count");p.textContent!==String(m)&&(p.textContent=m)}),this.inspBody.querySelectorAll('[data-buffer-group="storage"] [data-buffer-item]').forEach(_=>{const m=e.output[_.dataset.bufferItem]||0,p=_.querySelector(".buffer-count");p.textContent!==String(m)&&(p.textContent=m)}),this.inspBody.querySelectorAll('[data-buffer-group="hub"] [data-buffer-item]').forEach(_=>{const m=s.hubDelivered[_.dataset.bufferItem]||0,p=_.querySelector(".buffer-count");p.textContent!==String(m)&&(p.textContent=m)}),e.type==="hub"){const _=Ge[Ge.length-1].target,m=s.hubDelivered.smart_plating||0,p=this.inspBody.querySelector("[data-ship-count]");p&&(p.textContent=m);const y=this.inspBody.querySelector("[data-ship-prog] i");y&&(y.style.width=`${Math.min(100,m/_*100)}%`);const M=this.inspBody.querySelector("[data-ship-note]");if(M){const x=Math.max(0,_-m);let T;s.freeplay?T="Phase I complete. Keep shipping parts to orbit — the elevator is running at full strength.":x>0?T=`Link an output machine to the HUB input dock on its south side. ${x} more Smart Plating needed to complete Phase I.`:T="Smart Plating received. Orbital insertion in progress…",M.textContent!==T&&(M.textContent=T)}}if(e.type==="pole"){const _=this.inspBody.querySelector("[data-pole-note]");if(_){const p=e.powered?"ONLINE — extending the HUB power grid by 13 m. Chain poles within 13 m of each other.":"OFFLINE — move within 13 m of a powered pole or 17 m of the HUB to join the grid.";_.textContent!==p&&(_.textContent=p)}const m=this.inspBody.querySelector("[data-pole-grid]");if(m){const p=l.consumers.filter(M=>M._powerSource).length,y=`${Math.round(l.draw)} / ${l.capacity} MW drawn · ${p} / ${l.consumers.length} machines connected.`;m.textContent!==y&&(m.textContent=y)}}const f=this.inspBody.querySelector("[data-prog]");if(f){const _=f.querySelector("i"),m=this.inspBody.querySelector('[data-note="prog"]');let p=0,y="";if(e.type==="miner"){const M=n.nodeById(e.nodeId);p=yo((e.progress||0)/1.9,0,1),e.status==="no_power"||e.status==="low_power"?y="No power — stay within 17 m of the HUB or place a powered Power Pole nearby.":e.status==="output_full"?y="Output buffer full — connect a conveyor to keep the Miner running.":M?y=`Mining ${ie[M.type].name} · ${M.purity} node · next ore in ${Math.max(0,1.9-(e.progress||0)).toFixed(1)} s`:y="No resource node assigned. Recycle the Miner and place it on a glowing resource node."}else{let M=null;if(e.type==="smelter"?M=e.crafting?Xe("smelter",e.recipeId):Bc(e)||En[0]:M=Xe(e.type,e.recipeId),M){p=e.crafting?yo((e.progress||0)/M.time,0,1):0;const x=Object.entries(M.in).map(([A,R])=>`${R} ${ie[A]?.name||A}`).join(" + "),T=Object.entries(M.out).map(([A,R])=>`${R} ${ie[A]?.name||A}`).join(" + ");e.status==="no_power"||e.status==="low_power"?y="No power — connect within 17 m of the HUB or 13 m of a powered Power Pole.":e.status==="output_full"?y="Output buffer full — link a conveyor or clear space in the output buffer.":e.crafting?y=`${M.name}: ${x} → ${T} · ${Math.round(p*100)}%`:e.status==="wrong_input"?y=e.type==="smelter"?"Holding ore that cannot be smelted right now — check the input buffer.":`${M.name} needs ${x}. Feed it by hand below or link a conveyor.`:y=e.type==="smelter"?"Auto-smelts Iron Ore, Copper Ore or Limestone. Feed the input buffer or link a conveyor.":`${M.name} needs ${x} → ${T}. Feed it by hand below or link a conveyor.`}}_&&(_.style.width=`${(p*100).toFixed(1)}%`),m&&m.textContent!==y&&(m.textContent=y)}const g=this.inspBody.querySelector("[data-flows]");if(g){const _=n.state.belts.filter(y=>y.sourceId===e.id),m=n.state.belts.filter(y=>y.targetId===e.id);let p="";for(const y of _){const M=n.machineById(y.targetId);p+=`<span><b>OUT →</b> ${M?M.id==="hub"?"HUB":Wt[M.type].short:"—"}${y.items.length?` · ${y.items.length} on belt`:""}</span>`}for(const y of m){const M=n.machineById(y.sourceId);p+=`<span><b>IN ←</b> ${M?Wt[M.type].short:"—"}${y.items.length?` · ${y.items.length} on belt`:""}</span>`}p||(p="<span>No conveyor links yet.</span>"),p!==this._inspFlows&&(this._inspFlows=p,g.innerHTML=p)}}_ensureLabel(t,e){let n=this.labelEls.get(t);return n||(n=document.createElement("div"),n.className=`world-label ${e}`,n.innerHTML='<span class="wl-pill"><i class="wl-dot"></i><span class="wl-name"></span><span class="wl-sub"></span><span class="wl-status"></span></span>',n.style.display="none",n._sig="",this.labelLayer.appendChild(n),this.labelEls.set(t,n)),n}_setLabelText(t,e,n,s,r){const o=`${e}|${n}|${s}|${r||""}`;if(t._sig===o)return;t._sig=o,t.querySelector(".wl-name").textContent=e;const a=t.querySelector(".wl-sub");a.textContent=n||"",a.style.display=n?"":"none";const c=t.querySelector(".wl-status");c.textContent=s||"",c.style.display=s?"":"none",r&&t.style.setProperty("--c",r)}_placeLabel(t,e,n,s,r,o){const a=this.camera;if(!a){t.style.display="none";return}const c=e-a.position.x,l=n-a.position.y,u=s-a.position.z;if(c*c+l*l+u*u>3025){t.style.display="none";return}const h=this._v;if(h.set(e,n,s),h.project(a),h.z<-1||h.z>1||h.x<-1.15||h.x>1.15||h.y<-1.15||h.y>1.15){t.style.display="none";return}const d=(h.x*.5+.5)*r,f=(-h.y*.5+.5)*o;t.style.transform=`translate3d(${d.toFixed(1)}px, ${f.toFixed(1)}px, 0) translate(-50%, -100%)`,t.style.display!=="inline-flex"&&(t.style.display="inline-flex")}updateWorldLabels(){const t=this.game;if(!this.labelLayer)return;if(!(t.started&&this.camera&&!this.sheet&&!this.victoryOpen)){for(const a of this.labelEls.values())a.style.display!=="none"&&(a.style.display="none");return}const n=window.innerWidth,s=window.innerHeight,r=new Set,o=t.mode==="build"&&t.ghostPlan?.node?t.ghostPlan.node.id:null;for(const a of t.world.nodes){const c=`node:${a.id}`;r.add(c);const l=this._ensureLabel(c,"node");if(t.nodeOccupied(a)){l.style.display!=="none"&&(l.style.display="none");continue}const u=ie[a.type];u&&(this._setLabelText(l,u.name.toUpperCase(),(a.purity||"").toUpperCase(),"",ic[a.type]||u.color),l.classList.toggle("target",a.id===o),this._placeLabel(l,a.x,a.y+3.45,a.z,n,s))}for(const a of t.state.buildings){const c=`b:${a.id}`;r.add(c);const l=this._ensureLabel(c,"bld"),u=Wt[a.type];if(!u)continue;const h=Z0[a.status]||"";l.classList.toggle("warn",tg.has(a.status)),l.classList.toggle("idle",a.status==="idle"||a.status==="no_input"||a.status==="storage");let d="#ffb05e",f=u.short;if(a.type==="miner"){const _=t.nodeById(a.nodeId);_&&(d=ic[_.type]||"#7fdcff",f=`MINER · ${ie[_.type]?.short||""}`)}this._setLabelText(l,f,"",h,d);const g=J0[a.type]||3.6;this._placeLabel(l,a.x,a.y+g,a.z,n,s)}{const c=this._ensureLabel("hub","bld hubdeliver");t.mode==="build"&&t.state.tool==="conveyor"?(r.add("hub"),this._setLabelText(c,"HUB","DELIVERY DOCK","","#7bf29a"),c.classList.toggle("target",!!t.linkSource),this._placeLabel(c,t.hub.x,t.hub.y+6.6,t.hub.z,n,s)):c.style.display!=="none"&&(c.style.display="none")}for(const[a,c]of[...this.labelEls])!r.has(a)&&a!=="hub"&&(c.remove(),this.labelEls.delete(a))}}class ng{constructor(){this.ctx=null,this.master=null,this.ambientGain=null,this.muted=!1;try{this.muted=localStorage.getItem("satisfy-muted")==="1"}catch{}this.ambientStarted=!1}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.42,this.master.connect(this.ctx.destination),this.startAmbient()}catch{this.ctx=null}}startAmbient(){if(!this.ctx||this.ambientStarted)return;this.ambientStarted=!0;const t=this.ctx,e=t.createGain();e.gain.value=0,e.connect(this.master),e.gain.linearRampToValueAtTime(.55,t.currentTime+3),this.ambientGain=e;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=420,n.Q.value=.6,n.connect(e),[55,82.4,110,164.8].forEach((f,g)=>{const _=t.createOscillator();_.type=g%2?"triangle":"sine",_.frequency.value=f;const m=t.createGain();m.gain.value=[.11,.07,.055,.03][g];const p=t.createOscillator();p.frequency.value=.05+g*.023;const y=t.createGain();y.gain.value=m.gain.value*.55,p.connect(y),y.connect(m.gain),_.connect(m),m.connect(n),_.start(),p.start()});const r=t.sampleRate*4,o=t.createBuffer(1,r,t.sampleRate),a=o.getChannelData(0);for(let f=0;f<r;f++)a[f]=Math.random()*2-1;const c=t.createBufferSource();c.buffer=o,c.loop=!0;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=520,l.Q.value=.7;const u=t.createGain();u.gain.value=.035,c.connect(l),l.connect(u),u.connect(e),c.start();const h=[329.6,392,493.9,659.3,587.3,493.9,392,293.7];let d=0;this.motif=setInterval(()=>{if(this.muted||!this.ctx||this.ctx.state!=="running")return;if(Math.random()<.35){d++;return}const f=h[d%h.length];d++;const g=t.createOscillator();g.type="sine",g.frequency.value=f;const _=t.createGain();_.gain.value=0;const m=t.currentTime;_.gain.linearRampToValueAtTime(.028,m+.25),_.gain.exponentialRampToValueAtTime(1e-4,m+2.2),g.connect(_),_.connect(this.ambientGain),g.start(m),g.stop(m+2.4)},2400)}setMuted(t){this.muted=!!t;try{localStorage.setItem("satisfy-muted",this.muted?"1":"0")}catch{}this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.linearRampToValueAtTime(this.muted?0:.42,this.ctx.currentTime+.15))}toggleMute(){return this.setMuted(!this.muted),this.muted}tone(t,e,{type:n="sine",gain:s=.12,delay:r=0,freqEnd:o=null,attack:a=.008}={}){if(!this.ctx||this.muted)return;const c=this.ctx,l=c.currentTime+r,u=c.createOscillator();u.type=n,u.frequency.setValueAtTime(t,l),o&&u.frequency.exponentialRampToValueAtTime(Math.max(20,o),l+e);const h=c.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(s,l+a),h.gain.exponentialRampToValueAtTime(1e-4,l+e),u.connect(h),h.connect(this.master),u.start(l),u.stop(l+e+.03)}noiseBurst(t,{gain:e=.12,delay:n=0,freq:s=900,q:r=.8,type:o="bandpass"}={}){if(!this.ctx||this.muted)return;const a=this.ctx,c=a.currentTime+n,l=Math.max(.05,t)*a.sampleRate,u=a.createBuffer(1,Math.ceil(l),a.sampleRate),h=u.getChannelData(0);for(let _=0;_<l;_++)h[_]=(Math.random()*2-1)*(1-_/l);const d=a.createBufferSource();d.buffer=u;const f=a.createBiquadFilter();f.type=o,f.frequency.value=s,f.Q.value=r;const g=a.createGain();g.gain.value=e,d.connect(f),f.connect(g),g.connect(this.master),d.start(c)}play(t){if(!(!this.ctx||this.muted))switch(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),t){case"click":this.tone(620,.05,{type:"triangle",gain:.07,freqEnd:760});break;case"select":this.tone(440,.07,{type:"triangle",gain:.08,freqEnd:660});break;case"open":this.tone(300,.1,{type:"triangle",gain:.09,freqEnd:480}),this.tone(600,.12,{type:"sine",gain:.06,delay:.06,freqEnd:900});break;case"close":this.tone(480,.1,{type:"triangle",gain:.08,freqEnd:260});break;case"rotate":this.tone(330,.045,{type:"square",gain:.045,freqEnd:240});break;case"place":this.tone(96,.22,{type:"sine",gain:.32,freqEnd:46}),this.noiseBurst(.16,{gain:.14,freq:700,q:.6}),this.tone(740,.1,{type:"triangle",gain:.07,delay:.04,freqEnd:1080}),this.tone(1110,.14,{type:"sine",gain:.045,delay:.1});break;case"belt":for(let e=0;e<4;e++)this.tone(180+e*22,.05,{type:"square",gain:.045,delay:e*.055});this.tone(523,.14,{type:"triangle",gain:.07,delay:.24});break;case"link":this.tone(660,.12,{type:"sine",gain:.1}),this.tone(880,.16,{type:"sine",gain:.09,delay:.08}),this.tone(1320,.2,{type:"sine",gain:.06,delay:.16});break;case"error":this.tone(160,.11,{type:"sawtooth",gain:.07}),this.tone(120,.16,{type:"sawtooth",gain:.07,delay:.1});break;case"feed":this.tone(420,.06,{type:"triangle",gain:.08,freqEnd:560});break;case"recipe":this.tone(500,.05,{type:"triangle",gain:.07}),this.tone(700,.07,{type:"triangle",gain:.06,delay:.05});break;case"delivery":this.tone(659,.18,{type:"sine",gain:.11}),this.tone(988,.26,{type:"sine",gain:.085,delay:.09}),this.noiseBurst(.25,{gain:.05,freq:2600,q:2});break;case"demolish":this.noiseBurst(.3,{gain:.2,freq:420,q:.5}),this.tone(170,.28,{type:"sawtooth",gain:.11,freqEnd:52});break;case"refund":this.tone(880,.08,{type:"triangle",gain:.07}),this.tone(1175,.12,{type:"triangle",gain:.06,delay:.06});break;case"jump":this.tone(290,.13,{type:"sine",gain:.1,freqEnd:560}),this.noiseBurst(.12,{gain:.045,freq:1800,q:1});break;case"land":this.tone(90,.1,{type:"sine",gain:.16,freqEnd:55}),this.noiseBurst(.08,{gain:.06,freq:500});break;case"objective":{[523.25,659.25,783.99,1046.5].forEach((n,s)=>this.tone(n,.3,{type:"triangle",gain:.09,delay:s*.09})),this.tone(261.6,.55,{type:"sine",gain:.07,delay:.27});break}case"victory":{[392,523.25,659.25,783.99,1046.5,1318.5].forEach((n,s)=>{this.tone(n,.5,{type:"triangle",gain:.1,delay:s*.12}),this.tone(n/2,.55,{type:"sine",gain:.07,delay:s*.12})}),this.noiseBurst(1.2,{gain:.06,freq:1200,q:.4,delay:.1}),this.tone(130.8,1.6,{type:"sine",gain:.12,delay:.5});break}}}}const cn=document.getElementById("scene");let un;try{un=new l0({canvas:cn,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(i){console.error("WebGL unavailable",i);const t=document.getElementById("start-foot");throw t&&(t.textContent="WEBGL UNAVAILABLE — ENABLE HARDWARE ACCELERATION"),i}un.setClearColor(9421538,1);un.shadowMap.enabled=!0;un.shadowMap.type=oc;un.toneMapping=lc;un.toneMappingExposure=1.04;un.outputColorSpace=Oe;const Pr=new ah,Ie=new on(56,1,.1,950),Oa=y0(Pr),Se=new Hc({scene:Pr,world:Oa,camera:Ie,domElement:cn}),ws=new ng,Ee=new eg({game:Se,audio:ws});Ee.camera=Ie;Ee.init();function As(){const i=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);un.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),un.setSize(i,t,!1),Ie.aspect=i/t,Ie.fov=Ie.aspect<.72?70:Ie.aspect<1.05?62:54,Ie.updateProjectionMatrix()}As();window.addEventListener("resize",As);window.addEventListener("orientationchange",()=>window.setTimeout(As,120));window.visualViewport&&window.visualViewport.addEventListener("resize",As);window.addEventListener("pageshow",As);const Ct={yaw:0,pitch:.28,dist:8,tx:0,ty:3.4,tz:0,explorePitch:.28,buildPitch:.9,exploreZoom:1,buildZoom:1,booted:!1},hi=new L,ki=new L,$i=(i,t,e)=>Math.max(t,Math.min(e,i));function ig(i){const t=.8+i*.02+Math.sin(i*.06)*.12,e=16.5,n=Math.sin(t)*e,s=Math.cos(t)*e,r=Ve(n,s),o=Math.max(r+3.4,6.4)+Math.sin(i*.32)*.2;Ie.position.set(n,o,s);const a=Ie.aspect>1.05?4.4:0,c=Math.cos(t),l=-Math.sin(t);hi.set(-c*a,3.4,-l*a),Ie.lookAt(hi),Ct.tx=hi.x,Ct.ty=hi.y,Ct.tz=hi.z}function sg(i,t){if(!Ee.started){ig(t);return}const e=Se,n=e.mode!=="build";let s,r,o,a;if(n)s=e.player.x,r=e.player.y+1.55,o=e.player.z,Ct.pitch+=(Ct.explorePitch-Ct.pitch)*(1-Math.exp(-i*6)),a=(Ie.aspect<.72?8.2:7.4)*Ct.exploreZoom;else{const _=e.cursor;s=_.x,r=e.heightAt(_.x,_.z)+.9,o=_.z,Ct.pitch+=(Ct.buildPitch-Ct.pitch)*(1-Math.exp(-i*5)),a=(Ie.aspect<.72?25:Ie.aspect<1.1?23:21)*Ct.buildZoom}Ct.booted||(Ct.booted=!0,Ct.tx=s,Ct.ty=r,Ct.tz=o,Ct.pitch=n?Ct.explorePitch:Ct.buildPitch,Ct.dist=a);const c=1-Math.exp(-i*(n?8:6.5));Ct.tx+=(s-Ct.tx)*c,Ct.ty+=(r-Ct.ty)*c,Ct.tz+=(o-Ct.tz)*c,Ct.dist+=(a-Ct.dist)*(1-Math.exp(-i*5.5));const l=$i(Ct.pitch,.05,1.32),u=Math.sin(Ct.yaw),h=-Math.cos(Ct.yaw),d=Math.cos(l),f=Math.sin(l);hi.set(Ct.tx,Ct.ty,Ct.tz),ki.set(Ct.tx-u*Ct.dist*d,Ct.ty+Ct.dist*f,Ct.tz-h*Ct.dist*d);const g=Ve(ki.x,ki.z)+.55;ki.y<g&&(ki.y=g),Ie.position.lerp(ki,1-Math.exp(-i*13)),Ie.lookAt(hi)}const rn=new Set,rg=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function og(i){if(!i)return!1;const t=i.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||i.isContentEditable}window.addEventListener("pointerdown",()=>ws.unlock(),{passive:!0});window.addEventListener("keydown",i=>{if(og(i.target))return;ws.unlock();const t=i.code;if(t==="Escape"){if(Ee.handleEscape()){i.preventDefault();return}Ee.started&&Se.mode==="build"&&(Se.enterExplore(),i.preventDefault());return}if(!Ee.started){t==="Enter"&&(Ee.startGame(),i.preventDefault());return}if(!Ee.isBlocked()){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t)&&i.preventDefault(),document.activeElement&&document.activeElement.tagName==="BUTTON")try{document.activeElement.blur()}catch{}if(t==="KeyB"){if(i.repeat)return;Se.mode==="build"?Se.enterExplore():Se.enterBuild()}else if(t==="KeyR"){if(i.repeat)return;Se.mode==="build"&&Se.rotateGhost()}else if(t==="KeyF"){if(i.repeat)return;Se.mode==="build"&&Se.placeGhost()}else if(t==="Space"||t==="KeyJ"){if(i.repeat)return;Se.jumpPlayer()}else t==="KeyQ"?Ct.yaw+=.13:t==="KeyE"&&(Ct.yaw-=.13);(rg.has(t)||t==="Space")&&rn.add(t)}});window.addEventListener("keyup",i=>{rn.delete(i.code)});window.addEventListener("blur",()=>rn.clear());document.addEventListener("visibilitychange",()=>{document.hidden&&rn.clear()});const pe={id:null,lastX:0,lastY:0,startX:0,startY:0,moved:!1,t0:0};cn.addEventListener("pointerdown",i=>{if(ws.unlock(),!(!Ee.started||Ee.isBlocked())&&pe.id===null&&!(i.pointerType==="mouse"&&i.button!==0)){pe.id=i.pointerId,pe.lastX=pe.startX=i.clientX,pe.lastY=pe.startY=i.clientY,pe.moved=!1,pe.t0=performance.now();try{cn.setPointerCapture(i.pointerId)}catch{}}});cn.addEventListener("pointermove",i=>{if(i.pointerId!==pe.id)return;const t=i.clientX-pe.lastX,e=i.clientY-pe.lastY;if(pe.lastX=i.clientX,pe.lastY=i.clientY,!pe.moved&&Math.hypot(i.clientX-pe.startX,i.clientY-pe.startY)>7&&(pe.moved=!0),!pe.moved)return;const n=i.pointerType==="mouse"?.0042:.0058;Ct.yaw-=t*n,Se.mode==="build"?Ct.buildPitch=$i(Ct.buildPitch-e*.0035,.48,1.3):Ct.explorePitch=$i(Ct.explorePitch-e*.0035,.05,.82),i.preventDefault()});function Gc(i){if(i.pointerId!==pe.id)return;const t=!pe.moved&&performance.now()-pe.t0<600,e=i.clientX,n=i.clientY;pe.id=null;try{cn.releasePointerCapture(i.pointerId)}catch{}t&&i.type==="pointerup"&&Ee.started&&!Ee.isBlocked()&&Se.handleTap(e,n)}cn.addEventListener("pointerup",Gc);cn.addEventListener("pointercancel",Gc);cn.addEventListener("lostpointercapture",i=>{i.pointerId===pe.id&&(pe.id=null)});cn.addEventListener("wheel",i=>{if(!Ee.started||Ee.isBlocked())return;i.preventDefault();const t=Math.exp($i(i.deltaY,-140,140)*.0012);Se.mode==="build"?Ct.buildZoom=$i(Ct.buildZoom*t,.62,1.35):Ct.exploreZoom=$i(Ct.exploreZoom*t,.62,1.5)},{passive:!1});cn.addEventListener("contextmenu",i=>i.preventDefault());cn.addEventListener("webglcontextlost",i=>i.preventDefault());let sc=performance.now(),ps=0;function ag(i){const t=typeof i=="number"?i:performance.now();let e=(t-sc)/1e3;if(sc=t,e>0||(e=.016),e>.05&&(e=.05),ps+=e,!Ee.started||Ee.isBlocked())Se.updateAmbient(e,ps);else{let s=Ee.joy.x,r=Ee.joy.y;(rn.has("KeyD")||rn.has("ArrowRight"))&&(s+=1),(rn.has("KeyA")||rn.has("ArrowLeft"))&&(s-=1),(rn.has("KeyW")||rn.has("ArrowUp"))&&(r+=1),(rn.has("KeyS")||rn.has("ArrowDown"))&&(r-=1),Se.mode==="build"?Se.updateBuildCursor(e,s,r,Ct.yaw):Se.updatePlayer(e,s,r,Ct.yaw,ps),Se.update(e)}sg(e,ps),Oa.update(e,ps,Ie),Ee.started&&Ee.updateWorldLabels(),un.render(Pr,Ie)}un.setAnimationLoop(ag);window.__satisfy={game:Se,ui:Ee,audio:ws,camera:Ie,renderer:un,world:Oa,cam:Ct,scene:Pr};
